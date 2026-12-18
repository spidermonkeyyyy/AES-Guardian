import React, { useState, useEffect, useCallback } from 'react';
import { View } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { ThemeProvider } from './src/theme/ThemeContext';
import { initializeDatabase, logAuditEvent, SYNTHETIC_DEMO_CONTEXT } from './src/core';
import { initializeLocale, useLayoutDirection } from './src/localization';
import { SanadUiKittenProvider } from './src/theme/SanadUiKittenProvider';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AesToastProvider } from './src/components';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SanadKeyboardToolbar } from './src/components/keyboard/SanadKeyboardToolbar';
import { BiometricLockGate } from './src/privacy/BiometricLockGate';

function MainApp() {
  const layoutDirection = useLayoutDirection();
  const [dbReady, setDbReady] = useState(false);
  const [initError, setInitError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    void initializeLocale();
  }, []);

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        await initializeDatabase();
        await logAuditEvent({
          eventType: 'APP_STARTED',
          userId: SYNTHETIC_DEMO_CONTEXT.userId,
          description: 'SANAD application initialized with local SQLite',
        });
        if (active) {
          setInitError(false);
          setDbReady(true);
        }
      } catch (error) {
        if (active) {
          console.error('Failed to initialize local database:', error);
          setInitError(true);
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [retryCount]);

  const retryDatabaseInitialization = useCallback(() => {
    setDbReady(false);
    setInitError(false);
    setRetryCount(count => count + 1);
  }, []);

  return (
    <View style={{ flex: 1, direction: layoutDirection }}>
      <AppNavigator
        databaseReady={dbReady}
        databaseError={initError ? 'unavailable' : null}
        onRetryDatabase={retryDatabaseInitialization}
      />
      <SanadKeyboardToolbar />
    </View>
  );
}

export default function App() {
  return (
    <KeyboardProvider>
      <ThemeProvider>
        <SanadUiKittenProvider>
          <SafeAreaProvider>
            <AesToastProvider>
              <BiometricLockGate>
                <MainApp />
              </BiometricLockGate>
            </AesToastProvider>
          </SafeAreaProvider>
        </SanadUiKittenProvider>
      </ThemeProvider>
    </KeyboardProvider>
  );
}
