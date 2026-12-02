import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInUp, FadeOutUp, useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AnimatedAppIcon } from '../AnimatedAppIcon';
import { AppIcon, type AppIconName } from '../AppIcon';
import { AppText } from '../AppText';
import { getLayoutRowDirection, getLayoutTextAlign, t, useLayoutDirection, useLocale } from '../../localization';
import { aesRadii, aesShadows, aesSpacing } from '../../theme/tokens';
import { useAesThemePalette } from '../../theme/useAesThemePalette';

export type AesToastVariant = 'info' | 'success' | 'warning' | 'error';

export interface AesToastOptions {
  title: string;
  description?: string;
  variant?: AesToastVariant;
  durationMs?: number;
}

interface ActiveToast extends AesToastOptions {
  id: number;
  variant: AesToastVariant;
  durationMs: number;
}

interface ToastContextValue {
  show: (opts: AesToastOptions) => void;
  dismiss: (id?: number) => void;
  dismissAll: () => void;
}

const ToastContext = createContext<ToastContextValue>({
  show: () => {},
  dismiss: () => {},
  dismissAll: () => {},
});

export function useAesToast() {
  return useContext(ToastContext);
}

const VARIANT_ICON: Record<AesToastVariant, AppIconName> = {
  info: 'info',
  success: 'check-circle',
  warning: 'alert-triangle',
  error: 'alert-circle',
};

const MAX_VISIBLE_TOASTS = 3;

export const AesToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const aesThemeColors = useAesThemePalette();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const insets = useSafeAreaInsets();
  const reducedMotion = useReducedMotion();
  const [toasts, setToasts] = useState<ActiveToast[]>([]);
  const timerRefs = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());
  const nextId = useRef(0);

  const dismiss = useCallback((id?: number) => {
    if (id !== undefined) {
      const timer = timerRefs.current.get(id);
      if (timer) clearTimeout(timer);
      timerRefs.current.delete(id);
      setToasts((current) => current.filter((toast) => toast.id !== id));
      return;
    }
    timerRefs.current.forEach((timer) => clearTimeout(timer));
    timerRefs.current.clear();
    setToasts([]);
  }, []);

  const dismissAll = useCallback(() => {
    timerRefs.current.forEach((timer) => clearTimeout(timer));
    timerRefs.current.clear();
    setToasts([]);
  }, []);

  const show = useCallback((opts: AesToastOptions) => {
    nextId.current += 1;
    const id = nextId.current;
    const toast: ActiveToast = {
      title: opts.title,
      description: opts.description,
      variant: opts.variant ?? 'info',
      durationMs: opts.durationMs ?? 3200,
      id,
    };
    setToasts((current) => [...current.filter((item) => item.durationMs > 0), toast].slice(-MAX_VISIBLE_TOASTS));
    const timer = setTimeout(() => {
      timerRefs.current.delete(id);
      setToasts((current) => current.filter((item) => item.id !== id));
    }, toast.durationMs);
    timerRefs.current.set(id, timer);
  }, []);

  useEffect(() => () => {
    timerRefs.current.forEach((timer) => clearTimeout(timer));
  }, []);

  return (
    <ToastContext.Provider value={{ show, dismiss, dismissAll }}>
      {children}
      {toasts.length > 0 ? (
        <View
          pointerEvents="box-none"
          style={[
            styles.host,
            {
              top: Math.max(insets.top + 8, 16),
            },
          ]}
        >
          {toasts.map((toast) => {
            const palette = aesThemeColors.banners[toast.variant];

            return (
              <Animated.View
                key={toast.id}
                entering={reducedMotion ? undefined : FadeInUp.duration(200)}
                exiting={reducedMotion ? undefined : FadeOutUp.duration(160)}
                accessibilityRole="alert"
                accessibilityLiveRegion="polite"
                style={[
                  styles.toast,
                  {
                    backgroundColor: palette.bg,
                    borderColor: palette.border,
                    flexDirection: getLayoutRowDirection(direction),
                  },
                ]}
              >
                <AnimatedAppIcon
                  name={VARIANT_ICON[toast.variant]}
                  animationName="entrance-pop"
                  trigger={toast.id}
                  size={20}
                  color={palette.text}
                  decorative
                  testID={`aes-toast-icon-${toast.id}`}
                />
                <View style={styles.textWrap}>
                  <AppText
                    variant="bodyEmphasis"
                    style={{ color: palette.text, textAlign: getLayoutTextAlign(direction) }}
                  >
                    {toast.title}
                  </AppText>
                  {toast.description ? (
                    <AppText
                      variant="caption"
                      style={{ color: palette.text, textAlign: getLayoutTextAlign(direction) }}
                    >
                      {toast.description}
                    </AppText>
                  ) : null}
                </View>
                <Pressable
                  onPress={() => dismiss(toast.id)}
                  hitSlop={10}
                  accessibilityRole="button"
                  accessibilityLabel={t('toast.close', locale)}
                  style={({ pressed }) => [
                    styles.closeBtn,
                    pressed && styles.closeBtnPressed,
                  ]}
                >
                  <AppIcon name="cancel" size={16} color={palette.text} decorative />
                </Pressable>
              </Animated.View>
            );
          })}
        </View>
      ) : null}
    </ToastContext.Provider>
  );
};

const styles = StyleSheet.create({
  host: {
    position: 'absolute',
    left: aesSpacing.md,
    right: aesSpacing.md,
    zIndex: 9999,
    alignItems: 'center',
    gap: aesSpacing.sm,
  },
  toast: {
    width: '100%',
    maxWidth: 460,
    borderWidth: 1,
    borderRadius: aesRadii.card,
    paddingHorizontal: aesSpacing.md,
    paddingVertical: aesSpacing.sm,
    alignItems: 'center',
    gap: aesSpacing.sm,
    minHeight: 52,
    ...aesShadows.raised,
  },
  textWrap: {
    flex: 1,
    gap: 2,
  },
  closeBtn: {
    minWidth: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnPressed: {
    opacity: 0.75,
  },
});
