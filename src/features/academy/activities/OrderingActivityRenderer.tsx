import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from '../../../components/AppText';
import { t, useLayoutDirection, useLocale } from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type { OrderingActivity } from '../activities';
import { getAcademyTextLayout } from '../usePublishedAcademy';
import { ActivityShell } from './ActivityShell';
import { activityText, getCorrectAnswerLines, isCorrectOrdering } from './activity-utils';
import { createInitialOrderingOrder } from './ordering-utils';
import type { ActivitySubmissionContext } from '../learner-progress';

interface OrderingActivityRendererProps {
  activity: OrderingActivity;
  onSubmitted?: (correct: boolean, context?: ActivitySubmissionContext) => void;
  onAttempt?: () => void;
  onHintUsed?: () => void;
  randomFn?: () => number;
}

export const OrderingActivityRenderer: React.FC<OrderingActivityRendererProps> = ({
  activity,
  onSubmitted,
  onAttempt,
  onHintUsed,
  randomFn,
}) => {
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const [orderedIds, setOrderedIds] = useState(() =>
    createInitialOrderingOrder(activity.items, activity.correctOrder, randomFn),
  );
  const previousActivityId = useRef(activity.id);

  useEffect(() => {
    if (previousActivityId.current !== activity.id) {
      previousActivityId.current = activity.id;
      setOrderedIds(createInitialOrderingOrder(activity.items, activity.correctOrder, randomFn));
    }
  }, [activity.correctOrder, activity.id, activity.items, randomFn]);

  const move = (itemId: string, offset: -1 | 1) => {
    const currentIndex = orderedIds.indexOf(itemId);
    const nextIndex = currentIndex + offset;
    if (currentIndex < 0 || nextIndex < 0 || nextIndex >= orderedIds.length) return;
    onAttempt?.();
    setOrderedIds((current) => {
      const next = [...current];
      [next[currentIndex], next[nextIndex]] = [next[nextIndex], next[currentIndex]];
      return next;
    });
  };

  return (
    <ActivityShell
      activity={activity}
      locale={locale}
      canSubmit={orderedIds.length === activity.items.length}
      evaluate={() => isCorrectOrdering(orderedIds, activity.correctOrder)}
      resetSelection={() =>
        setOrderedIds(createInitialOrderingOrder(activity.items, activity.correctOrder, randomFn))
      }
      onSubmitted={onSubmitted}
      onHintUsed={onHintUsed}
      correctAnswerLines={getCorrectAnswerLines(activity, locale)}
    >
      {(submitted) => (
        <View style={styles.items}>
          {orderedIds.map((id, index) => {
            const item = activity.items.find((candidate) => candidate.id === id);
            if (!item) return null;
            const label = activityText(item.text, locale) ?? '';
            return (
              <View
                key={id}
                style={[styles.item, { backgroundColor: palette.surfaceSubdued }]}
              >
                <View style={[styles.itemHeader, { flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }]}>
                  <AppText variant="label" style={[styles.position, getAcademyTextLayout(direction)]}>
                    {index + 1}.
                  </AppText>
                  <AppText style={[styles.itemText, getAcademyTextLayout(direction)]}>{label}</AppText>
                </View>
                <View style={[styles.controls, { flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }]}>
                  <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel={`${t('academy.activity.moveUp', locale)}: ${label}`}
                    accessibilityState={{ disabled: submitted || index === 0 }}
                    disabled={submitted || index === 0}
                    onPress={() => move(id, -1)}
                    style={[styles.moveButton, { borderColor: palette.primaryAction }]}
                    testID={`academy-order-up-${activity.id}-${id}`}
                  >
                    <AppText style={[styles.moveText, { color: palette.primaryAction }, getAcademyTextLayout(direction)]}>
                      {t('academy.activity.moveUp', locale)}
                    </AppText>
                  </TouchableOpacity>
                  <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel={`${t('academy.activity.moveDown', locale)}: ${label}`}
                    accessibilityState={{ disabled: submitted || index === orderedIds.length - 1 }}
                    disabled={submitted || index === orderedIds.length - 1}
                    onPress={() => move(id, 1)}
                    style={[styles.moveButton, { borderColor: palette.primaryAction }]}
                    testID={`academy-order-down-${activity.id}-${id}`}
                  >
                    <AppText style={[styles.moveText, { color: palette.primaryAction }, getAcademyTextLayout(direction)]}>
                      {t('academy.activity.moveDown', locale)}
                    </AppText>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </View>
      )}
    </ActivityShell>
  );
};

const styles = StyleSheet.create({
  items: { gap: 10 },
  item: { gap: 8, padding: 10, borderRadius: 12 },
  itemHeader: { alignItems: 'center', gap: 8 },
  position: { minWidth: 28 },
  itemText: { flex: 1, lineHeight: 24 },
  controls: { gap: 8 },
  moveButton: { flex: 1, minWidth: 48, minHeight: 48, borderWidth: 1, borderRadius: 10, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  moveText: { textAlign: 'center', flexShrink: 1 },
});
