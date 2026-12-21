import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppIcon } from '../../../components/AppIcon';
import AppText from '../../../components/AppText';
import { SanadPressable } from '../../../components/SanadPressable';
import { useDemoRoleStore, canAccessClinicianCare } from '../../../core';
import {
  LOCALE_LABELS,
  persistLocale,
  setLocale,
  RELEASE_LOCALES,
  t,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { useTheme } from '../../../theme/ThemeContext';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import { useBiometricStore } from '../../../privacy/biometric';
import { RootStackParamList } from '../../../navigation/routes';
import { useLocalNotificationStore } from '../../../notifications/localNotifications';
import { triggerTactileFeedback } from '../../../utils/haptics';

export const AesGuardianProfileScreen: React.FC = () => {
  const { colors, themeMode, setThemeMode, isDark } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const palette = useAesThemePalette();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const { activeContext } = useDemoRoleStore();
  const isClinician = canAccessClinicianCare(activeContext);
  const biometricEnabled = useBiometricStore((state) => state.enabled);
  const biometricInitialized = useBiometricStore((state) => state.initialized);
  const biometricAvailability = useBiometricStore((state) => state.availability);
  const enableBiometric = useBiometricStore((state) => state.enable);
  const disableBiometric = useBiometricStore((state) => state.disable);
  const refreshBiometric = useBiometricStore((state) => state.refreshAvailability);
  const [biometricStatus, setBiometricStatus] = React.useState<'idle' | 'cancelled' | 'failed' | 'lockout'>('idle');
  const initializeNotifications = useLocalNotificationStore((state) => state.initialize);
  const biometricToggleInProgressRef = React.useRef(false);

  React.useEffect(() => {
    void refreshBiometric();
  }, [refreshBiometric]);

  React.useEffect(() => {
    void initializeNotifications();
  }, [initializeNotifications]);

  const handleBiometricToggle = async () => {
    if (biometricToggleInProgressRef.current || !biometricInitialized) return;
    biometricToggleInProgressRef.current = true;
    const wasEnabled = biometricEnabled;
    setBiometricStatus('idle');
    try {
      if (wasEnabled) {
        const result = await disableBiometric({
          title: t('biometric.promptTitle', locale),
          subtitle: t('biometric.promptSubtitle', locale),
          cancel: t('biometric.cancel', locale),
        });
        if (!result.success) {
          if (result.code === 'CANCELLED') setBiometricStatus('cancelled');
          else if (result.code === 'LOCKOUT') setBiometricStatus('lockout');
          else setBiometricStatus('failed');
          return;
        }
      } else {
        if (!biometricAvailability.available) return;
        const result = await enableBiometric({
          title: t('biometric.promptTitle', locale),
          subtitle: t('biometric.promptSubtitle', locale),
          cancel: t('biometric.cancel', locale),
        });
        if (!result.success) {
          if (result.code === 'CANCELLED') setBiometricStatus('cancelled');
          else if (result.code === 'LOCKOUT') setBiometricStatus('lockout');
          else setBiometricStatus('failed');
          return;
        }
      }

      if (useBiometricStore.getState().enabled !== wasEnabled) {
        triggerTactileFeedback('toggle');
      }
    } finally {
      biometricToggleInProgressRef.current = false;
    }
  };

  const rowDirection = direction === 'rtl' ? 'row-reverse' : 'row';
  const alignedText = {
    textAlign: direction === 'rtl' ? 'right' as const : 'left' as const,
    writingDirection: direction,
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={styles.root} testID="nurse-profile-safe-area">
    <ScrollView
      style={[styles.root, { backgroundColor: palette.canvas }]}
      contentContainerStyle={styles.content}
      testID="nurse-profile-screen"
    >
      <AppText style={[styles.title, { color: palette.textPrimary }, alignedText]}>
        {t('profile.nurse.title', locale)}
      </AppText>
      <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}>
        <View style={[styles.identityRow, { flexDirection: rowDirection }]}>
          <View style={[styles.avatar, { backgroundColor: palette.accentGreenMuted }]}>
            <AppIcon name={isClinician ? 'activity' : 'user'} size={22} color={colors.primary} />
          </View>
          <View style={styles.identityCopy}>
            <AppText style={[styles.cardTitle, { color: palette.textPrimary }, alignedText]}>
              {isClinician ? t('nurse.clinician.title', locale) : t('profile.nurse.role', locale)}
            </AppText>
            <AppText style={[styles.body, { color: palette.textSecondary }, alignedText]}>
              {t('profile.demoAccountNotice', locale)}
            </AppText>
          </View>
        </View>
      </View>

      <View
        style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
        testID="nurse-profile-local-notifications-card"
      >
        <AppText style={[styles.cardTitle, { color: palette.textPrimary }, alignedText]}>
          {t('notification.localSettingsTitle', locale)}
        </AppText>
        <AppText style={[styles.body, { color: palette.textSecondary }, alignedText]}>
          {t('notification.localSettingsDescription', locale)}
        </AppText>
      </View>

      <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}>
        <AppText style={[styles.cardTitle, { color: palette.textPrimary }, alignedText]}>
          {t('theme.appearance', locale)}
        </AppText>
        <View style={[styles.appearanceRow, { flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }]}>
          {(['system', 'light', 'dark'] as const).map((mode) => {
            const selected = themeMode === mode;
            const labelKey = mode === 'system'
              ? 'theme.system'
              : mode === 'light'
                ? 'theme.light'
                : 'theme.dark';
            return (
              <SanadPressable
                key={mode}
                accessibilityRole="radio"
                accessibilityLabel={t(labelKey, locale)}
                accessibilityState={{ selected }}
                onPress={() => {
                  if (themeMode === mode) return;
                  setThemeMode(mode);
                  triggerTactileFeedback('selection');
                }}
                pressedOpacity={0.86}
                rippleTone={selected ? 'inverse' : 'surface'}
                clipRipple
                style={[
                  styles.appearanceButton,
                  {
                    backgroundColor: selected ? palette.primaryAction : palette.surface,
                    borderColor: selected ? palette.primaryAction : palette.borderMedium,
                  },
                ]}
                testID={`nurse-profile-theme-${mode}`}
              >
                <AppText style={[styles.appearanceText, { color: selected ? palette.textInverse : palette.textPrimary }]}>
                  {t(labelKey, locale)}
                </AppText>
              </SanadPressable>
            );
          })}
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}>
        <AppText style={[styles.cardTitle, { color: palette.textPrimary }, alignedText]}>
          {t('profile.languageSection', locale)}
        </AppText>
        <View style={[styles.languageRow, { flexDirection: rowDirection }]}>
          {RELEASE_LOCALES.map((supportedLocale) => {
            const selected = locale === supportedLocale;
            return (
              <SanadPressable
                key={supportedLocale}
                accessibilityRole="button"
                accessibilityLabel={LOCALE_LABELS[supportedLocale]}
                accessibilityState={{ selected }}
                onPress={() => {
                  if (locale === supportedLocale) return;
                  setLocale(supportedLocale);
                  void persistLocale(supportedLocale);
                  triggerTactileFeedback('selection');
                }}
                pressedOpacity={0.86}
                rippleTone={selected ? 'inverse' : 'surface'}
                clipRipple
                style={[
                  styles.languageButton,
                  {
                    backgroundColor: selected ? palette.primaryAction : palette.surface,
                    borderColor: selected ? palette.primaryAction : palette.borderMedium,
                  },
                ]}
                testID={`nurse-profile-language-${supportedLocale}`}
              >
                <AppText style={[styles.languageText, { color: selected ? palette.textInverse : palette.textPrimary }]}>
                  {LOCALE_LABELS[supportedLocale]}
                </AppText>
              </SanadPressable>
            );
          })}
        </View>
      </View>

      <SanadPressable
        accessibilityRole="button"
        accessibilityLabel={t('academy.glossary.title', locale)}
        onPress={() => navigation.navigate('academyGlossary')}
        pressedOpacity={0.86}
        rippleTone="surface"
        clipRipple
        style={[styles.modeButton, { flexDirection: rowDirection, backgroundColor: palette.surface, borderColor: palette.borderMedium }]}
        testID="nurse-profile-help"
      >
        <AppIcon name="help-circle" size={20} color={colors.primary} />
        <AppText style={[styles.modeText, { color: palette.textPrimary }, alignedText]}>
          {t('profile.helpCenterLink', locale)}
        </AppText>
        <AppIcon name="forward-chevron" size={18} color={palette.textSecondary} decorative />
      </SanadPressable>

      <View
        style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
        testID="nurse-profile-biometric-card"
      >
        <AppText style={[styles.cardTitle, { color: palette.textPrimary }, alignedText]}>
          {t('biometric.settingsTitle', locale)}
        </AppText>
        <AppText style={[styles.body, { color: palette.textSecondary }, alignedText]}>
          {t('biometric.settingsDescription', locale)}
        </AppText>
        <SanadPressable
          accessibilityRole="switch"
          accessibilityLabel={t('biometric.settingsTitle', locale)}
          accessibilityHint={biometricAvailability.available
            ? t('biometric.settingsHint', locale)
            : t('biometric.unavailableHint', locale)}
          accessibilityState={{
            checked: biometricEnabled,
            disabled: !biometricInitialized || (!biometricAvailability.available && !biometricEnabled),
          }}
          onPress={handleBiometricToggle}
          disabled={!biometricInitialized || (!biometricAvailability.available && !biometricEnabled)}
          disabledOpacity={1}
          pressedOpacity={0.86}
          rippleTone={biometricEnabled ? 'inverse' : 'surface'}
          clipRipple
          style={[
            styles.biometricButton,
            {
              flexDirection: rowDirection,
              backgroundColor: biometricEnabled ? palette.primaryAction : palette.surface,
              borderColor: !biometricAvailability.available && isDark
                ? palette.borderSubdued
                : biometricAvailability.available
                  ? palette.primaryAction
                  : palette.borderMedium,
              opacity: !biometricInitialized || !biometricAvailability.available ? 0.55 : 1,
            },
          ]}
          testID="nurse-profile-biometric-toggle"
        >
          <AppText
            style={[
              styles.biometricText,
              { color: biometricEnabled ? palette.textInverse : palette.textPrimary, textAlign: direction === 'rtl' ? 'right' : 'left' },
            ]}
          >
            {biometricEnabled
              ? t('biometric.enabled', locale)
              : biometricAvailability.available
                ? t('biometric.disabled', locale)
                : t('biometric.unavailable', locale)}
          </AppText>
        </SanadPressable>
        {!biometricAvailability.available ? (
          <AppText
            style={[styles.body, { color: palette.textSecondary }, alignedText]}
            testID="nurse-profile-biometric-unavailable"
          >
            {t('biometric.unavailableDescription', locale)}
          </AppText>
        ) : null}
        {biometricStatus === 'cancelled' ? (
          <AppText style={[styles.body, { color: palette.textSecondary }, alignedText]}>
            {t('biometric.cancelled', locale)}
          </AppText>
        ) : null}
        {biometricStatus === 'lockout' ? (
          <AppText style={[styles.body, { color: palette.textSecondary }, alignedText]}>
            {t('biometric.lockout', locale)}
          </AppText>
        ) : null}
        {biometricStatus === 'failed' ? (
          <AppText style={[styles.body, { color: palette.textSecondary }, alignedText]}>
            {t('biometric.failed', locale)}
          </AppText>
        ) : null}
      </View>

      <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}>
        <AppText style={[styles.cardTitle, { color: palette.textPrimary }, alignedText]}>
          {t('profile.nurse.privacyTitle', locale)}
        </AppText>
        <AppText style={[styles.body, { color: palette.textSecondary }, alignedText]}>
          {t('profile.nurse.privacy', locale)}
        </AppText>
      </View>

      <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}>
        <AppText
          style={[
            styles.cardTitle,
            {
              color: palette.textPrimary,
              textAlign: direction === 'rtl' ? 'right' : 'left',
              writingDirection: direction,
            },
          ]}
          testID="nurse-profile-about-section-heading"
        >
          {t('profile.aboutSection', locale)}
        </AppText>
        <AppText
          style={[
            styles.body,
            {
              color: palette.textSecondary,
              textAlign: direction === 'rtl' ? 'right' : 'left',
              writingDirection: direction,
            },
          ]}
          testID="nurse-profile-prototype-paragraph"
        >
          {locale === 'ar'
            ? `\u200F${t('nurse.profile.prototype', locale)}`
            : t('nurse.profile.prototype', locale)}
        </AppText>
      </View>
    </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: 20, gap: 14, paddingBottom: 36 },
  title: { fontSize: 26, fontWeight: '700', lineHeight: 34 },
  card: { borderWidth: StyleSheet.hairlineWidth, borderRadius: 16, padding: 16, gap: 14 },
  identityRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  identityCopy: { flex: 1, gap: 3 },
  cardTitle: { fontSize: 16, fontWeight: '700', lineHeight: 22 },
  body: { fontSize: 14, lineHeight: 21 },
  languageRow: { flexDirection: 'row', gap: 8, width: '100%' },
  languageButton: { flex: 1, minHeight: 48, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderRadius: 12, paddingHorizontal: 8, paddingVertical: 10 },
  languageText: { fontSize: 14, fontWeight: '600', textAlign: 'center' },
  biometricButton: { minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10, gap: 10 },
  biometricText: { flex: 1, fontSize: 14, fontWeight: '700', lineHeight: 20, textAlign: 'center' },
  appearanceRow: { flexDirection: 'row', gap: 8, width: '100%' },
  appearanceButton: { flex: 1, minHeight: 48, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderRadius: 12, paddingHorizontal: 8, paddingVertical: 10 },
  appearanceText: { fontSize: 14, fontWeight: '600', textAlign: 'center' },
  modeButton: { minHeight: 56, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12, gap: 12 },
  modeText: { flex: 1, fontSize: 15, fontWeight: '600' },
});
