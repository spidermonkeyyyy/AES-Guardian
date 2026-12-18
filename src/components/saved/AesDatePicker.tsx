import React, { useState } from 'react';
import {
  Modal,
  Keyboard,
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { AppIcon } from '../AppIcon';
import { AppText } from '../AppText';
import { AppTextInput } from '../AppTextInput';
import {
  getLayoutRowDirection,
  getLayoutTextAlign,
  t,
  useLayoutDirection,
  useLocale,
} from '../../localization';
import { useTheme } from '../../theme/ThemeContext';
import { aesRadii, aesShadows, aesSpacing } from '../../theme/tokens';
import { AesButton } from '../../features/aes-guardian/components/AesButton';
import { AesCalendar } from './AesCalendar';
import { formatIsoDateForLocale, parseIsoDate } from './dateOnly';

export interface AesDatePickerProps {
  value: string;
  onChange: (isoDate: string) => void;
  label: string;
  placeholder?: string;
  invalid?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  inputTestID?: string;
}

export const AesDatePicker: React.FC<AesDatePickerProps> = ({
  value,
  onChange,
  label,
  placeholder = 'YYYY-MM-DD',
  invalid = false,
  disabled = false,
  style,
  testID = 'aes-date-picker',
  inputTestID,
}) => {
  const { colors } = useTheme();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const [open, setOpen] = useState(false);
  const [draftDate, setDraftDate] = useState<string | undefined>();
  const selectedDateAnnouncement = formatIsoDateForLocale(value, locale);

  const openPicker = () => {
    if (disabled) return;
    Keyboard.dismiss();
    setDraftDate(parseIsoDate(value) ? value : undefined);
    setOpen(true);
  };
  const closePicker = () => setOpen(false);
  const confirmSelection = () => {
    if (!draftDate || !parseIsoDate(draftDate)) return;
    onChange(draftDate);
    setOpen(false);
  };

  return (
    <>
      <View style={[styles.inputRow, { flexDirection: getLayoutRowDirection(direction) }, style]}>
        <AppTextInput
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          editable={!disabled}
          invalid={invalid}
          accessibilityLabel={label}
          accessibilityHint={t('datePicker.manualEntryHint', locale)}
          testID={inputTestID ?? `${testID}-input`}
          maxLength={10}
          keyboardType="numbers-and-punctuation"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="done"
          style={[
            styles.input,
            {
              textAlign: getLayoutTextAlign(direction),
              writingDirection: 'ltr',
            },
          ]}
        />
        <Pressable
          onPress={openPicker}
          disabled={disabled}
          accessibilityRole="button"
          accessibilityLabel={
            selectedDateAnnouncement
              ? `${t('datePicker.open', locale)}: ${selectedDateAnnouncement}`
              : t('datePicker.open', locale)
          }
          accessibilityHint={t('datePicker.openHint', locale)}
          accessibilityState={{ disabled }}
          style={[
            styles.openButton,
            {
              backgroundColor: colors.card,
              borderColor: invalid ? colors.destructive : colors.border,
              opacity: disabled ? 0.5 : 1,
            },
          ]}
          testID={`${testID}-open`}
        >
          <AppIcon name="calendar" size={20} color={colors.primary} decorative />
        </Pressable>
      </View>

      <Modal
        visible={open}
        transparent
        animationType="none"
        onRequestClose={closePicker}
        testID={`${testID}-modal`}
      >
        <View style={styles.backdrop}>
          <View
            style={[styles.dialog, { backgroundColor: colors.card, borderColor: colors.border }]}
            accessibilityViewIsModal
            testID={`${testID}-dialog`}
          >
            <ScrollView
              bounces={false}
              contentContainerStyle={styles.dialogContent}
              showsVerticalScrollIndicator={true}
              testID={`${testID}-scroll`}
            >
            <AppText
              variant="subheading"
              accessibilityRole="header"
              style={{ color: colors.foreground, textAlign: getLayoutTextAlign(direction) }}
            >
              {label}
            </AppText>
            {open ? (
              <AesCalendar
                value={draftDate}
                onSelect={setDraftDate}
                testID={`${testID}-calendar`}
              />
            ) : null}
            <AppText
              variant="caption"
              tone="secondary"
              accessibilityLiveRegion="polite"
              testID={`${testID}-selected-date`}
            >
              {draftDate
                ? formatIsoDateForLocale(draftDate, locale) ?? draftDate
                : t('datePicker.noSelection', locale)}
            </AppText>
            <View style={[styles.actions, { flexDirection: getLayoutRowDirection(direction) }]}>
              <View style={styles.actionButton}>
                <AesButton
                  title={t('datePicker.cancel', locale)}
                  variant="outline"
                  onPress={closePicker}
                  testID={`${testID}-cancel`}
                />
              </View>
              <View style={styles.actionButton}>
                <AesButton
                  title={t('datePicker.confirm', locale)}
                  onPress={confirmSelection}
                  disabled={!draftDate}
                  style={!draftDate ? { opacity: 0.58 } : undefined}
                  testID={`${testID}-confirm`}
                />
              </View>
            </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  inputRow: { alignItems: 'center', gap: aesSpacing.sm },
  input: { flex: 1, minHeight: 48 },
  openButton: {
    width: 48,
    height: 48,
    borderRadius: aesRadii.input,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: aesSpacing.xs,
    paddingVertical: aesSpacing.md,
    backgroundColor: 'rgba(18, 18, 18, 0.5)',
  },
  dialog: {
    width: '100%',
    alignSelf: 'center',
    maxWidth: 480,
    maxHeight: '90%',
    borderRadius: aesRadii.modal,
    borderWidth: 1,
    padding: aesSpacing.md,
    gap: aesSpacing.md,
    ...aesShadows.raised,
  },
  dialogContent: { gap: aesSpacing.md, paddingTop: aesSpacing.xs },
  actions: { flexWrap: 'wrap', gap: aesSpacing.sm },
  actionButton: { flex: 1, flexBasis: 120, minWidth: 120 },
});
