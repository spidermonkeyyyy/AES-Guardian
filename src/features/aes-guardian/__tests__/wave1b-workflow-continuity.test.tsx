/**
 * AES Guardian — Functional Enhancement Wave 1B Continuity & Race Regression Tests
 *
 * Verifies:
 * 1. DeclarationDetailsScreen:
 *    - Refreshes declaration status, correction banner, and review history on focus regain while preserving active tab.
 *    - Displays localized review outcome labels, correction reasons, comments, and declarant responses across FR/EN/AR (with RTL alignment and zero raw user IDs).
 *    - Ignores stale async responses after declarationId or role switches.
 * 2. AdminReviewQueueScreen:
 *    - Refreshes queue silently on focus regain (e.g., returning from AdminReviewActionScreen).
 *    - Ignores stale async responses across filter or identity changes.
 * 3. OhCoordinationDetailScreen:
 *    - Refreshes events and status on focus regain (e.g., returning from OhFollowUpEventScreen).
 *    - Discards stale oh_professional private follow-up event responses when role switches mid-flight.
 *    - Guards handleComplete confirmation against mid-flight role or coordination switches.
 */

import React from 'react';
import { Alert, StyleSheet } from 'react-native';
import { act, cleanup, fireEvent, render, waitFor } from '@testing-library/react-native';
import { DeclarationDetailsScreen } from '../screens/DeclarationDetailsScreen';
import { AdminReviewQueueScreen } from '../screens/AdminReviewQueueScreen';
import { OhCoordinationDetailScreen } from '../screens/OhCoordinationDetailScreen';
import {
  initializeDatabase,
  resetDatabaseForTesting,
  getDatabase,
  useDemoRoleStore,
} from '../../../core';
import { ThemeProvider } from '../../../theme/ThemeContext';
import { setLocale, t } from '../../../localization';

jest.setTimeout(20000);

const mockNavigate = jest.fn();
const mockGoBack = jest.fn();
let mockRouteParams: Record<string, unknown> = {};
let mockIsFocused = true;

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: mockNavigate,
      goBack: mockGoBack,
    }),
    useRoute: () => ({
      params: mockRouteParams,
    }),
    useIsFocused: () => mockIsFocused,
  };
});

function createDeferred<T>() {
  let resolve!: (value: T | PromiseLike<T>) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

describe('SANAD Wave 1B: Workflow Focus Sync, Identity-Race Guards & Correction History', () => {
  beforeEach(async () => {
    jest.clearAllMocks();
    mockRouteParams = {};
    mockIsFocused = true;
    resetDatabaseForTesting();
    await initializeDatabase();
    act(() => {
      setLocale('fr');
      useDemoRoleStore.getState().setRole('exposed_professional');
    });
  });

  afterEach(() => {
    cleanup();
    jest.restoreAllMocks();
    act(() => {
      setLocale('fr');
      useDemoRoleStore.getState().setRole('exposed_professional');
    });
    resetDatabaseForTesting();
  });

  describe('DeclarationDetailsScreen', () => {
    it('refreshes on focus regain while preserving the active tab and clears pending correction actions', async () => {
      const db = getDatabase();
      const declId = await db.createDraft(
        {
          declared_by_user_id: 1,
          incident_date: '2026-03-10',
          incident_type: 'percutaneous_exposure',
          exposure_description: 'Exposition percutanee lors d un prelevement.',
        },
        1,
      );
      await db.submitDeclaration(declId, 1);
      const { reviewId } = await db.createAdministrativeReview({
        declaration_id: declId,
        reviewer_user_id: 2,
        outcome: 'correction_requested',
        correction_reason: 'Preciser le port d EPI lors du geste.',
        comments: 'Dossier retourne pour complement d information.',
      });

      mockRouteParams = { declarationId: declId };

      const utils = render(
        <ThemeProvider>
          <DeclarationDetailsScreen />
        </ThemeProvider>,
      );

      await waitFor(() => {
        expect(utils.getByTestId('tab-status')).toBeTruthy();
      });

      // Switch to Status tab and verify initial review history + pending correction CTA
      fireEvent.press(utils.getByTestId('tab-status'));
      await waitFor(() => {
        expect(utils.getByTestId(`details-review-outcome-${reviewId}`)).toBeTruthy();
        expect(utils.getByTestId('correction-response-button-status')).toBeTruthy();
      });

      expect(utils.getByTestId(`details-review-outcome-${reviewId}`).props.children).toBeTruthy();
      expect(utils.getByText(t('review.outcome.correction_requested', 'fr'))).toBeTruthy();
      expect(
        utils.getByTestId(`details-review-correction-reason-${reviewId}`).children.join(''),
      ).toContain('Preciser le port d EPI lors du geste.');

      // Simulate navigating to CorrectionResponseScreen (screen blurs) and submitting response
      mockIsFocused = false;
      utils.rerender(
        <ThemeProvider>
          <DeclarationDetailsScreen />
        </ThemeProvider>,
      );

      await db.createCorrectionResponse({
        declaration_id: declId,
        review_id: reviewId,
        user_id: 1,
        response_text: 'Gants simples et visiere portes pendant la procedure.',
      });

      // Return focus — active Status tab must stay selected and reflect new response
      mockIsFocused = true;
      utils.rerender(
        <ThemeProvider>
          <DeclarationDetailsScreen />
        </ThemeProvider>,
      );

      await waitFor(() => {
        expect(utils.getByTestId(`details-review-response-${reviewId}`)).toBeTruthy();
      });

      expect(utils.getByTestId('tab-status').props.accessibilityState.selected).toBe(true);
      expect(utils.queryByTestId('correction-response-button-status')).toBeNull();
      expect(
        utils.getByText('Gants simples et visiere portes pendant la procedure.'),
      ).toBeTruthy();
    });

    it('renders review outcomes, correction reason, comments, and response in FR, EN, and AR RTL without leaking IDs', async () => {
      const db = getDatabase();
      const declId = await db.createDraft(
        {
          declared_by_user_id: 1,
          incident_date: '2026-03-11',
          incident_type: 'mucocutaneous_exposure',
        },
        1,
      );
      await db.submitDeclaration(declId, 1);
      const { reviewId } = await db.createAdministrativeReview({
        declaration_id: declId,
        reviewer_user_id: 2,
        outcome: 'correction_requested',
        correction_reason: 'Clarifier la zone exposee.',
        comments: 'Verification requise par la revue.',
      });
      await db.createCorrectionResponse({
        declaration_id: declId,
        review_id: reviewId,
        user_id: 1,
        response_text: 'Projection oculaire bilaterale nettoyee immediatement.',
      });

      mockRouteParams = { declarationId: declId };

      const utils = render(
        <ThemeProvider>
          <DeclarationDetailsScreen />
        </ThemeProvider>,
      );

      await waitFor(() => expect(utils.getByTestId('tab-status')).toBeTruthy());
      fireEvent.press(utils.getByTestId('tab-status'));
      await waitFor(() =>
        expect(utils.getByTestId(`details-review-response-${reviewId}`)).toBeTruthy(),
      );

      for (const locale of ['fr', 'en', 'ar'] as const) {
        act(() => setLocale(locale));
        await waitFor(() => {
          expect(utils.getByText(t('review.outcome.correction_requested', locale))).toBeTruthy();
        });
        expect(utils.getByText(t('review.declarantResponseHeader', locale))).toBeTruthy();
        expect(
          utils.getByTestId(`details-review-correction-reason-${reviewId}`).children.join(''),
        ).toContain(t('reviewAction.correctionReasonLabel', locale));
        expect(utils.queryByText(/User #|#2|#1|responding_user_id|reviewer_user_id/)).toBeNull();
      }

      // Check Arabic RTL alignment on correction reason
      const reasonStyle = StyleSheet.flatten(
        utils.getByTestId(`details-review-correction-reason-${reviewId}`).props.style,
      );
      expect(reasonStyle?.textAlign).toBe('right');
    });

    it('discards late async declaration results when declarationId changes mid-flight', async () => {
      const db = getDatabase();
      const decl1Id = await db.createDraft(
        {
          declared_by_user_id: 1,
          incident_date: '2026-03-01',
          incident_type: 'percutaneous_exposure',
        },
        1,
      );
      await db.submitDeclaration(decl1Id, 1);
      const decl2Id = await db.createDraft(
        {
          declared_by_user_id: 1,
          incident_date: '2026-03-02',
          incident_type: 'mucocutaneous_exposure',
        },
        1,
      );
      await db.submitDeclaration(decl2Id, 1);

      const realGetDecl = db.getDeclarationById.bind(db);
      const staleDecl1 = await realGetDecl(decl1Id, 1);
      const expectedDecl2 = await realGetDecl(decl2Id, 1);
      const decl1Ref = staleDecl1!.reference_number!;
      const decl2Ref = expectedDecl2!.reference_number!;
      const decl1Deferred = createDeferred<Awaited<ReturnType<typeof db.getDeclarationById>>>();

      jest.spyOn(db, 'getDeclarationById').mockImplementation((id, requestingUserId) => {
        if (id === decl1Id) {
          return decl1Deferred.promise;
        }
        return realGetDecl(id, requestingUserId);
      });

      mockRouteParams = { declarationId: decl1Id };
      const utils = render(
        <ThemeProvider>
          <DeclarationDetailsScreen />
        </ThemeProvider>,
      );

      // Switch route to decl2 before decl1 resolves
      mockRouteParams = { declarationId: decl2Id };
      utils.rerender(
        <ThemeProvider>
          <DeclarationDetailsScreen />
        </ThemeProvider>,
      );

      await waitFor(() => {
        expect(utils.getAllByText(decl2Ref).length).toBeGreaterThan(0);
      });

      // Now resolve stale decl1 response late — decl2 must remain displayed
      await act(async () => {
        decl1Deferred.resolve(staleDecl1);
        await decl1Deferred.promise;
      });

      expect(utils.getAllByText(decl2Ref).length).toBeGreaterThan(0);
      expect(utils.queryByText(decl1Ref)).toBeNull();
    });

    it('discards stale declaration results when switching to an unauthorized role mid-flight', async () => {
      const db = getDatabase();
      const declId = await db.createDraft(
        {
          declared_by_user_id: 1,
          incident_date: '2026-03-04',
          incident_type: 'percutaneous_exposure',
        },
        1,
      );
      await db.submitDeclaration(declId, 1);

      const realGetDecl = db.getDeclarationById.bind(db);
      const decl = await realGetDecl(declId, 1);
      const declRef = decl!.reference_number!;
      const deferred = createDeferred<Awaited<ReturnType<typeof db.getDeclarationById>>>();

      jest.spyOn(db, 'getDeclarationById').mockReturnValueOnce(deferred.promise);

      mockRouteParams = { declarationId: declId };
      const utils = render(
        <ThemeProvider>
          <DeclarationDetailsScreen />
        </ThemeProvider>,
      );

      act(() => {
        useDemoRoleStore.getState().setRole('quality_staff');
      });

      await waitFor(() => {
        expect(utils.getAllByText(t('details.restrictedAccess', 'fr')).length).toBeGreaterThan(0);
      });

      await act(async () => {
        deferred.resolve(decl);
        await deferred.promise;
      });

      expect(utils.getAllByText(t('details.restrictedAccess', 'fr')).length).toBeGreaterThan(0);
      expect(utils.queryByText(declRef)).toBeNull();
    });
  });

  describe('AdminReviewQueueScreen', () => {
    it('refreshes queue on focus regain so reviewed declarations leave the submitted filter', async () => {
      const db = getDatabase();
      const decl1Id = await db.createDraft(
        {
          declared_by_user_id: 1,
          incident_date: '2026-03-08',
          incident_type: 'percutaneous_exposure',
        },
        1,
      );
      await db.submitDeclaration(decl1Id, 1);
      const decl2Id = await db.createDraft(
        {
          declared_by_user_id: 1,
          incident_date: '2026-03-09',
          incident_type: 'mucocutaneous_exposure',
        },
        1,
      );
      await db.submitDeclaration(decl2Id, 1);

      const decl1 = await db.getDeclarationById(decl1Id, 1);
      const decl2 = await db.getDeclarationById(decl2Id, 1);
      const ref1 = decl1!.reference_number!;
      const ref2 = decl2!.reference_number!;

      act(() => {
        useDemoRoleStore.getState().setRole('admin_reviewer');
      });

      const utils = render(
        <ThemeProvider>
          <AdminReviewQueueScreen />
        </ThemeProvider>,
      );

      await waitFor(() => {
        expect(utils.getByText(ref1)).toBeTruthy();
        expect(utils.getByText(ref2)).toBeTruthy();
      });

      fireEvent.press(utils.getByLabelText(t('reviewQueue.filterSubmitted', 'fr')));

      // Blur to review action screen and transition decl1 out of 'submitted'
      mockIsFocused = false;
      utils.rerender(
        <ThemeProvider>
          <AdminReviewQueueScreen />
        </ThemeProvider>,
      );

      await db.createAdministrativeReview({
        declaration_id: decl1Id,
        reviewer_user_id: 2,
        outcome: 'correction_requested',
        correction_reason: 'Details manquants.',
      });

      mockIsFocused = true;
      utils.rerender(
        <ThemeProvider>
          <AdminReviewQueueScreen />
        </ThemeProvider>,
      );

      await waitFor(() => {
        expect(utils.queryByText(ref1)).toBeNull();
      });
      expect(utils.getByText(ref2)).toBeTruthy();
    });

    it('discards stale queue results when switching filters mid-flight', async () => {
      const db = getDatabase();
      const declId = await db.createDraft(
        {
          declared_by_user_id: 1,
          incident_date: '2026-03-07',
          incident_type: 'percutaneous_exposure',
        },
        1,
      );
      await db.submitDeclaration(declId, 1);
      const decl = await db.getDeclarationById(declId, 1);
      const declRef = decl!.reference_number!;

      act(() => {
        useDemoRoleStore.getState().setRole('admin_reviewer');
      });

      const realGetQueue = db.getReviewQueuePage.bind(db);
      const initialAllResult = await realGetQueue({
        status: undefined,
        limit: 15,
        offset: 0,
        requestingUserId: 2,
      });
      const deferredAll = createDeferred<typeof initialAllResult>();

      jest.spyOn(db, 'getReviewQueuePage').mockImplementation((opts) => {
        if (!opts.status) {
          return deferredAll.promise;
        }
        return realGetQueue(opts);
      });

      const utils = render(
        <ThemeProvider>
          <AdminReviewQueueScreen />
        </ThemeProvider>,
      );

      // Select 'under_review' filter (empty) while initial 'all' query is still pending
      fireEvent.press(utils.getByLabelText(t('reviewQueue.filterUnderReview', 'fr')));

      await waitFor(() => {
        expect(utils.getByText(t('reviewQueue.empty', 'fr'))).toBeTruthy();
      });

      // Stale initial 'all' result arrives containing declRef — must NOT overwrite 'under_review' view
      await act(async () => {
        deferredAll.resolve(initialAllResult);
        await deferredAll.promise;
      });

      expect(utils.getByText(t('reviewQueue.empty', 'fr'))).toBeTruthy();
      expect(utils.queryByText(declRef)).toBeNull();
    });
  });

  describe('OhCoordinationDetailScreen', () => {
    it('reloads newly recorded follow-up events on focus regain and isolates private events on mid-flight role switches', async () => {
      const db = getDatabase();
      const declId = await db.createDraft(
        {
          declared_by_user_id: 1,
          incident_date: '2026-03-12',
          incident_type: 'percutaneous_exposure',
        },
        1,
      );
      await db.submitDeclaration(declId, 1);
      const coordId = await db.createOhCoordination({
        declaration_id: declId,
        created_by_user_id: 2,
        coordination_reason: 'routine_followup',
      });
      await db.acknowledgeOhCoordination(coordId, 3);

      mockRouteParams = { coordinationId: coordId };
      act(() => {
        useDemoRoleStore.getState().setRole('oh_professional');
      });

      const utils = render(
        <ThemeProvider>
          <OhCoordinationDetailScreen />
        </ThemeProvider>,
      );

      await waitFor(() => {
        expect(utils.getByTestId('oh-no-events')).toBeTruthy();
        expect(utils.getByTestId('oh-actions-section')).toBeTruthy();
      });

      // Blur to record a follow-up event, then return focus
      mockIsFocused = false;
      utils.rerender(
        <ThemeProvider>
          <OhCoordinationDetailScreen />
        </ThemeProvider>,
      );

      await db.createOhFollowUpEvent({
        coordination_id: coordId,
        event_category: 'contact_established',
        event_date: '2026-03-13',
        recorded_by_user_id: 3,
        administrative_note: 'Premier contact administratif etabli.',
      });

      mockIsFocused = true;
      utils.rerender(
        <ThemeProvider>
          <OhCoordinationDetailScreen />
        </ThemeProvider>,
      );

      await waitFor(() => {
        expect(utils.getByTestId('oh-events-timeline')).toBeTruthy();
      });
      expect(utils.getByText('Premier contact administratif etabli.')).toBeTruthy();

      // Now verify late oh_professional private events cannot leak when switching to admin_reviewer mid-flight
      const realGetEvents = db.getOhFollowUpEvents.bind(db);
      const deferredEvents = createDeferred<Awaited<ReturnType<typeof db.getOhFollowUpEvents>>>();
      jest.spyOn(db, 'getOhFollowUpEvents').mockReturnValueOnce(deferredEvents.promise);

      // Force reload by blurring and re-focusing while deferring private OH events
      mockIsFocused = false;
      utils.rerender(
        <ThemeProvider>
          <OhCoordinationDetailScreen />
        </ThemeProvider>,
      );
      mockIsFocused = true;
      utils.rerender(
        <ThemeProvider>
          <OhCoordinationDetailScreen />
        </ThemeProvider>,
      );

      act(() => {
        useDemoRoleStore.getState().setRole('admin_reviewer');
      });

      await waitFor(() => {
        expect(utils.getByTestId('oh-admin-notice')).toBeTruthy();
      });

      const actualEvents = await realGetEvents(coordId, 3);
      await act(async () => {
        deferredEvents.resolve(actualEvents);
        await deferredEvents.promise;
      });

      expect(utils.getByTestId('oh-admin-notice')).toBeTruthy();
      expect(utils.queryByTestId('oh-events-section')).toBeNull();
      expect(utils.queryByTestId('oh-actions-section')).toBeNull();
    });

    it('re-validates active context before confirming completion in Alert dialog', async () => {
      const db = getDatabase();
      const declId = await db.createDraft(
        {
          declared_by_user_id: 1,
          incident_date: '2026-03-14',
          incident_type: 'percutaneous_exposure',
        },
        1,
      );
      await db.submitDeclaration(declId, 1);
      const coordId = await db.createOhCoordination({
        declaration_id: declId,
        created_by_user_id: 2,
        coordination_reason: 'routine_followup',
      });
      await db.acknowledgeOhCoordination(coordId, 3);

      mockRouteParams = { coordinationId: coordId };
      act(() => {
        useDemoRoleStore.getState().setRole('oh_professional');
      });

      const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
      const completeSpy = jest.spyOn(db, 'completeOhCoordination');

      const utils = render(
        <ThemeProvider>
          <OhCoordinationDetailScreen />
        </ThemeProvider>,
      );

      await waitFor(() => {
        expect(utils.getByTestId('oh-complete-button')).toBeTruthy();
      });

      fireEvent.press(utils.getByTestId('oh-complete-button'));
      expect(alertSpy).toHaveBeenCalledTimes(1);

      const buttons = alertSpy.mock.calls[0]?.[2] as Array<{ onPress?: () => Promise<void> }>;
      const confirmBtn = buttons?.[1];
      expect(confirmBtn?.onPress).toBeDefined();

      // Role changes while confirmation dialog is open
      act(() => {
        useDemoRoleStore.getState().setRole('exposed_professional');
      });

      await act(async () => {
        await confirmBtn?.onPress?.();
      });

      expect(completeSpy).not.toHaveBeenCalled();
    });
  });
});
