import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, Keyboard, ScrollView, StyleSheet, UIManager, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppTextInput } from '../../../components/AppTextInput';
import { AesDatePicker, AesFormControl } from '../../../components';
import AppText from '../../../components/AppText';
import { AesButton } from '../components/AesButton';
import { AesOptionCard } from '../components/AesOptionCard';
import { AesScreenHeader } from '../components/AesScreenHeader';
import {
  canAccessNurseWorkspace,
  getDatabase,
  useDemoRoleStore,
  type NurseIncidentDraft,
} from '../../../core';
import { isValidIsoDate } from '../../../components/saved/dateOnly';
import { formatIsoDateForLocale } from '../../../components/saved/dateOnly';
import {
  getLayoutTextAlign,
  t,
  type TranslationKey,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { RootStackParamList } from '../../../navigation/routes';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import { CLINICAL_PROTOCOL_CONFIG, NURSE_EXPOSURE_TYPES } from '../config/clinicalProtocolConfig';
import { triggerTactileFeedback } from '../../../utils/haptics';

type CaptureNavigation = NativeStackNavigationProp<RootStackParamList>;
type CaptureRoute = RouteProp<RootStackParamList, 'incidentCapture'>;
type FirstAidStep = import('../../../core/database/types').NurseFirstAidStepRecord;

const EMPTY_FIRST_AID_STEPS: FirstAidStep[] = [];
const CONTENT_BOTTOM_PADDING = 36;

const exposureOptions = {
  percutaneous_exposure: 'incident.exposure.percutaneous',
  mucocutaneous_exposure: 'incident.exposure.mucocutaneous',
  other: 'incident.exposure.other',
} as const satisfies Record<(typeof NURSE_EXPOSURE_TYPES)[number], TranslationKey>;

const activityOptions = {
  patient_care: 'incident.activity.patientCare',
  specimen_handling: 'incident.activity.specimenHandling',
  device_disposal: 'incident.activity.deviceDisposal',
  cleaning: 'incident.activity.cleaning',
  other: 'incident.option.other',
  unknown: 'incident.option.unknown',
} as const;

const sourceContextOptions = {
  not_recorded: 'incident.source.notRecorded',
  unknown: 'incident.source.unknown',
  context_only: 'incident.source.contextOnly',
} as const;

type FieldState = {
  incidentDate: string;
  incidentDatePrecision: 'exact' | 'approximate' | 'unknown';
  incidentDateStart: string;
  incidentDateEnd: string;
  incidentTime: string;
  incidentTimePrecision: 'exact' | 'approximate' | 'unknown';
  incidentTimeStart: string;
  incidentTimeEnd: string;
  circumstancesCertainty: 'known' | 'partial' | 'unknown';
  exposureType: (typeof NURSE_EXPOSURE_TYPES)[number] | null;
  bodyFluidCategory: 'blood' | 'potentially_infectious_body_fluid' | 'unknown' | null;
  anatomicalLocation: string | null;
  deviceOrMechanism: string | null;
  nursingActivity: string | null;
  circumstances: string;
  sourceContextStatus: string;
  pepNote: string;
};

function getLocalTimeZone(): { id: string; offsetMinutes: number } {
  const id = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  return { id, offsetMinutes: -new Date().getTimezoneOffset() };
}

function initialFields(): FieldState {
  return {
    incidentDate: '',
    incidentDatePrecision: 'exact',
    incidentDateStart: '',
    incidentDateEnd: '',
    incidentTime: '',
    incidentTimePrecision: 'exact',
    incidentTimeStart: '',
    incidentTimeEnd: '',
    circumstancesCertainty: 'known',
    exposureType: null,
    bodyFluidCategory: 'unknown',
    anatomicalLocation: null,
    deviceOrMechanism: null,
    nursingActivity: null,
    circumstances: '',
    sourceContextStatus: 'not_recorded',
    pepNote: '',
  };
}

function isValidTime(value: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export const NurseIncidentCaptureScreen: React.FC = () => {
  const navigation = useNavigation<CaptureNavigation>();
  const route = useRoute<CaptureRoute>();
  const palette = useAesThemePalette();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const { activeContext } = useDemoRoleStore();
  const allowed = canAccessNurseWorkspace(activeContext) && Number.isSafeInteger(activeContext.userId);
  const [fields, setFields] = useState<FieldState>(initialFields);
  const fieldsRef = useRef<FieldState>(initialFields());
  const [saving, setSaving] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [saveFailureKind, setSaveFailureKind] = useState<'draft' | 'record' | null>(null);
  const [restoreError, setRestoreError] = useState(false);
  const [restoreAttempt, setRestoreAttempt] = useState(0);
  const [validationError, setValidationError] = useState(false);
  const [validationSummary, setValidationSummary] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const touchedRef = useRef(false);
  const [draftReady, setDraftReady] = useState(false);
  const [draftUpdatedAt, setDraftUpdatedAt] = useState<string | null>(null);
  const [keyboardBottomInset, setKeyboardBottomInset] = useState(0);
  const requestUserId = activeContext.userId;
  const firstAidSteps = route.params?.firstAidSteps ?? EMPTY_FIRST_AID_STEPS;
  const idempotencyKey = useRef(`nurse-incident-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  const incidentIdRef = useRef<number | null>(null);
  const previousUserId = useRef<number | null>(requestUserId ?? null);
  const saveInFlight = useRef(false);
  const submissionInFlight = useRef(false);
  const careNavInFlight = useRef(false);
  const recordedIncident = useRef(false);
  const removalAfterSave = useRef(false);
  const firstAidStepsJson = useRef(JSON.stringify(firstAidSteps));
  const autosaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const saveQueue = useRef<Promise<number | null>>(Promise.resolve(null));
  const captureScrollRef = useRef<ScrollView>(null);
  const circumstancesFocused = useRef(false);
  const keyboardTop = useRef<number | null>(null);
  const keyboardBottomInsetRef = useRef(0);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const scrollCircumstancesIntoView = useCallback((animated = true) => {
    captureScrollRef.current?.scrollToEnd({ animated });
  }, []);

  const updateKeyboardScrollRange = useCallback((imeTop: number) => {
    const scrollNode = captureScrollRef.current?.getScrollableNode();
    if (scrollNode == null) {
      scrollCircumstancesIntoView();
      return;
    }

    UIManager.measureInWindow(scrollNode, (_x, y, _width, height) => {
      if (!circumstancesFocused.current) return;
      const bottomInset = Math.max(0, y + height - imeTop);
      if (bottomInset === keyboardBottomInsetRef.current) {
        scrollCircumstancesIntoView(false);
        return;
      }

      keyboardBottomInsetRef.current = bottomInset;
      setKeyboardBottomInset(bottomInset);
    });
  }, [scrollCircumstancesIntoView]);

  const handleCircumstancesFocus = useCallback(() => {
    circumstancesFocused.current = true;
    if (keyboardTop.current == null) {
      scrollCircumstancesIntoView();
    } else {
      updateKeyboardScrollRange(keyboardTop.current);
    }
  }, [scrollCircumstancesIntoView, updateKeyboardScrollRange]);

  const handleCircumstancesBlur = useCallback(() => {
    circumstancesFocused.current = false;
    keyboardBottomInsetRef.current = 0;
    setKeyboardBottomInset(0);
  }, []);

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', event => {
      keyboardTop.current = event.endCoordinates.screenY;
      if (circumstancesFocused.current) updateKeyboardScrollRange(keyboardTop.current);
    });
    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
      keyboardTop.current = null;
      keyboardBottomInsetRef.current = 0;
      setKeyboardBottomInset(0);
    });
    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, [updateKeyboardScrollRange]);

  const handleCaptureContentSizeChange = useCallback(() => {
    if (!circumstancesFocused.current) return;
    if (keyboardTop.current == null) {
      scrollCircumstancesIntoView();
    } else {
      updateKeyboardScrollRange(keyboardTop.current);
    }
  }, [scrollCircumstancesIntoView, updateKeyboardScrollRange]);

  const buildDraft = useCallback((value: FieldState): NurseIncidentDraft => {
    const timeZone = getLocalTimeZone();
    return {
      incident_date: value.incidentDatePrecision === 'exact' ? value.incidentDate || null : null,
      incident_date_precision: value.incidentDatePrecision,
      incident_date_start: value.incidentDatePrecision === 'approximate' ? value.incidentDateStart || null : null,
      incident_date_end: value.incidentDatePrecision === 'approximate' ? value.incidentDateEnd || null : null,
      incident_time: value.incidentTimePrecision === 'exact' ? value.incidentTime || null : null,
      incident_time_precision: value.incidentTimePrecision,
      incident_time_start: value.incidentTimePrecision === 'approximate' ? value.incidentTimeStart || null : null,
      incident_time_end: value.incidentTimePrecision === 'approximate' ? value.incidentTimeEnd || null : null,
      circumstances_certainty: value.circumstancesCertainty,
      timezone_id: timeZone.id,
      timezone_offset_minutes: timeZone.offsetMinutes,
      exposure_type: value.exposureType,
      anatomical_location: value.anatomicalLocation,
      device_or_mechanism: value.deviceOrMechanism,
      nursing_activity: value.nursingActivity,
      exposure_setting: value.nursingActivity === 'patient_care'
        || value.nursingActivity === 'specimen_handling'
        || value.nursingActivity === 'device_disposal'
        || value.nursingActivity === 'cleaning'
        || value.nursingActivity === 'other'
        || value.nursingActivity === 'unknown'
        ? value.nursingActivity
        : 'unknown',
      circumstances: value.circumstances || null,
      source_context_status: value.sourceContextStatus,
      source_context_ref: null,
      first_aid_steps_json: firstAidStepsJson.current,
      body_fluid_category: value.bodyFluidCategory ?? 'unknown',
      user_pep_note: value.pepNote.trim() || null,
      pep_note_owner: value.pepNote.trim() ? 'user' : undefined,
    };
  }, []);

  const persist = useCallback(async (value: FieldState, status: 'draft' | 'recorded') => {
    if (!allowed || requestUserId == null ||
      (status === 'draft' && (submissionInFlight.current || recordedIncident.current))) return null;
    const operation = saveQueue.current.then(async () => {
      if (status === 'draft' && (submissionInFlight.current || recordedIncident.current)) return null;
      setSaving(true);
      setSaveError(false);
      setSaveFailureKind(null);
      try {
        const current = useDemoRoleStore.getState().activeContext;
        if (!canAccessNurseWorkspace(current) || current.userId !== requestUserId) {
          throw new Error('Nurse context changed before saving.');
        }
        const db = getDatabase();
        const draft = buildDraft(value);
        let id = incidentIdRef.current;
        if (id == null) {
          id = await db.createNurseIncident(requestUserId, draft, idempotencyKey.current);
          incidentIdRef.current = id;
        }
        const latest = useDemoRoleStore.getState().activeContext;
        if (latest.userId !== requestUserId || !canAccessNurseWorkspace(latest)) {
          throw new Error('Nurse context changed before saving.');
        }
        await db.updateNurseIncident(id, requestUserId, draft, status);
        if (status === 'recorded') {
          recordedIncident.current = true;
          setSaved(false);
        } else {
          setSaved(true);
        }
        return id;
      } catch {
        if (status === 'recorded' || !submissionInFlight.current) {
          setSaved(false);
          setSaveError(true);
          setSaveFailureKind(status === 'recorded' ? 'record' : 'draft');
        }
        return null;
      } finally {
        setSaving(false);
      }
    });
    saveQueue.current = operation;
    return operation;
  }, [allowed, buildDraft, requestUserId]);

  useEffect(() => {
    if (!allowed || requestUserId == null) {
      incidentIdRef.current = null;
      previousUserId.current = null;
      recordedIncident.current = false;
      setDraftReady(false);
      setSaved(false);
      setFields(initialFields());
      fieldsRef.current = initialFields();
      setDraftUpdatedAt(null);
      setTouched(false);
      touchedRef.current = false;
      return;
    }
    if (previousUserId.current !== requestUserId) {
      incidentIdRef.current = null;
      idempotencyKey.current = `nurse-incident-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      firstAidStepsJson.current = JSON.stringify(firstAidSteps);
      recordedIncident.current = false;
      setDraftReady(false);
      setSaved(false);
      setFields(initialFields());
      fieldsRef.current = initialFields();
      setDraftUpdatedAt(null);
      setTouched(false);
      touchedRef.current = false;
    }
    previousUserId.current = requestUserId;
    return undefined;
  }, [allowed, firstAidSteps, requestUserId]);

  useEffect(() => {
    if (!allowed || requestUserId == null) return undefined;
    let active = true;
    setDraftReady(false);
    setRestoreError(false);

    const restoreDraft = async () => {
      try {
        const db = getDatabase();
        const editingIncidentId = route.params?.incidentId;
        const incident = editingIncidentId
          ? await db.getNurseIncidentById(editingIncidentId, requestUserId)
          : null;
        if (editingIncidentId && (!incident || incident.status !== 'recorded')) {
          setRestoreError(true);
          setDraftReady(false);
          return;
        }
        if (incident?.personal_lifecycle === 'closed') {
          setRestoreError(true);
          setDraftReady(false);
          return;
        }
        const incidents = editingIncidentId
          ? [incident!]
          : await db.listNurseIncidents(requestUserId);
        const current = useDemoRoleStore.getState().activeContext;
        if (!active || current.userId !== requestUserId || !canAccessNurseWorkspace(current)) return;
        setSaveError(false);
        setSaveFailureKind(null);
        setRestoreError(false);
        const draft = editingIncidentId
          ? incident
          : incidents.find(incident => incident.status === 'draft');
        if (draft) {
          setDraftUpdatedAt(draft.updated_at);
          incidentIdRef.current = editingIncidentId ?? draft.id;
          idempotencyKey.current = draft.idempotency_key;
          firstAidStepsJson.current = draft.first_aid_steps_json === '[]' && firstAidSteps.length
            ? JSON.stringify(firstAidSteps)
            : draft.first_aid_steps_json;
          if (!touchedRef.current) {
            const restoredFields: FieldState = {
              incidentDate: draft.incident_date ?? '',
              incidentDatePrecision: draft.incident_date_precision === 'approximate'
                ? 'approximate'
                : draft.incident_date_precision === 'unknown'
                  ? 'unknown'
                  : 'exact',
              incidentDateStart: draft.incident_date_start ?? '',
              incidentDateEnd: draft.incident_date_end ?? '',
              incidentTime: draft.incident_time ?? '',
              incidentTimePrecision: draft.incident_time_precision === 'approximate'
                ? 'approximate'
                : draft.incident_time_precision === 'unknown'
                  ? 'unknown'
                  : 'exact',
              incidentTimeStart: draft.incident_time_start ?? '',
              incidentTimeEnd: draft.incident_time_end ?? '',
              circumstancesCertainty: draft.circumstances_certainty === 'partial'
                || draft.circumstances_certainty === 'unknown'
                ? draft.circumstances_certainty
                : 'known',
              exposureType: draft.exposure_type,
              bodyFluidCategory: draft.body_fluid_category ?? 'unknown',
              anatomicalLocation: draft.anatomical_location,
              deviceOrMechanism: draft.device_or_mechanism,
              nursingActivity: draft.nursing_activity,
              circumstances: draft.circumstances ?? '',
              sourceContextStatus: draft.source_context_status,
              pepNote: draft.user_pep_note ?? '',
            };
            fieldsRef.current = restoredFields;
            setFields(restoredFields);
            setSaved(true);
          }
        } else {
          incidentIdRef.current = null;
          firstAidStepsJson.current = JSON.stringify(firstAidSteps);
        }
        setDraftReady(true);
      } catch {
        if (active) {
          setRestoreError(true);
        }
      }
    };

    void restoreDraft();
    return () => {
      active = false;
    };
  }, [allowed, firstAidSteps, requestUserId, restoreAttempt, route.params?.incidentId]);

  useEffect(() => {
    if (!allowed || !draftReady || (!touched && !firstAidSteps.length)) return undefined;
    autosaveTimer.current = setTimeout(() => {
      autosaveTimer.current = null;
      void persist(fieldsRef.current, 'draft');
    }, 350);
    return () => {
      if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
      autosaveTimer.current = null;
    };
  }, [allowed, draftReady, fields, firstAidSteps.length, persist, touched]);

  const updateField = <K extends keyof FieldState>(key: K, value: FieldState[K]) => {
    setFields(current => {
      const next = { ...current, [key]: value };
      fieldsRef.current = next;
      return next;
    });
    setTouched(true);
    touchedRef.current = true;
    setSaved(false);
    setSaveError(false);
    setSaveFailureKind(null);
    setValidationError(false);
    setValidationSummary(null);
  };

  const flushDraft = useCallback(async () => {
    if (!allowed || !draftReady || !touchedRef.current || recordedIncident.current) return null;
    if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
    autosaveTimer.current = null;
    return persist(fieldsRef.current, 'draft');
  }, [allowed, draftReady, persist]);

  const navigateToCare = async () => {
    if (careNavInFlight.current || submissionInFlight.current) return;
    careNavInFlight.current = true;
    try {
      if (touchedRef.current && !recordedIncident.current) {
        const savedId = await flushDraft();
        if (savedId == null) return;
      }
      navigation.navigate('personalCare');
    } finally {
      careNavInFlight.current = false;
    }
  };

  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextState => {
      if (nextState === 'inactive' || nextState === 'background') {
        void flushDraft();
      }
    });
    return () => subscription.remove();
  }, [flushDraft]);

  useEffect(() => {
    const unsubscribe = navigation.addListener?.('blur', () => {
      void flushDraft();
    });
    return () => unsubscribe?.();
  }, [flushDraft, navigation]);

  useEffect(() => {
    const unsubscribe = navigation.addListener?.('beforeRemove', event => {
      if (removalAfterSave.current) {
        removalAfterSave.current = false;
        return;
      }
      const current = useDemoRoleStore.getState().activeContext;
      if (
        !touchedRef.current ||
        recordedIncident.current ||
        !canAccessNurseWorkspace(current) ||
        current.userId !== requestUserId
      ) return;

      event.preventDefault();
      const action = event.data.action;
      void flushDraft().then(savedId => {
        if (savedId == null) return;
        removalAfterSave.current = true;
        navigation.dispatch(action);
      });
    });
    return () => unsubscribe?.();
  }, [flushDraft, navigation, requestUserId]);

  const saveIncident = async () => {
    if (saveInFlight.current || !draftReady) return;
    const latestFields = fieldsRef.current;
    const dateValid = latestFields.incidentDatePrecision === 'unknown'
      || (latestFields.incidentDatePrecision === 'exact' && isValidIsoDate(latestFields.incidentDate))
      || (latestFields.incidentDatePrecision === 'approximate'
        && isValidIsoDate(latestFields.incidentDateStart)
        && isValidIsoDate(latestFields.incidentDateEnd)
        && latestFields.incidentDateStart <= latestFields.incidentDateEnd);
    const timeValid = latestFields.incidentTimePrecision === 'unknown'
      || (latestFields.incidentTimePrecision === 'exact' && isValidTime(latestFields.incidentTime))
      || (latestFields.incidentTimePrecision === 'approximate'
        && isValidTime(latestFields.incidentTimeStart)
        && isValidTime(latestFields.incidentTimeEnd)
        && (
          latestFields.incidentTimeStart <= latestFields.incidentTimeEnd
          || (
            latestFields.incidentDatePrecision === 'approximate'
            && isValidIsoDate(latestFields.incidentDateStart)
            && isValidIsoDate(latestFields.incidentDateEnd)
            && latestFields.incidentDateStart < latestFields.incidentDateEnd
          )
        ));
    if (!dateValid || !timeValid || !latestFields.exposureType || !latestFields.nursingActivity) {
      setSaveError(false);
      setSaveFailureKind(null);
      setValidationError(true);
      setValidationSummary(t('incident.validationSummary', locale));
      captureScrollRef.current?.scrollTo({ y: 0, animated: true });
      return;
    }
    if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
    autosaveTimer.current = null;
    saveInFlight.current = true;
    submissionInFlight.current = true;
    setSubmitting(true);
    try {
      const id = await persist(latestFields, 'recorded');
      const currentContext = useDemoRoleStore.getState().activeContext;
      if (
        isMountedRef.current &&
        id != null &&
        currentContext.userId === requestUserId &&
        canAccessNurseWorkspace(currentContext)
      ) {
        triggerTactileFeedback('importantAction');
        navigation.navigate('submissionConfirmation', { incidentId: id });
      }
    } finally {
      submissionInFlight.current = false;
      saveInFlight.current = false;
      setSubmitting(false);
    }
  };

  const renderChoices = (
    titleKey: TranslationKey,
    values: readonly string[],
    options: Readonly<Record<string, TranslationKey>>,
    selected: string | null,
    onSelect: (value: string) => void,
    testPrefix: string,
  ) => (
    <AesFormControl label={t(titleKey, locale)} required>
      <View
        style={styles.options}
        testID={`${testPrefix}-options`}
      >
        {values.map(value => (
          <AesOptionCard
            key={value}
            title={t(options[value], locale)}
            selected={selected === value}
            onPress={() => onSelect(value)}
            testID={`${testPrefix}-${value}`}
          />
        ))}
      </View>
    </AesFormControl>
  );

  if (!allowed) {
    return (
      <SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <View style={styles.centered}>
          <AppText accessibilityRole="alert" style={{ color: palette.banners.error.text }}>
            {t('role.accessDenied', locale)}
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={[styles.screen, { backgroundColor: palette.canvas }]}>
      <AesScreenHeader
        title=""
        onBack={() => navigation.goBack()}
        testID="nurse-incident-capture-header"
      />
      <ScrollView
        ref={captureScrollRef}
        style={styles.screen}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: CONTENT_BOTTOM_PADDING + keyboardBottomInset },
        ]}
        testID="nurse-incident-capture-screen"
        onContentSizeChange={handleCaptureContentSizeChange}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        onScrollBeginDrag={() => Keyboard.dismiss()}
      >
        <AppText style={[styles.title, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('incident.title', locale)}
        </AppText>
        {draftUpdatedAt ? (
          <AppText testID="nurse-draft-reentry-context" style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), fontVariant: ['tabular-nums'] }]}>
            {t('draft.reentry', locale)} {formatIsoDateForLocale(draftUpdatedAt.slice(0, 10), locale) ?? draftUpdatedAt}
          </AppText>
        ) : null}
        <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('incident.disclaimer', locale)}
        </AppText>
        <View style={[styles.notice, { backgroundColor: palette.banners.warning.bg, borderColor: palette.banners.warning.border }]}>
          <AppText accessibilityRole="alert" style={[styles.body, { color: palette.banners.warning.text, textAlign: getLayoutTextAlign(direction) }]}>
            {t('incident.privacyNotice', locale)}
          </AppText>
        </View>
        {validationSummary ? (
          <AppText
            testID="incident-validation-summary"
            accessibilityRole="alert"
            style={[styles.body, { color: palette.banners.error.text, textAlign: getLayoutTextAlign(direction) }]}
          >
            {validationSummary}
          </AppText>
        ) : null}
        {restoreError ? (
          <View
            style={[
              styles.notice,
              {
                backgroundColor: palette.banners.error.bg,
                borderColor: palette.banners.error.border,
                gap: 10,
              },
            ]}
            testID="nurse-incident-restore-error"
          >
            <AppText
              accessibilityRole="alert"
              style={[
                styles.body,
                {
                  color: palette.banners.error.text,
                  textAlign: getLayoutTextAlign(direction),
                  writingDirection: direction,
                },
              ]}
            >
              {t('incident.restoreError', locale)}
            </AppText>
            <AesButton
              title={t('app.retry', locale)}
              variant="outline"
              fullWidth={false}
              onPress={() => setRestoreAttempt(count => count + 1)}
              testID="incident-restore-retry"
            />
          </View>
        ) : null}

        <AesFormControl label={t('incident.datePrecision', locale)} required>
          <View style={styles.options} testID="incident-date-precision-options">
            {(['exact', 'approximate', 'unknown'] as const).map(precision => (
              <AesOptionCard
                key={precision}
                title={t(`incident.datePrecision.${precision}`, locale)}
                selected={fields.incidentDatePrecision === precision}
                onPress={() => updateField('incidentDatePrecision', precision)}
                testID={`incident-date-precision-${precision}`}
              />
            ))}
          </View>
        </AesFormControl>
        {fields.incidentDatePrecision === 'exact' ? (
          <AesFormControl reserveErrorSpace label={t('incident.date', locale)} required error={validationError && !isValidIsoDate(fields.incidentDate) ? t('incident.invalidDate', locale) : undefined} helperText={t('form.incidentDate.placeholder', locale)}>
            <AesDatePicker
              value={fields.incidentDate}
              onChange={value => updateField('incidentDate', value)}
              label={t('incident.date', locale)}
              placeholder={t('form.incidentDate.placeholder', locale)}
              testID="incident-date-picker"
            />
          </AesFormControl>
        ) : fields.incidentDatePrecision === 'approximate' ? (
          <>
            <AesFormControl
              reserveErrorSpace
              label={t('incident.dateStart', locale)}
              required
              error={validationError && !isValidIsoDate(fields.incidentDateStart)
                ? t('incident.invalidDate', locale)
                : validationError && isValidIsoDate(fields.incidentDateEnd) && fields.incidentDateStart > fields.incidentDateEnd
                  ? t('incident.dateRangeInvalid', locale)
                  : undefined}
            >
              <AesDatePicker value={fields.incidentDateStart} onChange={value => updateField('incidentDateStart', value)} label={t('incident.dateStart', locale)} testID="incident-date-start-picker" />
            </AesFormControl>
            <AesFormControl
              reserveErrorSpace
              label={t('incident.dateEnd', locale)}
              required
              error={validationError && !isValidIsoDate(fields.incidentDateEnd)
                ? t('incident.invalidDate', locale)
                : validationError && isValidIsoDate(fields.incidentDateStart) && fields.incidentDateStart > fields.incidentDateEnd
                  ? t('incident.dateRangeInvalid', locale)
                  : undefined}
            >
              <AesDatePicker value={fields.incidentDateEnd} onChange={value => updateField('incidentDateEnd', value)} label={t('incident.dateEnd', locale)} testID="incident-date-end-picker" />
            </AesFormControl>
          </>
        ) : (
          <AppText testID="incident-date-unknown" style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
            {t('incident.dateUnknownRecorded', locale)}
          </AppText>
        )}

        <AesFormControl label={t('incident.timePrecision', locale)} required>
          <View style={styles.options} testID="incident-time-precision-options">
            {(['exact', 'approximate', 'unknown'] as const).map(precision => (
              <AesOptionCard
                key={precision}
                title={t(`incident.timePrecision.${precision}`, locale)}
                selected={fields.incidentTimePrecision === precision}
                onPress={() => updateField('incidentTimePrecision', precision)}
                testID={`incident-time-precision-${precision}`}
              />
            ))}
          </View>
        </AesFormControl>
        {fields.incidentTimePrecision === 'exact' ? (
          <AesFormControl reserveErrorSpace label={t('incident.time', locale)} required error={validationError && !isValidTime(fields.incidentTime) ? t('incident.invalidTime', locale) : undefined}>
            <AppTextInput
              value={fields.incidentTime}
              onChangeText={value => updateField('incidentTime', value)}
              placeholder={t('incident.timePlaceholder', locale)}
              keyboardType="numbers-and-punctuation"
              maxLength={5}
              accessibilityLabel={t('incident.time', locale)}
              style={{ writingDirection: 'ltr', textAlign: 'left' }}
              testID="incident-time-input"
            />
          </AesFormControl>
        ) : fields.incidentTimePrecision === 'approximate' ? (
          <>
            <AesFormControl
              reserveErrorSpace
              label={t('incident.timeStart', locale)}
              required
              error={validationError && !isValidTime(fields.incidentTimeStart)
                ? t('incident.invalidTime', locale)
                : validationError
                  && isValidTime(fields.incidentTimeEnd)
                  && fields.incidentTimeStart > fields.incidentTimeEnd
                  && !(
                    fields.incidentDatePrecision === 'approximate'
                    && isValidIsoDate(fields.incidentDateStart)
                    && isValidIsoDate(fields.incidentDateEnd)
                    && fields.incidentDateStart < fields.incidentDateEnd
                  )
                  ? t('incident.timeRangeInvalid', locale)
                  : undefined}
            >
              <AppTextInput value={fields.incidentTimeStart} onChangeText={value => updateField('incidentTimeStart', value)} placeholder="HH:MM" maxLength={5} testID="incident-time-start-input" />
            </AesFormControl>
            <AesFormControl
              reserveErrorSpace
              label={t('incident.timeEnd', locale)}
              required
              error={validationError && !isValidTime(fields.incidentTimeEnd)
                ? t('incident.invalidTime', locale)
                : validationError
                  && isValidTime(fields.incidentTimeStart)
                  && fields.incidentTimeStart > fields.incidentTimeEnd
                  && !(
                    fields.incidentDatePrecision === 'approximate'
                    && isValidIsoDate(fields.incidentDateStart)
                    && isValidIsoDate(fields.incidentDateEnd)
                    && fields.incidentDateStart < fields.incidentDateEnd
                  )
                  ? t('incident.timeRangeInvalid', locale)
                  : undefined}
            >
              <AppTextInput value={fields.incidentTimeEnd} onChangeText={value => updateField('incidentTimeEnd', value)} placeholder="HH:MM" maxLength={5} testID="incident-time-end-input" />
            </AesFormControl>
          </>
        ) : (
          <AppText testID="incident-time-unknown" style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
            {t('incident.timeUnknownRecorded', locale)}
          </AppText>
        )}
        <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('incident.localTimePolicy', locale)}
        </AppText>

        {renderChoices('incident.exposureType', NURSE_EXPOSURE_TYPES, exposureOptions, fields.exposureType, value => {
          const selected = NURSE_EXPOSURE_TYPES.find(option => option === value);
          if (selected) updateField('exposureType', selected);
        }, 'incident-exposure')}
        {renderChoices('incident.activity', CLINICAL_PROTOCOL_CONFIG.nursingActivities, activityOptions, fields.nursingActivity, value => updateField('nursingActivity', value), 'incident-activity')}
        {renderChoices('incident.sourceContext', CLINICAL_PROTOCOL_CONFIG.sourceContextStatuses, sourceContextOptions, fields.sourceContextStatus, value => updateField('sourceContextStatus', value), 'incident-source-context')}


        <AesFormControl label={t('incident.bodyFluid', locale)} required testID="incident-body-fluid-control">
          <View style={styles.options} testID="incident-body-fluid-options">
            {([
              ['blood', 'incident.bodyFluid.blood'],
              ['potentially_infectious_body_fluid', 'incident.bodyFluid.potentiallyInfectious'],
              ['unknown', 'incident.bodyFluid.unknown'],
            ] as const).map(([value, labelKey]) => (
              <AesOptionCard
                key={value}
                title={t(labelKey, locale)}
                selected={fields.bodyFluidCategory === value}
                onPress={() => updateField('bodyFluidCategory', value)}
                testID={`incident-body-fluid-${value}`}
              />
            ))}
          </View>
        </AesFormControl>
        <AesFormControl label={t('incident.pepNote', locale)} optional testID="incident-pep-note-control">
          <AppTextInput
            value={fields.pepNote}
            onChangeText={value => updateField('pepNote', value)}
            placeholder={t('incident.pepNotePlaceholder', locale)}
            multiline
            maxLength={1000}
            accessibilityLabel={t('incident.pepNote', locale)}
            onFocus={handleCircumstancesFocus}
            onBlur={handleCircumstancesBlur}
            testID="incident-pep-note-input"
          />
        </AesFormControl>

        {saving ? (
          <AppText
            accessibilityRole="alert"
            style={{ color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }}
          >
            {t('incident.saving', locale)}
          </AppText>
        ) : null}
        {saved ? (
          <AppText
            accessibilityRole="alert"
            style={{ color: palette.accentGreen, textAlign: getLayoutTextAlign(direction), writingDirection: direction }}
          >
            {t('incident.draftSaved', locale)}
          </AppText>
        ) : null}
        {saveError ? (
          <View
            style={[
              styles.notice,
              {
                backgroundColor: palette.banners.error.bg,
                borderColor: palette.banners.error.border,
                gap: 6,
              },
            ]}
            testID="incident-save-error-banner"
          >
            <AppText
              accessibilityRole="alert"
              style={{ color: palette.banners.error.text, textAlign: getLayoutTextAlign(direction), writingDirection: direction }}
            >
              {t('incident.saveError', locale)}
            </AppText>
            <AppText
              style={[
                styles.body,
                {
                  color: palette.banners.error.text,
                  textAlign: getLayoutTextAlign(direction),
                  writingDirection: direction,
                },
              ]}
              testID="incident-save-error-detail"
            >
              {saveFailureKind === 'record'
                ? t('incident.recordErrorDetail', locale)
                : t('incident.draftFlushFailed', locale)}
            </AppText>
          </View>
        ) : null}
        <View style={styles.actions} testID="incident-actions">
          <AesButton
            title={t('incident.save', locale)}
            variant="green"
            loading={submitting}
            disabled={!draftReady}
            onPress={() => { void saveIncident(); }}
            testID="incident-save-button"
            accessibilityLabel={t('incident.save', locale)}
          />
          <AesButton
            title={t('incident.care', locale)}
            variant="outline"
            disabled={!draftReady}
            onPress={() => { void navigateToCare(); }}
            testID="incident-care-button"
            accessibilityLabel={t('incident.care', locale)}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, gap: 16, paddingBottom: CONTENT_BOTTOM_PADDING },
  centered: { justifyContent: 'center', alignItems: 'center', padding: 24 },
  title: { fontSize: 24, lineHeight: 32, fontWeight: '700' },
  body: { fontSize: 14, lineHeight: 21 },
  notice: { borderWidth: 1, borderRadius: 12, padding: 14 },
  options: { flexDirection: 'column', alignItems: 'stretch', gap: 8 },
  actions: { flexDirection: 'column', alignItems: 'stretch', gap: 10 },
});

export default NurseIncidentCaptureScreen;
