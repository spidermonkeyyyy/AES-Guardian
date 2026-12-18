import React, { useEffect } from 'react';
import { AppState, NativeModules, StatusBar, View } from 'react-native';
import {
  DefaultTheme,
  DarkTheme,
  NavigationContainer,
  createNavigationContainerRef,
} from '@react-navigation/native';
import { useReducedMotion } from 'react-native-reanimated';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from '../theme/ThemeContext';
import {
  AccessScreen,
  AesGuardianProfileScreen,
  DeclarationDetailsScreen,
  DeclarationFormScreen,
  DeclarationListScreen,
  LanguageSelectionScreen,
  NotificationCentreScreen,
  NurseIncidentCaptureScreen,
  NurseIncidentDetailScreen,
  NurseCareHubScreen,
  OhCoordinationDetailScreen,
  OhCoordinationQueueScreen,
  OhFollowUpEventScreen,
  PersonalCareScreen,
  ConsultationPreparationScreen,
  ClinicianCarePlanQueueScreen,
  ClinicianCarePlanDetailScreen,
  PrototypeDisclaimerScreen,
  SplashScreen as AesSplashScreen,
  SubmissionConfirmationScreen,
  UrgentFirstAidScreen,
  AcademyModuleScreen,
  AcademyFavoritesScreen,
  AcademyLandingWithFavoritesScreen,
  AcademyLessonWithFavoriteScreen,
  AcademyGlossaryWithFavoriteScreen,
  AcademyProgressScreen,
  AcademySearchScreen,
  AcademyReferencesScreen,
  DemoAccountPickerScreen,
} from '../features/aes-guardian';
import {
  canAccessClinicianCare,
  canAccessNurseWorkspace,
  getDatabase,
  useAcademyAccessStore,
  useDemoRoleStore,
} from '../core';
import { AcademyRevisionScreen } from '../features/academy/screens/AcademyRevisionScreen';
import { AcademyPracticeScreen } from '../features/academy/screens/AcademyPracticeScreen';
import AppText from '../components/AppText';
import {
  DirectionalStackBackButton,
  DirectionalStackHeaderTitle,
  getDirectionalStackBackSide,
  getLocalizedStackTitle,
} from './DirectionalStackBackButton';
import { RootStackParamList } from './routes';
import { t, useLocale } from '../localization';
import { AesGuardianTabNavigator } from './AesGuardianTabNavigator';
import { findFirstDisallowedGuestRoute } from './academy-access';
import { useLocalNotificationStore } from '../notifications/localNotifications';
import { useAcademySessionStore } from '../features/academy/session';

const Stack = createNativeStackNavigator<RootStackParamList>();
export const appNavigationRef = createNavigationContainerRef<RootStackParamList>();

const AppStatusBar: React.FC = () => {
  const { colors, isDark } = useTheme();

  return (
    <StatusBar
      barStyle={isDark ? 'light-content' : 'dark-content'}
      backgroundColor={colors.background}
      animated
    />
  );
};

export function getStackTransitionOptions(
  reduceMotion: boolean,
): { animation: 'default' | 'none' } {
  return { animation: reduceMotion ? 'none' : 'default' };
}

interface AppNavigatorProps {
  databaseReady?: boolean;
  databaseError?: string | null;
  onRetryDatabase?: () => void;
}

export default function AppNavigator({
  databaseReady = true,
  databaseError = null,
  onRetryDatabase,
}: AppNavigatorProps) {
  const { colors, isDark } = useTheme();
  const { activeContext } = useDemoRoleStore();
  const demoRoleSelected = useDemoRoleStore((state) => state.demoRoleSelected);
  const isGuest = useAcademyAccessStore((state) => state.isGuest);
  const clinicianMode = !isGuest && demoRoleSelected && canAccessClinicianCare(activeContext);
  const nurseMode = !isGuest && demoRoleSelected && canAccessNurseWorkspace(activeContext);
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  const baseTheme = isDark ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      primary: colors.primary,
      notification: colors.destructive,
    },
  };

  useEffect(() => {
    if (!isGuest) return;
    if (!appNavigationRef.isReady()) return;
    appNavigationRef.resetRoot({ index: 0, routes: [{ name: 'academy' }] });
  }, [isGuest]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (appState) => {
      if (appState === 'active') {
        useAcademySessionStore.getState().markActive();
      } else if (appState === 'background' || appState === 'inactive') {
        useAcademySessionStore.getState().markBackground();
      }
    });
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    void useLocalNotificationStore.getState().initialize()
      .then(() => useLocalNotificationStore.getState().reconcile(activeContext));
  }, [activeContext.role, activeContext.userId]);

  useEffect(() => {
    const module = NativeModules.SanadLocalNotifications as {
      getLaunchPayload?: () => Promise<{ incidentId: number; milestoneId: number } | null>;
      clearLaunchPayload?: () => Promise<void>;
    } | undefined;
    const getLaunchPayload = module?.getLaunchPayload;
    if (!getLaunchPayload || !appNavigationRef.isReady()) return;
    let active = true;
    void getLaunchPayload()
      .then(async (payload) => {
        if (!active || !payload) return;
        const current = useDemoRoleStore.getState().activeContext;
        if (
          current.isAuthenticated &&
          current.role === 'exposed_professional' &&
          typeof current.userId === 'number'
        ) {
          const incident = await getDatabase().getNurseIncidentById(payload.incidentId, current.userId);
          if (incident?.status === 'recorded' && appNavigationRef.isReady()) {
            appNavigationRef.navigate('nurseIncidentDetail', { incidentId: payload.incidentId });
          }
        }
        await module.clearLaunchPayload?.();
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [activeContext.role, activeContext.userId, demoRoleSelected]);

  useEffect(() => {
    const module = NativeModules.SanadLocalNotifications as {
      getLaunchPayload?: () => Promise<{ incidentId: number; milestoneId: number } | null>;
      clearLaunchPayload?: () => Promise<void>;
    } | undefined;
    const getLaunchPayload = module?.getLaunchPayload;
    if (!getLaunchPayload) return;
    let processing = false;
    const handlePayload = async () => {
      if (processing) return;
      processing = true;
      try {
        const payload = await getLaunchPayload();
        if (!payload) return;
        const current = useDemoRoleStore.getState().activeContext;
        if (
          current.isAuthenticated &&
          current.role === 'exposed_professional' &&
          typeof current.userId === 'number'
        ) {
          const incident = await getDatabase().getNurseIncidentById(payload.incidentId, current.userId);
          if (incident?.status === 'recorded' && appNavigationRef.isReady()) {
            appNavigationRef.navigate('nurseIncidentDetail', { incidentId: payload.incidentId });
          }
        }
        await module.clearLaunchPayload?.();
      } catch {
        await module.clearLaunchPayload?.();
      } finally {
        processing = false;
      }
    };
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') void handlePayload();
    });
    return () => subscription.remove();
  }, []);

  const enforceGuestNavigationBoundary = (state: unknown) => {
    if (!isGuest || !state || typeof state !== 'object') return;
    if (findFirstDisallowedGuestRoute(state as { routes?: Array<{ name: string; state?: unknown }> })) {
      appNavigationRef.resetRoot({ index: 0, routes: [{ name: 'academy' }] });
    }
  };

  return (
    <NavigationContainer
      ref={appNavigationRef}
      theme={navigationTheme}
      onStateChange={enforceGuestNavigationBoundary}
      onUnhandledAction={() => {
        if (isGuest) {
          appNavigationRef.resetRoot({ index: 0, routes: [{ name: 'academy' }] });
        }
      }}
    >
      <>
        <AppStatusBar />
        <Stack.Navigator
          initialRouteName="aesSplash"
          screenOptions={({ route }) => ({
            ...getStackTransitionOptions(reduceMotion),
            headerShown: true,
            headerBackVisible: false,
            headerTitleAlign: 'center',
            headerStyle: { backgroundColor: colors.card },
            headerTintColor: colors.foreground,
            headerTitle: ({ children }) => (
              <DirectionalStackHeaderTitle>
                {getLocalizedStackTitle(route.name, children ?? route.name, locale)}
              </DirectionalStackHeaderTitle>
            ),
            headerLeft: () => getDirectionalStackBackSide(locale) === 'left'
              ? <DirectionalStackBackButton side="left" />
              : null,
            headerRight: () => getDirectionalStackBackSide(locale) === 'right'
              ? <DirectionalStackBackButton side="right" />
              : null,
            headerTitleStyle: { color: colors.foreground },
            contentStyle: {
              backgroundColor: colors.background,
              direction: locale === 'ar' ? 'rtl' : 'ltr',
            },
          })}
        >
        <Stack.Screen name="aesSplash" options={{ headerShown: false }}>
          {() => (
            <AesSplashScreen
              databaseReady={databaseReady}
              databaseError={databaseError}
              onRetry={onRetryDatabase}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="aesAccess" component={AccessScreen} options={{ headerShown: false }} />
        <Stack.Screen name="aesLanguageSelect" component={LanguageSelectionScreen} options={{ headerShown: false }} />
        <Stack.Screen name="aesDisclaimer" component={PrototypeDisclaimerScreen} options={{ headerShown: false }} />
        <Stack.Screen name="aesDemoPicker" component={DemoAccountPickerScreen} options={{ headerShown: false }} />
        <Stack.Screen name="academy" component={AcademyLandingWithFavoritesScreen} options={{ headerShown: false }} />
        <Stack.Screen name="academyModule" component={AcademyModuleScreen} options={{ headerShown: false }} />
        <Stack.Screen name="academyLesson" component={AcademyLessonWithFavoriteScreen} options={{ headerShown: false }} />
        <Stack.Screen name="academyGlossary" component={AcademyGlossaryWithFavoriteScreen} options={{ headerShown: false }} />
        <Stack.Screen name="academyFavorites" component={AcademyFavoritesScreen} options={{ headerShown: false }} />
        <Stack.Screen name="academyProgress" component={AcademyProgressScreen} options={{ headerShown: false }} />
        <Stack.Screen name="academySearch" component={AcademySearchScreen} options={{ headerShown: false }} />
        <Stack.Screen name="academyReferences" component={AcademyReferencesScreen} options={{ headerShown: false }} />
        <Stack.Screen name="academyRevision" component={AcademyRevisionScreen} options={{ headerShown: false }} />
        <Stack.Screen name="academyPractice" component={AcademyPracticeScreen} options={{ headerShown: false }} />
        <Stack.Screen
          name="aesGuardianWorkspace"
          component={AesGuardianTabNavigator}
          options={{ headerShown: false }}
        />
        {nurseMode ? (
          <>
            <Stack.Screen
              name="declarations"
              component={DeclarationListScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="newDeclaration"
              component={DeclarationFormScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="declarationDetails"
              component={DeclarationDetailsScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen name="submissionConfirmation" component={SubmissionConfirmationScreen} options={{ headerShown: false }} />
            <Stack.Screen
              name="nurseIncidentDetail"
              component={NurseIncidentDetailRoute}
              options={{ headerShown: false }}
            />
            <Stack.Screen name="nurseIncidentList" component={NurseIncidentListRoute} />
            <Stack.Screen name="aesGuardianProfile" component={AesGuardianProfileScreen} />
          </>
        ) : null}
        {nurseMode || clinicianMode ? (
          <Stack.Screen name="notificationCentre" component={NotificationCentreScreen} />
        ) : null}
        {clinicianMode ? (
          <>
            <Stack.Screen name="clinicianCareQueue" component={ClinicianCareQueueRoute} />
            <Stack.Screen name="clinicianCareDetail" component={LegacyClinicianCareDetailRoute} />
            <Stack.Screen name="clinicianCarePlanDetail" component={ClinicianCarePlanDetailRoute} />
            <Stack.Screen name="ohCoordinationQueue" component={LegacyClinicianCareQueueRoute} />
            <Stack.Screen name="ohCoordinationDetail" component={LegacyClinicianCareDetailRoute} />
            <Stack.Screen name="recordFollowUpEvent" component={ClinicianFollowUpRoute} />
          </>
        ) : null}
        <Stack.Screen name="urgentFirstAid" options={{ headerShown: false }}>
          {() => <NurseUrgentFirstAidRoute />}
        </Stack.Screen>
        <Stack.Screen name="personalCare" options={{ headerShown: false }}>
          {() => <NursePersonalCareRoute />}
        </Stack.Screen>
        <Stack.Screen name="consultationPreparation" options={{ headerShown: false }}>
          {() => <ConsultationPreparationRoute />}
        </Stack.Screen>
        <Stack.Screen name="incidentCapture" options={{ headerShown: false }}>
          {() => <NurseIncidentCaptureRoute />}
        </Stack.Screen>
        </Stack.Navigator>
      </>
    </NavigationContainer>
  );
}

const ClinicianCareQueueRoute: React.FC = () => {
  const { activeContext } = useDemoRoleStore();
  return canAccessClinicianCare(activeContext)
    ? <ClinicianCarePlanQueueScreen />
    : <RestrictedRoleRoute />;
};

const LegacyClinicianCareDetailRoute: React.FC = () => {
  const { activeContext } = useDemoRoleStore();
  return canAccessClinicianCare(activeContext)
    ? <OhCoordinationDetailScreen />
    : <RestrictedRoleRoute />;
};

const NurseIncidentDetailRoute: React.FC = () => {
  const { activeContext } = useDemoRoleStore();
  return canAccessNurseWorkspace(activeContext)
    ? <NurseIncidentDetailScreen />
    : <RestrictedRoleRoute />;
};

const NurseIncidentListRoute: React.FC = () => {
  const { activeContext } = useDemoRoleStore();
  return canAccessNurseWorkspace(activeContext)
    ? <NurseCareHubScreen />
    : <RestrictedRoleRoute />;
};

const ClinicianCarePlanDetailRoute: React.FC = () => {
  const { activeContext } = useDemoRoleStore();
  return canAccessClinicianCare(activeContext)
    ? <ClinicianCarePlanDetailScreen />
    : <RestrictedRoleRoute />;
};

const LegacyClinicianCareQueueRoute: React.FC = () => {
  const { activeContext } = useDemoRoleStore();
  return canAccessClinicianCare(activeContext)
    ? <OhCoordinationQueueScreen />
    : <RestrictedRoleRoute />;
};

const ClinicianFollowUpRoute: React.FC = () => {
  const { activeContext } = useDemoRoleStore();
  return canAccessClinicianCare(activeContext)
    ? <OhFollowUpEventScreen />
    : <RestrictedRoleRoute />;
};

const NurseUrgentFirstAidRoute: React.FC = () => {
  const { activeContext } = useDemoRoleStore();
  return canAccessNurseWorkspace(activeContext)
    ? <UrgentFirstAidScreen />
    : <RestrictedRoleRoute />;
};

const NursePersonalCareRoute: React.FC = () => {
  const { activeContext } = useDemoRoleStore();
  return canAccessNurseWorkspace(activeContext)
    ? <PersonalCareScreen />
    : <RestrictedRoleRoute />;
};

const ConsultationPreparationRoute: React.FC = () => {
  const { activeContext } = useDemoRoleStore();
  return canAccessNurseWorkspace(activeContext)
    ? <ConsultationPreparationScreen />
    : <RestrictedRoleRoute />;
};

const NurseIncidentCaptureRoute: React.FC = () => {
  const { activeContext } = useDemoRoleStore();
  return canAccessNurseWorkspace(activeContext)
    ? <NurseIncidentCaptureScreen />
    : <RestrictedRoleRoute />;
};

const RestrictedRoleRoute: React.FC = () => {
  const { colors } = useTheme();
  const locale = useLocale();
  return (
    <View
      style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: colors.background }}
      testID="restricted-role-route"
    >
      <AppText accessibilityRole="alert" style={{ color: colors.foreground, textAlign: 'center' }}>
        {t('role.accessDenied', locale)}
      </AppText>
    </View>
  );
};
