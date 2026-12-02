/**
 * AES Guardian — Functional Enhancement Wave 3 Tests
 *
 * Covers:
 * - Batch A: DeclarationFormScreen draft continuity, focus/tab flush & return
 *   re-verification, locale-switch isolation, async hydration race protection,
 *   concurrent autosave serialization, submit-vs-autosave ordering, role revocation,
 *   and post-submit local form reset.
 * - Batch B: AesGuardianDatabase.updateDraft and submitDeclaration ownership,
 *   caller-identity validation, editable-state enforcement, non-leaky errors,
 *   and atomic SQLite mutation boundary guards.
 */

import React from 'react';
import { Alert } from 'react-native';
import { act, cleanup, fireEvent, render, waitFor } from '@testing-library/react-native';
import { DeclarationFormScreen } from '../screens/DeclarationFormScreen';
import { formatLocalIsoDate } from '../../../components/saved/dateOnly';
import {
  AES_GUARDIAN_ROLES,
  getDatabase,
  initializeDatabase,
  resetDatabaseForTesting,
  useDemoRoleStore,
} from '../../../core';
import { setLocale, t } from '../../../localization';
import { ThemeProvider } from '../../../theme/ThemeContext';

jest.setTimeout(25000);

const mockNavigate = jest.fn();
const mockReplace = jest.fn();
const mockGoBack = jest.fn();
let mockRouteParams: { declarationId?: number } = {};
let mockIsFocused = true;

const mockNavigation = {
  navigate: mockNavigate,
  replace: mockReplace,
  goBack: mockGoBack,
};

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => mockNavigation,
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

const { clearAllMockStores } = require('@op-engineering/op-sqlite') as {
  clearAllMockStores: () => void;
};

function renderForm() {
  return render(
    <ThemeProvider>
      <DeclarationFormScreen />
    </ThemeProvider>,
  );
}

describe('SANAD Wave 3: Declaration Draft Continuity & Ownership Integrity', () => {
  beforeEach(async () => {
    jest.clearAllMocks();
    mockRouteParams = {};
    mockIsFocused = true;
    jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    clearAllMockStores();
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
    mockRouteParams = {};
    mockIsFocused = true;
    act(() => {
      setLocale('fr');
      useDemoRoleStore.getState().setRole('exposed_professional');
    });
    resetDatabaseForTesting();
    clearAllMockStores();
  });

  describe('Batch B: Draft Update & Submit Ownership Enforcement (SQLite Boundary)', () => {
    it('allows the owning exposed_professional to update an editable draft', async () => {
      const db = getDatabase();
      const ownerId = useDemoRoleStore.getState().activeContext.userId!;

      const draftId = await db.createDraft(
        {
          declared_by_user_id: ownerId,
          incident_date: '2026-03-10',
          incident_type: 'percutaneous_exposure',
          department_code: 'URG',
          notes: 'Note initiale',
        },
        ownerId,
      );

      const result = await db.updateDraft(
        draftId,
        {
          department_code: 'CHIR',
          notes: 'Note actualisée par le propriétaire',
          circumstances: 'Rangement plateau',
        },
        ownerId,
      );

      expect(result.rowsAffected).toBe(1);
      const updated = await db.getDeclarationById(draftId, ownerId);
      expect(updated).not.toBeNull();
      expect(updated?.department_code).toBe('CHIR');
      expect(updated?.notes).toBe('Note actualisée par le propriétaire');
      expect(updated?.circumstances).toBe('Rangement plateau');
      expect(updated?.status).toBe('draft');
    });

    it('rejects missing, invalid, or unknown requestingUserId without mutating DB or leaking IDs', async () => {
      const db = getDatabase();
      const ownerId = useDemoRoleStore.getState().activeContext.userId!;

      const draftId = await db.createDraft(
        {
          declared_by_user_id: ownerId,
          incident_date: '2026-03-10',
          incident_type: 'percutaneous_exposure',
          notes: 'Texte protégé',
        },
        ownerId,
      );

      const invalidCallers: Array<number | null | undefined> = [
        undefined,
        null,
        0,
        -42,
        1.5,
        Number.NaN,
        Number.POSITIVE_INFINITY,
        Number.MAX_SAFE_INTEGER + 1,
        '1' as unknown as number,
        999999,
      ];

      const users = await db.listDemoUsers();
      const adminReviewer = users.find((u) => u.role === 'admin_reviewer')!;
      const initialAdminNotifCount = await db.getUnreadNotificationCount(adminReviewer.id);
      const initialAudits = await db.listAuditEvents(100);

      // Direct single-argument invocation without requestingUserId must fail closed
      const submitWithoutIdentity = (id: number) =>
        (
          db as unknown as {
            submitDeclaration: (id: number) => Promise<unknown>;
          }
        ).submitDeclaration(id);
      let omittedSubmitErr: Error | undefined;
      try {
        await submitWithoutIdentity(draftId);
      } catch (err) {
        omittedSubmitErr = err as Error;
      }
      expect(omittedSubmitErr).toBeInstanceOf(Error);
      expect(omittedSubmitErr!.message.toLowerCase()).toContain('unauthorized');
      expect(omittedSubmitErr!.message).not.toContain(String(draftId));
      expect(omittedSubmitErr!.message).not.toContain(String(ownerId));

      for (const caller of invalidCallers) {
        let caughtError: Error | undefined;
        try {
          await db.updateDraft(
            draftId,
            { notes: 'Modification illégitime' },
            caller as number,
          );
        } catch (err) {
          caughtError = err as Error;
        }
        expect(caughtError).toBeInstanceOf(Error);
        expect(caughtError!.message).not.toContain(String(draftId));
        if (caller !== undefined && caller !== null) {
          expect(caughtError!.message).not.toContain(String(caller));
        }

        let submitError: Error | undefined;
        try {
          await db.submitDeclaration(draftId, caller as number);
        } catch (err) {
          submitError = err as Error;
        }
        expect(submitError).toBeInstanceOf(Error);
        expect(submitError!.message.toLowerCase()).toContain('unauthorized');
        expect(submitError!.message).not.toContain(String(draftId));
        if (caller !== undefined && caller !== null) {
          expect(submitError!.message).not.toContain(String(caller));
        }
      }

      expect(await db.getUnreadNotificationCount(adminReviewer.id)).toBe(initialAdminNotifCount);
      expect(await db.listAuditEvents(100)).toEqual(initialAudits);

      const intact = await db.getDeclarationById(draftId, ownerId);
      expect(intact?.notes).toBe('Texte protégé');
      expect(intact?.status).toBe('draft');
    });

    it('blocks all non-declarant roles from submitting drafts and produces zero side effects', async () => {
      const db = getDatabase();
      const users = await db.listDemoUsers();
      const owner = users.find((u) => u.role === 'exposed_professional')!;
      const adminReviewer = users.find((u) => u.role === 'admin_reviewer')!;
      const draftId = await db.createDraft(
        {
          declared_by_user_id: owner.id,
          incident_date: '2026-03-11',
          incident_type: 'percutaneous_exposure',
          notes: 'En attente de validation propriétaire',
        },
        owner.id,
      );

      const initialAdminNotifs = await db.getUnreadNotificationCount(adminReviewer.id);
      const initialAudits = await db.listAuditEvents(100);
      const insertNotifSpy = jest.spyOn(db, 'insertNotification');

      const nonDeclarantRoles = AES_GUARDIAN_ROLES.filter(
        (role) => role !== 'exposed_professional',
      );
      for (const role of nonDeclarantRoles) {
        const actor = users.find((u) => u.role === role)!;
        let submitErr: Error | undefined;
        try {
          await db.submitDeclaration(draftId, actor.id);
        } catch (err) {
          submitErr = err as Error;
        }
        expect(submitErr).toBeInstanceOf(Error);
        expect(submitErr!.message.toLowerCase()).toContain('unauthorized');
        expect(submitErr!.message).not.toContain(String(draftId));
        expect(submitErr!.message).not.toContain(String(actor.id));
      }

      // Missing declaration ID must also fail safely without leaking IDs
      const missingId = 918273;
      let missingErr: Error | undefined;
      try {
        await db.submitDeclaration(missingId, owner.id);
      } catch (err) {
        missingErr = err as Error;
      }
      expect(missingErr).toBeInstanceOf(Error);
      expect(missingErr!.message).not.toContain(String(missingId));
      expect(missingErr!.message).not.toContain(String(owner.id));

      expect(insertNotifSpy).not.toHaveBeenCalled();
      expect(await db.getUnreadNotificationCount(adminReviewer.id)).toBe(initialAdminNotifs);
      expect(await db.listAuditEvents(100)).toEqual(initialAudits);

      // Owner can still submit their valid draft cleanly afterward
      const res = await db.submitDeclaration(draftId, owner.id);
      expect(res.rowsAffected).toBe(1);
      const submitted = await db.getDeclarationById(draftId, owner.id);
      expect(submitted?.status).toBe('submitted');
      expect(await db.getUnreadNotificationCount(adminReviewer.id)).toBe(initialAdminNotifs + 1);
    });

    it('rejects concurrent ownership or status changes inside submitDeclaration with zero notification side effects', async () => {
      const db = getDatabase();
      const users = await db.listDemoUsers();
      const owner = users.find((u) => u.role === 'exposed_professional')!;
      const adminReviewer = users.find((u) => u.role === 'admin_reviewer')!;
      const otherExposedId = await db.insertDemoUser({
        username: 'prof.demo.concurrent.owner',
        display_name: 'Autre Professionnel Concurrent',
        role: 'exposed_professional',
      });

      // Scenario 1: Status transitions away from draft mid-transaction
      const raceStatusDraftId = await db.createDraft(
        {
          declared_by_user_id: owner.id,
          incident_date: '2026-03-16',
          incident_type: 'percutaneous_exposure',
        },
        owner.id,
      );
      const initialAdminNotifs = await db.getUnreadNotificationCount(adminReviewer.id);
      const insertNotifSpy = jest.spyOn(db, 'insertNotification');
      const internalDb = db as unknown as {
        getRecipientUserIdByRole: (role: string, tx?: unknown) => Promise<number>;
      };
      const realGetRecipient = internalDb.getRecipientUserIdByRole.bind(db);

      jest
        .spyOn(internalDb, 'getRecipientUserIdByRole')
        .mockImplementationOnce(async (role, tx) => {
          await db.execute(
            `UPDATE aes_declarations SET status = 'submitted' WHERE id = ?`,
            [raceStatusDraftId],
          );
          return realGetRecipient(role, tx);
        });

      await expect(db.submitDeclaration(raceStatusDraftId, owner.id)).rejects.toThrow(
        /cannot submit declaration/i,
      );
      expect(insertNotifSpy).not.toHaveBeenCalled();
      expect(await db.getUnreadNotificationCount(adminReviewer.id)).toBe(initialAdminNotifs);

      // Scenario 2: Ownership changes mid-transaction before UPDATE executes
      const raceOwnerDraftId = await db.createDraft(
        {
          declared_by_user_id: owner.id,
          incident_date: '2026-03-17',
          incident_type: 'mucocutaneous_exposure',
        },
        owner.id,
      );
      jest
        .spyOn(internalDb, 'getRecipientUserIdByRole')
        .mockImplementationOnce(async (role, tx) => {
          await db.execute(
            `UPDATE aes_declarations SET declared_by_user_id = ? WHERE id = ?`,
            [otherExposedId, raceOwnerDraftId],
          );
          return realGetRecipient(role, tx);
        });

      await expect(db.submitDeclaration(raceOwnerDraftId, owner.id)).rejects.toThrow(
        /cannot submit declaration/i,
      );
      expect(insertNotifSpy).not.toHaveBeenCalled();
      const rolledBackOwner = await db.getDeclarationById(raceOwnerDraftId, owner.id);
      expect(rolledBackOwner?.status).toBe('draft');
      expect(await db.getUnreadNotificationCount(adminReviewer.id)).toBe(initialAdminNotifs);

      // Scenario 3: Stale pre-transaction ownership read when persisted row already belongs to another user
      const staleDraftId = await db.createDraft(
        {
          declared_by_user_id: otherExposedId,
          incident_date: '2026-03-18',
          incident_type: 'other',
        },
        otherExposedId,
      );
      const internalReadDb = db as unknown as {
        getDeclarationByIdInternal: (id: number) => Promise<{
          declared_by_user_id: number;
          status: string;
          reference_number: string;
        } | null>;
      };
      const realGetInternal = internalReadDb.getDeclarationByIdInternal.bind(db);
      jest.spyOn(internalReadDb, 'getDeclarationByIdInternal').mockImplementationOnce(async (id) => {
        const actual = await realGetInternal(id);
        return actual ? { ...actual, declared_by_user_id: owner.id } : null;
      });

      await expect(db.submitDeclaration(staleDraftId, owner.id)).rejects.toThrow(
        /cannot submit declaration/i,
      );
      expect(insertNotifSpy).not.toHaveBeenCalled();
      const untouchedForeign = await db.getDeclarationById(staleDraftId, otherExposedId);
      expect(untouchedForeign?.status).toBe('draft');
      expect(await db.getUnreadNotificationCount(adminReviewer.id)).toBe(initialAdminNotifs);
    });

    it('blocks another exposed_professional from updating or submitting someone else’s draft', async () => {
      const db = getDatabase();
      const ownerId = useDemoRoleStore.getState().activeContext.userId!;
      const otherExposedId = await db.insertDemoUser({
        username: 'prof.demo.expose2',
        display_name: 'Autre Professionnel (Démo)',
        role: 'exposed_professional',
      });

      const draftId = await db.createDraft(
        {
          declared_by_user_id: ownerId,
          incident_date: '2026-03-12',
          incident_type: 'mucocutaneous_exposure',
          department_code: 'REA',
          notes: 'Contenu confidentiel',
        },
        ownerId,
      );

      let updateErr: Error | undefined;
      try {
        await db.updateDraft(draftId, { department_code: 'HACK' }, otherExposedId);
      } catch (err) {
        updateErr = err as Error;
      }
      expect(updateErr).toBeInstanceOf(Error);
      expect(updateErr!.message.toLowerCase()).toContain('unauthorized');
      expect(updateErr!.message).not.toContain(String(draftId));
      expect(updateErr!.message).not.toContain(String(ownerId));
      expect(updateErr!.message).not.toContain(String(otherExposedId));

      await expect(db.submitDeclaration(draftId, otherExposedId)).rejects.toThrow(
        /unauthorized/i,
      );

      const intact = await db.getDeclarationById(draftId, ownerId);
      expect(intact?.department_code).toBe('REA');
      expect(intact?.notes).toBe('Contenu confidentiel');
      expect(intact?.status).toBe('draft');
    });

    it('blocks all non-declarant roles from updating drafts even when supplying the draft ID', async () => {
      const db = getDatabase();
      const users = await db.listDemoUsers();
      const owner = users.find((u) => u.role === 'exposed_professional')!;

      const draftId = await db.createDraft(
        {
          declared_by_user_id: owner.id,
          incident_date: '2026-03-14',
          incident_type: 'other',
          notes: 'Privé',
        },
        owner.id,
      );

      const nonDeclarantRoles = AES_GUARDIAN_ROLES.filter(
        (role) => role !== 'exposed_professional',
      );
      expect(nonDeclarantRoles.length).toBe(4);

      for (const role of nonDeclarantRoles) {
        const actor = users.find((u) => u.role === role)!;
        expect(actor).toBeDefined();

        await expect(
          db.updateDraft(draftId, { notes: `Modifié par ${role}` }, actor.id),
        ).rejects.toThrow(/unauthorized/i);
      }

      const intact = await db.getDeclarationById(draftId, owner.id);
      expect(intact?.notes).toBe('Privé');
    });

    it('fails safely on missing draft or non-draft statuses (submitted, under_review) without ID leakage', async () => {
      const db = getDatabase();
      const users = await db.listDemoUsers();
      const owner = users.find((u) => u.role === 'exposed_professional')!;
      const reviewer = users.find((u) => u.role === 'admin_reviewer')!;

      // Missing record
      const missingId = 876543;
      let missingErr: Error | undefined;
      try {
        await db.updateDraft(missingId, { notes: 'Inexistant' }, owner.id);
      } catch (err) {
        missingErr = err as Error;
      }
      expect(missingErr).toBeInstanceOf(Error);
      expect(missingErr!.message).not.toContain(String(missingId));
      expect(missingErr!.message).not.toContain(String(owner.id));

      // Submitted record
      const draftId = await db.createDraft(
        {
          declared_by_user_id: owner.id,
          incident_date: '2026-03-15',
          incident_type: 'percutaneous_exposure',
          notes: 'Avant soumission',
        },
        owner.id,
      );
      await db.submitDeclaration(draftId, owner.id);

      let submittedErr: Error | undefined;
      try {
        await db.updateDraft(draftId, { notes: 'Après soumission' }, owner.id);
      } catch (err) {
        submittedErr = err as Error;
      }
      expect(submittedErr).toBeInstanceOf(Error);
      expect(submittedErr!.message).toContain('cannot be edited');
      expect(submittedErr!.message).not.toContain(String(draftId));
      expect(submittedErr!.message).not.toContain(String(owner.id));
      await expect(db.submitDeclaration(draftId, owner.id)).rejects.toThrow(/cannot submit/i);

      // Under review record
      await db.createAdministrativeReview({
        declaration_id: draftId,
        reviewer_user_id: reviewer.id,
        outcome: 'acknowledged',
        comments: 'Reçu',
      });
      let reviewErr: Error | undefined;
      try {
        await db.updateDraft(draftId, { notes: 'Pendant examen' }, owner.id);
      } catch (err) {
        reviewErr = err as Error;
      }
      expect(reviewErr).toBeInstanceOf(Error);
      expect(reviewErr!.message).toContain('cannot be edited');
      expect(reviewErr!.message).not.toContain(String(draftId));
      await expect(db.submitDeclaration(draftId, owner.id)).rejects.toThrow(/cannot submit/i);

      // Correction requested record must also remain uneditable/non-submittable via draft endpoints
      await db.createAdministrativeReview({
        declaration_id: draftId,
        reviewer_user_id: reviewer.id,
        outcome: 'correction_requested',
        correction_reason: 'Préciser le service',
      });
      await expect(
        db.updateDraft(draftId, { notes: 'Contournement correction' }, owner.id),
      ).rejects.toThrow('cannot be edited');
      await expect(db.submitDeclaration(draftId, owner.id)).rejects.toThrow(/cannot submit/i);

      // Foreign caller must not even learn draft status via updateDraft or submitDeclaration
      await expect(
        db.updateDraft(draftId, { notes: 'Autre' }, reviewer.id),
      ).rejects.toThrow(/unauthorized/i);
      await expect(db.submitDeclaration(draftId, reviewer.id)).rejects.toThrow(/unauthorized/i);

      const finalDecl = await db.getDeclarationById(draftId, owner.id);
      expect(finalDecl?.notes).toBe('Avant soumission');
      expect(finalDecl?.status).toBe('correction_requested');
    });
  });

  describe('Batch C (Wave 3C): Draft Creation Ownership & Authorization Enforcement (SQLite Boundary)', () => {
    it('allows exposed_professional to create drafts with derived owner identity, defaults, and full lifecycle continuity', async () => {
      const db = getDatabase();
      const users = await db.listDemoUsers();
      const owner = users.find((u) => u.role === 'exposed_professional')!;

      // Explicit matching payload owner
      const explicitDraftId = await db.createDraft(
        {
          declared_by_user_id: owner.id,
          incident_date: '2026-03-20',
          incident_type: 'percutaneous_exposure',
          department_code: 'URG',
        },
        owner.id,
      );
      const explicitDecl = await db.getDeclarationById(explicitDraftId, owner.id);
      expect(explicitDecl).not.toBeNull();
      expect(explicitDecl!.declared_by_user_id).toBe(owner.id);
      expect(explicitDecl!.status).toBe('draft');
      expect(explicitDecl!.reference_number).toMatch(/^AES-\d{4}-\d{6}$/);
      expect(explicitDecl!.incident_date).toBe('2026-03-20');
      expect(explicitDecl!.incident_type).toBe('percutaneous_exposure');
      expect(explicitDecl!.department_code).toBe('URG');
      expect(explicitDecl!.circumstances).toBeNull();

      // Omitted payload owner derives owner strictly from validated caller
      const derivedDraftId = await db.createDraft(
        {
          incident_date: '2026-03-21',
          incident_type: 'mucocutaneous_exposure',
          notes: 'Propriétaire dérivé du contexte authentifié',
        },
        owner.id,
      );
      const derivedDecl = await db.getDeclarationById(derivedDraftId, owner.id);
      expect(derivedDecl).not.toBeNull();
      expect(derivedDecl!.declared_by_user_id).toBe(owner.id);
      expect(derivedDecl!.status).toBe('draft');
      expect(derivedDecl!.notes).toBe('Propriétaire dérivé du contexte authentifié');

      // Subsequent update + submit succeeds for the validated owner
      await db.updateDraft(derivedDraftId, { department_code: 'REA' }, owner.id);
      const submitRes = await db.submitDeclaration(derivedDraftId, owner.id);
      expect(submitRes.rowsAffected).toBe(1);
    });

    it('rejects omitted, undefined, null, malformed, unsafe, and unknown caller identities with zero side effects', async () => {
      const db = getDatabase();
      const users = await db.listDemoUsers();
      const owner = users.find((u) => u.role === 'exposed_professional')!;

      const countDeclarations = async () => {
        const res = await db.query<{ cnt: number }>('SELECT COUNT(*) AS cnt FROM aes_declarations');
        return Number(res.rows[0]?.cnt ?? 0);
      };
      const countNotifications = async () => {
        const res = await db.query<{ cnt: number }>(
          'SELECT COUNT(*) AS cnt FROM in_app_notifications',
        );
        return Number(res.rows[0]?.cnt ?? 0);
      };

      const initialDecls = await countDeclarations();
      const initialNotifs = await countNotifications();
      const initialAudits = await db.listAuditEvents(100);

      // Single-argument call omitting requestingUserId
      const createWithoutIdentity = (input: {
        declared_by_user_id?: number;
        incident_date: string;
        incident_type: 'percutaneous_exposure';
      }) =>
        (
          db as unknown as {
            createDraft: (input: {
              declared_by_user_id?: number;
              incident_date: string;
              incident_type: 'percutaneous_exposure';
            }) => Promise<number>;
          }
        ).createDraft(input);

      let omittedErr: Error | undefined;
      try {
        await createWithoutIdentity({
          declared_by_user_id: owner.id,
          incident_date: '2026-03-22',
          incident_type: 'percutaneous_exposure',
        });
      } catch (err) {
        omittedErr = err as Error;
      }
      expect(omittedErr).toBeInstanceOf(Error);
      expect(omittedErr!.message.toLowerCase()).toContain('unauthorized');
      expect(omittedErr!.message).not.toContain(String(owner.id));

      const invalidCallers: unknown[] = [
        undefined,
        null,
        0,
        -1,
        -42,
        1.5,
        Number.NaN,
        Number.POSITIVE_INFINITY,
        Number.NEGATIVE_INFINITY,
        Number.MAX_SAFE_INTEGER + 1,
        '1',
        999999,
      ];

      for (const caller of invalidCallers) {
        let caught: Error | undefined;
        try {
          await db.createDraft(
            {
              declared_by_user_id: owner.id,
              incident_date: '2026-03-22',
              incident_type: 'percutaneous_exposure',
            },
            caller as number,
          );
        } catch (err) {
          caught = err as Error;
        }
        expect(caught).toBeInstanceOf(Error);
        expect(caught!.message.toLowerCase()).toContain('unauthorized');
        expect(caught!.message).not.toContain(String(owner.id));
        if (typeof caller === 'number' && Number.isFinite(caller)) {
          expect(caught!.message).not.toContain(String(caller));
        }
      }

      expect(await countDeclarations()).toBe(initialDecls);
      expect(await countNotifications()).toBe(initialNotifs);
      expect(await db.listAuditEvents(100)).toEqual(initialAudits);
    });

    it('rejects non-declarant roles and mismatched payload owners without DB side effects or ID leakage', async () => {
      const db = getDatabase();
      const users = await db.listDemoUsers();
      const owner = users.find((u) => u.role === 'exposed_professional')!;
      const otherExposedId = await db.insertDemoUser({
        username: 'prof.demo.create.other',
        display_name: 'Autre Professionnel Création',
        role: 'exposed_professional',
      });

      const countDeclarations = async () => {
        const res = await db.query<{ cnt: number }>('SELECT COUNT(*) AS cnt FROM aes_declarations');
        return Number(res.rows[0]?.cnt ?? 0);
      };
      const countNotifications = async () => {
        const res = await db.query<{ cnt: number }>(
          'SELECT COUNT(*) AS cnt FROM in_app_notifications',
        );
        return Number(res.rows[0]?.cnt ?? 0);
      };

      const initialDecls = await countDeclarations();
      const initialNotifs = await countNotifications();
      const initialAudits = await db.listAuditEvents(100);

      const nonDeclarantRoles = AES_GUARDIAN_ROLES.filter(
        (role) => role !== 'exposed_professional',
      );
      expect(nonDeclarantRoles.length).toBe(4);

      for (const role of nonDeclarantRoles) {
        const actor = users.find((u) => u.role === role)!;
        for (const payloadOwner of [undefined, actor.id, owner.id]) {
          let roleErr: Error | undefined;
          try {
            await db.createDraft(
              {
                ...(payloadOwner !== undefined ? { declared_by_user_id: payloadOwner } : {}),
                incident_date: '2026-03-23',
                incident_type: 'other',
              },
              actor.id,
            );
          } catch (err) {
            roleErr = err as Error;
          }
          expect(roleErr).toBeInstanceOf(Error);
          expect(roleErr!.message.toLowerCase()).toContain('unauthorized');
          expect(roleErr!.message).not.toContain(String(actor.id));
          expect(roleErr!.message).not.toContain(String(owner.id));
        }
      }

      // Mismatched payload owner supplied by an otherwise valid exposed_professional
      let mismatchErr: Error | undefined;
      try {
        await db.createDraft(
          {
            declared_by_user_id: otherExposedId,
            incident_date: '2026-03-24',
            incident_type: 'percutaneous_exposure',
          },
          owner.id,
        );
      } catch (err) {
        mismatchErr = err as Error;
      }
      expect(mismatchErr).toBeInstanceOf(Error);
      expect(mismatchErr!.message.toLowerCase()).toContain('unauthorized');
      expect(mismatchErr!.message).not.toContain(String(owner.id));
      expect(mismatchErr!.message).not.toContain(String(otherExposedId));

      await expect(
        db.createDraft(
          {
            declared_by_user_id: null as unknown as number,
            incident_date: '2026-03-24',
            incident_type: 'percutaneous_exposure',
          },
          owner.id,
        ),
      ).rejects.toThrow(/unauthorized/i);

      // Existing incident_type validation remains enforced for valid callers
      await expect(
        db.createDraft(
          {
            incident_date: '2026-03-24',
            incident_type: 'invalid_incident_type' as never,
          },
          owner.id,
        ),
      ).rejects.toThrow('invalid incident_type');

      expect(await countDeclarations()).toBe(initialDecls);
      expect(await countNotifications()).toBe(initialNotifs);
      expect(await db.listAuditEvents(100)).toEqual(initialAudits);
    });
  });

  describe('Batch A: DeclarationFormScreen Draft Continuity & Race Protection', () => {
    it('does not create phantom drafts on mount or idle blur, and distinguishes new vs existing drafts', async () => {
      const db = getDatabase();
      const userId = useDemoRoleStore.getState().activeContext.userId!;
      const createDraftSpy = jest.spyOn(db, 'createDraft');

      const screen = renderForm();
      await waitFor(() => {
        expect(screen.getByText(t('form.title.new', 'fr'))).toBeTruthy();
      });

      // Blur while untouched should NOT create an empty draft in SQLite
      mockIsFocused = false;
      screen.rerender(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>,
      );

      await act(async () => {
        await Promise.resolve();
      });
      expect(createDraftSpy).not.toHaveBeenCalled();

      const existingId = await db.createDraft({
        declared_by_user_id: userId,
        incident_date: '2025-11-20',
        incident_type: 'mucocutaneous_exposure',
        department_code: 'PED',
        notes: 'Brouillon existant',
      }, userId);

      screen.unmount();

      // Reopen existing draft
      mockIsFocused = true;
      mockRouteParams = { declarationId: existingId };
      const editScreen = renderForm();
      await waitFor(() => {
        expect(editScreen.getByText(t('form.title.edit', 'fr'))).toBeTruthy();
        expect(editScreen.getByTestId('declaration-incident-date-input').props.value).toBe(
          '2025-11-20',
        );
        expect(editScreen.getByTestId('declaration-department-code-input').props.value).toBe('PED');
        expect(editScreen.getByTestId('declaration-notes-input').props.value).toBe(
          'Brouillon existant',
        );
      });
    });

    it('preserves wizard step & unsaved fields across tab focus switches and flushes valid edits to SQLite', async () => {
      const db = getDatabase();
      const userId = useDemoRoleStore.getState().activeContext.userId!;

      const screen = renderForm();
      await waitFor(() => {
        expect(screen.getByTestId('declaration-step-1')).toBeTruthy();
      });

      fireEvent.changeText(screen.getByTestId('declaration-incident-date-input'), '2024-02-29');
      fireEvent.changeText(screen.getByTestId('declaration-department-code-input'), 'URG-TAB');
      fireEvent.changeText(screen.getByTestId('declaration-notes-input'), 'Note étape 1');

      await act(async () => {
        fireEvent.press(screen.getByTestId('declaration-next-step-button'));
      });
      await waitFor(() => {
        expect(screen.getByTestId('declaration-step-2')).toBeTruthy();
      });

      fireEvent.press(screen.getByTestId('incident-type-mucocutaneous_exposure'));
      await act(async () => {
        fireEvent.press(screen.getByTestId('declaration-next-step-button'));
      });
      await waitFor(() => {
        expect(screen.getByTestId('declaration-step-3')).toBeTruthy();
      });

      fireEvent.changeText(
        screen.getByTestId('declaration-circumstances-input'),
        'Projection lors du rinçage',
      );

      // Leave tab (focus loss) before tapping Next/Save
      mockIsFocused = false;
      await act(async () => {
        screen.rerender(
          <ThemeProvider>
            <DeclarationFormScreen />
          </ThemeProvider>,
        );
      });

      await waitFor(async () => {
        const decls = await db.getDeclarations({ requestingUserId: userId, userId });
        expect(decls.length).toBe(1);
        expect(decls[0].incident_date).toBe('2024-02-29');
        expect(decls[0].department_code).toBe('URG-TAB');
        expect(decls[0].notes).toBe('Note étape 1');
        expect(decls[0].incident_type).toBe('mucocutaneous_exposure');
        expect(decls[0].circumstances).toBe('Projection lors du rinçage');
        expect(decls[0].status).toBe('draft');
      });

      // Return to tab (focus regained) — must stay on Step 3 with edits intact
      mockIsFocused = true;
      await act(async () => {
        screen.rerender(
          <ThemeProvider>
            <DeclarationFormScreen />
          </ThemeProvider>,
        );
      });

      expect(screen.getByTestId('declaration-step-3')).toBeTruthy();
      expect(screen.getByTestId('declaration-circumstances-input').props.value).toBe(
        'Projection lors du rinçage',
      );
    });

    it('preserves invalid partial date input across tab blur without writing invalid dates to SQLite', async () => {
      const db = getDatabase();
      const createDraftSpy = jest.spyOn(db, 'createDraft');

      const screen = renderForm();
      await waitFor(() => {
        expect(screen.getByTestId('declaration-step-1')).toBeTruthy();
      });

      fireEvent.changeText(screen.getByTestId('declaration-incident-date-input'), '2026-02-31');

      mockIsFocused = false;
      await act(async () => {
        screen.rerender(
          <ThemeProvider>
            <DeclarationFormScreen />
          </ThemeProvider>,
        );
      });

      expect(createDraftSpy).not.toHaveBeenCalled();

      mockIsFocused = true;
      await act(async () => {
        screen.rerender(
          <ThemeProvider>
            <DeclarationFormScreen />
          </ThemeProvider>,
        );
      });

      expect(screen.getByTestId('declaration-incident-date-input').props.value).toBe('2026-02-31');
    });

    it('restores persisted edits when reopening an existing draft after unmount/remount', async () => {
      const db = getDatabase();
      const userId = useDemoRoleStore.getState().activeContext.userId!;
      const draftId = await db.createDraft({
        declared_by_user_id: userId,
        incident_date: '2026-02-10',
        incident_type: 'percutaneous_exposure',
        department_code: 'CHIR-1',
        notes: 'Initial',
      }, userId);

      mockRouteParams = { declarationId: draftId };
      const firstMount = renderForm();
      await waitFor(() => {
        expect(firstMount.getByTestId('declaration-department-code-input').props.value).toBe(
          'CHIR-1',
        );
      });

      fireEvent.changeText(firstMount.getByTestId('declaration-department-code-input'), 'CHIR-2');
      fireEvent.changeText(firstMount.getByTestId('declaration-notes-input'), 'Note reprise');

      await act(async () => {
        fireEvent.press(firstMount.getByTestId('declaration-back-button'));
      });
      expect(mockGoBack).toHaveBeenCalledTimes(1);

      firstMount.unmount();

      // Reopen the same draft on a fresh mount and mount a separate new declaration
      const reopened = renderForm();
      await waitFor(() => {
        expect(reopened.getByTestId('declaration-department-code-input').props.value).toBe(
          'CHIR-2',
        );
        expect(reopened.getByTestId('declaration-notes-input').props.value).toBe('Note reprise');
      });
      reopened.unmount();

      // Opening without declarationId starts a distinct clean new declaration
      mockRouteParams = {};
      const freshNew = renderForm();
      await waitFor(() => {
        expect(freshNew.getByTestId('declaration-department-code-input').props.value).toBe('');
        expect(freshNew.getByTestId('declaration-notes-input').props.value).toBe('');
      });
    });

    it('does not overwrite unsaved edits when switching locales mid-draft', async () => {
      const db = getDatabase();
      const userId = useDemoRoleStore.getState().activeContext.userId!;
      const draftId = await db.createDraft({
        declared_by_user_id: userId,
        incident_date: '2026-01-18',
        incident_type: 'percutaneous_exposure',
        department_code: 'OLD_DEPT',
        notes: 'Ancienne note DB',
      }, userId);
      const getByIdSpy = jest.spyOn(db, 'getDeclarationById');

      mockRouteParams = { declarationId: draftId };
      const screen = renderForm();
      await waitFor(() => {
        expect(screen.getByTestId('declaration-department-code-input').props.value).toBe(
          'OLD_DEPT',
        );
      });
      expect(getByIdSpy).toHaveBeenCalledTimes(1);

      fireEvent.changeText(screen.getByTestId('declaration-department-code-input'), 'UNSAVED_DEPT');
      fireEvent.changeText(screen.getByTestId('declaration-notes-input'), 'Texte non enregistré');

      act(() => setLocale('en'));
      expect(screen.getByTestId('declaration-department-code-input').props.value).toBe(
        'UNSAVED_DEPT',
      );
      expect(screen.getByTestId('declaration-notes-input').props.value).toBe(
        'Texte non enregistré',
      );

      act(() => setLocale('ar'));
      expect(screen.getByTestId('declaration-department-code-input').props.value).toBe(
        'UNSAVED_DEPT',
      );
      expect(getByIdSpy).toHaveBeenCalledTimes(1);
    });

    it('prevents out-of-order async draft hydration from overwriting newer declaration or user edits', async () => {
      const db = getDatabase();
      const userId = useDemoRoleStore.getState().activeContext.userId!;
      const draftA = await db.createDraft({
        declared_by_user_id: userId,
        incident_date: '2026-01-05',
        incident_type: 'percutaneous_exposure',
        department_code: 'DEPT-A',
      }, userId);
      const draftB = await db.createDraft({
        declared_by_user_id: userId,
        incident_date: '2026-01-06',
        incident_type: 'mucocutaneous_exposure',
        department_code: 'DEPT-B',
      }, userId);

      const realGetById = db.getDeclarationById.bind(db);
      const deferredA = createDeferred<Awaited<ReturnType<typeof realGetById>>>();
      const deferredB = createDeferred<Awaited<ReturnType<typeof realGetById>>>();

      jest.spyOn(db, 'getDeclarationById').mockImplementation(async (id, reqId) => {
        if (id === draftA) return deferredA.promise;
        if (id === draftB) return deferredB.promise;
        return realGetById(id, reqId);
      });

      mockRouteParams = { declarationId: draftA };
      const screen = renderForm();
      expect(screen.getByTestId('declaration-form-loading')).toBeTruthy();

      // Switch to draft B while draft A is still hydrating
      mockRouteParams = { declarationId: draftB };
      screen.rerender(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>,
      );

      const recordB = await realGetById(draftB, userId);
      const recordA = await realGetById(draftA, userId);

      // Resolve B first, then resolve stale A afterwards
      await act(async () => {
        deferredB.resolve(recordB);
      });
      await waitFor(() => {
        expect(screen.getByTestId('declaration-department-code-input').props.value).toBe('DEPT-B');
      });

      await act(async () => {
        deferredA.resolve(recordA);
      });

      // Stale hydration of A must NEVER overwrite B
      expect(screen.getByTestId('declaration-department-code-input').props.value).toBe('DEPT-B');
      expect(screen.getByTestId('declaration-incident-date-input').props.value).toBe('2026-01-06');
    });

    it('prevents background focus re-verification from overwriting newer local edits made mid-flight', async () => {
      const db = getDatabase();
      const userId = useDemoRoleStore.getState().activeContext.userId!;
      const draftId = await db.createDraft({
        declared_by_user_id: userId,
        incident_date: '2026-02-01',
        incident_type: 'percutaneous_exposure',
        department_code: 'DB_OLD',
      }, userId);

      const realGetById = db.getDeclarationById.bind(db);
      let callCount = 0;
      const focusReturnDeferred = createDeferred<Awaited<ReturnType<typeof realGetById>>>();

      jest.spyOn(db, 'getDeclarationById').mockImplementation(async (id, reqId) => {
        callCount += 1;
        if (callCount === 2) {
          return focusReturnDeferred.promise;
        }
        return realGetById(id, reqId);
      });

      mockRouteParams = { declarationId: draftId };
      const screen = renderForm();
      await waitFor(() => {
        expect(screen.getByTestId('declaration-department-code-input').props.value).toBe('DB_OLD');
      });

      // Blur then immediately focus back (kicking off slow focus-return verify call #2)
      mockIsFocused = false;
      screen.rerender(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>,
      );

      mockIsFocused = true;
      screen.rerender(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>,
      );

      // User makes a newer edit while focus-return read is still pending
      fireEvent.changeText(screen.getByTestId('declaration-department-code-input'), 'LOCAL_NEWER');

      const staleRecord = await realGetById(draftId, userId);
      await act(async () => {
        focusReturnDeferred.resolve(staleRecord);
      });

      expect(screen.getByTestId('declaration-department-code-input').props.value).toBe(
        'LOCAL_NEWER',
      );
    });

    it('serializes concurrent autosave with newer edits and avoids duplicate draft creation', async () => {
      const db = getDatabase();
      const userId = useDemoRoleStore.getState().activeContext.userId!;
      const realCreateDraft = db.createDraft.bind(db);
      const createDeferredGate = createDeferred<number>();
      let createCalls = 0;

      const createDraftSpy = jest
        .spyOn(db, 'createDraft')
        .mockImplementation(async (input, reqUserId) => {
          createCalls += 1;
          const id = await realCreateDraft(input, reqUserId);
          if (createCalls === 1) {
            await createDeferredGate.promise;
            return id;
          }
          return id;
        });

      const screen = renderForm();
      await waitFor(() => {
        expect(screen.getByTestId('declaration-step-1')).toBeTruthy();
      });

      fireEvent.changeText(screen.getByTestId('declaration-department-code-input'), 'DEPT-1');
      fireEvent.changeText(screen.getByTestId('declaration-notes-input'), 'Version 1');

      // Blur triggers silent createDraft("Version 1") which pauses inside mock
      mockIsFocused = false;
      screen.rerender(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>,
      );

      await waitFor(() => {
        expect(createDraftSpy).toHaveBeenCalledTimes(1);
      });

      // Return focus and edit notes to Version 2 while first createDraft is still in flight
      mockIsFocused = true;
      screen.rerender(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>,
      );
      fireEvent.changeText(screen.getByTestId('declaration-notes-input'), 'Version 2');

      // Release in-flight createDraft: serialize loop must follow up with updateDraft("Version 2")
      await act(async () => {
        createDeferredGate.resolve(1);
      });

      await waitFor(async () => {
        const list = await db.getDeclarations({ requestingUserId: userId, userId });
        expect(list.length).toBe(1);
        expect(list[0].notes).toBe('Version 2');
      });
      expect(createDraftSpy).toHaveBeenCalledTimes(1);
    });

    it('waits for in-flight autosave and flushes latest state before submitting, then resets local form state', async () => {
      const db = getDatabase();
      const userId = useDemoRoleStore.getState().activeContext.userId!;
      const draftId = await db.createDraft({
        declared_by_user_id: userId,
        incident_date: '2026-03-01',
        incident_type: 'percutaneous_exposure',
        department_code: 'URG',
        notes: 'Avant soumission',
      }, userId);

      const realUpdateDraft = db.updateDraft.bind(db);
      const blurUpdateGate = createDeferred<{ rowsAffected: number }>();
      let updateCount = 0;

      jest.spyOn(db, 'updateDraft').mockImplementation(async (id, updates, reqId) => {
        updateCount += 1;
        const res = await realUpdateDraft(id, updates, reqId);
        if (updateCount === 1) {
          await blurUpdateGate.promise;
        }
        return res;
      });

      mockRouteParams = { declarationId: draftId };
      const screen = renderForm();
      await waitFor(() => {
        expect(screen.getByTestId('declaration-step-1')).toBeTruthy();
      });

      // Edit department, blur to start in-flight updateDraft #1
      fireEvent.changeText(screen.getByTestId('declaration-department-code-input'), 'BLUR_VAL');
      mockIsFocused = false;
      screen.rerender(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>,
      );
      await waitFor(() => {
        expect(updateCount).toBe(1);
      });

      // Focus back, edit again, advance to Step 5? Wait: Next awaits persistDraft, so edit right
      // after advancing or test while #1 finishes: release #1 right after Next starts!
      mockIsFocused = true;
      screen.rerender(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>,
      );
      fireEvent.changeText(screen.getByTestId('declaration-department-code-input'), 'FINAL_DEPT');
      fireEvent.press(screen.getByTestId('declaration-next-step-button'));

      await act(async () => {
        blurUpdateGate.resolve({ rowsAffected: 1 });
      });

      for (const expectedStep of [
        'declaration-step-2',
        'declaration-step-3',
        'declaration-step-4',
        'declaration-step-5',
      ]) {
        await waitFor(() => {
          expect(screen.getByTestId(expectedStep)).toBeTruthy();
        });
        if (expectedStep !== 'declaration-step-5') {
          await act(async () => {
            fireEvent.press(screen.getByTestId('declaration-next-step-button'));
          });
        }
      }

      // Attest and submit
      fireEvent.press(screen.getByTestId('declaration-attestation-checkbox'));
      await act(async () => {
        fireEvent.press(screen.getByTestId('declaration-submit-button'));
      });

      await waitFor(() => {
        expect(mockReplace).toHaveBeenCalledWith(
          'submissionConfirmation',
          expect.objectContaining({ referenceNumber: expect.any(String) }),
        );
      });

      const persisted = await db.getDeclarationById(draftId, userId);
      expect(persisted?.status).toBe('submitted');
      expect(persisted?.department_code).toBe('FINAL_DEPT');

      // Because navigation.replace is mocked, the component stays mounted here; verify local form reset cleanly!
      expect(screen.getByTestId('declaration-step-1')).toBeTruthy();
      expect(screen.getByTestId('declaration-department-code-input').props.value).toBe('');
      expect(screen.getByTestId('declaration-notes-input').props.value).toBe('');
      expect(screen.getByTestId('declaration-incident-date-input').props.value).toBe(
        formatLocalIsoDate(),
      );
    });

    it('clears an active tab draft on focus return if it was submitted outside the form', async () => {
      const db = getDatabase();
      const userId = useDemoRoleStore.getState().activeContext.userId!;

      // Simulating declare tab (`mockRouteParams = {}`)
      const screen = renderForm();
      await waitFor(() => {
        expect(screen.getByTestId('declaration-step-1')).toBeTruthy();
      });

      fireEvent.changeText(screen.getByTestId('declaration-department-code-input'), 'EXT_TAB');
      await act(async () => {
        fireEvent.press(screen.getByTestId('declaration-next-step-button'));
      });
      await waitFor(() => {
        expect(screen.getByTestId('declaration-step-2')).toBeTruthy();
      });

      const drafts = await db.getDeclarations({ requestingUserId: userId, userId });
      expect(drafts.length).toBe(1);
      const tabDraftId = drafts[0].id;

      // Blur tab -> submit externally -> return focus
      mockIsFocused = false;
      screen.rerender(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>,
      );

      await db.submitDeclaration(tabDraftId, userId);

      mockIsFocused = true;
      await act(async () => {
        screen.rerender(
          <ThemeProvider>
            <DeclarationFormScreen />
          </ThemeProvider>,
        );
      });

      await waitFor(() => {
        expect(screen.getByTestId('declaration-step-1')).toBeTruthy();
        expect(screen.getByTestId('declaration-department-code-input').props.value).toBe('');
      });
    });

    it('aborts pending saves and shows unauthorized state if demo role changes mid-workflow', async () => {
      const db = getDatabase();
      const updateSpy = jest.spyOn(db, 'updateDraft');
      const createSpy = jest.spyOn(db, 'createDraft');

      const screen = renderForm();
      await waitFor(() => {
        expect(screen.getByTestId('declaration-step-1')).toBeTruthy();
      });

      fireEvent.changeText(screen.getByTestId('declaration-department-code-input'), 'ROLE_DROP');

      act(() => {
        useDemoRoleStore.getState().setRole('admin_reviewer');
      });

      await waitFor(() => {
        expect(screen.getByTestId('declaration-form-unauthorized')).toBeTruthy();
      });

      mockIsFocused = false;
      await act(async () => {
        screen.rerender(
          <ThemeProvider>
            <DeclarationFormScreen />
          </ThemeProvider>,
        );
      });

      expect(createSpy).not.toHaveBeenCalled();
      expect(updateSpy).not.toHaveBeenCalled();
    });

    it('preserves local draft edits if submission fails and displays a non-leaky alert', async () => {
      const db = getDatabase();
      const userId = useDemoRoleStore.getState().activeContext.userId!;
      const draftId = await db.createDraft({
        declared_by_user_id: userId,
        incident_date: '2026-03-05',
        incident_type: 'percutaneous_exposure',
        department_code: 'KEEP_ME',
      }, userId);

      jest
        .spyOn(db, 'submitDeclaration')
        .mockRejectedValueOnce(new Error(`Unauthorized internal failure ${draftId} user ${userId}`));

      mockRouteParams = { declarationId: draftId };
      const screen = renderForm();

      for (const expectedStep of [
        'declaration-step-1',
        'declaration-step-2',
        'declaration-step-3',
        'declaration-step-4',
        'declaration-step-5',
      ]) {
        await waitFor(() => {
          expect(screen.getByTestId(expectedStep)).toBeTruthy();
        });
        if (expectedStep !== 'declaration-step-5') {
          await act(async () => {
            fireEvent.press(screen.getByTestId('declaration-next-step-button'));
          });
        }
      }

      fireEvent.press(screen.getByTestId('declaration-attestation-checkbox'));
      await act(async () => {
        fireEvent.press(screen.getByTestId('declaration-submit-button'));
      });

      expect(mockReplace).not.toHaveBeenCalled();
      expect(Alert.alert).toHaveBeenCalledWith(
        t('error.submitFailed', 'fr'),
        t('form.unauthorized', 'fr'),
      );
      // Preserves Step 5 & entered department value
      expect(screen.getByTestId('declaration-step-5')).toBeTruthy();
      expect(screen.getByText('KEEP_ME')).toBeTruthy();
    });
  });
});
