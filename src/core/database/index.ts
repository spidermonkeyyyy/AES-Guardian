/**
 * AES Guardian Database — Public API
 */

import { DatabaseService } from './DatabaseService';
import { AesGuardianDatabase } from './AesGuardianDatabase';
import { seedDemoScenarioIfEmpty } from './demo-scenario-seeder';
import { SanadApplicationError } from '../diagnostics';
import type { ApplicationDatabase } from './AesGuardianDatabase';

export type { ApplicationDatabase } from './AesGuardianDatabase';

export type {
  DatabaseOptions,
  MutationResult,
  QueryResult,
  QueryRow,
  SchemaVersion,
  DemoUser,
  AesDeclaration,
  AesIncidentType,
  LegacyAesIncidentType,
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
  PersonalExposureLifecycle,
  BodyFluidCategory,
  ExposureSetting,
  PepNoteOwner,
  NurseIncidentExportSnapshot,
  ClinicianIncidentExportSnapshot,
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

export {
  CapaOperationEntropyUnavailableError,
  CapaOperationIdCollisionError,
  isValidCapaOperationId,
} from './capa-operation-utils';
export {
  PreventionActionCreationUncertainError,
  CapaCreationOperationConflictError,
  CapaCreationOperationIntegrityError,
  isValidTransition,
  isValidPreventionTransition,
} from './AesGuardianDatabase';
export { seedDemoScenarioIfEmpty, seedStandardScenario, type SeedResult } from './demo-scenario-seeder';

let _aesDb: AesGuardianDatabase | null = null;
let _applicationDb: ApplicationDatabase | null = null;
let _databaseInitialization: Promise<ApplicationDatabase> | null = null;

const PRIVATE_APPLICATION_MEMBERS = new Set<PropertyKey>([
  'run',
  'execute',
  'query',
  'transaction',
  'get',
  'all',
  'insertDemoUser',
  'updateDemoUser',
  'deleteDemoUser',
  'verifyStartupProtocolApproval',
  'initialize',
  'close',
  'db',
  'constructor',
]);

function isTestDatabaseMutationEnvironment(): boolean {
  return typeof process !== 'undefined' && process.env.NODE_ENV === 'test';
}

function createApplicationDatabase(db: AesGuardianDatabase): ApplicationDatabase {
  return new Proxy(db, {
    get(target, property) {
      if (PRIVATE_APPLICATION_MEMBERS.has(property)) return undefined;
      const value = Reflect.get(target, property, target);
      if (typeof value !== 'function') return value;
      if (Object.prototype.hasOwnProperty.call(target, property)) return value;
      return value.bind(target);
    },
    has(target, property) {
      return !PRIVATE_APPLICATION_MEMBERS.has(property) && Reflect.has(target, property);
    },
    set(target, property, value) {
      if (PRIVATE_APPLICATION_MEMBERS.has(property)) return false;
      return isTestDatabaseMutationEnvironment()
        ? Reflect.set(target, property, value, target)
        : false;
    },
    defineProperty(target, property, descriptor) {
      if (PRIVATE_APPLICATION_MEMBERS.has(property)) return false;
      return isTestDatabaseMutationEnvironment()
        ? Reflect.defineProperty(target, property, descriptor)
        : false;
    },
    getPrototypeOf() {
      return null;
    },
    setPrototypeOf() {
      return false;
    },
    getOwnPropertyDescriptor(target, property) {
      if (PRIVATE_APPLICATION_MEMBERS.has(property)) return undefined;
      const ownDescriptor = Reflect.getOwnPropertyDescriptor(target, property);
      if (ownDescriptor) return ownDescriptor;

      const inheritedValue = Reflect.get(target, property, target);
      if (typeof inheritedValue !== 'function') return undefined;
      return {
        configurable: true,
        enumerable: false,
        writable: true,
        value: inheritedValue.bind(target),
      };
    },
    ownKeys(target) {
      return Reflect.ownKeys(target).filter(property =>
        !PRIVATE_APPLICATION_MEMBERS.has(property),
      );
    },
  });
}

export interface InitializeDatabaseOptions {
  seedDemoScenario?: boolean;
}

export async function initializeDatabase(
  options: InitializeDatabaseOptions = {},
): Promise<ApplicationDatabase> {
  if (_databaseInitialization) {
    return _databaseInitialization;
  }
  if (_applicationDb) return _applicationDb;

  const initialization = (async () => {
    const service = DatabaseService.getInstance({
      name: 'aes_guardian.db',
      enableWAL: true,
    });

    await service.open();

    const db = new AesGuardianDatabase(service);
    try {
      await db.initialize();
    } catch (error) {
      if (error instanceof SanadApplicationError) throw error;
      throw new SanadApplicationError({
        category: 'database',
        code: 'DB_INITIALIZATION_FAILED',
        retryable: true,
        userSafeMessage: 'The local database could not be opened. Your existing data was not recreated or removed.',
      });
    }

    const shouldSeed = options.seedDemoScenario === true;
    if (shouldSeed) {
      await seedDemoScenarioIfEmpty(db);
    }

    _aesDb = db;
    _applicationDb = createApplicationDatabase(db);
    return _applicationDb;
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

export function getDatabase(): ApplicationDatabase {
  if (!_applicationDb) {
    throw new Error(
      'getDatabase: database has not been initialized. ' +
        'Call initializeDatabase() during app startup.',
    );
  }
  return _applicationDb;
}

export function getDatabaseForTesting(): AesGuardianDatabase {
  if (typeof process === 'undefined' || process.env.NODE_ENV !== 'test') {
    throw new Error('getDatabaseForTesting is available only in the test environment.');
  }
  if (!_aesDb) {
    throw new Error('getDatabaseForTesting: database has not been initialized.');
  }
  return _aesDb;
}

export function resetDatabaseForTesting(): void {
  if (typeof process === 'undefined' || process.env.NODE_ENV !== 'test') {
    throw new Error('resetDatabaseForTesting is available only in the test environment.');
  }
  DatabaseService.resetForTesting();
  _aesDb = null;
  _applicationDb = null;
  _databaseInitialization = null;
}
