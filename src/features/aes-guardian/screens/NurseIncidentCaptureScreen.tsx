import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppTextInput } from '../../../components/AppTextInput';
import { AesDatePicker, AesFormControl } from '../../../components';
import AppText from '../../../components/AppText';
import { AesOptionCard } from '../components/AesOptionCard';
import {
  canAccessNurseWorkspace,
  getDatabase,
  useDemoRoleStore,
  type NurseIncidentDraft,
} from '../../../core';
import { isValidIsoDate } from '../../../components/saved/dateOnly';
import {
  getLayoutRowDirection,
  getLayoutTextAlign,
  t,
  type TranslationKey,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { RootStackParamList } from '../../../navigation/routes';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import { CLINICAL_PROTOCOL_CONFIG, NURSE_EXPOSURE_TYPES } from '../config/clinicalProtocolConfig';

type CaptureNavigation = NativeStackNavigationProp<RootStackParamList>;
type CaptureRoute = RouteProp<RootStackParamList, 'incidentCapture'>;

const exposureOptions = {
  percutaneous_exposure: 'incident.exposure.percutaneous',
  mucocutaneous_exposure: 'incident.exposure.mucocutaneous',
  other: 'incident.exposure.other',
} as const satisfies Record<(typeof NURSE_EXPOSURE_TYPES)[number], TranslationKey>;

const locationOptions = {
  hand: 'incident.location.hand',
  finger: 'incident.location.finger',
  eye: 'incident.location.eye',
  mucous_membrane: 'incident.location.mucousMembrane',
  other: 'incident.option.other',
  unknown: 'incident.option.unknown',
} as const;

const mechanismOptions = {
  hollow_bore_needle: 'incident.mechanism.hollowNeedle',
  suture_needle: 'incident.mechanism.sutureNeedle',
  scalpel: 'incident.mechanism.scalpel',
  other_sharp: 'incident.mechanism.otherSharp',
  splash: 'incident.mechanism.splash',
  unknown: 'incident.option.unknown',
} as const;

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
  incidentTime: string;
  exposureType: (typeof NURSE_EXPOSURE_TYPES)[number] | null;
  anatomicalLocation: string | null;
  deviceOrMechanism: string | null;
  nursingActivity: string | null;
  circumstances: string;
  sourceContextStatus: string;
};

function getLocalTimeZone(): { id: string; offsetMinutes: number } {
  const id = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  return { id, offsetMinutes: -new Date().getTimezoneOffset() };
}

function initialFields(): FieldState {
  return {
    incidentDate: '',
    incidentTime: '',
    exposureType: null,
    anatomicalLocation: null,
    deviceOrMechanism: null,
    nursingActivity: null,
    circumstances: '',
    sourceContextStatus: 'not_recorded',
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
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [validationError, setValidationError] = useState(false);
  const [touched, setTouched] = useState(false);
  const requestUserId = activeContext.userId;
  const firstAidSteps = route.params?.firstAidSteps ?? [];
  const idempotencyKey = useRef(`nurse-incident-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  const incidentIdRef = useRef<number | null>(null);
  const previousUserId = useRef<number | null>(requestUserId ?? null);
  const saveInFlight = useRef(false);
  const saveQueue = useRef<Promise<number | null>>(Promise.resolve(null));

  const buildDraft = useCallback((value: FieldState): NurseIncidentDraft => {
    const timeZone = getLocalTimeZone();
    return {
      incident_date: value.incidentDate || null,
      incident_time: value.incidentTime || null,
      timezone_id: timeZone.id,
      timezone_offset_minutes: timeZone.offsetMinutes,
      exposure_type: value.exposureType,
      anatomical_location: value.anatomicalLocation,
      device_or_mechanism: value.deviceOrMechanism,
      nursing_activity: value.nursingActivity,
      circumstances: value.circumstances || null,
      source_context_status: value.sourceContextStatus,
      source_context_ref: null,
      first_aid_steps_json: JSON.stringify(firstAidSteps),
    };
  }, [firstAidSteps]);

  const persist = useCallback(async (value: FieldState, status: 'draft' | 'recorded') => {
    if (!allowed || requestUserId == null) return null;
    const operation = saveQueue.current.catch(() => null).then(async () => {
      setSaving(true);
      setSaveError(false);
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
        setSaved(true);
        return id;
      } catch {
        setSaveError(true);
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
      setSaved(false);
      setFields(initialFields());
      setTouched(false);
      return;
    }
    if (previousUserId.current !== requestUserId) {
      incidentIdRef.current = null;
      idempotencyKey.current = `nurse-incident-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      setSaved(false);
      setFields(initialFields());
      setTouched(false);
    }
    previousUserId.current = requestUserId;
    return undefined;
  }, [allowed, requestUserId]);

  useEffect(() => {
    if (!allowed || (!touched && !firstAidSteps.length)) return undefined;
    const timer = setTimeout(() => {
      void persist(fields, 'draft');
    }, 350);
    return () => clearTimeout(timer);
  }, [allowed, fields, firstAidSteps.length, persist, touched]);

  const updateField = <K extends keyof FieldState>(key: K, value: FieldState[K]) => {
    setFields(current => ({ ...current, [key]: value }));
    setTouched(true);
    setSaved(false);
    setValidationError(false);
  };

  const saveIncident = async () => {
    if (saveInFlight.current) return;
    if (!isValidIsoDate(fields.incidentDate) || !isValidTime(fields.incidentTime) ||
      !fields.exposureType || !fields.anatomicalLocation || !fields.deviceOrMechanism ||
      !fields.nursingActivity || !fields.circumstances.trim()) {
      setValidationError(true);
      return;
    }
    saveInFlight.current = true;
    try {
      const id = await persist(fields, 'recorded');
      if (id != null && useDemoRoleStore.getState().activeContext.userId === requestUserId) {
        navigation.navigate('submissionConfirmation', { incidentId: id });
      }
    } finally {
      saveInFlight.current = false;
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
      <View style={[styles.options, { flexDirection: getLayoutRowDirection(direction) }]}>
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
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        testID="nurse-incident-capture-screen"
        keyboardShouldPersistTaps="handled"
      >
        <AppText style={[styles.title, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('incident.title', locale)}
        </AppText>
        <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('incident.disclaimer', locale)}
        </AppText>
        <View style={[styles.notice, { backgroundColor: palette.banners.warning.bg, borderColor: palette.banners.warning.border }]}>
          <AppText accessibilityRole="alert" style={[styles.body, { color: palette.banners.warning.text, textAlign: getLayoutTextAlign(direction) }]}>
            {t('incident.privacyNotice', locale)}
          </AppText>
        </View>

        <AesFormControl label={t('incident.date', locale)} required error={validationError && !isValidIsoDate(fields.incidentDate) ? t('incident.invalidDate', locale) : undefined}>
          <AesDatePicker
            value={fields.incidentDate}
            onChange={value => updateField('incidentDate', value)}
            label={t('incident.date', locale)}
            placeholder={t('form.incidentDate.placeholder', locale)}
            testID="incident-date-picker"
          />
        </AesFormControl>
        <AesFormControl label={t('incident.time', locale)} required error={validationError && !isValidTime(fields.incidentTime) ? t('incident.invalidTime', locale) : undefined}>
          <AppTextInput
            value={fields.incidentTime}
            onChangeText={value => updateField('incidentTime', value)}
            placeholder="HH:MM"
            keyboardType="numbers-and-punctuation"
            maxLength={5}
            accessibilityLabel={t('incident.time', locale)}
            style={{ writingDirection: 'ltr', textAlign: 'left' }}
            testID="incident-time-input"
          />
        </AesFormControl>
        <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('incident.localTimePolicy', locale)}
        </AppText>

        {renderChoices('incident.exposureType', NURSE_EXPOSURE_TYPES, exposureOptions, fields.exposureType, value => {
          const selected = NURSE_EXPOSURE_TYPES.find(option => option === value);
          if (selected) updateField('exposureType', selected);
        }, 'incident-exposure')}
        {renderChoices('incident.location', CLINICAL_PROTOCOL_CONFIG.anatomicalLocations, locationOptions, fields.anatomicalLocation, value => updateField('anatomicalLocation', value), 'incident-location')}
        {renderChoices('incident.mechanism', CLINICAL_PROTOCOL_CONFIG.devicesOrMechanisms, mechanismOptions, fields.deviceOrMechanism, value => updateField('deviceOrMechanism', value), 'incident-mechanism')}
        {renderChoices('incident.activity', CLINICAL_PROTOCOL_CONFIG.nursingActivities, activityOptions, fields.nursingActivity, value => updateField('nursingActivity', value), 'incident-activity')}
        {renderChoices('incident.sourceContext', CLINICAL_PROTOCOL_CONFIG.sourceContextStatuses, sourceContextOptions, fields.sourceContextStatus, value => updateField('sourceContextStatus', value), 'incident-source-context')}

        <AesFormControl label={t('incident.circumstances', locale)} required error={validationError && !fields.circumstances.trim() ? t('form.required', locale) : undefined}>
          <AppTextInput
            value={fields.circumstances}
            onChangeText={value => updateField('circumstances', value)}
            placeholder={t('incident.circumstancesPlaceholder', locale)}
            multiline
            maxLength={500}
            accessibilityLabel={t('incident.circumstances', locale)}
            testID="incident-circumstances-input"
          />
        </AesFormControl>

        {saving ? <AppText accessibilityRole="alert" style={{ color: palette.textSecondary }}>{t('incident.saving', locale)}</AppText> : null}
        {saved ? <AppText accessibilityRole="alert" style={{ color: palette.accentGreen }}>{t('incident.draftSaved', locale)}</AppText> : null}
        {saveError ? <AppText accessibilityRole="alert" style={{ color: palette.banners.error.text }}>{t('incident.saveError', locale)}</AppText> : null}
        <View style={[styles.actions, { flexDirection: getLayoutRowDirection(direction) }]}>
          <AesOptionCard
            title={t('incident.save', locale)}
            selected={false}
            onPress={() => { void saveIncident(); }}
            testID="incident-save-button"
          />
          <AesOptionCard
            title={t('incident.care', locale)}
            selected={false}
            onPress={() => navigation.navigate('personalCare')}
            testID="incident-care-button"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, gap: 16, paddingBottom: 36 },
  centered: { justifyContent: 'center', alignItems: 'center', padding: 24 },
  title: { fontSize: 24, lineHeight: 32, fontWeight: '700' },
  body: { fontSize: 14, lineHeight: 21 },
  notice: { borderWidth: 1, borderRadius: 12, padding: 14 },
  options: { flexWrap: 'wrap', gap: 8 },
  actions: { gap: 10, flexWrap: 'wrap' },
});

export default NurseIncidentCaptureScreen;
