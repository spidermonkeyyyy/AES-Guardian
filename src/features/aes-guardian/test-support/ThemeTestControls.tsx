import React from 'react';
import { Pressable, Text } from 'react-native';
import { useTheme } from '../../../theme/ThemeContext';

export function ThemeTestControls() {
  const { setThemeMode } = useTheme();
  return (
    <>
      <Pressable testID="theme-light" onPress={() => setThemeMode('light')}>
        <Text>Light theme</Text>
      </Pressable>
      <Pressable testID="theme-dark" onPress={() => setThemeMode('dark')}>
        <Text>Dark theme</Text>
      </Pressable>
    </>
  );
}
