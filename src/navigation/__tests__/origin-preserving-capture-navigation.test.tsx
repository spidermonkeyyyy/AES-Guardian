import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import {
  createNavigationContainerRef,
  NavigationContainer,
  useNavigation,
  useRoute,
  type RouteProp,
} from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Pressable, Text, View } from 'react-native';
import type { NurseFirstAidStepRecord } from '../../core';
import { openIncidentCapture } from '../openIncidentCapture';
import type { RootStackParamList } from '../routes';

type WorkspaceTabs = {
  report: undefined;
  care: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator<WorkspaceTabs>();
const firstAidSteps: NurseFirstAidStepRecord[] = [{
  step: 'wash',
  status: 'completed',
  recordedAt: '2026-12-02T00:00:00.000Z',
}];

function useRootNavigationFromTab() {
  const navigation = useNavigation<BottomTabNavigationProp<WorkspaceTabs>>();
  const rootNavigation = navigation.getParent<NativeStackNavigationProp<RootStackParamList>>();
  if (!rootNavigation) throw new Error('Workspace screen is missing its root stack navigator');
  return rootNavigation;
}

function ReportFixture() {
  const rootNavigation = useRootNavigationFromTab();
  return (
    <View testID="report-origin">
      <Pressable testID="report-open-capture" onPress={() => openIncidentCapture(rootNavigation)}>
        <Text>Open capture</Text>
      </Pressable>
      <Pressable testID="report-open-unrelated" onPress={() => rootNavigation.navigate('urgentFirstAid')}>
        <Text>Open first aid</Text>
      </Pressable>
    </View>
  );
}

function CareFixture() {
  const rootNavigation = useRootNavigationFromTab();
  return (
    <View testID="workspace-care-origin">
      <Pressable testID="workspace-care-open-capture" onPress={() => openIncidentCapture(rootNavigation)}>
        <Text>Open capture</Text>
      </Pressable>
    </View>
  );
}

function WorkspaceFixture() {
  return (
    <Tabs.Navigator
      initialRouteName="report"
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigation }) => (
        <View>
          {(['report', 'care'] as const).map(name => (
            <Pressable
              key={name}
              testID={`tab-${name}`}
              accessibilityState={{ selected: state.routes[state.index]?.name === name }}
              onPress={() => navigation.navigate(name)}
            >
              <Text>{name}</Text>
            </Pressable>
          ))}
        </View>
      )}
    >
      <Tabs.Screen name="report" component={ReportFixture} />
      <Tabs.Screen name="care" component={CareFixture} />
    </Tabs.Navigator>
  );
}

function RootCareFixture() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <View testID="root-care-origin">
      <Pressable testID="root-care-open-capture" onPress={() => openIncidentCapture(navigation)}>
        <Text>Open capture</Text>
      </Pressable>
    </View>
  );
}

function CaptureFixture() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'incidentCapture'>>();
  return (
    <View testID="capture-route">
      <Text testID="capture-params">{JSON.stringify(route.params ?? null)}</Text>
      <Pressable testID="capture-back" onPress={() => navigation.goBack()}>
        <Text>Back</Text>
      </Pressable>
      <Pressable testID="capture-open-root-care" onPress={() => navigation.navigate('personalCare')}>
        <Text>Open root Care</Text>
      </Pressable>
    </View>
  );
}

function FirstAidFixture() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <View testID="first-aid-route">
      <Pressable
        testID="first-aid-open-capture"
        onPress={() => navigation.navigate('incidentCapture', { firstAidSteps })}
      >
        <Text>Record first aid</Text>
      </Pressable>
    </View>
  );
}

function renderNavigation() {
  const navigationRef = createNavigationContainerRef<RootStackParamList>();
  const component = render(
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator initialRouteName="aesGuardianWorkspace" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="aesGuardianWorkspace" component={WorkspaceFixture} />
        <Stack.Screen name="personalCare" component={RootCareFixture} />
        <Stack.Screen name="incidentCapture" component={CaptureFixture} />
        <Stack.Screen name="urgentFirstAid" component={FirstAidFixture} />
      </Stack.Navigator>
    </NavigationContainer>,
  );
  return { component, navigationRef };
}

describe('origin-preserving incident capture navigation', () => {
  it('returns to root Care and removes an earlier capture route before opening another', async () => {
    const { component, navigationRef } = renderNavigation();
    await waitFor(() => expect(component.getByTestId('report-origin')).toBeTruthy());

    fireEvent.press(component.getByTestId('report-open-capture'));
    fireEvent.press(component.getByTestId('capture-open-root-care'));
    expect(navigationRef.getRootState()?.routes.map(route => route.name))
      .toEqual(['aesGuardianWorkspace', 'incidentCapture', 'personalCare']);

    fireEvent.press(component.getByTestId('root-care-open-capture'));
    await waitFor(() => expect(component.getByTestId('capture-route')).toBeTruthy());
    expect(navigationRef.getRootState()?.routes.map(route => route.name))
      .toEqual(['aesGuardianWorkspace', 'personalCare', 'incidentCapture']);

    fireEvent.press(component.getByTestId('capture-back'));
    await waitFor(() => expect(component.getByTestId('root-care-origin')).toBeTruthy());
    expect(navigationRef.getRootState()?.routes.map(route => route.name))
      .toEqual(['aesGuardianWorkspace', 'personalCare']);
  });

  it('returns to the selected workspace Care tab', async () => {
    const { component, navigationRef } = renderNavigation();
    await waitFor(() => expect(component.getByTestId('report-origin')).toBeTruthy());
    fireEvent.press(component.getByTestId('tab-care'));
    expect(component.getByTestId('tab-care').props.accessibilityState.selected).toBe(true);

    fireEvent.press(component.getByTestId('workspace-care-open-capture'));
    expect(navigationRef.getRootState()?.routes.map(route => route.name))
      .toEqual(['aesGuardianWorkspace', 'incidentCapture']);
    fireEvent.press(component.getByTestId('capture-back'));

    await waitFor(() => expect(component.getByTestId('workspace-care-origin')).toBeTruthy());
    expect(component.getByTestId('tab-care').props.accessibilityState.selected).toBe(true);
    expect(navigationRef.getRootState()?.routes.map(route => route.name))
      .toEqual(['aesGuardianWorkspace']);
  });

  it('returns to Report with its selected workspace tab state intact', async () => {
    const { component } = renderNavigation();
    await waitFor(() => expect(component.getByTestId('report-origin')).toBeTruthy());
    fireEvent.press(component.getByTestId('report-open-capture'));
    fireEvent.press(component.getByTestId('capture-back'));

    await waitFor(() => expect(component.getByTestId('report-origin')).toBeTruthy());
    expect(component.getByTestId('tab-report').props.accessibilityState.selected).toBe(true);
  });

  it('does not accumulate capture routes over repeated open and Back cycles', async () => {
    const { component, navigationRef } = renderNavigation();
    await waitFor(() => expect(component.getByTestId('report-origin')).toBeTruthy());

    for (let cycle = 0; cycle < 4; cycle += 1) {
      fireEvent.press(component.getByTestId('report-open-capture'));
      expect(navigationRef.getRootState()?.routes.filter(route => route.name === 'incidentCapture'))
        .toHaveLength(1);
      fireEvent.press(component.getByTestId('capture-back'));
      await waitFor(() => expect(component.getByTestId('report-origin')).toBeTruthy());
      expect(navigationRef.getRootState()?.routes.filter(route => route.name === 'incidentCapture'))
        .toHaveLength(0);
      expect(navigationRef.getRootState()?.routes).toHaveLength(1);
    }
  });

  it('preserves first-aid capture params and unrelated route behavior', async () => {
    const { component, navigationRef } = renderNavigation();
    await waitFor(() => expect(component.getByTestId('report-origin')).toBeTruthy());

    fireEvent.press(component.getByTestId('report-open-unrelated'));
    expect(component.getByTestId('first-aid-route')).toBeTruthy();
    fireEvent.press(component.getByTestId('first-aid-open-capture'));
    expect(component.getByTestId('capture-params').props.children)
      .toBe(JSON.stringify({ firstAidSteps }));
    fireEvent.press(component.getByTestId('capture-back'));

    await waitFor(() => expect(component.getByTestId('first-aid-route')).toBeTruthy());
    expect(navigationRef.getRootState()?.routes.map(route => route.name))
      .toEqual(['aesGuardianWorkspace', 'urgentFirstAid']);
  });
});
