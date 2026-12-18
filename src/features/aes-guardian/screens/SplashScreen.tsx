/**
 * SANAD — canonical application welcome
 *
 * The database initializes behind this screen so SANAD is the first rendered
 * experience. Navigation remains disabled until initialization succeeds.
 */

import AppText from '../../../components/AppText';
import React, { useState, useCallback } from 'react';
import {
  Image,
  View,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppIcon } from '../../../components/AppIcon';
import { SanadLogo } from '../../../components/SanadLogo';
import { aesSpacing, aesRadii } from '../../../theme/tokens';
import { useTheme } from '../../../theme/ThemeContext';
import {
  LOCALE_LABELS,
  RELEASE_LOCALES,
  SupportedLocale,
  persistLocale,
  setLocale,
  t,
  useLocale,
  useLayoutDirection,
} from '../../../localization';
import { RootStackParamList } from '../../../navigation/routes';

interface SplashScreenProps {
  databaseReady?: boolean;
  databaseError?: string | null;
  onRetry?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  databaseReady = true,
  databaseError = null,
  onRetry,
}) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'aesSplash'>>();
  const locale = useLocale();
  const layoutDirection = useLayoutDirection();
  const { isDark, colors } = useTheme();
  const welcomeColors = {
    canvas: colors.background,
    surface: colors.card,
    border: colors.border,
    primaryText: colors.foreground,
    secondaryText: colors.mutedForeground,
    accent: colors.primary,
    buttonText: colors.primaryForeground,
  };
  const styles = createStyles(welcomeColors);
  const { width, height } = useWindowDimensions();
  const heroSize = Math.max(164, Math.min(340, width * 0.88, height * 0.38));
  const [isProceeding, setIsProceeding] = useState(false);

  const handleProceed = useCallback(async () => {
    if (isProceeding || !databaseReady || databaseError) return;
    setIsProceeding(true);
    if (route.params?.replay === true) {
      navigation.replace('aesLanguageSelect');
    } else {
      navigation.navigate('aesAccess');
    }
    setIsProceeding(false);
  }, [navigation, isProceeding, route.params, databaseReady, databaseError]);

  return (
    <SafeAreaView style={styles.canvas} testID="aes-splash-screen">
      <View style={styles.page}>
        <View style={[styles.header, { flexDirection: layoutDirection === 'rtl' ? 'row-reverse' : 'row' }]}>
          <View style={[styles.brand, { flexDirection: layoutDirection === 'rtl' ? 'row-reverse' : 'row' }]}>
            <SanadLogo
              size="small"
              showText={false}
              style={styles.logoSurface}
              testID="sanad-splash-logo"
            />
            <AppText
              typographyRole="display"
              style={[styles.wordmark, { writingDirection: 'ltr' }]}
              testID="aes-splash-wordmark"
            >
              {t('splash.wordmark', locale)}
            </AppText>
          </View>
          <View
            style={[
              styles.languageSelector,
              { flexDirection: layoutDirection === 'rtl' ? 'row-reverse' : 'row' },
            ]}
            accessibilityRole="radiogroup"
            accessibilityLabel={t('splash.languageSelector', locale)}
            testID="welcome-language-selector"
          >
            <AppIcon
              name="globe"
              size={16}
              color={welcomeColors.secondaryText}
              decorative
              testID="welcome-language-globe"
            />
            {RELEASE_LOCALES.map((supportedLocale: SupportedLocale) => {
              const selected = locale === supportedLocale;
              return (
                <TouchableOpacity
                  key={supportedLocale}
                  style={[styles.languageOption, selected && styles.selectedLanguageOption]}
                  onPress={() => {
                    setLocale(supportedLocale);
                    void persistLocale(supportedLocale);
                  }}
                  accessibilityRole="radio"
                  accessibilityLabel={LOCALE_LABELS[supportedLocale]}
                  accessibilityState={{ selected }}
                  testID={`welcome-language-${supportedLocale}`}
                >
                  <AppText
                    variant="caption"
                    style={[
                      styles.languageLabel,
                      selected && styles.selectedLanguageLabel,
                      { writingDirection: supportedLocale === 'ar' ? 'rtl' : 'ltr' },
                    ]}
                  >
                    {LOCALE_LABELS[supportedLocale]}
                  </AppText>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.centerBlock}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <View
            style={[styles.heroBox, { width: heroSize, height: heroSize }]}
            accessible
            accessibilityRole="image"
            accessibilityLabel={t('splash.heroAccessibility', locale)}
            testID="sanad-welcome-hero"
          >
            <Image
              source={
                isDark
                  ? require('../../../assets/images/welcome/sanad-welcome-hero-dark.png')
                  : require('../../../assets/images/welcome/sanad-welcome-hero-light.png')
              }
              style={styles.welcomeLayerFill}
              resizeMode="contain"
              accessible={false}
              testID="sanad-welcome-hero-image"
            />
          </View>
          <AppText
            variant="section"
            style={styles.tagline}
            testID="aes-splash-tagline"
          >
            {t('splash.tagline', locale)}
          </AppText>
          <AppText
            variant="body"
            style={[
              styles.description,
              { writingDirection: layoutDirection === 'rtl' ? 'rtl' : 'ltr' },
            ]}
            testID="aes-splash-description"
          >
            {t('splash.description', locale)}
          </AppText>
          {databaseError ? (
            <View style={styles.databaseStatus}>
              <AppText tone="danger" style={styles.databaseStatusText} accessibilityRole="alert">
                {t('db.error', locale)}
              </AppText>
              {onRetry ? (
                <TouchableOpacity
                  style={styles.retryButton}
                  activeOpacity={0.85}
                  onPress={onRetry}
                  accessibilityRole="button"
                  accessibilityLabel={t('db.retry', locale)}
                  testID="welcome-db-retry"
                >
                  <AppText typographyRole="button" style={styles.retryButtonText}>
                    {t('db.retry', locale)}
                  </AppText>
                </TouchableOpacity>
              ) : null}
            </View>
          ) : !databaseReady ? (
            <View style={styles.databaseStatus}>
              <ActivityIndicator color={welcomeColors.accent} testID="welcome-db-loading" />
              <AppText variant="caption" style={styles.databaseStatusText}>
                {t('db.initializing', locale)}
              </AppText>
            </View>
          ) : null}
        </ScrollView>

        <View style={styles.bottomBar}>
          <TouchableOpacity
            style={[
              styles.enterPill,
              { flexDirection: layoutDirection === 'rtl' ? 'row-reverse' : 'row' },
            ]}
            activeOpacity={0.85}
            onPress={handleProceed}
            disabled={!databaseReady || Boolean(databaseError) || isProceeding}
            accessibilityRole="button"
            accessibilityLabel={t('splash.enter', locale)}
            accessibilityState={{ disabled: !databaseReady || Boolean(databaseError) || isProceeding }}
            testID="aes-splash-enter-button"
          >
            <AppText typographyRole="button" style={styles.enterPillText}>
              {t('splash.enter', locale)}
            </AppText>
            <AppIcon
              name="forward"
              size={16}
              color={welcomeColors.buttonText}
              decorative
              testID="aes-splash-forward-icon"
            />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

type WelcomeColors = {
  canvas: string;
  surface: string;
  border: string;
  primaryText: string;
  secondaryText: string;
  accent: string;
  buttonText: string;
};

const createStyles = (welcomeColors: WelcomeColors) => StyleSheet.create({
  canvas: {
    flex: 1,
    backgroundColor: welcomeColors.canvas,
  },
  page: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 30,
  },
  header: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: aesSpacing.sm,
  },
  brand: {
    alignItems: 'center',
    gap: 8,
  },
  logoSurface: {
    padding: 4,
    borderRadius: aesRadii.pill,
    borderWidth: 1,
    borderColor: welcomeColors.border,
    backgroundColor: welcomeColors.surface,
  },
  wordmark: {
    color: welcomeColors.primaryText,
    fontSize: 17,
    lineHeight: 24,
    letterSpacing: 1.1,
  },
  languageSelector: {
    alignItems: 'center',
    gap: 3,
    padding: 4,
    paddingHorizontal: 7,
    borderRadius: aesRadii.pill,
    borderWidth: 1,
    borderColor: welcomeColors.border,
    backgroundColor: welcomeColors.surface,
  },
  languageOption: {
    minWidth: 48,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
    borderRadius: aesRadii.pill,
  },
  selectedLanguageOption: {
    backgroundColor: welcomeColors.accent,
  },
  languageLabel: {
    color: welcomeColors.secondaryText,
    fontSize: 11,
    lineHeight: 16,
  },
  selectedLanguageLabel: {
    color: welcomeColors.buttonText,
    fontWeight: '700',
  },
  centerBlock: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    gap: 14,
  },
  heroBox: {
    overflow: 'hidden',
  },
  welcomeLayerFill: {
    width: '100%',
    height: '100%',
  },
  tagline: {
    color: welcomeColors.primaryText,
    textAlign: 'center',
    fontSize: 29,
    lineHeight: 38,
    paddingHorizontal: 4,
    maxWidth: 360,
  },
  description: {
    color: welcomeColors.secondaryText,
    maxWidth: 340,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 22,
    paddingHorizontal: 8,
  },
  databaseStatus: {
    alignItems: 'center',
    marginTop: aesSpacing.md,
    gap: aesSpacing.xs,
  },
  retryButton: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginTop: 12,
    borderRadius: aesRadii.pill,
    backgroundColor: welcomeColors.accent,
  },
  retryButtonText: {
    color: welcomeColors.buttonText,
  },
  databaseStatusText: {
    color: welcomeColors.secondaryText,
    textAlign: 'center',
  },
  bottomBar: {
    alignItems: 'center',
    paddingTop: 8,
  },
  enterPill: {
    alignItems: 'center',
    gap: 10,
    backgroundColor: welcomeColors.accent,
    minHeight: 58,
    justifyContent: 'center',
    paddingHorizontal: 24,
    borderRadius: 18,
    alignSelf: 'stretch',
  },
  enterPillText: {
    color: welcomeColors.buttonText,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '700',
  },
});
