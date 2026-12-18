export const CLINICAL_PROTOCOL_CONFIG = {
  validationStatus: 'pending_physician_approval' as
    'draft' | 'pending_physician_approval' | 'approved' | 'published',
  activeProtocolVersion: null as string | null,
  activeProtocolReviewerName: null as string | null,
  activeProtocolReviewerRole: null as string | null,
  activeProtocolApprovalDate: null as string | null,
  validationReference: 'PV-5 / Audit Section 12',
  antiseptic: {
    instruction: 'physician_approved_antiseptic',
    durationLabel: 'pending_institutional_protocol_validation',
  },
  timer: {
    durationSeconds: 300,
    validationStatus: 'pending_physician_approval',
    attribution: 'pending_institutional_protocol_validation',
  },
  followUp: {
    validationStatus: 'pending_physician_approval',
    validationReference: 'PV-7 / Audit Sections 8-9',
    upcomingSoonWindowDays: 7,
    intervals: {
      J0: { offsetDays: 0, conditional: false },
      J15: { offsetDays: 15, conditional: true },
      M1_5: { offsetDays: 45, conditional: false },
      M3: { offsetDays: 90, conditional: false },
    },
  },
  anatomicalLocations: [
    'hand',
    'finger',
    'eye',
    'mucous_membrane',
    'other',
    'unknown',
  ],
  devicesOrMechanisms: [
    'hollow_bore_needle',
    'suture_needle',
    'scalpel',
    'other_sharp',
    'splash',
    'unknown',
  ],
  nursingActivities: [
    'patient_care',
    'specimen_handling',
    'device_disposal',
    'cleaning',
    'other',
    'unknown',
  ],
  sourceContextStatuses: [
    'not_recorded',
    'unknown',
    'context_only',
  ],
} as const;

export type AnatomicalLocation = (typeof CLINICAL_PROTOCOL_CONFIG.anatomicalLocations)[number];
export type DeviceOrMechanism = (typeof CLINICAL_PROTOCOL_CONFIG.devicesOrMechanisms)[number];
export type NursingActivity = (typeof CLINICAL_PROTOCOL_CONFIG.nursingActivities)[number];
export type SourceContextStatus = (typeof CLINICAL_PROTOCOL_CONFIG.sourceContextStatuses)[number];

export const NURSE_EXPOSURE_TYPES = [
  'percutaneous_exposure',
  'mucocutaneous_exposure',
  'other',
] as const;

export type NurseExposureType = (typeof NURSE_EXPOSURE_TYPES)[number];
