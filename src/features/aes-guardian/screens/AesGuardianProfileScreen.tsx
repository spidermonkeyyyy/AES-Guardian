import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { AppIcon } from '../../../components/AppIcon';
import AppText from '../../../components/AppText';
import { useDemoRoleStore, canAccessClinicianCare, getProductRole } from '../../../core';
import {
  LOCALE_LABELS,
  persistLocale,
  setLocale,
  SUPPORTED_LOCALES,
  t,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { useTheme } from '../../../theme/ThemeContext';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';

export const AesGuardianProfileScreen: React.FC = () => {
  const { colors, isDark } = useTheme();
  const palette = useAesThemePalette();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const { activeContext, setRole } = useDemoRoleStore();
  const productRole = getProductRole(activeContext);
  const isClinician = canAccessClinicianCare(activeContext);

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: palette.canvas }]}
      contentContainerStyle={styles.content}
      testID="nurse-profile-screen"
    >
      <AppText style={[styles.title, { color: palette.textPrimary, textAlign: direction === 'rtl' ? 'right' : 'left' }]}>
        {t('profile.nurse.title', locale)}
      </AppText>
      <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}>
        <View style={styles.identityRow}>
          <View style={[styles.avatar, { backgroundColor: palette.accentGreenMuted }]}>
            <AppIcon name={isClinician ? 'activity' : 'user'} size={22} color={colors.primary} />
          </View>
          <View style={styles.identityCopy}>
            <AppText style={[styles.cardTitle, { color: palette.textPrimary }]}>
              {isClinician ? t('nurse.clinician.title', locale) : t('profile.nurse.role', locale)}
            </AppText>
            <AppText style={[styles.body, { color: palette.textSecondary }]}>
              {t('profile.demoAccountNotice', locale)}
            </AppText>
          </View>
        </View>
        <AppText style={[styles.body, { color: palette.textSecondary }]}>
          {t('nurse.profile.theme', locale)}: {isDark ? t('theme.dark', locale) : t('theme.light', locale)}
        </AppText>
      </View>

      <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}>
        <AppText style={[styles.cardTitle, { color: palette.textPrimary }]}>
          {t('profile.languageSection', locale)}
        </AppText>
        <View style={[styles.languageRow, { flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }]}>
          {SUPPORTED_LOCALES.map((supportedLocale) => {
            const selected = locale === supportedLocale;
            return (
              <TouchableOpacity
                key={supportedLocale}
                accessibilityRole="button"
                accessibilityLabel={LOCALE_LABELS[supportedLocale]}
                accessibilityState={{ selected }}
                onPress={() => {
                  setLocale(supportedLocale);
                  void persistLocale(supportedLocale);
                }}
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
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}>
        <AppText style={[styles.cardTitle, { color: palette.textPrimary }]}>
          {t('profile.nurse.privacyTitle', locale)}
        </AppText>
        <AppText style={[styles.body, { color: palette.textSecondary }]}>
          {t('profile.nurse.privacy', locale)}
        </AppText>
      </View>

      {!isClinician && productRole === 'nurse' ? (
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={t('profile.nurse.clinicianMode', locale)}
          accessibilityHint={t('profile.nurse.clinicianModeDescription', locale)}
          onPress={() => setRole('oh_professional')}
          style={[styles.modeButton, { backgroundColor: palette.surface, borderColor: palette.borderMedium }]}
          testID="nurse-profile-clinician-mode"
        >
          <AppIcon name="shield-check" size={20} color={colors.primary} />
          <AppText style={[styles.modeText, { color: palette.textPrimary }]}>
            {t('profile.nurse.clinicianMode', locale)}
          </AppText>
        </TouchableOpacity>
      ) : null}

      <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}>
        <AppText style={[styles.cardTitle, { color: palette.textPrimary }]}>
          {t('profile.aboutSection', locale)}
        </AppText>
        <AppText style={[styles.body, { color: palette.textSecondary }]}>
          {t('nurse.profile.prototype', locale)}
        </AppText>
      </View>
    </ScrollView>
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
  languageRow: { gap: 8, flexWrap: 'wrap' },
  languageButton: { minHeight: 48, minWidth: 88, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderRadius: 12, paddingHorizontal: 12 },
  languageText: { fontSize: 14, fontWeight: '600' },
  modeButton: { minHeight: 56, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 14, paddingHorizontal: 16, gap: 12 },
  modeText: { flex: 1, fontSize: 15, fontWeight: '600' },
});
