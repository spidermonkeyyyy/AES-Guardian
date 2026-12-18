import React, { useCallback, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppIcon } from '../../../components/AppIcon';
import AppText from '../../../components/AppText';
import {
  getLayoutRowDirection,
  getLayoutTextAlign,
  t,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { useTheme } from '../../../theme/ThemeContext';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import { aesSpacing } from '../../../theme/tokens';
import { RootStackParamList } from '../../../navigation/routes';
import { isFirstLaunchCompleted } from '../utils/onboardingStorage';
import { AesButton, AesScreenHeader } from '../components';
import { useAcademyAccessStore, useDemoRoleStore } from '../../../core';

export const AccessScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const textAlign = getLayoutTextAlign(direction);
  const { colors } = useTheme();
  const palette = useAesThemePalette();
  const [isEnteringDemo, setIsEnteringDemo] = useState(false);
  const isEnteringDemoRef = useRef(false);
  const enterGuest = useAcademyAccessStore((state) => state.enterGuest);
  const exitGuest = useAcademyAccessStore((state) => state.exitGuest);
  const clearRoleSelection = useDemoRoleStore((state) => state.clearRoleSelection);

  const handleBack = useCallback(() => {
    if (typeof navigation.canGoBack === 'function' && !navigation.canGoBack()) {
      navigation.replace('aesSplash');
      return;
    }
    navigation.goBack();
  }, [navigation]);

  const handleDemo = useCallback(async () => {
    if (isEnteringDemo || isEnteringDemoRef.current) return;
    isEnteringDemoRef.current = true;
    setIsEnteringDemo(true);
    exitGuest();
    clearRoleSelection();
    try {
      const completed = await isFirstLaunchCompleted();
      navigation.navigate(completed ? 'aesDemoPicker' : 'aesDisclaimer');
    } catch {
      navigation.navigate('aesDisclaimer');
    } finally {
      isEnteringDemoRef.current = false;
      setIsEnteringDemo(false);
    }
  }, [clearRoleSelection, exitGuest, isEnteringDemo, navigation]);

  const handleAcademy = useCallback(() => {
    if (isEnteringDemo || isEnteringDemoRef.current) return;
    enterGuest();
    clearRoleSelection();
    navigation.navigate('academy');
  }, [clearRoleSelection, enterGuest, isEnteringDemo, navigation]);

  return (
    <SafeAreaView style={[styles.canvas, { backgroundColor: colors.background }]} testID="sanad-access-screen">
      <AesScreenHeader
        title={t('access.title', locale)}
        subtitle={t('access.subtitle', locale)}
        onBack={handleBack}
        testID="sanad-access-header"
      />
      <ScrollView
        contentContainerStyle={styles.actions}
        keyboardShouldPersistTaps="handled"
      >
        <AesButton
          title={t('access.academy', locale)}
          onPress={handleAcademy}
          variant="green"
          disabled={isEnteringDemo}
          icon={<AppIcon name="book-open" size={20} color={colors.successForeground} />}
          testID="sanad-access-academy"
        />
        <AesButton
          title={t('access.demo', locale)}
          onPress={() => void handleDemo()}
          variant="green"
          loading={isEnteringDemo}
          icon={<AppIcon name="play" size={20} color={colors.successForeground} />}
          testID="sanad-access-demo"
        />
        <View
          accessible
          accessibilityRole="summary"
          style={[
            styles.offlineNotice,
            {
              backgroundColor: palette.banners.info.bg,
              borderColor: palette.banners.info.border,
              flexDirection: getLayoutRowDirection(direction),
            },
          ]}
          testID="sanad-access-offline-notice"
        >
          <AppIcon name="info" size={20} color={palette.banners.info.text} decorative />
          <View style={styles.offlineNoticeCopy}>
            <AppText
              variant="label"
              style={{ color: palette.banners.info.text, textAlign, writingDirection: direction }}
            >
              {t('access.signInNoticeTitle', locale)}
            </AppText>
            <AppText
              variant="body"
              style={{ color: palette.banners.info.text, textAlign, writingDirection: direction }}
            >
              {t('access.signInNoticeBody', locale)}
            </AppText>
          </View>
        </View>
        <AppText
          variant="caption"
          tone="muted"
          style={[styles.syntheticNotice, { color: colors.mutedForeground, writingDirection: direction }]}
        >
          {t('onboarding.picker.syntheticNotice', locale)}
        </AppText>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  canvas: {
    flex: 1,
  },
  actions: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: aesSpacing.screenHorizontal,
    paddingVertical: aesSpacing.lg,
    gap: aesSpacing.md,
  },
  offlineNotice: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    gap: 12,
    alignItems: 'flex-start',
  },
  offlineNoticeCopy: {
    flex: 1,
    gap: 4,
  },
  syntheticNotice: {
    marginTop: aesSpacing.sm,
    textAlign: 'center',
  },
});

export default AccessScreen;
