import React from 'react';
import { FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react-native';
import { Button } from '@ui-kitten/components';
import {
  getDatabase,
  initializeDatabase,
  resetDatabaseForTesting,
  useDemoRoleStore,
} from '../../../core';
import { setLocale, t } from '../../../localization';
import { ThemeProvider, useTheme } from '../../../theme/ThemeContext';
import { SanadUiKittenProvider } from '../../../theme/SanadUiKittenProvider';
import { darkTheme, lightTheme } from '../../../theme/tokens/colors';
import { aesTypography } from '../../../theme/tokens/aesTypography';
import { getAppFontFamily } from '../../../theme/tokens/fontFamilies';
import { DeclarationListScreen } from '../screens/DeclarationListScreen';

const { clearAllMockStores } = require('@op-engineering/op-sqlite');
const mockNavigate = jest.fn();
const mockGoBack = jest.fn();

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({ navigate: mockNavigate, goBack: mockGoBack }),
    useIsFocused: () => true,
  };
});

function TestProviders({ children }: React.PropsWithChildren) {
  return (
    <ThemeProvider>
      <SanadUiKittenProvider>{children}</SanadUiKittenProvider>
    </ThemeProvider>
  );
}

function ThemeControls() {
  const { setThemeMode } = useTheme();
  return (
    <>
      <Button testID="theme-light" onPress={() => setThemeMode('light')}>Light</Button>
      <Button testID="theme-dark" onPress={() => setThemeMode('dark')}>Dark</Button>
    </>
  );
}

describe('DeclarationListScreen controlled UI Kitten migration', () => {
  let declarationIds: {
    draft: number;
    submitted: number;
    underReview: number;
    resubmitted: number;
  };
  let foreignDeclarationId: number;

  beforeEach(async () => {
    jest.clearAllMocks();
    setLocale('fr');
    clearAllMockStores();
    resetDatabaseForTesting();
    await initializeDatabase();
    useDemoRoleStore.getState().setRole('exposed_professional');

    const db = getDatabase();
    const draft = await db.createDraft(
      {
        declared_by_user_id: 1,
        incident_date: '2026-03-01',
        incident_type: 'percutaneous_exposure',
        circumstances: 'Needlestick during suturing',
      },
      1,
    );
    const submitted = await db.createDraft(
      {
        declared_by_user_id: 1,
        incident_date: '2026-03-02',
        incident_type: 'mucocutaneous_exposure',
        circumstances: 'Splash during care',
      },
      1,
    );
    await db.submitDeclaration(submitted, 1);

    const underReview = await db.createDraft(
      {
        declared_by_user_id: 1,
        incident_date: '2026-03-03',
        incident_type: 'other',
        circumstances: 'Incident under review',
      },
      1,
    );
    await db.submitDeclaration(underReview, 1);
    await db.createAdministrativeReview({
      declaration_id: underReview,
      reviewer_user_id: 2,
      outcome: 'acknowledged',
    });

    const resubmitted = await db.createDraft(
      {
        declared_by_user_id: 1,
        incident_date: '2026-03-04',
        incident_type: 'percutaneous_exposure',
        circumstances: 'Corrected incident',
      },
      1,
    );
    await db.submitDeclaration(resubmitted, 1);
    const review = await db.createAdministrativeReview({
      declaration_id: resubmitted,
      reviewer_user_id: 2,
      outcome: 'correction_requested',
      correction_reason: 'Clarify protective equipment',
    });
    await db.createCorrectionResponse({
      declaration_id: resubmitted,
      review_id: review.reviewId,
      user_id: 1,
      response_text: 'Protective equipment clarified',
    });

    const foreignUserId = await db.insertDemoUser({
      username: 'prof.demo.foreign.list',
      display_name: 'Autre Professionnel Exposé (Démo)',
      role: 'exposed_professional',
    });
    foreignDeclarationId = await db.createDraft(
      {
        declared_by_user_id: foreignUserId,
        incident_date: '2026-03-05',
        incident_type: 'other',
        circumstances: 'Another professional declaration',
      },
      foreignUserId,
    );
    await db.submitDeclaration(foreignDeclarationId, foreignUserId);

    declarationIds = { draft, submitted, underReview, resubmitted };
  });

  afterEach(() => {
    useDemoRoleStore.getState().setRole('exposed_professional');
    setLocale('fr');
    clearAllMockStores();
    resetDatabaseForTesting();
  });

  it('renders the native list and controls while preserving all five filter results and stored data', async () => {
    const db = getDatabase();
    const persistedBefore = await db.getDeclarations({ requestingUserId: 1 });
    const view = render(
      <TestProviders>
        <DeclarationListScreen />
      </TestProviders>,
    );

    expect(await screen.findByText('Mes déclarations')).toBeTruthy();
    expect(view.UNSAFE_getByType(FlatList)).toBeTruthy();
    expect(view.UNSAFE_getAllByType(TouchableOpacity).length).toBeGreaterThanOrEqual(6);

    const visibleIds = () =>
      new Set(
        screen
          .queryAllByTestId(/^declaration-card-\d+$/)
          .map((row) => row.props.testID as string),
      );
    const expected = (ids: number[]) =>
      new Set(ids.map((id) => `declaration-card-${id}`));

    await waitFor(() => {
      expect(visibleIds()).toEqual(expected(Object.values(declarationIds)));
    });

    const listItem = screen.getByTestId(`declaration-card-${declarationIds.draft}`);
    const draftDeclaration = persistedBefore.find((item) => item.id === declarationIds.draft);
    expect(React.Children.count(listItem.props.children)).toBeGreaterThan(0);
    expect(within(listItem).getByText(draftDeclaration?.reference_number ?? '')).toBeTruthy();
    expect(within(listItem).getByText('Needlestick during suturing')).toBeTruthy();

    const filters = [
      { key: 'all', ids: Object.values(declarationIds) },
      { key: 'draft', ids: [declarationIds.draft] },
      { key: 'submitted', ids: [declarationIds.submitted] },
      {
        key: 'under_review',
        ids: [declarationIds.underReview, declarationIds.resubmitted],
      },
      { key: 'closed', ids: [] },
    ] as const;

    for (const filter of filters) {
      const control = screen.getByTestId(`filter-chip-${filter.key}`);
      fireEvent.press(control);
      await waitFor(() => {
        expect(visibleIds()).toEqual(expected([...filter.ids]));
        expect(control.props.accessibilityState.selected).toBe(true);
      });
    }

    expect(screen.getByText(t('list.empty'))).toBeTruthy();
    expect(await db.getDeclarations({ requestingUserId: 1 })).toEqual(persistedBefore);
  });

  it('keeps detail and new-declaration navigation targets unchanged', async () => {
    render(
      <TestProviders>
        <DeclarationListScreen />
      </TestProviders>,
    );

    const row = await screen.findByTestId(`declaration-card-${declarationIds.draft}`);
    fireEvent.press(row);
    expect(mockNavigate).toHaveBeenLastCalledWith('declarationDetails', {
      declarationId: declarationIds.draft,
    });

    fireEvent.press(screen.getByTestId('new-declaration-button'));
    expect(mockNavigate).toHaveBeenLastCalledWith('newDeclaration');
  });

  it('keeps admin-reviewer scoping, filter behavior, and queue navigation unchanged', async () => {
    useDemoRoleStore.getState().setRole('admin_reviewer');
    render(
      <TestProviders>
        <DeclarationListScreen />
      </TestProviders>,
    );

    expect(await screen.findByText('Toutes les déclarations')).toBeTruthy();
    expect(await screen.findByTestId(`declaration-card-${foreignDeclarationId}`)).toBeTruthy();
    expect(screen.queryByTestId('new-declaration-button')).toBeNull();

    fireEvent.press(screen.getByTestId('filter-chip-submitted'));
    await waitFor(() => {
      expect(screen.getByTestId(`declaration-card-${declarationIds.submitted}`)).toBeTruthy();
      expect(screen.getByTestId(`declaration-card-${foreignDeclarationId}`)).toBeTruthy();
      expect(screen.queryByTestId(`declaration-card-${declarationIds.draft}`)).toBeNull();
    });

    fireEvent.press(screen.getByTestId(`declaration-card-${foreignDeclarationId}`));
    expect(mockNavigate).toHaveBeenLastCalledWith('declarationDetails', {
      declarationId: foreignDeclarationId,
    });
    fireEvent.press(screen.getByTestId('admin-queue-shortcut'));
    expect(mockNavigate).toHaveBeenLastCalledWith('adminReviewQueue');
  });

  it('keeps every filter operable, selected-state aware, and at least 48 dp high', async () => {
    render(
      <TestProviders>
        <DeclarationListScreen />
      </TestProviders>,
    );
    await screen.findByText('Mes déclarations');

    const filterKeys = ['all', 'draft', 'submitted', 'under_review', 'closed'];
    for (const key of filterKeys) {
      const control = screen.getByTestId(`filter-chip-${key}`);
      expect(control.props.accessibilityRole).toBe('button');
      expect(StyleSheet.flatten(control.props.style).minHeight).toBeGreaterThanOrEqual(48);
      expect(StyleSheet.flatten(control.props.style).flexShrink).toBe(0);
      expect(StyleSheet.flatten(control.props.style).paddingHorizontal).toBeLessThanOrEqual(8);
      fireEvent.press(control);
      expect(control.props.accessibilityState.selected).toBe(true);
    }

    expect(StyleSheet.flatten(screen.getByTestId('filter-chip-bar').props.contentContainerStyle).flexDirection)
      .toBe('row');
  });

  it('localizes filter labels and keeps list text and order correct in French, English, and Arabic', async () => {
    render(
      <TestProviders>
        <DeclarationListScreen />
      </TestProviders>,
    );
    await screen.findByText('Mes déclarations');

    const filterKeys = [
      'list.filter.all',
      'list.filter.draft',
      'list.filter.submitted',
      'list.filter.under_review',
      'list.filter.closed',
    ] as const;
    const expectLocalizedFilters = (locale: 'fr' | 'en' | 'ar') => {
      for (const key of filterKeys) {
        expect(screen.getByTestId(`filter-chip-${key.replace('list.filter.', '')}`).props.accessibilityLabel)
          .toBe(t(key, locale));
      }
    };

    expectLocalizedFilters('fr');
    act(() => setLocale('en'));
    await waitFor(() => expect(screen.getByText('My Declarations')).toBeTruthy());
    expectLocalizedFilters('en');
    expect(StyleSheet.flatten(screen.getByTestId('filter-chip-bar').props.contentContainerStyle).flexDirection)
      .toBe('row');

    act(() => setLocale('ar'));
    await waitFor(() => expect(screen.getByText('تصريحاتي')).toBeTruthy());
    expectLocalizedFilters('ar');
    expect(StyleSheet.flatten(screen.getByTestId('filter-chip-bar').props.contentContainerStyle).flexDirection)
      .toBe('row-reverse');
    expect(StyleSheet.flatten(screen.getByTestId(`declaration-card-header-${declarationIds.draft}`).props.style).flexDirection)
      .toBe('row-reverse');
    expect(StyleSheet.flatten(screen.getByTestId(`declaration-reference-${declarationIds.draft}`).props.style).fontFamily)
      .toBe(getAppFontFamily('cardHeading', 'ar'));
    expect(StyleSheet.flatten(screen.getByTestId(`declaration-date-${declarationIds.draft}`).props.style).textAlign)
      .toBe('right');

    act(() => setLocale('fr'));
    await waitFor(() => expect(screen.getByText('Mes déclarations')).toBeTruthy());
    expect(StyleSheet.flatten(screen.getByTestId(`declaration-reference-${declarationIds.draft}`).props.style).fontFamily)
      .toBe(aesTypography.heading2.fontFamily);
  });

  it('searches visible reference, date, and translated type only; clear restores all authorized results', async () => {
    const persisted = await getDatabase().getDeclarations({ requestingUserId: 1 });
    const draftReference =
      persisted.find((item) => item.id === declarationIds.draft)?.reference_number ?? '';
    render(
      <TestProviders>
        <DeclarationListScreen />
      </TestProviders>,
    );
    await screen.findByTestId(`declaration-card-${declarationIds.draft}`);

    const input = screen.getByTestId('declaration-search-input');
    const visibleIds = () =>
      new Set(
        screen
          .queryAllByTestId(/^declaration-card-\d+$/)
          .map((row) => row.props.testID as string),
      );

    expect(draftReference).not.toBe('');
    fireEvent.changeText(input, draftReference.toLowerCase());
    await waitFor(() => {
      expect(visibleIds()).toEqual(new Set([`declaration-card-${declarationIds.draft}`]));
    });

    fireEvent.changeText(input, '2026-03-01');
    await waitFor(() => {
      expect(visibleIds()).toEqual(new Set([`declaration-card-${declarationIds.draft}`]));
    });

    fireEvent.changeText(input, '2026-03-05');
    await waitFor(() => {
      expect(visibleIds()).toEqual(new Set());
      expect(screen.getByText(t('list.searchEmpty'))).toBeTruthy();
    });

    fireEvent.changeText(input, 'ACCIDENT PERCUTANE');
    await waitFor(() => {
      expect(visibleIds()).toEqual(
        new Set([
          `declaration-card-${declarationIds.draft}`,
          `declaration-card-${declarationIds.resubmitted}`,
        ]),
      );
    });

    fireEvent.press(screen.getByTestId('filter-chip-submitted'));
    fireEvent.changeText(input, '2026-03-02');
    await waitFor(() => {
      expect(visibleIds()).toEqual(new Set([`declaration-card-${declarationIds.submitted}`]));
    });

    fireEvent.press(screen.getByTestId('declaration-search-clear'));
    await waitFor(() => {
      expect(visibleIds()).toEqual(
        new Set(Object.values(declarationIds).map((id) => `declaration-card-${id}`)),
      );
      expect(screen.getByTestId('filter-chip-all').props.accessibilityState.selected).toBe(true);
    });
    expect(screen.queryByTestId(`declaration-card-${foreignDeclarationId}`)).toBeNull();
  });

  it('matches Arabic type labels and localizes the accessible search and clear controls in RTL', async () => {
    render(
      <TestProviders>
        <DeclarationListScreen />
      </TestProviders>,
    );
    await screen.findByTestId(`declaration-card-${declarationIds.draft}`);

    act(() => setLocale('ar'));
    await waitFor(() => {
      expect(screen.getByText('تصريحاتي')).toBeTruthy();
      expect(StyleSheet.flatten(screen.getByTestId('declaration-search').props.style).flexDirection)
        .toBe('row-reverse');
    });

    const input = screen.getByTestId('declaration-search-input');
    expect(input.props.accessibilityLabel).toBe(t('list.searchLabel', 'ar'));
    expect(input.props.placeholder).toBe(t('list.searchPlaceholder', 'ar'));
    expect(StyleSheet.flatten(input.props.style).writingDirection).toBe('rtl');

    fireEvent.changeText(input, t('form.incidentType.percutaneous', 'ar'));
    await waitFor(() => {
      expect(screen.getByTestId(`declaration-card-${declarationIds.draft}`)).toBeTruthy();
      expect(screen.getByTestId(`declaration-card-${declarationIds.resubmitted}`)).toBeTruthy();
      expect(screen.queryByTestId(`declaration-card-${declarationIds.submitted}`)).toBeNull();
    });

    const clearButton = screen.getByTestId('declaration-search-clear');
    expect(clearButton.props.accessibilityLabel).toBe(t('list.searchClear', 'ar'));
    expect(clearButton.props.accessibilityRole).toBe('button');
    expect(StyleSheet.flatten(clearButton.props.style).width).toBeGreaterThanOrEqual(48);
    expect(StyleSheet.flatten(clearButton.props.style).height).toBeGreaterThanOrEqual(48);

    act(() => setLocale('en'));
    await waitFor(() => {
      expect(screen.getByTestId('declaration-search-input').props.accessibilityLabel)
        .toBe(t('list.searchLabel', 'en'));
      expect(screen.getByTestId('declaration-search-input').props.placeholder)
        .toBe(t('list.searchPlaceholder', 'en'));
      expect(screen.getByTestId('declaration-search-clear').props.accessibilityLabel)
        .toBe(t('list.searchClear', 'en'));
    });

    act(() => setLocale('fr'));
    await waitFor(() => {
      expect(screen.getByTestId('declaration-search-input').props.accessibilityLabel)
        .toBe(t('list.searchLabel', 'fr'));
    });
  });

  it('keeps search inside the active role projection and preserves authorized detail navigation', async () => {
    render(
      <TestProviders>
        <DeclarationListScreen />
      </TestProviders>,
    );
    await screen.findByTestId(`declaration-card-${declarationIds.draft}`);

    fireEvent.changeText(screen.getByTestId('declaration-search-input'), '2026-03-05');
    await waitFor(() => expect(screen.getByText(t('list.searchEmpty'))).toBeTruthy());
    expect(screen.queryByTestId(`declaration-card-${foreignDeclarationId}`)).toBeNull();

    useDemoRoleStore.getState().setRole('admin_reviewer');
    await screen.findByText('Toutes les déclarations');
    fireEvent.changeText(screen.getByTestId('declaration-search-input'), '2026-03-05');
    const foreignRow = await screen.findByTestId(`declaration-card-${foreignDeclarationId}`);
    fireEvent.press(foreignRow);
    expect(mockNavigate).toHaveBeenLastCalledWith('declarationDetails', {
      declarationId: foreignDeclarationId,
    });
  });

  it('keeps the SANAD canvas and row surfaces synchronized with light and dark theme changes', async () => {
    render(
      <TestProviders>
        <ThemeControls />
        <DeclarationListScreen />
      </TestProviders>,
    );
    await screen.findByTestId(`declaration-card-${declarationIds.draft}`);

    fireEvent.press(screen.getByTestId('theme-light'));
    expect(StyleSheet.flatten(screen.getByTestId('declaration-list-screen').props.style).backgroundColor)
      .toBe(lightTheme.colors.background);
    expect(StyleSheet.flatten(screen.getByTestId('declaration-search').props.style).backgroundColor)
      .toBe(lightTheme.colors.card);
    expect(StyleSheet.flatten(screen.getByTestId(`declaration-card-${declarationIds.draft}`).props.style).backgroundColor)
      .toBe(lightTheme.colors.card);

    fireEvent.press(screen.getByTestId('theme-dark'));
    await waitFor(() => {
      expect(StyleSheet.flatten(screen.getByTestId('declaration-list-screen').props.style).backgroundColor)
        .toBe(darkTheme.colors.background);
      expect(StyleSheet.flatten(screen.getByTestId('declaration-search').props.style).backgroundColor)
        .toBe(darkTheme.colors.card);
      expect(StyleSheet.flatten(screen.getByTestId(`declaration-card-${declarationIds.draft}`).props.style).backgroundColor)
        .toBe(darkTheme.colors.card);
    });
  });
});
