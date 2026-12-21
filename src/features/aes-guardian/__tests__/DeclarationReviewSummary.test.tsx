import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { ThemeProvider } from '../../../theme/ThemeContext';
import { setLocale } from '../../../localization';
import {
  DeclarationReviewSummary,
  type DeclarationReviewSummaryData,
} from '../components/DeclarationReviewSummary';
import { DeclarationStickyRecap } from '../components/DeclarationStickyRecap';

jest.mock('react-native-reanimated', () => {
  const ReactRuntime = require('react');
  const { View: RNView } = require('react-native');
  return {
    __esModule: true,
    default: {
      View: (props: Record<string, unknown>) => ReactRuntime.createElement(RNView, props),
      createAnimatedComponent: (component: React.ComponentType) => component,
    },
    Easing: { out: () => (v: unknown) => v, cubic: (v: unknown) => v, bezier: () => (v: unknown) => v },
    runOnJS: (callback: (...args: unknown[]) => unknown) => callback,
    useAnimatedStyle: (callback: () => Record<string, unknown>) => callback(),
    useReducedMotion: () => true,
    useSharedValue: (initialValue: unknown) => ({ value: initialValue }),
    withDelay: (_delay: number, value: unknown) => value,
    withTiming: (value: unknown) => value,
  };
});

jest.mock('react-native-svg', () => {
  const { View: RNView } = require('react-native');
  return {
    Svg: RNView,
    Path: RNView,
    Circle: RNView,
    Rect: RNView,
    Defs: RNView,
    LinearGradient: RNView,
    Stop: RNView,
    G: RNView,
    Use: RNView,
    Symbol: RNView,
    Marker: RNView,
    ClipPath: RNView,
    Pattern: RNView,
    Image: RNView,
    Text: RNView,
    TSpan: RNView,
    TextPath: RNView,
  };
});

const baseData: DeclarationReviewSummaryData = {
  incidentDate: '2024-01-15',
  incidentType: 'percutaneous_exposure',
  departmentCode: 'EMERG-01',
  circumstances: 'Aiguille souillée',
  exposureDescription: 'Projection biologique',
  protectiveMeasures: 'Gants et masque',
  notes: 'RAS',
};

describe('DeclarationReviewSummary', () => {
  beforeEach(() => setLocale('fr'));

  test('renders all sections with labels and values', () => {
    const { getByText } = render(
      <ThemeProvider>
        <DeclarationReviewSummary data={baseData} testID="summary" />
      </ThemeProvider>,
    );
    expect(getByText('Synthèse de la Déclaration')).toBeTruthy();
    expect(getByText(/Date et heure de l'incident/)).toBeTruthy();
    expect(getByText('2024-01-15')).toBeTruthy();
    expect(getByText(/Type d'exposition/)).toBeTruthy();
    expect(getByText('Accident percutané (piqûre / coupure)')).toBeTruthy();
    expect(getByText(/Service \/ unité/)).toBeTruthy();
    expect(getByText('EMERG-01')).toBeTruthy();
    expect(getByText(/Circonstances de l'incident/)).toBeTruthy();
    expect(getByText('Aiguille souillée')).toBeTruthy();
    expect(getByText(/Nature de l'exposition/)).toBeTruthy();
    expect(getByText('Projection biologique')).toBeTruthy();
    expect(getByText(/Mesures de protection prises/)).toBeTruthy();
    expect(getByText('Gants et masque')).toBeTruthy();
    expect(getByText(/Notes complémentaires/)).toBeTruthy();
    expect(getByText('RAS')).toBeTruthy();
  });

  test('renders neutral placeholder for empty values instead of blank rows', () => {
    const emptyData: DeclarationReviewSummaryData = {
      ...baseData,
      incidentDate: '',
      departmentCode: '',
      circumstances: '',
      exposureDescription: '',
      protectiveMeasures: '',
      notes: '',
    };
    const { getAllByText, getByText } = render(
      <ThemeProvider>
        <DeclarationReviewSummary data={emptyData} testID="summary-empty" />
      </ThemeProvider>,
    );
    expect(getAllByText('Non précisé').length).toBeGreaterThan(0);
    // incidentDate empty falls back to em dash
    expect(getByText('—')).toBeTruthy();
  });

  test('fires edit callbacks with correct step and accessible labels', () => {
    const onEditSection = jest.fn();
    const { getByTestId } = render(
      <ThemeProvider>
        <DeclarationReviewSummary data={baseData} onEditSection={onEditSection} testID="summary" />
      </ThemeProvider>,
    );
    fireEvent.press(getByTestId('declaration-summary-edit-step-1'));
    expect(onEditSection).toHaveBeenCalledWith(1);
    fireEvent.press(getByTestId('declaration-summary-edit-step-3'));
    expect(onEditSection).toHaveBeenCalledWith(3);
    expect(getByTestId('declaration-summary-edit-step-1').props.accessibilityLabel).toBe('Modifier — Informations Générales');
  });

  test('compact mode omits the main header for confirmation-screen reuse', () => {
    const { queryByText, getByText } = render(
      <ThemeProvider>
        <DeclarationReviewSummary data={baseData} compact testID="summary-compact" />
      </ThemeProvider>,
    );
    expect(queryByText('Synthèse de la Déclaration')).toBeNull();
    expect(getByText('2024-01-15')).toBeTruthy();
  });

  test('renders in Arabic RTL without crashing', () => {
    setLocale('ar');
    const { getByText } = render(
      <ThemeProvider>
        <DeclarationReviewSummary data={baseData} testID="summary-ar" />
      </ThemeProvider>,
    );
    expect(getByText(/تاريخ ووقت الحادثة/)).toBeTruthy();
    expect(getByText('EMERG-01')).toBeTruthy();
    setLocale('fr');
  });

  test('value text does not truncate for long free text', () => {
    const longData: DeclarationReviewSummaryData = {
      ...baseData,
      circumstances: 'Ceci est un texte très long qui doit pouvoir s\'étendre sur plusieurs lignes sans être tronqué même à grande taille de police.',
    };
    const { getByText } = render(
      <ThemeProvider>
        <DeclarationReviewSummary data={longData} testID="summary-long" />
      </ThemeProvider>,
    );
    expect(getByText(/Ceci est un texte très long/)).toBeTruthy();
    const block = getByText(/sans être tronqué/);
    expect(block.props.numberOfLines).toBeUndefined();
  });
});

describe('DeclarationStickyRecap', () => {
  beforeEach(() => setLocale('fr'));

  test('starts expanded when sticky and toggles collapse/expand', () => {
    const { getByTestId, queryByTestId } = render(
      <ThemeProvider>
        <DeclarationStickyRecap data={baseData} testID="recap" />
      </ThemeProvider>,
    );
    expect(getByTestId('recap-sticky-summary-card')).toBeTruthy();
    fireEvent.press(getByTestId('recap-toggle'));
    expect(queryByTestId('recap-sticky-summary-card')).toBeNull();
    fireEvent.press(getByTestId('recap-toggle'));
    expect(getByTestId('recap-sticky-summary-card')).toBeTruthy();
  });

  test('stays collapsed and cannot expand when isSticky is false (large font scale)', () => {
    const { getByTestId, queryByTestId } = render(
      <ThemeProvider>
        <DeclarationStickyRecap data={baseData} isSticky={false} testID="recap-nonsticky" />
      </ThemeProvider>,
    );
    expect(queryByTestId('recap-nonsticky-sticky-summary-card')).toBeNull();
    fireEvent.press(getByTestId('recap-nonsticky-toggle'));
    expect(queryByTestId('recap-nonsticky-sticky-summary-card')).toBeNull();
  });

  test('exposes expand/collapse accessibility label', () => {
    const { getByTestId } = render(
      <ThemeProvider>
        <DeclarationStickyRecap data={baseData} isSticky={false} testID="recap-a11y" />
      </ThemeProvider>,
    );
    expect(getByTestId('recap-a11y-toggle').props.accessibilityLabel).toBe('Développer le récapitulatif');
  });
});
