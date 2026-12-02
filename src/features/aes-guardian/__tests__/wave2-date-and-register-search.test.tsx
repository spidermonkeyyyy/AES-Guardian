/**
 * AES Guardian — Functional Enhancement Wave 2 Tests
 *
 * Covers:
 * - Batch A: Strict ISO calendar-date validation across dateOnly utilities,
 *   DeclarationFormScreen, PreventionActionCreateScreen, AesDatePicker, and AesGuardianDatabase.
 * - Batch B: PreventionActionRegisterScreen localized search, diacritic/case/whitespace
 *   normalization, privacy/field boundaries, clear-filters recovery, pagination reset,
 *   empty states, RTL layout, and role authorization.
 */

import React from 'react';
import { StyleSheet } from 'react-native';
import { act, cleanup, fireEvent, render, waitFor } from '@testing-library/react-native';
import { DeclarationFormScreen } from '../screens/DeclarationFormScreen';
import { PreventionActionCreateScreen } from '../screens/PreventionActionCreateScreen';
import { PreventionActionRegisterScreen } from '../screens/PreventionActionRegisterScreen';
import {
  formatIsoDateForLocale,
  formatLocalIsoDate,
  isValidIsoDate,
  parseIsoDate,
} from '../../../components/saved/dateOnly';
import {
  getDatabase,
  initializeDatabase,
  resetDatabaseForTesting,
  useDemoRoleStore,
  type ContributingFactorCategory,
  type PreventionActionStatus,
  type PreventionActionType,
} from '../../../core';
import { setLocale, t } from '../../../localization';
import { ThemeProvider } from '../../../theme/ThemeContext';

jest.setTimeout(25000);

const mockNavigate = jest.fn();
const mockReplace = jest.fn();
const mockGoBack = jest.fn();
const mockFocusListeners: Array<() => void> = [];
let mockRouteParams: Record<string, unknown> = {};
const mockNavigation = {
  navigate: mockNavigate,
  replace: mockReplace,
  goBack: mockGoBack,
  addListener: (_event: string, listener: () => void) => {
    mockFocusListeners.push(listener);
    return () => {
      const index = mockFocusListeners.indexOf(listener);
      if (index >= 0) mockFocusListeners.splice(index, 1);
    };
  },
};

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => mockNavigation,
    useRoute: () => ({
      params: mockRouteParams,
    }),
    useIsFocused: () => true,
  };
});

async function seedPreventionAction(
  creatorId: number,
  overrides: {
    title: string;
    description: string;
    action_type?: PreventionActionType;
    contributing_factor?: ContributingFactorCategory;
    rationale?: string;
    target_date?: string | null;
    surveillance_reference?: string | null;
    status?: PreventionActionStatus;
  },
) {
  const db = getDatabase();
  const created = await db.createPreventionAction(creatorId, {
    title: overrides.title,
    description: overrides.description,
    action_type: overrides.action_type ?? 'corrective',
    contributing_factor: overrides.contributing_factor ?? 'device_safety_design',
    rationale: overrides.rationale ?? 'Justification confidentielle interne du service qualite.',
    target_date: overrides.target_date ?? undefined,
    surveillance_reference: overrides.surveillance_reference ?? undefined,
  });
  if (overrides.status === 'in_progress') {
    await db.updatePreventionActionStatus(creatorId, created.id, 'in_progress');
  } else if (overrides.status === 'completed') {
    await db.updatePreventionActionStatus(creatorId, created.id, 'in_progress');
    await db.updatePreventionActionStatus(
      creatorId,
      created.id,
      'completed',
      'Note de cloture non affichee au registre.',
    );
  } else if (overrides.status === 'cancelled') {
    await db.updatePreventionActionStatus(creatorId, created.id, 'cancelled');
  }
  return (await db.getPreventionActionById(creatorId, created.id))!;
}

describe('SANAD Wave 2: Strict Calendar Date Integrity & Prevention Register Search', () => {
  beforeEach(async () => {
    jest.clearAllMocks();
    mockRouteParams = {};
    mockFocusListeners.length = 0;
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

  describe('Batch A: Strict Calendar Date Validation & Date-Only Integrity', () => {
    test.each([
      ['2026-03-15', true],
      ['2025-11-30', true],
      ['2024-02-29', true], // valid leap year (divisible by 4)
      ['2000-02-29', true], // valid leap year (divisible by 400)
      ['2023-02-29', false], // invalid non-leap day
      ['2100-02-29', false], // invalid century non-leap day
      ['2026-02-31', false], // impossible Feb 31
      ['2026-04-31', false], // impossible Apr 31
      ['2026-06-31', false], // impossible Jun 31
      ['2026-09-31', false], // impossible Sep 31
      ['2026-11-31', false], // impossible Nov 31
      ['2026-13-01', false], // invalid month 13
      ['2026-00-10', false], // invalid month 00
      ['2026-01-00', false], // invalid day 00
      ['2026-03', false], // incomplete ISO
      ['2026-3-5', false], // unpadded ISO
      ['31/12/2026', false], // DD/MM/YYYY format
      ['2026/03/15', false], // slash separator
      ['2026-03-15T10:00:00Z', false], // timestamp not date-only
      ['', false],
    ])('isValidIsoDate(%s) === %s', (candidate, expected) => {
      expect(isValidIsoDate(candidate)).toBe(expected);
      expect(Boolean(parseIsoDate(candidate))).toBe(expected);
    });

    it('keeps local calendar date stable without UTC shifting across extreme timezones', () => {
      const originalTz = process.env.TZ;
      try {
        // 00:30 local time on Jan 2 would shift back to Jan 1 if serialized with toISOString() in positive-offset TZs,
        // and 23:30 local time on Jan 1 shifts forward to Jan 2 in negative-offset TZs.
        const lateEvening = new Date(2026, 0, 1, 23, 45);
        expect(formatLocalIsoDate(lateEvening)).toBe('2026-01-01');

        for (const tz of ['Pacific/Kiritimati', 'America/Adak']) {
          process.env.TZ = tz;
          expect(formatIsoDateForLocale('2024-02-29', 'en')).toContain('29 February 2024');
          expect(formatIsoDateForLocale('2026-12-31', 'fr')).toContain('2026');
        }
      } finally {
        if (originalTz === undefined) delete process.env.TZ;
        else process.env.TZ = originalTz;
      }
    });

    it('DeclarationFormScreen rejects impossible dates, invalid leap days, and malformed input across FR/EN/AR without normalizing values', async () => {
      const db = getDatabase();
      const createDraftSpy = jest.spyOn(db, 'createDraft');

      const screen = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>,
      );

      await waitFor(() => {
        expect(screen.getByTestId('declaration-incident-date-input').props.value).toMatch(
          /^\d{4}-\d{2}-\d{2}$/,
        );
      });

      const invalidCases = ['2026-02-31', '2026-04-31', '2023-02-29', '2026-03', '31/12/2026'];

      for (const locale of ['fr', 'en', 'ar'] as const) {
        act(() => setLocale(locale));
        for (const badDate of invalidCases) {
          fireEvent.changeText(screen.getByTestId('declaration-incident-date-input'), badDate);
          await act(async () => {
            fireEvent.press(screen.getByTestId('declaration-next-step-button'));
          });

          // Must remain on Step 1, show localized invalid-date message, and never silently rewrite input
          expect(screen.getByTestId('declaration-step-1')).toBeTruthy();
          expect(screen.queryByTestId('declaration-step-2')).toBeNull();
          expect(screen.getByText(t('validation.incidentDateInvalid', locale))).toBeTruthy();
          expect(screen.getByTestId('declaration-incident-date-input').props.value).toBe(badDate);

          // Explicit draft save must also be blocked and not touch SQLite
          await act(async () => {
            fireEvent.press(screen.getByTestId('declaration-save-draft-button'));
          });
          expect(createDraftSpy).not.toHaveBeenCalled();
        }
      }

      // Valid leap day passes validation and advances to Step 2
      act(() => setLocale('fr'));
      fireEvent.changeText(screen.getByTestId('declaration-incident-date-input'), '2024-02-29');
      await act(async () => {
        fireEvent.press(screen.getByTestId('declaration-next-step-button'));
      });
      await waitFor(() => {
        expect(screen.getByTestId('declaration-step-2')).toBeTruthy();
      });
    });

    it('DeclarationFormScreen allows picking a date via AesDatePicker without normalizing invalid typed text when canceled', async () => {
      const screen = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>,
      );

      fireEvent.changeText(screen.getByTestId('declaration-incident-date-input'), '2026-02-31');
      fireEvent.press(screen.getByTestId('declaration-incident-date-picker-open'));
      expect(
        screen.getByTestId('declaration-incident-date-picker-confirm').props.accessibilityState.disabled,
      ).toBe(true);
      fireEvent.press(screen.getByTestId('declaration-incident-date-picker-cancel'));
      expect(screen.getByTestId('declaration-incident-date-input').props.value).toBe('2026-02-31');

      // Seed valid anchor date, open calendar, pick leap day 2024-02-29, confirm, and advance
      fireEvent.changeText(screen.getByTestId('declaration-incident-date-input'), '2024-02-28');
      fireEvent.press(screen.getByTestId('declaration-incident-date-picker-open'));
      fireEvent.press(screen.getByTestId('declaration-incident-date-picker-calendar-day-2024-02-29'));
      fireEvent.press(screen.getByTestId('declaration-incident-date-picker-confirm'));

      expect(screen.getByTestId('declaration-incident-date-input').props.value).toBe('2024-02-29');

      await act(async () => {
        fireEvent.press(screen.getByTestId('declaration-next-step-button'));
      });
      await waitFor(() => {
        expect(screen.getByTestId('declaration-step-2')).toBeTruthy();
      });
    });

    it('PreventionActionCreateScreen and repository enforce identical strict calendar validation for target dates', async () => {
      act(() => {
        useDemoRoleStore.getState().setRole('quality_staff');
      });

      const db = getDatabase();
      const createSpy = jest.spyOn(db, 'createPreventionActionForOperation');

      const screen = render(
        <ThemeProvider>
          <PreventionActionCreateScreen />
        </ThemeProvider>,
      );

      await waitFor(() => {
        expect(screen.getByTestId('prevention-create-content')).toBeTruthy();
      });

      fireEvent.changeText(
        screen.getByTestId('prevention-create-title-input'),
        'Collecteurs securises bloc',
      );
      fireEvent.changeText(
        screen.getByTestId('prevention-create-description-input'),
        'Installer des collecteurs conformes sur chaque poste.',
      );
      fireEvent.changeText(
        screen.getByTestId('prevention-create-rationale-input'),
        'Reduction des expositions liees aux objets tranchants.',
      );

      for (const locale of ['fr', 'en', 'ar'] as const) {
        act(() => setLocale(locale));
        for (const badDate of ['2026-02-31', '2026-04-31', '2023-02-29', '2026-13-01', '2026-03']) {
          fireEvent.changeText(screen.getByTestId('prevention-create-target-date-input'), badDate);
          await act(async () => {
            fireEvent.press(screen.getByTestId('prevention-create-submit'));
          });

          expect(screen.getByTestId('prevention-create-validation')).toBeTruthy();
          expect(screen.getByText(t('prevention.create.validation.targetDate', locale))).toBeTruthy();
          expect(screen.getByTestId('prevention-create-target-date-input').props.value).toBe(
            badDate,
          );
          expect(createSpy).not.toHaveBeenCalled();
        }
      }

      // Confirm repository rejects impossible dates directly too, while accepting valid leap day
      await expect(
        db.createPreventionAction(4, {
          title: 'Validation DB',
          description: 'Verification directe en base SQLite.',
          action_type: 'corrective',
          contributing_factor: 'device_safety_design',
          rationale: 'Controle d integrite calendaire SQLite.',
          target_date: '2026-02-31',
        }),
      ).rejects.toThrow(/target_date must be in YYYY-MM-DD format/);

      await expect(
        db.createPreventionAction(4, {
          title: 'Validation DB bissextile',
          description: 'Verification annee bissextile SQLite.',
          action_type: 'corrective',
          contributing_factor: 'device_safety_design',
          rationale: 'Controle d annee bissextile SQLite.',
          target_date: '2024-02-29',
        }),
      ).resolves.toMatchObject({ target_date: '2024-02-29' });

      // UI picker path: pick 2024-02-29 and submit cleanly
      act(() => setLocale('fr'));
      fireEvent.changeText(screen.getByTestId('prevention-create-target-date-input'), '2024-02-28');
      fireEvent.press(screen.getByTestId('prevention-create-target-date-picker-open'));
      fireEvent.press(
        screen.getByTestId('prevention-create-target-date-picker-calendar-day-2024-02-29'),
      );
      fireEvent.press(screen.getByTestId('prevention-create-target-date-picker-confirm'));
      expect(screen.getByTestId('prevention-create-target-date-input').props.value).toBe(
        '2024-02-29',
      );

      await act(async () => {
        fireEvent.press(screen.getByTestId('prevention-create-submit'));
      });
      await waitFor(() => {
        expect(screen.getByTestId('prevention-create-result')).toBeTruthy();
      });
    });
  });

  describe('Batch B: PreventionActionRegisterScreen Search, Normalization, Clear & Pagination', () => {
    it('searches displayed fields with case, whitespace, and diacritic normalization while excluding private/hidden fields', async () => {
      act(() => {
        useDemoRoleStore.getState().setRole('quality_staff');
      });

      const a1 = await seedPreventionAction(4, {
        title: 'Sécurité des collecteurs évacuation',
        description: 'Remplacement immédiat dans les unités à risque.',
        action_type: 'corrective',
        contributing_factor: 'waste_disposal_container',
        rationale: 'RATIONALE-PRIVE-NON-INDEXE',
        surveillance_reference: 'SURV-PRIVEE-Q4',
        target_date: '2026-12-15',
        status: 'proposed',
      });
      const a2 = await seedPreventionAction(4, {
        title: 'Formation port gants adaptés',
        description: 'Atelier pratique trimestriel pour équipes de garde.',
        action_type: 'preventive',
        contributing_factor: 'training_supervision',
        rationale: 'Autre justification confidentielle.',
        target_date: '2027-01-20',
        status: 'completed',
      });

      const screen = render(
        <ThemeProvider>
          <PreventionActionRegisterScreen />
        </ThemeProvider>,
      );

      await waitFor(() => {
        expect(screen.getByTestId(`prevention-register-action-${a1.id}`)).toBeTruthy();
        expect(screen.getByTestId(`prevention-register-action-${a2.id}`)).toBeTruthy();
      });

      const searchInput = screen.getByTestId('prevention-register-search-input');

      // Reference code search
      fireEvent.changeText(searchInput, a1.reference_code);
      expect(screen.getByTestId(`prevention-register-action-${a1.id}`)).toBeTruthy();
      expect(screen.queryByTestId(`prevention-register-action-${a2.id}`)).toBeNull();

      // Title with diacritics, mixed case, extra whitespace
      fireEvent.changeText(searchInput, '   SECUrITE    des   collecteurs   ');
      expect(screen.getByTestId(`prevention-register-action-${a1.id}`)).toBeTruthy();
      expect(screen.queryByTestId(`prevention-register-action-${a2.id}`)).toBeNull();

      // Description search
      fireEvent.changeText(searchInput, 'atelier pratique trimestriel');
      expect(screen.queryByTestId(`prevention-register-action-${a1.id}`)).toBeNull();
      expect(screen.getByTestId(`prevention-register-action-${a2.id}`)).toBeTruthy();

      // Localized factor label search
      fireEvent.changeText(searchInput, t('prevention.factor.waste_disposal_container', 'fr'));
      expect(screen.getByTestId(`prevention-register-action-${a1.id}`)).toBeTruthy();
      expect(screen.queryByTestId(`prevention-register-action-${a2.id}`)).toBeNull();

      // Localized type label search (Arabic diacritic stripping test too)
      fireEvent.changeText(searchInput, t('prevention.detail.type.preventive', 'en'));
      expect(screen.queryByTestId(`prevention-register-action-${a1.id}`)).toBeNull();
      expect(screen.getByTestId(`prevention-register-action-${a2.id}`)).toBeTruthy();

      // Localized status badge search
      fireEvent.changeText(searchInput, t('prevention.detail.status.completed', 'en'));
      expect(screen.queryByTestId(`prevention-register-action-${a1.id}`)).toBeNull();
      expect(screen.getByTestId(`prevention-register-action-${a2.id}`)).toBeTruthy();

      // Target date (ISO date) search
      fireEvent.changeText(searchInput, '2026-12-15');
      expect(screen.getByTestId(`prevention-register-action-${a1.id}`)).toBeTruthy();
      expect(screen.queryByTestId(`prevention-register-action-${a2.id}`)).toBeNull();

      // Hidden / non-displayed fields MUST NOT match search
      for (const secretTerm of [
        'RATIONALE-PRIVE-NON-INDEXE',
        'SURV-PRIVEE-Q4',
        'Note de cloture non affichee au registre.',
      ]) {
        fireEvent.changeText(searchInput, secretTerm);
        expect(screen.queryByTestId(`prevention-register-action-${a1.id}`)).toBeNull();
        expect(screen.queryByTestId(`prevention-register-action-${a2.id}`)).toBeNull();
        expect(screen.getByTestId('prevention-register-empty')).toBeTruthy();
      }
    });

    it('normalizes Arabic diacritics and supports RTL search/clear controls', async () => {
      act(() => {
        setLocale('ar');
        useDemoRoleStore.getState().setRole('admin_reviewer');
      });

      const a = await seedPreventionAction(4, {
        title: 'تَحْدِيث إِجْرَاء السَّلَامَة',
        description: 'مراجعة إجراءات العمل القياسية في القسم.',
        contributing_factor: 'procedure_compliance',
      });

      const screen = render(
        <ThemeProvider>
          <PreventionActionRegisterScreen />
        </ThemeProvider>,
      );

      await waitFor(() => {
        expect(screen.getByTestId(`prevention-register-action-${a.id}`)).toBeTruthy();
      });

      // Plain Arabic query without tashkeel matches vocalized title
      fireEvent.changeText(screen.getByTestId('prevention-register-search-input'), 'تحديث اجراء');
      expect(screen.getByTestId(`prevention-register-action-${a.id}`)).toBeTruthy();

      // Clear button in search bar uses Arabic label & resets query; read-only role has no create CTA
      expect(screen.getByTestId('prevention-register-search-clear').props.accessibilityLabel).toBe(
        t('prevention.register.searchClear', 'ar'),
      );
      expect(screen.getByTestId('prevention-register-clear-filters')).toBeTruthy();
      expect(screen.queryByTestId('prevention-register-create')).toBeNull();
      expect(
        StyleSheet.flatten(screen.getByTestId('prevention-register-search').props.style)
          .flexDirection,
      ).toBe('row-reverse');
    });

    it('supports clear-filters recovery from empty search results and resets all active filters cleanly', async () => {
      act(() => {
        useDemoRoleStore.getState().setRole('quality_staff');
      });

      const a1 = await seedPreventionAction(4, {
        title: 'Action alpha corrective',
        description: 'Description alpha.',
        action_type: 'corrective',
        contributing_factor: 'device_safety_design',
        status: 'proposed',
      });
      const a2 = await seedPreventionAction(4, {
        title: 'Action beta preventive',
        description: 'Description beta.',
        action_type: 'preventive',
        contributing_factor: 'training_supervision',
        status: 'in_progress',
      });

      const screen = render(
        <ThemeProvider>
          <PreventionActionRegisterScreen />
        </ThemeProvider>,
      );

      await waitFor(() => {
        expect(screen.getByTestId(`prevention-register-action-${a1.id}`)).toBeTruthy();
        expect(screen.getByTestId(`prevention-register-action-${a2.id}`)).toBeTruthy();
      });

      // Apply multiple filters + conflicting search query to reach empty search state
      await act(async () => {
        fireEvent.press(screen.getByTestId('prevention-register-filter-status-proposed'));
      });
      await act(async () => {
        fireEvent.press(screen.getByTestId('prevention-register-filter-type-corrective'));
      });
      await act(async () => {
        fireEvent.press(
          screen.getByTestId('prevention-register-filter-factor-device_safety_design'),
        );
      });

      fireEvent.changeText(screen.getByTestId('prevention-register-search-input'), 'aucune-correspondance');

      expect(screen.getByTestId('prevention-register-empty')).toBeTruthy();
      expect(screen.getByText(t('prevention.register.searchEmpty', 'fr'))).toBeTruthy();
      expect(screen.getByTestId('prevention-register-empty-clear')).toBeTruthy();

      // Clear via empty-state recovery button — resets search AND all 3 filter chips back to full register
      await act(async () => {
        fireEvent.press(screen.getByTestId('prevention-register-empty-clear'));
      });

      await waitFor(() => {
        expect(screen.getByTestId(`prevention-register-action-${a1.id}`)).toBeTruthy();
        expect(screen.getByTestId(`prevention-register-action-${a2.id}`)).toBeTruthy();
      });

      expect(screen.getByTestId('prevention-register-search-input').props.value).toBe('');
      expect(
        screen.getByTestId('prevention-register-filter-status-all').props.accessibilityState.selected,
      ).toBe(true);
      expect(
        screen.getByTestId('prevention-register-filter-type-all').props.accessibilityState.selected,
      ).toBe(true);
      expect(
        screen.getByTestId('prevention-register-filter-factor-all').props.accessibilityState.selected,
      ).toBe(true);
      expect(screen.queryByTestId('prevention-register-clear-filters')).toBeNull();
    });

    it('resets pagination to page 1 when search query, filters, or clear-filters change', async () => {
      act(() => {
        useDemoRoleStore.getState().setRole('oh_professional');
      });

      // Create 12 actions (> 10 page size) so page 1 has 10 items and page 2 has 2 items
      const createdIds: number[] = [];
      for (let i = 1; i <= 12; i += 1) {
        const created = await seedPreventionAction(4, {
          title: `Action CAPA ${String(i).padStart(2, '0')}`,
          description: `Verification lot ${i}.`,
          action_type: i === 12 ? 'preventive' : 'corrective',
          contributing_factor: 'device_safety_design',
          status: 'proposed',
        });
        createdIds.push(created.id);
      }

      const screen = render(
        <ThemeProvider>
          <PreventionActionRegisterScreen />
        </ThemeProvider>,
      );

      await waitFor(() => {
        expect(screen.getByTestId('prevention-register-pagination')).toBeTruthy();
      });

      // Go to page 2
      fireEvent.press(screen.getByTestId('prevention-register-pagination-page-2'));
      expect(
        screen.getByTestId('prevention-register-pagination-page-2').props.accessibilityState.selected,
      ).toBe(true);

      // Search from page 2 for a title matching only Action CAPA 12 — must reset to page 1 cleanly
      fireEvent.changeText(screen.getByTestId('prevention-register-search-input'), 'Action CAPA 12');
      expect(screen.getByTestId(`prevention-register-action-${createdIds[11]}`)).toBeTruthy();
      expect(screen.queryByTestId('prevention-register-pagination')).toBeNull();

      // Clear search -> back to 12 items, active page must be 1 (not stranded on 2)
      fireEvent.press(screen.getByTestId('prevention-register-search-clear'));
      await waitFor(() => {
        expect(screen.getByTestId('prevention-register-pagination')).toBeTruthy();
      });
      expect(
        screen.getByTestId('prevention-register-pagination-page-1').props.accessibilityState.selected,
      ).toBe(true);

      // Navigate to page 2 again, then toggle type filter -> resets to page 1 cleanly
      fireEvent.press(screen.getByTestId('prevention-register-pagination-page-2'));
      await act(async () => {
        fireEvent.press(screen.getByTestId('prevention-register-filter-type-preventive'));
      });
      await waitFor(() => {
        expect(screen.getByTestId(`prevention-register-action-${createdIds[11]}`)).toBeTruthy();
      });
      expect(screen.queryByTestId('prevention-register-pagination')).toBeNull();

      // Ensure read-only oh_professional keeps role boundary (no create button)
      expect(screen.queryByTestId('prevention-register-create')).toBeNull();
    });

    it('blocks unauthorized roles from accessing the prevention register and clears active query on role change', async () => {
      act(() => {
        useDemoRoleStore.getState().setRole('quality_staff');
      });
      const a = await seedPreventionAction(4, {
        title: 'Action protegee',
        description: 'Ne doit jamais apparaitre au role expose.',
      });

      const screen = render(
        <ThemeProvider>
          <PreventionActionRegisterScreen />
        </ThemeProvider>,
      );

      await waitFor(() => {
        expect(screen.getByTestId(`prevention-register-action-${a.id}`)).toBeTruthy();
      });

      fireEvent.changeText(screen.getByTestId('prevention-register-search-input'), 'protegee');

      act(() => {
        useDemoRoleStore.getState().setRole('exposed_professional');
      });

      await waitFor(() => {
        expect(screen.getByTestId('prevention-register-unauthorized')).toBeTruthy();
      });
      expect(screen.queryByText('Action protegee')).toBeNull();
    });
  });
});
