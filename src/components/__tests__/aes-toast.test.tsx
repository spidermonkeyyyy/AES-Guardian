import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from '../../theme/ThemeContext';
import { setLocale } from '../../localization';
import { AnimatedAppIcon } from '../AnimatedAppIcon';
import { AppIcon } from '../AppIcon';
import { AesToastProvider, useAesToast } from '../saved/AesToast';
import { AppButton } from '../AppButton';

let mockReducedMotion = false;

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.FadeInUp = { duration: () => ({}) };
  Reanimated.FadeOutUp = { duration: () => ({}) };
  Reanimated.useReducedMotion = () => mockReducedMotion;
  return Reanimated;
});

function ToastProbe() {
  const aesToast = useAesToast();
  const [, setRevision] = React.useState(0);
  return (
    <>
      <AppButton
        title="Afficher succès"
        testID="toast-success"
        onPress={() => aesToast.show({ variant: 'success', title: 'Succès', description: 'Opération terminée' })}
      />
      <AppButton
        title="Afficher succès court"
        testID="toast-success-short"
        onPress={() => aesToast.show({ variant: 'success', title: 'Succès court', durationMs: 100 })}
      />
      <AppButton
        title="Afficher erreur"
        testID="toast-error"
        onPress={() => aesToast.show({ variant: 'error', title: 'Erreur', description: 'Échec', durationMs: 5000 })}
      />
      <AppButton
        title="Afficher succès à nouveau"
        testID="toast-success-again"
        onPress={() => aesToast.show({ variant: 'success', title: 'Succès', description: 'Opération terminée' })}
      />
      <AppButton
        title="Afficher avertissement"
        testID="toast-warning"
        onPress={() => aesToast.show({ variant: 'warning', title: 'Attention' })}
      />
      <AppButton
        title="Afficher information"
        testID="toast-info"
        onPress={() => aesToast.show({ variant: 'info', title: 'Information' })}
      />
      <AppButton
        title="Fermer tous"
        testID="toast-dismiss-all"
        onPress={aesToast.dismissAll}
      />
      <AppButton
        title="Rerender"
        testID="toast-unrelated-rerender"
        onPress={() => setRevision((revision) => revision + 1)}
      />
    </>
  );
}

function SetDarkModeOnMount() {
  const { setThemeMode } = useTheme();
  React.useEffect(() => setThemeMode('dark'), [setThemeMode]);
  return null;
}

function renderWithToast(children: React.ReactNode = <ToastProbe />, dark = false) {
  return render(
    <SafeAreaProvider
      initialMetrics={{
        frame: { x: 0, y: 0, width: 360, height: 640 },
        insets: { top: 24, left: 0, right: 0, bottom: 34 },
      }}
    >
      <ThemeProvider>
        {dark ? <SetDarkModeOnMount /> : null}
        <AesToastProvider>{children}</AesToastProvider>
      </ThemeProvider>
    </SafeAreaProvider>,
  );
}

describe('AesToastProvider', () => {
  beforeEach(() => {
    mockReducedMotion = false;
    setLocale('fr');
  });

  test.each([
    ['success', 'Succès'],
    ['error', 'Erreur'],
    ['warning', 'Attention'],
    ['info', 'Information'],
  ])('renders %s toast variants', (testId, title) => {
    const { getByTestId, getByText } = renderWithToast();
    fireEvent.press(getByTestId(`toast-${testId}`));
    expect(getByText(title)).toBeTruthy();
  });

  test('uses the toast ID for entrance and keeps an unchanged toast from replaying', () => {
    const screen = renderWithToast();
    fireEvent.press(screen.getByTestId('toast-success'));

    expect(screen.UNSAFE_getByType(AnimatedAppIcon).props).toMatchObject({
      animationName: 'entrance-pop',
      trigger: 1,
      name: 'check-circle',
    });
    expect(screen.getByText('Succès')).toBeTruthy();

    fireEvent.press(screen.getByTestId('toast-unrelated-rerender'));
    expect(screen.UNSAFE_getByType(AnimatedAppIcon).props.trigger).toBe(1);
    expect(screen.getByText('Opération terminée')).toBeTruthy();
  });

  test('a new toast ID triggers a separate entrance without replacing the active toast', () => {
    const screen = renderWithToast();
    fireEvent.press(screen.getByTestId('toast-success'));
    fireEvent.press(screen.getByTestId('toast-success-again'));

    const icons = screen.UNSAFE_getAllByType(AnimatedAppIcon);
    expect(icons.map((icon) => icon.props.trigger)).toEqual([1, 2]);
    expect(screen.getAllByText('Succès')).toHaveLength(2);
  });

  test('dismissing a toast removes its icon and preserves the close action', () => {
    const screen = renderWithToast();
    fireEvent.press(screen.getByTestId('toast-success'));
    expect(screen.UNSAFE_getAllByType(AnimatedAppIcon)).toHaveLength(1);

    fireEvent.press(screen.getByLabelText('Fermer'));
    expect(screen.queryByText('Succès')).toBeNull();
    expect(screen.UNSAFE_queryAllByType(AnimatedAppIcon)).toHaveLength(0);
  });

  test('uses the static variant icon when reduced motion is enabled', () => {
    mockReducedMotion = true;
    const screen = renderWithToast();
    fireEvent.press(screen.getByTestId('toast-success'));

    expect(
      screen.UNSAFE_getAllByType(AppIcon).some((icon) => icon.props.name === 'check-circle'),
    ).toBe(true);
    expect(screen.getByText('Succès')).toBeTruthy();
  });

  test('dismisses one toast and dismisses all toasts', () => {
    const { getByTestId, getAllByLabelText, queryByText } = renderWithToast();
    fireEvent.press(getByTestId('toast-success'));
    fireEvent.press(getByTestId('toast-error'));
    expect(getByTextSafe(queryByText, 'Succès')).toBeTruthy();
    fireEvent.press(getAllByLabelText('Fermer')[0]);
    fireEvent.press(getByTestId('toast-dismiss-all'));
    expect(queryByText('Succès')).toBeNull();
  });

  test('supports localized close label and Arabic RTL', () => {
    setLocale('ar');
    const { getByTestId, getByLabelText } = renderWithToast();
    fireEvent.press(getByTestId('toast-success'));
    expect(getByLabelText('إغلاق')).toBeTruthy();
  });

  test('renders in dark theme', () => {
    const { getByTestId, getByText } = renderWithToast(undefined, true);
    fireEvent.press(getByTestId('toast-success'));
    expect(getByText('Succès')).toBeTruthy();
  });

  test('respects automatic timeout', async () => {
    const { getByTestId, queryByText } = renderWithToast();
    fireEvent.press(getByTestId('toast-success-short'));
    await waitFor(() => {
      expect(queryByText('Succès court')).toBeNull();
    }, { timeout: 1500 });
  });
});

function getByTextSafe(queryByText: (text: string) => unknown, text: string) {
  return queryByText(text);
}
