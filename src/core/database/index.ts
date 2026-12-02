/**
 * AES Guardian Database — Public API
 */

import { DatabaseService } from './DatabaseService';
import { AesGuardianDatabase } from './AesGuardianDatabase';
import { seedDemoScenarioIfEmpty } from './demo-scenario-seeder';

export type {
  DatabaseOptions,
  MutationResult,
  QueryResult,
  QueryRow,
  SchemaVersion,
  DemoUser,
  AesDeclaration,
  AesIncidentType,
  AesGuardianRole,
  DeclarationStatus,
  AuditEvent,
  ReviewOutcome,
  AdministrativeReview,
  CorrectionResponse,
  OhCoordination,
  ExposedOhCoordinationSummary,
  AdminOhCoordinationSummary,
  OhCoordinationReason,
  OhCoordinationStatus,
  OhFollowUpEvent,
  OhFollowUpEventCategory,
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
  NotificationEventType,
  NotificationEntityType,
  InAppNotification,
  CreateNotificationInput,
  NotificationFilters,
  OhQueueFilterOptions,
  SqlQueryExecutor,
  TransactionExecutor,
  TransactionalDatabase,
  CapaCreationOperation,
  CapaCreationOperationStatus,
  NurseIncident,
  NurseIncidentDraft,
  NurseIncidentStatus,
  NurseFirstAidStepRecord,
  ConsultationOccurred,
  ConsultationProvenance,
  J0SerologyStatus,
  CareMilestoneCode,
  CareMilestoneStatus,
  FollowUpReminderCategory,
  FollowUpMilestone,
  NurseCarePlanProjection,
  ClinicianCarePlanProjection,
  CarePlanDraft,
  FollowUpReminder,
  ClinicianUnassignedIncident,
} from './types';

export {
  AES_GUARDIAN_ROLES,
  AES_INCIDENT_TYPES,
  DECLARATION_STATUSES,
  REVIEW_OUTCOMES,
  OH_COORDINATION_REASONS,
  OH_COORDINATION_STATUSES,
  OH_FOLLOW_UP_EVENT_CATEGORIES,
  PREVENTION_ACTION_STATUSES,
  PREVENTION_ACTION_TYPES,
  CONTRIBUTING_FACTOR_CATEGORIES,
  NOTIFICATION_EVENT_TYPES,
  NOTIFICATION_ENTITY_TYPES,
  EVENT_RECIPIENT_ROLE,
} from './types';

export { DatabaseService } from './DatabaseService';
export {
  CapaOperationEntropyUnavailableError,
  CapaOperationIdCollisionError,
  isValidCapaOperationId,
} from './capa-operation-utils';
export {
  AesGuardianDatabase,
  PreventionActionCreationUncertainError,
  CapaCreationOperationConflictError,
  CapaCreationOperationIntegrityError,
  isValidTransition,
  isValidPreventionTransition,
} from './AesGuardianDatabase';
export { seedDemoScenarioIfEmpty, seedStandardScenario, type SeedResult } from './demo-scenario-seeder';

let _aesDb: AesGuardianDatabase | null = null;
let _databaseInitialization: Promise<AesGuardianDatabase> | null = null;

export interface InitializeDatabaseOptions {
  seedDemoScenario?: boolean;
}

export async function initializeDatabase(
  options: InitializeDatabaseOptions = {},
): Promise<AesGuardianDatabase> {
  if (_aesDb) {
    return _aesDb;
  }
  if (_databaseInitialization) {
    return _databaseInitialization;
  }

  const initialization = (async () => {
    const service = DatabaseService.getInstance({
      name: 'aes_guardian.db',
      enableWAL: true,
    });

    await service.open();

    const db = new AesGuardianDatabase(service);
    await db.initialize();

    const shouldSeed = options.seedDemoScenario === true;
    if (shouldSeed) {
      await seedDemoScenarioIfEmpty(db);
    }

    _aesDb = db;
    return db;
  })();
  _databaseInitialization = initialization;

  try {
    return await initialization;
  } finally {
    if (_databaseInitialization === initialization) {
      _databaseInitialization = null;
    }
  }
}

export function getDatabase(): AesGuardianDatabase {
  if (!_aesDb) {
    throw new Error(
      'getDatabase: database has not been initialized. ' +
        'Call initializeDatabase() during app startup.',
    );
  }
  return _aesDb;
}

export function resetDatabaseForTesting(): void {
  DatabaseService.resetForTesting();
  _aesDb = null;
  _databaseInitialization = null;
}
