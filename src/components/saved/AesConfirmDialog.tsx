import React from 'react';
import {
  AccessibilityInfo,
  findNodeHandle,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';
import { AnimatedAppIcon } from '../AnimatedAppIcon';
import type { AppIconName } from '../AppIcon';
import { AppText } from '../AppText';
import { AesButton } from '../../features/aes-guardian/components/AesButton';
import {
  getLayoutRowDirection,
  getLayoutTextAlign,
  useLayoutDirection,
} from '../../localization';
import { getFadeTransition, motionDuration } from '../../hooks/useMotion';
import { useTheme } from '../../theme/ThemeContext';
import { aesRadii, aesShadows, aesSpacing } from '../../theme/tokens';

export interface AesConfirmDialogProps {
  visible: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void | Promise<void>;
  onCancel: () => void;
  destructive?: boolean;
  loading?: boolean;
  icon?: AppIconName;
  dismissOnBackdrop?: boolean;
  testID?: string;
}

export const AesConfirmDialog: React.FC<AesConfirmDialogProps> = ({
  visible,
  title,
  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
  destructive = false,
  loading = false,
  icon = 'alert-triangle',
  dismissOnBackdrop = true,
  testID = 'aes-confirm-dialog',
}) => {
  const { colors } = useTheme();
  const direction = useLayoutDirection();
  const reducedMotion = useReducedMotion();
  const titleRef = React.useRef<React.ElementRef<typeof AppText>>(null);
  const confirmingRef = React.useRef(false);
  const wasVisibleRef = React.useRef(visible);
  const [confirming, setConfirming] = React.useState(false);
  const [iconEntranceTrigger, setIconEntranceTrigger] = React.useState(0);
  const busy = loading || confirming;
  const textAlign = getLayoutTextAlign(direction);
  const rowDirection = getLayoutRowDirection(direction);

  React.useLayoutEffect(() => {
    if (visible && !wasVisibleRef.current) {
      setIconEntranceTrigger((trigger) => trigger + 1);
    }
    wasVisibleRef.current = visible;
  }, [visible]);

  React.useEffect(() => {
    if (!visible) {
      confirmingRef.current = false;
      setConfirming(false);
    }
  }, [visible]);

  const focusDialogTitle = React.useCallback(() => {
    const node = findNodeHandle(titleRef.current);
    if (node !== null) AccessibilityInfo.setAccessibilityFocus(node);
  }, []);

  const dismiss = React.useCallback(() => {
    if (confirmingRef.current || loading) return;
    onCancel();
  }, [loading, onCancel]);

  const confirm = React.useCallback(async () => {
    if (confirmingRef.current || loading) return;
    confirmingRef.current = true;
    setConfirming(true);
    try {
      await onConfirm();
    } finally {
      confirmingRef.current = false;
      setConfirming(false);
    }
  }, [loading, onConfirm]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={dismiss}
      onShow={focusDialogTitle}
      testID={testID}
    >
      <View style={styles.backdrop}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={dismissOnBackdrop && !busy ? dismiss : undefined}
          accessibilityElementsHidden
          importantForAccessibility="no"
          testID={`${testID}-backdrop`}
        />
        <Animated.View
          {...getFadeTransition(reducedMotion, motionDuration.confirmDialogEnter, motionDuration.confirmDialogExit)}
          accessible
          accessibilityRole="alert"
          accessibilityLabel={`${title}. ${description}`}
          accessibilityViewIsModal
          accessibilityState={{ busy }}
          style={[
            styles.dialog,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <ScrollView
            bounces={false}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={true}
            testID={`${testID}-scroll`}
          >
            <View style={[styles.headerRow, { flexDirection: rowDirection }]}>
            <View
              style={[
                styles.iconBadge,
                {
                  backgroundColor: destructive ? colors.dangerBackground : colors.secondary,
                },
              ]}
            >
              <AnimatedAppIcon
                name={icon}
                animationName="entrance-pop"
                trigger={iconEntranceTrigger}
                size={22}
                color={destructive ? colors.destructive : colors.primary}
                decorative
                testID={`${testID}-icon`}
              />
            </View>
            <AppText
              ref={titleRef}
              variant="card"
              accessibilityRole="header"
              style={[styles.title, { color: colors.foreground, textAlign }]}
            >
              {title}
            </AppText>
            </View>

            <AppText variant="body" tone="muted" style={[styles.description, { textAlign }]}>
              {description}
            </AppText>

            <View style={[styles.footerRow, { flexDirection: rowDirection }]}>
              <View style={styles.buttonSlot}>
                <AesButton
                  title={cancelLabel}
                  onPress={dismiss}
                  variant="outline"
                  disabled={busy}
                  testID={`${testID}-cancel`}
                />
              </View>
              <View style={styles.buttonSlot}>
                <AesButton
                  title={confirmLabel}
                  onPress={() => { void confirm(); }}
                  variant={destructive ? 'danger' : 'primary'}
                  loading={busy}
                  disabled={busy}
                  testID={`${testID}-confirm`}
                />
              </View>
            </View>
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(18, 18, 18, 0.52)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: aesSpacing.lg,
  },
  dialog: {
    width: '100%',
    maxWidth: 400,
    maxHeight: '90%',
    borderRadius: aesRadii.modal,
    borderWidth: 1,
    padding: aesSpacing['2xl'],
    gap: aesSpacing.md,
    ...aesShadows.raised,
  },
  scrollContent: { gap: aesSpacing.md },
  headerRow: { alignItems: 'center', gap: aesSpacing.md },
  iconBadge: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  title: { flex: 1 },
  description: { lineHeight: 22 },
  footerRow: { flexWrap: 'wrap', gap: aesSpacing.sm, marginTop: aesSpacing.sm },
  buttonSlot: { flex: 1, flexBasis: 120, minWidth: 120 },
});

export default AesConfirmDialog;
