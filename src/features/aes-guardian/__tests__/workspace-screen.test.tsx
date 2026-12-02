import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { ThemeProvider, useTheme } from '../../../theme/ThemeContext';
import { setLocale, t } from '../../../localization';
import { ClinicianModeHomeScreen, NurseHomeScreen } from '../screens/NurseJourneyScreens';
import { useDemoRoleStore } from '../../../core';

const mockRootNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ getParent: () => ({ navigate: mockRootNavigate }), navigate: jest.fn() }),
}));

const SetThemeMode: React.FC<{ mode: 'light' | 'dark' }> = ({ mode }) => {
  const { setThemeMode } = useTheme();
  React.useEffect(() => setThemeMode(mode), [mode, setThemeMode]);
  return null;
};

describe('Nurse Home', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    setLocale('fr');
    useDemoRoleStore.getState().setRole('exposed_professional');
  });

  it('places the urgent first-aid entry on the first screen without a form or role-picker gate', () => {
    const screen = render(
      <ThemeProvider>
        <NurseHomeScreen />
      </ThemeProvider>,
    );
    const urgentEntry = screen.getByTestId('nurse-home-urgent-cta');
    expect(urgentEntry.props.accessibilityLabel).toBe(t('nurse.home.urgentTitle', 'fr'));
    expect(screen.queryByTestId('workspace-role-selector')).toBeNull();
    expect(screen.queryByText(/ID #1|Administrateur RH|Responsable Qualité|Administrateur Technique/)).toBeNull();

    fireEvent.press(urgentEntry);
    expect(mockRootNavigate).toHaveBeenCalledWith('urgentFirstAid');
  });

  it('keeps quick routes available without opening or submitting the incident form', () => {
    const screen = render(
      <ThemeProvider>
        <NurseHomeScreen />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('nurse-home-education')).toBeTruthy();
    expect(screen.getByTestId('nurse-home-report')).toBeTruthy();
    expect(screen.getByTestId('nurse-home-care')).toBeTruthy();
  });

  it.each(['fr', 'en', 'ar'] as const)('renders urgent action with localized content for %s', (locale) => {
    setLocale(locale);
    const screen = render(
      <ThemeProvider>
        <NurseHomeScreen />
      </ThemeProvider>,
    );
    expect(screen.getByText(t('nurse.home.urgentTitle', locale))).toBeTruthy();
    expect(screen.getByTestId('nurse-home-prototype-disclaimer')).toBeTruthy();
    expect(screen.getByText(t('nurse.home.disclaimer', locale))).toBeTruthy();
    expect(screen.getByText(t('nurse.home.subtitle', locale))).toBeTruthy();
  });

  it.each(['light', 'dark'] as const)('retains the themed Home shell in %s mode', (mode) => {
    const screen = render(
      <ThemeProvider>
        <SetThemeMode mode={mode} />
        <NurseHomeScreen />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('nurse-home-screen')).toBeTruthy();
    expect(screen.getByTestId('nurse-home-urgent-cta')).toBeTruthy();
  });

  it('keeps clinician home copy distinct and preserves role exit controls', () => {
    useDemoRoleStore.getState().setRole('oh_professional');
    const screen = render(
      <ThemeProvider>
        <ClinicianModeHomeScreen />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('clinician-mode-open-queue')).toBeTruthy();
    expect(screen.getByText(t('nurse.clinician.queueDescription', 'fr'))).toBeTruthy();
    expect(screen.queryByText(t('nurse.clinician.description', 'fr'), { exact: false })).toBeTruthy();
    expect(screen.getByTestId('clinician-mode-exit')).toBeTruthy();
  });
});
