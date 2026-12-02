import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { AesGuardianDatabase, MIGRATIONS } from '../AesGuardianDatabase';
import { NativeSQLiteAdapter } from '../NativeSQLiteAdapter';
import type { DatabaseService } from '../DatabaseService';
import type { TransactionExecutor } from '../types';

describe('Wave 9 file-backed SQLite persistence acceptance', () => {
  let temporaryDirectory: string;
  let databasePath: string;
  let adapters: NativeSQLiteAdapter[];

  beforeEach(() => {
    temporaryDirectory = mkdtempSync(join(tmpdir(), 'sanad-wave9-'));
    databasePath = join(temporaryDirectory, 'integration.db');
    adapters = [];
  });

  afterEach(() => {
    adapters.forEach(adapter => adapter.close());
    rmSync(temporaryDirectory, { recursive: true, force: true });
  });

  test('workflow records, relationships, and migration state survive close and reopen', async () => {
    let adapter = new NativeSQLiteAdapter(databasePath);
    adapters.push(adapter);
    await adapter.open();
    let db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
    await db.initialize();

    const users = (await db.query<{ id: number; role: string }>(
      'SELECT id, role FROM demo_users',
    )).rows;
    const exposedId = users.find(user => user.role === 'exposed_professional')!.id;
    const adminId = users.find(user => user.role === 'admin_reviewer')!.id;
    const ohId = users.find(user => user.role === 'oh_professional')!.id;
    const qualityId = users.find(user => user.role === 'quality_staff')!.id;
    expect((await db.getAppliedVersions()).map(version => version.version))
      .toEqual(MIGRATIONS.map(migration => migration.version));

    const declarationId = await db.createDraft({
      incident_date: '2099-08-19',
      incident_type: 'percutaneous_exposure',
      circumstances: 'Synthetic file-backed declaration',
    }, exposedId);
    await db.submitDeclaration(declarationId, exposedId);
    const review = await db.createAdministrativeReview({
      declaration_id: declarationId,
      reviewer_user_id: adminId,
      outcome: 'correction_requested',
      correction_reason: 'Synthetic file-backed correction request',
    });
    const response = await db.createCorrectionResponse({
      declaration_id: declarationId,
      review_id: review.reviewId,
      user_id: exposedId,
      response_text: 'Synthetic file-backed correction response',
    });
    await expect(db.getCorrectionResponses(declarationId, ohId))
      .rejects.toThrow('must access declaration information through an authorized coordination');
    await expect(db.getDeclarationReviewHistory(declarationId, ohId))
      .rejects.toThrow('must access declaration information through an authorized coordination');

    const coordinationId = await db.createOhCoordination({
      declaration_id: declarationId,
      created_by_user_id: adminId,
      coordination_reason: 'serology_monitoring',
    });
    await db.acknowledgeOhCoordination(coordinationId, ohId);
    expect(await db.getDeclarationForCoordinationInternal(coordinationId, ohId))
      .toMatchObject({ id: declarationId });
    const followUpId = await db.createOhFollowUpEvent({
      coordination_id: coordinationId,
      event_category: 'consultation_recorded',
      event_date: '2099-08-20',
      recorded_by_user_id: ohId,
      administrative_note: 'Synthetic file-backed private follow-up',
    });

    const operationId = 'c9b9bced-3b4e-4e31-9df3-3182db6c1a21';
    const capaInput = {
      title: 'Synthetic file-backed prevention action',
      description: 'Verify persisted CAPA operation and relation.',
      action_type: 'preventive' as const,
      contributing_factor: 'protective_equipment' as const,
      rationale: 'Synthetic file-backed acceptance record.',
    };
    const reservation = await db.reserveCapaCreationOperation(
      qualityId,
      capaInput,
      operationId,
      'CAPA-2099-94109',
      'new',
    );
    const action = await db.createPreventionActionForOperation(
      qualityId,
      capaInput,
      operationId,
      reservation.reference_code,
      'new',
    );
    await db.updatePreventionActionStatus(qualityId, action.id, 'in_progress');

    const notificationsBeforeClose = await db.query<{ count: number }>(
      'SELECT COUNT(*) AS count FROM in_app_notifications',
    );
    const auditBeforeClose = await db.query<{ count: number }>(
      'SELECT COUNT(*) AS count FROM audit_events',
    );
    expect(notificationsBeforeClose.rows[0].count).toBeGreaterThan(0);
    expect(auditBeforeClose.rows[0].count).toBeGreaterThan(0);
    adapter.close();

    adapter = new NativeSQLiteAdapter(databasePath);
    adapters.push(adapter);
    await adapter.open();
    db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
    await db.initialize();

    expect((await db.getAppliedVersions()).map(version => version.version))
      .toEqual(MIGRATIONS.map(migration => migration.version));
    expect((await db.query('PRAGMA foreign_key_check')).rows).toHaveLength(0);
    expect((await db.getDeclarationById(declarationId, exposedId))).toMatchObject({
      id: declarationId,
      declared_by_user_id: exposedId,
      status: 'resubmitted',
      circumstances: 'Synthetic file-backed declaration',
    });

    const history = await db.getDeclarationReviewHistory(declarationId, exposedId);
    expect(history).toHaveLength(1);
    expect(history[0]).toMatchObject({
      id: review.reviewId,
      declaration_id: declarationId,
      outcome: 'correction_requested',
      correction_reason: 'Synthetic file-backed correction request',
      response: {
        id: response.responseId,
        response_text: 'Synthetic file-backed correction response',
      },
    });
    expect((await db.getCorrectionResponses(declarationId, adminId))).toHaveLength(1);

    expect(await db.getOhCoordinationById(coordinationId, ohId)).toMatchObject({
      id: coordinationId,
      declaration_id: declarationId,
      status: 'acknowledged',
      acknowledged_by_user_id: ohId,
    });
    expect((await db.getOhFollowUpEvents(coordinationId, ohId))).toMatchObject([
      {
        id: followUpId,
        coordination_id: coordinationId,
        administrative_note: 'Synthetic file-backed private follow-up',
      },
    ]);

    expect(await db.getCapaCreationOperation(qualityId, operationId)).toMatchObject({
      operation_id: operationId,
      status: 'committed',
      prevention_action_id: action.id,
    });
    expect(await db.getPreventionActionById(qualityId, action.id)).toMatchObject({
      id: action.id,
      status: 'in_progress',
      created_by_user_id: qualityId,
    });

    const notificationsAfterReopen = await db.query<{ count: number }>(
      'SELECT COUNT(*) AS count FROM in_app_notifications',
    );
    const auditAfterReopen = await db.query<{ count: number }>(
      'SELECT COUNT(*) AS count FROM audit_events',
    );
    expect(notificationsAfterReopen).toEqual(notificationsBeforeClose);
    expect(auditAfterReopen).toEqual(auditBeforeClose);
    expect((await db.getNotifications(adminId))
      .some(notification =>
        notification.event_type === 'declaration_submitted' &&
        notification.entity_id === declarationId)).toBe(true);
    expect((await db.getNotifications(ohId))
      .some(notification =>
        notification.event_type === 'oh_coordination_created' &&
        notification.entity_id === coordinationId)).toBe(true);
    expect((await db.getNotifications(qualityId))
      .some(notification =>
        notification.event_type === 'capa_created' &&
        notification.entity_id === action.id)).toBe(true);

    adapter.close();
  });

  test('a failed file-backed migration rolls back and the same database can initialize on retry', async () => {
    const adapter = new NativeSQLiteAdapter(databasePath);
    adapters.push(adapter);
    await adapter.open();
    let failMigrationTen = true;
    const databaseAdapter = {
      execute: adapter.execute.bind(adapter),
      query: adapter.query.bind(adapter),
      transaction: <T>(work: (tx: TransactionExecutor) => Promise<T>) =>
        adapter.transaction(tx => work({
          isCompleted: tx.isCompleted,
          query: tx.query,
          execute: async (sql: string, params: unknown[] = []) => {
            if (
              failMigrationTen &&
              sql.includes('INSERT INTO schema_versions') &&
              params[0] === 10
            ) {
              failMigrationTen = false;
              throw new Error('SIMULATED_FILE_MIGRATION_FAILURE');
            }
            return tx.execute(sql, params);
          },
        })),
    };
    const db = new AesGuardianDatabase(databaseAdapter as unknown as DatabaseService);

    await expect(db.initialize()).rejects.toThrow('SIMULATED_FILE_MIGRATION_FAILURE');
    expect((await db.getAppliedVersions()).map(version => version.version))
      .toEqual(MIGRATIONS.filter(migration => migration.version < 10).map(migration => migration.version));
    const operationColumnsBeforeRetry = await db.query<{ name: string }>(
      'PRAGMA table_info(capa_creation_operations)',
    );
    expect(operationColumnsBeforeRetry.rows.some(column => column.name === 'acknowledged_at'))
      .toBe(false);

    await db.initialize();
    expect((await db.getAppliedVersions()).map(version => version.version))
      .toEqual(MIGRATIONS.map(migration => migration.version));
    const operationColumnsAfterRetry = await db.query<{ name: string }>(
      'PRAGMA table_info(capa_creation_operations)',
    );
    expect(operationColumnsAfterRetry.rows.some(column => column.name === 'acknowledged_at'))
      .toBe(true);
    expect((await db.query('PRAGMA foreign_key_check')).rows).toHaveLength(0);
    adapter.close();

    const reopenedAdapter = new NativeSQLiteAdapter(databasePath);
    adapters.push(reopenedAdapter);
    await reopenedAdapter.open();
    const reopenedDb = new AesGuardianDatabase(reopenedAdapter as unknown as DatabaseService);
    await reopenedDb.initialize();
    expect((await reopenedDb.getAppliedVersions()).map(version => version.version))
      .toEqual(MIGRATIONS.map(migration => migration.version));
    reopenedAdapter.close();
  });
});
