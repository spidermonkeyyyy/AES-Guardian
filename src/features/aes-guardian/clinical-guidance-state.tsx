import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../components/AppText';
import { parseIsoDate } from '../../components/saved/dateOnly';
import { getDatabase } from '../../core';
import { logSanadDiagnostic } from '../../core/diagnostics';
import { CLINICAL_PROTOCOL_CONFIG } from './config/clinicalProtocolConfig';
import { getLayoutTextAlign, t, useLayoutDirection, useLocale } from '../../localization';
import { useAesThemePalette } from '../../theme/useAesThemePalette';

export type ClinicalGuidanceState = 'approved' | 'awaiting_approval' | 'unavailable';

type ProtocolConfiguration = Pick<
  typeof CLINICAL_PROTOCOL_CONFIG,
  | 'validationStatus'
  | 'activeProtocolVersion'
  | 'activeProtocolReviewerName'
  | 'activeProtocolReviewerRole'
  | 'activeProtocolApprovalDate'
>;

interface StartupProtocolVerification {
  active: boolean;
  protocolVersion: string | null;
}

function hasValue(value: string | null): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function resolveClinicalGuidanceState(
  config: ProtocolConfiguration,
  verification: StartupProtocolVerification | null | undefined,
): ClinicalGuidanceState {
  if (!verification) return 'unavailable';

  const hasConfiguredApproval = [
    config.activeProtocolVersion,
    config.activeProtocolReviewerName,
    config.activeProtocolReviewerRole,
    config.activeProtocolApprovalDate,
  ].some(hasValue);

  if (
    config.validationStatus === 'pending_physician_approval' &&
    !hasConfiguredApproval &&
    !verification.active &&
    verification.protocolVersion === null
  ) {
    return 'awaiting_approval';
  }

  const version = config.activeProtocolVersion;
  const approvalDate = config.activeProtocolApprovalDate;
  if (
    (config.validationStatus !== 'approved' && config.validationStatus !== 'published') ||
    !hasValue(version) ||
    /pending/i.test(version) ||
    !hasValue(config.activeProtocolReviewerName) ||
    !hasValue(config.activeProtocolReviewerRole) ||
    !hasValue(approvalDate) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(approvalDate) ||
    !parseIsoDate(approvalDate) ||
    !verification.active ||
    verification.protocolVersion !== version
  ) {
    return 'unavailable';
  }

  return 'approved';
}

export function useVerifiedClinicalGuidance(): {
  state: ClinicalGuidanceState;
  protocolVersion: string | null;
} {
  const [guidance, setGuidance] = useState<{
    state: ClinicalGuidanceState;
    protocolVersion: string | null;
  }>({ state: 'unavailable', protocolVersion: null });

  useEffect(() => {
    try {
      const state = resolveClinicalGuidanceState(
        CLINICAL_PROTOCOL_CONFIG,
        getDatabase().getStartupProtocolVerification(),
      );
      setGuidance({
        state,
        protocolVersion: state === 'approved'
          ? CLINICAL_PROTOCOL_CONFIG.activeProtocolVersion
          : null,
      });
    } catch {
      logSanadDiagnostic({
        category: 'clinical_protocol',
        code: 'CLINICAL_PROTOCOL_UNAVAILABLE',
        detail: 'Approval verification unavailable',
        retryable: true,
      });
      setGuidance({ state: 'unavailable', protocolVersion: null });
    }
  }, []);

  return guidance;
}

const STATE_TRANSLATION_KEYS = {
  approved: 'care.guidance.approved',
  awaiting_approval: 'care.guidance.awaitingApproval',
  unavailable: 'care.guidance.unavailable',
} as const;

interface ClinicalGuidanceNoticeProps {
  state: ClinicalGuidanceState;
  testID?: string;
}

export const ClinicalGuidanceNotice: React.FC<ClinicalGuidanceNoticeProps> = ({
  state,
  testID = 'clinical-guidance-state',
}) => {
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();

  return (
    <View
      accessibilityRole="alert"
      style={[
        styles.notice,
        { backgroundColor: palette.banners.info.bg, borderColor: palette.banners.info.border },
      ]}
      testID={testID}
    >
      <AppText
        style={[
          styles.text,
          {
            color: palette.banners.info.text,
            textAlign: getLayoutTextAlign(direction),
            writingDirection: direction,
          },
        ]}
      >
        {t(STATE_TRANSLATION_KEYS[state], locale)}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  notice: { borderWidth: 1, borderRadius: 10, padding: 14 },
  text: { fontSize: 14, lineHeight: 21 },
});
