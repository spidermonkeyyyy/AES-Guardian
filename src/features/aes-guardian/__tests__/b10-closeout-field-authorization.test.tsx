import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { ThemeProvider } from '../../../theme/ThemeContext';
import { setLocale } from '../../../localization';
import { useDemoRoleStore } from '../../../core';
import { NurseIncidentCaptureScreen } from '../screens/NurseIncidentCaptureScreen';

const Stack = createNativeStackNavigator();

function CaptureHarness() {
  return (
    <NavigationContainer>
      <ThemeProvider>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="incidentCapture" component={NurseIncidentCaptureScreen} />
        </Stack.Navigator>
      </ThemeProvider>
    </NavigationContainer>
  );
}

describe('B10 closeout field authorization', () => {
  beforeEach(async () => {
    useDemoRoleStore.getState().setRole('exposed_professional');
    setLocale('fr');
  });

  test('shows only approved Pillar A fields and no legacy location/mechanism/circumstances controls', async () => {
    const view = render(<CaptureHarness />);
    await waitFor(() => expect(view.getByTestId('incident-save-button')).toBeTruthy());

    expect(view.queryByTestId('incident-location-options')).toBeNull();
    expect(view.queryByTestId('incident-mechanism-options')).toBeNull();
    expect(view.queryByTestId('incident-circumstances-control')).toBeNull();
    expect(view.getByTestId('incident-body-fluid-options')).toBeTruthy();
    expect(view.getByTestId('incident-pep-note-input')).toBeTruthy();
  });

  test('maps the exposure setting choice and PEP note as user-owned UI data', async () => {
    const component = render(<CaptureHarness />);
    await waitFor(() => expect(component.getByTestId('incident-save-button')).toBeTruthy());

    fireEvent.changeText(component.getByTestId('incident-pep-note-input'), 'User-owned PEP note');
    fireEvent.press(component.getByTestId('incident-activity-specimen_handling'));

    expect(component.getByTestId('incident-activity-specimen_handling').props.accessibilityState.selected).toBe(true);
    expect(component.getByTestId('incident-pep-note-input').props.value).toBe('User-owned PEP note');
  });
});
