import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/AppText';
import { AesButton } from '../../aes-guardian/components';
import { getLayoutTextAlign, t, useLayoutDirection, useLocale } from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';

interface ActivityHintToggleProps {
  activityId: string;
  hintText?: string;
  visible: boolean;
  onToggle: () => void;
}

/**
 * Renders a non-punitive optional hint toggle and collapsible hint box for an activity.
 */
export const ActivityHintToggle: React.FC<ActivityHintToggleProps> = ({
  activityId,
  hintText,
  visible,
  onToggle,
}) => {
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();

  if (!hintText) return null;

  return (
    <View style={styles.container}>
      <AesButton
        title={t(visible ? 'academy.activity.hideHint' : 'academy.activity.showHint', locale)}
        onPress={onToggle}
        variant="outline"
        testID={`academy-activity-hint-toggle-${activityId}`}
      />
      {visible ? (
        <View
          accessibilityRole="summary"
          style={[
            styles.hintBox,
            {
              backgroundColor: palette.surfaceSubdued,
              borderColor: palette.borderSubdued,
            },
          ]}
          testID={`academy-activity-hint-${activityId}`}
        >
          <AppText
            variant="label"
            style={[
              styles.hintLabel,
              { textAlign: getLayoutTextAlign(direction), writingDirection: direction },
            ]}
          >
            {t('academy.activity.hintLabel', locale)}
          </AppText>
          <AppText
            style={[
              styles.hintText,
              { textAlign: getLayoutTextAlign(direction), writingDirection: direction },
            ]}
          >
            {hintText}
          </AppText>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 10 },
  hintBox: { borderWidth: 1, borderRadius: 12, padding: 12, gap: 6 },
  hintLabel: { fontWeight: '600' },
  hintText: { lineHeight: 22 },
});
