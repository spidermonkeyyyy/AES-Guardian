import React from 'react';
import {
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { AppText } from '../AppText';
import { useTheme } from '../../theme/ThemeContext';
import { aesRadii, aesSpacing } from '../../theme/tokens';

export interface EmptyProps {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  illustration?: React.ReactNode;
  illustrationVariant?: 'default' | 'icon';
  action?: React.ReactNode;
}

export function Empty({
  children,
  style,
  testID,
  illustration,
  illustrationVariant,
  action,
}: EmptyProps) {
  return (
    <View style={[styles.root, style]} testID={testID}>
      {illustration !== undefined && (
        <EmptyIllustration
          variant={illustrationVariant}
          testID={testID ? `${testID}-illustration` : undefined}
        >
          {illustration}
        </EmptyIllustration>
      )}
      {children}
      {action !== undefined && (
        <EmptyAction testID={testID ? `${testID}-action` : undefined}>
          {action}
        </EmptyAction>
      )}
    </View>
  );
}

export function EmptyHeader({ children, style }: { children?: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.header, style]}>{children}</View>;
}

export function EmptyMedia({ variant = 'icon', children, style }: { variant?: 'default' | 'icon'; children?: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  const { colors } = useTheme();
  return (
    <View style={[variant === 'icon' && [styles.iconMedia, { backgroundColor: colors.secondary }], style]}>{children}</View>
  );
}

export function EmptyTitle({ children, style }: { children?: React.ReactNode; style?: StyleProp<TextStyle> }) {
  return <AppText variant="section" accessibilityRole="header" style={[styles.title, style]}>{children}</AppText>;
}

export function EmptyDescription({ children, style }: { children?: React.ReactNode; style?: StyleProp<TextStyle> }) {
  return <AppText variant="body" tone="muted" style={[styles.description, style]}>{children}</AppText>;
}

export function EmptyContent({ children, style }: { children?: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.content, style]}>{children}</View>;
}

/**
 * Illustration slot for Empty states.
 *
 * Decorative/illustrative content is hidden from assistive technology
 * (`accessible={false}`, `importantForAccessibility="no"`) so only the
 * title, description, and CTA are exposed to screen readers.
 *
 * The `default` variant avoids fixed dimensions so the illustration cannot
 * clip at 2.0× font scaling; the `icon` variant mirrors the existing
 * `EmptyMedia` icon slot (48dp square).
 */
export function EmptyIllustration({
  variant = 'default',
  children,
  style,
  testID,
}: {
  variant?: 'default' | 'icon';
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}) {
  const { colors } = useTheme();
  return (
    <View
      accessible={false}
      importantForAccessibility="no"
      style={[
        variant === 'icon'
          ? [styles.iconIllustration, { backgroundColor: colors.secondary }]
          : styles.defaultIllustration,
        style,
      ]}
      testID={testID}
    >
      {children}
    </View>
  );
}

/**
 * Single action (CTA) slot for Empty states.
 *
 * Callers are expected to supply a single button (e.g. `AesButton`, which
 * already enforces a 48dp minimum touch target). Multiple competing CTAs
 * must not be passed into this slot.
 */
export function EmptyAction({
  children,
  style,
  testID,
}: {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}) {
  return <View style={[styles.action, style]} testID={testID}>{children}</View>;
}

const styles = StyleSheet.create({
  root: { alignItems: 'center', gap: aesSpacing.lg, justifyContent: 'center', padding: aesSpacing['2xl'], width: '100%' },
  header: { alignItems: 'center', gap: aesSpacing.sm, width: '100%' },
  iconMedia: { alignItems: 'center', borderRadius: aesRadii.input, height: 48, justifyContent: 'center', marginBottom: aesSpacing.xs, width: 48 },
  title: { textAlign: 'center' },
  description: { maxWidth: 340, textAlign: 'center' },
  content: { alignItems: 'center', gap: aesSpacing.sm },
  iconIllustration: { alignItems: 'center', borderRadius: aesRadii.input, height: 48, justifyContent: 'center', marginBottom: aesSpacing.xs, width: 48 },
  defaultIllustration: { alignItems: 'center', marginBottom: aesSpacing.xs, maxWidth: 220, width: '100%' },
  action: { alignItems: 'center', marginTop: aesSpacing.sm, maxWidth: 340, width: '100%' },
});

export default Empty;
