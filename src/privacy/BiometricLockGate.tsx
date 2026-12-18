import React, { useEffect, useRef, useState } from 'react';
import { AppState, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import { AesButton } from '../features/aes-guardian/components';
import { t, useLocale } from '../localization';
import { useAesThemePalette } from '../theme/useAesThemePalette';
import { shouldLockOnResume, useBiometricStore, type NativeBiometricAuthResult } from './biometric';

interface BiometricLockGateProps {
  children: React.ReactNode;
}

export const BiometricLockGate: React.FC<BiometricLockGateProps> = ({ children }) => {
  const locale = useLocale();
  const palette = useAesThemePalette();
  const initialize = useBiometricStore((state) => state.initialize);
  const enabled = useBiometricStore((state) => state.enabled);
  const enable = useBiometricStore((state) => state.enable);
  const [locked, setLocked] = useState(false);
  const [authStatus, setAuthStatus] = useState<'idle' | 'failed' | 'cancelled' | 'lockout'>('idle');
  const promptInFlight = useRef(false);
  const previousAppState = useRef(AppState.currentState);

  useEffect(() => {
    void initialize();
  }, [initialize]);

  const authenticate = async () => {
    if (promptInFlight.current) return;
    promptInFlight.current = true;
    setAuthStatus('idle');
    const result: NativeBiometricAuthResult = await enable({
      title: t('biometric.promptTitle', locale),
      subtitle: t('biometric.promptSubtitle', locale),
      cancel: t('biometric.cancel', locale),
    });
    promptInFlight.current = false;
    if (result.success) {
      setLocked(false);
      setAuthStatus('idle');
    } else if (result.code === 'CANCELLED') {
      setAuthStatus('cancelled');
    } else if (result.code === 'LOCKOUT') {
      setAuthStatus('lockout');
    } else {
      setAuthStatus('failed');
    }
  };

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      const returnedToApp = shouldLockOnResume(previousAppState.current, nextState, enabled);
      previousAppState.current = nextState;
      if (returnedToApp && enabled) {
        setLocked(true);
        setAuthStatus('idle');
      }
    });
    return () => subscription.remove();
  }, [enabled]);

  useEffect(() => {
    if (locked && enabled) void authenticate();
  }, [locked, enabled]);

  useEffect(() => {
    if (enabled) {
      setLocked(true);
    }
  }, [enabled]);

  return (
    <View style={styles.root}>
      {children}
      {locked ? (
        <SafeAreaView style={[styles.lockScreen, { backgroundColor: palette.canvas }]}>
          <View
            style={[styles.lockCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            testID="biometric-lock-screen"
            accessibilityRole="alert"
          >
            <AppText accessibilityRole="header" variant="title" style={styles.lockTitle}>
              {t('biometric.lockTitle', locale)}
            </AppText>
            <AppText tone="secondary" style={styles.lockBody}>
              {t(authStatus === 'cancelled'
                ? 'biometric.cancelled'
                : authStatus === 'lockout'
                  ? 'biometric.lockout'
                  : authStatus === 'failed'
                    ? 'biometric.failed'
                    : 'biometric.lockBody', locale)}
            </AppText>
            <AesButton
              title={t('biometric.retry', locale)}
              onPress={() => void authenticate()}
              testID="biometric-lock-retry"
            />
          </View>
        </SafeAreaView>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
  lockScreen: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', padding: 20 },
  lockCard: { borderWidth: 1, borderRadius: 16, padding: 20, gap: 14 },
  lockTitle: { textAlign: 'center' },
  lockBody: { textAlign: 'center', lineHeight: 24 },
});
