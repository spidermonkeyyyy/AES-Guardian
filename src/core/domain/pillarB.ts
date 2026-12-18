import type { PillarAtoBExposureHandoff } from './handoff';

export type CarePlanOrigin =
  | 'clinician_derived'
  | 'user_confirmed';

export type PillarBHandoffDecision = 'pending' | 'accepted' | 'declined';

export interface ConsultationQuestion {
  id: string;
  text: string;
  source: 'user';
}

export interface ClinicianProvidedInstruction {
  id: string;
  text: string;
  attributedTo: string;
  source: 'clinician';
}

export interface ConsultationPreparationState {
  handoffDecision: PillarBHandoffDecision;
  handoff: PillarAtoBExposureHandoff | null;
  questions: ConsultationQuestion[];
  clinicianInstructions: ClinicianProvidedInstruction[];
}

export interface ConsultationPreparationValidationIssue {
  kind: 'error';
  code: string;
  field: string;
  message: string;
}

export interface ConsultationPreparationValidationResult {
  valid: boolean;
  issues: ConsultationPreparationValidationIssue[];
}

export function createConsultationPreparationState(): ConsultationPreparationState {
  return {
    handoffDecision: 'pending',
    handoff: null,
    questions: [],
    clinicianInstructions: [],
  };
}

export function acceptPillarAtoBExposureHandoff(
  state: ConsultationPreparationState,
  handoff: PillarAtoBExposureHandoff,
): ConsultationPreparationState {
  return {
    ...state,
    handoffDecision: 'accepted',
    handoff: {
      confirmedByUser: true,
      exposureType: handoff.exposureType,
      exposureDate: handoff.exposureDate,
      bodyFluidCategory: handoff.bodyFluidCategory,
    },
  };
}

export function declinePillarAtoBExposureHandoff(
  state: ConsultationPreparationState,
): ConsultationPreparationState {
  return {
    ...state,
    handoffDecision: 'declined',
    handoff: null,
  };
}

export function resetConsultationPreparationState(): ConsultationPreparationState {
  return createConsultationPreparationState();
}

export function addUserConsultationQuestion(
  state: ConsultationPreparationState,
  question: ConsultationQuestion,
): ConsultationPreparationState {
  if (!question.text.trim() || question.source !== 'user') return state;
  return {
    ...state,
    questions: [...state.questions, {
      id: question.id,
      text: question.text.trim(),
      source: 'user',
    }],
  };
}

export function addClinicianProvidedInstruction(
  state: ConsultationPreparationState,
  instruction: ClinicianProvidedInstruction,
): ConsultationPreparationState {
  if (!instruction.text.trim() ||
      !instruction.attributedTo.trim() ||
      instruction.source !== 'clinician') {
    return state;
  }
  return {
    ...state,
    clinicianInstructions: [...state.clinicianInstructions, {
      id: instruction.id,
      text: instruction.text.trim(),
      attributedTo: instruction.attributedTo.trim(),
      source: 'clinician',
    }],
  };
}

export function validateConsultationPreparationState(
  state: ConsultationPreparationState,
): ConsultationPreparationValidationResult {
  const issues: ConsultationPreparationValidationIssue[] = [];
  if (!['pending', 'accepted', 'declined'].includes(state.handoffDecision)) {
    issues.push({
      kind: 'error',
      code: 'INVALID_HANDOFF_DECISION',
      field: 'handoffDecision',
      message: 'The handoff decision must be pending, accepted or declined.',
    });
  }
  if (state.handoffDecision === 'accepted' && state.handoff?.confirmedByUser !== true) {
    issues.push({
      kind: 'error',
      code: 'ACCEPTED_HANDOFF_NOT_CONFIRMED',
      field: 'handoff',
      message: 'An accepted handoff must include explicit user confirmation.',
    });
  }
  if (state.handoffDecision === 'declined' && state.handoff !== null) {
    issues.push({
      kind: 'error',
      code: 'DECLINED_HANDOFF_RETAINED',
      field: 'handoff',
      message: 'A declined handoff must not retain transferred exposure information.',
    });
  }
  for (const question of state.questions) {
    if (!question.text.trim() || question.source !== 'user') {
      issues.push({
        kind: 'error',
        code: 'INVALID_USER_QUESTION',
        field: 'questions',
        message: 'Consultation questions must be non-empty and user-provided.',
      });
    }
  }
  for (const instruction of state.clinicianInstructions) {
    if (!instruction.text.trim() ||
        !instruction.attributedTo.trim() ||
        instruction.source !== 'clinician') {
      issues.push({
        kind: 'error',
        code: 'INVALID_CLINICIAN_INSTRUCTION',
        field: 'clinicianInstructions',
        message: 'Clinician information must be non-empty and explicitly attributed.',
      });
    }
  }
  return { valid: issues.length === 0, issues };
}

export type ProtocolProvenance = {
  state: 'approved';
  protocolVersion: string;
  reviewerName: string;
  reviewerRole: string;
  approvalDate: string;
};

export type UnapprovedProtocolProvenance = {
  state: 'unapproved';
  protocolVersion: string;
  reviewerName?: string;
  reviewerRole?: string;
  approvalDate?: string;
};

export type CarePlanMilestone =
  | {
      code: 'J0';
      status: 'planned' | 'completed' | 'not_applicable';
      targetDate: string | null;
      origin: 'clinician_derived';
      provenance: ProtocolProvenance | UnapprovedProtocolProvenance;
    }
  | {
      code: 'J15' | 'M1_5' | 'M3';
      status: 'planned' | 'completed' | 'not_applicable' | 'deferred';
      targetDate: string | null;
      origin: 'clinician_derived';
      provenance: ProtocolProvenance | UnapprovedProtocolProvenance;
    };

export interface ClinicianDerivedCarePlan {
  carePlanId: string;
  ownerUserId: number;
  origin: 'clinician_derived';
  protocolProvenance: ProtocolProvenance;
  milestones: CarePlanMilestone[];
  clinicianPrivateNote?: string;
}

export interface UserFollowUpRecord {
  reminderId: string;
  ownerUserId: number;
  origin: 'user_confirmed';
  targetDate: string;
  category: 'upcoming_soon' | 'due_today' | 'overdue' | 'planned';
  userNote?: string;
}

export interface PillarBValidationResult {
  valid: boolean;
  issues: Array<{
    kind: 'error' | 'warning';
    code: string;
    field: string;
    message: string;
  }>;
}

export function validateClinicianDerivedCarePlan(
  plan: ClinicianDerivedCarePlan,
): PillarBValidationResult {
  const issues: PillarBValidationResult['issues'] = [];

  if (!plan.protocolProvenance.protocolVersion.trim() ||
      !plan.protocolProvenance.reviewerName.trim() ||
      !plan.protocolProvenance.reviewerRole.trim() ||
      !/^\d{4}-\d{2}-\d{2}$/.test(plan.protocolProvenance.approvalDate)) {
    issues.push({
      kind: 'error',
      code: 'INCOMPLETE_PROTOCOL_APPROVAL',
      field: 'protocolProvenance',
      message: 'Clinician-derived care plans require version, reviewer name/role, and approval date.',
    });
  }

  for (const milestone of plan.milestones) {
    if (milestone.provenance.state !== 'approved') {
      issues.push({
        kind: 'error',
        code: 'UNAPPROVED_MILESTONE_PROTOCOL',
        field: `milestones.${milestone.code}`,
        message: 'Milestone data from an unapproved protocol cannot be treated as active guidance.',
      });
    }
  }

  return {
    valid: !issues.length,
    issues,
  };
}
