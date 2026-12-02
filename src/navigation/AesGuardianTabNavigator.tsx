import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  canAccessClinicianCare,
  canAccessNurseWorkspace,
  useAcademyAccessStore,
  useDemoRoleStore,
} from '../core';
import {
  AesGuardianProfileScreen,
  ClinicianModeHomeScreen,
  NurseCareHubScreen,
  PersonalCareScreen,
  NurseEducationHomeScreen,
  NurseHomeScreen,
  NurseReportScreen,
  AcademyLandingScreen,
} from '../features/aes-guardian';
import AppText from '../components/AppText';
import { AppIconName } from '../components/AppIcon';
import { t, TranslationKey, useLocale } from '../localization';
import { useTheme } from '../theme/ThemeContext';
import LiquidGlassNavigation from './LiquidGlassNavigation';

export type AesGuardianTabParamList = {
  home: undefined;
  education: undefined;
  report: undefined;
  care: undefined;
  profile: undefined;
};

type PrimaryDestinationKey = keyof AesGuardianTabParamList;
type DestinationScreen = React.ComponentType;

export interface PrimaryDestination {
  key: PrimaryDestinationKey;
  labelKey: TranslationKey;
  icon: AppIconName;
  component: DestinationScreen;
}

const Tab = createBottomTabNavigator<AesGuardianTabParamList>();

const PersonalCareTabScreen: React.FC = () => (
  PersonalCareScreen
    ? <PersonalCareScreen includeBottomSafeArea={false} />
    : <NurseCareHubScreen />
);

const NURSE_DESTINATIONS: PrimaryDestination[] = [
  { key: 'home', labelKey: 'navigation.tab.home', icon: 'home', component: NurseHomeScreen },
  { key: 'education', labelKey: 'navigation.tab.education', icon: 'book', component: NurseEducationHomeScreen },
  { key: 'report', labelKey: 'navigation.tab.report', icon: 'document-add', component: NurseReportScreen },
  {
    key: 'care',
    labelKey: 'navigation.tab.care',
    icon: 'activity',
    component: PersonalCareTabScreen,
  },
  { key: 'profile', labelKey: 'navigation.tab.profile', icon: 'user', component: AesGuardianProfileScreen },
];

export function getPrimaryDestinations(
  context: Parameters<typeof canAccessNurseWorkspace>[0],
): PrimaryDestination[] {
  return canAccessNurseWorkspace(context) ? [...NURSE_DESTINATIONS] : [];
}

const RestrictedModeScreen: React.FC = () => {
  const { colors } = useTheme();
  const locale = useLocale();
  return (
    <AppText
      accessibilityRole="alert"
      style={{ flex: 1, color: colors.foreground, backgroundColor: colors.background, textAlign: 'center', textAlignVertical: 'center', padding: 24 }}
      testID="restricted-role-screen"
    >
      {t('role.accessDenied', locale)}
    </AppText>
  );
};

export const AesGuardianTabNavigator: React.FC = () => {
  const { activeContext } = useDemoRoleStore();
  const demoRoleSelected = useDemoRoleStore((state) => state.demoRoleSelected);
  const isGuest = useAcademyAccessStore((state) => state.isGuest);
  const { colors } = useTheme();
  const locale = useLocale();

  if (isGuest) return <AcademyLandingScreen />;
  if (!demoRoleSelected) return <RestrictedModeScreen />;

  if (canAccessClinicianCare(activeContext)) return <ClinicianModeHomeScreen />;
  if (!canAccessNurseWorkspace(activeContext)) return <RestrictedModeScreen />;

  return (
    <Tab.Navigator
      key={`${activeContext.role}:${activeContext.userId ?? 'no-user'}`}
      initialRouteName="home"
      sceneContainerStyle={{ backgroundColor: colors.background }}
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
      }}
      tabBar={({ state, navigation }) => {
        const activeKey = state.routes[state.index]?.name ?? 'home';
        return (
          <LiquidGlassNavigation
            items={NURSE_DESTINATIONS.map((destination) => ({
              key: destination.key,
              label: t(destination.labelKey, locale),
              icon: destination.icon,
              accessibilityLabel: t(destination.labelKey, locale),
            }))}
            activeKey={activeKey}
            accessibilityLabel={t('navigation.tab.accessibility', locale)}
            onSelect={(key) => {
              if (state.routes.some((route) => route.name === key)) {
                navigation.navigate(key as PrimaryDestinationKey);
              }
            }}
          />
        );
      }}
    >
      {NURSE_DESTINATIONS.map((destination) => {
        const ScreenComponent = destination.component;
        return (
          <Tab.Screen
            key={destination.key}
            name={destination.key}
            component={ScreenComponent}
            options={{ title: t(destination.labelKey, locale) }}
          />
        );
      })}
    </Tab.Navigator>
  );
};

export default AesGuardianTabNavigator;
