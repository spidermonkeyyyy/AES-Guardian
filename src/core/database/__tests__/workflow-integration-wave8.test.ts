import { NativeSQLiteAdapter } from '../NativeSQLiteAdapter';
import { AesGuardianDatabase } from '../AesGuardianDatabase';
import type { DatabaseService } from '../DatabaseService';
import {
  SYNTHETIC_ADMIN_REVIEWER_CONTEXT,
  SYNTHETIC_DEMO_CONTEXT,
  SYNTHETIC_OH_PROFESSIONAL_CONTEXT,
  SYNTHETIC_QUALITY_STAFF_CONTEXT,
} from '../../auth/boundaries';
import { resolveNotificationNavigation } from '../../../features/aes-guardian/navigation/notification-navigation-resolver';

describe('Wave 8 persisted cross-workflow integration', () => {
  let adapter: NativeSQLiteAdapter;
  let db: AesGuardianDatabase;
  let exposedId: number;
  let adminId: number;
  let ohId: number;
  let qualityId: number;

  beforeEach(async () => {
    adapter = new NativeSQLiteAdapter();
    await adapter.open();
    db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
    await db.initialize();
    const users = (await db.query<{ id: number; role: string }>(
      'SELECT id, role FROM demo_users',
    )).rows;
    exposedId = users.find(user => user.role === 'exposed_professional')!.id;
    adminId = users.find(user => user.role === 'admin_reviewer')!.id;
    ohId = users.find(user => user.role === 'oh_professional')!.id;
    qualityId = users.find(user => user.role === 'quality_staff')!.id;
  });

  afterEach(() => {
    adapter.close();
  });

  test('persists declaration, correction, OH, CAPA, notification, audit, and aggregate state independently', async () => {
    const incidentDate = '2099-06-15';
    const declarationId = await db.createDraft({
      incident_date: incidentDate,
      incident_type: 'percutaneous_exposure',
      circumstances: 'Synthetic initial account',
    }, exposedId);

    await db.updateDraft(declarationId, {
      circumstances: 'Synthetic corrected account',
      notes: 'Synthetic owner edit',
    }, exposedId);
    expect((await db.getDeclarationById(declarationId, exposedId))?.circumstances)
      .toBe('Synthetic corrected account');

    const initialOhCount = (await db.query<{ count: number }>(
      'SELECT COUNT(*) AS count FROM oh_coordinations',
    )).rows[0].count;
    const initialCapaCount = (await db.query<{ count: number }>(
      'SELECT COUNT(*) AS count FROM prevention_actions',
    )).rows[0].count;
    await db.submitDeclaration(declarationId, exposedId);
    await expect(db.submitDeclaration(declarationId, exposedId)).rejects.toThrow();
    await expect(db.updateDraft(declarationId, { notes: 'stale edit' }, exposedId))
      .rejects.toThrow();
    expect((await db.getDeclarationById(declarationId, exposedId))?.status).toBe('submitted');
    expect((await db.query<{ count: number }>(
      'SELECT COUNT(*) AS count FROM oh_coordinations',
    )).rows[0].count).toBe(initialOhCount);
    expect((await db.query<{ count: number }>(
      'SELECT COUNT(*) AS count FROM prevention_actions',
    )).rows[0].count).toBe(initialCapaCount);

    const submitNotification = (await db.getNotifications(adminId))
      .find(notification =>
        notification.event_type === 'declaration_submitted' &&
        notification.entity_id === declarationId);
    expect(submitNotification).toBeDefined();
    expect((await db.markNotificationRead(submitNotification!.id, exposedId)).rowsAffected).toBe(0);
    expect((await db.getNotificationById(submitNotification!.id, exposedId))).toBeNull();
    expect((await db.markNotificationRead(submitNotification!.id, adminId)).rowsAffected).toBe(1);
    expect((await db.getUnreadNotificationCount(adminId))).toBe(0);
    expect((await resolveNotificationNavigation(
      submitNotification!,
      SYNTHETIC_ADMIN_REVIEWER_CONTEXT,
      db,
    )).status).toBe('unauthorized');

    const correction = await db.createAdministrativeReview({
      declaration_id: declarationId,
      reviewer_user_id: adminId,
      outcome: 'correction_requested',
      correction_reason: 'Synthetic correction reason',
      comments: 'Synthetic review comment',
    });
    expect(correction.declarationStatus).toBe('correction_requested');
    const correctionNotification = (await db.getNotifications(exposedId))
      .find(notification =>
        notification.event_type === 'correction_requested' &&
        notification.entity_id === correction.reviewId);
    expect(correctionNotification).toBeDefined();
    expect((await resolveNotificationNavigation(
      correctionNotification!,
      SYNTHETIC_DEMO_CONTEXT,
      db,
    )).status).toBe('invalid_event');

    const response = await db.createCorrectionResponse({
      declaration_id: declarationId,
      review_id: correction.reviewId,
      user_id: exposedId,
      response_text: 'Synthetic correction response',
    });
    expect(response.declarationStatus).toBe('resubmitted');
    await expect(db.createCorrectionResponse({
      declaration_id: declarationId,
      review_id: correction.reviewId,
      user_id: exposedId,
      response_text: 'Duplicate synthetic response',
    })).rejects.toThrow();

    const acceptedReview = await db.createAdministrativeReview({
      declaration_id: declarationId,
      reviewer_user_id: adminId,
      outcome: 'transmission_verified',
      comments: 'Synthetic resubmission review',
    });
    expect(acceptedReview.declarationStatus).toBe('under_review');
    const history = await db.getDeclarationReviewHistory(declarationId, adminId);
    expect(history).toHaveLength(2);
    expect(history.find(review => review.id === correction.reviewId)?.response?.response_text)
      .toBe('Synthetic correction response');
    expect((await db.getCorrectionResponses(declarationId, exposedId))).toHaveLength(1);

    const coordId = await db.createOhCoordination({
      declaration_id: declarationId,
      created_by_user_id: adminId,
      coordination_reason: 'serology_monitoring',
    });
    expect((await db.query<{ count: number }>(
      'SELECT COUNT(*) AS count FROM prevention_actions',
    )).rows[0].count).toBe(initialCapaCount);
    const ohNotification = (await db.getNotifications(ohId))
      .find(notification =>
        notification.event_type === 'oh_coordination_created' &&
        notification.entity_id === coordId);
    expect(ohNotification).toBeDefined();
    expect((await resolveNotificationNavigation(
      ohNotification!,
      SYNTHETIC_OH_PROFESSIONAL_CONTEXT,
      db,
    )).status).toBe('success');

    await expect(db.createOhFollowUpEvent({
      coordination_id: coordId,
      event_category: 'consultation_recorded',
      event_date: incidentDate,
      recorded_by_user_id: ohId,
      administrative_note: 'Synthetic private follow-up',
    })).rejects.toThrow(/acknowledged/);
    await db.acknowledgeOhCoordination(coordId, ohId);
    const followUpId = await db.createOhFollowUpEvent({
      coordination_id: coordId,
      event_category: 'consultation_recorded',
      event_date: incidentDate,
      recorded_by_user_id: ohId,
      administrative_note: 'Synthetic private follow-up',
    });
    await db.completeOhCoordination(coordId, ohId);
    await expect(db.completeOhCoordination(coordId, ohId)).rejects.toThrow();

    const exposedCoordination = await db.getOhCoordinationById(coordId, exposedId);
    expect(exposedCoordination).toMatchObject({
      id: coordId,
      declaration_id: declarationId,
      status: 'completed',
    });
    expect(Object.keys(exposedCoordination!).sort()).toEqual([
      'created_at',
      'declaration_id',
      'id',
      'status',
      'updated_at',
    ]);
    await expect(db.getOhFollowUpEvents(coordId, exposedId)).rejects.toThrow(/not authorized/);
    await expect(db.getOhCoordinationById(coordId, qualityId)).rejects.toThrow(/not authorized/);
    expect((await db.getOhFollowUpEvents(coordId, ohId))).toHaveLength(1);
    expect((await db.getOhFollowUpEvents(coordId, ohId))[0].id).toBe(followUpId);

    const operationId = 'c8a8bced-3b4e-4e31-9df3-3182db6c1a21';
    const capaInput = {
      title: 'Synthetic cross-workflow prevention action',
      description: 'Remains independent from the declaration and OH coordination.',
      action_type: 'preventive' as const,
      contributing_factor: 'protective_equipment' as const,
      rationale: 'Synthetic Wave 8 persistence verification.',
    };
    const reservation = await db.reserveCapaCreationOperation(
      qualityId,
      capaInput,
      operationId,
      'CAPA-2099-94108',
      'new',
    );
    const action = await db.createPreventionActionForOperation(
      qualityId,
      capaInput,
      operationId,
      reservation.reference_code,
      'new',
    );
    expect((await db.getCapaCreationOperation(qualityId, operationId))?.prevention_action_id)
      .toBe(action.id);
    await db.updatePreventionActionStatus(qualityId, action.id, 'in_progress');
    const completed = await db.updatePreventionActionStatus(
      qualityId,
      action.id,
      'completed',
      'Synthetic completion note',
    );
    expect(completed.status).toBe('completed');
    expect(completed.completion_notes).toBe('Synthetic completion note');
    await expect(db.updatePreventionActionStatus(qualityId, action.id, 'completed', 'duplicate'))
      .rejects.toThrow();
    await expect(db.updatePreventionActionStatus(adminId, action.id, 'cancelled'))
      .rejects.toThrow(/Only quality_staff/);

    const actionRows = await db.listPreventionActions(qualityId);
    expect(actionRows.filter(row => row.id === action.id)).toHaveLength(1);
    const actionNotification = (await db.getNotifications(qualityId))
      .find(notification =>
        notification.event_type === 'capa_created' &&
        notification.entity_id === action.id);
    expect(actionNotification).toBeDefined();
    expect((await resolveNotificationNavigation(
      actionNotification!,
      SYNTHETIC_QUALITY_STAFF_CONTEXT,
      db,
    )).status).toBe('unauthorized');

    const declarationMetrics = await db.getSurveillanceDashboardMetrics(adminId, {
      startDate: incidentDate,
      endDate: incidentDate,
    });
    expect(declarationMetrics.overview.totalDeclarations).toBe(1);
    expect(declarationMetrics.administrativeReview.totalReviews).toBe(2);
    expect(declarationMetrics.administrativeReview.correctionResponses).toBe(1);
    expect(declarationMetrics.occupationalHealth.statusDistribution)
      .toEqual([{ status: 'completed', count: 1 }]);
    expect(declarationMetrics.occupationalHealth.eventCategories)
      .toEqual([{ category: 'consultation_recorded', count: 1 }]);
    expect(await db.getPreventionOverview(qualityId)).toMatchObject({
      completed: 1,
    });

    const ohAudit = (await db.query<{ event_type: string }>(
      `SELECT event_type FROM audit_events
       WHERE entity_type = 'oh_coordination' AND entity_id = ?
       ORDER BY id`,
      [coordId],
    )).rows.map(event => event.event_type);
    expect(ohAudit).toEqual([
      'OH_COORDINATION_CREATED',
      'OH_COORDINATION_ACKNOWLEDGED',
      'OH_COORDINATION_COMPLETED',
    ]);
    const actionAudit = (await db.query<{ event_type: string }>(
      `SELECT event_type FROM audit_events
       WHERE entity_type = 'prevention_action' AND entity_id = ?
       ORDER BY id`,
      [action.id],
    )).rows.map(event => event.event_type);
    expect(actionAudit).toEqual([
      'prevention_action_created',
      'prevention_status_changed',
      'prevention_status_changed',
    ]);

    const declarationNotifications = (await db.query<{ event_type: string; recipient_user_id: number }>(
      `SELECT event_type, recipient_user_id FROM in_app_notifications
       WHERE entity_reference = (SELECT reference_number FROM aes_declarations WHERE id = ?)
       ORDER BY id`,
      [declarationId],
    )).rows;
    expect(declarationNotifications.map(notification => notification.event_type)).toEqual([
      'declaration_submitted',
      'correction_requested',
      'correction_submitted',
      'review_completed',
      'oh_coordination_created',
      'oh_coordination_acknowledged',
      'oh_milestone_recorded',
      'oh_coordination_completed',
    ]);
    expect(declarationNotifications.map(notification => notification.recipient_user_id)).toEqual([
      adminId,
      exposedId,
      adminId,
      exposedId,
      ohId,
      exposedId,
      exposedId,
      exposedId,
    ]);
    const notificationCountBeforeRejectedRetry = declarationNotifications.length;
    expect(notificationCountBeforeRejectedRetry).toBe(8);
    expect((await db.query<{ count: number }>(
      'SELECT COUNT(*) AS count FROM in_app_notifications WHERE entity_type = ? AND entity_id = ?',
      ['prevention_action', action.id],
    )).rows[0].count).toBe(3);
    expect((await db.query<{ count: number }>(
      `SELECT COUNT(*) AS count FROM oh_follow_up_events WHERE coordination_id = ?`,
      [coordId],
    )).rows[0].count).toBe(1);
  });
});
