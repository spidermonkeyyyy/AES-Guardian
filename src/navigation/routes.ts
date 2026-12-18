export type RootStackParamList = {
  aesSplash: { replay?: boolean } | undefined;
  aesAccess: undefined;
  aesLanguageSelect: undefined;
  aesDisclaimer: undefined;
  aesDemoPicker: undefined;
  academy: { preview?: boolean } | undefined;
  academyModule: { moduleId: string; preview?: boolean };
  academyLesson: { moduleId: string; lessonId: string; preview?: boolean; revision?: boolean; objectiveId?: string };
  academyGlossary: { termId?: string } | undefined;
  academyFavorites: undefined;
  academyProgress: undefined;
  academySearch: undefined;
  academyReferences: { preview?: boolean } | undefined;
  academyRevision: { preview?: boolean } | undefined;
  academyPractice: { preview?: boolean } | undefined;
  aesGuardianWorkspace: undefined;
  declarations: undefined;
  newDeclaration: { declarationId?: number } | undefined;
  declarationDetails: { declarationId: number };
  submissionConfirmation: { referenceNumber?: string; incidentId?: number; declarationId?: number };
  // Phase 2C.4: Occupational-health coordination
  ohCoordinationQueue: undefined;
  ohCoordinationDetail: { coordinationId: number };
  recordFollowUpEvent: { coordinationId: number };
  // Phase 2D.1: Profile & Settings
  aesGuardianProfile: undefined;
  // Phase 2D.2G: Notification Centre
  notificationCentre: undefined;
  urgentFirstAid: undefined;
  incidentCapture: {
    firstAidSteps?: import('../core/database/types').NurseFirstAidStepRecord[];
    incidentId?: number;
  } | undefined;
  personalCare: undefined;
  consultationPreparation: { incidentId?: number } | undefined;
  nurseIncidentDetail: { incidentId: number };
  nurseIncidentList: undefined;
  clinicianCareQueue: undefined;
  clinicianCareDetail: { coordinationId: number };
  clinicianCarePlanDetail: { carePlanId?: number; incidentId?: number };
};
