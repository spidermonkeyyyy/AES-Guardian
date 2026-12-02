import React, { useEffect } from 'react';
import { View } from 'react-native';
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
  HelpGlossaryScreen,
  LanguageSelectionScreen,
  NotificationCentreScreen,
  NurseIncidentCaptureScreen,
  OhCoordinationDetailScreen,
  OhCoordinationQueueScreen,
  OhFollowUpEventScreen,
  PersonalCareScreen,
  ClinicianCarePlanQueueScreen,
  ClinicianCarePlanDetailScreen,
  PrototypeDisclaimerScreen,
  SplashScreen as AesSplashScreen,
  SubmissionConfirmationScreen,
  UrgentFirstAidScreen,
  AcademyLandingScreen,
  AcademyModuleScreen,
  AcademyLessonReaderScreen,
  AcademyGlossaryScreen,
  AcademyProgressScreen,
  AcademyMissionsScreen,
  AcademySearchScreen,
  DemoAccountPickerScreen,
} from '../features/aes-guardian';
import {
  canAccessClinicianCare,
  canAccessNurseWorkspace,
  useAcademyAccessStore,
  useDemoRoleStore,
} from '../core';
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

const Stack = createNativeStackNavigator<RootStackParamList>();
export const appNavigationRef = createNavigationContainerRef<RootStackParamList>();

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
        <Stack.Screen name="academy" component={AcademyLandingScreen} options={{ headerShown: false }} />
        <Stack.Screen name="academyModule" component={AcademyModuleScreen} options={{ headerShown: false }} />
        <Stack.Screen name="academyLesson" component={AcademyLessonReaderScreen} options={{ headerShown: false }} />
        <Stack.Screen name="academyGlossary" component={AcademyGlossaryScreen} options={{ headerShown: false }} />
        <Stack.Screen name="academyProgress" component={AcademyProgressScreen} options={{ headerShown: false }} />
        <Stack.Screen name="academyMissions" component={AcademyMissionsScreen} options={{ headerShown: false }} />
        <Stack.Screen name="academySearch" component={AcademySearchScreen} options={{ headerShown: false }} />
        <Stack.Screen
          name="helpGlossary"
          component={HelpGlossaryScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="aesGuardianWorkspace"
          component={AesGuardianTabNavigator}
          options={{ headerShown: false }}
        />
        {nurseMode ? (
          <>
            <Stack.Screen name="declarations" component={DeclarationListScreen} />
            <Stack.Screen
              name="newDeclaration"
              component={DeclarationFormScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen name="declarationDetails" component={DeclarationDetailsScreen} />
            <Stack.Screen name="submissionConfirmation" component={SubmissionConfirmationScreen} options={{ headerShown: false }} />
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
          {() => isGuest ? <RestrictedRoleRoute /> : <UrgentFirstAidScreen />}
        </Stack.Screen>
        <Stack.Screen name="personalCare" options={{ headerShown: false }}>
          {() => isGuest ? <RestrictedRoleRoute /> : <PersonalCareScreen />}
        </Stack.Screen>
        <Stack.Screen name="incidentCapture" options={{ headerShown: false }}>
          {() => isGuest ? <RestrictedRoleRoute /> : <NurseIncidentCaptureScreen />}
        </Stack.Screen>
      </Stack.Navigator>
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

const RestrictedRoleRoute: React.FC = () => {
  const { colors } = useTheme();
  const locale = useLocale();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: colors.background }}>
      <AppText accessibilityRole="alert" style={{ color: colors.foreground, textAlign: 'center' }}>
        {t('role.accessDenied', locale)}
      </AppText>
    </View>
  );
};
