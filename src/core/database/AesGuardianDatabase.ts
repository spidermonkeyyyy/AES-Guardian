/**
 * AES Guardian Application Database
 *
 * Schema versioning, initialization, and domain-level accessors for the
 * local SQLite database that backs the AES Guardian offline prototype.
 *
 * DISCLAIMER: This local audit history is NOT legally immutable or
 * tamper-proof. It is intended for demonstration and care-coordination
 * purposes only.
 *
 * Authorization note: UI-layer role checks are NOT a substitute for
 * real authorization. This module enforces domain-level access control.
 *
 * CHANGELOG:
 *   v1 (Phase 2C.1): Initial schema.
 *   v2 (Phase 2C.2): Role model correction.
 *   v3 (Phase 2C.2): Extended declaration schema.
 *   v4 (Phase 2C.3): Administrative review table, review queue indexes,
 *                    review repository methods, and review permission guards.
 *   v5 (Phase 2C.3.2): Correction lifecycle integrity. Safe 12-step table
 *                      recreation for FK safety. UNIQUE on correction_responses.
 *   v6 (Phase 2C.4):   Occupational-health coordination records and follow-up
 *                      events. Partial unique index for one active coordination
 *                      per declaration.
 */

import { DatabaseService } from './DatabaseService';
import { formatLocalIsoDate, parseIsoDate } from '../../components/saved/dateOnly';
import { evaluateFollowUpReminders } from '../../features/aes-guardian/care-follow-up-reminders';
import { CLINICAL_PROTOCOL_CONFIG } from '../../features/aes-guardian/config/clinicalProtocolConfig';
import {
  serializePillarAtoBExposureHandoff,
  type PillarAtoBExposureHandoff,
} from '../domain/handoff';
import { insertAuthorizedCarePlan } from './authorized-care-plan-creation';
import type {
  AdministrativeReview,
  AesDeclaration,
  AesGuardianRole,
  AesIncidentType,
  AuditEvent,
  CorrectionResponse,
  DeclarationStatus,
  DemoUser,
  MutationResult,
  NurseIncident,
  NurseIncidentDraft,
  NurseFirstAidStepRecord,
  CarePlanDraft,
  CareMilestoneCode,
  CareMilestoneStatus,
  ClinicianCarePlanProjection,
  ConsultationProvenance,
  ClinicianUnassignedIncident,
  ConsultationOccurred,
  FollowUpMilestone,
  FollowUpReminder,
  J0SerologyStatus,
  NurseCarePlanProjection,
  OhCoordination,
  ExposedOhCoordinationSummary,
  AdminOhCoordinationSummary,
  OhCoordinationReason,
  OhCoordinationStatus,
  OhFollowUpEvent,
  OhFollowUpEventCategory,
  ReviewOutcome,
  SchemaVersion,
  SurveillanceDashboardMetrics,
  SurveillanceFilters,
  PreventionAction,
  PreventionActionStatus,
  PreventionActionType,
  ContributingFactorCategory,
  CreatePreventionActionInput,
  PreventionActionFilters,
  PreventionOverview,
  PreventionActionDetail,
  ResetDemoScenarioResult,
  SeedResult,
  NotificationEventType,
  NotificationEntityType,
  InAppNotification,
  CreateNotificationInput,
  NotificationFilters,
  OhQueueFilterOptions,
  SqlQueryExecutor,
  TransactionExecutor,
  CapaCreationOperation,
  StartupProtocolApprovalState,
} from './types';
import { SanadApplicationError } from '../diagnostics';
import {
  canonicalCapaPayload,
  CapaOperationIdCollisionError,
  createCapaOperationId,
  isValidCapaOperationId,
  sha256Hex,
  type CapaPayloadForHash,
} from './capa-operation-utils';
import {
  AES_GUARDIAN_ROLES,
  AES_INCIDENT_TYPES,
  DECLARATION_STATUSES,
  OH_COORDINATION_REASONS,
  OH_COORDINATION_STATUSES,
  OH_FOLLOW_UP_EVENT_CATEGORIES,
  REVIEW_OUTCOMES,
  PREVENTION_ACTION_STATUSES,
  PREVENTION_ACTION_TYPES,
  CONTRIBUTING_FACTOR_CATEGORIES,
  NOTIFICATION_EVENT_TYPES,
  NOTIFICATION_ENTITY_TYPES,
  EVENT_RECIPIENT_ROLE,
} from './types';

/** Current schema version. Increment when migrations are added. */
const CURRENT_SCHEMA_VERSION = 17;

/**
 * Ordered list of migrations.
 * APPEND-ONLY — never edit a past migration.
 */
export const MIGRATIONS: Array<{
  version: number;
  description: string;
  up: string[];
}> = [
  // Migration 1: Initial schema
  {
    version: 1,
    description: 'Initial schema: schema_versions, demo_users, aes_declarations, audit_events',
    up: [
      `CREATE TABLE IF NOT EXISTS schema_versions (
        version     INTEGER PRIMARY KEY,
        applied_at  TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
        description TEXT    NOT NULL
      )`,
      `CREATE TABLE IF NOT EXISTS demo_users (
        id           INTEGER PRIMARY KEY AUTOINCREMENT,
        username     TEXT    NOT NULL UNIQUE,
        display_name TEXT    NOT NULL,
        role         TEXT    NOT NULL CHECK (role IN ('clinician','admin','lab_tech','pharmacist')),
        created_at   TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
        updated_at   TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
      )`,
      `CREATE TABLE IF NOT EXISTS aes_declarations (
        id                  INTEGER PRIMARY KEY AUTOINCREMENT,
        reference_number    TEXT    NOT NULL UNIQUE,
        declared_by_user_id INTEGER NOT NULL REFERENCES demo_users(id),
        declaration_date    TEXT    NOT NULL,
        status              TEXT    NOT NULL DEFAULT 'draft'
                              CHECK (status IN ('draft','submitted','under_review','closed')),
        notes               TEXT,
        created_at          TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
        updated_at          TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
      )`,
      `CREATE TABLE IF NOT EXISTS audit_events (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        event_type  TEXT    NOT NULL,
        user_id     INTEGER REFERENCES demo_users(id),
        entity_type TEXT,
        entity_id   INTEGER,
        description TEXT    NOT NULL,
        occurred_at TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
      )`,
    ],
  },

  // Migration 2: Role model correction
  {
    version: 2,
    description: 'Role model correction: replace SANAD roles with approved AES Guardian roles',
    up: [
      `ALTER TABLE demo_users RENAME TO demo_users_v1`,
      `CREATE TABLE demo_users (
        id           INTEGER PRIMARY KEY AUTOINCREMENT,
        username     TEXT    NOT NULL UNIQUE,
        display_name TEXT    NOT NULL,
        role         TEXT    NOT NULL CHECK (role IN (
                       'exposed_professional',
                       'admin_reviewer',
                       'oh_professional',
                       'quality_staff',
                       'tech_admin'
                     )),
        created_at   TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
        updated_at   TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
      )`,
      `INSERT INTO demo_users (id, username, display_name, role, created_at, updated_at)
       SELECT id, username, display_name, role, created_at, updated_at
       FROM demo_users_v1
       WHERE role IN (
         'exposed_professional','admin_reviewer','oh_professional','quality_staff','tech_admin'
       )`,
      `DROP TABLE demo_users_v1`,
      `INSERT OR IGNORE INTO demo_users (username, display_name, role) VALUES
        ('prof.demo.expose',  'Professionnel Exposé (Démo)',         'exposed_professional'),
        ('admin.demo.review', 'Administrateur RH (Démo)',            'admin_reviewer'),
        ('medecin.demo.sst',  'Médecin du Travail (Démo)',           'oh_professional'),
        ('qualite.demo',      'Responsable Qualité (Démo)',          'quality_staff'),
        ('admin.demo.tech',   'Administrateur Technique (Démo)',     'tech_admin')`,
    ],
  },

  // Migration 3: Extended declaration schema
  {
    version: 3,
    description: 'Extended declaration schema: incident fields, submitted_at, indexes',
    up: [
      `ALTER TABLE aes_declarations RENAME TO aes_declarations_v1`,
      `CREATE TABLE aes_declarations (
        id                        INTEGER PRIMARY KEY AUTOINCREMENT,
        reference_number          TEXT    NOT NULL UNIQUE,
        declared_by_user_id       INTEGER NOT NULL REFERENCES demo_users(id),
        incident_date             TEXT    NOT NULL,
        incident_type             TEXT    NOT NULL DEFAULT 'other'
                                    CHECK (incident_type IN (
                                      'percutaneous_exposure',
                                      'mucocutaneous_exposure',
                                      'sexual_assault',
                                      'other'
                                    )),
        circumstances             TEXT,
        exposure_description      TEXT,
        protective_measures_taken TEXT,
        department_code           TEXT,
        notes                     TEXT,
        status                    TEXT    NOT NULL DEFAULT 'draft'
                                    CHECK (status IN ('draft','submitted','under_review','closed')),
        submitted_at              TEXT,
        created_at                TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
        updated_at                TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
      )`,
      `DROP TABLE aes_declarations_v1`,
      `CREATE INDEX IF NOT EXISTS idx_aes_declarations_status
         ON aes_declarations(status)`,
      `CREATE INDEX IF NOT EXISTS idx_aes_declarations_user
         ON aes_declarations(declared_by_user_id)`,
    ],
  },

  // Migration 4 (Phase 2C.3): Administrative Reviews Table & Indexes
  {
    version: 4,
    description: 'Administrative reviews: table, outcomes, indexes, review queue tracking',
    up: [
      `CREATE TABLE IF NOT EXISTS administrative_reviews (
        id                  INTEGER PRIMARY KEY AUTOINCREMENT,
        declaration_id      INTEGER NOT NULL REFERENCES aes_declarations(id),
        reviewer_user_id    INTEGER NOT NULL REFERENCES demo_users(id),
        outcome             TEXT    NOT NULL CHECK (outcome IN (
                              'acknowledged',
                              'transmission_verified',
                              'correction_requested'
                            )),
        comments            TEXT,
        correction_reason   TEXT,
        reviewed_at         TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
        created_at          TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
      )`,
      `CREATE INDEX IF NOT EXISTS idx_admin_reviews_decl
         ON administrative_reviews(declaration_id)`,
      `CREATE INDEX IF NOT EXISTS idx_admin_reviews_reviewer
         ON administrative_reviews(reviewer_user_id)`,
    ],
  },

  // Migration 5 (Phase 2C.3.1): Correction responses table and expanded declaration status
  {
    version: 5,
    description: 'Correction responses: table, indexes, and declaration status expansion for correction lifecycle',
    up: [
      `CREATE TABLE aes_declarations_new (
        id                        INTEGER PRIMARY KEY AUTOINCREMENT,
        reference_number          TEXT    NOT NULL UNIQUE,
        declared_by_user_id       INTEGER NOT NULL REFERENCES demo_users(id),
        incident_date             TEXT    NOT NULL,
        incident_type             TEXT    NOT NULL DEFAULT 'other'
                                    CHECK (incident_type IN (
                                      'percutaneous_exposure',
                                      'mucocutaneous_exposure',
                                      'sexual_assault',
                                      'other'
                                    )),
        circumstances             TEXT,
        exposure_description      TEXT,
        protective_measures_taken TEXT,
        department_code           TEXT,
        notes                     TEXT,
        status                    TEXT    NOT NULL DEFAULT 'draft'
                                    CHECK (status IN (
                                      'draft',
                                      'submitted',
                                      'under_review',
                                      'correction_requested',
                                      'resubmitted',
                                      'closed'
                                    )),
        submitted_at              TEXT,
        created_at                TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
        updated_at                TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
      )`,
      `INSERT INTO aes_declarations_new (
        id, reference_number, declared_by_user_id, incident_date, incident_type,
        circumstances, exposure_description, protective_measures_taken,
        department_code, notes, status, submitted_at, created_at, updated_at
      )
      SELECT
        id, reference_number, declared_by_user_id, incident_date, incident_type,
        circumstances, exposure_description, protective_measures_taken,
        department_code, notes, status, submitted_at, created_at, updated_at
      FROM aes_declarations`,
      `DROP TABLE aes_declarations`,
      `ALTER TABLE aes_declarations_new RENAME TO aes_declarations`,
      `CREATE INDEX IF NOT EXISTS idx_aes_declarations_status
         ON aes_declarations(status)`,
      `CREATE INDEX IF NOT EXISTS idx_aes_declarations_user
         ON aes_declarations(declared_by_user_id)`,
      `CREATE TABLE IF NOT EXISTS correction_responses (
        id                  INTEGER PRIMARY KEY AUTOINCREMENT,
        declaration_id      INTEGER NOT NULL REFERENCES aes_declarations(id) ON DELETE CASCADE,
        review_id           INTEGER NOT NULL UNIQUE REFERENCES administrative_reviews(id),
        responding_user_id  INTEGER NOT NULL REFERENCES demo_users(id),
        response_text       TEXT    NOT NULL,
        responded_at        TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
        created_at          TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
      )`,
      `CREATE INDEX IF NOT EXISTS idx_corr_resp_decl
         ON correction_responses(declaration_id)`,
      `CREATE INDEX IF NOT EXISTS idx_corr_resp_review
         ON correction_responses(review_id)`,
      `CREATE INDEX IF NOT EXISTS idx_corr_resp_user
         ON correction_responses(responding_user_id)`,
    ],
  },

  // Migration 6 (Phase 2C.4): Occupational-health coordination tables
  {
    version: 6,
    description: 'Occupational-health coordination records and follow-up events (Phase 2C.4)',
    up: [
      `CREATE TABLE IF NOT EXISTS oh_coordinations (
        id                      INTEGER PRIMARY KEY AUTOINCREMENT,
        declaration_id          INTEGER NOT NULL REFERENCES aes_declarations(id),
        created_by_user_id      INTEGER NOT NULL REFERENCES demo_users(id),
        coordination_reason     TEXT    NOT NULL CHECK (coordination_reason IN (
                                  'routine_followup', 'serology_monitoring',
                                  'specialized_evaluation', 'other_coordination'
                                )),
        status                  TEXT    NOT NULL DEFAULT 'pending_acknowledgement'
                                  CHECK (status IN (
                                    'pending_acknowledgement', 'acknowledged',
                                    'completed', 'cancelled'
                                  )),
        acknowledged_by_user_id INTEGER REFERENCES demo_users(id),
        acknowledged_at         TEXT,
        completed_by_user_id    INTEGER REFERENCES demo_users(id),
        completed_at            TEXT,
        created_at              TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
        updated_at              TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
      )`,
      `CREATE UNIQUE INDEX IF NOT EXISTS idx_oh_coord_active_per_decl
         ON oh_coordinations(declaration_id)
         WHERE status IN ('pending_acknowledgement', 'acknowledged')`,
      `CREATE INDEX IF NOT EXISTS idx_oh_coord_decl ON oh_coordinations(declaration_id)`,
      `CREATE INDEX IF NOT EXISTS idx_oh_coord_created_by ON oh_coordinations(created_by_user_id)`,
      `CREATE INDEX IF NOT EXISTS idx_oh_coord_status ON oh_coordinations(status)`,
      `CREATE TABLE IF NOT EXISTS oh_follow_up_events (
        id                  INTEGER PRIMARY KEY AUTOINCREMENT,
        coordination_id     INTEGER NOT NULL REFERENCES oh_coordinations(id),
        event_category      TEXT    NOT NULL CHECK (event_category IN (
                              'contact_attempt_recorded', 'contact_established',
                              'appointment_coordinated', 'consultation_recorded',
                              'follow_up_continued', 'follow_up_completed'
                            )),
        event_date          TEXT    NOT NULL,
        recorded_by_user_id INTEGER NOT NULL REFERENCES demo_users(id),
        administrative_note TEXT,
        created_at          TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
      )`,
      `CREATE INDEX IF NOT EXISTS idx_oh_event_coord ON oh_follow_up_events(coordination_id)`,
      `CREATE INDEX IF NOT EXISTS idx_oh_event_recorded_by ON oh_follow_up_events(recorded_by_user_id)`,
    ],
  },

  // Migration 7 (Phase 2C.6): Prevention and Corrective-Action Management (CAPA)
  {
    version: 7,
    description: 'Prevention and corrective actions: register, lifecycle, contributing factors, indexes',
    up: [
      `CREATE TABLE IF NOT EXISTS prevention_actions (
        id                     INTEGER PRIMARY KEY AUTOINCREMENT,
        reference_code         TEXT    NOT NULL UNIQUE,
        title                  TEXT    NOT NULL,
        description            TEXT    NOT NULL,
        action_type            TEXT    NOT NULL CHECK (action_type IN ('corrective', 'preventive')),
        contributing_factor    TEXT    NOT NULL CHECK (contributing_factor IN (
                                 'device_safety_design',
                                 'procedure_compliance',
                                 'workload_fatigue',
                                 'waste_disposal_container',
                                 'protective_equipment',
                                 'training_supervision',
                                 'environment_workspace',
                                 'other_factor'
                               )),
        rationale              TEXT    NOT NULL,
        surveillance_reference TEXT,
        status                 TEXT    NOT NULL DEFAULT 'proposed'
                                 CHECK (status IN ('proposed', 'in_progress', 'completed', 'cancelled')),
        target_date            TEXT,
        completed_at           TEXT,
        completion_notes       TEXT,
        created_by_user_id     INTEGER NOT NULL REFERENCES demo_users(id),
        created_at             TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
        updated_at             TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
      )`,
      `CREATE INDEX IF NOT EXISTS idx_prevention_status ON prevention_actions(status)`,
      `CREATE INDEX IF NOT EXISTS idx_prevention_action_type ON prevention_actions(action_type)`,
      `CREATE INDEX IF NOT EXISTS idx_prevention_factor ON prevention_actions(contributing_factor)`,
      `CREATE INDEX IF NOT EXISTS idx_prevention_created_by ON prevention_actions(created_by_user_id)`,
    ],
  },

  // Migration 8 (Phase 2D.2): In-App Notification System
  {
    version: 8,
    description: 'In-app notification system: notifications table, recipient scoping, idempotency, indexes',
    up: [
      `CREATE TABLE IF NOT EXISTS in_app_notifications (
        id                  INTEGER PRIMARY KEY AUTOINCREMENT,
        recipient_user_id   INTEGER NOT NULL REFERENCES demo_users(id) ON DELETE CASCADE,
        event_type          TEXT    NOT NULL CHECK (event_type IN (
                              'declaration_submitted',
                              'review_completed',
                              'correction_requested',
                              'correction_submitted',
                              'oh_coordination_created',
                              'oh_coordination_acknowledged',
                              'oh_milestone_recorded',
                              'oh_coordination_completed',
                              'capa_created',
                              'capa_status_changed',
                              'capa_finalized'
                            )),
        title_key           TEXT    NOT NULL,
        message_key         TEXT    NOT NULL,
        entity_type         TEXT    NOT NULL CHECK (entity_type IN (
                              'aes_declaration',
                              'administrative_review',
                              'correction_response',
                              'oh_coordination',
                              'oh_follow_up_events',
                              'prevention_action'
                            )),
        entity_id           INTEGER NOT NULL,
        entity_reference    TEXT,
        is_read             INTEGER NOT NULL DEFAULT 0 CHECK (is_read IN (0, 1)),
        created_at          TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
        read_at             TEXT,
        idempotency_key     TEXT    UNIQUE
      )`,
      `CREATE INDEX IF NOT EXISTS idx_notifications_recipient_unread ON in_app_notifications(recipient_user_id, is_read, created_at)`,
      `CREATE INDEX IF NOT EXISTS idx_notifications_recipient_all ON in_app_notifications(recipient_user_id, created_at)`,
    ],
  },
  {
    version: 9,
    description: 'Durable CAPA creation operations: pending/committed lifecycle, payload binding, linked CAPA',
    up: [
      `CREATE TABLE IF NOT EXISTS capa_creation_operations (
        operation_id          TEXT PRIMARY KEY,
        created_by_user_id    INTEGER NOT NULL REFERENCES demo_users(id),
        payload_json          TEXT NOT NULL,
        payload_hash          TEXT NOT NULL,
        reference_code        TEXT NOT NULL,
        status                TEXT NOT NULL CHECK (status IN ('pending', 'committed')),
        prevention_action_id  INTEGER UNIQUE REFERENCES prevention_actions(id),
        created_at            TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
        updated_at            TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
      )`,
      `CREATE UNIQUE INDEX IF NOT EXISTS idx_capa_operation_reference
       ON capa_creation_operations(reference_code)`,
      `CREATE UNIQUE INDEX IF NOT EXISTS idx_capa_operation_one_pending_per_creator
       ON capa_creation_operations(created_by_user_id)
       WHERE status = 'pending'`,
      `CREATE INDEX IF NOT EXISTS idx_capa_operation_status
       ON capa_creation_operations(status, updated_at)`,
    ],
  },
  {
    version: 10,
    description: 'Add durable acknowledgement state for committed CAPA creation operations',
    up: [
      `ALTER TABLE capa_creation_operations ADD COLUMN acknowledged_at TEXT`,
      `CREATE INDEX IF NOT EXISTS idx_capa_operation_unacknowledged
       ON capa_creation_operations(created_by_user_id, status, acknowledged_at)`,
    ],
  },
  {
    version: 11,
    description: 'Add owner-scoped nurse incident capture and first-aid checklist records',
    up: [
      `CREATE TABLE IF NOT EXISTS nurse_incidents (
        id                       INTEGER PRIMARY KEY AUTOINCREMENT,
        owner_user_id            INTEGER NOT NULL REFERENCES demo_users(id) ON DELETE CASCADE,
        idempotency_key          TEXT NOT NULL,
        incident_date            TEXT,
        incident_time            TEXT,
        timezone_id              TEXT NOT NULL,
        timezone_offset_minutes  INTEGER NOT NULL,
        exposure_type            TEXT CHECK (exposure_type IN (
                                   'percutaneous_exposure',
                                   'mucocutaneous_exposure',
                                   'other'
                                 )),
        anatomical_location      TEXT,
        device_or_mechanism      TEXT,
        nursing_activity         TEXT,
        circumstances            TEXT,
        source_context_status    TEXT NOT NULL DEFAULT 'not_recorded'
                                 CHECK (source_context_status IN ('not_recorded', 'unknown', 'context_only')),
        source_context_ref       TEXT,
        first_aid_steps_json     TEXT NOT NULL DEFAULT '[]',
        status                   TEXT NOT NULL DEFAULT 'draft'
                                 CHECK (status IN ('draft', 'recorded')),
        created_at               TEXT NOT NULL,
        updated_at               TEXT NOT NULL,
        UNIQUE (owner_user_id, idempotency_key)
      )`,
      `CREATE INDEX IF NOT EXISTS idx_nurse_incidents_owner_updated
       ON nurse_incidents(owner_user_id, updated_at DESC)`,
    ],
  },
  {
    version: 12,
    description: 'Add confidential care plans, follow-up milestones, and local reminder feed',
    up: [
      `ALTER TABLE nurse_incidents ADD COLUMN is_synthetic INTEGER NOT NULL DEFAULT 0
       CHECK (is_synthetic IN (0, 1))`,
      `CREATE UNIQUE INDEX IF NOT EXISTS idx_nurse_incidents_owner_id
       ON nurse_incidents(owner_user_id, id)`,
      `CREATE TABLE IF NOT EXISTS care_plans (
        id                          INTEGER PRIMARY KEY AUTOINCREMENT,
        incident_id                 INTEGER NOT NULL UNIQUE,
        owner_user_id               INTEGER NOT NULL REFERENCES demo_users(id) ON DELETE CASCADE,
        assigned_clinician_user_id  INTEGER NOT NULL REFERENCES demo_users(id),
        plan_version                TEXT NOT NULL,
        referent_type               TEXT NOT NULL CHECK (referent_type IN (
                                      'occupational_health_physician',
                                      'designated_medical_referent'
                                    )),
        orientation_status          TEXT NOT NULL DEFAULT 'pending'
                                      CHECK (orientation_status IN ('pending', 'provided')),
        consultation_occurred      TEXT NOT NULL DEFAULT 'pending'
                                      CHECK (consultation_occurred IN ('pending', 'yes', 'no')),
        consultation_date          TEXT,
        consultation_provenance    TEXT
                                      CHECK (consultation_provenance IN ('nurse', 'clinician')),
        j0_serology_status          TEXT NOT NULL DEFAULT 'pending'
                                      CHECK (j0_serology_status IN ('pending', 'completed', 'not_applicable')),
        j0_completed_at             TEXT,
        j0_provenance               TEXT CHECK (j0_provenance IN ('nurse', 'clinician')),
        j15_indicated               INTEGER NOT NULL DEFAULT 0 CHECK (j15_indicated IN (0, 1)),
        j15_condition_note          TEXT,
        clinician_private_note      TEXT,
        is_synthetic                INTEGER NOT NULL DEFAULT 0 CHECK (is_synthetic IN (0, 1)),
        created_at                  TEXT NOT NULL,
        updated_at                  TEXT NOT NULL,
        FOREIGN KEY (owner_user_id, incident_id)
          REFERENCES nurse_incidents(owner_user_id, id) ON DELETE CASCADE,
        CHECK (
          (consultation_occurred = 'pending' AND consultation_provenance IS NULL)
          OR (consultation_occurred IN ('yes', 'no') AND consultation_provenance IS NOT NULL)
        ),
        CHECK (
          (j0_serology_status = 'completed' AND j0_completed_at IS NOT NULL AND j0_provenance IS NOT NULL)
          OR (j0_serology_status != 'completed' AND j0_completed_at IS NULL AND j0_provenance IS NULL)
        )
      )`,
      `CREATE INDEX IF NOT EXISTS idx_care_plans_owner_updated
       ON care_plans(owner_user_id, updated_at DESC)`,
      `CREATE INDEX IF NOT EXISTS idx_care_plans_clinician_updated
       ON care_plans(assigned_clinician_user_id, updated_at DESC)`,
      `CREATE TABLE IF NOT EXISTS follow_up_milestones (
        id                  INTEGER PRIMARY KEY AUTOINCREMENT,
        care_plan_id        INTEGER NOT NULL REFERENCES care_plans(id) ON DELETE CASCADE,
        milestone_code      TEXT NOT NULL CHECK (milestone_code IN ('J0', 'J15', 'M1_5', 'M3')),
        target_date         TEXT,
        status              TEXT NOT NULL CHECK (status IN ('planned', 'completed', 'not_applicable', 'deferred')),
        completed_at        TEXT,
        updated_by_role     TEXT CHECK (updated_by_role IN ('nurse', 'clinician')),
        updated_by_user_id  INTEGER REFERENCES demo_users(id),
        created_at          TEXT NOT NULL,
        updated_at          TEXT NOT NULL,
        UNIQUE (care_plan_id, milestone_code),
        CHECK ((status = 'planned' AND target_date IS NOT NULL) OR status != 'planned'),
        CHECK ((status = 'completed' AND completed_at IS NOT NULL) OR status != 'completed')
      )`,
      `CREATE INDEX IF NOT EXISTS idx_follow_up_milestones_plan_status_date
       ON follow_up_milestones(care_plan_id, status, target_date)`,
      `CREATE TABLE IF NOT EXISTS care_follow_up_reminders (
        id                INTEGER PRIMARY KEY AUTOINCREMENT,
        owner_user_id     INTEGER NOT NULL REFERENCES demo_users(id) ON DELETE CASCADE,
        milestone_id      INTEGER NOT NULL REFERENCES follow_up_milestones(id) ON DELETE CASCADE,
        category          TEXT NOT NULL CHECK (category IN ('upcoming_soon', 'due_today', 'overdue')),
        target_date       TEXT NOT NULL,
        title_key         TEXT NOT NULL,
        message_key       TEXT NOT NULL,
        is_read           INTEGER NOT NULL DEFAULT 0 CHECK (is_read IN (0, 1)),
        created_at        TEXT NOT NULL,
        read_at           TEXT,
        idempotency_key   TEXT NOT NULL UNIQUE
      )`,
      `CREATE INDEX IF NOT EXISTS idx_care_reminders_owner_unread
       ON care_follow_up_reminders(owner_user_id, is_read, created_at DESC)`,
    ],
  },
  {
    version: 13,
    description: 'Add additive incident date/time precision and circumstance certainty fields',
    up: [
      `ALTER TABLE nurse_incidents ADD COLUMN incident_date_precision TEXT NOT NULL DEFAULT 'legacy'
       CHECK (incident_date_precision IN ('exact', 'approximate', 'unknown', 'legacy'))`,
      `ALTER TABLE nurse_incidents ADD COLUMN incident_date_start TEXT`,
      `ALTER TABLE nurse_incidents ADD COLUMN incident_date_end TEXT`,
      `ALTER TABLE nurse_incidents ADD COLUMN incident_time_precision TEXT NOT NULL DEFAULT 'legacy'
       CHECK (incident_time_precision IN ('exact', 'approximate', 'unknown', 'legacy'))`,
      `ALTER TABLE nurse_incidents ADD COLUMN incident_time_start TEXT`,
      `ALTER TABLE nurse_incidents ADD COLUMN incident_time_end TEXT`,
      `ALTER TABLE nurse_incidents ADD COLUMN circumstances_certainty TEXT NOT NULL DEFAULT 'unanswered'
       CHECK (circumstances_certainty IN ('known', 'partial', 'unknown', 'unanswered'))`,
    ],
  },
  {
    version: 14,
    description: 'Add durable Pillar A personal exposure lifecycle and approved record fields',
    up: [
      `ALTER TABLE nurse_incidents ADD COLUMN personal_lifecycle TEXT NOT NULL DEFAULT 'draft'
       CHECK (personal_lifecycle IN ('draft', 'recorded', 'under_follow_up', 'closed'))`,
      `ALTER TABLE nurse_incidents ADD COLUMN body_fluid_category TEXT NOT NULL DEFAULT 'unknown'
       CHECK (body_fluid_category IN ('blood', 'potentially_infectious_body_fluid', 'unknown'))`,
      `ALTER TABLE nurse_incidents ADD COLUMN exposure_setting TEXT NOT NULL DEFAULT 'unknown'
       CHECK (exposure_setting IN (
         'patient_care',
         'specimen_handling',
         'device_disposal',
         'cleaning',
         'other',
         'unknown'
       ))`,
      `ALTER TABLE nurse_incidents ADD COLUMN user_pep_note TEXT`,
      `ALTER TABLE nurse_incidents ADD COLUMN pep_note_owner TEXT NOT NULL DEFAULT 'user'
       CHECK (pep_note_owner IN ('user'))`,
      `ALTER TABLE nurse_incidents ADD COLUMN personal_lifecycle_changed_at TEXT`,
      `ALTER TABLE nurse_incidents ADD COLUMN closed_at TEXT`,
      `UPDATE nurse_incidents
       SET personal_lifecycle = CASE
         WHEN status = 'recorded' THEN 'recorded'
         ELSE 'draft'
       END,
       personal_lifecycle_changed_at = updated_at,
       exposure_setting = CASE
         WHEN nursing_activity IN (
           'patient_care',
           'specimen_handling',
           'device_disposal',
           'cleaning',
           'other'
         ) THEN nursing_activity
         ELSE 'unknown'
       END`,
      `UPDATE nurse_incidents
       SET personal_lifecycle = 'under_follow_up'
       WHERE id IN (SELECT incident_id FROM care_plans)
         AND personal_lifecycle = 'recorded'`,
    ],
  },
  {
    version: 15,
    description: 'Decouple personal incident deletion from clinician care data and add protocol approval records',
    up: [
      `CREATE TABLE IF NOT EXISTS protocol_approval_records (
        protocol_version TEXT PRIMARY KEY,
        reviewer_name TEXT NOT NULL,
        reviewer_role TEXT NOT NULL,
        approval_date TEXT NOT NULL
      )`,
      `DROP INDEX IF EXISTS idx_care_reminders_owner_unread`,
      `DROP INDEX IF EXISTS idx_follow_up_milestones_plan_status_date`,
      `DROP INDEX IF EXISTS idx_care_plans_owner_updated`,
      `DROP INDEX IF EXISTS idx_care_plans_clinician_updated`,
      `ALTER TABLE care_follow_up_reminders RENAME TO care_follow_up_reminders_legacy_v15`,
      `ALTER TABLE follow_up_milestones RENAME TO follow_up_milestones_legacy_v15`,
      `ALTER TABLE care_plans RENAME TO care_plans_legacy_v15`,
      `CREATE TABLE care_plans (
        id                          INTEGER PRIMARY KEY AUTOINCREMENT,
        incident_id                 INTEGER UNIQUE,
        owner_user_id               INTEGER NOT NULL REFERENCES demo_users(id) ON DELETE CASCADE,
        assigned_clinician_user_id  INTEGER NOT NULL REFERENCES demo_users(id),
        plan_version                TEXT NOT NULL,
        referent_type               TEXT NOT NULL CHECK (referent_type IN (
                                      'occupational_health_physician',
                                      'designated_medical_referent'
                                    )),
        orientation_status          TEXT NOT NULL DEFAULT 'pending'
                                      CHECK (orientation_status IN ('pending', 'provided')),
        consultation_occurred      TEXT NOT NULL DEFAULT 'pending'
                                      CHECK (consultation_occurred IN ('pending', 'yes', 'no')),
        consultation_date          TEXT,
        consultation_provenance    TEXT
                                      CHECK (consultation_provenance IN ('nurse', 'clinician')),
        j0_serology_status          TEXT NOT NULL DEFAULT 'pending'
                                      CHECK (j0_serology_status IN ('pending', 'completed', 'not_applicable')),
        j0_completed_at             TEXT,
        j0_provenance               TEXT CHECK (j0_provenance IN ('nurse', 'clinician')),
        j15_indicated               INTEGER NOT NULL DEFAULT 0 CHECK (j15_indicated IN (0, 1)),
        j15_condition_note          TEXT,
        clinician_private_note      TEXT,
        is_synthetic                INTEGER NOT NULL DEFAULT 0 CHECK (is_synthetic IN (0, 1)),
        created_at                  TEXT NOT NULL,
        updated_at                  TEXT NOT NULL,
        FOREIGN KEY (owner_user_id, incident_id)
          REFERENCES nurse_incidents(owner_user_id, id) ON DELETE SET NULL,
        CHECK (
          (consultation_occurred = 'pending' AND consultation_provenance IS NULL)
          OR (consultation_occurred IN ('yes', 'no') AND consultation_provenance IS NOT NULL)
        ),
        CHECK (
          (j0_serology_status = 'completed' AND j0_completed_at IS NOT NULL AND j0_provenance IS NOT NULL)
          OR (j0_serology_status != 'completed' AND j0_completed_at IS NULL AND j0_provenance IS NULL)
        )
      )`,
      `INSERT INTO care_plans (
        id, incident_id, owner_user_id, assigned_clinician_user_id, plan_version,
        referent_type, orientation_status, consultation_occurred, consultation_date,
        consultation_provenance, j0_serology_status, j0_completed_at, j0_provenance,
        j15_indicated, j15_condition_note, clinician_private_note, is_synthetic,
        created_at, updated_at
      )
      SELECT id, incident_id, owner_user_id, assigned_clinician_user_id, plan_version,
        referent_type, orientation_status, consultation_occurred, consultation_date,
        consultation_provenance, j0_serology_status, j0_completed_at, j0_provenance,
        j15_indicated, j15_condition_note, clinician_private_note, is_synthetic,
        created_at, updated_at
      FROM care_plans_legacy_v15`,
      `CREATE TABLE follow_up_milestones (
        id                  INTEGER PRIMARY KEY AUTOINCREMENT,
        care_plan_id        INTEGER NOT NULL REFERENCES care_plans(id) ON DELETE CASCADE,
        milestone_code      TEXT NOT NULL CHECK (milestone_code IN ('J0', 'J15', 'M1_5', 'M3')),
        target_date         TEXT,
        status              TEXT NOT NULL CHECK (status IN ('planned', 'completed', 'not_applicable', 'deferred')),
        completed_at        TEXT,
        updated_by_role     TEXT CHECK (updated_by_role IN ('nurse', 'clinician')),
        updated_by_user_id  INTEGER REFERENCES demo_users(id),
        created_at          TEXT NOT NULL,
        updated_at          TEXT NOT NULL,
        UNIQUE (care_plan_id, milestone_code),
        CHECK ((status = 'planned' AND target_date IS NOT NULL) OR status != 'planned'),
        CHECK ((status = 'completed' AND completed_at IS NOT NULL) OR status != 'completed')
      )`,
      `INSERT INTO follow_up_milestones (
        id, care_plan_id, milestone_code, target_date, status, completed_at,
        updated_by_role, updated_by_user_id, created_at, updated_at
      )
      SELECT id, care_plan_id, milestone_code, target_date, status, completed_at,
        updated_by_role, updated_by_user_id, created_at, updated_at
      FROM follow_up_milestones_legacy_v15`,
      `CREATE TABLE care_follow_up_reminders (
        id                INTEGER PRIMARY KEY AUTOINCREMENT,
        owner_user_id     INTEGER NOT NULL REFERENCES demo_users(id) ON DELETE CASCADE,
        milestone_id      INTEGER NOT NULL REFERENCES follow_up_milestones(id) ON DELETE CASCADE,
        category          TEXT NOT NULL CHECK (category IN ('upcoming_soon', 'due_today', 'overdue')),
        target_date       TEXT NOT NULL,
        title_key         TEXT NOT NULL,
        message_key       TEXT NOT NULL,
        is_read           INTEGER NOT NULL DEFAULT 0 CHECK (is_read IN (0, 1)),
        created_at        TEXT NOT NULL,
        read_at           TEXT,
        idempotency_key   TEXT NOT NULL UNIQUE
      )`,
      `INSERT INTO care_follow_up_reminders (
        id, owner_user_id, milestone_id, category, target_date, title_key,
        message_key, is_read, created_at, read_at, idempotency_key
      )
      SELECT id, owner_user_id, milestone_id, category, target_date, title_key,
        message_key, is_read, created_at, read_at, idempotency_key
      FROM care_follow_up_reminders_legacy_v15`,
      `CREATE INDEX idx_care_plans_owner_updated ON care_plans(owner_user_id, updated_at DESC)`,
      `CREATE INDEX idx_care_plans_clinician_updated ON care_plans(assigned_clinician_user_id, updated_at DESC)`,
      `CREATE INDEX idx_follow_up_milestones_plan_status_date ON follow_up_milestones(care_plan_id, status, target_date)`,
      `CREATE INDEX idx_care_reminders_owner_unread ON care_follow_up_reminders(owner_user_id, is_read, created_at DESC)`,
      `DROP TABLE care_follow_up_reminders_legacy_v15`,
      `DROP TABLE follow_up_milestones_legacy_v15`,
      `DROP TABLE care_plans_legacy_v15`,
    ],
  },
  {
    version: 16,
    description: 'Persist minimal explicit Pillar A to Pillar B handoff projections',
    up: [
      `CREATE TABLE IF NOT EXISTS pillar_a_b_handoff (
        id                          INTEGER PRIMARY KEY AUTOINCREMENT,
        owner_user_id               INTEGER NOT NULL REFERENCES demo_users(id) ON DELETE CASCADE,
        incident_id                 INTEGER NOT NULL
                                      REFERENCES nurse_incidents(id) ON DELETE CASCADE,
        exposure_type               TEXT NOT NULL
                                      CHECK (exposure_type IN (
                                        'percutaneous_exposure',
                                        'mucocutaneous_exposure',
                                        'other'
                                      )),
        exposure_date               TEXT NOT NULL,
        body_fluid_category         TEXT NOT NULL
                                      CHECK (body_fluid_category IN (
                                        'blood',
                                        'potentially_infectious_body_fluid',
                                        'unknown'
                                      )),
        confirmed_at                TEXT NOT NULL,
        UNIQUE (owner_user_id, incident_id),
        FOREIGN KEY (owner_user_id, incident_id)
          REFERENCES nurse_incidents(owner_user_id, id) ON DELETE CASCADE
      )`,
      `CREATE INDEX IF NOT EXISTS idx_pillar_a_b_handoff_owner
       ON pillar_a_b_handoff(owner_user_id, incident_id)`,
    ],
  },
  {
    version: 17,
    description: 'Record creation-time protocol provenance for care plans',
    up: [
      `ALTER TABLE care_plans ADD COLUMN approved_protocol_version TEXT`,
      `ALTER TABLE care_plans ADD COLUMN approval_reviewer_name TEXT`,
      `ALTER TABLE care_plans ADD COLUMN approval_reviewer_role TEXT`,
      `ALTER TABLE care_plans ADD COLUMN approval_date TEXT`,
      `ALTER TABLE care_plans ADD COLUMN creation_approval_authorized INTEGER NOT NULL DEFAULT 0
       CHECK (creation_approval_authorized IN (0, 1))`,
      `CREATE INDEX IF NOT EXISTS idx_care_plans_protocol_provenance
       ON care_plans(plan_version, creation_approval_authorized, approved_protocol_version)`,
    ],
  },
];

function generateReferenceNumber(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 900000) + 100000;
  return `AES-${year}-${random}`;
}

function generateCapaReferenceNumber(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 90000) + 10000;
  return `CAPA-${year}-${random}`;
}

function getSqliteErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : '';
}

function isCapaReferenceConstraintError(error: unknown): boolean {
  const message = getSqliteErrorMessage(error);
  return (
    /UNIQUE constraint failed:\s*prevention_actions\.reference_code/i.test(message) ||
    /UNIQUE constraint failed:\s*capa_creation_operations\.reference_code/i.test(message) ||
    /idx_capa_operation_reference/i.test(message)
  );
}

function isPendingOperationConstraintError(error: unknown): boolean {
  const message = getSqliteErrorMessage(error);
  return (
    /idx_capa_operation_one_pending_per_creator/i.test(message) ||
    /UNIQUE constraint failed:\s*capa_creation_operations\.created_by_user_id/i.test(message)
  );
}

const VALID_TRANSITIONS: Record<DeclarationStatus, DeclarationStatus[]> = {
  draft: ['submitted'],
  submitted: ['under_review', 'correction_requested'],
  under_review: ['correction_requested', 'closed'],
  correction_requested: ['resubmitted'],
  resubmitted: ['under_review', 'correction_requested'],
  closed: [],
};

export function isValidTransition(from: DeclarationStatus, to: DeclarationStatus): boolean {
  return VALID_TRANSITIONS[from]?.includes(to) ?? false;
}

export const VALID_PREVENTION_TRANSITIONS: Record<PreventionActionStatus, PreventionActionStatus[]> = {
  proposed: ['in_progress', 'cancelled'],
  in_progress: ['completed', 'cancelled'],
  completed: [],
  cancelled: [],
};

export function isValidPreventionTransition(
  from: PreventionActionStatus,
  to: PreventionActionStatus,
): boolean {
  return VALID_PREVENTION_TRANSITIONS[from]?.includes(to) ?? false;
}

export class CapaCreationOperationConflictError extends Error {
  constructor(message?: string) {
    super(message ?? 'CAPA creation operation conflict');
    this.name = 'CapaCreationOperationConflictError';
  }
}

export class CapaCreationOperationIntegrityError extends Error {
  constructor(message?: string) {
    super(message ?? 'CAPA creation operation integrity violation');
    this.name = 'CapaCreationOperationIntegrityError';
  }
}

export class PreventionActionCreationUncertainError extends Error {
  referenceCode?: string | null;
  operationId?: string;
  constructor(message?: string, referenceCode?: string | null, operationId?: string) {
    super(message ?? 'Prevention action creation uncertain');
    this.name = 'PreventionActionCreationUncertainError';
    this.referenceCode = referenceCode;
    this.operationId = operationId;
  }
}

export class AesGuardianDatabase {
  private readonly db: DatabaseService;
  private initialization: Promise<void> | null = null;
  private startupProtocolVerification: StartupProtocolApprovalState = {
    active: false,
    protocolVersion: null,
    reviewerName: null,
    reviewerRole: null,
    approvalDate: null,
  };
  private startupApprovalQueue: Promise<void> = Promise.resolve();

  constructor(db: DatabaseService) {
    this.db = db;
  }

  /**
   * Executes a SQL statement with parameters.
   * Internal compatibility API; not exposed through the application database facade.
   */
  async run(sql: string, params?: any[]) {
    return this.db.execute(sql, params ?? []);
  }

  /**
   * Directly queries the underlying database.
   */
  async query<T = any>(sql: string, params: any[] = []) {
    return this.db.query<T>(sql, params);
  }

  /**
   * Directly executes a statement on the underlying database.
   */
  async execute(sql: string, params: any[] = []) {
    return this.db.execute(sql, params);
  }

  /**
   * Executes a function within an atomic SQLite transaction on the underlying database.
   */
  async transaction<T>(fn: (tx: TransactionExecutor) => Promise<T>): Promise<T> {
    return this.db.transaction(fn);
  }

  /**
   * Returns the first row matching the query, or undefined.
   * Convenience wrapper for tests.
   */
  async get<T = any>(sql: string, params?: any[]): Promise<T | undefined> {
    const result = await this.db.query<T>(sql, params ?? []);
    return result.rows[0];
  }

  /**
   * Returns all rows matching the query.
   * Convenience wrapper for tests.
   */
  async all(sql: string, params?: any[]): Promise<any[]> {
    const result = await this.db.query<any>(sql, params ?? []);
    return result.rows;
  }

  /**
   * Closes the database connection if supported.
   */
  async close(): Promise<void> {
    if (typeof (this.db as any).close === 'function') {
      await (this.db as any).close();
    }
  }

  async verifyStartupProtocolApproval(config: {
    protocolVersion: string | null;
    reviewerName: string | null;
    reviewerRole: string | null;
    approvalDate: string | null;
  }): Promise<{ active: boolean; protocolVersion: string | null }> {
    return this.withStartupApprovalLock(() =>
      this.verifyStartupProtocolApprovalUnlocked(config),
    );
  }

  private async withStartupApprovalLock<T>(operation: () => Promise<T>): Promise<T> {
    const previous = this.startupApprovalQueue;
    let release!: () => void;
    this.startupApprovalQueue = new Promise<void>(resolve => {
      release = resolve;
    });
    await previous;
    try {
      return await operation();
    } finally {
      release();
    }
  }

  private async verifyStartupProtocolApprovalUnlocked(config: {
    protocolVersion: string | null;
    reviewerName: string | null;
    reviewerRole: string | null;
    approvalDate: string | null;
  }): Promise<{ active: boolean; protocolVersion: string | null }> {
    this.startupProtocolVerification = {
      active: false,
      protocolVersion: null,
      reviewerName: null,
      reviewerRole: null,
      approvalDate: null,
    };
    if (!config.protocolVersion?.trim() ||
        !config.reviewerName?.trim() ||
        !config.reviewerRole?.trim() ||
        !config.approvalDate ||
        !/^\d{4}-\d{2}-\d{2}$/.test(config.approvalDate) ||
        !parseIsoDate(config.approvalDate)) {
      return this.getStartupProtocolVerification();
    }
    const approvalTable = await this.db.query<{ name: string }>(
      `PRAGMA table_info(protocol_approval_records)`,
    );
    if (!approvalTable.rows.some(row => row.name === 'protocol_version')) {
      return this.getStartupProtocolVerification();
    }
    const approval = await this.db.query<{ protocol_version: string }>(
      `SELECT protocol_version FROM protocol_approval_records
       WHERE protocol_version = ? AND reviewer_name = ? AND reviewer_role = ? AND approval_date = ?`,
      [
        config.protocolVersion,
        config.reviewerName,
        config.reviewerRole,
        config.approvalDate,
      ],
    );
    if (!approval.rows[0]) {
      return this.getStartupProtocolVerification();
    }
    this.startupProtocolVerification = {
      active: true,
      protocolVersion: config.protocolVersion,
      reviewerName: config.reviewerName,
      reviewerRole: config.reviewerRole,
      approvalDate: config.approvalDate,
    };
    return this.getStartupProtocolVerification();
  }

  getStartupProtocolVerification(): { active: boolean; protocolVersion: string | null } {
    return {
      active: this.startupProtocolVerification.active,
      protocolVersion: this.startupProtocolVerification.protocolVersion,
    };
  }

  private async isCurrentApprovedCarePlan(
    planId: number,
  ): Promise<boolean> {
    if (!this.startupProtocolVerification.active ||
        !this.startupProtocolVerification.protocolVersion) {
      return false;
    }
    const result = await this.db.query<{
      plan_version: string;
      is_synthetic: number;
      approved_protocol_version: string | null;
      approval_reviewer_name: string | null;
      approval_reviewer_role: string | null;
      approval_date: string | null;
      creation_approval_authorized: number;
      incident_is_synthetic: number | null;
    }>(
      `SELECT cp.plan_version, cp.is_synthetic, cp.approved_protocol_version,
              cp.approval_reviewer_name, cp.approval_reviewer_role, cp.approval_date,
              cp.creation_approval_authorized, ni.is_synthetic AS incident_is_synthetic
       FROM care_plans cp
       LEFT JOIN nurse_incidents ni ON ni.id = cp.incident_id
       WHERE cp.id = ?`,
      [planId],
    );
    const plan = result.rows[0];
    return Boolean(
      plan &&
      plan.is_synthetic === 0 &&
      (plan.incident_is_synthetic === null || plan.incident_is_synthetic === 0) &&
      plan.creation_approval_authorized === 1 &&
      plan.approved_protocol_version === this.startupProtocolVerification.protocolVersion &&
      plan.plan_version === this.startupProtocolVerification.protocolVersion &&
      plan.approved_protocol_version === plan.plan_version &&
      Boolean(plan.approval_reviewer_name?.trim()) &&
      Boolean(plan.approval_reviewer_role?.trim()) &&
      Boolean(plan.approval_date &&
        /^\d{4}-\d{2}-\d{2}$/.test(plan.approval_date) &&
        parseIsoDate(plan.approval_date)),
    );
  }

  private requireTransientClinicalCareContent(): never {
    throw new Error('Clinician-derived care-plan content is transient and cannot be newly persisted.');
  }

  // ────────────────────────────────────────────────────────────
  //  Schema versioning
  // ────────────────────────────────────────────────────────────

  async initialize(): Promise<void> {
    if (this.initialization) {
      return this.initialization;
    }

    const initialization = this.withStartupApprovalLock(() => this.runInitialization());
    this.initialization = initialization;
    try {
      await initialization;
    } finally {
      if (this.initialization === initialization) {
        this.initialization = null;
      }
    }
  }

  private async runInitialization(): Promise<void> {
    this.startupProtocolVerification = {
      active: false,
      protocolVersion: null,
      reviewerName: null,
      reviewerRole: null,
      approvalDate: null,
    };
    const currentVersion = await this.getSchemaVersion();
    if (currentVersion > CURRENT_SCHEMA_VERSION) {
      throw new SanadApplicationError({
        category: 'schema',
        code: 'DB_UNSUPPORTED_SCHEMA',
        retryable: false,
        userSafeMessage: 'This database schema is newer than this app can safely read. No data was changed.',
      });
    }

    const migrationsToRun = (this as any).MIGRATIONS || MIGRATIONS;
    for (const migration of migrationsToRun) {
      if (migration.version > currentVersion) {
        await this.db.execute('PRAGMA foreign_keys = OFF;');
        try {
          await this.db.transaction(async tx => {
            for (const sql of migration.up) {
              await tx.execute(sql);
            }
            await tx.execute(
              `INSERT INTO schema_versions (version, description) VALUES (?, ?)`,
              [migration.version, migration.description],
            );
          });
        } finally {
          await this.db.execute('PRAGMA foreign_keys = ON;');
        }
      }
      await this.verifyStartupProtocolApprovalUnlocked({
        protocolVersion: CLINICAL_PROTOCOL_CONFIG.activeProtocolVersion,
        reviewerName: CLINICAL_PROTOCOL_CONFIG.activeProtocolReviewerName,
        reviewerRole: CLINICAL_PROTOCOL_CONFIG.activeProtocolReviewerRole,
        approvalDate: CLINICAL_PROTOCOL_CONFIG.activeProtocolApprovalDate,
      });
    }

    const checkResult = await this.db.query<{ sql: string }>(
      `SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'audit_events'`,
    );
    if (checkResult.rows[0]?.sql?.includes('demo_users_v1')) {
      await this.db.execute('PRAGMA foreign_keys = OFF;');
      try {
        await this.db.transaction(async tx => {
          await tx.execute(`DROP TABLE IF EXISTS audit_events_fixed`);
          await tx.execute(`CREATE TABLE audit_events_fixed (
            id          INTEGER PRIMARY KEY AUTOINCREMENT,
            event_type  TEXT    NOT NULL,
            user_id     INTEGER REFERENCES demo_users(id),
            entity_type TEXT,
            entity_id   INTEGER,
            description TEXT    NOT NULL,
            occurred_at TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
          )`);
          await tx.execute(
            `INSERT INTO audit_events_fixed (id, event_type, user_id, entity_type, entity_id, description, occurred_at)
             SELECT id, event_type, user_id, entity_type, entity_id, description, occurred_at
             FROM audit_events`,
          );
          await tx.execute(`DROP TABLE audit_events`);
          await tx.execute(`ALTER TABLE audit_events_fixed RENAME TO audit_events`);
        });
      } finally {
        await this.db.execute('PRAGMA foreign_keys = ON;');
      }
    }
  }

  private async getSchemaVersion(): Promise<number> {
    try {
      const result = await this.db.query<SchemaVersion>(
        `SELECT version FROM schema_versions ORDER BY version DESC LIMIT 1`,
      );
      return result.rows.length > 0 ? (result.rows[0].version as number) : 0;
    } catch (error) {
      const errorMessage =
        typeof error === 'object' &&
        error !== null &&
        'message' in error &&
        typeof error.message === 'string'
          ? error.message
          : '';
      if (/no such table:\s*schema_versions/i.test(errorMessage)) {
        return 0;
      }
      throw error;
    }
  }

  async getAppliedVersions(): Promise<SchemaVersion[]> {
    const result = await this.db.query<SchemaVersion>(
      `SELECT version, applied_at, description FROM schema_versions ORDER BY version ASC`,
    );
    return result.rows;
  }

  // ────────────────────────────────────────────────────────────
  //  Demo users
  // ────────────────────────────────────────────────────────────

  async insertDemoUser(
    user: Omit<DemoUser, 'id' | 'created_at' | 'updated_at'>,
  ): Promise<number> {
    if (!AES_GUARDIAN_ROLES.includes(user.role)) {
      throw new Error(
        `insertDemoUser: invalid role "${user.role}". ` +
          `Approved roles: ${AES_GUARDIAN_ROLES.join(', ')}`,
      );
    }
    const result = await this.db.execute(
      `INSERT INTO demo_users (username, display_name, role) VALUES (?, ?, ?)`,
      [user.username, user.display_name, user.role],
    );
    return result.insertId!;
  }

  async getDemoUser(id: number): Promise<DemoUser | null> {
    const result = await this.db.query<DemoUser>(
      `SELECT * FROM demo_users WHERE id = ?`,
      [id],
    );
    return result.rows[0] ?? null;
  }

  async getDemoUserByUsername(username: string): Promise<DemoUser | null> {
    const result = await this.db.query<DemoUser>(
      `SELECT * FROM demo_users WHERE username = ?`,
      [username],
    );
    return result.rows[0] ?? null;
  }

  private async requireNurseIncidentOwner(requestingUserId: number): Promise<void> {
    if (!Number.isSafeInteger(requestingUserId) || requestingUserId <= 0) {
      throw new Error('Unauthorized: nurse incident access requires an authenticated user.');
    }
    const user = await this.getDemoUser(requestingUserId);
    if (!user || user.role !== 'exposed_professional') {
      throw new Error('Unauthorized: nurse incidents are restricted to their nurse owner.');
    }
  }

  private validateNurseIncidentDraft(draft: NurseIncidentDraft, status?: 'draft' | 'recorded'): void {
    const datePrecision = draft.incident_date_precision ?? 'legacy';
    const timePrecision = draft.incident_time_precision ?? 'legacy';
    const circumstancesCertainty = draft.circumstances_certainty ?? 'unanswered';

    if (!['exact', 'approximate', 'unknown', 'legacy'].includes(datePrecision)) {
      throw new Error('Unsupported nurse incident date precision.');
    }
    if (!['exact', 'approximate', 'unknown', 'legacy'].includes(timePrecision)) {
      throw new Error('Unsupported nurse incident time precision.');
    }
    if (!['known', 'partial', 'unknown', 'unanswered'].includes(circumstancesCertainty)) {
      throw new Error('Unsupported nurse incident circumstances certainty.');
    }

    if (datePrecision === 'exact') {
      if (draft.incident_date != null && !parseIsoDate(draft.incident_date)) {
        throw new Error('Nurse incident date must use YYYY-MM-DD.');
      }
      if (draft.incident_date_start != null || draft.incident_date_end != null) {
        throw new Error('Exact nurse incident date cannot include date bounds.');
      }
      if (status === 'recorded' && !draft.incident_date) {
        throw new Error('Required nurse incident details are incomplete.');
      }
    } else if (datePrecision === 'approximate') {
      if (draft.incident_date != null) {
        throw new Error('Approximate nurse incident date cannot include an exact date.');
      }
      if (draft.incident_date_start != null && !parseIsoDate(draft.incident_date_start)) {
        throw new Error('Approximate nurse incident date requires valid start and end dates.');
      }
      if (draft.incident_date_end != null && !parseIsoDate(draft.incident_date_end)) {
        throw new Error('Approximate nurse incident date requires valid start and end dates.');
      }
      if (draft.incident_date_start && draft.incident_date_end &&
        draft.incident_date_start > draft.incident_date_end) {
        throw new Error('Nurse incident date range is inverted.');
      }
      if (status === 'recorded' && (!draft.incident_date_start || !draft.incident_date_end)) {
        throw new Error('Approximate nurse incident date requires valid start and end dates.');
      }
    } else if (datePrecision === 'unknown') {
      if (draft.incident_date != null || draft.incident_date_start != null || draft.incident_date_end != null) {
        throw new Error('Unknown nurse incident date cannot include date values.');
      }
    }

    if (timePrecision === 'exact') {
      if (draft.incident_time != null && !/^([01]\d|2[0-3]):[0-5]\d$/.test(draft.incident_time)) {
        throw new Error('Nurse incident time must use HH:MM.');
      }
      if (draft.incident_time_start != null || draft.incident_time_end != null) {
        throw new Error('Exact nurse incident time cannot include time bounds.');
      }
      if (status === 'recorded' && !draft.incident_time) {
        throw new Error('Required nurse incident details are incomplete.');
      }
    } else if (timePrecision === 'approximate') {
      if (draft.incident_time != null) {
        throw new Error('Approximate nurse incident time cannot include an exact time.');
      }
      if (draft.incident_time_start != null && !/^([01]\d|2[0-3]):[0-5]\d$/.test(draft.incident_time_start)) {
        throw new Error('Approximate nurse incident time requires valid start and end times.');
      }
      if (draft.incident_time_end != null && !/^([01]\d|2[0-3]):[0-5]\d$/.test(draft.incident_time_end)) {
        throw new Error('Approximate nurse incident time requires valid start and end times.');
      }
      if (draft.incident_time_start && draft.incident_time_end) {
        const orderedSameDay = draft.incident_time_start <= draft.incident_time_end;
        const dateSpanAllowsOvernight = datePrecision === 'approximate' &&
          Boolean(draft.incident_date_start && draft.incident_date_end &&
            draft.incident_date_start < draft.incident_date_end);
        if (!orderedSameDay && !dateSpanAllowsOvernight) {
          throw new Error('Nurse incident time range is inverted.');
        }
      }
      if (status === 'recorded' && (!draft.incident_time_start || !draft.incident_time_end)) {
        throw new Error('Approximate nurse incident time requires valid start and end times.');
      }
    } else if (timePrecision === 'unknown') {
      if (draft.incident_time != null || draft.incident_time_start != null || draft.incident_time_end != null) {
        throw new Error('Unknown nurse incident time cannot include time values.');
      }
    }

    if (
      draft.incident_date != null &&
      !parseIsoDate(draft.incident_date)
    ) {
      throw new Error('Nurse incident date must use YYYY-MM-DD.');
    }
    if (
      draft.incident_time != null &&
      !/^([01]\d|2[0-3]):[0-5]\d$/.test(draft.incident_time)
    ) {
      throw new Error('Nurse incident time must use HH:MM.');
    }
    if (
      draft.exposure_type != null &&
      !['percutaneous_exposure', 'mucocutaneous_exposure', 'other'].includes(draft.exposure_type)
    ) {
      throw new Error('Unsupported nurse exposure type.');
    }
    if (
      draft.source_context_status != null &&
      !['not_recorded', 'unknown', 'context_only'].includes(draft.source_context_status)
    ) {
      throw new Error('Unsupported source context status.');
    }
    if (
      draft.body_fluid_category != null &&
      !['blood', 'potentially_infectious_body_fluid', 'unknown'].includes(draft.body_fluid_category)
    ) {
      throw new Error('Unsupported body-fluid category.');
    }
    if (
      draft.exposure_setting != null &&
      !['patient_care', 'specimen_handling', 'device_disposal', 'cleaning', 'other', 'unknown'].includes(draft.exposure_setting)
    ) {
      throw new Error('Unsupported exposure setting.');
    }
    if (draft.pep_note_owner != null && draft.pep_note_owner !== 'user') {
      throw new Error('PEP note owner must remain user-owned.');
    }
    if (draft.user_pep_note != null && typeof draft.user_pep_note !== 'string') {
      throw new Error('User PEP note must be text.');
    }
    if (draft.source_context_ref != null) {
      throw new Error('Source context references are disabled until an opaque token source is approved.');
    }
    if (draft.first_aid_steps_json != null) {
      let parsed: unknown;
      try {
        parsed = JSON.parse(draft.first_aid_steps_json);
      } catch {
        throw new Error('First-aid checklist data is malformed.');
      }
      if (!Array.isArray(parsed) || parsed.some((step: NurseFirstAidStepRecord) =>
        !step ||
        !['wash', 'rinse', 'antiseptic'].includes(step.step) ||
        !['completed', 'not_completed'].includes(step.status) ||
        typeof step.recordedAt !== 'string' ||
        Number.isNaN(Date.parse(step.recordedAt))
      )) {
        throw new Error('First-aid checklist data is malformed.');
      }
    }
    for (const field of [
      draft.timezone_id,
      draft.anatomical_location,
      draft.device_or_mechanism,
      draft.nursing_activity,
      draft.circumstances,
    ]) {
      if (field != null && typeof field !== 'string') {
        throw new Error('Nurse incident fields must be text.');
      }
    }
    if (
      draft.timezone_offset_minutes != null &&
      (!Number.isInteger(draft.timezone_offset_minutes) ||
        draft.timezone_offset_minutes < -840 ||
        draft.timezone_offset_minutes > 840)
    ) {
      throw new Error('Timezone offset must be a valid minute offset.');
    }
  }

  async createNurseIncident(
    requestingUserId: number,
    draft: NurseIncidentDraft,
    idempotencyKey: string,
  ): Promise<number> {
    await this.requireNurseIncidentOwner(requestingUserId);
    const protectedFields = [
      'owner_user_id',
      'is_synthetic',
      'status',
      'personal_lifecycle',
      'personal_lifecycle_changed_at',
      'closed_at',
    ];
    if (protectedFields.some(field =>
      Object.prototype.hasOwnProperty.call(draft, field),
    )) {
      throw new Error('Incident creation cannot set ownership, synthetic status or lifecycle.');
    }
    const normalizedDraft: NurseIncidentDraft = {
      ...draft,
      pep_note_owner: draft.user_pep_note !== undefined ? 'user' : draft.pep_note_owner,
      incident_date_precision: draft.incident_date_precision ??
        (draft.incident_date !== undefined ? 'exact' : 'legacy'),
      incident_time_precision: draft.incident_time_precision ??
        (draft.incident_time !== undefined ? 'exact' : 'legacy'),
      circumstances_certainty: draft.circumstances_certainty ??
        (draft.circumstances !== undefined ? 'known' : 'unanswered'),
    };
    this.validateNurseIncidentDraft(normalizedDraft);
    if (!idempotencyKey.trim() || idempotencyKey.length > 128) {
      throw new Error('A valid nurse incident idempotency key is required.');
    }
    const existing = await this.db.query<{ id: number }>(
      `SELECT id FROM nurse_incidents WHERE owner_user_id = ? AND idempotency_key = ?`,
      [requestingUserId, idempotencyKey],
    );
    if (existing.rows[0]) return existing.rows[0].id;

    const now = new Date().toISOString();
    const uncertaintyColumns = await this.db.query<{ name: string }>(
      `PRAGMA table_info(nurse_incidents)`,
    );
    const hasUncertaintyColumns = uncertaintyColumns.rows.some(row =>
      row.name === 'incident_date_precision');
    const hasPersonalColumns = uncertaintyColumns.rows.some(row =>
      row.name === 'personal_lifecycle');
    if (!hasUncertaintyColumns) {
      const legacyResult = await this.db.execute(
        `INSERT INTO nurse_incidents (
          owner_user_id, idempotency_key, incident_date, incident_time,
          timezone_id, timezone_offset_minutes, exposure_type, anatomical_location,
          device_or_mechanism, nursing_activity, circumstances, source_context_status,
          source_context_ref, first_aid_steps_json, status, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft', ?, ?)`,
        [
          requestingUserId,
          idempotencyKey,
          normalizedDraft.incident_date ?? null,
          normalizedDraft.incident_time ?? null,
          normalizedDraft.timezone_id ?? 'UTC',
          normalizedDraft.timezone_offset_minutes ?? 0,
          normalizedDraft.exposure_type ?? null,
          normalizedDraft.anatomical_location ?? null,
          normalizedDraft.device_or_mechanism ?? null,
          normalizedDraft.nursing_activity ?? null,
          normalizedDraft.circumstances ?? null,
          normalizedDraft.source_context_status ?? 'not_recorded',
          normalizedDraft.source_context_ref ?? null,
          normalizedDraft.first_aid_steps_json ?? '[]',
          now,
          now,
        ],
      );
      return legacyResult.insertId!;
    }
    if (!hasPersonalColumns) {
      const result = await this.db.execute(
        `INSERT INTO nurse_incidents (
          owner_user_id, idempotency_key, incident_date, incident_time,
          incident_date_precision, incident_date_start, incident_date_end,
          incident_time_precision, incident_time_start, incident_time_end,
          circumstances_certainty,
          timezone_id, timezone_offset_minutes, exposure_type, anatomical_location,
          device_or_mechanism, nursing_activity, circumstances, source_context_status,
          source_context_ref, first_aid_steps_json, status, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          requestingUserId,
          idempotencyKey,
          normalizedDraft.incident_date ?? null,
          normalizedDraft.incident_time ?? null,
          normalizedDraft.incident_date_precision,
          normalizedDraft.incident_date_start ?? null,
          normalizedDraft.incident_date_end ?? null,
          normalizedDraft.incident_time_precision,
          normalizedDraft.incident_time_start ?? null,
          normalizedDraft.incident_time_end ?? null,
          normalizedDraft.circumstances_certainty,
          normalizedDraft.timezone_id ?? 'UTC',
          normalizedDraft.timezone_offset_minutes ?? 0,
          normalizedDraft.exposure_type ?? null,
          normalizedDraft.anatomical_location ?? null,
          normalizedDraft.device_or_mechanism ?? null,
          normalizedDraft.nursing_activity ?? null,
          normalizedDraft.circumstances ?? null,
          normalizedDraft.source_context_status ?? 'not_recorded',
          normalizedDraft.source_context_ref ?? null,
          normalizedDraft.first_aid_steps_json ?? '[]',
          'draft',
          now,
          now,
        ],
      );
      return result.insertId!;
    }
    const result = await this.db.execute(
      `INSERT INTO nurse_incidents (
        owner_user_id, idempotency_key, incident_date, incident_time,
        incident_date_precision, incident_date_start, incident_date_end,
        incident_time_precision, incident_time_start, incident_time_end,
        circumstances_certainty,
        timezone_id, timezone_offset_minutes, exposure_type, anatomical_location,
        device_or_mechanism, nursing_activity, circumstances, source_context_status,
        source_context_ref, first_aid_steps_json, status,
        personal_lifecycle, body_fluid_category, exposure_setting,
        user_pep_note, pep_note_owner, personal_lifecycle_changed_at, closed_at,
        created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        requestingUserId,
        idempotencyKey,
        normalizedDraft.incident_date ?? null,
        normalizedDraft.incident_time ?? null,
        normalizedDraft.incident_date_precision,
        normalizedDraft.incident_date_start ?? null,
        normalizedDraft.incident_date_end ?? null,
        normalizedDraft.incident_time_precision,
        normalizedDraft.incident_time_start ?? null,
        normalizedDraft.incident_time_end ?? null,
        normalizedDraft.circumstances_certainty,
        normalizedDraft.timezone_id ?? 'UTC',
        normalizedDraft.timezone_offset_minutes ?? 0,
        normalizedDraft.exposure_type ?? null,
        normalizedDraft.anatomical_location ?? null,
        normalizedDraft.device_or_mechanism ?? null,
        normalizedDraft.nursing_activity ?? null,
        normalizedDraft.circumstances ?? null,
        normalizedDraft.source_context_status ?? 'not_recorded',
        normalizedDraft.source_context_ref ?? null,
        normalizedDraft.first_aid_steps_json ?? '[]',
        'draft',
        'draft',
        normalizedDraft.body_fluid_category ?? 'unknown',
        normalizedDraft.exposure_setting ?? 'unknown',
        normalizedDraft.user_pep_note ?? null,
        normalizedDraft.pep_note_owner ?? 'user',
        now,
        null,
        now,
        now,
      ],
    );
    return result.insertId!;
  }

  async updateNurseIncident(
    incidentId: number,
    requestingUserId: number,
    draft: NurseIncidentDraft,
    status?: 'draft' | 'recorded',
  ): Promise<void> {
    await this.requireNurseIncidentOwner(requestingUserId);
    const normalizedDraft: NurseIncidentDraft = {
      ...draft,
      pep_note_owner: draft.user_pep_note !== undefined ? 'user' : draft.pep_note_owner,
    };
    this.validateNurseIncidentDraft(normalizedDraft, status);
    const existing = await this.db.query<NurseIncident>(
      `SELECT * FROM nurse_incidents WHERE id = ? AND owner_user_id = ?`,
      [incidentId, requestingUserId],
    );
    const current = existing.rows[0];
    if (!current) throw new Error('Nurse incident was not found or is inaccessible.');
    if (current.personal_lifecycle === 'closed') {
      throw new Error('Closed personal exposure records are archived and cannot be edited.');
    }
    if (current.status === 'recorded' && status === 'draft') {
      throw new Error('A recorded nurse incident cannot return to draft.');
    }
    if (status === 'recorded' && (
      (normalizedDraft.incident_date_precision ?? current.incident_date_precision ?? 'legacy') === 'legacy' ||
      (normalizedDraft.incident_time_precision ?? current.incident_time_precision ?? 'legacy') === 'legacy' ||
      !(normalizedDraft.exposure_type ?? current.exposure_type) ||
      !(normalizedDraft.nursing_activity ?? current.nursing_activity) ||
      ((normalizedDraft.circumstances_certainty ?? current.circumstances_certainty) === 'unanswered')
    )) {
      throw new Error('Required nurse incident details are incomplete.');
    }

    const fields: string[] = [];
    const values: unknown[] = [];
    const uncertaintyColumns = await this.db.query<{ name: string }>(
      `PRAGMA table_info(nurse_incidents)`,
    );
    const hasUncertaintyColumns = uncertaintyColumns.rows.some(row =>
      row.name === 'incident_date_precision');
    const hasPersonalColumns = uncertaintyColumns.rows.some(row =>
      row.name === 'personal_lifecycle');
    const allowedFields: Array<keyof NurseIncidentDraft> = [
      'incident_date',
      'incident_time',
      'incident_date_precision',
      'incident_date_start',
      'incident_date_end',
      'incident_time_precision',
      'incident_time_start',
      'incident_time_end',
      'circumstances_certainty',
      'timezone_id',
      'timezone_offset_minutes',
      'exposure_type',
      'anatomical_location',
      'device_or_mechanism',
      'nursing_activity',
      'circumstances',
      'source_context_status',
      'source_context_ref',
      'first_aid_steps_json',
      'body_fluid_category',
      'exposure_setting',
      'user_pep_note',
      'pep_note_owner',
    ];
    for (const field of allowedFields) {
      if (!hasPersonalColumns && [
        'body_fluid_category',
        'exposure_setting',
        'user_pep_note',
        'pep_note_owner',
        'personal_lifecycle',
      ].includes(field)) continue;
      if (!hasUncertaintyColumns && [
        'incident_date_precision',
        'incident_date_start',
        'incident_date_end',
        'incident_time_precision',
        'incident_time_start',
        'incident_time_end',
        'circumstances_certainty',
      ].includes(field)) continue;
      if (normalizedDraft[field] !== undefined) {
        fields.push(`${field} = ?`);
        values.push(normalizedDraft[field]);
      }
    }
    const now = new Date().toISOString();
    const nextStatus = status ?? current.status;
    fields.push('updated_at = ?', 'status = ?');
    values.push(now, nextStatus);
    if (hasPersonalColumns) {
      if (nextStatus === 'recorded' && current.personal_lifecycle === 'draft') {
        fields.push('personal_lifecycle = ?', 'personal_lifecycle_changed_at = ?');
        values.push('recorded', now);
      }
    }
    values.push(incidentId, requestingUserId);
    await this.db.execute(
      `UPDATE nurse_incidents SET ${fields.join(', ')}
       WHERE id = ? AND owner_user_id = ?`,
      values,
    );
  }

  async transitionPersonalExposureRecord(
    incidentId: number,
    requestingUserId: number,
    to: import('./types').PersonalExposureLifecycle,
  ): Promise<void> {
    await this.requireNurseIncidentOwner(requestingUserId);
    const incident = await this.db.query<
      NurseIncident & { personal_lifecycle?: import('./types').PersonalExposureLifecycle }
    >(
      `SELECT * FROM nurse_incidents WHERE id = ? AND owner_user_id = ?`,
      [incidentId, requestingUserId],
    );
    const current = incident.rows[0];
    if (!current) throw new Error('Personal exposure record was not found or is inaccessible.');

    const from = current.personal_lifecycle ?? 'draft';
    const allowed: Record<import('./types').PersonalExposureLifecycle, import('./types').PersonalExposureLifecycle[]> = {
      draft: ['recorded'],
      recorded: ['under_follow_up', 'closed'],
      under_follow_up: ['closed'],
      closed: [],
    };
    if (!allowed[from].includes(to)) {
      throw new Error(`Invalid personal exposure lifecycle transition from "${from}" to "${to}".`);
    }

    const now = new Date().toISOString();
    if (to === 'recorded') {
      await this.db.execute(
        `UPDATE nurse_incidents
         SET status = 'recorded',
             personal_lifecycle = 'recorded',
             personal_lifecycle_changed_at = ?,
             updated_at = ?
         WHERE id = ? AND owner_user_id = ?`,
        [now, now, incidentId, requestingUserId],
      );
      return;
    }
    if (to === 'closed') {
      await this.db.execute(
        `UPDATE nurse_incidents
         SET personal_lifecycle = 'closed',
             personal_lifecycle_changed_at = ?,
             closed_at = ?,
             updated_at = ?
         WHERE id = ? AND owner_user_id = ?`,
        [now, now, now, incidentId, requestingUserId],
      );
      return;
    }
    await this.db.execute(
      `UPDATE nurse_incidents
       SET personal_lifecycle = 'under_follow_up',
           personal_lifecycle_changed_at = ?,
           updated_at = ?
       WHERE id = ? AND owner_user_id = ?`,
      [now, now, incidentId, requestingUserId],
    );
  }

  async deletePersonalExposureRecord(
    incidentId: number,
    requestingUserId: number,
    confirmedByUser: boolean,
  ): Promise<void> {
    if (confirmedByUser !== true) {
      throw new Error('Personal exposure record deletion requires explicit user confirmation.');
    }
    await this.requireNurseIncidentOwner(requestingUserId);
    const current = await this.db.query<{ id: number }>(
      `SELECT id FROM nurse_incidents WHERE id = ? AND owner_user_id = ?`,
      [incidentId, requestingUserId],
    );
    if (!current.rows[0]) {
      await this.db.execute(
        `DELETE FROM pillar_a_b_handoff
         WHERE owner_user_id = ? AND incident_id = ?`,
        [requestingUserId, incidentId],
      );
      return;
    }

    await this.db.transaction(async tx => {
      const plan = await tx.query<{ id: number }>(
        `SELECT id FROM care_plans WHERE incident_id = ? AND owner_user_id = ?`,
        [incidentId, requestingUserId],
      );
      if (plan.rows[0]) {
        await tx.execute(
          `DELETE FROM care_follow_up_reminders
           WHERE owner_user_id = ?
             AND milestone_id IN (
               SELECT fm.id FROM follow_up_milestones fm
               WHERE fm.care_plan_id = ?
             )`,
          [requestingUserId, plan.rows[0].id],
        );
        await tx.execute(
          `UPDATE care_plans SET incident_id = NULL, updated_at = ?
           WHERE id = ? AND owner_user_id = ?`,
          [new Date().toISOString(), plan.rows[0].id, requestingUserId],
        );
      }
      await tx.execute(
        `DELETE FROM nurse_incidents WHERE id = ? AND owner_user_id = ?`,
        [incidentId, requestingUserId],
      );
    });
  }

  async createPillarAtoBExposureHandoff(
    incidentId: number,
    requestingUserId: number,
    confirmedByUser: boolean,
  ): Promise<PillarAtoBExposureHandoff> {
    if (confirmedByUser !== true) {
      throw new Error('Pillar A to B handoff requires explicit user confirmation.');
    }
    const incident = await this.db.query<NurseIncident>(
      `SELECT * FROM nurse_incidents WHERE id = ? AND owner_user_id = ?`,
      [incidentId, requestingUserId],
    );
    const record = incident.rows[0];
    if (!record) throw new Error('Personal exposure record was not found or is inaccessible.');
    let exposureDate: PillarAtoBExposureHandoff['exposureDate'];
    if (record.incident_date_precision === 'approximate') {
      if (!record.incident_date_start || !record.incident_date_end) {
        throw new Error('Pillar A to B handoff requires a valid approximate exposure date range.');
      }
      exposureDate = {
        state: 'approximate',
        start: record.incident_date_start,
        end: record.incident_date_end,
      };
    } else if (record.incident_date_precision === 'exact') {
      if (!record.incident_date) {
        throw new Error('Pillar A to B handoff requires a usable exact exposure date.');
      }
      exposureDate = { state: 'exact', value: record.incident_date };
    } else if (record.incident_date_precision === 'unknown') {
      exposureDate = { state: 'unknown' };
    } else if (record.incident_date_precision === 'legacy') {
      exposureDate = { state: 'uncertain' };
    } else {
      throw new Error('Pillar A to B handoff requires a supported exposure-date precision.');
    }
    const exposureType = record.exposure_type &&
      ['percutaneous_exposure', 'mucocutaneous_exposure', 'other'].includes(record.exposure_type)
      ? record.exposure_type
      : 'unknown';
    const handoff: PillarAtoBExposureHandoff = {
      confirmedByUser: true,
      exposureType,
      exposureDate,
      bodyFluidCategory: record.body_fluid_category ?? 'unknown',
    };
    serializePillarAtoBExposureHandoff(handoff);
    await this.db.execute(
      `INSERT INTO pillar_a_b_handoff (
        owner_user_id, incident_id, exposure_type, exposure_date,
        body_fluid_category, confirmed_at
      ) VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(owner_user_id, incident_id) DO UPDATE SET
        exposure_type = excluded.exposure_type,
        exposure_date = excluded.exposure_date,
        body_fluid_category = excluded.body_fluid_category,
        confirmed_at = excluded.confirmed_at`,
      [
        requestingUserId,
        incidentId,
        handoff.exposureType,
        JSON.stringify(handoff.exposureDate),
        handoff.bodyFluidCategory,
        new Date().toISOString(),
      ],
    );
    return handoff;
  }

  async getPillarAtoBExposureHandoff(
    incidentId: number,
    requestingUserId: number,
  ): Promise<PillarAtoBExposureHandoff | null> {
    await this.requireNurseIncidentOwner(requestingUserId);
    const result = await this.db.query<{
      exposure_type: PillarAtoBExposureHandoff['exposureType'];
      exposure_date: string;
      body_fluid_category: PillarAtoBExposureHandoff['bodyFluidCategory'];
    }>(
      `SELECT exposure_type, exposure_date, body_fluid_category
       FROM pillar_a_b_handoff
       WHERE owner_user_id = ? AND incident_id = ?`,
      [requestingUserId, incidentId],
    );
    const row = result.rows[0];
    if (!row) return null;
    let exposureDate: PillarAtoBExposureHandoff['exposureDate'];
    try {
      exposureDate = JSON.parse(row.exposure_date);
    } catch {
      return null;
    }
    const handoff: PillarAtoBExposureHandoff = {
      confirmedByUser: true,
      exposureType: row.exposure_type,
      exposureDate,
      bodyFluidCategory: row.body_fluid_category,
    };
    serializePillarAtoBExposureHandoff(handoff);
    return handoff;
  }

  async getNurseIncidentById(
    incidentId: number,
    requestingUserId: number,
  ): Promise<NurseIncident | null> {
    await this.requireNurseIncidentOwner(requestingUserId);
    const result = await this.db.query<NurseIncident>(
      `SELECT * FROM nurse_incidents WHERE id = ? AND owner_user_id = ?`,
      [incidentId, requestingUserId],
    );
    return result.rows[0] ?? null;
  }

  async getNurseIncidentExportSnapshot(
    incidentId: number,
    requestingUserId: number,
  ): Promise<import('./types').NurseIncidentExportSnapshot | null> {
    await this.requireNurseIncidentOwner(requestingUserId);
    const incident = await this.getNurseIncidentById(incidentId, requestingUserId);
    if (!incident || incident.status !== 'recorded' || incident.is_synthetic !== 0) return null;
    const carePlan = await this.getNurseCarePlanByIncident(incidentId, requestingUserId);
    return { incident, carePlan };
  }

  async listNurseIncidents(requestingUserId: number): Promise<NurseIncident[]> {
    await this.requireNurseIncidentOwner(requestingUserId);
    const result = await this.db.query<NurseIncident>(
      `SELECT * FROM nurse_incidents WHERE owner_user_id = ? ORDER BY updated_at DESC, id DESC`,
      [requestingUserId],
    );
    return result.rows;
  }

  private async requireCareClinician(userId: number): Promise<DemoUser> {
    if (!Number.isSafeInteger(userId) || userId <= 0) {
      throw new Error('Unauthorized: clinician care access requires an authenticated user.');
    }
    const user = await this.getDemoUser(userId);
    if (!user || user.role !== 'oh_professional') {
      throw new Error('Unauthorized: care plans are restricted to the assigned clinician.');
    }
    return user;
  }

  private validateCareDate(value: string | null | undefined, label: string): void {
    if (value != null && !parseIsoDate(value)) {
      throw new Error(`${label} must use a valid YYYY-MM-DD local date.`);
    }
  }

  private validateCarePlanDraft(draft: CarePlanDraft): void {
    if (!draft.plan_version.trim() || draft.plan_version.length > 32) {
      throw new Error('A care plan version is required.');
    }
    if (!draft.protocol_reviewer_name?.trim() ||
        !draft.protocol_reviewer_role?.trim() ||
        !/^\d{4}-\d{2}-\d{2}$/.test(draft.protocol_approval_date ?? '') ||
        !draft.protocol_approval_date ||
        !parseIsoDate(draft.protocol_approval_date)) {
      throw new Error('Care plan activation requires the approved protocol version, reviewer name/role, and approval date.');
    }
    this.validateCareDate(draft.consultation_date, 'Consultation date');
    this.validateCareDate(draft.j0_completed_at?.slice(0, 10), 'J0 completion date');
    if (draft.clinician_private_note && draft.clinician_private_note.length > 1000) {
      throw new Error('Clinician-only note is too long.');
    }
    const validCodes: CareMilestoneCode[] = ['J0', 'J15', 'M1_5', 'M3'];
    const seen = new Set<CareMilestoneCode>();
    for (const milestone of draft.milestones) {
      if (!validCodes.includes(milestone.milestone_code) || seen.has(milestone.milestone_code)) {
        throw new Error('Care plan milestones must use each supported code at most once.');
      }
      seen.add(milestone.milestone_code);
      this.validateCareDate(milestone.target_date, 'Milestone date');
      if (milestone.status === 'planned' && !milestone.target_date) {
        throw new Error('A planned milestone requires a local target date.');
      }
      if (milestone.milestone_code === 'J15' && draft.j15_indicated !== 1 &&
        milestone.status !== 'not_applicable') {
        throw new Error('J15 must remain not applicable until a clinician explicitly indicates it.');
      }
      if (milestone.milestone_code === 'J15' && draft.j15_indicated === 1 &&
        milestone.status === 'not_applicable') {
        throw new Error('An indicated J15 milestone needs an explicit target status.');
      }
      if (milestone.status === 'completed') {
        throw new Error('New milestone plans cannot assert completion without clinician provenance.');
      }
    }
    if (seen.size !== validCodes.length) {
      throw new Error('Care plan must define J0, J15, M1.5, and M3 milestone states.');
    }
  }

  async createCarePlan(
    requestingClinicianId: number,
    draft: CarePlanDraft,
  ): Promise<number> {
    const creationDraft: CarePlanDraft = {
      ...draft,
      milestones: draft.milestones.map(milestone => ({ ...milestone })),
    };
    await this.requireCareClinician(requestingClinicianId);
    this.validateCarePlanDraft(creationDraft);
    return this.withStartupApprovalLock(async () => {
      const startupApproval = { ...this.startupProtocolVerification };
      if (!startupApproval.active) {
        throw new Error('Care plan activation unavailable: startup protocol approval verification failed closed.');
      }
      return this.db.transaction(
        tx => insertAuthorizedCarePlan(tx, {
          requestingClinicianId,
          startupApproval,
          draft: creationDraft,
          createdAt: new Date().toISOString(),
        }),
        { immediate: true },
      );
    });
  }

  async listUnassignedRecordedIncidentsForClinician(
    requestingClinicianId: number,
  ): Promise<ClinicianUnassignedIncident[]> {
    await this.requireCareClinician(requestingClinicianId);
    const uncertaintyColumns = await this.db.query<{ name: string }>(
      `PRAGMA table_info(nurse_incidents)`,
    );
    const hasUncertaintyColumns = uncertaintyColumns.rows.some(row =>
      row.name === 'incident_date_precision');
    const precisionSelect = hasUncertaintyColumns
      ? `, ni.incident_date_precision, ni.incident_date_start, ni.incident_date_end,
              ni.incident_time_precision, ni.incident_time_start, ni.incident_time_end,
              ni.circumstances_certainty`
      : '';
    const orderExpr = hasUncertaintyColumns
      ? `COALESCE(ni.incident_date, ni.incident_date_start) DESC, ni.id DESC`
      : `ni.incident_date DESC, ni.id DESC`;
    const result = await this.db.query<ClinicianUnassignedIncident>(
      `SELECT ni.id, ni.incident_date, ni.incident_time, ni.circumstances,
              ni.exposure_type, ni.is_synthetic${precisionSelect}
       FROM nurse_incidents ni
       LEFT JOIN care_plans cp ON cp.incident_id = ni.id
       WHERE ni.status = 'recorded' AND ni.is_synthetic = 0 AND cp.id IS NULL
       ORDER BY ${orderExpr}`,
    );
    return result.rows;
  }

  private async getMilestonesForCarePlan(carePlanId: number): Promise<FollowUpMilestone[]> {
    const result = await this.db.query<FollowUpMilestone>(
      `SELECT * FROM follow_up_milestones WHERE care_plan_id = ?
       ORDER BY CASE milestone_code
         WHEN 'J0' THEN 0 WHEN 'J15' THEN 1 WHEN 'M1_5' THEN 2 ELSE 3 END`,
      [carePlanId],
    );
    return result.rows;
  }

  private sanitizeHistoricalCarePlanProjection<T extends {
    id: number;
    plan_version: string;
    milestones: FollowUpMilestone[];
  }>(plan: T, isCurrent: boolean): T {
    if (isCurrent) return plan;
    return {
      ...plan,
      plan_version: 'HISTORICAL_UNVERIFIED',
      referent_type: null,
      orientation_status: 'pending',
      consultation_occurred: 'pending',
      consultation_date: null,
      consultation_provenance: null,
      j0_serology_status: 'pending',
      j0_completed_at: null,
      j0_provenance: null,
      j15_indicated: 0,
      j15_condition_note: null,
      milestones: plan.milestones.map(milestone => ({
        ...milestone,
        target_date: null,
        status: 'not_applicable',
        completed_at: null,
        updated_by_role: null,
        updated_by_user_id: null,
      })),
    } as T;
  }

  async getNurseCarePlanByIncident(
    incidentId: number,
    requestingUserId: number,
  ): Promise<NurseCarePlanProjection | null> {
    await this.requireNurseIncidentOwner(requestingUserId);
    const result = await this.db.query<Omit<NurseCarePlanProjection, 'milestones' | 'clinician_private_note' | 'assigned_clinician_user_id'>>(
      `SELECT id, incident_id, owner_user_id, plan_version, referent_type,
        orientation_status, consultation_occurred, consultation_date,
        consultation_provenance, j0_serology_status, j0_completed_at,
        j0_provenance, j15_indicated, j15_condition_note
       FROM care_plans WHERE incident_id = ? AND owner_user_id = ?`,
      [incidentId, requestingUserId],
    );
    const plan = result.rows[0];
    if (!plan) return null;
    const projection: NurseCarePlanProjection = {
      ...plan,
      milestones: await this.getMilestonesForCarePlan(plan.id),
    };
    return this.sanitizeHistoricalCarePlanProjection(
      projection,
      await this.isCurrentApprovedCarePlan(plan.id),
    );
  }

  async listNurseCarePlans(requestingUserId: number): Promise<NurseCarePlanProjection[]> {
    await this.requireNurseIncidentOwner(requestingUserId);
    const result = await this.db.query<Omit<NurseCarePlanProjection, 'milestones' | 'clinician_private_note' | 'assigned_clinician_user_id'>>(
      `SELECT id, incident_id, owner_user_id, plan_version, referent_type,
        orientation_status, consultation_occurred, consultation_date,
        consultation_provenance, j0_serology_status, j0_completed_at,
        j0_provenance, j15_indicated, j15_condition_note
       FROM care_plans WHERE owner_user_id = ? ORDER BY updated_at DESC, id DESC`,
      [requestingUserId],
    );
    return Promise.all(result.rows.map(async plan => {
      const projection: NurseCarePlanProjection = {
        ...plan,
        milestones: await this.getMilestonesForCarePlan(plan.id),
      };
      return this.sanitizeHistoricalCarePlanProjection(
        projection,
        await this.isCurrentApprovedCarePlan(plan.id),
      );
    }));
  }

  async listClinicianCarePlans(
    requestingClinicianId: number,
  ): Promise<Array<Pick<ClinicianCarePlanProjection, 'id' | 'incident_id' | 'plan_version' | 'referent_type' | 'orientation_status'>>> {
    await this.requireCareClinician(requestingClinicianId);
    const result = await this.db.query<Pick<ClinicianCarePlanProjection, 'id' | 'incident_id' | 'plan_version' | 'referent_type' | 'orientation_status'>>(
      `SELECT id, incident_id, owner_user_id, plan_version, referent_type, orientation_status
       FROM care_plans WHERE assigned_clinician_user_id = ?
       ORDER BY updated_at DESC, id DESC`,
      [requestingClinicianId],
    );
    return Promise.all(result.rows.map(async plan => ({
      ...plan,
      referent_type: await this.isCurrentApprovedCarePlan(plan.id)
        ? plan.referent_type
        : null,
      plan_version: await this.isCurrentApprovedCarePlan(plan.id)
        ? plan.plan_version
        : 'HISTORICAL_UNVERIFIED',
      orientation_status: await this.isCurrentApprovedCarePlan(plan.id)
        ? plan.orientation_status
        : 'pending',
    })));
  }

  async getClinicianCarePlan(
    carePlanId: number,
    requestingClinicianId: number,
  ): Promise<ClinicianCarePlanProjection | null> {
    await this.requireCareClinician(requestingClinicianId);
    const result = await this.db.query<Omit<ClinicianCarePlanProjection, 'milestones'>>(
      `SELECT id, incident_id, owner_user_id, assigned_clinician_user_id,
        plan_version, referent_type, orientation_status, consultation_occurred,
        consultation_date, consultation_provenance, j0_serology_status,
        j0_completed_at, j0_provenance, j15_indicated, j15_condition_note,
        clinician_private_note
       FROM care_plans WHERE id = ? AND assigned_clinician_user_id = ?`,
      [carePlanId, requestingClinicianId],
    );
    const plan = result.rows[0];
    if (!plan) return null;
    const projection: ClinicianCarePlanProjection = {
      ...plan,
      milestones: await this.getMilestonesForCarePlan(plan.id),
    };
    const isCurrent = await this.isCurrentApprovedCarePlan(plan.id);
    const sanitized = this.sanitizeHistoricalCarePlanProjection(projection, isCurrent);
    if (!isCurrent) {
      return { ...sanitized, clinician_private_note: null };
    }
    return sanitized;
  }

  async getClinicianIncidentExportSnapshot(
    incidentId: number,
    requestingClinicianId: number,
  ): Promise<import('./types').ClinicianIncidentExportSnapshot | null> {
    await this.requireCareClinician(requestingClinicianId);
    const incidentResult = await this.db.query<NurseIncident>(
      `SELECT * FROM nurse_incidents
       WHERE id = ? AND status = 'recorded' AND is_synthetic = 0`,
      [incidentId],
    );
    const incident = incidentResult.rows[0];
    if (!incident) return null;

    const assignedPlan = await this.db.query<Omit<ClinicianCarePlanProjection, 'milestones'>>(
      `SELECT id, incident_id, owner_user_id, assigned_clinician_user_id,
        plan_version, referent_type, orientation_status, consultation_occurred,
        consultation_date, consultation_provenance, j0_serology_status,
        j0_completed_at, j0_provenance, j15_indicated, j15_condition_note,
        clinician_private_note
       FROM care_plans
       WHERE incident_id = ? AND assigned_clinician_user_id = ?`,
      [incidentId, requestingClinicianId],
    );
    const ownedPlan = assignedPlan.rows[0];
    if (ownedPlan) {
      const carePlan: import('./types').NurseCarePlanProjection = this.sanitizeHistoricalCarePlanProjection({
        id: ownedPlan.id,
        incident_id: ownedPlan.incident_id,
        owner_user_id: ownedPlan.owner_user_id,
        plan_version: ownedPlan.plan_version,
        referent_type: ownedPlan.referent_type,
        orientation_status: ownedPlan.orientation_status,
        consultation_occurred: ownedPlan.consultation_occurred,
        consultation_date: ownedPlan.consultation_date,
        consultation_provenance: ownedPlan.consultation_provenance,
        j0_serology_status: ownedPlan.j0_serology_status,
        j0_completed_at: ownedPlan.j0_completed_at,
        j0_provenance: ownedPlan.j0_provenance,
        j15_indicated: ownedPlan.j15_indicated,
        j15_condition_note: ownedPlan.j15_condition_note,
        milestones: await this.getMilestonesForCarePlan(ownedPlan.id),
      }, await this.isCurrentApprovedCarePlan(ownedPlan.id));
      return { incident, carePlan, carePlanAssignedToClinician: true };
    }

    const unassigned = await this.listUnassignedRecordedIncidentsForClinician(requestingClinicianId);
    if (!unassigned.some(item => item.id === incidentId)) {
      throw new Error('Unauthorized: incident is not owned or available to this clinician.');
    }
    return { incident, carePlan: null, carePlanAssignedToClinician: false };
  }

  private async requireOwnedCarePlan(
    carePlanId: number,
    userId: number,
    actor: ConsultationProvenance,
  ): Promise<void> {
    const clause = actor === 'nurse'
      ? 'owner_user_id = ?'
      : 'assigned_clinician_user_id = ?';
    const result = await this.db.query<{ id: number }>(
      `SELECT id FROM care_plans WHERE id = ? AND ${clause}`,
      [carePlanId, userId],
    );
    if (!result.rows[0]) {
      throw new Error('Care plan was not found or is inaccessible.');
    }
  }

  async updateConsultationStatus(
    carePlanId: number,
    requestingUserId: number,
    status: ConsultationOccurred,
    consultationDate?: string | null,
  ): Promise<void> {
    this.requireTransientClinicalCareContent();
    await this.requireNurseIncidentOwner(requestingUserId);
    this.validateCareDate(consultationDate, 'Consultation date');
    await this.requireOwnedCarePlan(carePlanId, requestingUserId, 'nurse');
    if (status === 'yes' && !consultationDate) {
      throw new Error('A consultation date is required when confirmation is yes.');
    }
    await this.db.execute(
      `UPDATE care_plans SET consultation_occurred = ?, consultation_date = ?,
        consultation_provenance = ?, updated_at = ?
       WHERE id = ? AND owner_user_id = ?`,
      [
        status,
        status === 'pending' ? null : consultationDate ?? null,
        status === 'pending' ? null : 'nurse',
        new Date().toISOString(),
        carePlanId,
        requestingUserId,
      ],
    );
  }

  async updateConsultationStatusByClinician(
    carePlanId: number,
    requestingClinicianId: number,
    status: ConsultationOccurred,
    consultationDate?: string | null,
  ): Promise<void> {
    this.requireTransientClinicalCareContent();
    await this.requireCareClinician(requestingClinicianId);
    this.validateCareDate(consultationDate, 'Consultation date');
    await this.requireOwnedCarePlan(carePlanId, requestingClinicianId, 'clinician');
    if (status === 'yes' && !consultationDate) {
      throw new Error('A consultation date is required when confirmation is yes.');
    }
    await this.db.execute(
      `UPDATE care_plans SET consultation_occurred = ?, consultation_date = ?,
        consultation_provenance = ?, updated_at = ?
       WHERE id = ? AND assigned_clinician_user_id = ?`,
      [
        status,
        status === 'pending' ? null : consultationDate ?? null,
        status === 'pending' ? null : 'clinician',
        new Date().toISOString(),
        carePlanId,
        requestingClinicianId,
      ],
    );
  }

  async updateJ0SerologyStatus(
    carePlanId: number,
    requestingClinicianId: number,
    status: J0SerologyStatus,
    completionDate?: string | null,
  ): Promise<void> {
    this.requireTransientClinicalCareContent();
    await this.requireCareClinician(requestingClinicianId);
    this.validateCareDate(completionDate, 'J0 completion date');
    await this.requireOwnedCarePlan(carePlanId, requestingClinicianId, 'clinician');
    if (status === 'completed' && !completionDate) {
      throw new Error('A completion date is required for completed J0 status.');
    }
    const now = new Date().toISOString();
    await this.db.execute(
      `UPDATE care_plans SET j0_serology_status = ?, j0_completed_at = ?,
        j0_provenance = ?, updated_at = ? WHERE id = ?`,
      [
        status,
        status === 'completed' ? completionDate : null,
        status === 'completed' ? 'clinician' : null,
        now,
        carePlanId,
      ],
    );
    await this.db.execute(
      `UPDATE follow_up_milestones SET status = ?, target_date = COALESCE(target_date, ?),
        completed_at = ?, updated_by_role = ?, updated_by_user_id = ?, updated_at = ?
       WHERE care_plan_id = ? AND milestone_code = 'J0'`,
      [
        status === 'completed' ? 'completed' : status === 'not_applicable' ? 'not_applicable' : 'deferred',
        null,
        status === 'completed' ? now : null,
        'clinician',
        requestingClinicianId,
        now,
        carePlanId,
      ],
    );
  }

  async setJ15Indication(
    carePlanId: number,
    requestingClinicianId: number,
    indicated: boolean,
    targetDate?: string | null,
  ): Promise<void> {
    this.requireTransientClinicalCareContent();
    await this.requireCareClinician(requestingClinicianId);
    await this.requireOwnedCarePlan(carePlanId, requestingClinicianId, 'clinician');
    this.validateCareDate(targetDate, 'J15 target date');
    if (indicated && !targetDate) {
      throw new Error('A target date is required when J15 is explicitly indicated.');
    }
    const now = new Date().toISOString();
    await this.db.transaction(async tx => {
      await tx.execute(
        `UPDATE care_plans SET j15_indicated = ?, j15_condition_note = ?,
          updated_at = ? WHERE id = ? AND assigned_clinician_user_id = ?`,
        [
          indicated ? 1 : 0,
          indicated ? 'Individual J15 indication explicitly recorded by assigned clinician.' : null,
          now,
          carePlanId,
          requestingClinicianId,
        ],
      );
      await tx.execute(
        `UPDATE follow_up_milestones SET target_date = ?, status = ?,
          completed_at = NULL, updated_by_role = 'clinician', updated_by_user_id = ?,
          updated_at = ? WHERE care_plan_id = ? AND milestone_code = 'J15'`,
        [indicated ? targetDate : null, indicated ? 'planned' : 'not_applicable', requestingClinicianId, now, carePlanId],
      );
    });
  }

  async updateClinicianMilestone(
    carePlanId: number,
    requestingClinicianId: number,
    code: CareMilestoneCode,
    status: CareMilestoneStatus,
    targetDate?: string | null,
  ): Promise<void> {
    this.requireTransientClinicalCareContent();
    await this.requireCareClinician(requestingClinicianId);
    await this.requireOwnedCarePlan(carePlanId, requestingClinicianId, 'clinician');
    this.validateCareDate(targetDate, 'Milestone date');
    const plan = await this.getClinicianCarePlan(carePlanId, requestingClinicianId);
    if (!plan) throw new Error('Care plan was not found or is inaccessible.');
    const j15Indicated = plan?.j15_indicated ?? 0;
    if (code === 'J15' && status !== 'not_applicable' && j15Indicated !== 1) {
      throw new Error('J15 remains conditional until explicitly indicated by the clinician.');
    }
    const existing = (plan?.milestones ?? []).find(milestone => milestone.milestone_code === code);
    const effectiveDate = targetDate ?? existing?.target_date ?? null;
    if (status === 'planned' && !effectiveDate) {
      throw new Error('A planned milestone requires a local target date.');
    }
    const now = new Date().toISOString();
    await this.db.execute(
      `UPDATE follow_up_milestones SET target_date = ?, status = ?, completed_at = ?,
        updated_by_role = 'clinician', updated_by_user_id = ?, updated_at = ?
       WHERE care_plan_id = ? AND milestone_code = ?`,
      [
        status === 'not_applicable' ? null : effectiveDate,
        status,
        status === 'completed' ? now : null,
        requestingClinicianId,
        now,
        carePlanId,
        code,
      ],
    );
  }

  async updateClinicianPrivateNote(
    carePlanId: number,
    requestingClinicianId: number,
    note: string | null,
  ): Promise<void> {
    this.requireTransientClinicalCareContent();
  }

  async refreshFollowUpReminders(
    requestingUserId: number,
    referenceIsoDate: string = formatLocalIsoDate(),
  ): Promise<FollowUpReminder[]> {
    await this.requireNurseIncidentOwner(requestingUserId);
    if (!parseIsoDate(referenceIsoDate)) {
      throw new Error('Reminder reference date must use YYYY-MM-DD.');
    }
    // P6-OQ-012 remains unresolved: approved clinician care-plan milestones
    // cannot be converted into independent nurse reminder state in B19.
    return [];
  }

  async getFollowUpReminderById(
    reminderId: number,
    requestingUserId: number,
  ): Promise<FollowUpReminder | null> {
    await this.requireNurseIncidentOwner(requestingUserId);
    const result = await this.db.query<FollowUpReminder>(
      `SELECT * FROM care_follow_up_reminders WHERE id = ? AND owner_user_id = ?`,
      [reminderId, requestingUserId],
    );
    return result.rows[0] ?? null;
  }

  async getNurseIncidentIdByFollowUpReminder(
    reminderId: number,
    requestingUserId: number,
  ): Promise<number | null> {
    await this.requireNurseIncidentOwner(requestingUserId);
    const result = await this.db.query<{ incident_id: number }>(
      `SELECT cp.incident_id
       FROM care_follow_up_reminders reminder
       JOIN follow_up_milestones milestone ON milestone.id = reminder.milestone_id
       JOIN care_plans cp ON cp.id = milestone.care_plan_id
       WHERE reminder.id = ? AND reminder.owner_user_id = ? AND cp.owner_user_id = ?`,
      [reminderId, requestingUserId, requestingUserId],
    );
    return result.rows[0]?.incident_id ?? null;
  }

  async getP24NurseReminderTargets(
    requestingUserId: number,
  ): Promise<Array<{
    milestoneId: number;
    carePlanId: number;
    incidentId: number;
    ownerUserId: number;
    targetDate: string;
    milestoneCode: CareMilestoneCode;
  }>> {
    await this.requireNurseIncidentOwner(requestingUserId);
    // P6-OQ-012 remains unresolved: approved care-plan milestones cannot
    // become independent nurse-owned reminder targets in this schema.
    return [];
  }

  async getP24ClinicianReminderTargets(
    requestingClinicianId: number,
  ): Promise<Array<{
    milestoneId: number;
    carePlanId: number;
    incidentId: number;
    ownerUserId: number;
    targetDate: string;
    milestoneCode: CareMilestoneCode;
  }>> {
    await this.requireCareClinician(requestingClinicianId);
    // P6-OQ-012 remains unresolved: clinician reminder targets cannot be
    // exposed as nurse/clinician reminder state until independent persistence
    // is explicitly authorized.
    return [];
  }

  async markFollowUpReminderRead(reminderId: number, requestingUserId: number): Promise<void> {
    await this.requireNurseIncidentOwner(requestingUserId);
    await this.db.execute(
      `UPDATE care_follow_up_reminders SET is_read = 1, read_at = ?
       WHERE id = ? AND owner_user_id = ? AND is_read = 0`,
      [new Date().toISOString(), reminderId, requestingUserId],
    );
  }

  async listDemoUsers(): Promise<DemoUser[]> {
    const result = await this.db.query<DemoUser>(
      `SELECT * FROM demo_users ORDER BY id ASC`,
    );
    return result.rows;
  }

  async updateDemoUser(
    id: number,
    updates: Partial<Pick<DemoUser, 'display_name' | 'role'>>,
  ): Promise<MutationResult> {
    if (updates.role !== undefined && !AES_GUARDIAN_ROLES.includes(updates.role)) {
      throw new Error(
        `updateDemoUser: invalid role "${updates.role}". ` +
          `Approved roles: ${AES_GUARDIAN_ROLES.join(', ')}`,
      );
    }
    const now = new Date().toISOString();
    const fields: string[] = [];
    const params: unknown[] = [];

    if (updates.display_name !== undefined) {
      fields.push('display_name = ?');
      params.push(updates.display_name);
    }
    if (updates.role !== undefined) {
      fields.push('role = ?');
      params.push(updates.role);
    }
    fields.push('updated_at = ?');
    params.push(now);
    params.push(id);

    return this.db.execute(
      `UPDATE demo_users SET ${fields.join(', ')} WHERE id = ?`,
      params,
    );
  }

  async deleteDemoUser(id: number): Promise<MutationResult> {
    return this.db.execute(`DELETE FROM demo_users WHERE id = ?`, [id]);
  }

  // ────────────────────────────────────────────────────────────
  //  AES declarations — repository operations
  // ────────────────────────────────────────────────────────────

  private async requireExposedProfessionalCaller(
    requestingUserId: unknown,
    actionDescription: string,
  ): Promise<DemoUser> {
    if (
      requestingUserId === undefined ||
      requestingUserId === null ||
      typeof requestingUserId !== 'number' ||
      !Number.isSafeInteger(requestingUserId) ||
      requestingUserId <= 0
    ) {
      throw new Error(
        `Unauthorized: requesting user authentication is required to ${actionDescription}.`,
      );
    }

    const user = await this.getDemoUser(requestingUserId);
    if (!user) {
      throw new Error('Unauthorized: requesting user account was not found.');
    }
    if (user.role !== 'exposed_professional') {
      throw new Error(
        `Unauthorized: role "${user.role}" is not permitted to ${actionDescription}.`,
      );
    }
    return user;
  }

  async createDraft(
    input: {
      declared_by_user_id?: number;
      incident_date: string;
      incident_type: AesIncidentType;
      circumstances?: string | null;
      exposure_description?: string | null;
      protective_measures_taken?: string | null;
      department_code?: string | null;
      notes?: string | null;
    },
    requestingUserId: number,
  ): Promise<number> {
    const user = await this.requireExposedProfessionalCaller(
      requestingUserId,
      'create a declaration draft',
    );
    if (
      'declared_by_user_id' in input &&
      input.declared_by_user_id !== undefined &&
      input.declared_by_user_id !== user.id
    ) {
      throw new Error(
        'Unauthorized: payload owner does not match the authenticated caller.',
      );
    }
    if (!AES_INCIDENT_TYPES.includes(input.incident_type)) {
      throw new Error(
        `createDraft: invalid incident_type "${input.incident_type}". ` +
          `Valid types: ${AES_INCIDENT_TYPES.join(', ')}`,
      );
    }
    const refNumber = generateReferenceNumber();
    const result = await this.db.execute(
      `INSERT INTO aes_declarations (
         reference_number, declared_by_user_id, incident_date, incident_type,
         circumstances, exposure_description, protective_measures_taken,
         department_code, notes, status
       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft')`,
      [
        refNumber,
        user.id,
        input.incident_date,
        input.incident_type,
        input.circumstances ?? null,
        input.exposure_description ?? null,
        input.protective_measures_taken ?? null,
        input.department_code ?? null,
        input.notes ?? null,
      ],
    );
    return result.insertId!;
  }

  async updateDraft(
    id: number,
    updates: Partial<{
      incident_date: string;
      incident_type: AesIncidentType;
      circumstances: string | null;
      exposure_description: string | null;
      protective_measures_taken: string | null;
      department_code: string | null;
      notes: string | null;
    }>,
    requestingUserId?: number | null,
  ): Promise<MutationResult> {
    const user = await this.requireExposedProfessionalCaller(
      requestingUserId,
      'update a declaration draft',
    );

    const existing = await this.getDeclarationByIdInternal(id);
    if (!existing) {
      throw new Error('updateDraft: declaration draft not found.');
    }
    if (existing.declared_by_user_id !== user.id) {
      throw new Error(
        'Unauthorized: only the owning exposed_professional may update this declaration draft.',
      );
    }
    if (existing.status !== 'draft') {
      throw new Error(
        `updateDraft: declaration has status "${existing.status}" and cannot be edited. ` +
          `Only draft declarations may be updated.`,
      );
    }
    if (updates.incident_type !== undefined && !AES_INCIDENT_TYPES.includes(updates.incident_type)) {
      throw new Error(
        `updateDraft: invalid incident_type "${updates.incident_type}"`,
      );
    }

    const now = new Date().toISOString();
    const fields: string[] = [];
    const params: unknown[] = [];

    const updatable: Array<keyof typeof updates> = [
      'incident_date', 'incident_type', 'circumstances',
      'exposure_description', 'protective_measures_taken',
      'department_code', 'notes',
    ];

    for (const key of updatable) {
      if (key in updates) {
        fields.push(`${key} = ?`);
        params.push(updates[key] ?? null);
      }
    }

    if (fields.length === 0) {
      return { rowsAffected: 0 };
    }

    fields.push('updated_at = ?');
    params.push(now);
    params.push(id);
    params.push(user.id);

    const result = await this.db.execute(
      `UPDATE aes_declarations SET ${fields.join(', ')}
       WHERE id = ? AND declared_by_user_id = ? AND status = 'draft'`,
      params,
    );
    if (result.rowsAffected === 0) {
      throw new Error(
        'updateDraft: declaration draft cannot be edited because its ownership or status changed.',
      );
    }
    return result;
  }

  async submitDeclaration(id: number, requestingUserId: number): Promise<MutationResult> {
    const user = await this.requireExposedProfessionalCaller(
      requestingUserId,
      'submit declarations',
    );

    const existing = await this.getDeclarationByIdInternal(id);
    if (!existing) {
      throw new Error('submitDeclaration: declaration not found.');
    }
    if (existing.declared_by_user_id !== user.id) {
      throw new Error(
        'Unauthorized: only the owning exposed_professional may submit this declaration.',
      );
    }
    if (!isValidTransition(existing.status, 'submitted')) {
      throw new Error(
        `submitDeclaration: cannot submit declaration with status "${existing.status}". ` +
          'Only draft declarations can be submitted.',
      );
    }

    const now = new Date().toISOString();
    let result: MutationResult = { rowsAffected: 0 };

    await this.db.transaction(async tx => {
      const adminReviewerId = await this.getRecipientUserIdByRole('admin_reviewer', tx);
      result = await tx.execute(
        `UPDATE aes_declarations
         SET status = 'submitted', submitted_at = ?, updated_at = ?
         WHERE id = ? AND declared_by_user_id = ? AND status = 'draft'`,
        [now, now, id, user.id],
      );

      if (result.rowsAffected === 0) {
        throw new Error(
          'submitDeclaration: cannot submit declaration because status or ownership changed.',
        );
      }

      await this.insertNotification(
        {
          recipient_user_id: adminReviewerId,
          event_type: 'declaration_submitted',
          title_key: 'notification.declarationSubmitted.title',
          message_key: 'notification.declarationSubmitted.message',
          entity_type: 'aes_declaration',
          entity_id: id,
          entity_reference: existing.reference_number,
          idempotency_key: `notif:declaration_submitted:aes_declaration:${id}:${adminReviewerId}`,
        },
        tx,
      );
    });

    return result;
  }

  /**
   * Internal privileged query to retrieve a declaration row by ID without caller role checks.
   * Strictly for internal database operations (e.g., status verification within workflows).
   */
  private async getDeclarationByIdInternal(id: number): Promise<AesDeclaration | null> {
    const result = await this.db.query<AesDeclaration>(
      `SELECT * FROM aes_declarations WHERE id = ?`,
      [id],
    );
    return result.rows[0] ?? null;
  }

  /**
   * Retrieves an AES declaration by primary key.
   *
   * ACCESS CONTROL & OWNERSHIP RULES:
   * - tech_admin: strictly prohibited from clinical declaration content.
   * - quality_staff: strictly prohibited from identifiable declaration content.
   * - exposed_professional: may ONLY view declarations they personally authored (declared_by_user_id === requestingUserId).
   * - admin_reviewer: permitted for administrative review triage and processing.
   * - oh_professional: strictly prohibited from direct declaration retrieval (must access via authorized OH coordination).
   */
  async getDeclarationById(id: number, requestingUserId?: number | null): Promise<AesDeclaration | null> {
    if (requestingUserId === undefined || requestingUserId === null) {
      throw new Error('Unauthorized: requesting user ID is required to access declaration content.');
    }
    const user = await this.getDemoUser(requestingUserId);
    if (!user) {
      throw new Error(`getDeclarationById: requesting user ${requestingUserId} not found`);
    }
    if (user.role === 'tech_admin') {
      throw new Error(
        `Unauthorized: tech_admin user ${requestingUserId} is strictly prohibited from accessing clinical declaration content.`,
      );
    }
    if (user.role === 'quality_staff') {
      throw new Error(
        `Unauthorized: quality_staff user ${requestingUserId} is strictly prohibited from accessing identifiable declaration content.`,
      );
    }
    if (user.role === 'oh_professional') {
      throw new Error(
        `Unauthorized: oh_professional user ${requestingUserId} is strictly prohibited from direct declaration retrieval. Access incident records via authorized OH coordination.`,
      );
    }
    const decl = await this.getDeclarationByIdInternal(id);
    if (!decl) {
      return null;
    }
    if (user.role === 'exposed_professional' && decl.declared_by_user_id !== requestingUserId) {
      throw new Error(
        `Unauthorized: exposed_professional user ${requestingUserId} is not permitted to access declaration ${id} owned by user ${decl.declared_by_user_id}.`,
      );
    }
    return decl;
  }

  async getDeclarations(
    options: { userId?: number | null; limit?: number; requestingUserId?: number | null } = {},
  ): Promise<AesDeclaration[]> {
    const { userId, limit = 100, requestingUserId } = options;
    if (requestingUserId === undefined || requestingUserId === null) {
      throw new Error('Unauthorized: requesting user ID is required to query declarations.');
    }
    const user = await this.getDemoUser(requestingUserId);
    if (!user) {
      throw new Error(`getDeclarations: requesting user ${requestingUserId} not found`);
    }
    if (user.role === 'tech_admin') {
      throw new Error(
        `Unauthorized: tech_admin user ${requestingUserId} is strictly prohibited from accessing clinical declaration content.`,
      );
    }
    if (user.role === 'quality_staff') {
      throw new Error(
        `Unauthorized: quality_staff user ${requestingUserId} is strictly prohibited from accessing identifiable declaration content.`,
      );
    }
    if (user.role === 'oh_professional') {
      throw new Error(
        `Unauthorized: oh_professional user ${requestingUserId} is not permitted to query general-purpose declaration lists. Access incident records via the OH coordination workflow.`,
      );
    }
    if (user.role === 'exposed_professional') {
      if (userId !== undefined && userId !== null && userId !== requestingUserId) {
        throw new Error(
          `Unauthorized: exposed_professional user ${requestingUserId} is not permitted to access declarations owned by user ${userId}.`,
        );
      }
      const result = await this.db.query<AesDeclaration>(
        `SELECT * FROM aes_declarations
         WHERE declared_by_user_id = ?
         ORDER BY created_at DESC
         LIMIT ?`,
        [requestingUserId, limit],
      );
      return result.rows;
    }
    if (userId !== undefined && userId !== null) {
      const result = await this.db.query<AesDeclaration>(
        `SELECT * FROM aes_declarations
         WHERE declared_by_user_id = ?
         ORDER BY created_at DESC
         LIMIT ?`,
        [userId, limit],
      );
      return result.rows;
    }
    const result = await this.db.query<AesDeclaration>(
      `SELECT * FROM aes_declarations ORDER BY created_at DESC LIMIT ?`,
      [limit],
    );
    return result.rows;
  }

  async getDeclarationsByStatus(
    status: DeclarationStatus,
    requestingUserId?: number | null,
  ): Promise<AesDeclaration[]> {
    if (!DECLARATION_STATUSES.includes(status)) {
      throw new Error(`getDeclarationsByStatus: invalid status "${status}"`);
    }
    if (requestingUserId === undefined || requestingUserId === null) {
      throw new Error('Unauthorized: requesting user ID is required to query declarations by status.');
    }
    const user = await this.getDemoUser(requestingUserId);
    if (!user) {
      throw new Error(`getDeclarationsByStatus: requesting user ${requestingUserId} not found`);
    }
    if (user.role === 'tech_admin') {
      throw new Error(
        `Unauthorized: tech_admin user ${requestingUserId} is strictly prohibited from accessing clinical declaration content.`,
      );
    }
    if (user.role === 'quality_staff') {
      throw new Error(
        `Unauthorized: quality_staff user ${requestingUserId} is strictly prohibited from accessing identifiable declaration content.`,
      );
    }
    if (user.role === 'oh_professional') {
      throw new Error(
        `Unauthorized: oh_professional user ${requestingUserId} is not permitted to query declarations by status. Access incident records via the OH coordination workflow.`,
      );
    }
    if (user.role === 'exposed_professional') {
      const result = await this.db.query<AesDeclaration>(
        `SELECT * FROM aes_declarations WHERE status = ? AND declared_by_user_id = ? ORDER BY created_at DESC`,
        [status, requestingUserId],
      );
      return result.rows;
    }
    const result = await this.db.query<AesDeclaration>(
      `SELECT * FROM aes_declarations WHERE status = ? ORDER BY created_at DESC`,
      [status],
    );
    return result.rows;
  }

  async deleteAesDeclaration(id: number): Promise<MutationResult> {
    return this.db.execute(
      `DELETE FROM aes_declarations WHERE id = ?`,
      [id],
    );
  }

  // ────────────────────────────────────────────────────────────
  //  Phase 2C.3 & 2C.3.1: Administrative Review & Correction Repository Operations
  // ────────────────────────────────────────────────────────────

  /**
   * Retrieves declarations eligible for administrative review.
   * Returns declarations with status 'submitted', 'under_review', 'correction_requested', or 'resubmitted',
   * sorted newest first. Can also filter by specific status.
   */
  async getReviewQueue(
    options: { status?: DeclarationStatus; limit?: number; requestingUserId?: number | null } = {},
  ): Promise<AesDeclaration[]> {
    const { status, limit = 100, requestingUserId } = options;
    await this.assertReviewQueueAccess(requestingUserId);

    if (status) {
      const result = await this.db.query<AesDeclaration>(
        `SELECT * FROM aes_declarations
         WHERE status = ?
         ORDER BY created_at DESC
         LIMIT ?`,
        [status, limit],
      );
      return result.rows;
    }
    const result = await this.db.query<AesDeclaration>(
      `SELECT * FROM aes_declarations
       WHERE status IN ('submitted', 'under_review', 'correction_requested', 'resubmitted')
       ORDER BY created_at DESC
       LIMIT ?`,
      [limit],
    );
    return result.rows;
  }

  async getReviewQueuePage(options: {
    status?: DeclarationStatus;
    limit: number;
    offset: number;
    requestingUserId?: number | null;
  }): Promise<{ items: AesDeclaration[]; totalCount: number }> {
    const { status, limit, offset, requestingUserId } = options;
    await this.assertReviewQueueAccess(requestingUserId, 'getReviewQueuePage');
    if (!Number.isInteger(limit) || limit < 1 || !Number.isInteger(offset) || offset < 0) {
      throw new Error('getReviewQueuePage: limit must be positive and offset must be non-negative integers.');
    }

    const whereClause = status
      ? 'WHERE status = ?'
      : "WHERE status IN ('submitted', 'under_review', 'correction_requested', 'resubmitted')";
    const filterParams = status ? [status] : [];
    const countResult = await this.db.query<{ count: number }>(
      `SELECT COUNT(*) AS count FROM aes_declarations ${whereClause}`,
      filterParams,
    );
    const result = await this.db.query<AesDeclaration>(
      `SELECT * FROM aes_declarations
       ${whereClause}
       ORDER BY created_at DESC, id DESC
       LIMIT ? OFFSET ?`,
      [...filterParams, limit, offset],
    );
    return {
      items: result.rows,
      totalCount: Number(countResult.rows[0]?.count ?? 0),
    };
  }

  private async assertReviewQueueAccess(
    requestingUserId?: number | null,
    operation = 'getReviewQueue',
  ): Promise<void> {
    if (requestingUserId === undefined || requestingUserId === null) {
      throw new Error('Unauthorized: requesting user ID is required to access the review queue.');
    }
    const user = await this.getDemoUser(requestingUserId);
    if (!user) {
      throw new Error(`${operation}: requesting user ${requestingUserId} not found`);
    }
    if (user.role !== 'admin_reviewer') {
      throw new Error(
        `Unauthorized: only admin_reviewer may access the review queue, got ${user.role}.`,
      );
    }
  }

  /**
   * Record an administrative review outcome.
   *
   * Enforces:
   * 1. Declaration existence & status check (must be 'submitted', 'under_review', or 'resubmitted').
   * 2. Reviewer role authorization (must be 'admin_reviewer').
   * 3. Valid review outcome ('acknowledged', 'transmission_verified', 'correction_requested').
   * 4. Lifecycle transition:
   *    - 'correction_requested' → transitions declaration to 'correction_requested'
   *    - 'acknowledged' / 'transmission_verified' → transitions declaration to 'under_review'
   * 5. Preserves original declaration narrative completely intact.
   */
  async createAdministrativeReview(input: {
    declaration_id: number;
    reviewer_user_id: number;
    outcome: ReviewOutcome;
    comments?: string | null;
    correction_reason?: string | null;
  }): Promise<{ reviewId: number; declarationStatus: DeclarationStatus }> {
    // 1. Verify outcome
    if (!REVIEW_OUTCOMES.includes(input.outcome)) {
      throw new Error(
        `createAdministrativeReview: invalid outcome "${input.outcome}". ` +
          `Valid outcomes: ${REVIEW_OUTCOMES.join(', ')}`,
      );
    }

    // 2. Verify reviewer role authorization
    const reviewer = await this.getDemoUser(input.reviewer_user_id);
    if (!reviewer) {
      throw new Error(`createAdministrativeReview: reviewer ${input.reviewer_user_id} not found`);
    }
    if (reviewer.role !== 'admin_reviewer') {
      throw new Error(
        `createAdministrativeReview: user ${input.reviewer_user_id} with role "${reviewer.role}" is NOT authorized. ` +
          `Only "admin_reviewer" may record administrative reviews.`,
      );
    }

    // 3. Verify declaration
    const decl = await this.getDeclarationByIdInternal(input.declaration_id);
    if (!decl) {
      throw new Error(`createAdministrativeReview: declaration ${input.declaration_id} not found`);
    }
    if (
      decl.status !== 'submitted' &&
      decl.status !== 'under_review' &&
      decl.status !== 'resubmitted'
    ) {
      throw new Error(
        `createAdministrativeReview: declaration ${input.declaration_id} has status "${decl.status}". ` +
          `Reviews can only be performed on "submitted", "under_review", or "resubmitted" declarations.`,
      );
    }

    if (input.outcome === 'correction_requested' && !input.correction_reason?.trim()) {
      throw new Error(
        'createAdministrativeReview: correction_reason is required when outcome is "correction_requested"',
      );
    }

    const targetStatus: DeclarationStatus =
      input.outcome === 'correction_requested' ? 'correction_requested' : 'under_review';

    let reviewId = 0;
    const now = new Date().toISOString();

    // 4. Atomic transaction: write review record + transition declaration status + generate notification
    await this.db.transaction(async tx => {
      const reviewRes = await tx.execute(
        `INSERT INTO administrative_reviews (
           declaration_id, reviewer_user_id, outcome, comments,
           correction_reason, reviewed_at, created_at
         ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          input.declaration_id,
          input.reviewer_user_id,
          input.outcome,
          input.comments ?? null,
          input.correction_reason ?? null,
          now,
          now,
        ],
      );
      reviewId = reviewRes.insertId!;

      await tx.execute(
        `UPDATE aes_declarations SET status = ?, updated_at = ? WHERE id = ?`,
        [targetStatus, now, input.declaration_id],
      );

      const isCorrection = input.outcome === 'correction_requested';
      const eventType: NotificationEventType = isCorrection
        ? 'correction_requested'
        : 'review_completed';
      const titleKey = isCorrection
        ? 'notification.correctionRequested.title'
        : 'notification.reviewCompleted.title';
      const messageKey = isCorrection
        ? 'notification.correctionRequested.message'
        : 'notification.reviewCompleted.message';
      const idempotencyKey = `notif:${eventType}:administrative_review:${reviewId}:${decl.declared_by_user_id}`;

      await this.insertNotification(
        {
          recipient_user_id: decl.declared_by_user_id,
          event_type: eventType,
          title_key: titleKey,
          message_key: messageKey,
          entity_type: 'administrative_review',
          entity_id: reviewId,
          entity_reference: decl.reference_number,
          idempotency_key: idempotencyKey,
        },
        tx,
      );
    });

    return { reviewId, declarationStatus: targetStatus };
  }

  /**
   * Phase 2C.3.1: Record a correction response from the declaring professional.
   *
   * Enforces:
   * 1. Responding user existence & role authorization (must be 'exposed_professional').
   * 2. Declaration existence & ownership (decl.declared_by_user_id === user.id).
   * 3. Declaration lifecycle status check (must be 'correction_requested').
   * 4. Review existence, association, and outcome check (must reference a 'correction_requested' review on this declaration).
   * 5. Uniqueness: prevents duplicate responses to the same review.
   * 6. Non-empty response text.
   * 7. Atomic transaction: inserts into correction_responses and transitions declaration status to 'resubmitted'.
   * 8. Original declaration narrative remains completely intact and immutable.
   */
  async createCorrectionResponse(input: {
    declaration_id: number;
    review_id: number;
    user_id: number;
    response_text: string;
  }): Promise<{ responseId: number; declarationStatus: DeclarationStatus }> {
    // 1. Responding user check
    const user = await this.getDemoUser(input.user_id);
    if (!user) {
      throw new Error(`createCorrectionResponse: user ${input.user_id} not found`);
    }
    if (user.role !== 'exposed_professional') {
      throw new Error(
        `createCorrectionResponse: user ${input.user_id} with role "${user.role}" is NOT authorized. ` +
          `Only "exposed_professional" who owns the declaration may respond to correction requests.`,
      );
    }

    // 2. Declaration existence & ownership check
    const decl = await this.getDeclarationByIdInternal(input.declaration_id);
    if (!decl) {
      throw new Error(`createCorrectionResponse: declaration ${input.declaration_id} not found`);
    }
    if (decl.declared_by_user_id !== user.id) {
      throw new Error(
        `createCorrectionResponse: unauthorized. User ${user.id} does NOT own declaration ${input.declaration_id}. ` +
          `Declaration belongs to user ${decl.declared_by_user_id}.`,
      );
    }

    // 3. Declaration status check
    if (decl.status !== 'correction_requested') {
      throw new Error(
        `createCorrectionResponse: declaration ${input.declaration_id} has status "${decl.status}". ` +
          `Correction responses can only be submitted when declaration status is "correction_requested".`,
      );
    }

    // 4. Review association check
    const reviewResult = await this.db.query<AdministrativeReview>(
      `SELECT * FROM administrative_reviews WHERE id = ?`,
      [input.review_id],
    );
    const review = reviewResult.rows[0];
    if (!review) {
      throw new Error(`createCorrectionResponse: review ${input.review_id} not found`);
    }
    if (review.declaration_id !== input.declaration_id) {
      throw new Error(
        `createCorrectionResponse: review ${input.review_id} belongs to declaration ${review.declaration_id}, ` +
          `not declaration ${input.declaration_id}.`,
      );
    }
    if (review.outcome !== 'correction_requested') {
      throw new Error(
        `createCorrectionResponse: review ${input.review_id} has outcome "${review.outcome}". ` +
          `Responses can only be submitted for reviews with outcome "correction_requested".`,
      );
    }

    // 5. Uniqueness: check if a response already exists for this review
    const existingResp = await this.db.query<CorrectionResponse>(
      `SELECT id FROM correction_responses WHERE review_id = ?`,
      [input.review_id],
    );
    if (existingResp.rows.length > 0) {
      throw new Error(
        `createCorrectionResponse: review ${input.review_id} already has a response recorded (id: ${existingResp.rows[0].id}).`,
      );
    }

    // 6. Non-empty text check
    if (!input.response_text?.trim()) {
      throw new Error('createCorrectionResponse: response_text is required and cannot be empty.');
    }

    let responseId = 0;
    const now = new Date().toISOString();

    // 7. Atomic transaction
    await this.db.transaction(async tx => {
      const adminReviewerId = await this.getRecipientUserIdByRole('admin_reviewer', tx);
      const respRes = await tx.execute(
        `INSERT INTO correction_responses (
           declaration_id, review_id, responding_user_id, response_text, responded_at, created_at
         ) VALUES (?, ?, ?, ?, ?, ?)`,
        [
          input.declaration_id,
          input.review_id,
          input.user_id,
          input.response_text.trim(),
          now,
          now,
        ],
      );
      responseId = respRes.insertId!;

      await tx.execute(
        `UPDATE aes_declarations SET status = 'resubmitted', updated_at = ? WHERE id = ?`,
        [now, input.declaration_id],
      );

      await this.insertNotification(
        {
          recipient_user_id: adminReviewerId,
          event_type: 'correction_submitted',
          title_key: 'notification.correctionSubmitted.title',
          message_key: 'notification.correctionSubmitted.message',
          entity_type: 'correction_response',
          entity_id: responseId,
          entity_reference: decl.reference_number,
          idempotency_key: `notif:correction_submitted:correction_response:${responseId}:${adminReviewerId}`,
        },
        tx,
      );
    });

    return { responseId, declarationStatus: 'resubmitted' };
  }

  /**
   * Retrieves all correction responses recorded for a given declaration.
   */
  async getCorrectionResponses(
    declarationId: number,
    requestingUserId?: number | null,
  ): Promise<CorrectionResponse[]> {
    if (requestingUserId === undefined || requestingUserId === null) {
      throw new Error('Unauthorized: requesting user ID is required to access correction responses.');
    }
    const user = await this.getDemoUser(requestingUserId);
    if (!user) {
      throw new Error(`getCorrectionResponses: requesting user ${requestingUserId} not found`);
    }
    if (user.role === 'tech_admin') {
      throw new Error(
        `Unauthorized: tech_admin user ${requestingUserId} is strictly prohibited from accessing correction response content.`,
      );
    }
    if (user.role === 'quality_staff') {
      throw new Error(
        `Unauthorized: quality_staff user ${requestingUserId} is strictly prohibited from accessing correction response content.`,
      );
    }
    if (user.role === 'oh_professional') {
      throw new Error(
        'Unauthorized: oh_professional must access declaration information through an authorized coordination.',
      );
    }
    if (user.role === 'exposed_professional') {
      const decl = await this.getDeclarationByIdInternal(declarationId);
      if (!decl || decl.declared_by_user_id !== requestingUserId) {
        throw new Error(
          `Unauthorized: exposed_professional user ${requestingUserId} is not permitted to access correction responses for declaration ${declarationId}.`,
        );
      }
    }
    const result = await this.db.query<CorrectionResponse>(
      `SELECT * FROM correction_responses
       WHERE declaration_id = ?
       ORDER BY responded_at DESC, id DESC`,
      [declarationId],
    );
    return result.rows;
  }

  /**
   * Finds the latest pending correction request review for a declaration, if any.
   * Returns null if declaration is not in 'correction_requested' or if request already has a response.
   */
  async getLatestPendingCorrectionRequest(
    declarationId: number,
    userId: number,
  ): Promise<AdministrativeReview | null> {
    const decl = await this.getDeclarationByIdInternal(declarationId);
    if (!decl) throw new Error(`Declaration ${declarationId} not found`);
    if (decl.declared_by_user_id !== userId) {
      throw new Error(`Unauthorized: user ${userId} does not own declaration ${declarationId}`);
    }
    if (decl.status !== 'correction_requested') {
      return null;
    }
    const history = await this.getDeclarationReviewHistory(declarationId, userId);
    const pending = history.find(
      r => r.outcome === 'correction_requested' && !r.response,
    );
    return pending ?? null;
  }

  /**
   * Retrieves review history for a given declaration, including associated
   * correction responses where applicable. Ordered newest first by default.
   */
  async getDeclarationReviewHistory(
    declarationId: number,
    optionsOrUserId?: { order?: 'ASC' | 'DESC'; requestingUserId?: number | null } | number | null,
  ): Promise<AdministrativeReview[]> {
    const requestingUserId =
      typeof optionsOrUserId === 'number'
        ? optionsOrUserId
        : optionsOrUserId?.requestingUserId;
    const order =
      typeof optionsOrUserId === 'object' && optionsOrUserId?.order === 'ASC'
        ? 'ASC'
        : 'DESC';

    if (requestingUserId === undefined || requestingUserId === null) {
      throw new Error('Unauthorized: requesting user ID is required to access review history.');
    }
    const user = await this.getDemoUser(requestingUserId);
    if (!user) {
      throw new Error(`getDeclarationReviewHistory: requesting user ${requestingUserId} not found`);
    }
    if (user.role === 'tech_admin') {
      throw new Error(
        `Unauthorized: tech_admin user ${requestingUserId} is strictly prohibited from accessing review history content.`,
      );
    }
    if (user.role === 'quality_staff') {
      throw new Error(
        `Unauthorized: quality_staff user ${requestingUserId} is strictly prohibited from accessing review history content.`,
      );
    }
    if (user.role === 'oh_professional') {
      throw new Error(
        'Unauthorized: oh_professional must access declaration information through an authorized coordination.',
      );
    }
    if (user.role === 'exposed_professional') {
      const decl = await this.getDeclarationByIdInternal(declarationId);
      if (!decl || decl.declared_by_user_id !== requestingUserId) {
        throw new Error(
          `Unauthorized: exposed_professional user ${requestingUserId} is not permitted to access review history for declaration ${declarationId}.`,
        );
      }
    }

    const reviewResult = await this.db.query<AdministrativeReview>(
      `SELECT * FROM administrative_reviews
       WHERE declaration_id = ?
       ORDER BY reviewed_at ${order}, id ${order}`,
      [declarationId],
    );
    const reviews = reviewResult.rows;
    if (reviews.length === 0) return [];

    const responseResult = await this.db.query<CorrectionResponse>(
      `SELECT * FROM correction_responses
       WHERE declaration_id = ?
       ORDER BY responded_at ${order}, id ${order}`,
      [declarationId],
    );
    const responses = responseResult.rows;

    for (const r of reviews) {
      r.response = null;
      if (r.outcome === 'correction_requested') {
        r.response = responses.find(resp => resp.review_id === r.id) ?? null;
      }
    }

    return reviews;
  }

  // ────────────────────────────────────────────────────────────
  //  Audit events
  // ────────────────────────────────────────────────────────────

  async logAuditEvent(
    event: Omit<AuditEvent, 'id' | 'occurred_at'>,
  ): Promise<number> {
    const result = await this.db.execute(
      `INSERT INTO audit_events (event_type, user_id, entity_type, entity_id, description)
       VALUES (?, ?, ?, ?, ?)`,
      [
        event.event_type,
        event.user_id ?? null,
        event.entity_type ?? null,
        event.entity_id ?? null,
        event.description,
      ],
    );
    return result.insertId!;
  }

  async listAuditEvents(limit = 100): Promise<AuditEvent[]> {
    const result = await this.db.query<AuditEvent>(
      `SELECT * FROM audit_events ORDER BY occurred_at DESC LIMIT ?`,
      [limit],
    );
    return result.rows;
  }

  // ────────────────────────────────────────────────────────────
  //  Phase 2C.4 — Occupational-health coordination
  // ────────────────────────────────────────────────────────────

  /**
   * Create an occupational-health coordination record.
   * Only admin_reviewer may create; at most one active record per declaration.
   */
  async createOhCoordination(input: {
    declaration_id: number;
    created_by_user_id: number;
    coordination_reason: OhCoordinationReason;
  }): Promise<number> {
    if (!OH_COORDINATION_REASONS.includes(input.coordination_reason)) {
      throw new Error(`Invalid coordination_reason: ${input.coordination_reason}`);
    }

    let coordId = 0;
    const now = new Date().toISOString();

    await this.db.transaction(async tx => {
      await this.requireWorkflowRole(tx, input.created_by_user_id, 'admin_reviewer', 'createOhCoordination');
      const declResult = await tx.query<Pick<AesDeclaration, 'id' | 'reference_number' | 'declared_by_user_id'>>(
        `SELECT id, reference_number, declared_by_user_id FROM aes_declarations WHERE id = ?`,
        [input.declaration_id],
      );
      if (declResult.rows.length !== 1) {
        throw new Error('createOhCoordination: declaration not found');
      }
      const decl = declResult.rows[0];

      const activeResult = await tx.query<{ id: number }>(
        `SELECT id FROM oh_coordinations
         WHERE declaration_id = ? AND status IN ('pending_acknowledgement', 'acknowledged')`,
        [input.declaration_id],
      );
      if (activeResult.rows.length > 0) {
        throw new Error('createOhCoordination: active coordination already exists for this declaration');
      }

      const ohProfessionalId = await this.getRecipientUserIdByRole('oh_professional', tx);
      const result = await tx.execute(
        `INSERT INTO oh_coordinations
           (declaration_id, created_by_user_id, coordination_reason, status, created_at, updated_at)
         VALUES (?, ?, ?, 'pending_acknowledgement', ?, ?)`,
        [input.declaration_id, input.created_by_user_id, input.coordination_reason, now, now],
      );
      coordId = result.insertId!;

      await tx.execute(
        `INSERT INTO audit_events (event_type, user_id, entity_type, entity_id, description, occurred_at)
         VALUES ('OH_COORDINATION_CREATED', ?, 'oh_coordination', ?, ?, ?)`,
        [
          input.created_by_user_id,
          coordId,
          `Coordination record created for declaration ${input.declaration_id}`,
          now,
        ],
      );
      await this.insertNotification(
        {
          recipient_user_id: ohProfessionalId,
          event_type: 'oh_coordination_created',
          title_key: 'notification.ohCoordinationCreated.title',
          message_key: 'notification.ohCoordinationCreated.message',
          entity_type: 'oh_coordination',
          entity_id: coordId,
          entity_reference: decl.reference_number,
          idempotency_key: `notif:oh_coordination_created:oh_coordination:${coordId}:${ohProfessionalId}`,
        },
        tx,
      );
    });

    return coordId;
  }

  /**
   * Acknowledge an OH coordination record (oh_professional only).
   * Transitions: pending_acknowledgement → acknowledged
   */
  async acknowledgeOhCoordination(
    coordination_id: number,
    acknowledging_user_id: number,
  ): Promise<void> {
    const now = new Date().toISOString();
    await this.db.transaction(async tx => {
      await this.requireWorkflowRole(tx, acknowledging_user_id, 'oh_professional', 'acknowledgeOhCoordination');
      const coordResult = await tx.query<OhCoordination>(
        `SELECT * FROM oh_coordinations WHERE id = ?`,
        [coordination_id],
      );
      const coord = coordResult.rows[0];
      if (!coord) throw new Error('acknowledgeOhCoordination: coordination not found');
      if (coord.status !== 'pending_acknowledgement') {
        throw new Error(
          `acknowledgeOhCoordination: invalid transition from ${coord.status} — expected pending_acknowledgement`,
        );
      }
      const declResult = await tx.query<AesDeclaration>(
        `SELECT * FROM aes_declarations WHERE id = ?`,
        [coord.declaration_id],
      );
      const decl = declResult.rows[0];
      if (!decl) throw new Error('acknowledgeOhCoordination: declaration not found');

      const update = await tx.execute(
        `UPDATE oh_coordinations
         SET status = 'acknowledged', acknowledged_by_user_id = ?, acknowledged_at = ?, updated_at = ?
         WHERE id = ? AND status = 'pending_acknowledgement'`,
        [acknowledging_user_id, now, now, coordination_id],
      );
      if (update.rowsAffected !== 1) {
        throw new Error('acknowledgeOhCoordination: coordination changed before acknowledgement');
      }

      await tx.execute(
        `INSERT INTO audit_events (event_type, user_id, entity_type, entity_id, description, occurred_at)
         VALUES ('OH_COORDINATION_ACKNOWLEDGED', ?, 'oh_coordination', ?, ?, ?)`,
        [
          acknowledging_user_id,
          coordination_id,
          `Coordination ${coordination_id} acknowledged by oh_professional`,
          now,
        ],
      );
      await this.insertNotification(
        {
          recipient_user_id: decl.declared_by_user_id,
          event_type: 'oh_coordination_acknowledged',
          title_key: 'notification.ohCoordinationAcknowledged.title',
          message_key: 'notification.ohCoordinationAcknowledged.message',
          entity_type: 'oh_coordination',
          entity_id: coordination_id,
          entity_reference: decl.reference_number,
          idempotency_key: `notif:oh_coordination_acknowledged:oh_coordination:${coordination_id}:${decl.declared_by_user_id}`,
        },
        tx,
      );
    });
  }

  /**
   * Complete an OH coordination record (oh_professional only).
   * Transitions: acknowledged → completed
   */
  async completeOhCoordination(
    coordination_id: number,
    completing_user_id: number,
  ): Promise<void> {
    const now = new Date().toISOString();
    await this.db.transaction(async tx => {
      await this.requireWorkflowRole(tx, completing_user_id, 'oh_professional', 'completeOhCoordination');
      const coordResult = await tx.query<OhCoordination>(
        `SELECT * FROM oh_coordinations WHERE id = ?`,
        [coordination_id],
      );
      const coord = coordResult.rows[0];
      if (!coord) throw new Error('completeOhCoordination: coordination not found');
      if (coord.status !== 'acknowledged') {
        throw new Error(
          `completeOhCoordination: invalid transition from ${coord.status} — expected acknowledged`,
        );
      }
      const declResult = await tx.query<AesDeclaration>(
        `SELECT * FROM aes_declarations WHERE id = ?`,
        [coord.declaration_id],
      );
      const decl = declResult.rows[0];
      if (!decl) throw new Error('completeOhCoordination: declaration not found');

      const update = await tx.execute(
        `UPDATE oh_coordinations
         SET status = 'completed', completed_by_user_id = ?, completed_at = ?, updated_at = ?
         WHERE id = ? AND status = 'acknowledged'`,
        [completing_user_id, now, now, coordination_id],
      );
      if (update.rowsAffected !== 1) {
        throw new Error('completeOhCoordination: coordination changed before completion');
      }

      await tx.execute(
        `INSERT INTO audit_events (event_type, user_id, entity_type, entity_id, description, occurred_at)
         VALUES ('OH_COORDINATION_COMPLETED', ?, 'oh_coordination', ?, ?, ?)`,
        [
          completing_user_id,
          coordination_id,
          `Coordination ${coordination_id} completed by oh_professional`,
          now,
        ],
      );
      await this.insertNotification(
        {
          recipient_user_id: decl.declared_by_user_id,
          event_type: 'oh_coordination_completed',
          title_key: 'notification.ohCoordinationCompleted.title',
          message_key: 'notification.ohCoordinationCompleted.message',
          entity_type: 'oh_coordination',
          entity_id: coordination_id,
          entity_reference: decl.reference_number,
          idempotency_key: `notif:oh_coordination_completed:oh_coordination:${coordination_id}:${decl.declared_by_user_id}`,
        },
        tx,
      );
    });
  }

  /**
   * Cancel an OH coordination record.
   * Only admin_reviewer (creator) may cancel from pending_acknowledgement.
   */
  async cancelOhCoordination(
    coordination_id: number,
    cancelling_user_id: number,
  ): Promise<void> {
    const now = new Date().toISOString();
    await this.db.transaction(async tx => {
      await this.requireWorkflowRole(tx, cancelling_user_id, 'admin_reviewer', 'cancelOhCoordination');
      const coordination = await tx.query<Pick<OhCoordination, 'created_by_user_id' | 'status'>>(
        `SELECT created_by_user_id, status FROM oh_coordinations WHERE id = ?`,
        [coordination_id],
      );
      const coord = coordination.rows[0];
      if (!coord) throw new Error('cancelOhCoordination: coordination not found');
      if (coord.created_by_user_id !== cancelling_user_id) {
        throw new Error('cancelOhCoordination: only the creating admin_reviewer may cancel');
      }
      if (coord.status !== 'pending_acknowledgement') {
        throw new Error('cancelOhCoordination: only pending acknowledgement can be cancelled');
      }
      const result = await tx.execute(
        `UPDATE oh_coordinations SET status = 'cancelled', updated_at = ?
         WHERE id = ? AND status = 'pending_acknowledgement' AND created_by_user_id = ?`,
        [now, coordination_id, cancelling_user_id],
      );
      if (result.rowsAffected !== 1) {
        throw new Error('cancelOhCoordination: coordination is missing or no longer pending acknowledgement');
      }
      await tx.execute(
        `INSERT INTO audit_events (event_type, user_id, entity_type, entity_id, description, occurred_at)
         VALUES ('OH_COORDINATION_CANCELLED', ?, 'oh_coordination', ?, ?, ?)`,
        [cancelling_user_id, coordination_id, 'OH coordination cancelled by admin_reviewer', now],
      );
    });
  }

  private async requireWorkflowRole(
    executor: SqlQueryExecutor,
    userId: number,
    requiredRole: AesGuardianRole,
    method: string,
  ): Promise<DemoUser> {
    if (!Number.isSafeInteger(userId) || userId <= 0) {
      throw new Error(`${method}: caller identity is invalid`);
    }
    const result = await executor.query<DemoUser>(
      `SELECT * FROM demo_users WHERE id = ?`,
      [userId],
    );
    const user = result.rows[0];
    if (!user || user.role !== requiredRole) {
      if (method === 'updatePreventionActionStatus') {
        throw new Error(
          `UnauthorizedError: role '${user?.role ?? 'unknown'}' is not permitted to update prevention actions. ` +
            'Only quality_staff may manage prevention actions.',
        );
      }
      throw new Error(`${method}: unauthorized — requires ${requiredRole}`);
    }
    return user;
  }

  /**
   * Get OH coordination record by ID with role-based field filtering.
   * tech_admin is blocked from all OH coordination data.
   */
  async getOhCoordinationById(
    coordination_id: number,
    requesting_user_id: number | null,
  ): Promise<OhCoordination | AdminOhCoordinationSummary | ExposedOhCoordinationSummary | null> {
    if (requesting_user_id === undefined || requesting_user_id === null) {
      throw new Error('Unauthorized: requesting user ID is required to access coordination data');
    }
    const userResult = await this.db.query<DemoUser>(
      `SELECT * FROM demo_users WHERE id = ?`,
      [requesting_user_id],
    );
    if (userResult.rows.length === 0) {
      throw new Error(`getOhCoordinationById: requesting user ${requesting_user_id} not found`);
    }
    const user = userResult.rows[0];
    if (user.role === 'tech_admin') {
      throw new Error(
        'getOhCoordinationById: tech_admin is not authorized to access coordination data',
      );
    }
    if (user.role === 'quality_staff') {
      throw new Error(
        'getOhCoordinationById: quality_staff is not authorized to access coordination data',
      );
    }
    if (user.role !== 'oh_professional' && user.role !== 'admin_reviewer' && user.role !== 'exposed_professional') {
      throw new Error(
        `getOhCoordinationById: role ${user.role} is not authorized to access coordination data`,
      );
    }

    const result = await this.db.query<any>(
      `SELECT c.*, d.reference_number AS declaration_reference
       FROM oh_coordinations c
       LEFT JOIN aes_declarations d ON d.id = c.declaration_id
       WHERE c.id = ?`,
      [coordination_id],
    );
    if (result.rows.length === 0) return null;
    const coord = result.rows[0];

    // exposed_professional may only see their own declaration's status
    if (user.role === 'exposed_professional') {
      const declResult = await this.db.query<AesDeclaration>(
        `SELECT * FROM aes_declarations WHERE id = ?`,
        [coord.declaration_id],
      );
      if (declResult.rows.length === 0 || declResult.rows[0].declared_by_user_id !== requesting_user_id) {
        throw new Error(
          'getOhCoordinationById: exposed_professional may only view coordination for their own declaration',
        );
      }
      // Return minimal status-only projection (unauthorized fields completely omitted)
      const exposedSummary: ExposedOhCoordinationSummary = {
        id: coord.id,
        declaration_id: coord.declaration_id,
        status: coord.status,
        created_at: coord.created_at,
        updated_at: coord.updated_at,
      };
      return exposedSummary;
    }

    // admin_reviewer: approved minimal administrative projection (unauthorized fields completely omitted)
    if (user.role === 'admin_reviewer') {
      const adminSummary: AdminOhCoordinationSummary = {
        id: coord.id,
        declaration_id: coord.declaration_id,
        created_by_user_id: coord.created_by_user_id,
        coordination_reason: coord.coordination_reason,
        status: coord.status,
        acknowledged_at: coord.acknowledged_at,
        completed_at: coord.completed_at,
        created_at: coord.created_at,
        updated_at: coord.updated_at,
      };
      const declRef = coord.declaration_reference ?? coord.reference_number;
      if (declRef) {
        adminSummary.declaration_reference = declRef;
      }
      return adminSummary;
    }

    return coord;
  }

  /**
   * Internal coordination detail path: Retrieves the declaration associated with an authorized OH coordination.
   * Scoped strictly to an existing authorized coordination; verifies caller is oh_professional.
   * Cannot be used to query arbitrary declarations.
   */
  async getDeclarationForCoordinationInternal(
    coordination_id: number,
    requesting_user_id: number | null | undefined,
  ): Promise<AesDeclaration | null> {
    if (requesting_user_id === undefined || requesting_user_id === null) {
      throw new Error('Unauthorized: requesting user ID is required to access declaration via coordination.');
    }
    const user = await this.getDemoUser(requesting_user_id);
    if (!user) {
      throw new Error(`getDeclarationForCoordinationInternal: requesting user ${requesting_user_id} not found`);
    }
    if (user.role !== 'oh_professional') {
      throw new Error(
        `Unauthorized: role ${user.role} is not permitted to access declaration via OH coordination internal path.`,
      );
    }
    const coord = (await this.getOhCoordinationById(coordination_id, requesting_user_id)) as OhCoordination | null;
    if (!coord) {
      return null;
    }
    return this.getDeclarationByIdInternal(coord.declaration_id);
  }

  /**
   * Get active OH coordination for a declaration with role filtering.
   */
  async getOhCoordinationByDeclaration(
    declaration_id: number,
    requesting_user_id: number | null,
  ): Promise<OhCoordination | AdminOhCoordinationSummary | ExposedOhCoordinationSummary | null> {
    if (requesting_user_id === undefined || requesting_user_id === null) {
      throw new Error('Unauthorized: requesting user ID is required to access coordination data');
    }
    const userResult = await this.db.query<DemoUser>(
      `SELECT * FROM demo_users WHERE id = ?`,
      [requesting_user_id],
    );
    if (userResult.rows.length === 0) {
      throw new Error(`getOhCoordinationByDeclaration: requesting user ${requesting_user_id} not found`);
    }
    const user = userResult.rows[0];
    if (user.role === 'tech_admin') {
      throw new Error(
        'getOhCoordinationByDeclaration: tech_admin is not authorized to access coordination data',
      );
    }
    if (user.role === 'quality_staff') {
      throw new Error(
        'getOhCoordinationByDeclaration: quality_staff is not authorized to access coordination data',
      );
    }
    if (user.role !== 'oh_professional' && user.role !== 'admin_reviewer' && user.role !== 'exposed_professional') {
      throw new Error(
        `getOhCoordinationByDeclaration: role ${user.role} is not authorized to access coordination data`,
      );
    }

    const result = await this.db.query<any>(
      `SELECT c.*, d.reference_number AS declaration_reference
       FROM oh_coordinations c
       LEFT JOIN aes_declarations d ON d.id = c.declaration_id
       WHERE c.declaration_id = ? AND c.status IN ('pending_acknowledgement', 'acknowledged')
       ORDER BY c.created_at DESC
       LIMIT 1`,
      [declaration_id],
    );
    if (result.rows.length === 0) return null;
    const coord = result.rows[0];

    // exposed_professional: status-only view, own declarations only
    if (user.role === 'exposed_professional') {
      const declResult = await this.db.query<AesDeclaration>(
        `SELECT * FROM aes_declarations WHERE id = ?`,
        [declaration_id],
      );
      if (declResult.rows.length === 0 || declResult.rows[0].declared_by_user_id !== requesting_user_id) {
        throw new Error(
          'getOhCoordinationByDeclaration: exposed_professional may only view their own declaration',
        );
      }
      // Return minimal status-only projection (unauthorized fields completely omitted)
      const exposedSummary: ExposedOhCoordinationSummary = {
        id: coord.id,
        declaration_id: coord.declaration_id,
        status: coord.status,
        created_at: coord.created_at,
        updated_at: coord.updated_at,
      };
      return exposedSummary;
    }

    // admin_reviewer: approved minimal administrative projection (unauthorized fields completely omitted)
    if (user.role === 'admin_reviewer') {
      const adminSummary: AdminOhCoordinationSummary = {
        id: coord.id,
        declaration_id: coord.declaration_id,
        created_by_user_id: coord.created_by_user_id,
        coordination_reason: coord.coordination_reason,
        status: coord.status,
        acknowledged_at: coord.acknowledged_at,
        completed_at: coord.completed_at,
        created_at: coord.created_at,
        updated_at: coord.updated_at,
      };
      const declRef = coord.declaration_reference ?? coord.reference_number;
      if (declRef) {
        adminSummary.declaration_reference = declRef;
      }
      return adminSummary;
    }

    return coord;
  }

  /**
   * List all non-completed coordination records for the OH professional queue.
   * Returns records with enriched declaration reference.
   */
  /**
   * List OH coordination records for the occupational-health professional queue.
   *
   * Default (options omitted or options.includeCompleted falsy):
   *   Returns pending_acknowledgement and acknowledged records only.
   *   This is the operational active-task inbox used by the workspace badge count.
   *
   * With options.includeCompleted === true:
   *   Also includes completed records (blueprint Tab 3 "Suivi terminé").
   *   cancelled records remain excluded in all invocation modes.
   *
   * Phase 2E.1.6.0.2 — backward-compatible extension.
   * Authorization: oh_professional only. Fails closed for all other identities.
   */
  async listOhCoordinationsQueue(
    requesting_user_id: number | null | undefined,
    options?: OhQueueFilterOptions,
  ): Promise<OhCoordination[]> {
    if (requesting_user_id === undefined || requesting_user_id === null) {
      throw new Error('Unauthorized: requesting user ID is required to list OH queue');
    }
    const userResult = await this.db.query<DemoUser>(
      `SELECT * FROM demo_users WHERE id = ?`,
      [requesting_user_id],
    );
    if (userResult.rows.length === 0) {
      throw new Error(`listOhCoordinationsQueue: requesting user ${requesting_user_id} not found`);
    }
    const user = userResult.rows[0];
    if (user.role !== 'oh_professional') {
      throw new Error(
        `listOhCoordinationsQueue: unauthorized — requires oh_professional, got ${user.role}`,
      );
    }

    // Use explicit, fixed SQL for the two supported filter modes.
    // Do not interpolate caller-supplied status values into SQL.
    const sql = options?.includeCompleted === true
      ? `SELECT c.*, d.reference_number AS declaration_reference,
                u.display_name AS creator_name
         FROM oh_coordinations c
         LEFT JOIN aes_declarations d ON d.id = c.declaration_id
         LEFT JOIN demo_users u ON u.id = c.created_by_user_id
         WHERE c.status IN ('pending_acknowledgement', 'acknowledged', 'completed')
         ORDER BY c.created_at ASC`
      : `SELECT c.*, d.reference_number AS declaration_reference,
                u.display_name AS creator_name
         FROM oh_coordinations c
         LEFT JOIN aes_declarations d ON d.id = c.declaration_id
         LEFT JOIN demo_users u ON u.id = c.created_by_user_id
         WHERE c.status IN ('pending_acknowledgement', 'acknowledged')
         ORDER BY c.created_at ASC`;

    const result = await this.db.query<OhCoordination>(sql, []);
    return result.rows;
  }

  /**
   * List coordinations created by a specific admin_reviewer.
   */
  async listOhCoordinationsForAdmin(
    requesting_user_id: number | null | undefined,
  ): Promise<AdminOhCoordinationSummary[]> {
    if (requesting_user_id === undefined || requesting_user_id === null) {
      throw new Error('Unauthorized: requesting user ID is required to list coordinations');
    }
    const userResult = await this.db.query<DemoUser>(
      `SELECT * FROM demo_users WHERE id = ?`,
      [requesting_user_id],
    );
    if (userResult.rows.length === 0) {
      throw new Error(`listOhCoordinationsForAdmin: requesting user ${requesting_user_id} not found`);
    }
    const user = userResult.rows[0];
    if (user.role !== 'admin_reviewer') {
      throw new Error(
        `listOhCoordinationsForAdmin: unauthorized — requires admin_reviewer, got ${user.role}`,
      );
    }

    const result = await this.db.query<any>(
      `SELECT c.*, d.reference_number AS declaration_reference
       FROM oh_coordinations c
       LEFT JOIN aes_declarations d ON d.id = c.declaration_id
       WHERE c.created_by_user_id = ?
       ORDER BY c.created_at DESC`,
      [requesting_user_id],
    );
    return result.rows.map((coord) => {
      const adminSummary: AdminOhCoordinationSummary = {
        id: coord.id,
        declaration_id: coord.declaration_id,
        created_by_user_id: coord.created_by_user_id,
        coordination_reason: coord.coordination_reason,
        status: coord.status,
        acknowledged_at: coord.acknowledged_at,
        completed_at: coord.completed_at,
        created_at: coord.created_at,
        updated_at: coord.updated_at,
      };
      const declRef = coord.declaration_reference ?? coord.reference_number;
      if (declRef) {
        adminSummary.declaration_reference = declRef;
      }
      return adminSummary;
    });
  }

  /**
   * Record an OH follow-up event (oh_professional only).
   * If event_category === 'follow_up_completed', auto-transitions coordination to 'completed'.
   */
  async createOhFollowUpEvent(input: {
    coordination_id: number;
    event_category: OhFollowUpEventCategory;
    event_date: string;
    recorded_by_user_id: number;
    administrative_note?: string;
  }): Promise<number> {
    if (!OH_FOLLOW_UP_EVENT_CATEGORIES.includes(input.event_category)) {
      throw new Error(`Invalid event_category: ${input.event_category}`);
    }
    const eventDate = input.event_date;
    const validIsoTimestamp =
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,9})?)?(?:Z|[+-]\d{2}:\d{2})$/.test(
        eventDate,
      ) &&
      parseIsoDate(eventDate.slice(0, 10)) !== null &&
      !Number.isNaN(Date.parse(eventDate));
    if (!parseIsoDate(eventDate) && !validIsoTimestamp) {
      throw new Error('createOhFollowUpEvent: event_date must be a valid YYYY-MM-DD date');
    }

    let eventId = 0;
    const now = new Date().toISOString();

    await this.db.transaction(async tx => {
      await this.requireWorkflowRole(tx, input.recorded_by_user_id, 'oh_professional', 'createOhFollowUpEvent');
      const coordResult = await tx.query<OhCoordination>(
        `SELECT * FROM oh_coordinations WHERE id = ?`,
        [input.coordination_id],
      );
      const coord = coordResult.rows[0];
      if (!coord) throw new Error('createOhFollowUpEvent: coordination not found');
      if (coord.status === 'completed' || coord.status === 'cancelled') {
        throw new Error(`createOhFollowUpEvent: cannot record events on a ${coord.status} coordination`);
      }
      if (coord.status !== 'acknowledged') {
        throw new Error('createOhFollowUpEvent: coordination must be acknowledged before recording follow-up');
      }
      const declResult = await tx.query<AesDeclaration>(
        `SELECT * FROM aes_declarations WHERE id = ?`,
        [coord.declaration_id],
      );
      const decl = declResult.rows[0];
      if (!decl) throw new Error('createOhFollowUpEvent: declaration not found');

      const result = await tx.execute(
        `INSERT INTO oh_follow_up_events
           (coordination_id, event_category, event_date, recorded_by_user_id, administrative_note, created_at)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          input.coordination_id,
          input.event_category,
          input.event_date,
          input.recorded_by_user_id,
          input.administrative_note ?? null,
          now,
        ],
      );
      if (result.rowsAffected !== 1) {
        throw new Error('createOhFollowUpEvent: coordination changed before event recording');
      }
      eventId = result.insertId!;

      if (input.event_category === 'follow_up_completed') {
        const update = await tx.execute(
          `UPDATE oh_coordinations
           SET status = 'completed', completed_by_user_id = ?, completed_at = ?, updated_at = ?
           WHERE id = ? AND status IN ('pending_acknowledgement', 'acknowledged')`,
          [input.recorded_by_user_id, now, now, input.coordination_id],
        );
        if (update.rowsAffected !== 1) {
          throw new Error('createOhFollowUpEvent: coordination changed before completion');
        }

        await this.insertNotification(
          {
            recipient_user_id: decl.declared_by_user_id,
            event_type: 'oh_coordination_completed',
            title_key: 'notification.ohCoordinationCompleted.title',
            message_key: 'notification.ohCoordinationCompleted.message',
            entity_type: 'oh_coordination',
            entity_id: input.coordination_id,
            entity_reference: decl.reference_number,
            idempotency_key: `notif:oh_coordination_completed:oh_coordination:${input.coordination_id}:${decl.declared_by_user_id}`,
          },
          tx,
        );
      } else {
        await this.insertNotification(
          {
            recipient_user_id: decl.declared_by_user_id,
            event_type: 'oh_milestone_recorded',
            title_key: 'notification.ohMilestoneRecorded.title',
            message_key: 'notification.ohMilestoneRecorded.message',
            entity_type: 'oh_follow_up_events',
            entity_id: eventId,
            entity_reference: decl.reference_number,
            idempotency_key: `notif:oh_milestone_recorded:oh_follow_up_events:${eventId}:${decl.declared_by_user_id}`,
          },
          tx,
        );
      }
      await tx.execute(
        `INSERT INTO audit_events (event_type, user_id, entity_type, entity_id, description, occurred_at)
         VALUES ('OH_FOLLOW_UP_EVENT_RECORDED', ?, 'oh_follow_up_event', ?, ?, ?)`,
        [
          input.recorded_by_user_id,
          eventId,
          `Follow-up event '${input.event_category}' recorded on coordination ${input.coordination_id}`,
          now,
        ],
      );
    });

    return eventId;
  }

  /**
   * Get follow-up events for a coordination record.
   * Strictly oh_professional only (admin_reviewer, quality_staff, exposed_professional, tech_admin denied).
   */
  async getOhFollowUpEvents(
    coordination_id: number,
    requesting_user_id: number | null,
  ): Promise<OhFollowUpEvent[]> {
    if (requesting_user_id === undefined || requesting_user_id === null) {
      throw new Error('Unauthorized: requesting user ID is required to read follow-up events');
    }
    const userResult = await this.db.query<DemoUser>(
      `SELECT * FROM demo_users WHERE id = ?`,
      [requesting_user_id],
    );
    if (userResult.rows.length === 0) {
      throw new Error(`getOhFollowUpEvents: requesting user ${requesting_user_id} not found`);
    }
    const user = userResult.rows[0];
    if (user.role !== 'oh_professional') {
      throw new Error(
        `getOhFollowUpEvents: role ${user.role} is not authorized to read follow-up events`,
      );
    }

    const result = await this.db.query<OhFollowUpEvent>(
      `SELECT e.*, u.display_name AS recorder_name
       FROM oh_follow_up_events e
       LEFT JOIN demo_users u ON u.id = e.recorded_by_user_id
       WHERE e.coordination_id = ?
       ORDER BY e.event_date ASC, e.created_at ASC, e.id ASC`,
      [coordination_id],
    );
    return result.rows;
  }

  // ────────────────────────────────────────────────────────────
  //  Phase 2C.5 — Aggregate Surveillance Dashboard
  // ────────────────────────────────────────────────────────────

  /**
   * Retrieves aggregate surveillance dashboard metrics.
   *
   * Strictly enforces role-based access:
   * - Authorized: quality_staff, admin_reviewer, oh_professional
   * - Prohibited: exposed_professional, tech_admin
   *
   * Returns purely aggregated counts and distributions. Never exposes
   * declarant names, reference numbers, narratives, or identifiable data.
   */
  async getSurveillanceDashboardMetrics(
    requesting_user_id: number,
    filters?: SurveillanceFilters,
  ): Promise<SurveillanceDashboardMetrics> {
    const userResult = await this.db.query<DemoUser>(
      `SELECT * FROM demo_users WHERE id = ?`,
      [requesting_user_id],
    );
    if (userResult.rows.length === 0) {
      throw new Error('getSurveillanceDashboardMetrics: requesting user not found');
    }
    const user = userResult.rows[0];

    if (user.role === 'tech_admin') {
      throw new Error(
        'getSurveillanceDashboardMetrics: tech_admin is strictly prohibited from surveillance metrics',
      );
    }
    if (user.role === 'exposed_professional') {
      throw new Error(
        'getSurveillanceDashboardMetrics: exposed_professional is strictly prohibited from surveillance metrics',
      );
    }
    if (
      user.role !== 'quality_staff' &&
      user.role !== 'admin_reviewer' &&
      user.role !== 'oh_professional'
    ) {
      throw new Error(
        `getSurveillanceDashboardMetrics: unauthorized role "${user.role}"`,
      );
    }

    // 1. Fetch raw declaration rows filtered by user criteria
    const declResult = await this.db.query<AesDeclaration>(
      `SELECT id, incident_date, incident_type, status FROM aes_declarations`,
      [],
    );
    const allDeclarationsCount = declResult.rows.length;
    let declarations = declResult.rows;

    if (filters?.status) {
      declarations = declarations.filter(d => d.status === filters.status);
    }
    if (filters?.incidentType) {
      declarations = declarations.filter(d => d.incident_type === filters.incidentType);
    }
    if (filters?.startDate && filters.startDate.trim().length > 0) {
      const s = filters.startDate.trim();
      declarations = declarations.filter(
        d => d.incident_date && d.incident_date.slice(0, 10) >= s,
      );
    }
    if (filters?.endDate && filters.endDate.trim().length > 0) {
      const e = filters.endDate.trim();
      declarations = declarations.filter(
        d => d.incident_date && d.incident_date.slice(0, 10) <= e,
      );
    }

    const filteredDeclIds = new Set(declarations.map(d => d.id));
    const hasActiveFilters = Boolean(
      filters?.status ||
      filters?.incidentType ||
      (filters?.startDate && filters.startDate.trim().length > 0) ||
      (filters?.endDate && filters.endDate.trim().length > 0),
    );

    // Overview declaration counts
    const totalDeclarations = declarations.length;
    let draftDeclarations = 0;
    let submittedDeclarations = 0;
    let underReviewDeclarations = 0;
    let correctionRequestedDeclarations = 0;
    let resubmittedDeclarations = 0;
    let closedDeclarations = 0;

    const statusCounts: Record<string, number> = {};
    const exposureCounts: Record<string, number> = {};
    const temporalCounts: Record<string, number> = {};

    for (const d of declarations) {
      // Status breakdown
      statusCounts[d.status] = (statusCounts[d.status] || 0) + 1;
      if (d.status === 'draft') draftDeclarations++;
      else if (d.status === 'submitted') submittedDeclarations++;
      else if (d.status === 'under_review') underReviewDeclarations++;
      else if (d.status === 'correction_requested') correctionRequestedDeclarations++;
      else if (d.status === 'resubmitted') resubmittedDeclarations++;
      else if (d.status === 'closed') closedDeclarations++;

      // Exposure breakdown
      exposureCounts[d.incident_type] = (exposureCounts[d.incident_type] || 0) + 1;

      // Temporal breakdown (YYYY-MM) with safe validation
      if (d.incident_date && parseIsoDate(d.incident_date.slice(0, 10))) {
        const monthKey = d.incident_date.slice(0, 7);
        temporalCounts[monthKey] = (temporalCounts[monthKey] || 0) + 1;
      } else {
        temporalCounts['unknown'] = (temporalCounts['unknown'] || 0) + 1;
      }
    }

    // 2. Fetch Coordination Records linked to filtered declarations
    const coordResult = await this.db.query<OhCoordination>(
      `SELECT id, declaration_id, status FROM oh_coordinations`,
      [],
    );
    const coordinations = coordResult.rows.filter(c => filteredDeclIds.has(c.declaration_id));
    const filteredCoordIds = new Set(coordinations.map(c => c.id));

    let activeOhCoordinations = 0;
    let completedOhCoordinations = 0;
    const ohStatusCounts: Record<string, number> = {};

    for (const c of coordinations) {
      ohStatusCounts[c.status] = (ohStatusCounts[c.status] || 0) + 1;
      if (c.status === 'pending_acknowledgement' || c.status === 'acknowledged') {
        activeOhCoordinations++;
      } else if (c.status === 'completed') {
        completedOhCoordinations++;
      }
    }

    // 3. Fetch Follow-up Events linked to filtered coordinations
    const eventResult = await this.db.query<OhFollowUpEvent>(
      `SELECT id, coordination_id, event_category FROM oh_follow_up_events`,
      [],
    );
    const events = eventResult.rows.filter(e => filteredCoordIds.has(e.coordination_id));
    const eventCategoryCounts: Record<string, number> = {};
    for (const e of events) {
      eventCategoryCounts[e.event_category] = (eventCategoryCounts[e.event_category] || 0) + 1;
    }

    // 4. Fetch Administrative Reviews linked to filtered declarations
    const reviewResult = await this.db.query<AdministrativeReview>(
      `SELECT id, declaration_id, outcome FROM administrative_reviews`,
      [],
    );
    const reviews = reviewResult.rows.filter(r => filteredDeclIds.has(r.declaration_id));
    const outcomeCounts: Record<string, number> = {};
    let correctionRequests = 0;

    for (const r of reviews) {
      outcomeCounts[r.outcome] = (outcomeCounts[r.outcome] || 0) + 1;
      if (r.outcome === 'correction_requested') {
        correctionRequests++;
      }
    }

    // 5. Fetch Correction Responses linked to filtered declarations
    const corrResult = await this.db.query<CorrectionResponse>(
      `SELECT id, declaration_id FROM correction_responses`,
      [],
    );
    const correctionResponses = corrResult.rows.filter(cr =>
      filteredDeclIds.has(cr.declaration_id),
    ).length;

    // Build ordered distributions
    const temporalDistribution = Object.keys(temporalCounts)
      .sort()
      .map(month => ({ month, count: temporalCounts[month] }));

    const exposureDistribution = Object.keys(exposureCounts)
      .sort()
      .map(incidentType => ({ incidentType, count: exposureCounts[incidentType] }));

    const statusDistribution = Object.keys(statusCounts)
      .sort()
      .map(status => ({ status, count: statusCounts[status] }));

    const administrativeOutcomes = Object.keys(outcomeCounts)
      .sort()
      .map(outcome => ({ outcome, count: outcomeCounts[outcome] }));

    const ohStatusDistribution = Object.keys(ohStatusCounts)
      .sort()
      .map(status => ({ status, count: ohStatusCounts[status] }));

    const ohEventCategories = Object.keys(eventCategoryCounts)
      .sort()
      .map(category => ({ category, count: eventCategoryCounts[category] }));

    return {
      overview: {
        totalDeclarations,
        draftDeclarations,
        submittedDeclarations,
        underReviewDeclarations,
        correctionRequestedDeclarations,
        resubmittedDeclarations,
        closedDeclarations,
        activeOhCoordinations,
        completedOhCoordinations,
      },
      temporalDistribution,
      exposureDistribution,
      statusDistribution,
      administrativeReview: {
        totalReviews: reviews.length,
        outcomes: administrativeOutcomes,
        correctionRequests,
        correctionResponses,
      },
      occupationalHealth: {
        statusDistribution: ohStatusDistribution,
        eventCategories: ohEventCategories,
      },
      filterSummary: {
        totalRecords: allDeclarationsCount,
        matchingDeclarations: totalDeclarations,
        hasActiveFilters,
      },
    };
  }

  // ────────────────────────────────────────────────────────────
  //  Phase 2C.6 — Prevention & Corrective-Action Management (CAPA)
  // ────────────────────────────────────────────────────────────

  /**
   * Creates a new prevention or corrective action.
   *
   * STRICT BOUNDARY:
   * Only `quality_staff` is authorized to create prevention actions.
   */
  async createPreventionAction(
    userId: number,
    input: CreatePreventionActionInput,
    referenceCodeArg?: string | null,
  ): Promise<PreventionActionDetail> {
    const operationId = this.createCapaCreationOperationId();
    const reservation = await this.reserveCapaCreationOperation(
      userId,
      input,
      operationId,
      referenceCodeArg || this.createPreventionActionReferenceCode(),
      'new',
    );
    return this.createPreventionActionForOperation(
      userId,
      input,
      operationId,
      reservation.reference_code,
      'new',
    );
  }

  createPreventionActionReferenceCode(): string {
    return generateCapaReferenceNumber();
  }

  createCapaCreationOperationId(): string {
    return createCapaOperationId();
  }

  private async requireCapaCreationRole(
    userId: number,
    method: string,
  ): Promise<DemoUser> {
    const user = await this.getDemoUser(userId);
    if (!user) {
      throw new Error(`${method}: user ${userId} not found`);
    }
    if (user.role !== 'quality_staff') {
      throw new CapaCreationOperationConflictError(
        `${method}: only quality_staff may create or recover prevention actions.`,
      );
    }
    return user;
  }

  private normalizeCapaCreationPayload(input: CreatePreventionActionInput): {
    payload: CapaPayloadForHash;
    canonicalPayload: string;
    payloadHash: string;
  } {
    const title = input.title?.trim();
    if (!title || title.length < 3) {
      throw new Error('createPreventionAction: title must be at least 3 characters');
    }
    const description = input.description?.trim();
    if (!description || description.length < 5) {
      throw new Error('createPreventionAction: description must be at least 5 characters');
    }
    if (!PREVENTION_ACTION_TYPES.includes(input.action_type)) {
      throw new Error(`createPreventionAction: invalid action_type '${input.action_type}'`);
    }
    if (!CONTRIBUTING_FACTOR_CATEGORIES.includes(input.contributing_factor)) {
      throw new Error(`createPreventionAction: invalid contributing_factor '${input.contributing_factor}'`);
    }
    const rationale = input.rationale?.trim();
    if (!rationale || rationale.length < 5) {
      throw new Error('createPreventionAction: rationale must be at least 5 characters');
    }

    let targetDate: string | null = null;
    if (input.target_date && input.target_date.trim().length > 0) {
      targetDate = input.target_date.trim();
      if (!parseIsoDate(targetDate)) {
        throw new Error('createPreventionAction: target_date must be in YYYY-MM-DD format');
      }
    }
    const surveillanceReference = input.surveillance_reference?.trim() || null;
    if (surveillanceReference && /^AES-\d{4}-\d+/i.test(surveillanceReference)) {
      throw new Error(
        'createPreventionAction: surveillance_reference must not reference individual declarations.',
      );
    }

    const payload: CapaPayloadForHash = {
      title,
      description,
      action_type: input.action_type,
      contributing_factor: input.contributing_factor,
      rationale,
      surveillance_reference: surveillanceReference,
      target_date: targetDate,
    };
    const canonicalPayload = canonicalCapaPayload(payload);
    return { payload, canonicalPayload, payloadHash: sha256Hex(canonicalPayload) };
  }

  private assertCapaOperationRecord(operation: CapaCreationOperation): void {
    if (!isValidCapaOperationId(operation.operation_id)) {
      throw new CapaCreationOperationIntegrityError(
        `Persisted CAPA operation ID '${operation.operation_id}' is invalid.`,
      );
    }
    if (!/^CAPA-\d{4}-\d{5}$/.test(operation.reference_code)) {
      throw new CapaCreationOperationIntegrityError(
        `Persisted CAPA operation ${operation.operation_id} has an invalid reference.`,
      );
    }
    if (operation.status !== 'pending' && operation.status !== 'committed') {
      throw new CapaCreationOperationIntegrityError(
        `Persisted CAPA operation ${operation.operation_id} has an invalid status.`,
      );
    }
    let parsedPayload: CreatePreventionActionInput;
    try {
      parsedPayload = JSON.parse(operation.payload_json) as CreatePreventionActionInput;
    } catch {
      throw new CapaCreationOperationIntegrityError(
        `Persisted CAPA operation ${operation.operation_id} has malformed payload data.`,
      );
    }
    const normalized = this.normalizeCapaCreationPayload(parsedPayload);
    if (
      normalized.canonicalPayload !== operation.payload_json ||
      normalized.payloadHash !== operation.payload_hash
    ) {
      throw new CapaCreationOperationIntegrityError(
        `Persisted CAPA operation ${operation.operation_id} has inconsistent payload data.`,
      );
    }
    if (
      (operation.status === 'pending' && operation.prevention_action_id !== null) ||
      (operation.status === 'committed' &&
        (!Number.isSafeInteger(operation.prevention_action_id) ||
          (operation.prevention_action_id ?? 0) <= 0))
    ) {
      throw new CapaCreationOperationIntegrityError(
        `Persisted CAPA operation ${operation.operation_id} has inconsistent linked CAPA state.`,
      );
    }
    if (operation.acknowledged_at && operation.status !== 'committed') {
      throw new CapaCreationOperationIntegrityError(
        `Pending CAPA operation ${operation.operation_id} cannot be acknowledged.`,
      );
    }
  }

  private async allocateCapaVisibleReference(
    operationId: string,
    preferredReference: string,
  ): Promise<string> {
    let candidate = preferredReference;
    for (let attempt = 0; attempt < 100; attempt++) {
      if (!/^CAPA-\d{4}-\d{5}$/.test(candidate)) {
        throw new CapaCreationOperationIntegrityError(
          `CAPA operation ${operationId} has an invalid reference code.`,
        );
      }
      const actionResult = await this.db.query<{ id: number }>(
        `SELECT id FROM prevention_actions WHERE reference_code = ? LIMIT 2`,
        [candidate],
      );
      const operationResult = await this.db.query<{ operation_id: string }>(
        `SELECT operation_id FROM capa_creation_operations WHERE reference_code = ? LIMIT 2`,
        [candidate],
      );
      if (
        actionResult.rows.length === 0 &&
        (operationResult.rows.length === 0 ||
          (operationResult.rows.length === 1 &&
            operationResult.rows[0].operation_id === operationId))
      ) {
        return candidate;
      }
      candidate = this.createPreventionActionReferenceCode();
    }
    throw new CapaCreationOperationConflictError(
      `Unable to allocate an available CAPA reference code for ${operationId}.`,
    );
  }

  async reconcileCapaCreationOperation(
    userId: number,
    operationId: string,
    input: CreatePreventionActionInput,
  ): Promise<PreventionActionDetail | null> {
    await this.requireCapaCreationRole(userId, 'reconcileCapaCreationOperation');
    if (!isValidCapaOperationId(operationId)) {
      throw new CapaCreationOperationIntegrityError('CAPA operation ID is invalid.');
    }
    const normalized = this.normalizeCapaCreationPayload(input);
    const operationResult = await this.db.query<CapaCreationOperation>(
      `SELECT * FROM capa_creation_operations WHERE operation_id = ?`,
      [operationId],
    );
    if (operationResult.rows.length === 0) return null;
    if (operationResult.rows.length !== 1) {
      throw new CapaCreationOperationIntegrityError(
        `CAPA operation ${operationId} is ambiguous.`,
      );
    }
    const operation = operationResult.rows[0];
    this.assertCapaOperationRecord(operation);
    if (operation.created_by_user_id !== userId) {
      throw new CapaCreationOperationConflictError(
        `CAPA operation ${operationId} belongs to a different creator.`,
      );
    }
    if (
      operation.payload_hash !== normalized.payloadHash ||
      operation.payload_json !== normalized.canonicalPayload
    ) {
      throw new CapaCreationOperationIntegrityError(
        `CAPA operation ${operationId} payload differs from the persisted operation.`,
      );
    }
    if (operation.status === 'pending') return null;

    const action = await this.getPreventionActionById(
      userId,
      operation.prevention_action_id!,
    );
    if (!action) {
      throw new CapaCreationOperationIntegrityError(
        `Committed CAPA operation ${operationId} is missing its linked action.`,
      );
    }
    if (
      action.reference_code !== operation.reference_code ||
      action.created_by_user_id !== userId ||
      action.title !== normalized.payload.title ||
      action.description !== normalized.payload.description ||
      action.action_type !== normalized.payload.action_type ||
      action.contributing_factor !== normalized.payload.contributing_factor ||
      action.rationale !== normalized.payload.rationale ||
      (action.target_date ?? null) !== normalized.payload.target_date ||
      (action.surveillance_reference ?? null) !== normalized.payload.surveillance_reference
    ) {
      throw new CapaCreationOperationIntegrityError(
        `Linked CAPA action for operation ${operationId} does not match its payload.`,
      );
    }

    const auditResult = await this.db.query<AuditEvent>(
      `SELECT * FROM audit_events
       WHERE event_type = 'prevention_action_created'
         AND user_id = ?
         AND entity_type = 'prevention_action'
         AND entity_id = ?`,
      [userId, action.id],
    );
    if (auditResult.rows.length !== 1) {
      throw new PreventionActionCreationUncertainError(
        'CAPA creation audit evidence is missing or ambiguous.',
        operation.reference_code,
        operationId,
      );
    }
    const notificationResult = await this.db.query<InAppNotification>(
      `SELECT * FROM in_app_notifications
       WHERE idempotency_key = ?
         AND recipient_user_id = ?
         AND event_type = 'capa_created'
         AND entity_type = 'prevention_action'
         AND entity_id = ?
         AND entity_reference = ?`,
      [
        `notif:capa_created:prevention_action:${action.id}:${userId}`,
        userId,
        action.id,
        operation.reference_code,
      ],
    );
    if (notificationResult.rows.length !== 1) {
      throw new PreventionActionCreationUncertainError(
        'CAPA creation notification evidence is missing or ambiguous.',
        operation.reference_code,
        operationId,
      );
    }
    return action;
  }

  async listPendingCapaCreationOperations(
    userId: number,
  ): Promise<CapaCreationOperation[]> {
    await this.requireCapaCreationRole(userId, 'listPendingCapaCreationOperations');
    const result = await this.db.query<CapaCreationOperation>(
      `SELECT * FROM capa_creation_operations
       WHERE created_by_user_id = ? AND status = 'pending'
       ORDER BY created_at ASC, operation_id ASC`,
      [userId],
    );
    if (result.rows.length > 1) {
      throw new CapaCreationOperationIntegrityError(
        `Multiple pending CAPA operations exist for creator ${userId}.`,
      );
    }
    for (const operation of result.rows) this.assertCapaOperationRecord(operation);
    return result.rows;
  }

  async listUnacknowledgedCommittedCapaCreationOperations(
    userId: number,
  ): Promise<CapaCreationOperation[]> {
    await this.requireCapaCreationRole(
      userId,
      'listUnacknowledgedCommittedCapaCreationOperations',
    );
    const result = await this.db.query<CapaCreationOperation>(
      `SELECT * FROM capa_creation_operations
       WHERE created_by_user_id = ?
         AND status = 'committed'
         AND acknowledged_at IS NULL
       ORDER BY updated_at ASC, operation_id ASC`,
      [userId],
    );
    for (const operation of result.rows) {
      this.assertCapaOperationRecord(operation);
      const input = JSON.parse(operation.payload_json) as CreatePreventionActionInput;
      await this.reconcileCapaCreationOperation(userId, operation.operation_id, input);
    }
    return result.rows;
  }

  async getCapaCreationOperation(
    userId: number,
    operationId: string,
  ): Promise<CapaCreationOperation | null> {
    await this.requireCapaCreationRole(userId, 'getCapaCreationOperation');
    if (!isValidCapaOperationId(operationId)) {
      throw new CapaCreationOperationIntegrityError('CAPA operation ID is invalid.');
    }
    const result = await this.db.query<CapaCreationOperation>(
      `SELECT * FROM capa_creation_operations WHERE operation_id = ?`,
      [operationId],
    );
    if (result.rows.length === 0) return null;
    if (result.rows.length !== 1) {
      throw new CapaCreationOperationIntegrityError(
        `CAPA operation ${operationId} is ambiguous.`,
      );
    }
    const operation = result.rows[0];
    this.assertCapaOperationRecord(operation);
    if (operation.created_by_user_id !== userId) {
      throw new CapaCreationOperationConflictError(
        `CAPA operation ${operationId} belongs to a different creator.`,
      );
    }
    if (operation.status === 'committed') {
      const input = JSON.parse(operation.payload_json) as CreatePreventionActionInput;
      const reconciled = await this.reconcileCapaCreationOperation(
        userId,
        operationId,
        input,
      );
      if (!reconciled) {
        throw new CapaCreationOperationIntegrityError(
          `Committed CAPA operation ${operationId} could not be reconciled.`,
        );
      }
    }
    return operation;
  }

  async acknowledgeCapaCreationOperation(
    userId: number,
    operationId: string,
  ): Promise<CapaCreationOperation> {
    await this.requireCapaCreationRole(userId, 'acknowledgeCapaCreationOperation');
    const operation = await this.getCapaCreationOperation(userId, operationId);
    if (!operation || operation.status !== 'committed') {
      throw new CapaCreationOperationIntegrityError(
        `Only a committed CAPA operation may be acknowledged.`,
      );
    }
    const input = JSON.parse(operation.payload_json) as CreatePreventionActionInput;
    const reconciled = await this.reconcileCapaCreationOperation(
      userId,
      operationId,
      input,
    );
    if (!reconciled) {
      throw new CapaCreationOperationIntegrityError(
        `CAPA operation ${operationId} could not be reconciled before acknowledgement.`,
      );
    }
    if (!operation.acknowledged_at) {
      await this.db.execute(
        `UPDATE capa_creation_operations
         SET acknowledged_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now'),
             updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
         WHERE operation_id = ?
           AND created_by_user_id = ?
           AND status = 'committed'
           AND prevention_action_id = ?
           AND acknowledged_at IS NULL`,
        [operationId, userId, reconciled.id],
      );
    }
    const updated = await this.getCapaCreationOperation(userId, operationId);
    if (!updated?.acknowledged_at) {
      throw new CapaCreationOperationIntegrityError(
        `CAPA operation ${operationId} acknowledgement was not persisted.`,
      );
    }
    return updated;
  }

  async reserveCapaCreationOperation(
    userId: number,
    input: CreatePreventionActionInput,
    operationId: string,
    preferredReference: string | undefined,
    intent: 'new' | 'retry',
  ): Promise<CapaCreationOperation> {
    await this.requireCapaCreationRole(userId, 'reserveCapaCreationOperation');
    if (intent !== 'new' && intent !== 'retry') {
      throw new CapaCreationOperationIntegrityError(
        'A reservation intent of new or retry is required.',
      );
    }
    const exactOperationId = operationId?.trim();
    if (!exactOperationId || !isValidCapaOperationId(exactOperationId)) {
      throw new CapaCreationOperationIntegrityError('CAPA operation ID is invalid.');
    }
    const normalized = this.normalizeCapaCreationPayload(input);
    const existingResult = await this.db.query<CapaCreationOperation>(
      `SELECT * FROM capa_creation_operations WHERE operation_id = ?`,
      [exactOperationId],
    );
    if (existingResult.rows.length > 1) {
      throw new CapaCreationOperationIntegrityError(
        `CAPA operation ${exactOperationId} is ambiguous.`,
      );
    }
    if (existingResult.rows.length === 1) {
      const existing = existingResult.rows[0];
      this.assertCapaOperationRecord(existing);
      if (intent === 'new') throw new CapaOperationIdCollisionError(exactOperationId);
      if (existing.created_by_user_id !== userId) {
        throw new CapaCreationOperationConflictError(
          `CAPA operation ${exactOperationId} belongs to a different creator.`,
        );
      }
      if (
        existing.payload_hash !== normalized.payloadHash ||
        existing.payload_json !== normalized.canonicalPayload
      ) {
        throw new CapaCreationOperationIntegrityError(
          `CAPA operation ${exactOperationId} payload differs from the persisted operation.`,
        );
      }
      if (existing.status === 'committed') {
        await this.reconcileCapaCreationOperation(userId, exactOperationId, input);
        return existing;
      }
      const availableReference = await this.allocateCapaVisibleReference(
        exactOperationId,
        existing.reference_code,
      );
      if (availableReference !== existing.reference_code) {
        await this.db.execute(
          `UPDATE capa_creation_operations
           SET reference_code = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
           WHERE operation_id = ? AND status = 'pending'`,
          [availableReference, exactOperationId],
        );
      }
      return (await this.getCapaCreationOperation(userId, exactOperationId))!;
    }
    if (intent === 'retry') {
      throw new CapaCreationOperationIntegrityError(
        `Retry requires an existing CAPA operation ${exactOperationId}.`,
      );
    }

    const pendingResult = await this.db.query<CapaCreationOperation>(
      `SELECT * FROM capa_creation_operations
       WHERE created_by_user_id = ? AND status = 'pending'
       LIMIT 2`,
      [userId],
    );
    if (pendingResult.rows.length > 0) {
      throw new CapaCreationOperationConflictError(
        `A different pending CAPA operation already exists for creator ${userId}.`,
      );
    }
    const initialReference =
      preferredReference || this.createPreventionActionReferenceCode();
    let availableReference = await this.allocateCapaVisibleReference(
      exactOperationId,
      initialReference,
    );
    for (let attempt = 0; attempt < 5; attempt++) {
      const now = new Date().toISOString();
      try {
        await this.db.execute(
          `INSERT INTO capa_creation_operations
           (operation_id, created_by_user_id, payload_json, payload_hash,
            reference_code, status, prevention_action_id, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, 'pending', NULL, ?, ?)`,
          [
            exactOperationId,
            userId,
            normalized.canonicalPayload,
            normalized.payloadHash,
            availableReference,
            now,
            now,
          ],
        );
        return (await this.getCapaCreationOperation(userId, exactOperationId))!;
      } catch (error) {
        const afterInsert = await this.db.query<CapaCreationOperation>(
          `SELECT * FROM capa_creation_operations WHERE operation_id = ?`,
          [exactOperationId],
        );
        if (afterInsert.rows.length > 0) {
          if (intent === 'new') throw new CapaOperationIdCollisionError(exactOperationId);
          throw new CapaCreationOperationIntegrityError(
            `Retry operation ${exactOperationId} appeared during reservation.`,
          );
        }
        if (isPendingOperationConstraintError(error)) {
          throw new CapaCreationOperationConflictError(
            `A different pending CAPA operation already exists for creator ${userId}.`,
          );
        }
        if (!isCapaReferenceConstraintError(error)) throw error;
        if (attempt === 4) {
          throw new CapaCreationOperationConflictError(
            `Unable to allocate an available CAPA reference code for ${exactOperationId}.`,
          );
        }
        availableReference = await this.allocateCapaVisibleReference(
          exactOperationId,
          this.createPreventionActionReferenceCode(),
        );
      }
    }
    throw new CapaCreationOperationConflictError(
      `Unable to reserve CAPA operation ${exactOperationId}.`,
    );
  }

  async reconcilePreventionActionCreation(
    userId: number,
    input: CreatePreventionActionInput,
    referenceCode: string,
  ): Promise<PreventionActionDetail | null> {
    await this.requireCapaCreationRole(userId, 'reconcilePreventionActionCreation');
    const existing = await this.db.query<PreventionAction>(
      `SELECT * FROM prevention_actions WHERE reference_code = ? LIMIT 2`,
      [referenceCode],
    );
    if (existing.rows.length === 0) return null;
    if (existing.rows.length !== 1) {
      throw new PreventionActionCreationUncertainError(
        'Legacy CAPA reference is ambiguous.',
        referenceCode,
      );
    }
    const action = existing.rows[0];
    const linkedOperation = await this.db.query<{ operation_id: string }>(
      `SELECT operation_id FROM capa_creation_operations
       WHERE prevention_action_id = ? OR reference_code = ?`,
      [action.id, referenceCode],
    );
    if (linkedOperation.rows.length > 0 || action.created_by_user_id !== userId) {
      throw new PreventionActionCreationUncertainError(
        'Reference-only reconciliation cannot establish durable operation identity.',
        referenceCode,
      );
    }
    const normalized = this.normalizeCapaCreationPayload(input);
    if (
      action.title !== normalized.payload.title ||
      action.description !== normalized.payload.description ||
      action.action_type !== normalized.payload.action_type ||
      action.contributing_factor !== normalized.payload.contributing_factor ||
      action.rationale !== normalized.payload.rationale ||
      (action.target_date ?? null) !== normalized.payload.target_date ||
      (action.surveillance_reference ?? null) !== normalized.payload.surveillance_reference
    ) {
      return null;
    }
    return this.getPreventionActionById(userId, action.id);
  }

  async createPreventionActionForOperation(
    userId: number,
    input: CreatePreventionActionInput,
    operationId: string,
    explicitReferenceCode: string | null | undefined,
    intent: 'new' | 'retry',
  ): Promise<PreventionActionDetail> {
    await this.requireCapaCreationRole(userId, 'createPreventionActionForOperation');
    if (intent !== 'new' && intent !== 'retry') {
      throw new CapaCreationOperationIntegrityError(
        'A creation intent of new or retry is required.',
      );
    }
    if (!isValidCapaOperationId(operationId)) {
      throw new CapaCreationOperationIntegrityError('CAPA operation ID is invalid.');
    }
    const normalized = this.normalizeCapaCreationPayload(input);
    const operationResult = await this.db.query<CapaCreationOperation>(
      `SELECT * FROM capa_creation_operations WHERE operation_id = ?`,
      [operationId],
    );
    if (operationResult.rows.length !== 1) {
      throw new CapaCreationOperationIntegrityError(
        `Stage B requires exactly one existing CAPA reservation for operation ${operationId}.`,
      );
    }
    const operation = operationResult.rows[0];
    this.assertCapaOperationRecord(operation);
    if (operation.created_by_user_id !== userId) {
      throw new CapaCreationOperationConflictError(
        `CAPA operation ${operationId} belongs to a different creator.`,
      );
    }
    if (
      operation.payload_hash !== normalized.payloadHash ||
      operation.payload_json !== normalized.canonicalPayload
    ) {
      throw new CapaCreationOperationIntegrityError(
        `CAPA operation ${operationId} payload differs from the persisted reservation.`,
      );
    }
    if (
      explicitReferenceCode != null &&
      explicitReferenceCode !== operation.reference_code
    ) {
      throw new CapaCreationOperationIntegrityError(
        `CAPA operation ${operationId} reference differs from the persisted reservation.`,
      );
    }
    if (operation.status === 'committed') {
      const reconciled = await this.reconcileCapaCreationOperation(
        userId,
        operation.operation_id,
        input,
      );
      if (!reconciled) {
        throw new PreventionActionCreationUncertainError(
          'Committed CAPA operation could not be reconciled.',
          operation.reference_code,
          operation.operation_id,
        );
      }
      return reconciled;
    }
    if (operation.status !== 'pending' || operation.prevention_action_id !== null) {
      throw new CapaCreationOperationIntegrityError(
        `CAPA operation ${operationId} is not a valid pending reservation.`,
      );
    }
    return this.commitCapaCreationOperation(
      userId,
      input,
      normalized,
      operation,
    );
  }

  private async commitCapaCreationOperation(
    userId: number,
    input: CreatePreventionActionInput,
    normalized: {
      payload: CapaPayloadForHash;
      canonicalPayload: string;
      payloadHash: string;
    },
    operation: CapaCreationOperation,
  ): Promise<PreventionActionDetail> {
    const referenceCode = await this.allocateCapaVisibleReference(
      operation.operation_id,
      operation.reference_code,
    );
    if (referenceCode !== operation.reference_code) {
      await this.db.execute(
        `UPDATE capa_creation_operations
         SET reference_code = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
         WHERE operation_id = ? AND status = 'pending'`,
        [referenceCode, operation.operation_id],
      );
      operation.reference_code = referenceCode;
    }
    const now = new Date().toISOString();
    let transactionBodyCompleted = false;
    let actionId = 0;
    try {
      actionId = await this.db.transaction(async tx => {
        const creatorResult = await tx.query<DemoUser>(
          `SELECT * FROM demo_users WHERE id = ?`,
          [userId],
        );
        if (
          creatorResult.rows.length !== 1 ||
          creatorResult.rows[0].role !== 'quality_staff'
        ) {
          throw new CapaCreationOperationConflictError(
            'CAPA creator is no longer authorized to create prevention actions.',
          );
        }
        const operationResult = await tx.query<CapaCreationOperation>(
          `SELECT * FROM capa_creation_operations WHERE operation_id = ?`,
          [operation.operation_id],
        );
        if (operationResult.rows.length !== 1) {
          throw new CapaCreationOperationIntegrityError(
            `Pending CAPA operation ${operation.operation_id} is missing or ambiguous.`,
          );
        }
        const persisted = operationResult.rows[0];
        this.assertCapaOperationRecord(persisted);
        if (
          persisted.status !== 'pending' ||
          persisted.created_by_user_id !== userId ||
          persisted.payload_hash !== normalized.payloadHash ||
          persisted.payload_json !== normalized.canonicalPayload ||
          persisted.reference_code !== operation.reference_code
        ) {
          throw new CapaCreationOperationIntegrityError(
            `Pending CAPA operation ${operation.operation_id} changed before commit.`,
          );
        }
        const createResult = await tx.execute(
          `INSERT INTO prevention_actions
             (reference_code, title, description, action_type, contributing_factor,
              rationale, surveillance_reference, status, target_date, created_by_user_id)
           VALUES (?, ?, ?, ?, ?, ?, ?, 'proposed', ?, ?)`,
          [
            persisted.reference_code,
            normalized.payload.title,
            normalized.payload.description,
            normalized.payload.action_type,
            normalized.payload.contributing_factor,
            normalized.payload.rationale,
            normalized.payload.surveillance_reference,
            normalized.payload.target_date,
            userId,
          ],
        );
        if (
          typeof createResult.insertId !== 'number' ||
          !Number.isSafeInteger(createResult.insertId) ||
          createResult.insertId <= 0
        ) {
          throw new Error('createPreventionAction: SQLite did not return a valid inserted ID');
        }
        const createdId = createResult.insertId;
        await tx.execute(
          `INSERT INTO audit_events
           (event_type, user_id, entity_type, entity_id, description, occurred_at)
           VALUES ('prevention_action_created', ?, 'prevention_action', ?, ?, ?)`,
          [
            userId,
            createdId,
            `Création de la mesure de prévention: ${persisted.reference_code} (${normalized.payload.title})`,
            now,
          ],
        );
        await this.insertNotification(
          {
            recipient_user_id: userId,
            event_type: 'capa_created',
            title_key: 'notification.capaCreated.title',
            message_key: 'notification.capaCreated.message',
            entity_type: 'prevention_action',
            entity_id: createdId,
            entity_reference: persisted.reference_code,
            idempotency_key: `notif:capa_created:prevention_action:${createdId}:${userId}`,
          },
          tx,
        );
        const updateResult = await tx.execute(
          `UPDATE capa_creation_operations
           SET status = 'committed', prevention_action_id = ?, updated_at = ?
           WHERE operation_id = ? AND created_by_user_id = ?
             AND status = 'pending' AND prevention_action_id IS NULL`,
          [createdId, now, operation.operation_id, userId],
        );
        if (updateResult.rowsAffected !== 1) {
          throw new CapaCreationOperationIntegrityError(
            `CAPA operation ${operation.operation_id} could not be linked to its action.`,
          );
        }
        transactionBodyCompleted = true;
        return createdId;
      });
    } catch (error) {
      if (transactionBodyCompleted) {
        try {
          const reconciled = await this.reconcileCapaCreationOperation(
            userId,
            operation.operation_id,
            input,
          );
          if (reconciled) return reconciled;
        } catch (reconciliationError) {
          if (
            reconciliationError instanceof CapaCreationOperationConflictError ||
            reconciliationError instanceof CapaCreationOperationIntegrityError
          ) {
            throw reconciliationError;
          }
        }
        throw new PreventionActionCreationUncertainError(
          'CAPA transaction outcome is uncertain; reconcile the same operation before retrying.',
          operation.reference_code,
          operation.operation_id,
        );
      }
      if (isCapaReferenceConstraintError(error)) {
        const replacement = await this.allocateCapaVisibleReference(
          operation.operation_id,
          this.createPreventionActionReferenceCode(),
        );
        await this.db.execute(
          `UPDATE capa_creation_operations
           SET reference_code = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
           WHERE operation_id = ? AND created_by_user_id = ? AND status = 'pending'`,
          [replacement, operation.operation_id, userId],
        );
        operation.reference_code = replacement;
        return this.commitCapaCreationOperation(
          userId,
          input,
          normalized,
          operation,
        );
      }
      throw error;
    }

    try {
      const reconciled = await this.reconcileCapaCreationOperation(
        userId,
        operation.operation_id,
        input,
      );
      if (!reconciled || reconciled.id !== actionId) {
        throw new PreventionActionCreationUncertainError(
          'CAPA committed but exact operation readback did not match.',
          operation.reference_code,
          operation.operation_id,
        );
      }
      return reconciled;
    } catch (error) {
      if (
        error instanceof CapaCreationOperationConflictError ||
        error instanceof CapaCreationOperationIntegrityError ||
        error instanceof PreventionActionCreationUncertainError
      ) {
        throw error;
      }
      throw new PreventionActionCreationUncertainError(
        'CAPA committed but exact operation readback failed.',
        operation.reference_code,
        operation.operation_id,
      );
    }
  }

  /**
   * Transitions a prevention action to a new lifecycle status.
   *
   * STRICT BOUNDARY:
   * Only `quality_staff` is authorized to change status.
   */
  async updatePreventionActionStatus(
    userId: number,
    actionId: number,
    newStatus: PreventionActionStatus,
    completionNotes?: string,
  ): Promise<PreventionActionDetail> {
    const now = new Date().toISOString();
    await this.db.transaction(async tx => {
      await this.requireWorkflowRole(tx, userId, 'quality_staff', 'updatePreventionActionStatus');
      const actionResult = await tx.query<PreventionAction>(
        `SELECT * FROM prevention_actions WHERE id = ?`,
        [actionId],
      );
      const action = actionResult.rows[0];
      if (!action) throw new Error('updatePreventionActionStatus: prevention action not found');
      if (!isValidPreventionTransition(action.status, newStatus)) {
        throw new Error(
          `Invalid transition from '${action.status}' to '${newStatus}' for prevention action. ` +
            `Allowed transitions: [${VALID_PREVENTION_TRANSITIONS[action.status].join(', ')}]`,
        );
      }

      let completedAt: string | null = action.completed_at ?? null;
      let notes: string | null = action.completion_notes ?? null;
      if (newStatus === 'completed') {
        const trimmedNotes = completionNotes?.trim();
        if (!trimmedNotes || trimmedNotes.length < 3) {
          throw new Error('updatePreventionActionStatus: completion note must be at least 3 characters when completing an action');
        }
        notes = trimmedNotes;
        completedAt = now;
      } else if (newStatus === 'cancelled' && completionNotes?.trim()) {
        notes = completionNotes.trim();
      }

      const update = await tx.execute(
        `UPDATE prevention_actions
         SET status = ?, completed_at = ?, completion_notes = ?,
             updated_at = ?
         WHERE id = ? AND status = ?`,
        [newStatus, completedAt, notes, now, actionId, action.status],
      );
      if (update.rowsAffected !== 1) {
        throw new Error('updatePreventionActionStatus: action state or caller authorization changed');
      }

      await tx.execute(
        `INSERT INTO audit_events (event_type, user_id, entity_type, entity_id, description, occurred_at)
         VALUES ('prevention_status_changed', ?, 'prevention_action', ?, ?, ?)`,
        [
          userId,
          actionId,
          `Statut de la mesure ${action.reference_code} modifié: ${action.status} -> ${newStatus}`,
          now,
        ],
      );

      const isFinalized = newStatus === 'completed' || newStatus === 'cancelled';
      const eventType: NotificationEventType = isFinalized
        ? 'capa_finalized'
        : 'capa_status_changed';
      const titleKey = isFinalized
        ? 'notification.capaFinalized.title'
        : 'notification.capaStatusChanged.title';
      const messageKey = isFinalized
        ? 'notification.capaFinalized.message'
        : 'notification.capaStatusChanged.message';
      const idempotencyKey = `notif:${eventType}:prevention_action:${actionId}:${userId}:${newStatus}`;

      await this.insertNotification(
        {
          recipient_user_id: userId,
          event_type: eventType,
          title_key: titleKey,
          message_key: messageKey,
          entity_type: 'prevention_action',
          entity_id: actionId,
          entity_reference: action.reference_code,
          idempotency_key: idempotencyKey,
        },
        tx,
      );
    });

    const updated = await this.getPreventionActionById(userId, actionId);
    if (!updated) {
      throw new Error('updatePreventionActionStatus: updated action could not be read');
    }
    return updated;
  }

  /**
   * Retrieves the prevention action register with optional filters.
   *
   * STRICT BOUNDARY:
   * Accessible by quality_staff, admin_reviewer, and oh_professional.
   * Prohibited for exposed_professional and tech_admin.
   */
  async listPreventionActions(
    userId: number,
    filters?: PreventionActionFilters,
  ): Promise<PreventionAction[]> {
    const userResult = await this.db.query<DemoUser>(
      `SELECT * FROM demo_users WHERE id = ?`,
      [userId],
    );
    if (userResult.rows.length === 0) {
      throw new Error(`listPreventionActions: user ${userId} not found`);
    }
    const user = userResult.rows[0];
    if (
      user.role !== 'quality_staff' &&
      user.role !== 'admin_reviewer' &&
      user.role !== 'oh_professional'
    ) {
      throw new Error(
        `UnauthorizedError: role '${user.role}' is strictly prohibited from accessing the prevention action register.`,
      );
    }

    let sql = `SELECT * FROM prevention_actions WHERE 1=1`;
    const params: any[] = [];

    if (filters?.status) {
      sql += ` AND status = ?`;
      params.push(filters.status);
    }
    if (filters?.action_type) {
      sql += ` AND action_type = ?`;
      params.push(filters.action_type);
    }
    if (filters?.contributing_factor) {
      sql += ` AND contributing_factor = ?`;
      params.push(filters.contributing_factor);
    }

    sql += ` ORDER BY created_at DESC, id DESC`;

    const result = await this.db.query<PreventionAction>(sql, params);
    return result.rows.map(r => ({
      ...r,
      target_date: r.target_date ?? null,
      completed_at: r.completed_at ?? null,
      completion_notes: r.completion_notes ?? null,
      surveillance_reference: r.surveillance_reference ?? null,
    }));
  }

  /**
   * Retrieves a single prevention action with its audit history.
   *
   * STRICT BOUNDARY:
   * Accessible by quality_staff, admin_reviewer, and oh_professional.
   * Prohibited for exposed_professional and tech_admin.
   */
  async getPreventionActionById(
    userId: number,
    actionId: number,
  ): Promise<PreventionActionDetail | null> {
    const userResult = await this.db.query<DemoUser>(
      `SELECT * FROM demo_users WHERE id = ?`,
      [userId],
    );
    if (userResult.rows.length === 0) {
      throw new Error(`getPreventionActionById: user ${userId} not found`);
    }
    const user = userResult.rows[0];
    if (
      user.role !== 'quality_staff' &&
      user.role !== 'admin_reviewer' &&
      user.role !== 'oh_professional'
    ) {
      throw new Error(
        `UnauthorizedError: role '${user.role}' is strictly prohibited from accessing prevention action details.`,
      );
    }

    const actionResult = await this.db.query<PreventionAction>(
      `SELECT * FROM prevention_actions WHERE id = ?`,
      [actionId],
    );
    if (actionResult.rows.length === 0) {
      return null;
    }

    const auditResult = await this.db.query<AuditEvent>(
      `SELECT * FROM audit_events
       WHERE entity_type = 'prevention_action' AND entity_id = ?
       ORDER BY occurred_at ASC, id ASC`,
      [actionId],
    );

    const raw = actionResult.rows[0];
    return {
      ...raw,
      target_date: raw.target_date ?? null,
      completed_at: raw.completed_at ?? null,
      completion_notes: raw.completion_notes ?? null,
      surveillance_reference: raw.surveillance_reference ?? null,
      audit_history: auditResult.rows,
    };
  }

  /**
   * Computes aggregate counts for the prevention overview.
   *
   * STRICT BOUNDARY:
   * Accessible by quality_staff, admin_reviewer, and oh_professional.
   * Prohibited for exposed_professional and tech_admin.
   */
  async getPreventionOverview(userId: number): Promise<PreventionOverview> {
    const actions = await this.listPreventionActions(userId);

    let proposed = 0;
    let in_progress = 0;
    let completed = 0;
    let cancelled = 0;

    for (const a of actions) {
      if (a.status === 'proposed') proposed++;
      else if (a.status === 'in_progress') in_progress++;
      else if (a.status === 'completed') completed++;
      else if (a.status === 'cancelled') cancelled++;
    }

    return {
      total: actions.length,
      proposed,
      in_progress,
      completed,
      cancelled,
    };
  }

  // ────────────────────────────────────────────────────────────
  //  Phase 2D.2: In-App Notification System Repository Methods
  // ────────────────────────────────────────────────────────────

  /**
   * Helper to resolve the recipient user ID for a role dynamically from demo_users.
   * Uses deterministic selection rule: ORDER BY id ASC LIMIT 1.
   * Throws RecipientResolutionError if no active user with the role exists.
   * Prohibits tech_admin from receiving operational notifications.
   */
  async getRecipientUserIdByRole(
    role: AesGuardianRole,
    executor?: { query: <T = unknown>(sql: string, params?: unknown[]) => Promise<{ rows: T[] }> },
  ): Promise<number> {
    if (role === 'tech_admin') {
      throw new Error("Unauthorized: operational notifications cannot be addressed to 'tech_admin'.");
    }
    const exec = executor ?? this.db;

    const result = await exec.query<DemoUser>(
      `SELECT id, role FROM demo_users WHERE role = ? ORDER BY id ASC LIMIT 1`,
      [role],
    );
    if (result.rows.length === 0) {
      throw new Error(
        `RecipientResolutionError: No active user found with required role '${role}'. Cannot deliver workflow notification.`,
      );
    }
    return result.rows[0].id;
  }

  /**
   * Internal notification creation primitive used by workflow transactions and seeding.
   *
   * SAFE IDEMPOTENCY STRATEGY:
   * Uses `ON CONFLICT(idempotency_key) DO NOTHING` to gracefully handle duplicate events
   * without suppressing schema constraint violations (CHECK constraints, NOT NULL, FOREIGN KEY).
   *
   * STRICT BOUNDARY:
   * tech_admin is strictly prohibited from receiving operational notifications.
   */
  async insertNotification(
    input: CreateNotificationInput,
    executor?: {
      execute: (sql: string, params?: unknown[]) => Promise<MutationResult>;
      query?: <T = unknown>(sql: string, params?: unknown[]) => Promise<{ rows: T[] }>;
    },
  ): Promise<MutationResult> {
    let user: DemoUser | null = null;
    if (executor && typeof executor.query === 'function') {
      const res = await executor.query<DemoUser>(
        `SELECT id, role, display_name FROM demo_users WHERE id = ?`,
        [input.recipient_user_id],
      );
      user = res.rows[0] ?? null;
    } else {
      user = await this.getDemoUser(input.recipient_user_id);
    }
    if (!user) {
      throw new Error(`insertNotification: recipient user ${input.recipient_user_id} not found`);
    }
    if (user.role === 'tech_admin') {
      throw new Error('Unauthorized: operational notifications cannot be created for tech_admin');
    }
    if (!NOTIFICATION_EVENT_TYPES.includes(input.event_type)) {
      throw new Error(`insertNotification: invalid event_type '${input.event_type}'`);
    }
    if (!NOTIFICATION_ENTITY_TYPES.includes(input.entity_type)) {
      throw new Error(`insertNotification: invalid entity_type '${input.entity_type}'`);
    }
    const expectedRole = EVENT_RECIPIENT_ROLE[input.event_type];
    if (user.role !== expectedRole) {
      throw new Error(
        `insertNotification: recipient user ${input.recipient_user_id} has role '${user.role}', but event '${input.event_type}' requires role '${expectedRole}'.`,
      );
    }

    const exec = executor ?? this.db;
    return exec.execute(
      `INSERT INTO in_app_notifications (
         recipient_user_id, event_type, title_key, message_key,
         entity_type, entity_id, entity_reference, idempotency_key
       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(idempotency_key) DO NOTHING;`,
      [
        input.recipient_user_id,
        input.event_type,
        input.title_key,
        input.message_key,
        input.entity_type,
        input.entity_id,
        input.entity_reference ?? null,
        input.idempotency_key ?? null,
      ],
    );
  }

  /**
   * Internal database insertion primitive for notifications.
   */
  async createNotification(
    input: CreateNotificationInput,
    executor?: { execute: (sql: string, params?: unknown[]) => Promise<MutationResult> },
  ): Promise<MutationResult> {
    return this.insertNotification(input, executor);
  }

  /**
   * Retrieves notifications for a specific synthetic user, ordered newest first.
   *
   * STRICT BOUNDARY:
   * tech_admin receives an empty array.
   */
  async getNotifications(
    userId: number,
    filters?: NotificationFilters,
  ): Promise<InAppNotification[]> {
    const user = await this.getDemoUser(userId);
    if (!user || user.role === 'tech_admin') {
      return [];
    }

    let sql = `SELECT * FROM in_app_notifications WHERE recipient_user_id = ?`;
    const params: unknown[] = [userId];

    if (filters?.is_read !== undefined) {
      sql += ` AND is_read = ?`;
      params.push(typeof filters.is_read === 'boolean' ? (filters.is_read ? 1 : 0) : filters.is_read);
    }

    sql += ` ORDER BY created_at DESC`;

    if (filters?.limit !== undefined) {
      sql += ` LIMIT ?`;
      params.push(filters.limit);
    }

    const result = await this.db.query<InAppNotification>(sql, params);
    return result.rows;
  }

  /**
   * Retrieves a single in-app notification by ID, strictly scoped to the requesting user.
   *
   * RECIPIENT DOUBLE-GUARD:
   * Enforces WHERE id = ? AND recipient_user_id = ?.
   * If the notification does not exist or belongs to another user, returns null.
   *
   * STRICT BOUNDARY:
   * tech_admin returns null.
   */
  async getNotificationById(
    notificationId: number,
    userId: number,
  ): Promise<InAppNotification | null> {
    const user = await this.getDemoUser(userId);
    if (!user || user.role === 'tech_admin') {
      return null;
    }

    const result = await this.db.query<InAppNotification>(
      `SELECT * FROM in_app_notifications WHERE id = ? AND recipient_user_id = ? LIMIT 1`,
      [notificationId, userId],
    );
    return result.rows[0] ?? null;
  }

  /**
   * Retrieves the unread notification count for a specific synthetic user.
   *
   * Uses an indexed COUNT query: WHERE recipient_user_id = ? AND is_read = 0.
   * STRICT BOUNDARY: tech_admin returns 0.
   */
  async getUnreadNotificationCount(userId: number): Promise<number> {
    const user = await this.getDemoUser(userId);
    if (!user || user.role === 'tech_admin') {
      return 0;
    }

    const result = await this.db.query<{ count: number }>(
      `SELECT COUNT(*) AS count FROM in_app_notifications WHERE recipient_user_id = ? AND is_read = 0`,
      [userId],
    );
    return result.rows[0]?.count ?? 0;
  }

  /**
   * Marks a single notification as read.
   *
   * RECIPIENT DOUBLE-GUARD:
   * Enforces WHERE id = ? AND recipient_user_id = ? AND is_read = 0.
   * Cross-user mutation is completely prevented.
   * STRICT BOUNDARY: tech_admin cannot mark notifications read.
   */
  async markNotificationRead(
    notificationId: number,
    userId: number,
  ): Promise<MutationResult> {
    const user = await this.getDemoUser(userId);
    if (!user || user.role === 'tech_admin') {
      return { rowsAffected: 0 };
    }

    const now = new Date().toISOString();
    return this.db.execute(
      `UPDATE in_app_notifications
       SET is_read = 1, read_at = ?
       WHERE id = ? AND recipient_user_id = ? AND is_read = 0`,
      [now, notificationId, userId],
    );
  }

  /**
   * Marks all unread notifications for a specific user as read.
   *
   * STRICT BOUNDARY: tech_admin receives rowsAffected: 0.
   */
  async markAllNotificationsRead(userId: number): Promise<MutationResult> {
    const user = await this.getDemoUser(userId);
    if (!user || user.role === 'tech_admin') {
      return { rowsAffected: 0 };
    }

    const now = new Date().toISOString();
    return this.db.execute(
      `UPDATE in_app_notifications
       SET is_read = 1, read_at = ?
       WHERE recipient_user_id = ? AND is_read = 0`,
      [now, userId],
    );
  }

  // ────────────────────────────────────────────────────────────
  //  Phase 2D.2F — Navigation resolution helpers
  // ────────────────────────────────────────────────────────────

  /**
   * Retrieves a single administrative review by its primary key.
   *
   * AUTHORIZATION:
   * - tech_admin: throws Unauthorized
   * - quality_staff: throws Unauthorized
   * - oh_professional: throws Unauthorized
   * - exposed_professional: allowed only if the review's declaration belongs to them
   * - admin_reviewer: unrestricted (all reviews within system)
   *
   * Returns null if the record does not exist (or the exposed_professional does
   * not own the declaration).
   */
  async getAdministrativeReviewById(
    reviewId: number,
    requestingUserId: number,
  ): Promise<AdministrativeReview | null> {
    const user = await this.getDemoUser(requestingUserId);
    if (!user) {
      throw new Error(
        `getAdministrativeReviewById: requesting user ${requestingUserId} not found`,
      );
    }
    if (
      user.role === 'tech_admin' ||
      user.role === 'quality_staff' ||
      user.role === 'oh_professional'
    ) {
      throw new Error(
        `Unauthorized: ${user.role} user ${requestingUserId} is prohibited from accessing administrative review records directly.`,
      );
    }

    const reviewResult = await this.db.query<AdministrativeReview>(
      `SELECT * FROM administrative_reviews WHERE id = ?`,
      [reviewId],
    );
    const review = reviewResult.rows[0] ?? null;
    if (!review) return null;

    if (user.role === 'exposed_professional') {
      const decl = await this.getDeclarationByIdInternal(review.declaration_id);
      if (!decl || decl.declared_by_user_id !== requestingUserId) {
        return null;
      }
    }

    // Attach correction response if applicable
    review.response = null;
    if (review.outcome === 'correction_requested') {
      const respResult = await this.db.query<CorrectionResponse>(
        `SELECT * FROM correction_responses WHERE review_id = ? LIMIT 1`,
        [reviewId],
      );
      review.response = respResult.rows[0] ?? null;
    }

    return review;
  }

  /**
   * Retrieves a single correction response by its primary key.
   *
   * AUTHORIZATION:
   * - tech_admin: throws Unauthorized
   * - quality_staff: throws Unauthorized
   * - oh_professional: throws Unauthorized
   * - exposed_professional: allowed only if the response's declaration belongs to them
   * - admin_reviewer: unrestricted (all correction responses within system)
   *
   * Returns null if the record does not exist or access is denied.
   */
  async getCorrectionResponseById(
    responseId: number,
    requestingUserId: number,
  ): Promise<CorrectionResponse | null> {
    const user = await this.getDemoUser(requestingUserId);
    if (!user) {
      throw new Error(
        `getCorrectionResponseById: requesting user ${requestingUserId} not found`,
      );
    }
    if (
      user.role === 'tech_admin' ||
      user.role === 'quality_staff' ||
      user.role === 'oh_professional'
    ) {
      throw new Error(
        `Unauthorized: ${user.role} user ${requestingUserId} is prohibited from accessing correction response records directly.`,
      );
    }

    const responseResult = await this.db.query<CorrectionResponse>(
      `SELECT * FROM correction_responses WHERE id = ?`,
      [responseId],
    );
    const response = responseResult.rows[0] ?? null;
    if (!response) return null;

    if (user.role === 'exposed_professional') {
      const decl = await this.getDeclarationByIdInternal(response.declaration_id);
      if (!decl || decl.declared_by_user_id !== requestingUserId) {
        return null;
      }
    }

    return response;
  }

  /**
   * Retrieves a single OH follow-up event by its primary key, enriched with
   * coordination_id and declaration_id for navigation resolution.
   *
   * AUTHORIZATION:
   * - tech_admin: throws Unauthorized
   * - quality_staff: throws Unauthorized
   * - admin_reviewer: throws Unauthorized
   * - oh_professional: full event details (coordination_id + declaration_id)
   * - exposed_professional: minimal navigation envelope only if the
   *   coordination's declaration belongs to them
   *
   * Returns null if the record does not exist or access is denied.
   */
  async getOhFollowUpEventById(
    eventId: number,
    requestingUserId: number,
  ): Promise<
    | (OhFollowUpEvent & { declaration_id: number })
    | null
  > {
    const user = await this.getDemoUser(requestingUserId);
    if (!user) {
      throw new Error(
        `getOhFollowUpEventById: requesting user ${requestingUserId} not found`,
      );
    }
    if (
      user.role === 'tech_admin' ||
      user.role === 'quality_staff' ||
      user.role === 'admin_reviewer'
    ) {
      throw new Error(
        `Unauthorized: ${user.role} user ${requestingUserId} is prohibited from accessing OH follow-up event records directly.`,
      );
    }

    // Join to oh_coordinations to retrieve declaration_id
    const eventResult = await this.db.query<
      OhFollowUpEvent & { declaration_id: number }
    >(
      `SELECT e.*, c.declaration_id
       FROM oh_follow_up_events e
       JOIN oh_coordinations c ON c.id = e.coordination_id
       WHERE e.id = ?`,
      [eventId],
    );
    const event = eventResult.rows[0] ?? null;
    if (!event) return null;

    if (user.role === 'exposed_professional') {
      const decl = await this.getDeclarationByIdInternal(event.declaration_id);
      if (!decl || decl.declared_by_user_id !== requestingUserId) {
        return null;
      }
    }

    return event;
  }

  /**
   * Resets the synthetic demonstration dataset back to baseline.
   *
   * AUTHORIZATION:
   * Only synthetic tech_admin (userId with role === 'tech_admin') is authorized.
   * Prohibited for exposed_professional, admin_reviewer, oh_professional, quality_staff.
   *
   * ATOMICITY & FOREIGN KEY GUARANTEES:
   * Runs in an atomic SQLite transaction. PRAGMA foreign_keys remains strictly ON.
   * Deletes dependent records in topological order:
   * 1. in_app_notifications (FK -> demo_users)
   * 2. oh_follow_up_events (FK -> oh_coordinations)
   * 3. oh_coordinations (FK -> aes_declarations)
   * 4. correction_responses (FK -> administrative_reviews, aes_declarations)
   * 5. administrative_reviews (FK -> aes_declarations)
   * 6. aes_declarations (referenced by above)
   * 7. prevention_actions (FK -> demo_users)
   * 8. audit_events (operational events)
   * 9. Reseeds standard baseline scenario within the same transaction.
   * 10. Records DEMO_DATA_RESET audit event within the same transaction.
   *
   * If any step fails, the entire transaction rolls back cleanly, leaving
   * existing records untouched.
   */
  /**
   * Resolves the primary recipient user ID for a required operational role from demo_users.
   * Internal helper for demonstration scenario seeding.
   */
  private async resolveRecipientId(executor: SqlQueryExecutor, role: string): Promise<number> {
    if (role === 'tech_admin') {
      throw new Error(
        `Unauthorized: operational notifications cannot be addressed to 'tech_admin'.`,
      );
    }

    const result = await executor.query<{ id: number; role: string }>(
      `SELECT id, role FROM demo_users WHERE role = ? ORDER BY id ASC LIMIT 1`,
      [role],
    );
    if (!result.rows || result.rows.length === 0) {
      throw new Error(
        `RecipientResolutionError: No active user found with required role '${role}'. Cannot seed baseline notifications.`,
      );
    }
    return result.rows[0].id;
  }

  /**
   * Internal scenario seeding routine.
   * Encapsulated strictly as a private method — cannot be called or bypassed by external modules.
   */
  private async seedStandardScenarioInternal(executor: TransactionExecutor): Promise<SeedResult> {
    if (typeof executor.isCompleted === 'function' && executor.isCompleted()) {
      throw new Error(
        'TransactionContextError: Cannot seed scenario using a completed or rolled back transaction context.',
      );
    }

    // Resolve required operational actors dynamically by role from demo_users.
    // Fails closed if any required operational role is missing.
    const exposedUserId = await this.resolveRecipientId(executor, 'exposed_professional');
    const adminUserId = await this.resolveRecipientId(executor, 'admin_reviewer');
    const ohUserId = await this.resolveRecipientId(executor, 'oh_professional');
    const qualityUserId = await this.resolveRecipientId(executor, 'quality_staff');

    // Check if demonstration scenario declarations already exist
    const existingDecl = await executor.query<{ count: number }>(
      `SELECT COUNT(*) as count FROM aes_declarations WHERE reference_number LIKE 'AES-2026-DEMO-%'`,
    );

    const declCount = existingDecl.rows[0]?.count ?? 0;

    if (declCount < 4) {
      // ────────────────────────────────────────────────────────────────────────
      // 1. Declaration 1: Newly submitted percutaneous incident
      // ────────────────────────────────────────────────────────────────────────
      const res1 = await executor.execute(
        `INSERT OR IGNORE INTO aes_declarations (
           reference_number, declared_by_user_id, incident_date, incident_type,
           circumstances, exposure_description, protective_measures_taken,
           department_code, notes, status, submitted_at, created_at, updated_at
         ) VALUES (
           'AES-2026-DEMO-01', ?, '2026-11-10', 'percutaneous_exposure',
           'Piqûre accidentelle lors du recapuchonnage d''une aiguille usagée après prélèvement veineux.',
           'Aiguille creuse de calibre 21G souillée de sang veineux. Perforation du gant en latex.',
           'Gants simples en latex portés. Collecteur pour objets piquants/tranchants situé à distance.',
           'MED-INT', 'Déclaration immédiate transmise pour examen administratif.',
           'submitted', '2026-11-10T09:15:00Z', '2026-11-10T09:10:00Z', '2026-11-10T09:15:00Z'
         )`,
        [exposedUserId],
      );

      const decl1Id = res1.insertId ?? (await executor.query<{ id: number }>(
        `SELECT id FROM aes_declarations WHERE reference_number = 'AES-2026-DEMO-01'`,
      )).rows[0]?.id;

      if (decl1Id) {
        await executor.execute(
          `INSERT OR IGNORE INTO audit_events (event_type, user_id, entity_type, entity_id, description, occurred_at)
           VALUES ('declaration_submitted', ?, 'aes_declaration', ?, 'Déclaration AES-2026-DEMO-01 soumise par le professionnel', '2026-11-10T09:15:00Z')`,
          [exposedUserId, decl1Id],
        );
      }

      // ────────────────────────────────────────────────────────────────────────
      // 2. Declaration 2: Splash exposure with correction requested
      // ────────────────────────────────────────────────────────────────────────
      const res2 = await executor.execute(
        `INSERT OR IGNORE INTO aes_declarations (
           reference_number, declared_by_user_id, incident_date, incident_type,
           circumstances, exposure_description, protective_measures_taken,
           department_code, notes, status, submitted_at, created_at, updated_at
         ) VALUES (
           'AES-2026-DEMO-02', ?, '2026-11-11', 'mucocutaneous_exposure',
           'Projection oculaire de liquide biologique lors d''une aspiration chez un patient agité en réanimation.',
           'Projection au niveau de l''œil droit sans barrière de protection faciale.',
           'Masque chirurgical et gants portés. Absence de lunettes de protection.',
           'REA-01', 'Attente de précisions suite à revue administrative.',
           'correction_requested', '2026-11-11T14:30:00Z', '2026-11-11T14:20:00Z', '2026-11-11T16:00:00Z'
         )`,
        [exposedUserId],
      );

      const decl2Id = res2.insertId ?? (await executor.query<{ id: number }>(
        `SELECT id FROM aes_declarations WHERE reference_number = 'AES-2026-DEMO-02'`,
      )).rows[0]?.id;

      if (decl2Id) {
        await executor.execute(
          `INSERT OR IGNORE INTO administrative_reviews (
              declaration_id, reviewer_user_id, outcome, comments, correction_reason, reviewed_at, created_at
            ) VALUES (
              ?, ?, 'correction_requested',
              'Examen administratif initial : rinçage non précisé.',
              'Veuillez préciser le délai effectif du rinçage oculaire immédiat au sérum physiologique et les mesures prises sur place.',
              '2026-11-11T16:00:00Z', '2026-11-11T16:00:00Z'
            )`,
          [decl2Id, adminUserId],
        );

        await executor.execute(
          `INSERT OR IGNORE INTO audit_events (event_type, user_id, entity_type, entity_id, description, occurred_at)
           VALUES ('review_recorded', ?, 'aes_declaration', ?, 'Revue administrative enregistrée: correction demandée', '2026-11-11T16:00:00Z')`,
          [adminUserId, decl2Id],
        );
      }

      // ────────────────────────────────────────────────────────────────────────
      // 3. Declaration 3: Incident under review + Active SST Coordination
      // ────────────────────────────────────────────────────────────────────────
      const res3 = await executor.execute(
        `INSERT OR IGNORE INTO aes_declarations (
           reference_number, declared_by_user_id, incident_date, incident_type,
           circumstances, exposure_description, protective_measures_taken,
           department_code, notes, status, submitted_at, created_at, updated_at
         ) VALUES (
           'AES-2026-DEMO-03', ?, '2026-11-05', 'percutaneous_exposure',
           'Blessure avec trocart de perfusion lors d''une pose de voie veineuse périphérique en urgence.',
           'Perforation face palmaire de l''index gauche avec trocart souillé.',
           'Gants en latex.',
           'URG-02', 'Dossier transmis au service de Santé au Travail pour prise en charge.',
           'under_review', '2026-11-05T08:45:00Z', '2026-11-05T08:30:00Z', '2026-11-05T10:30:00Z'
         )`,
        [exposedUserId],
      );

      const decl3Id = res3.insertId ?? (await executor.query<{ id: number }>(
        `SELECT id FROM aes_declarations WHERE reference_number = 'AES-2026-DEMO-03'`,
      )).rows[0]?.id;

      if (decl3Id) {
        await executor.execute(
          `INSERT OR IGNORE INTO administrative_reviews (
              declaration_id, reviewer_user_id, outcome, comments, reviewed_at, created_at
            ) VALUES (
              ?, ?, 'acknowledged',
              'Déclaration administrativement recevable. Transmission SST initiée.',
              '2026-11-05T09:30:00Z', '2026-11-05T09:30:00Z'
            )`,
          [decl3Id, adminUserId],
        );

        const coordRes = await executor.execute(
          `INSERT OR IGNORE INTO oh_coordinations (
              declaration_id, created_by_user_id, coordination_reason, status,
              acknowledged_by_user_id, acknowledged_at, created_at, updated_at
            ) VALUES (
              ?, ?, 'specialized_evaluation', 'acknowledged',
              ?, '2026-11-05T10:30:00Z', '2026-11-05T09:35:00Z', '2026-11-05T10:30:00Z'
            )`,
          [decl3Id, adminUserId, ohUserId],
        );

        const coordId = coordRes.insertId ?? (await executor.query<{ id: number }>(
          `SELECT id FROM oh_coordinations WHERE declaration_id = ?`,
          [decl3Id],
        )).rows[0]?.id;

        if (coordId) {
          await executor.execute(
            `INSERT OR IGNORE INTO oh_follow_up_events (
                coordination_id, recorded_by_user_id, event_category, event_date, administrative_note, created_at
              ) VALUES
              (?, ?, 'appointment_coordinated', '2026-11-05T11:00:00Z', 'Bilan sérologique initial réalisé à H+2 (VIH, VHB, VHC). Conforme au protocole.', '2026-11-05T11:00:00Z'),
              (?, ?, 'consultation_recorded', '2026-11-05T11:30:00Z', 'Consultation médicale spécialisée en Santé au Travail. Statut vaccinal vérifié.', '2026-11-05T11:30:00Z')`,
            [coordId, ohUserId, coordId, ohUserId],
          );

          await executor.execute(
            `INSERT OR IGNORE INTO audit_events (event_type, user_id, entity_type, entity_id, description, occurred_at)
              VALUES ('coordination_acknowledged', ?, 'oh_coordination', ?, 'Coordination SST prise en charge par le médecin du travail', '2026-11-05T10:30:00Z')`,
            [ohUserId, coordId],
          );
        }
      }

      // ────────────────────────────────────────────────────────────────────────
      // 4. Declaration 4: Cut exposure closed with completed SST follow-up
      // ────────────────────────────────────────────────────────────────────────
      const res4 = await executor.execute(
        `INSERT OR IGNORE INTO aes_declarations (
           reference_number, declared_by_user_id, incident_date, incident_type,
           circumstances, exposure_description, protective_measures_taken,
           department_code, notes, status, submitted_at, created_at, updated_at
         ) VALUES (
           'AES-2026-DEMO-04', ?, '2026-10-15', 'percutaneous_exposure',
           'Coupure superficielle avec une lame de bistouri lors du déballage d''un plateau d''instruments.',
           'Plaie superficielle éminence thénar main droite.',
           'Double paire de gants chirurgicaux.',
           'BLOC-CENTRAL', 'Dossier clos après suivi sérologique complet.',
           'closed', '2026-10-15T11:00:00Z', '2026-10-15T10:45:00Z', '2026-11-01T15:00:00Z'
         )`,
        [exposedUserId],
      );

      const decl4Id = res4.insertId ?? (await executor.query<{ id: number }>(
        `SELECT id FROM aes_declarations WHERE reference_number = 'AES-2026-DEMO-04'`,
      )).rows[0]?.id;

      if (decl4Id) {
        await executor.execute(
          `INSERT OR IGNORE INTO administrative_reviews (
              declaration_id, reviewer_user_id, outcome, comments, reviewed_at, created_at
            ) VALUES (
              ?, ?, 'acknowledged', 'Déclaration conforme. Prise en charge chirurgicale immédiate et SST.', '2026-10-15T11:30:00Z', '2026-10-15T11:30:00Z'
            )`,
          [decl4Id, adminUserId],
        );

        const coordRes4 = await executor.execute(
          `INSERT OR IGNORE INTO oh_coordinations (
              declaration_id, created_by_user_id, coordination_reason, status,
              acknowledged_by_user_id, acknowledged_at, completed_by_user_id, completed_at,
              created_at, updated_at
            ) VALUES (
              ?, ?, 'serology_monitoring', 'completed',
              ?, '2026-10-15T12:00:00Z', ?, '2026-11-01T15:00:00Z',
              '2026-10-15T11:35:00Z', '2026-11-01T15:00:00Z'
            )`,
          [decl4Id, adminUserId, ohUserId, ohUserId],
        );

        const coordId4 = coordRes4.insertId ?? (await executor.query<{ id: number }>(
          `SELECT id FROM oh_coordinations WHERE declaration_id = ?`,
          [decl4Id],
        )).rows[0]?.id;

        if (coordId4) {
          await executor.execute(
            `INSERT OR IGNORE INTO oh_follow_up_events (
                coordination_id, recorded_by_user_id, event_category, event_date, administrative_note, created_at
              ) VALUES
              (?, ?, 'appointment_coordinated', '2026-10-15T12:30:00Z', 'Prélèvement sérologique initial réalisé.', '2026-10-15T12:30:00Z'),
              (?, ?, 'consultation_recorded', '2026-11-01T14:00:00Z', 'Contrôle sérologique complet négatif.', '2026-11-01T14:00:00Z'),
              (?, ?, 'follow_up_completed', '2026-11-01T15:00:00Z', 'Clôture clinique du dossier SST.', '2026-11-01T15:00:00Z')`,
            [coordId4, ohUserId, coordId4, ohUserId, coordId4, ohUserId],
          );
        }
      }
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 5. Ensure baseline Prevention & Corrective Actions (CAPA) exist
    // ──────────────────────────────────────────────────────────────────────────
    const existingCapa = await executor.query<{ count: number }>(
      `SELECT COUNT(*) as count FROM prevention_actions`,
    );

    const capaCount = existingCapa.rows[0]?.count ?? 0;

    if (capaCount < 5) {
      await executor.execute(
        `INSERT OR IGNORE INTO prevention_actions (
           id, reference_code, title, description, action_type,
           contributing_factor, rationale, status, created_by_user_id,
           surveillance_reference, created_at, updated_at
         ) VALUES
         (1, 'CAPA-2026-00001', 'Dotation en collecteurs de sécurité',
          'Installation de collecteurs d''aiguilles sécurisés à hauteur des yeux dans chaque box de soins.',
          'preventive', 'waste_disposal_container',
          'Observation récurrente d''accidents lors de l''élimination immédiate des aiguilles en médecine.',
          'in_progress', ?, 'SURV-2026-Q1-SHARPS', '2026-11-12T19:17:00Z', '2026-11-12T19:17:00Z'),

         (2, 'CAPA-2026-00002', 'Protocole port double paire de gants au bloc',
          'Diffusion du protocole standardisé de double gantage pour les interventions à haut risque d''exposition.',
          'corrective', 'procedure_compliance',
          'Incidence de coupures per-opératoires constatée au bloc central.',
          'in_progress', ?, 'SURV-2026-Q1-CUTS', '2026-11-12T19:17:00Z', '2026-11-12T19:17:00Z'),

         (3, 'CAPA-2026-00003', 'Mise à niveau procédure élimination seringues',
          'Rappel des bonnes pratiques d''élimination sans recapuchonnage auprès des équipes soignantes.',
          'corrective', 'training_supervision',
          'Deux piqûres évitables rapportées suite à un recapuchonnage d''aiguille.',
          'completed', ?, 'SURV-2026-Q1-SHARPS', '2026-11-12T19:17:00Z', '2026-11-12T20:00:00Z'),

         (4, 'CAPA-2026-00004', 'Installation de conteneurs sécurisés d''urgence',
          'Dotation des chariots d''urgence en boîtes rigides anti-perforation.',
          'preventive', 'waste_disposal_container',
          'Amélioration de l''accessibilité immédiate du matériel d''élimination en réanimation.',
          'completed', ?, 'SURV-2026-Q1-ERGONOMICS', '2026-11-12T20:19:47Z', '2026-11-12T20:19:47Z'),

         (5, 'CAPA-2026-00005', 'Sensibilisation au port de surblouses',
          'Session de formation sur les équipements de protection individuelle lors des gestes à risque.',
          'preventive', 'protective_equipment',
          'Prévention des projections muqueuses et cutanées.',
          'cancelled', ?, 'SURV-2026-Q1-SPLASH', '2026-11-12T20:19:47Z', '2026-11-12T20:19:47Z')`,
        [qualityUserId, qualityUserId, qualityUserId, qualityUserId, qualityUserId],
      );

      // Update completed_at and notes for completed/cancelled
      await executor.execute(
        `UPDATE prevention_actions
         SET completed_at = '2026-11-10T14:30:00Z', completion_notes = 'Formation réalisée pour 45 soignants. Procédure validée.'
         WHERE id = 3`,
      );
      await executor.execute(
        `UPDATE prevention_actions
         SET completed_at = '2026-11-12T20:19:47Z', completion_notes = 'Installation terminée et vérifiée dans les 12 services prioritaires.'
         WHERE id = 4`,
      );
      await executor.execute(
        `UPDATE prevention_actions
         SET completion_notes = 'Annulation suite à révision du protocole de service.'
         WHERE id = 5`,
      );
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 6. Seed exactly 4 baseline demonstration notifications
    // ──────────────────────────────────────────────────────────────────────────
    const existingNotif = await executor.query<{ count: number }>(
      `SELECT COUNT(*) as count FROM in_app_notifications`,
    );
    const notifCount = existingNotif.rows[0]?.count ?? 0;

    if (notifCount < 4) {
      const decl1Row = await executor.query<{ id: number }>(
        `SELECT id FROM aes_declarations WHERE reference_number = 'AES-2026-DEMO-01'`,
      );
      const decl1Id = decl1Row.rows[0]?.id;
      if (!decl1Id) {
        throw new Error('EntityResolutionError: AES-2026-DEMO-01 not found for declaration_submitted notification.');
      }

      const decl2Row = await executor.query<{ id: number }>(
        `SELECT id FROM aes_declarations WHERE reference_number = 'AES-2026-DEMO-02'`,
      );
      const decl2Id = decl2Row.rows[0]?.id;
      if (!decl2Id) {
        throw new Error('EntityResolutionError: AES-2026-DEMO-02 not found for correction_requested notification.');
      }

      const rev2Row = await executor.query<{ id: number }>(
        `SELECT id FROM administrative_reviews WHERE declaration_id = ? AND outcome = 'correction_requested' ORDER BY id DESC LIMIT 1`,
        [decl2Id],
      );
      const review2Id = rev2Row.rows[0]?.id;
      if (!review2Id) {
        throw new Error('EntityResolutionError: Correction-requested review for AES-2026-DEMO-02 not found.');
      }

      const decl3Row = await executor.query<{ id: number }>(
        `SELECT id FROM aes_declarations WHERE reference_number = 'AES-2026-DEMO-03'`,
      );
      const decl3Id = decl3Row.rows[0]?.id;
      if (!decl3Id) {
        throw new Error('EntityResolutionError: AES-2026-DEMO-03 not found for oh_coordination_created notification.');
      }

      const c3Row = await executor.query<{ id: number }>(
        `SELECT id FROM oh_coordinations WHERE declaration_id = ? ORDER BY id DESC LIMIT 1`,
        [decl3Id],
      );
      const coord3Id = c3Row.rows[0]?.id;
      if (!coord3Id) {
        throw new Error('EntityResolutionError: OH coordination for AES-2026-DEMO-03 not found.');
      }

      const capa1Row = await executor.query<{ id: number }>(
        `SELECT id FROM prevention_actions WHERE reference_code = 'CAPA-2026-00001'`,
      );
      const capa1Id = capa1Row.rows[0]?.id;
      if (!capa1Id) {
        throw new Error('EntityResolutionError: CAPA-2026-00001 not found for capa_created notification.');
      }

      // ── Notification 1: declaration_submitted → admin_reviewer (unread) ──
      const key1 = `notif:declaration_submitted:aes_declaration:${decl1Id}:${adminUserId}`;
      await executor.execute(
        `INSERT INTO in_app_notifications (
           recipient_user_id, event_type, title_key, message_key,
           entity_type, entity_id, entity_reference,
           is_read, created_at, read_at, idempotency_key
         ) VALUES (?, 'declaration_submitted', 'notification.declarationSubmitted.title', 'notification.declarationSubmitted.message',
                   'aes_declaration', ?, 'AES-2026-DEMO-01',
                   0, '2026-11-10T09:15:00Z', NULL, ?)
         ON CONFLICT(idempotency_key) DO NOTHING`,
        [adminUserId, decl1Id, key1],
      );

      // ── Notification 2: correction_requested → exposed_professional (unread) ──
      const key2 = `notif:correction_requested:administrative_review:${review2Id}:${exposedUserId}`;
      await executor.execute(
        `INSERT INTO in_app_notifications (
           recipient_user_id, event_type, title_key, message_key,
           entity_type, entity_id, entity_reference,
           is_read, created_at, read_at, idempotency_key
         ) VALUES (?, 'correction_requested', 'notification.correctionRequested.title', 'notification.correctionRequested.message',
                   'administrative_review', ?, 'AES-2026-DEMO-02',
                   0, '2026-11-11T16:00:00Z', NULL, ?)
         ON CONFLICT(idempotency_key) DO NOTHING`,
        [exposedUserId, review2Id, key2],
      );

      // ── Notification 3: oh_coordination_created → oh_professional (read) ──
      const key3 = `notif:oh_coordination_created:oh_coordination:${coord3Id}:${ohUserId}`;
      await executor.execute(
        `INSERT INTO in_app_notifications (
           recipient_user_id, event_type, title_key, message_key,
           entity_type, entity_id, entity_reference,
           is_read, created_at, read_at, idempotency_key
         ) VALUES (?, 'oh_coordination_created', 'notification.ohCoordinationCreated.title', 'notification.ohCoordinationCreated.message',
                   'oh_coordination', ?, 'AES-2026-DEMO-03',
                   1, '2026-11-05T09:35:00Z', '2026-11-05T10:30:00Z', ?)
         ON CONFLICT(idempotency_key) DO NOTHING`,
        [ohUserId, coord3Id, key3],
      );

      // ── Notification 4: capa_created → quality_staff (read) ──
      const key4 = `notif:capa_created:prevention_action:${capa1Id}:${qualityUserId}`;
      await executor.execute(
        `INSERT INTO in_app_notifications (
           recipient_user_id, event_type, title_key, message_key,
           entity_type, entity_id, entity_reference,
           is_read, created_at, read_at, idempotency_key
         ) VALUES (?, 'capa_created', 'notification.capaCreated.title', 'notification.capaCreated.message',
                   'prevention_action', ?, 'CAPA-2026-00001',
                   1, '2026-11-12T19:17:00Z', '2026-11-12T20:00:00Z', ?)
         ON CONFLICT(idempotency_key) DO NOTHING`,
        [qualityUserId, capa1Id, key4],
      );
    }

    const demoIncident = await executor.query<{ id: number }>(
      `SELECT id FROM nurse_incidents
       WHERE owner_user_id = ? AND idempotency_key = 'demo:phase3:synthetic-care'`,
      [exposedUserId],
    );
    if (!demoIncident.rows[0]) {
      const incidentResult = await executor.execute(
        `INSERT INTO nurse_incidents (
          owner_user_id, idempotency_key, incident_date, incident_time,
          incident_date_precision, incident_date_start, incident_date_end,
          incident_time_precision, incident_time_start, incident_time_end,
          circumstances_certainty,
          timezone_id, timezone_offset_minutes, exposure_type, anatomical_location,
          device_or_mechanism, nursing_activity, circumstances, source_context_status,
          source_context_ref, first_aid_steps_json, status, created_at, updated_at, is_synthetic
        ) VALUES (?, 'demo:phase3:synthetic-care', '2026-11-15', '08:30',
          'exact', NULL, NULL, 'exact', NULL, NULL, 'known',
          'Africa/Tunis', 60, 'percutaneous_exposure', 'finger', 'hollow_bore_needle',
          'patient_care', 'Synthetic demonstration record; no real person or source details.',
          'not_recorded', NULL, '[]', 'recorded',
          '2026-11-15T08:30:00.000Z', '2026-11-15T08:30:00.000Z', 1)`,
        [exposedUserId],
      );
      const incidentId = incidentResult.insertId ?? (
        await executor.query<{ id: number }>(
          `SELECT id FROM nurse_incidents
           WHERE owner_user_id = ? AND idempotency_key = 'demo:phase3:synthetic-care'`,
          [exposedUserId],
        )
      ).rows[0]?.id;
    }

    const finalDecl = await executor.query<{ count: number }>(
      `SELECT COUNT(*) as count FROM aes_declarations`,
    );
    const finalCapa = await executor.query<{ count: number }>(
      `SELECT COUNT(*) as count FROM prevention_actions`,
    );

    return {
      seeded: declCount < 4 || capaCount < 5 || !demoIncident.rows[0],
      declarationsCount: finalDecl.rows[0]?.count ?? 0,
      preventionActionsCount: finalCapa.rows[0]?.count ?? 0,
    };
  }

  /**
   * Public standalone scenario seeding method on the database instance.
   * Opens exactly one transaction and executes the baseline demonstration scenario.
   */
  async seedStandardScenario(): Promise<SeedResult> {
    return this.db.transaction(async (tx) => {
      return this.seedStandardScenarioInternal(tx);
    });
  }

  async resetDemoScenario(userId: number): Promise<ResetDemoScenarioResult> {
    const user = await this.getDemoUser(userId);
    if (!user || user.role !== 'tech_admin') {
      throw new Error(
        `Unauthorized: only tech_admin can reset demonstration scenario. User ${userId} has role ${user?.role ?? 'unknown'}.`,
      );
    }

    const resetTimestamp = new Date().toISOString();

    await this.db.transaction(async (tx) => {
      // 1. Delete in-app notifications
      await tx.execute(`DELETE FROM in_app_notifications;`);
      // 1a. Delete synthetic care reminder, milestone, and care-plan records first.
      await tx.execute(`DELETE FROM care_follow_up_reminders;`);
      await tx.execute(`DELETE FROM follow_up_milestones;`);
      await tx.execute(`DELETE FROM care_plans;`);
      await tx.execute(`DELETE FROM nurse_incidents;`);
      // 2. Delete dependent follow-up events
      await tx.execute(`DELETE FROM oh_follow_up_events;`);
      // 3. Delete coordinations
      await tx.execute(`DELETE FROM oh_coordinations;`);
      // 4. Delete correction responses
      await tx.execute(`DELETE FROM correction_responses;`);
      // 5. Delete administrative reviews
      await tx.execute(`DELETE FROM administrative_reviews;`);
      // 6. Delete declarations
      await tx.execute(`DELETE FROM aes_declarations;`);
      // 7. Delete durable CAPA operation links before their actions
      await tx.execute(`DELETE FROM capa_creation_operations;`);
      // 8. Delete prevention actions
      await tx.execute(`DELETE FROM prevention_actions;`);
      // 9. Delete audit events
      await tx.execute(`DELETE FROM audit_events;`);

      // 10. Reseed standard demonstration dataset within this transaction
      await this.seedStandardScenarioInternal(tx);

      // 11. Record the demonstration reset audit event
      await tx.execute(
        `INSERT INTO audit_events (event_type, user_id, entity_type, entity_id, description, occurred_at)
         VALUES ('DEMO_DATA_RESET', ?, 'system', NULL, ?, ?)`,
        [
          userId,
          "Réinitialisation du jeu de données de démonstration et réensemencement étalon exécutés par l'administrateur technique.",
          resetTimestamp,
        ],
      );
    });

    // Verification of resulting dataset
    const declCount =
      (await this.db.query<{ count: number }>(`SELECT COUNT(*) as count FROM aes_declarations`))
        .rows[0]?.count ?? 0;
    const capaCount =
      (await this.db.query<{ count: number }>(`SELECT COUNT(*) as count FROM prevention_actions`))
        .rows[0]?.count ?? 0;
    const auditCount =
      (await this.db.query<{ count: number }>(`SELECT COUNT(*) as count FROM audit_events`))
        .rows[0]?.count ?? 0;

    return {
      success: true,
      declarationsCount: declCount,
      preventionActionsCount: capaCount,
      auditEventsCount: auditCount,
      resetAt: resetTimestamp,
    };
  }
}

export type ApplicationDatabase = Omit<
  AesGuardianDatabase,
  | 'run'
  | 'execute'
  | 'query'
  | 'transaction'
  | 'get'
  | 'all'
  | 'insertDemoUser'
  | 'updateDemoUser'
  | 'deleteDemoUser'
  | 'verifyStartupProtocolApproval'
  | 'initialize'
  | 'close'
>;
