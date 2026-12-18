import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Alert,
  AppState,
  FlatList,
  ScrollView,
  StyleSheet,
  View,
  type ListRenderItem,
} from 'react-native';
import { useIsFocused, useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../../../components/AppText';
import { SanadPressable } from '../../../components/SanadPressable';
import { AnimatedAppIcon } from '../../../components/AnimatedAppIcon';
import { CircleProgress } from '../../../components/saved/CircleProgress';
import { AppIcon, type AppIconName } from '../../../components/AppIcon';
import {
  canAccessClinicianCare,
  canAccessNurseWorkspace,
  getDatabase,
  useDemoRoleStore,
  type NurseIncident,
  type NurseCarePlanProjection,
  type NurseFirstAidStepRecord,
  type ClinicianCarePlanProjection,
} from '../../../core';
import { CLINICAL_PROTOCOL_CONFIG } from '../config/clinicalProtocolConfig';
import {
  getLayoutRowDirection,
  getLayoutTextAlign,
  t,
  type TranslationKey,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type { RootStackParamList } from '../../../navigation/routes';
import type { AesGuardianTabParamList } from '../../../navigation/AesGuardianTabNavigator';
import { exportNurseIncidentPdf, shareSanadPdf } from '../incident-summary-pdf';
import { openIncidentCapture } from '../../../navigation/openIncidentCapture';
import { formatLocalIsoDate, formatIsoDateForLocale } from '../../../components/saved/dateOnly';
import {
  getClinicianDashboardCounts,
  getClinicianDashboardPlans,
} from '../clinician-dashboard';
import { CareFollowUpSummary, CarePlanTimeline } from '../components/CarePlanFollowUp';
import { formatIncidentPrecisionDate, formatIncidentPrecisionTime } from '../incident-precision-format';
import { AesScreenHeader } from '../components/AesScreenHeader';
import {
  ClinicalGuidanceNotice,
  useVerifiedClinicalGuidance,
} from '../clinical-guidance-state';

type TabNavigation = BottomTabNavigationProp<AesGuardianTabParamList>;
type RootNavigation = NativeStackNavigationProp<RootStackParamList>;
type NurseIncidentDetailRoute = RouteProp<RootStackParamList, 'nurseIncidentDetail'>;

interface ActionCardProps {
  icon: AppIconName;
  title: string;
  description: string;
  onPress: () => void;
  testID: string;
  disabled?: boolean;
  busy?: boolean;
}

function ActionCard({ icon, title, description, onPress, testID, disabled = false, busy = false }: ActionCardProps) {
  const direction = useLayoutDirection();
  const textAlign = getLayoutTextAlign(direction);
  const palette = useAesThemePalette();
  const isDisabled = disabled || busy;
  return (
    <SanadPressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description}`}
      accessibilityState={{ disabled: isDisabled, busy }}
      onPress={onPress}
      disabled={isDisabled}
      disabledOpacity={0.6}
      pressedOpacity={0.86}
      rippleTone="surface"
      clipRipple
      style={[
        styles.actionCard,
        {
          backgroundColor: palette.surface,
          borderColor: palette.borderSubdued,
          flexDirection: getLayoutRowDirection(direction),
        },
      ]}
      testID={testID}
    >
      <AppIcon name={icon} size={22} color={palette.accentGreen} />
      <View style={styles.actionCopy}>
        <AppText style={[styles.actionTitle, { color: palette.textPrimary, textAlign, writingDirection: direction }]}>
          {title}
        </AppText>
        <AppText style={[styles.actionDescription, { color: palette.textSecondary, textAlign, writingDirection: direction }]}>
          {description}
        </AppText>
      </View>
      <AppIcon name="forward-chevron" size={18} color={palette.textSecondary} decorative />
    </SanadPressable>
  );
}

export const NurseHomeScreen: React.FC = () => {
  const tabNavigation = useNavigation<TabNavigation>();
  const rootNavigation = tabNavigation.getParent<RootNavigation>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.screen, { backgroundColor: palette.canvas }]} testID="nurse-home-screen">
      <ScrollView contentContainerStyle={styles.content}>
        <AppText style={[styles.pageTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
          {t('nurse.home.title', locale)}
        </AppText>
        <AppText style={[styles.pageSubtitle, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
          {t('nurse.home.subtitle', locale)}
        </AppText>
        <SanadPressable
          accessibilityRole="button"
          accessibilityLabel={t('nurse.home.urgentTitle', locale)}
          accessibilityHint={t('nurse.home.urgentDescription', locale)}
          onPress={() => rootNavigation?.navigate('urgentFirstAid')}
          pressedOpacity={0.82}
          rippleTone="inverse"
          clipRipple
          style={[styles.urgentCard, { backgroundColor: palette.primaryAction, flexDirection: getLayoutRowDirection(direction) }]}
          testID="nurse-home-urgent-cta"
        >
          <AppIcon name="alert-triangle" size={28} color={palette.textInverse} decorative />
          <View style={styles.urgentCopy}>
            <AppText style={[styles.urgentTitle, { color: palette.textInverse, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
              {t('nurse.home.urgentTitle', locale)}
            </AppText>
            <AppText style={[styles.urgentDescription, { color: palette.textInverse, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
              {t('nurse.home.urgentDescription', locale)}
            </AppText>
          </View>
          <AppIcon name="forward-chevron" size={22} color={palette.textInverse} decorative />
        </SanadPressable>

        <View style={[styles.homeShortcutRow, { flexDirection: getLayoutRowDirection(direction) }]}>
          <SanadPressable
            accessibilityRole="button"
            accessibilityLabel={`${t('nurse.home.newReport', locale)}. ${t('nurse.home.newReportDescription', locale)}`}
            accessibilityHint={t('nurse.home.newReportDescription', locale)}
            onPress={() => {
              if (canAccessNurseWorkspace(useDemoRoleStore.getState().activeContext)) {
                rootNavigation?.navigate('newDeclaration');
              }
            }}
            pressedOpacity={0.82}
            rippleTone="surface"
            clipRipple
            style={[
              styles.homeShortcut,
              { backgroundColor: palette.surface, borderColor: palette.accentGreen },
            ]}
            testID="nurse-home-new-report"
          >
            <View style={[styles.homeShortcutHeader, { flexDirection: getLayoutRowDirection(direction) }]}>
              <AppIcon name="document-add" size={24} color={palette.accentGreen} decorative />
            </View>
            <AppText style={[styles.homeShortcutTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
              {t('nurse.home.newReport', locale)}
            </AppText>
            <AppText style={[styles.homeShortcutDescription, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
              {t('nurse.home.newReportDescription', locale)}
            </AppText>
          </SanadPressable>
          <SanadPressable
            accessibilityRole="button"
            accessibilityLabel={`${t('nurse.home.myIncidents', locale)}. ${t('nurse.home.myIncidentsDescription', locale)}`}
            accessibilityHint={t('nurse.home.myIncidentsDescription', locale)}
            onPress={() => {
              if (canAccessNurseWorkspace(useDemoRoleStore.getState().activeContext)) {
                rootNavigation?.navigate('nurseIncidentList');
              }
            }}
            pressedOpacity={0.82}
            rippleTone="surface"
            clipRipple
            style={[
              styles.homeShortcut,
              { backgroundColor: palette.surface, borderColor: palette.borderSubdued },
            ]}
            testID="nurse-home-my-incidents"
          >
            <View style={[styles.homeShortcutHeader, { flexDirection: getLayoutRowDirection(direction) }]}>
              <AppIcon name="clipboard-list" size={24} color={palette.accentGreen} decorative />
            </View>
            <AppText style={[styles.homeShortcutTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
              {t('nurse.home.myIncidents', locale)}
            </AppText>
            <AppText style={[styles.homeShortcutDescription, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
              {t('nurse.home.myIncidentsDescription', locale)}
            </AppText>
          </SanadPressable>
        </View>

        <AppText style={[styles.sectionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
          {t('nurse.home.academySection', locale)}
        </AppText>
        <ActionCard
          icon="book-open"
          title={t('nurse.education.academyTitle', locale)}
          description={t('nurse.education.academyDescription', locale)}
          onPress={() => rootNavigation?.navigate('academy')}
          testID="nurse-home-academy"
        />
        <AppText
          style={[styles.disclaimer, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}
          testID="nurse-home-prototype-disclaimer"
        >
          {t('nurse.home.disclaimer', locale)}
        </AppText>
      </ScrollView>
    </SafeAreaView>
  );
};

export const NurseReportScreen: React.FC = () => {
  const navigation = useNavigation<TabNavigation>();
  const rootNavigation = navigation.getParent<RootNavigation>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.screen, { backgroundColor: palette.canvas }]} testID="nurse-report-screen">
      <ScrollView contentContainerStyle={styles.content}>
        <AppText style={[styles.pageTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('nurse.report.title', locale)}
        </AppText>
        <AppText style={[styles.pageSubtitle, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('nurse.report.description', locale)}
        </AppText>
        <ActionCard
          icon="alert-triangle"
          title={t('nurse.home.urgentTitle', locale)}
          description={t('nurse.home.urgentDescription', locale)}
          onPress={() => rootNavigation?.navigate('urgentFirstAid')}
          testID="nurse-report-urgent-entry"
        />
        <ActionCard
          icon="document-add"
          title={t('nurse.report.captureTitle', locale)}
          description={t('nurse.report.captureDescription', locale)}
          onPress={() => rootNavigation && openIncidentCapture(rootNavigation)}
          testID="nurse-report-capture-entry"
        />
        <AppText style={[styles.disclaimer, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('nurse.home.disclaimer', locale)}
        </AppText>
      </ScrollView>
    </SafeAreaView>
  );
};

export const NurseEducationHomeScreen: React.FC = () => {
  const navigation = useNavigation<TabNavigation>();
  const rootNavigation = navigation.getParent<RootNavigation>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.screen, { backgroundColor: palette.canvas }]} testID="nurse-education-screen">
      <ScrollView contentContainerStyle={styles.content}>
        <AppText
          style={[
            styles.pageTitle,
            {
              color: palette.textPrimary,
              textAlign: getLayoutTextAlign(direction),
              writingDirection: direction,
            },
            direction === 'rtl' ? { lineHeight: 42, paddingTop: 4, letterSpacing: 0, textTransform: 'none' } : undefined,
          ]}
        >
          {t('nurse.education.title', locale)}
        </AppText>
        <AppText style={[styles.pageSubtitle, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
          {t('nurse.education.description', locale)}
        </AppText>
        <View style={[styles.notice, { backgroundColor: palette.banners.info.bg, borderColor: palette.banners.info.border }]}>
          <AppText style={[styles.noticeText, { color: palette.banners.info.text, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
            {t('nurse.education.reviewNotice', locale)}
          </AppText>
        </View>
        <ActionCard
          icon="book-open"
          title={t('nurse.education.academyTitle', locale)}
          description={t('nurse.education.academyDescription', locale)}
          onPress={() => rootNavigation?.navigate('academy')}
          testID="nurse-education-academy"
        />
        <ActionCard
          icon="help-circle"
          title={t('nurse.education.glossaryTitle', locale)}
          description={t('nurse.education.glossaryDescription', locale)}
          onPress={() => rootNavigation?.navigate('academyGlossary')}
          testID="nurse-education-glossary"
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export const NurseCareHubScreen: React.FC = () => {
  const navigation = useNavigation<TabNavigation | RootNavigation>();
  const rootNavigation = navigation.getParent<RootNavigation>() ?? (navigation as RootNavigation);
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const focused = useIsFocused();
  const { activeContext } = useDemoRoleStore();
  const [records, setRecords] = useState<NurseIncident[]>([]);
  const [loadError, setLoadError] = useState(false);
  const [loading, setLoading] = useState(false);
  const requestId = useRef(0);
  const allowed = canAccessNurseWorkspace(activeContext) && typeof activeContext.userId === 'number';

  const loadRecords = useCallback(async () => {
    const request = ++requestId.current;
    if (!allowed || activeContext.userId == null) {
      setRecords([]);
      setLoadError(false);
      setLoading(false);
      return;
    }
    setLoading(true);
    setLoadError(false);
    try {
      const result = await getDatabase().listNurseIncidents(activeContext.userId);
      if (request === requestId.current && canAccessNurseWorkspace(useDemoRoleStore.getState().activeContext)) {
        setRecords(result);
      }
    } catch {
      if (request === requestId.current) setLoadError(true);
    } finally {
      if (request === requestId.current) setLoading(false);
    }
  }, [activeContext.role, activeContext.userId, allowed]);

  useEffect(() => {
    if (focused) void loadRecords();
    return () => {
      requestId.current += 1;
    };
  }, [focused, loadRecords]);

  const keyExtractor = useCallback((record: NurseIncident) => String(record.id), []);

  const renderRecord = useCallback<ListRenderItem<NurseIncident>>(({ item: record }) => {
    const row = (
      <>
        <View style={styles.actionCopy}>
          <AppText style={[styles.actionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
            {record.status === 'recorded'
              ? t('nurse.care.recorded', locale)
              : t('incident.draft', locale)}
          </AppText>
          <AppText style={[styles.actionDescription, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
            {record.incident_date_precision
              ? formatIncidentPrecisionDate(record, locale)
              : (record.incident_date ?? t('details.notSet', locale))}
            {record.incident_time_precision && record.incident_time_precision !== 'legacy'
              ? ` · ${formatIncidentPrecisionTime(record, locale)}`
              : (record.incident_time ? ` · ${record.incident_time}` : '')}
          </AppText>
        </View>
        <AppText style={[
          styles.recordStatus,
          {
            color: record.status === 'recorded' ? palette.accentGreen : palette.textSecondary,
            textAlign: direction === 'rtl' ? 'left' : 'right',
            writingDirection: direction,
          },
        ]}>
          {record.status === 'recorded'
            ? t('nurse.care.savedLocally', locale)
            : t('nurse.care.draftAction', locale)}
        </AppText>
      </>
    );

    return record.status === 'recorded' ? (
      <SanadPressable
        accessibilityRole="button"
        accessibilityLabel={`${t('nurse.care.recorded', locale)} #${record.id}`}
        onPress={() => rootNavigation?.navigate('nurseIncidentDetail', { incidentId: record.id })}
        pressedOpacity={0.86}
        rippleTone="surface"
        clipRipple
        style={[styles.recordRow, { backgroundColor: palette.surface, borderColor: palette.borderSubdued, flexDirection: getLayoutRowDirection(direction) }]}
        testID={`nurse-incident-record-${record.id}`}
      >
        {row}
      </SanadPressable>
    ) : (
      <View
        style={[styles.recordRow, { backgroundColor: palette.surface, borderColor: palette.borderSubdued, flexDirection: getLayoutRowDirection(direction) }]}
        testID={`nurse-incident-draft-${record.id}`}
      >
        {row}
      </View>
    );
  }, [direction, locale, palette.accentGreen, palette.borderSubdued, palette.surface, palette.textPrimary, palette.textSecondary, rootNavigation]);

  const headerComponent = (
    <View style={styles.listHeader}>
      <AppText style={[styles.pageTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
        {t('nurse.care.title', locale)}
      </AppText>
      <AppText style={[styles.pageSubtitle, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
        {t('nurse.care.description', locale)}
      </AppText>
      <View style={[styles.notice, { backgroundColor: palette.banners.info.bg, borderColor: palette.banners.info.border }]}>
        <AppText style={[styles.noticeText, { color: palette.banners.info.text, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
          {t('nurse.care.orientation', locale)}
        </AppText>
      </View>
      <AppText style={[styles.sectionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
        {t('nurse.care.recordsTitle', locale)}
      </AppText>
    </View>
  );

  const emptyComponent = loading ? (
    <AppText style={[styles.stateText, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]} accessibilityRole="alert">
      {t('app.loading', locale)}
    </AppText>
  ) : loadError ? (
    <View style={styles.listEmptyError}>
      <AppText style={[styles.stateText, { color: palette.banners.error.text, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]} accessibilityRole="alert">
        {t('nurse.care.loadError', locale)}
      </AppText>
      <SanadPressable
        accessibilityRole="button"
        accessibilityLabel={t('app.retry', locale)}
        onPress={() => void loadRecords()}
        pressedOpacity={0.86}
        rippleTone="surface"
        clipRipple
        style={[styles.secondaryButton, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
        testID="nurse-care-retry"
      >
        <AppText style={[styles.actionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
          {t('app.retry', locale)}
        </AppText>
      </SanadPressable>
    </View>
  ) : (
    <AppText style={[styles.stateText, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
      {t('nurse.care.empty', locale)}
    </AppText>
  );

  const footerComponent = allowed ? (
    <View style={styles.listFooter}>
      <ActionCard
        icon="document-add"
        title={t('nurse.report.captureTitle', locale)}
        description={t('nurse.report.captureDescription', locale)}
        onPress={() => rootNavigation && openIncidentCapture(rootNavigation)}
        testID="nurse-care-new-record"
      />
    </View>
  ) : null;

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.screen, { backgroundColor: palette.canvas }]} testID="nurse-care-screen">
      <FlatList
        data={loading || loadError ? [] : records}
        keyExtractor={keyExtractor}
        renderItem={renderRecord}
        ListHeaderComponent={headerComponent}
        ListEmptyComponent={emptyComponent}
        ListFooterComponent={footerComponent}
        contentContainerStyle={styles.content}
        initialNumToRender={12}
        maxToRenderPerBatch={10}
        windowSize={7}
        testID="nurse-care-records-list"
      />
    </SafeAreaView>
  );
};

export const NurseIncidentDetailScreen: React.FC = () => {
  const route = useRoute<NurseIncidentDetailRoute>();
  const navigation = useNavigation<RootNavigation>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { activeContext } = useDemoRoleStore();
  const guidance = useVerifiedClinicalGuidance();
  const [incident, setIncident] = useState<NurseIncident | null>(null);
  const [plan, setPlan] = useState<NurseCarePlanProjection | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [exportFeedback, setExportFeedback] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const mountedRef = useRef(true);
  const requestIdRef = useRef(0);
  const exportingRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const loadDetail = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    const incidentId = route.params.incidentId;
    const userId = activeContext.userId;
    if (!canAccessNurseWorkspace(activeContext) || userId == null) {
      if (mountedRef.current && requestId === requestIdRef.current) {
        setLoading(false);
        setLoadError(true);
      }
      return;
    }
    setLoading(true);
    setLoadError(false);
    try {
      const db = getDatabase();
      const [record, plans] = await Promise.all([
        db.getNurseIncidentById(incidentId, userId),
        db.listNurseCarePlans(userId),
      ]);
      if (!mountedRef.current || requestId !== requestIdRef.current) return;
      setIncident(record?.status === 'recorded' ? record : null);
      setPlan(plans.find(item => item.incident_id === incidentId) ?? null);
      setLoadError(record == null || record.status !== 'recorded');
    } catch {
      if (mountedRef.current && requestId === requestIdRef.current) setLoadError(true);
    } finally {
      if (mountedRef.current && requestId === requestIdRef.current) setLoading(false);
    }
  }, [activeContext, route.params.incidentId]);

  useEffect(() => {
    void loadDetail();
  }, [loadDetail]);

  const handleBack = useCallback(() => {
    if (typeof navigation.canGoBack === 'function' && !navigation.canGoBack()) {
      navigation.navigate('nurseIncidentList');
      return;
    }
    navigation.goBack();
  }, [navigation]);

  const exportIncidentSummary = async () => {
    if (exporting || exportingRef.current) return;
    const userId = activeContext.userId;
    if (!canAccessNurseWorkspace(activeContext) || userId == null) {
      setExportFeedback(t('pdf.export.unavailable', locale));
      return;
    }
    exportingRef.current = true;
    setExporting(true);
    setExportFeedback(t('pdf.export.generating', locale));
    try {
      const snapshot = await getDatabase().getNurseIncidentExportSnapshot(
        route.params.incidentId,
        userId,
      );
      if (!snapshot) {
        setExportFeedback(t('nurse.care.loadError', locale));
        return;
      }
      const result = await exportNurseIncidentPdf(snapshot, locale);
      await shareSanadPdf(result.filePath);
      setExportFeedback(t('pdf.export.openingShare', locale));
    } catch {
      setExportFeedback(t('pdf.export.error', locale));
    } finally {
      exportingRef.current = false;
      if (mountedRef.current) {
        setExporting(false);
      }
    }
  };

  const confirmHandoff = useCallback(() => {
    const userId = activeContext.userId;
    if (!canAccessNurseWorkspace(activeContext) || userId == null) return;
    navigation.navigate('consultationPreparation', { incidentId: route.params.incidentId });
  }, [activeContext, navigation, route.params.incidentId]);

  const confirmDelete = useCallback(() => {
    const userId = activeContext.userId;
    if (!canAccessNurseWorkspace(activeContext) || userId == null || deleting) return;
    Alert.alert(
      t('incident.delete.confirmTitle', locale),
      t('incident.delete.confirmMessage', locale),
      [
        { text: t('review.cancelButton', locale), style: 'cancel' },
        {
          text: t('incident.delete.confirmButton', locale),
          style: 'destructive',
          onPress: () => {
            setDeleting(true);
            void getDatabase()
              .deletePersonalExposureRecord(route.params.incidentId, userId, true)
              .then(() => navigation.navigate('nurseIncidentList'))
              .catch(() => setExportFeedback(t('incident.delete.error', locale)))
              .finally(() => setDeleting(false));
          },
        },
      ],
    );
  }, [activeContext, deleting, locale, navigation, route.params.incidentId]);

  return (
    <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={[styles.screen, { backgroundColor: palette.canvas }]} testID="nurse-incident-detail">
      <AesScreenHeader
        title=""
        onBack={handleBack}
        testID="nurse-incident-detail-header"
      />
      <ScrollView contentContainerStyle={styles.content}>
        {loading ? (
          <AppText style={[styles.stateText, { color: palette.textSecondary }]}>{t('app.loading', locale)}</AppText>
        ) : loadError || !incident ? (
          <View style={styles.listEmptyError}>
            <AppText accessibilityRole="alert" style={[styles.stateText, { color: palette.banners.error.text, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
              {t('nurse.care.loadError', locale)}
            </AppText>
            <SanadPressable
              accessibilityRole="button"
              accessibilityLabel={t('app.retry', locale)}
              onPress={() => { void loadDetail(); }}
              pressedOpacity={0.86}
              rippleTone="surface"
              clipRipple
              style={[styles.secondaryButton, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
              testID="nurse-incident-detail-retry"
            >
              <AppText style={[styles.actionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
                {t('app.retry', locale)}
              </AppText>
            </SanadPressable>
          </View>
        ) : (
          <>
            <AppText style={[styles.pageTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
              {t('nurse.care.recorded', locale)} #{incident.id}
            </AppText>
            <ClinicalGuidanceNotice state={guidance.state} />
            <View style={[styles.recordRow, { backgroundColor: palette.surface, borderColor: palette.borderSubdued, flexDirection: 'column', alignItems: 'stretch' }]}>
              <AppText style={[styles.recordStatus, { color: palette.accentGreen, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
                {t('nurse.care.savedLocally', locale)}
              </AppText>
              <AppText style={[styles.actionDescription, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
                {t('incident.personalLifecycle', locale)}: {t(`incident.personalLifecycle.${incident.personal_lifecycle ?? 'recorded'}` as TranslationKey, locale)}
              </AppText>
              <AppText style={[styles.actionDescription, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
                {t('incident.dateLabel', locale)}: {formatIncidentPrecisionDate(incident, locale)}
              </AppText>
              <AppText style={[styles.actionDescription, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
                {t('incident.timeLabel', locale)}: {formatIncidentPrecisionTime(incident, locale)}
              </AppText>
              {incident.exposure_type ? (
                <AppText style={[styles.actionDescription, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
                  {t('incident.exposureType', locale)}: {t(`incident.exposure.${incident.exposure_type === 'mucocutaneous_exposure' ? 'mucocutaneous' : incident.exposure_type === 'percutaneous_exposure' ? 'percutaneous' : 'other'}` as TranslationKey, locale)}
                </AppText>
              ) : null}
              <AppText style={[styles.actionDescription, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
                {t('incident.bodyFluid', locale)}: {incident.body_fluid_category
                  ? t(`incident.bodyFluid.${incident.body_fluid_category === 'potentially_infectious_body_fluid' ? 'potentiallyInfectious' : incident.body_fluid_category}` as TranslationKey, locale)
                  : t('incident.bodyFluid.unknown', locale)}
              </AppText>
              <AppText style={[styles.actionDescription, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
                {t('incident.sourceContext', locale)}: {t(`incident.source.${incident.source_context_status === 'not_recorded' ? 'notRecorded' : incident.source_context_status === 'context_only' ? 'contextOnly' : 'unknown'}` as TranslationKey, locale)}
              </AppText>
              <AppText style={[styles.actionDescription, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
                {t('incident.activity', locale)}: {incident.nursing_activity
                  ? t(`incident.activity.${incident.nursing_activity === 'patient_care' ? 'patientCare' : incident.nursing_activity === 'specimen_handling' ? 'specimenHandling' : incident.nursing_activity === 'device_disposal' ? 'deviceDisposal' : 'cleaning'}` as TranslationKey, locale)
                  : t('incident.option.unknown', locale)}
              </AppText>
              {incident.user_pep_note?.trim() ? (
                <AppText style={[styles.actionDescription, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
                  {t('incident.pepNote', locale)}: {incident.user_pep_note}
                </AppText>
              ) : null}
            </View>
            <View style={[styles.notice, { backgroundColor: palette.banners.info.bg, borderColor: palette.banners.info.border }]}>
              <AppText style={[styles.noticeText, { color: palette.banners.info.text, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
                {plan
                  ? guidance.state === 'approved' && guidance.protocolVersion === plan.plan_version
                    ? t('care.followup.assigned', locale)
                    : t('care.guidance.noSchedule', locale)
                  : t('care.followup.noPlan', locale)}
              </AppText>
            </View>
            {plan && guidance.state === 'approved' && guidance.protocolVersion === plan.plan_version ? (
              <>
                <CareFollowUpSummary plan={plan} testID="nurse-incident-followup-summary" />
                <CarePlanTimeline plan={plan} testID="nurse-incident-care-timeline" />
              </>
            ) : null}
            {exportFeedback ? (
              <AppText accessibilityRole="alert" style={[styles.actionDescription, { color: palette.textSecondary }]}>
                {exportFeedback}
              </AppText>
            ) : null}
            {incident.personal_lifecycle !== 'closed' ? (
              <ActionCard
                icon="document-add"
                title={t('incident.edit.action', locale)}
                description={t('incident.edit.description', locale)}
                onPress={() => navigation.navigate('incidentCapture', { incidentId: incident.id })}
                testID="nurse-incident-edit"
              />
            ) : (
              <AppText style={[styles.actionDescription, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction), writingDirection: direction }]}>
                {t('incident.closedEditBlocked', locale)}
              </AppText>
            )}
            <ActionCard
              icon="download"
              title={t('pdf.export.action', locale)}
              description={exporting ? t('pdf.export.generating', locale) : t('nurse.care.description', locale)}
              onPress={() => { void exportIncidentSummary(); }}
              disabled={exporting}
              busy={exporting}
              testID="nurse-incident-export-pdf"
            />
            <ActionCard
              icon="activity"
              title={t('nurse.care.title', locale)}
              description={plan ? t('care.followup.assignedAction', locale) : t('care.followup.noPlanAction', locale)}
              onPress={() => navigation.navigate('personalCare')}
              testID="nurse-incident-detail-care"
            />
            <ActionCard
              icon="forward-chevron"
              title={t('incident.handoff.title', locale)}
              description={t('incident.handoff.description', locale)}
              onPress={confirmHandoff}
              testID="nurse-incident-handoff"
            />
            <ActionCard
              icon="delete"
              title={t('incident.delete.action', locale)}
              description={t('incident.delete.description', locale)}
              onPress={confirmDelete}
              disabled={deleting}
              busy={deleting}
              testID="nurse-incident-delete"
            />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export const UrgentFirstAidScreen: React.FC = () => {
  const navigation = useNavigation<RootNavigation>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const guidance = useVerifiedClinicalGuidance();
  const clinicalContentApproved = guidance.state === 'approved';
  const [steps, setSteps] = useState<NurseFirstAidStepRecord[]>([]);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(CLINICAL_PROTOCOL_CONFIG.timer.durationSeconds);
  const [running, setRunning] = useState(false);
  const [interrupted, setInterrupted] = useState(false);
  const timerEndAt = useRef<number | null>(null);

  useEffect(() => {
    setSteps(clinicalContentApproved
      ? (['wash', 'rinse', 'antiseptic'] as const).map(step => ({
        step,
        status: 'not_completed',
        recordedAt: new Date().toISOString(),
      }))
      : []);
  }, [clinicalContentApproved]);

  useEffect(() => {
    if (!running || timerEndAt.current == null) return undefined;
    const timer = setInterval(() => {
      const next = Math.max(0, Math.ceil((timerEndAt.current! - Date.now()) / 1000));
      setRemainingSeconds(next);
      if (next === 0) {
        timerEndAt.current = null;
        setRunning(false);
      }
    }, 250);
    return () => clearInterval(timer);
  }, [running]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', state => {
      if (state !== 'active' && timerEndAt.current != null) {
        setRemainingSeconds(Math.max(0, Math.ceil((timerEndAt.current - Date.now()) / 1000)));
        timerEndAt.current = null;
        setRunning(false);
        setInterrupted(true);
      }
    });
    return () => subscription.remove();
  }, []);

  const chooseStepState = (step: NurseFirstAidStepRecord['step'], status: NurseFirstAidStepRecord['status']) => {
    const timestamp = new Date().toISOString();
    setSteps(current => current.map(item => item.step === step
      ? { step, status, recordedAt: timestamp }
      : item));
  };
  const timerLabel = `${String(Math.floor(remainingSeconds / 60)).padStart(2, '0')}:${String(remainingSeconds % 60).padStart(2, '0')}`;
  const startTimer = () => {
    timerEndAt.current = Date.now() + remainingSeconds * 1000;
    setInterrupted(false);
    setRunning(true);
  };
  const pauseTimer = () => {
    if (timerEndAt.current != null) {
      setRemainingSeconds(Math.max(0, Math.ceil((timerEndAt.current - Date.now()) / 1000)));
    }
    timerEndAt.current = null;
    setRunning(false);
  };
  const resetTimer = () => {
    timerEndAt.current = null;
    setRunning(false);
    setInterrupted(false);
    setRemainingSeconds(CLINICAL_PROTOCOL_CONFIG.timer.durationSeconds);
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={[styles.screen, { backgroundColor: palette.canvas }]} testID="urgent-first-aid-screen">
      <AesScreenHeader
        title=""
        onBack={() => navigation.goBack()}
        testID="urgent-first-aid-header"
      />
      <ScrollView contentContainerStyle={styles.content}>
        <ClinicalGuidanceNotice state={guidance.state} />
        <AppText style={[styles.pageTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('nurse.urgent.title', locale)}
        </AppText>
        <View style={[styles.notice, { backgroundColor: palette.banners.warning.bg, borderColor: palette.banners.warning.border }]}>
          <AppText accessibilityRole="alert" style={[styles.urgentTitle, { color: palette.banners.warning.text, textAlign: getLayoutTextAlign(direction) }]} testID="urgent-first-aid-review-pending">
            {t('nurse.urgent.reviewPending', locale)}
          </AppText>
          <AppText style={[styles.noticeText, { color: palette.banners.warning.text, textAlign: getLayoutTextAlign(direction) }]}>
            {t('nurse.urgent.body', locale)}
          </AppText>
        </View>
        {clinicalContentApproved ? ([
          ['wash', 'nurse.urgent.wash'],
          ['rinse', 'nurse.urgent.rinse'],
          ['antiseptic', 'nurse.urgent.antiseptic'],
        ] as const).map(([step, labelKey]) => (
          <View key={step} style={[styles.checklistItem, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}>
            <AppText style={[styles.actionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
              {t(labelKey, locale)}
            </AppText>
            <View style={[styles.checklistActions, { flexDirection: getLayoutRowDirection(direction) }]}>
              {(['completed', 'not_completed'] as const).map(status => {
                const selected = steps.find(item => item.step === step)?.status === status;
                const statusLabel = t(
                  status === 'completed' ? 'nurse.urgent.completed' : 'nurse.urgent.notCompleted',
                  locale,
                );
                return (
                  <SanadPressable
                    key={status}
                    accessibilityRole="button"
                    accessibilityLabel={`${t(labelKey, locale)}: ${statusLabel}`}
                    accessibilityState={{ selected }}
                    onPress={() => chooseStepState(step, status)}
                    pressedOpacity={0.86}
                    rippleTone={selected ? 'inverse' : 'surface'}
                    clipRipple
                    style={[styles.checklistButton, {
                      backgroundColor: selected ? palette.primaryAction : palette.surface,
                      borderColor: palette.borderSubdued,
                    }]}
                    testID={`urgent-checklist-${step}-${status}`}
                  >
                    {selected ? <AnimatedAppIcon name="check" size={16} color={palette.textInverse} animationName="check-draw" active /> : null}
                    <AppText style={{ color: selected ? palette.textInverse : palette.textPrimary }}>
                      {t(status === 'completed' ? 'nurse.urgent.completed' : 'nurse.urgent.notCompleted', locale)}
                    </AppText>
                  </SanadPressable>
                );
              })}
            </View>
          </View>
        )) : null}
        {clinicalContentApproved ? (
          <View style={[styles.notice, { backgroundColor: palette.banners.info.bg, borderColor: palette.banners.info.border }]}>
            <AppText style={[styles.actionTitle, { color: palette.banners.info.text, textAlign: getLayoutTextAlign(direction) }]}>
              {t('nurse.urgent.timerTitle', locale)}
            </AppText>
            <AppText style={[styles.noticeText, { color: palette.banners.info.text, textAlign: getLayoutTextAlign(direction) }]}>
              {t('nurse.urgent.timerDisclaimer', locale)}
            </AppText>
            <View style={styles.timer}>
              <CircleProgress
                value={CLINICAL_PROTOCOL_CONFIG.timer.durationSeconds - remainingSeconds}
                maxValue={CLINICAL_PROTOCOL_CONFIG.timer.durationSeconds}
                size={76}
                strokeWidth={6}
                accessibilityLabel={t('nurse.urgent.timerTitle', locale)}
                accessibilityValueText={timerLabel}
                testID="urgent-first-aid-timer-progress"
              />
              <AppText
                accessibilityLabel={t('nurse.urgent.timerTitle', locale)}
                style={[styles.timerValue, { color: palette.textPrimary }]}
                testID="urgent-first-aid-timer-value"
              >
                {timerLabel}
              </AppText>
            </View>
            {interrupted ? (
              <AppText accessibilityRole="alert" style={[styles.noticeText, { color: palette.banners.warning.text }]}>
                {t('nurse.urgent.timerInterrupted', locale)}
              </AppText>
            ) : null}
            <View style={[styles.checklistActions, { flexDirection: getLayoutRowDirection(direction) }]}>
              <SanadPressable accessibilityRole="button" onPress={running ? pauseTimer : startTimer} pressedOpacity={0.86} rippleTone="inverse" clipRipple style={[styles.checklistButton, { backgroundColor: palette.primaryAction }]} testID="urgent-timer-toggle">
                <AppText style={{ color: palette.textInverse }}>{t(running ? 'nurse.urgent.pause' : 'nurse.urgent.start', locale)}</AppText>
              </SanadPressable>
              <SanadPressable accessibilityRole="button" onPress={resetTimer} pressedOpacity={0.86} rippleTone="surface" clipRipple style={[styles.checklistButton, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]} testID="urgent-timer-reset">
                <AppText style={{ color: palette.textPrimary }}>{t('nurse.urgent.reset', locale)}</AppText>
              </SanadPressable>
            </View>
          </View>
        ) : null}
        <AppText style={[styles.pageSubtitle, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('nurse.urgent.contact', locale)}
        </AppText>
        <SanadPressable
          accessibilityRole="button"
          accessibilityLabel={t('incident.save', locale)}
          onPress={() => navigation.navigate('incidentCapture', { firstAidSteps: steps })}
          pressedOpacity={0.86}
          rippleTone="inverse"
          clipRipple
          style={[styles.secondaryButton, { backgroundColor: palette.primaryAction, borderColor: palette.primaryAction }]}
          testID="urgent-first-aid-record"
        >
          <AppText style={[styles.actionTitle, { color: palette.textInverse }]}>{t('incident.save', locale)}</AppText>
        </SanadPressable>
        <SanadPressable
          accessibilityRole="button"
          accessibilityLabel={t('nurse.care.title', locale)}
          onPress={() => navigation.navigate('personalCare')}
          pressedOpacity={0.86}
          rippleTone="surface"
          clipRipple
          style={[styles.secondaryButton, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
          testID="urgent-first-aid-care"
        >
          <AppText style={[styles.actionTitle, { color: palette.textPrimary }]}>{t('nurse.care.title', locale)}</AppText>
        </SanadPressable>
      </ScrollView>
    </SafeAreaView>
  );
};

interface ClinicianDashboardCardsProps {
  plans: ClinicianCarePlanProjection[];
  locale: ReturnType<typeof useLocale>;
  direction?: 'ltr' | 'rtl';
  onOpenPlan: (planId: number) => void;
}

const ClinicianDashboardCards: React.FC<ClinicianDashboardCardsProps> = ({
  plans,
  locale,
  direction = 'ltr',
  onOpenPlan,
}) => {
  const palette = useAesThemePalette();
  const today = formatLocalIsoDate();
  const counts = getClinicianDashboardCounts(plans, today);
  const relevant = getClinicianDashboardPlans(plans, today);
  const metricItems = [
    { key: 'assigned', label: t('care.dashboard.assignedPlans', locale), value: counts.assignedPlans, tone: 'info' as const },
    { key: 'attention', label: t('care.dashboard.attentionPlans', locale), value: counts.attentionPlans, tone: 'warning' as const },
    { key: 'due', label: t('care.dashboard.dueMilestones', locale), value: counts.dueMilestones, tone: 'warning' as const },
    { key: 'upcoming', label: t('care.dashboard.upcomingMilestones', locale), value: counts.upcomingMilestones, tone: 'info' as const },
  ];

  return (
    <View testID="clinician-dashboard-cards">
      <View style={[styles.dashboardMetricGrid, { flexDirection: getLayoutRowDirection(direction) }]}>
        {metricItems.map(metric => (
          <View
            key={metric.key}
            style={[
              styles.dashboardMetric,
              {
                backgroundColor: metric.tone === 'warning'
                  ? palette.banners.warning.bg
                  : palette.banners.info.bg,
                borderColor: metric.tone === 'warning'
                  ? palette.banners.warning.border
                  : palette.banners.info.border,
              },
            ]}
            testID={`clinician-dashboard-${metric.key}`}
          >
            <AppText variant="display" style={{ color: palette.textPrimary, textAlign: 'center' }}>
              {metric.value}
            </AppText>
            <AppText variant="caption" tone="muted" style={{ textAlign: 'center' }}>
              {metric.label}
            </AppText>
          </View>
        ))}
      </View>
      <AppText style={[styles.sectionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
        {t('care.dashboard.relevantPlans', locale)}
      </AppText>
      {relevant.map(({ plan, nextMilestone, needsAttention }) => {
        const nextDate = nextMilestone?.target_date
          ? formatIsoDateForLocale(nextMilestone.target_date, locale) ?? nextMilestone.target_date
          : t('care.dashboard.noNextMilestone', locale);
        const nextLabel = nextMilestone
          ? `${t('care.dashboard.nextMilestone', locale)}: ${t(`care.milestone.${nextMilestone.milestone_code}`, locale)} · ${nextDate}`
          : t('care.dashboard.noNextMilestone', locale);
        return (
          <SanadPressable
            key={plan.id}
            accessibilityRole="button"
            accessibilityLabel={`${t('care.dashboard.openPlan', locale)} #${plan.incident_id}`}
            onPress={() => onOpenPlan(plan.id)}
            pressedOpacity={0.86}
            rippleTone="surface"
            clipRipple
            style={[
              styles.clinicianDashboardPlan,
              {
                backgroundColor: palette.surface,
                borderColor: needsAttention ? palette.banners.warning.border : palette.borderSubdued,
                flexDirection: getLayoutRowDirection(direction),
              },
            ]}
            testID={`clinician-dashboard-plan-${plan.id}`}
          >
            <View style={styles.dashboardPlanCopy}>
              <AppText variant="bodyEmphasis" style={{ color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }}>
                #{plan.incident_id} · {plan.plan_version}
              </AppText>
              <AppText variant="caption" tone="muted" style={{ textAlign: getLayoutTextAlign(direction) }}>
                {nextLabel}
              </AppText>
            </View>
            <AppText variant="label" style={{ color: palette.primaryAction }}>
              {t('care.dashboard.openPlan', locale)}
            </AppText>
          </SanadPressable>
        );
      })}
    </View>
  );
};

export const ClinicianModeHomeScreen: React.FC = () => {
  const navigation = useNavigation<RootNavigation>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { activeContext, setRole } = useDemoRoleStore();
  const guidance = useVerifiedClinicalGuidance();
  const allowed = canAccessClinicianCare(activeContext);
  const focused = useIsFocused();
  const [dashboardPlans, setDashboardPlans] = useState<ClinicianCarePlanProjection[]>([]);
  const [dashboardLoading, setDashboardLoading] = useState(false);
  const [dashboardError, setDashboardError] = useState(false);
  const dashboardRequest = useRef(0);

  useEffect(() => {
    const request = ++dashboardRequest.current;
    if (!focused || !allowed) {
      setDashboardPlans([]);
      setDashboardLoading(false);
      setDashboardError(false);
      return;
    }
    const userId = activeContext.userId;
    if (typeof userId !== 'number') {
      setDashboardPlans([]);
      setDashboardLoading(false);
      setDashboardError(true);
      return;
    }
    setDashboardLoading(true);
    setDashboardError(false);
    void (async () => {
      try {
        const db = getDatabase();
        const summaries = await db.listClinicianCarePlans(userId);
        const plans = (await Promise.all(
          summaries.map(summary => db.getClinicianCarePlan(summary.id, userId)),
        )).filter((plan): plan is ClinicianCarePlanProjection => plan !== null);
        if (
          request !== dashboardRequest.current ||
          useDemoRoleStore.getState().activeContext.userId !== userId ||
          !canAccessClinicianCare(useDemoRoleStore.getState().activeContext)
        ) return;
        setDashboardPlans(plans);
      } catch {
        if (request === dashboardRequest.current) {
          setDashboardPlans([]);
          setDashboardError(true);
        }
      } finally {
        if (request === dashboardRequest.current) setDashboardLoading(false);
      }
    })();
  }, [activeContext.role, activeContext.userId, allowed, focused]);

  if (!allowed) {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]} testID="clinician-mode-restricted">
        <AppText style={[styles.pageTitle, { color: palette.textPrimary }]}>{t('role.accessDenied', locale)}</AppText>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]} testID="clinician-mode-home">
      <ScrollView contentContainerStyle={styles.content} testID="clinician-dashboard-scroll">
        <AppText style={[styles.pageTitle, { color: palette.textPrimary }]}>{t('nurse.clinician.title', locale)}</AppText>
        <AppText style={[styles.pageSubtitle, { color: palette.textSecondary }]}>{t('nurse.clinician.description', locale)}</AppText>
        <ClinicalGuidanceNotice state={guidance.state} />
        <AppText style={[styles.sectionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('care.dashboard.title', locale)}
        </AppText>
        {guidance.state !== 'approved' ? null : dashboardLoading ? (
          <AppText style={[styles.stateText, { color: palette.textSecondary }]}>{t('app.loading', locale)}</AppText>
        ) : dashboardError ? (
          <AppText accessibilityRole="alert" style={[styles.stateText, { color: palette.banners.error.text }]}>
            {t('care.dashboard.unavailable', locale)}
          </AppText>
        ) : (
          <>
            {dashboardPlans.length === 0 ? (
              <AppText style={[styles.stateText, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
                {t('care.dashboard.empty', locale)}
              </AppText>
            ) : (
              <ClinicianDashboardCards
                plans={dashboardPlans}
                locale={locale}
                direction={direction}
                onOpenPlan={(planId) => navigation.navigate('clinicianCarePlanDetail', { carePlanId: planId })}
              />
            )}
          </>
        )}
        <ActionCard
          icon="activity"
          title={t('nurse.clinician.openQueue', locale)}
          description={t('nurse.clinician.queueDescription', locale)}
          onPress={() => {
            if (canAccessClinicianCare(useDemoRoleStore.getState().activeContext)) {
              navigation.navigate('clinicianCareQueue');
            }
          }}
          testID="clinician-mode-open-queue"
        />
        <ActionCard
          icon="book-open"
          title={t('nurse.education.academyTitle', locale)}
          description={t('nurse.education.academyDescription', locale)}
          onPress={() => navigation.navigate('academy')}
          testID="clinician-mode-academy"
        />
        <SanadPressable
          accessibilityRole="button"
          accessibilityLabel={t('nurse.clinician.exit', locale)}
          onPress={() => setRole('exposed_professional')}
          pressedOpacity={0.86}
          rippleTone="surface"
          clipRipple
          style={[styles.secondaryButton, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
          testID="clinician-mode-exit"
        >
          <AppText style={[styles.actionTitle, { color: palette.textPrimary }]}>{t('nurse.clinician.exit', locale)}</AppText>
        </SanadPressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export const AesGuardianWorkspaceScreen = NurseHomeScreen;

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, gap: 14, paddingBottom: 36 },
  pageTitle: { fontSize: 26, fontWeight: '700', lineHeight: 34 },
  pageSubtitle: { fontSize: 15, lineHeight: 22 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginTop: 10 },
  urgentCard: {
    minHeight: 116,
    borderRadius: 18,
    padding: 18,
    alignItems: 'center',
    gap: 14,
    marginVertical: 8,
  },
  urgentCopy: { flex: 1, gap: 6 },
  urgentTitle: { fontSize: 18, fontWeight: '700', lineHeight: 24 },
  urgentDescription: { fontSize: 14, lineHeight: 20 },
  homeShortcutRow: { width: '100%', alignItems: 'stretch', gap: 10, flexWrap: 'wrap' },
  homeShortcut: {
    flexBasis: '48%',
    flexGrow: 1,
    minWidth: 140,
    minHeight: 132,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    alignItems: 'stretch',
    justifyContent: 'space-between',
    gap: 8,
  },
  homeShortcutHeader: { width: '100%', alignItems: 'center' },
  homeShortcutTitle: { width: '100%', fontSize: 16, lineHeight: 22, fontWeight: '700' },
  homeShortcutDescription: { width: '100%', fontSize: 13, lineHeight: 19 },
  actionCard: {
    minHeight: 76,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
  },
  actionCopy: { flex: 1, gap: 3 },
  actionTitle: { fontSize: 15, fontWeight: '700', lineHeight: 21 },
  actionDescription: { fontSize: 13, lineHeight: 19 },
  disclaimer: { fontSize: 12, lineHeight: 18, marginTop: 8 },
  notice: { borderWidth: 1, borderRadius: 14, padding: 16, gap: 8, marginVertical: 6 },
  noticeText: { fontSize: 14, lineHeight: 21 },
  listHeader: { gap: 12 },
  listFooter: { marginTop: 4 },
  listEmptyError: { gap: 10 },
  stateText: { fontSize: 14, lineHeight: 21, paddingVertical: 10 },
  recordRow: { minHeight: 68, borderRadius: 12, borderWidth: StyleSheet.hairlineWidth, padding: 14, alignItems: 'center', gap: 10 },
  recordStatus: { fontSize: 12, fontWeight: '600' },
  checklistItem: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 12 },
  checklistActions: { alignItems: 'center', gap: 10, flexWrap: 'wrap' },
  checklistButton: { minHeight: 48, minWidth: 112, paddingHorizontal: 14, borderRadius: 10, borderWidth: 1, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 6 },
  timer: { alignSelf: 'center', alignItems: 'center', justifyContent: 'center', minHeight: 92 },
  timerValue: { fontSize: 25, fontVariant: ['tabular-nums'], fontWeight: '700', position: 'absolute' },
  secondaryButton: { minHeight: 52, borderRadius: 12, borderWidth: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 16 },
  dashboardMetricGrid: { flexWrap: 'wrap', gap: 10, marginTop: 4 },
  dashboardMetric: {
    flexBasis: '48%',
    flexGrow: 1,
    minHeight: 96,
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  clinicianDashboardPlan: {
    minHeight: 76,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  dashboardPlanCopy: { flex: 1, gap: 4 },
});
