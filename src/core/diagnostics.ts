export type SanadDiagnosticCategory =
  | 'database'
  | 'storage'
  | 'schema'
  | 'resource'
  | 'navigation'
  | 'localization'
  | 'notification'
  | 'clinical_protocol'
  | 'academy';

export type SanadDiagnosticCode =
  | 'DB_INITIALIZATION_FAILED'
  | 'DB_READ_FAILED'
  | 'DB_WRITE_FAILED'
  | 'DB_UNSUPPORTED_SCHEMA'
  | 'STORAGE_READ_FAILED'
  | 'STORAGE_WRITE_FAILED'
  | 'ACADEMY_CONTENT_UNAVAILABLE'
  | 'ACADEMY_RESOURCE_UNAVAILABLE'
  | 'LOCALIZATION_PERSISTENCE_FAILED'
  | 'NOTIFICATION_PERMISSION_STATE_FAILED'
  | 'CLINICAL_PROTOCOL_UNAVAILABLE';

export class SanadApplicationError extends Error {
  readonly category: SanadDiagnosticCategory;
  readonly code: SanadDiagnosticCode;
  readonly retryable: boolean;
  readonly userSafeMessage: string;

  constructor(input: {
    category: SanadDiagnosticCategory;
    code: SanadDiagnosticCode;
    retryable: boolean;
    userSafeMessage: string;
  }) {
    super(input.userSafeMessage);
    this.name = 'SanadApplicationError';
    this.category = input.category;
    this.code = input.code;
    this.retryable = input.retryable;
    this.userSafeMessage = input.userSafeMessage;
  }
}

const SENSITIVE_FIELD_PATTERN =
  /(user_?pep|pep[\s_-]?note|circumstances|source_?patient|diagnosis|risk_?score|clinician_?instruction)/gi;

export function redactSanadDiagnosticText(value: string): string {
  if (!value) return '';
  return value
    .replace(SENSITIVE_FIELD_PATTERN, '[REDACTED_FIELD]')
    .replace(/[^\s]*(password|token|secret|authorization)[^\s]*/gi, '[REDACTED_SECRET]')
    .slice(0, 500);
}

export function logSanadDiagnostic(input: {
  category: SanadDiagnosticCategory;
  code: SanadDiagnosticCode;
  detail?: string;
  retryable?: boolean;
}): void {
  if (typeof __DEV__ === 'undefined' || !__DEV__) return;
  const detail = input.detail ? redactSanadDiagnosticText(input.detail) : undefined;
  const suffix = detail ? ` ${detail}` : '';
  console.warn(`[SANAD:${input.category}:${input.code}]${suffix}`);
}
