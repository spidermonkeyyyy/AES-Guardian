/**
 * AES Guardian — Screen 2.1: Demo Account Selection Screen
 *
 * First-launch synthetic demonstration persona picker
 * Per UI Blueprint Screen 2.1 and Reference Mapping: Phantom iOS Accounts 1.png.
 *
 * Critical Security & Identity Boundaries:
 * - This application exposes only the NURSE-001: exposed_professional demo role.
 * - Codes (e.g. NURSE-001) are UI demonstration labels for evaluators.
 * - Selection sets active role in the authoritative `useDemoRoleStore`.
 * - Zero real passwords, PINs, or secondary authentication stores.
 */

import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppIcon } from '../../../components/AppIcon';
import { aesTypography, aesSpacing, aesRadii } from '../../../theme/tokens';
import {
  getLayoutRowDirection,
  getLayoutTextAlign,
  t,
  TranslationKey,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import {
  useDemoRoleStore,
  useAcademyAccessStore,
  AesGuardianRole,
} from '../../../core';
import { setFirstLaunchCompleted } from '../utils/onboardingStorage';
import { AesScreenContainer, AesButton, AesOptionCard, AesScreenHeader } from '../components';
import { RootStackParamList } from '../../../navigation/routes';

import AppText from '../../../components/AppText';
import { useAesThemePalette, type AesThemePalette } from '../../../theme/useAesThemePalette';
export interface DemoAccountItem {
  role: AesGuardianRole;
  codeKey: TranslationKey;
  titleKey: TranslationKey;
  descKey: TranslationKey;
}

export const DEMO_ACCOUNTS: DemoAccountItem[] = [
  {
    role: 'exposed_professional',
    codeKey: 'onboarding.picker.role1.code',
    titleKey: 'onboarding.picker.role1.title',
    descKey: 'onboarding.picker.role1.desc',
  },
];

export const DemoAccountPickerScreen: React.FC = () => {
  const aesThemeColors = useAesThemePalette();
  const styles = createStyles(aesThemeColors);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const locale = useLocale();
  const direction = useLayoutDirection();

  const { setRole } = useDemoRoleStore();
  const exitGuest = useAcademyAccessStore((state) => state.exitGuest);
  const [selectedRole, setSelectedRole] = useState<AesGuardianRole>('exposed_professional');
  const [isEntering, setIsEntering] = useState(false);

  const handleEnterWorkspace = async () => {
    if (isEntering) return;
    setIsEntering(true);
    try {
      exitGuest();
      // 1. Authoritative in-memory role selection
      setRole(selectedRole);

      // 2. Mark first launch completed with fail-safe error handling
      try {
        await setFirstLaunchCompleted(true);
      } catch {
        // Non-fatal: in-memory state remains valid, never lock the user out
      }

      // 3. Navigate to workspace
      navigation.replace('aesGuardianWorkspace' as any);
    } finally {
      setIsEntering(false);
    }
  };

  return (
    <AesScreenContainer testID="aes-demo-account-picker-screen">
      <View style={styles.content}>
        <AesScreenHeader
          title={t('onboarding.picker.title', locale)}
          onBack={() => navigation.goBack()}
          testID="aes-demo-account-picker-header"
          style={styles.header}
        />

        {/* Informative Synthetic Identity Banner */}
        <View style={[styles.infoBanner, { flexDirection: getLayoutRowDirection(direction) }]}>
          <AppIcon name="info" size={16} color={aesThemeColors.banners.info.text} style={styles.bannerIcon} />
          <AppText
            style={[
              styles.bannerText,
              { textAlign: getLayoutTextAlign(direction), writingDirection: direction },
            ]}
          >
            {t('onboarding.picker.syntheticNotice', locale)}
          </AppText>
        </View>

        {/* List of 5 Canonical Demo Accounts */}
        <ScrollView
          style={styles.accountScroll}
          contentContainerStyle={styles.accountList}
          showsVerticalScrollIndicator={false}
        >
          {DEMO_ACCOUNTS.map((account) => {
            const isSelected = selectedRole === account.role;
            const code = t(account.codeKey, locale);
            const title = t(account.titleKey, locale);
            const desc = t(account.descKey, locale);

            return (
              <AesOptionCard
                key={account.role}
                title={title}
                subtitle={desc}
                badgeCode={code}
                selected={isSelected}
                onPress={() => setSelectedRole(account.role)}
                variant="radio"
                testID={`demo-account-card-${account.role}`}
                accessibilityLabel={`${code} - ${title} - ${desc}`}
              />
            );
          })}
        </ScrollView>

        {/* Bottom Enter Workspace Action */}
        <View style={styles.bottomBar}>
          <AesButton
            title={t('onboarding.picker.enter', locale)}
            onPress={handleEnterWorkspace}
            variant="primary"
            disabled={isEntering}
            testID="demo-picker-enter-button"
          />
        </View>
      </View>
    </AesScreenContainer>
  );
};

const createStyles = (aesThemeColors: AesThemePalette) => StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: aesSpacing.screenHorizontal,
    paddingVertical: aesSpacing.screenVertical,
  },
  header: {
    paddingTop: aesSpacing.sm,
    marginBottom: aesSpacing.sm,
    gap: aesSpacing.xs,
  },
  title: {
    ...aesTypography.heading1,
    color: aesThemeColors.textPrimary,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: aesSpacing.sm,
    backgroundColor: aesThemeColors.banners.info.bg,
    padding: aesSpacing.md,
    borderRadius: aesRadii.card,
    borderWidth: 1,
    borderColor: aesThemeColors.banners.info.border,
    marginBottom: aesSpacing.sm,
  },
  bannerIcon: {
    marginTop: 2,
  },
  bannerText: {
    ...aesTypography.bodySmall,
    fontSize: 12,
    color: aesThemeColors.banners.info.text,
    flex: 1,
    lineHeight: 16,
  },
  accountScroll: {
    flex: 1,
  },
  accountList: {
    paddingVertical: aesSpacing.xs,
    gap: aesSpacing.xs,
  },
  bottomBar: {
    paddingTop: aesSpacing.md,
    paddingBottom: aesSpacing.xs,
  },
});
