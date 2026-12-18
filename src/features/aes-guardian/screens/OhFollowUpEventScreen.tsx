/**
 * AES Guardian — OH Record Follow-Up Event Screen
 *
 * Phase 2E.1.6.1 — Batch 6: Occupational Health Coordination UI Transformation
 *
 * Strictly enforces:
 * - Restricted to `oh_professional` role via `canFollowUp()`.
 * - 6 Canonical event categories:
 *     1. 'contact_attempt_recorded'
 *     2. 'contact_established'
 *     3. 'appointment_coordinated'
 *     4. 'consultation_recorded'
 *     5. 'follow_up_continued'
 *     6. 'follow_up_completed'
 * - ISO event date input with validation (YYYY-MM-DD).
 * - Administrative non-clinical note with 300 character limit and counter.
 * - Synchronous submission guard preventing duplicate submits.
 * - Failure preserves form state.
 * - Standard AES Guardian design system (AesScreenContainer, AesScreenHeader, AesOptionCard, AesButton).
 */

import React, { useState, useCallback, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  ActivityIndicator,
  Alert,
  BackHandler,
} from 'react-native';
import { useNavigation, useRoute, useIsFocused, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { aesTypography, aesSpacing, aesRadii, aesShadows } from '../../../theme/tokens';
import {
  AesScreenContainer,
  AesScreenHeader,
  AesOptionCard,
  AesButton,
} from '../components';
import {
  getDatabase,
  canFollowUp,
  useDemoRoleStore,
  OH_FOLLOW_UP_EVENT_CATEGORIES,
  type OhFollowUpEventCategory,
} from '../../../core';
import { t } from '../../../localization';

import AppText from '../../../components/AppText';
import AppTextInput from '../../../components/AppTextInput';
import { AesDatePicker, useAesToast } from '../../../components';
import { formatLocalIsoDate, parseIsoDate } from '../../../components/saved/dateOnly';
import { useAesThemePalette, type AesThemePalette } from '../../../theme/useAesThemePalette';
import { triggerTactileFeedback } from '../../../utils/haptics';
type ParamList = {
  recordFollowUpEvent: { coordinationId: number };
};

export const OhFollowUpEventScreen: React.FC = () => {
  const aesThemeColors = useAesThemePalette();
  const styles = createStyles(aesThemeColors);
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const aesToast = useAesToast();
  const isFocused = useIsFocused();
  const route = useRoute<RouteProp<ParamList, 'recordFollowUpEvent'>>();
  const { coordinationId } = route.params;

  const { activeContext } = useDemoRoleStore();
  const authContext = activeContext;
  const isAuthorized = canFollowUp(authContext);

  const [selectedCategory, setSelectedCategory] = useState<OhFollowUpEventCategory>(
    'contact_attempt_recorded'
  );
  const [eventDate, setEventDate] = useState<string>(formatLocalIsoDate());
  const [dateError, setDateError] = useState<string | null>(null);
  const [adminNote, setAdminNote] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const submittingRef = useRef(false);
  const initialDateRef = useRef(formatLocalIsoDate());
  const isDirty =
    selectedCategory !== 'contact_attempt_recorded' ||
    eventDate !== initialDateRef.current ||
    adminNote.length > 0;

  const requestBack = useCallback(() => {
    if (submittingRef.current) return;
    if (!isDirty) {
      navigation.goBack();
      return;
    }
    Alert.alert(
      t('oh.event.leaveTitle'),
      t('oh.event.leaveMessage'),
      [
        { text: t('oh.event.leaveCancel'), style: 'cancel' },
        { text: t('oh.event.leaveConfirm'), style: 'destructive', onPress: () => navigation.goBack() },
      ],
    );
  }, [isDirty, navigation]);

  useEffect(() => {
    if (!isFocused) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      requestBack();
      return true;
    });
    return () => subscription.remove();
  }, [isFocused, requestBack]);

  const handleDateChange = (val: string) => {
    setEventDate(val);
    if (dateError) {
      setDateError(null);
    }
  };

  const handleSubmit = useCallback(async () => {
    if (!isAuthorized || submitting || submittingRef.current) return;

    // Validate the date-only value without parsing it through a timezone.
    const trimmedDate = eventDate.trim();
    if (!parseIsoDate(trimmedDate)) {
      setDateError(t('oh.event.dateInvalid'));
      return;
    }

    const currentContext = useDemoRoleStore.getState().activeContext;
    if (
      !canFollowUp(currentContext) ||
      !currentContext.userId ||
      currentContext.userId !== authContext.userId
    ) {
      Alert.alert(t('error.generic'), t('oh.error.unauthorized'));
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    try {
      const db = getDatabase();
      await db.createOhFollowUpEvent({
        coordination_id: coordinationId,
        event_category: selectedCategory,
        event_date: trimmedDate,
        recorded_by_user_id: currentContext.userId,
        administrative_note: adminNote.trim() || undefined,
      });
      const postContext = useDemoRoleStore.getState().activeContext;
      if (
        postContext.userId !== currentContext.userId ||
        postContext.role !== currentContext.role ||
        postContext.isAuthenticated !== currentContext.isAuthenticated
      ) {
        return;
      }
      triggerTactileFeedback('confirmation');
      aesToast.show({
        variant: 'success',
        title: t('toast.followUpSaved'),
      });
      navigation.goBack();
    } catch {
      Alert.alert(t('error.generic'), t('error.saveFailed'));
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }, [
    isAuthorized,
    submitting,
    eventDate,
    coordinationId,
    selectedCategory,
    adminNote,
    authContext,
    navigation,
  ]);

  if (!isAuthorized) {
    return (
      <AesScreenContainer testID="record-follow-up-event-unauthorized">
        <AesScreenHeader
          title={t('oh.event.title')}
          onBack={requestBack}
        />
        <View style={styles.centerContainer}>
          <View style={styles.unauthorizedCard} testID="oh-event-unauthorized-card">
            <AppText style={styles.unauthorizedTitle}>{t('oh.error.unauthorized')}</AppText>
            <AppText style={styles.unauthorizedText}>
              {t('oh.detail.unauthorizedMessage')}
            </AppText>
          </View>
        </View>
      </AesScreenContainer>
    );
  }

  return (
    <AesScreenContainer
      scrollable
      keyboardAware
      testID="record-follow-up-event-screen"
    >
      <AesScreenHeader
        title={t('oh.event.title')}
        onBack={requestBack}
      />

      <View style={styles.formContainer}>
        {/* Category Selection */}
        <AppText style={styles.sectionLabel}>{t('oh.event.category')}</AppText>
        <View style={styles.optionsGroup} testID="oh-event-category-options">
          {OH_FOLLOW_UP_EVENT_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <AesOptionCard
                key={cat}
                title={t(`oh.event.${cat}` as any)}
                selected={isSelected}
                onPress={() => setSelectedCategory(cat)}
                variant="radio"
                testID={`oh-event-category-${cat}`}
                style={styles.optionCard}
              />
            );
          })}
        </View>

        {/* Date Input Section */}
        <View style={styles.fieldSection}>
          <AppText style={styles.sectionLabel}>{t('oh.event.date')}</AppText>
          <AesDatePicker
            value={eventDate}
            onChange={handleDateChange}
            label={t('oh.event.date')}
            placeholder={t('oh.event.datePlaceholder')}
            invalid={Boolean(dateError)}
            testID="oh-event-date-picker"
            inputTestID="oh-event-date-input"
          />
          {dateError ? (
            <AppText style={styles.errorCaption} testID="oh-event-date-error">
              {dateError}
            </AppText>
          ) : null}
        </View>

        {/* Administrative Note Section */}
        <View style={styles.fieldSection}>
          <View style={styles.noteHeaderRow}>
            <AppText style={styles.sectionLabel}>{t('oh.event.note')}</AppText>
            <AppText
              style={[
                styles.charCounter,
                adminNote.length >= 280 ? styles.charCounterWarning : null,
              ]}
              testID="oh-event-char-counter"
            >
              {adminNote.length} / 300 {t('oh.event.charCount')}
            </AppText>
          </View>
          <AppText style={styles.noteCaption}>{t('oh.event.noteDescription')}</AppText>
          <AppTextInput
            style={[styles.textInput, styles.textArea]}
            value={adminNote}
            onChangeText={setAdminNote}
            placeholder={t('oh.event.notePlaceholder')}
            placeholderTextColor={aesThemeColors.textPlaceholder}
            multiline
            maxLength={300}
            numberOfLines={4}
            accessibilityLabel={t('oh.event.note')}
            testID="oh-event-note-input"
          />
        </View>

        {/* Clinical Safety Disclaimer */}
        <View style={styles.clinicalNoticeCard} testID="oh-event-clinical-notice">
          <AppText style={styles.clinicalNoticeText}>
            {t('oh.disclaimer.clinical')}
          </AppText>
        </View>

        {/* Primary Action Button */}
        <View style={styles.actionContainer}>
          <AesButton
            title={t('oh.event.submit')}
            onPress={handleSubmit}
            loading={submitting}
            disabled={submitting}
            variant="primary"
            testID="oh-event-submit-button"
          />
        </View>
      </View>
    </AesScreenContainer>
  );
};

const createStyles = (aesThemeColors: AesThemePalette) => StyleSheet.create({
  formContainer: {
    paddingHorizontal: aesSpacing.lg,
    paddingBottom: aesSpacing.xl,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: aesSpacing.lg,
  },
  sectionLabel: {
    fontSize: aesTypography.subheading.fontSize,
    fontWeight: '700',
    color: aesThemeColors.textPrimary,
    marginBottom: aesSpacing.xs,
  },
  optionsGroup: {
    gap: aesSpacing.xs,
    marginBottom: aesSpacing.md,
  },
  optionCard: {
    marginBottom: 0,
  },
  fieldSection: {
    marginBottom: aesSpacing.md,
  },
  noteHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  charCounter: {
    fontSize: aesTypography.labelSmall.fontSize,
    color: aesThemeColors.textTertiary,
  },
  charCounterWarning: {
    color: aesThemeColors.banners.error.text,
    fontWeight: '700',
  },
  noteCaption: {
    fontSize: aesTypography.labelSmall.fontSize,
    color: aesThemeColors.textSecondary,
    marginBottom: aesSpacing.xs,
  },
  textInput: {
    backgroundColor: aesThemeColors.surface,
    borderRadius: aesRadii.input,
    borderWidth: 1,
    borderColor: aesThemeColors.borderMedium,
    paddingHorizontal: aesSpacing.md,
    paddingVertical: aesSpacing.sm,
    fontSize: aesTypography.body.fontSize,
    color: aesThemeColors.textPrimary,
    minHeight: 48,
  },
  textInputError: {
    borderColor: aesThemeColors.banners.error.text,
  },
  textArea: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  errorCaption: {
    fontSize: aesTypography.labelSmall.fontSize,
    color: aesThemeColors.banners.error.text,
    marginTop: 4,
  },
  clinicalNoticeCard: {
    backgroundColor: aesThemeColors.surface,
    borderRadius: aesRadii.card,
    borderWidth: 1,
    borderColor: aesThemeColors.borderSubdued,
    padding: aesSpacing.md,
    marginBottom: aesSpacing.lg,
  },
  clinicalNoticeText: {
    fontSize: aesTypography.labelSmall.fontSize,
    color: aesThemeColors.textSecondary,
    lineHeight: 16,
  },
  actionContainer: {
    marginBottom: aesSpacing.xl,
  },
  unauthorizedCard: {
    backgroundColor: aesThemeColors.surface,
    padding: aesSpacing.lg,
    borderRadius: aesRadii.card,
    borderWidth: 1,
    borderColor: aesThemeColors.banners.error.border,
    width: '100%',
    maxWidth: 360,
  },
  unauthorizedTitle: {
    fontSize: aesTypography.subheading.fontSize,
    fontWeight: '700',
    color: aesThemeColors.banners.error.text,
    marginBottom: aesSpacing.xs,
    textAlign: 'center',
  },
  unauthorizedText: {
    fontSize: aesTypography.body.fontSize,
    color: aesThemeColors.textSecondary,
    textAlign: 'center',
  },
});
