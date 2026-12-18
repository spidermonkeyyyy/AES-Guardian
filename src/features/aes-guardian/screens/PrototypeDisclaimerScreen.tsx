/**
 * AES Guardian — Screen 1.4: Prototype Disclaimer Screen
 *
 * Mandatory academic prototype disclaimer & ethical boundaries sheet
 * per UI Blueprint Screen 1.4 and Reference Mapping: Phantom iOS Onboarding 1.png.
 *
 * Rules:
 * - Terms clearly establish academic PFE prototype, synthetic data, local SQLite offline mode.
 * - Confirms not a certified medical device and no autonomous clinical prescription.
 * - Emergency advice in case of real accidental blood exposure.
 * - Button is strictly disabled until the acknowledgement checkbox is checked.
 */

import AppText from '../../../components/AppText';
import React, { useCallback, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppIcon } from '../../../components/AppIcon';
import { AnimatedAppIcon } from '../../../components/AnimatedAppIcon';
import { useTriggerOnRisingEdge } from '../../../hooks/useTriggerOnRisingEdge';
import { aesTypography, aesSpacing, aesRadii, aesShadows } from '../../../theme/tokens';
import {
  useLocale,
  t,
  useLayoutDirection,
  getLayoutRowDirection,
  getLayoutTextAlign,
} from '../../../localization';
import { AesScreenContainer, AesButton, AesScreenHeader } from '../components';
import { RootStackParamList } from '../../../navigation/routes';
import { useAesThemePalette, type AesThemePalette } from '../../../theme/useAesThemePalette';
import { setFirstLaunchCompleted } from '../utils/onboardingStorage';
import { useAcademyAccessStore, useDemoRoleStore } from '../../../core';

export const PrototypeDisclaimerScreen: React.FC = () => {
  const aesThemeColors = useAesThemePalette();
  const styles = createStyles(aesThemeColors);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const locale = useLocale();
  const layoutDirection = useLayoutDirection();
  const rowDirection = getLayoutRowDirection(layoutDirection);
  const textAlign = getLayoutTextAlign(layoutDirection);
  const [acknowledged, setAcknowledged] = useState(false);
  const [checkTrigger, setCheckTrigger] = useState(0);
  const exitGuest = useAcademyAccessStore((state) => state.exitGuest);
  const clearRoleSelection = useDemoRoleStore((state) => state.clearRoleSelection);
  const triggerCheck = useCallback(() => {
    setCheckTrigger((current) => current + 1);
  }, []);
  useTriggerOnRisingEdge(acknowledged, triggerCheck);

  const handleAccept = async () => {
    if (!acknowledged) return;
    exitGuest();
    clearRoleSelection();
    try {
      await setFirstLaunchCompleted(true);
    } catch {
    }
    navigation.replace('aesDemoPicker');
  };

  return (
    <AesScreenContainer testID="aes-prototype-disclaimer-screen">
      <View style={styles.content}>
        <AesScreenHeader
          title=""
          onBack={() => navigation.goBack()}
          testID="aes-prototype-disclaimer-header"
        />
        {/* Header Notice Card */}
        <View style={styles.header}>
          <View style={[styles.badgeRow, { flexDirection: rowDirection }]}>
            <View style={[styles.amberBadge, { flexDirection: rowDirection }]}>
              <AppIcon name="alert-triangle" size={14} color={aesThemeColors.banners.warning.text} />
              <AppText
                style={[
                  styles.amberBadgeText,
                  layoutDirection === 'rtl'
                    ? { letterSpacing: 0, writingDirection: 'rtl' }
                    : { writingDirection: 'ltr' },
                ]}
              >
                {t('onboarding.disclaimer.badge', locale)}
              </AppText>
            </View>
          </View>

          <AppText
            style={[
              styles.title,
              { textAlign },
            ]}
          >
            {t('onboarding.disclaimer.title', locale)}
          </AppText>
        </View>

        {/* Scrollable Terms & Clauses Container */}
        <View style={styles.card}>
          <ScrollView
            style={styles.termsScroll}
            contentContainerStyle={styles.termsContent}
            showsVerticalScrollIndicator={true}
          >
            <View style={styles.clauseItem}>
              <AppText style={[styles.clauseText, { textAlign }]}>
                {t('onboarding.disclaimer.p1', locale)}
              </AppText>
            </View>

            <View style={styles.clauseItem}>
              <AppText style={[styles.clauseText, { textAlign }]}>
                {t('onboarding.disclaimer.p2', locale)}
              </AppText>
            </View>

            <View style={styles.clauseItem}>
              <AppText style={[styles.clauseText, { textAlign }]}>
                {t('onboarding.disclaimer.p3', locale)}
              </AppText>
            </View>

            <View
              style={[styles.clauseItem, styles.emergencyClause]}
              testID="disclaimer-emergency-clause"
            >
              <AppText style={[styles.emergencyText, { textAlign }]}>
                {t('onboarding.disclaimer.p4', locale)}
              </AppText>
            </View>
          </ScrollView>
        </View>

        {/* Interactive Checkbox Acknowledgement */}
        <TouchableOpacity
          style={[
            styles.checkboxRow,
            { flexDirection: rowDirection },
          ]}
          onPress={() => setAcknowledged((prev) => !prev)}
          activeOpacity={0.8}
          testID="disclaimer-checkbox"
          accessibilityRole="checkbox"
          accessibilityState={{ checked: acknowledged }}
          accessibilityLabel={t('onboarding.disclaimer.checkbox', locale)}
        >
          <View
            style={[
              styles.checkboxBox,
              acknowledged ? styles.checkboxChecked : styles.checkboxUnchecked,
            ]}
          >
            {acknowledged && (
              <AnimatedAppIcon
                name="check"
                size={16}
                color={aesThemeColors.textInverse}
                animationName="check-draw"
                active={acknowledged}
                trigger={checkTrigger}
                decorative
              />
            )}
          </View>
          <AppText
            style={[
              styles.checkboxLabel,
              { textAlign },
            ]}
          >
            {t('onboarding.disclaimer.checkbox', locale)}
          </AppText>
        </TouchableOpacity>

        {/* Bottom Accept Action */}
        <View style={styles.bottomBar}>
          <AesButton
            title={t('onboarding.disclaimer.accept', locale)}
            onPress={handleAccept}
            variant="primary"
            disabled={!acknowledged}
            testID="disclaimer-accept-button"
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
    marginBottom: aesSpacing.md,
    gap: aesSpacing.xs,
  },
  badgeRow: {
    flexDirection: 'row',
    marginBottom: aesSpacing.xs,
  },
  amberBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: aesSpacing.xs,
    backgroundColor: aesThemeColors.banners.warning.bg,
    paddingHorizontal: aesSpacing.md,
    paddingVertical: 4,
    borderRadius: aesRadii.chip,
    borderWidth: 1,
    borderColor: aesThemeColors.banners.warning.border,
  },
  amberBadgeText: {
    ...aesTypography.code,
    fontSize: 11,
    color: aesThemeColors.banners.warning.text,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  title: {
    ...aesTypography.heading1,
    color: aesThemeColors.textPrimary,
  },
  card: {
    flex: 0,
    backgroundColor: aesThemeColors.surface,
    borderRadius: aesRadii.card,
    borderWidth: 1,
    borderColor: aesThemeColors.borderSubdued,
    marginVertical: aesSpacing.xs,
    maxHeight: 420,
    ...aesShadows.card,
    overflow: 'hidden',
  },
  termsScroll: {
    flex: 1,
  },
  termsContent: {
    padding: aesSpacing.xl,
    gap: aesSpacing.lg,
  },
  clauseItem: {
    paddingBottom: aesSpacing.xs,
  },
  clauseText: {
    ...aesTypography.body,
    color: aesThemeColors.textSecondary,
    lineHeight: 22,
  },
  emergencyClause: {
    backgroundColor: aesThemeColors.banners.error.bg,
    padding: aesSpacing.md,
    borderRadius: aesRadii.card,
    borderWidth: 1,
    borderColor: aesThemeColors.banners.error.text,
    borderStartWidth: 3,
    borderStartColor: aesThemeColors.banners.error.text,
  },
  emergencyText: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.banners.error.text,
    fontWeight: '600',
    lineHeight: 19,
  },
  checkboxRow: {
    alignItems: 'center',
    gap: aesSpacing.md,
    paddingVertical: aesSpacing.md,
    paddingHorizontal: aesSpacing.xs,
  },
  checkboxBox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxUnchecked: {
    borderColor: aesThemeColors.borderStrong,
    backgroundColor: aesThemeColors.surface,
  },
  checkboxChecked: {
    borderColor: aesThemeColors.accentGreen,
    backgroundColor: aesThemeColors.accentGreen,
  },
  checkboxLabel: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.textPrimary,
    flex: 1,
    fontWeight: '500',
  },
  bottomBar: {
    paddingTop: aesSpacing.xs,
    paddingBottom: aesSpacing.xs,
  },
});
