import { CommonActions } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from './routes';

type RootNavigation = NativeStackNavigationProp<RootStackParamList>;

export function openIncidentCapture(
  navigation: RootNavigation,
  params?: RootStackParamList['incidentCapture'],
): void {
  const state = navigation.getState();
  const routes = state.routes.filter(route => route.name !== 'incidentCapture');

  // Keep the originating route and nested state while replacing stale capture entries.
  navigation.dispatch(CommonActions.reset({
    ...state,
    routes: [...routes, { name: 'incidentCapture', params }],
    index: routes.length,
  }));
}
