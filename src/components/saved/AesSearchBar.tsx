import React, { useRef } from 'react';
import {
  StyleProp,
  StyleSheet,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import { AppIcon } from '../AppIcon';
import { AppTextInput } from '../AppTextInput';
import { SanadPressable } from '../SanadPressable';
import { getLayoutRowDirection, getLayoutTextAlign, useLayoutDirection } from '../../localization';
import { useTheme } from '../../theme/ThemeContext';
import { aesRadii, aesSpacing } from '../../theme/tokens';

export interface AesSearchBarProps {
  value: string;
  onChangeText: (value: string) => void;
  accessibilityLabel: string;
  placeholder: string;
  clearLabel: string;
  onClear?: () => void;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export const AesSearchBar: React.FC<AesSearchBarProps> = ({
  value,
  onChangeText,
  accessibilityLabel,
  placeholder,
  clearLabel,
  onClear,
  style,
  testID = 'aes-search-bar',
}) => {
  const { colors } = useTheme();
  const direction = useLayoutDirection();
  const inputRef = useRef<TextInput>(null);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          flexDirection: getLayoutRowDirection(direction),
        },
        style,
      ]}
      testID={testID}
    >
      <AppIcon name="search" size={18} color={colors.mutedForeground} decorative />
      <AppTextInput
        ref={inputRef}
        bare
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={placeholder}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
        onSubmitEditing={() => inputRef.current?.blur()}
        style={{
          flex: 1,
          textAlign: getLayoutTextAlign(direction),
          writingDirection: direction,
        }}
        testID={`${testID}-input`}
      />
      {value.length > 0 ? (
        <SanadPressable
          onPress={onClear ?? (() => onChangeText(''))}
          accessibilityRole="button"
          accessibilityLabel={clearLabel}
          style={styles.clearButton}
          rippleBorderless
          rippleRadius={24}
          pressedOpacity={0.78}
          testID={`${testID}-clear`}
        >
          <AppIcon name="cancel" size={18} color={colors.mutedForeground} decorative />
        </SanadPressable>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: aesRadii.input,
    paddingHorizontal: aesSpacing.md,
    alignItems: 'center',
    gap: aesSpacing.sm,
  },
  clearButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
