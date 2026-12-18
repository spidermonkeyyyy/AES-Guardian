/**
 * AES Guardian — Reusable Screen Container
 *
 * Uses the active application canvas theme with safe-area and optional scrolling.
 */

import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  ViewStyle,
  StyleProp,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { aesSpacing } from '../../../theme/tokens';
import { useTheme } from '../../../theme/ThemeContext';

export interface AesScreenContainerProps {
  children: React.ReactNode;
  scrollable?: boolean;
  keyboardAware?: boolean;
  backgroundColor?: string;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  testID?: string;
}

export const AesScreenContainer: React.FC<AesScreenContainerProps> = ({
  children,
  scrollable = false,
  keyboardAware = false,
  backgroundColor,
  style,
  contentContainerStyle,
  testID,
}) => {
  const { colors } = useTheme();
  const surfaceColor = backgroundColor ?? colors.background;

  return (
    <SafeAreaView
      edges={['top', 'left', 'right', 'bottom']}
      style={[styles.safeArea, { backgroundColor: surfaceColor }]}
      testID={testID}
    >
      {scrollable ? (
        keyboardAware ? (
          <KeyboardAwareScrollView
            style={[styles.container, { backgroundColor: surfaceColor }, style]}
            contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
            keyboardDismissMode="on-drag"
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {children}
          </KeyboardAwareScrollView>
        ) : (
          <ScrollView
            style={[styles.container, { backgroundColor: surfaceColor }, style]}
            contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
            keyboardDismissMode="on-drag"
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        )
      ) : (
        <View style={[styles.container, { backgroundColor: surfaceColor }, style]}>
          {children}
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: aesSpacing.screenHorizontal,
    paddingVertical: aesSpacing.screenVertical,
    flexGrow: 1,
  },
});
