import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { AesButton } from '../../aes-guardian/components';
import AppText from '../../../components/AppText';
import { t, useLocale } from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';

interface AcademyLoadStateViewProps {
  state: 'loading' | 'error';
  onRetry?: () => void;
  testID?: string;
}

export const AcademyLoadStateView: React.FC<AcademyLoadStateViewProps> = ({
  state,
  onRetry,
  testID = 'academy-load-state',
}) => {
  const locale = useLocale();
  const palette = useAesThemePalette();

  if (state === 'loading') {
    return (
      <View style={styles.container} testID={`${testID}-loading`}>
        <ActivityIndicator
          color={palette.primaryAction}
          accessibilityRole="progressbar"
          accessibilityLabel={t('academy.loading', locale)}
        />
        <AppText accessibilityRole="text" style={styles.message}>
          {t('academy.loading', locale)}
        </AppText>
      </View>
    );
  }

  return (
    <View
      style={[styles.error, { backgroundColor: palette.banners.error.bg, borderColor: palette.banners.error.border }]}
      accessibilityRole="alert"
      testID={`${testID}-error`}
    >
      <AppText style={[styles.message, { color: palette.banners.error.text }]}>
        {t('academy.loadError', locale)}
      </AppText>
      {onRetry ? (
        <AesButton
          title={t('academy.retry', locale)}
          onPress={onRetry}
          variant="outline"
          testID={`${testID}-retry`}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    minHeight: 180,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: 24,
  },
  error: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 20,
    gap: 16,
  },
  message: {
    textAlign: 'center',
    lineHeight: 24,
  },
});
