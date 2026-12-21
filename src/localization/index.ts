/**
 * SANAD application localization
 *
 * Full localization for Phase 2C.2 declaration workflow.
 * Languages: French (fr — default), English (en), Arabic (ar — RTL).
 *
 * Arabic layout uses the shared direction helpers and is applied without a
 * native app restart; individual screens still require device verification.
 *
 * REQUIRES_VALIDATION: Clinical/legal terminology translations should be
 * reviewed by a qualified professional before production use.
 */

import { useState, useEffect } from 'react';
import { I18nManager } from 'react-native';

export type SupportedLocale = 'fr' | 'en' | 'ar';
export const SUPPORTED_LOCALES: SupportedLocale[] = ['fr', 'en', 'ar'];
export const RELEASE_LOCALES: SupportedLocale[] = ['fr', 'ar'];
export const DEFERRED_LOCALES: SupportedLocale[] = ['en'];
export const DEFAULT_LOCALE: SupportedLocale = 'fr';

export type TranslationCategory = 'navigation' | 'interface' | 'academy' | 'clinical' | 'safety';

const NAVIGATION_TRANSLATION_PREFIXES = [
  'navigation.',
  'nav.',
  'app.back',
  'onboarding.lang.',
  'onboarding.continue',
  'list.',
  'details.',
  'form.',
  'confirm.',
  'review',
  'correction.',
  'oh.',
  'care.',
  'nurse.home.',
  'nurse.report.',
  'nurse.education.',
  'nurse.care.',
  'profile.',
  'workspace.',
  'notification.',
] as const;

const CLINICAL_TRANSLATION_PREFIXES = [
  'nurse.urgent.',
  'nurse.care.',
  'care.orientation.',
  'care.followup.',
  'care.j0.',
  'care.reminder.',
  'incident.exposure.',
  'incident.',
  'oh.disclaimer.clinical',
  'oh.reason.',
  'glossary.term',
] as const;

const SAFETY_TRANSLATION_PREFIXES = [
  'nurse.urgent.',
  'oh.disclaimer.clinical',
  'onboarding.disclaimer.',
] as const;

export const CLINICAL_TRANSLATION_REVIEW_FLAGS: Record<string, {
  status: 'draft_pending_bilingual_clinical_review';
  reason: string;
}> = {
  'nurse.urgent.doNotSqueeze': {
    status: 'draft_pending_bilingual_clinical_review',
    reason: 'Wound-squeezing instruction corrected for Arabic without clinical publication approval.',
  },
  'incident.exposure.percutaneous': {
    status: 'draft_pending_bilingual_clinical_review',
    reason: 'Percutaneous terminology corrected to عن طريق الجلد without clinical publication approval.',
  },
  'glossary.term8.term': {
    status: 'draft_pending_bilingual_clinical_review',
    reason: 'Serological terminology draft correction: الفحص المصلي requires bilingual and clinical review.',
  },
};

export function getUnavailableTranslation(locale: SupportedLocale): string {
  if (locale === 'ar') return 'المحتوى غير متاح باللغة المحددة.';
  return 'Contenu indisponible dans la langue sélectionnée.';
}

export function classifyTranslationKey(key: TranslationKey): TranslationCategory {
  if (key.startsWith('academy.')) return 'academy';
  if (SAFETY_TRANSLATION_PREFIXES.some((prefix) => key.startsWith(prefix))) return 'safety';
  if (CLINICAL_TRANSLATION_PREFIXES.some((prefix) => key.startsWith(prefix))) return 'clinical';
  if (NAVIGATION_TRANSLATION_PREFIXES.some((prefix) => key.startsWith(prefix))) return 'navigation';
  return 'interface';
}

export function isRTL(locale: SupportedLocale): boolean {
  return locale === 'ar';
}

export const LOCALE_STORAGE_KEY = '@sanad/locale';

export type LayoutDirection = 'ltr' | 'rtl';

export function resolveLayoutDirection(locale: unknown): LayoutDirection {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export function getLayoutRowDirection(direction: LayoutDirection): 'row' | 'row-reverse' {
  return direction === 'rtl' ? 'row-reverse' : 'row';
}

export function getLayoutTextAlign(direction: LayoutDirection): 'left' | 'right' {
  return direction === 'rtl' ? 'right' : 'left';
}

export function getLayoutForwardChevron(direction: LayoutDirection): '›' | '‹' {
  return direction === 'rtl' ? '‹' : '›';
}

export function getLayoutForwardArrow(direction: LayoutDirection): '→' | '←' {
  return direction === 'rtl' ? '←' : '→';
}

export function getLayoutBackArrow(direction: LayoutDirection): '←' | '→' {
  return direction === 'rtl' ? '→' : '←';
}

export const LOCALE_LABELS: Record<SupportedLocale, string> = {
  fr: 'Français',
  en: 'English',
  ar: 'العربية',
};

// ─── Translation keys ─────────────────────────────────────────────────────────

export type TranslationKey =
  // Extra keys for pre-existing destination screens
  | 'navigation.back'
  | 'navigation.tab.home'
  | 'navigation.tab.education'
  | 'navigation.tab.report'
  | 'navigation.tab.care'
  | 'navigation.tab.declare'
  | 'navigation.tab.followup'
  | 'navigation.tab.prevention'
  | 'navigation.tab.profile'
  | 'navigation.tab.accessibility'
  | 'workspace.nav.title'
  | 'prevention.create.acknowledgement.confirm'
  | 'prevention.create.acknowledgement.inProgress'
  | 'prevention.create.acknowledgement.error'
  | 'prevention.create.result.title'
  | 'prevention.create.result.recovery'
  | 'prevention.create.uncertain'
  | 'prevention.create.reconcileAbsent'
  | 'prevention.create.reference'
  | 'prevention.create.reconcile'
  | 'surveillance.filters.declarationCountLabel'
  | 'surveillance.status.empty'
  // App
  | 'app.name'
  | 'app.loading'
  | 'app.back'
  | 'app.ok'
  | 'app.retry'
  | 'sanad.accordion.expand'
  | 'sanad.accordion.collapse'
  | 'toast.close'
  | 'toast.draftSaved'
  | 'toast.coordinationCreated'
  | 'toast.followUpSaved'
  | 'toast.notificationsRead'
  | 'toast.notificationsReadFailed'
  | 'app.offline'
  | 'keyboard.previous'
  | 'keyboard.next'
  | 'keyboard.done'
  | 'keyboard.previousHint'
  | 'keyboard.nextHint'
  | 'keyboard.doneHint'
  | 'db.initializing'
  | 'db.ready'
  | 'db.error'
  | 'db.retry'
  // Navigation / sections
  | 'nav.declarations'
  | 'nav.newDeclaration'
  | 'nav.declarationDetails'
  | 'nav.back'
  // Declaration list
  | 'list.title'
  | 'list.empty'
  | 'list.emptySubtitle'
  | 'list.newButton'
  | 'list.refNumber'
  | 'list.refUnavailable'
  | 'list.incidentDate'
  | 'list.status'
  // Declaration form
  | 'form.title.new'
  | 'form.title.edit'
  | 'form.unauthorized'
  | 'form.incidentDate'
  | 'form.incidentDate.placeholder'
  | 'form.incidentType'
  | 'form.incidentType.placeholder'
  | 'form.incidentType.percutaneous'
  | 'form.incidentType.percutaneous.desc'
  | 'form.incidentType.mucocutaneous'
  | 'form.incidentType.mucocutaneous.desc'
  | 'form.incidentType.other'
  | 'form.incidentType.other.desc'
  | 'form.circumstances'
  | 'form.circumstances.placeholder'
  | 'form.exposureDescription'
  | 'form.exposureDescription.placeholder'
  | 'form.protectiveMeasures'
  | 'form.protectiveMeasures.placeholder'
  | 'form.departmentCode'
  | 'form.departmentCode.placeholder'
  | 'form.notes'
  | 'form.notes.placeholder'
  | 'form.required'
  | 'form.optional'
  | 'form.valid'
  | 'form.saveDraft'
  | 'form.submit'
  | 'action.retry'
  | 'progress.back'
  | 'progress.continue'
  | 'progress.finish'
  | 'progress.label'
  | 'progress.stepLabel'
  | 'progress.valueText'
  | 'form.saving'
  | 'form.submitting'
  | 'form.savedDraft'
  | 'form.disclaimer'
  // Form Wizard Steps (Batch 3)
  | 'form.step.counter'
  | 'form.step1.title'
  | 'form.step1.subtitle'
  | 'form.step2.title'
  | 'form.step2.subtitle'
  | 'form.step3.title'
  | 'form.step3.subtitle'
  | 'form.step4.title'
  | 'form.step4.subtitle'
  | 'form.step4.advisory'
  | 'form.step5.title'
  | 'form.step5.subtitle'
  | 'form.step.next'
  | 'form.step.prev'
  | 'form.returnToReview'
  | 'action.edit'
  | 'draft.reentry'
  | 'form.autoSaved'
  | 'form.autoSaveFailed'
  | 'form.saveDraftError'
  | 'form.authorizationErrorTitle'
  | 'form.submitDraftBeforeError'
  | 'form.submitPersistenceError'
  | 'form.submitAlreadyRecorded'
  | 'declaration.loadErrorTitle'
  | 'declaration.loadErrorDetail'
  | 'form.invalidExitTitle'
  | 'form.invalidExitMessage'
  | 'form.summary.title'
  | 'form.summary.collapse'
  | 'form.summary.expand'
  | 'form.departmentCode.notSpecified'
  | 'form.attestation.label'
  | 'form.attestation.subtitle'
  | 'form.attestation.required'
  // Validation
  | 'validation.required'
  | 'validation.incidentDateRequired'
  | 'validation.incidentTypeRequired'
  | 'validation.incidentDateInvalid'
  // Status labels
  | 'status.draft'
  | 'status.submitted'
  | 'status.under_review'
  | 'status.correction_requested'
  | 'status.resubmitted'
  | 'status.closed'
  // Declaration details
  | 'details.title'
  | 'details.refNumber'
  | 'details.status'
  | 'details.incidentDate'
  | 'details.incidentType'
  | 'details.circumstances'
  | 'details.exposureDescription'
  | 'details.protectiveMeasures'
  | 'details.departmentCode'
  | 'details.notes'
  | 'details.createdAt'
  | 'details.submittedAt'
  | 'details.editDraft'
  | 'details.submitDeclaration'
  | 'details.notSet'
  | 'details.readOnly'
  // Submission confirmation
  | 'confirm.title'
  | 'confirm.subtitle'
  | 'confirm.refNumber'
  | 'confirm.message'
  | 'confirm.disclaimer'
  | 'confirm.backToList'
  | 'confirm.openDeclaration'
  | 'confirm.openIncident'
  | 'confirm.returnHome'
  | 'confirm.unavailableTitle'
  | 'confirm.unavailable'
  // Errors
  | 'error.generic'
  | 'error.saveFailed'
  | 'error.submitFailed'
  | 'error.loadFailed'
  // Role labels
  | 'role.exposed_professional'
  | 'role.admin_reviewer'
  | 'role.oh_professional'
  | 'role.quality_staff'
  | 'role.tech_admin'
  // Phase 2C.3: Review queue & actions
  | 'nav.reviewQueue'
  | 'reviewQueue.title'
  | 'reviewQueue.empty'
  | 'reviewQueue.emptySubtitle'
  | 'reviewQueue.filterAll'
  | 'reviewQueue.filterSubmitted'
  | 'reviewQueue.filterUnderReview'
  | 'reviewQueue.reviewerBadge'
  | 'reviewQueue.submittedAt'
  | 'reviewQueue.declaredBy'
  | 'reviewQueue.openReview'
  | 'reviewQueue.refresh'
  | 'reviewQueue.previousPage'
  | 'reviewQueue.nextPage'
  | 'reviewQueue.page'
  | 'review.title'
  | 'review.declarationRef'
  | 'review.selectOutcome'
  | 'review.outcome.acknowledged'
  | 'review.outcome.acknowledgedDesc'
  | 'review.outcome.transmission_verified'
  | 'review.outcome.transmission_verifiedDesc'
  | 'review.outcome.correction_requested'
  | 'review.outcome.correction_requestedDesc'
  | 'review.comments'
  | 'review.commentsPlaceholder'
  | 'review.correctionReason'
  | 'review.correctionReasonPlaceholder'
  | 'review.submitButton'
  | 'review.submitting'
  | 'review.success'
  | 'review.confirmTitle'
  | 'review.confirmMessage'
  | 'review.confirmButton'
  | 'review.cancelButton'
  | 'review.historyTitle'
  | 'review.noHistory'
  | 'review.unauthorized'
  | 'review.notReviewable'
  | 'review.correctionReasonRequired'
  | 'review.readOnlyNotice'
  // Phase 2C.3.1: Correction Response Workflow
  | 'reviewQueue.filterCorrectionRequested'
  | 'reviewQueue.filterResubmitted'
  | 'details.pendingCorrectionTitle'
  | 'details.pendingCorrectionAction'
  | 'correction.screenTitle'
  | 'correction.requestHeader'
  | 'correction.reasonLabel'
  | 'correction.commentsLabel'
  | 'correction.demoContext'
  | 'correction.inputLabel'
  | 'correction.inputPlaceholder'
  | 'correction.characterCount'
  | 'correction.submitButton'
  | 'correction.submitting'
  | 'correction.confirmTitle'
  | 'correction.confirmMessage'
  | 'correction.successTitle'
  | 'correction.successMessage'
  | 'correction.unauthorized'
  | 'correction.errorRequired'
  | 'correction.validationTitle'
  | 'correction.loadErrorDetail'
  | 'correction.saveErrorDetail'
  | 'correction.alreadyResponded'
  | 'review.declarantResponseHeader'
  | 'review.rereviewButton'
  | 'reviewAction.declarationSummaryTitle'
  | 'reviewAction.outcome.approvedEffect'
  | 'reviewAction.outcome.correctionEffect'
  | 'reviewAction.correctionReasonLabel'
  | 'reviewAction.commentsLabel'
  | 'reviewAction.unauthorizedNotice'
  // Phase 2C.4: Occupational-health coordination
  | 'oh.nav.queue'
  | 'oh.nav.detail'
  | 'oh.nav.create'
  | 'oh.queue.title'
  | 'oh.queue.empty'
  | 'oh.queue.emptySubtitle'
  | 'oh.queue.reviewerBadge'
  | 'oh.queue.reason'
  | 'oh.queue.openDetail'
  | 'oh.queue.refresh'
  | 'oh.create.title'
  | 'oh.create.reason'
  | 'oh.create.disclaimer'
  | 'oh.create.confirm'
  | 'oh.create.confirmMessage'
  | 'oh.create.button'
  | 'oh.create.submitting'
  | 'oh.create.success'
  | 'oh.detail.title'
  | 'oh.detail.noReference'
  | 'oh.detail.status'
  | 'oh.detail.acknowledge'
  | 'oh.detail.complete'
  | 'oh.detail.completeConfirm'
  | 'oh.detail.completeConfirmMessage'
  | 'oh.detail.events'
  | 'oh.detail.noEvents'
  | 'oh.detail.addEvent'
  | 'oh.detail.coordinator'
  | 'oh.detail.declRef'
  | 'oh.detail.reason'
  | 'oh.detail.acknowledgedBy'
  | 'oh.detail.completedBy'
  | 'oh.detail.disclaimer'
  | 'oh.event.title'
  | 'oh.event.category'
  | 'oh.event.date'
  | 'oh.event.datePlaceholder'
  | 'datePicker.open'
  | 'datePicker.openHint'
  | 'datePicker.manualEntryHint'
  | 'datePicker.previousMonth'
  | 'datePicker.nextMonth'
  | 'datePicker.noSelection'
  | 'datePicker.cancel'
  | 'datePicker.confirm'
  | 'oh.event.note'
  | 'oh.event.notePlaceholder'
  | 'oh.event.submit'
  | 'oh.event.submitting'
  | 'oh.event.leaveTitle'
  | 'oh.event.leaveMessage'
  | 'oh.event.leaveCancel'
  | 'oh.event.leaveConfirm'
  | 'oh.status.pending_acknowledgement'
  | 'oh.status.acknowledged'
  | 'oh.status.completed'
  | 'oh.status.cancelled'
  | 'oh.reason.routine_followup'
  | 'oh.reason.serology_monitoring'
  | 'oh.reason.specialized_evaluation'
  | 'oh.reason.other_coordination'
  | 'oh.event.contact_attempt_recorded'
  | 'oh.event.contact_established'
  | 'oh.event.appointment_coordinated'
  | 'oh.event.consultation_recorded'
  | 'oh.event.follow_up_continued'
  | 'oh.event.follow_up_completed'
  | 'oh.disclaimer.clinical'
  | 'oh.error.unauthorized'
  | 'oh.error.alreadyActive'
  | 'oh.error.noDeclaration'
  | 'oh.decl.coordinationStatus'
  | 'oh.decl.noActiveCoordination'
  | 'oh.decl.createCoordination'
  // Phase 2E.1.6.1: OH Coordination UI Transformation
  | 'oh.queue.tabPending'
  | 'oh.queue.tabAcknowledged'
  | 'oh.queue.tabCompleted'
  | 'oh.queue.emptyPending'
  | 'oh.queue.emptyAcknowledged'
  | 'oh.queue.emptyCompleted'
  | 'oh.queue.totalRecords'
  | 'oh.detail.acknowledgedStatus'
  | 'oh.detail.completedStatus'
  | 'oh.detail.createdAt'
  | 'oh.detail.updatedAt'
  | 'oh.detail.exposedNotice'
  | 'oh.detail.adminNotice'
  | 'oh.detail.timelineTitle'
  | 'oh.detail.unauthorizedMessage'
  | 'oh.event.dateInvalid'
  | 'oh.event.charCount'
  | 'oh.event.noteDescription'
  | 'oh.create.reasonHelp'
  | 'oh.create.disclaimerDetail'
  // Phase 2C.5: Surveillance Dashboard
  | 'surveillance.nav.title'
  | 'surveillance.title'
  | 'surveillance.disclaimer'
  | 'surveillance.unauthorized'
  | 'surveillance.unauthorizedDetails'
  | 'surveillance.roleBadge'
  | 'surveillance.filters.title'
  | 'surveillance.filters.all'
  | 'surveillance.filters.status'
  | 'surveillance.filters.exposure'
  | 'surveillance.filters.startDate'
  | 'surveillance.filters.endDate'
  | 'surveillance.filters.invalidDate'
  | 'surveillance.filters.invalidDateRange'
  | 'surveillance.filters.clear'
  | 'surveillance.overview.title'
  | 'surveillance.overview.total'
  | 'surveillance.overview.draft'
  | 'surveillance.overview.submitted'
  | 'surveillance.overview.underReview'
  | 'surveillance.overview.correctionRequested'
  | 'surveillance.overview.resubmitted'
  | 'surveillance.overview.closed'
  | 'surveillance.overview.activeOh'
  | 'surveillance.overview.completedOh'
  | 'surveillance.temporal.title'
  | 'surveillance.temporal.empty'
  | 'surveillance.exposure.title'
  | 'surveillance.exposure.empty'
  | 'surveillance.status.title'
  | 'surveillance.admin.title'
  | 'surveillance.admin.totalReviews'
  | 'surveillance.admin.correctionRequests'
  | 'surveillance.admin.correctionResponses'
  | 'surveillance.admin.outcomes'
  | 'surveillance.oh.title'
  | 'surveillance.oh.status'
  | 'surveillance.oh.events'
  // Phase 2C.6: Prevention & Corrective-Action Management
  | 'prevention.nav.title'
  | 'prevention.title'
  | 'prevention.disclaimer'
  | 'prevention.provisional.disclaimer'
  | 'prevention.unauthorized'
  | 'prevention.overview.title'
  | 'prevention.overview.total'
  | 'prevention.overview.proposed'
  | 'prevention.overview.in_progress'
  | 'prevention.overview.completed'
  | 'prevention.overview.cancelled'
  | 'prevention.progress.title'
  | 'prevention.progress.label'
  | 'prevention.progress.subLabel'
  | 'progress.oh.completed'
  | 'prevention.overview.viewRegister'
  | 'prevention.overview.newAction'
  | 'prevention.register.title'
  | 'prevention.register.empty'
  | 'prevention.register.filterStatus'
  | 'prevention.register.filterType'
  | 'prevention.register.filterFactor'
  | 'prevention.register.clearFilters'
  | 'prevention.register.all'
  | 'prevention.register.retry'
  | 'prevention.register.viewDetails'
  | 'prevention.register.searchLabel'
  | 'prevention.register.searchPlaceholder'
  | 'prevention.register.searchClear'
  | 'prevention.register.searchEmpty'
  | 'prevention.register.previousPage'
  | 'prevention.register.nextPage'
  | 'prevention.register.page'
  | 'prevention.create.title'
  | 'prevention.create.subtitle'
  | 'prevention.create.actionTitle'
  | 'prevention.create.description'
  | 'prevention.create.action_type'
  | 'prevention.create.corrective'
  | 'prevention.create.preventive'
  | 'prevention.create.factor.label'
  | 'prevention.create.factor.none'
  | 'prevention.create.factor.disclaimer'
  | 'prevention.create.rationale'
  | 'prevention.create.target_date'
  | 'prevention.create.surveillance_reference'
  | 'prevention.create.submit'
  | 'prevention.create.submitting'
  | 'prevention.create.success'
  | 'prevention.create.retry'
  | 'prevention.create.error'
  | 'prevention.create.denied'
  | 'prevention.create.validation.title'
  | 'prevention.create.validation.description'
  | 'prevention.create.validation.rationale'
  | 'prevention.create.validation.targetDate'
  | 'prevention.create.validation.surveillanceReference'
  | 'prevention.create.placeholder.title'
  | 'prevention.create.placeholder.description'
  | 'prevention.create.placeholder.rationale'
  | 'prevention.create.placeholder.surveillanceReference'
  | 'prevention.detail.title'
  | 'prevention.detail.subtitle'
  | 'prevention.detail.notFound'
  | 'prevention.detail.loadError'
  | 'prevention.detail.retry'
  | 'prevention.detail.actionInformation'
  | 'prevention.detail.recordInformation'
  | 'prevention.detail.lifecycleActions'
  | 'prevention.detail.referenceCode'
  | 'prevention.detail.status.proposed'
  | 'prevention.detail.status.in_progress'
  | 'prevention.detail.status.completed'
  | 'prevention.detail.status.cancelled'
  | 'prevention.detail.type.corrective'
  | 'prevention.detail.type.preventive'
  | 'prevention.detail.factor'
  | 'prevention.detail.rationale'
  | 'prevention.detail.targetDate'
  | 'prevention.detail.completedAt'
  | 'prevention.detail.completionNotes'
  | 'prevention.detail.start_action'
  | 'prevention.detail.complete_action'
  | 'prevention.detail.cancel_action'
  | 'prevention.detail.completion_note_prompt'
  | 'prevention.detail.completionNoteLabel'
  | 'prevention.detail.cancelNoteLabel'
  | 'prevention.detail.cancelConfirmation'
  | 'prevention.detail.confirmCancellation'
  | 'prevention.detail.keepAction'
  | 'prevention.detail.transitionError'
  | 'prevention.detail.refreshRetry'
  | 'prevention.detail.validation.completionNote'
  | 'prevention.detail.auditEmpty'
  | 'prevention.detail.audit_history'
  | 'prevention.detail.createdAt'
  | 'prevention.detail.updatedAt'
  | 'prevention.factor.device_safety_design'
  | 'prevention.factor.procedure_compliance'
  | 'prevention.factor.workload_fatigue'
  | 'prevention.factor.waste_disposal_container'
  | 'prevention.factor.protective_equipment'
  | 'prevention.factor.training_supervision'
  | 'prevention.factor.environment_workspace'
  | 'prevention.factor.other_factor'
  | 'prevention.factor.none'
  // Phase 2C.7: Unified Demonstration Workspace & End-to-End Workflow Integration
  | 'workspace.tagline'
  | 'workspace.disclaimerTitle'
  | 'workspace.disclaimerText'
  | 'workspace.roleSelectorTitle'
  | 'workspace.roleSelectorSubtitle'
  | 'workspace.roleDesc.exposed'
  | 'workspace.roleDesc.admin'
  | 'workspace.roleDesc.oh'
  | 'workspace.roleDesc.quality'
  | 'workspace.roleDesc.tech'
  | 'workspace.dashboard.title'
  | 'workspace.dashboard.loading'
  | 'workspace.dashboard.error'
  | 'workspace.dashboard.retry'
  | 'workspace.dashboard.ownDeclarations'
  | 'workspace.dashboard.correctionRequests'
  | 'workspace.dashboard.loadedLimit'
  | 'workspace.dashboard.reviewItems'
  | 'workspace.dashboard.activeCoordinations'
  | 'workspace.dashboard.activeCoordinationDetail'
  | 'workspace.dashboard.surveillanceDeclarations'
  | 'workspace.dashboard.deidentifiedAggregate'
  | 'workspace.dashboard.preventionActions'
  | 'workspace.dashboard.registeredActions'
  | 'workspace.dashboard.unreadNotifications'
  | 'workspace.dashboard.databaseEngine'
  | 'workspace.dashboard.schemaVersion'
  | 'workspace.dashboard.unavailable'
  | 'workspace.dashboard.nextAction'
  | 'workspace.dashboard.openDeclarations'
  | 'workspace.dashboard.openCorrections'
  | 'workspace.dashboard.openReviewQueue'
  | 'workspace.dashboard.openOhQueue'
  | 'workspace.dashboard.openSurveillance'
  | 'workspace.correctionActionRequired'
  | 'workspace.correctionActionDesc'
  | 'workspace.permittedModulesTitle'
  | 'workspace.module.newDeclaration'
  | 'workspace.module.newDeclarationDesc'
  | 'workspace.module.myDeclarations'
  | 'workspace.module.myDeclarationsDesc'
  | 'workspace.module.adminQueue'
  | 'workspace.module.adminQueueDesc'
  | 'workspace.module.allDeclarations'
  | 'workspace.module.allDeclarationsDesc'
  | 'workspace.module.ohQueue'
  | 'workspace.module.ohQueueDesc'
  | 'workspace.module.surveillanceDashboard'
  | 'workspace.module.surveillanceDashboardDesc'
  | 'workspace.module.preventionOverview'
  | 'workspace.module.preventionOverviewDesc'
  | 'workspace.module.preventionRegister'
  | 'workspace.module.preventionRegisterDesc'
  | 'workspace.module.preventionRegisterReadOnly'
  | 'workspace.module.preventionRegisterReadOnlyDesc'
  | 'workspace.module.preventionCreate'
  | 'workspace.module.preventionCreateDesc'
  | 'workspace.notice.exposedRestrictions'
  | 'workspace.notice.qualityRestrictions'
  | 'workspace.notice.techRestrictions'
  | 'workspace.tech.sqliteIntegrity'
  | 'workspace.tech.engine'
  | 'workspace.tech.schemaVersion'
  | 'workspace.tech.fkCheck'
  | 'workspace.tech.fkOk'
  | 'workspace.badgePending'
  | 'workspace.badgeActive'
  | 'workspace.badgeIncidents'
  | 'workspace.badgeActions'
  | 'workspace.scenarioTitle'
  | 'workspace.scenarioSubtitle'
  | 'workspace.step1.title'
  | 'workspace.step1.desc'
  | 'workspace.step2.title'
  | 'workspace.step2.desc'
  | 'workspace.step3.title'
  | 'workspace.step3.desc'
  | 'workspace.step4.title'
  | 'workspace.step4.desc'
  | 'workspace.step5.title'
  | 'workspace.step5.desc'
  | 'workspace.step6.title'
  | 'workspace.step6.desc'
  | 'workspace.switchRole'
  | 'workspace.activeRoleIndicator'

  // ─── Phase 2D.1: Help Centre & Glossary ───
  | 'help.link.newReport'
  | 'help.link.myIncidents'
  | 'help.link.myCare'
  | 'help.link.clinicianPlans'
  | 'help.link.academy'
  | 'help.link.search'
  | 'help.link.glossary'
  | 'help.link.practice'
  | 'help.link.favorites'
  | 'academy.favorites.title'
  | 'academy.favorites.back'
  | 'academy.favorites.sessionNotice'
  | 'academy.favorites.emptyTitle'
  | 'academy.favorites.emptyDescription'
  | 'academy.favorites.add'
  | 'academy.favorites.remove'
  | 'academy.favorites.glossary'
  | 'academy.favorites.homeShortcut'

  // Help Sections (1 to 8)
  | 'help.section1.title'
  | 'help.section1.content'
  | 'help.section2.title'
  | 'help.section2.content'
  | 'help.section3.title'
  | 'help.section3.content'
  | 'help.section4.title'
  | 'help.section4.content'
  | 'help.section5.title'
  | 'help.section5.content'
  | 'help.section6.title'
  | 'help.section6.content'
  | 'help.section7.title'
  | 'help.section7.content'
  | 'help.section8.title'
  | 'help.section8.content'
  | 'help.lifecycle.title'
  | 'help.lifecycle.declaration'
  | 'help.lifecycle.conditionalBranch'
  | 'help.lifecycle.oh'
  | 'help.lifecycle.optionalIfApplicable'
  | 'help.lifecycle.capa'
  | 'help.lifecycle.independent'
  | 'help.lifecycle.notLinear'
  | 'help.lifecycle.closedNoTransition'

  // Glossary Terms (1 to 14)
  | 'glossary.term1.term'
  | 'glossary.term1.category'
  | 'glossary.term1.definition'
  | 'glossary.term2.term'
  | 'glossary.term2.category'
  | 'glossary.term2.definition'
  | 'glossary.term3.term'
  | 'glossary.term3.category'
  | 'glossary.term3.definition'
  | 'glossary.term4.term'
  | 'glossary.term4.category'
  | 'glossary.term4.definition'
  | 'glossary.term5.term'
  | 'glossary.term5.category'
  | 'glossary.term5.definition'
  | 'glossary.term6.term'
  | 'glossary.term6.category'
  | 'glossary.term6.definition'
  | 'glossary.term7.term'
  | 'glossary.term7.category'
  | 'glossary.term7.definition'
  | 'glossary.term8.term'
  | 'glossary.term8.category'
  | 'glossary.term8.definition'
  | 'glossary.term9.term'
  | 'glossary.term9.category'
  | 'glossary.term9.definition'
  | 'glossary.term10.term'
  | 'glossary.term10.category'
  | 'glossary.term10.definition'
  | 'glossary.term11.term'
  | 'glossary.term11.category'
  | 'glossary.term11.definition'
  | 'glossary.term12.term'
  | 'glossary.term12.category'
  | 'glossary.term12.definition'
  | 'glossary.term13.term'
  | 'glossary.term13.category'
  | 'glossary.term13.definition'
  | 'glossary.term14.term'
  | 'glossary.term14.category'
  | 'glossary.term14.definition'

  // ─── Phase 2D.1: Demonstrator Profile & Settings ───
  | 'profile.title'
  | 'profile.subtitle'
  | 'profile.accountSection'
  | 'profile.roleSection'
  | 'profile.permissionsSection'
  | 'profile.authorizedCapabilities'
  | 'profile.restrictedCapabilities'
  | 'profile.demoAccountNotice'
  | 'profile.languageSection'
  | 'profile.languageSelectorTitle'
  | 'profile.navigationSection'
  | 'profile.helpCenterLink'
  | 'profile.glossaryLink'
  | 'profile.guidedTourLink'
  | 'profile.privacySection'
  | 'profile.privacyContent'
  | 'profile.aboutSection'
  | 'profile.appNameLabel'
  | 'profile.dbEngineLabel'
  | 'profile.maintenanceSection'
  | 'profile.error.techAdminOnly'
  | 'profile.error.userIdMissing'

  // Role capability items for profile
  | 'profile.cap.declare'
  | 'profile.cap.myDeclarations'
  | 'profile.cap.respondCorrection'
  | 'profile.cap.adminReview'
  | 'profile.cap.initiateOH'
  | 'profile.cap.ohCoordination'
  | 'profile.cap.ohFollowUp'
  | 'profile.cap.surveillanceDashboard'
  | 'profile.cap.preventionRegister'
  | 'profile.cap.manageCapa'
  | 'profile.cap.techMaintenance'
  | 'profile.restr.noSurveillance'
  | 'profile.restr.noCapa'
  | 'profile.restr.noOtherDeclarations'
  | 'profile.restr.noClinicalContent'
  | 'profile.restr.noAdminQueue'
  | 'profile.restr.noIdentifiableData'

  // ─── Phase 2D.1: Secure Data Reset ───
  | 'reset.sectionTitle'
  | 'reset.sectionDesc'
  | 'reset.buttonLabel'
  | 'reset.dialog1Title'
  | 'reset.dialog1Message'
  | 'reset.dialog1Cancel'
  | 'reset.dialog1Continue'
  | 'reset.dialog2Title'
  | 'reset.dialog2Message'
  | 'reset.dialog2Cancel'
  | 'reset.dialog2Confirm'
  | 'reset.inProgress'
  | 'reset.successTitle'
  | 'reset.successMessage'
  | 'reset.successDeclarationsCount'
  | 'reset.successCapaCount'
  | 'reset.successAuditReset'
  | 'reset.errorTitle'
  | 'reset.errorMessage'

  // ─── Phase 2D.2: In-App Notifications (11 Canonical Events) ───
  // 1. declaration_submitted
  | 'notification.declarationSubmitted.title'
  | 'notification.declarationSubmitted.message'
  // 2. review_completed
  | 'notification.reviewCompleted.title'
  | 'notification.reviewCompleted.message'
  // 3. correction_requested
  | 'notification.correctionRequested.title'
  | 'notification.correctionRequested.message'
  // 4. correction_submitted
  | 'notification.correctionSubmitted.title'
  | 'notification.correctionSubmitted.message'
  // 5. oh_coordination_created
  | 'notification.ohCoordinationCreated.title'
  | 'notification.ohCoordinationCreated.message'
  // 6. oh_coordination_acknowledged
  | 'notification.ohCoordinationAcknowledged.title'
  | 'notification.ohCoordinationAcknowledged.message'
  // 7. oh_milestone_recorded
  | 'notification.ohMilestoneRecorded.title'
  | 'notification.ohMilestoneRecorded.message'
  // 8. oh_coordination_completed
  | 'notification.ohCoordinationCompleted.title'
  | 'notification.ohCoordinationCompleted.message'
  // 9. capa_created
  | 'notification.capaCreated.title'
  | 'notification.capaCreated.message'
  // 10. capa_status_changed
  | 'notification.capaStatusChanged.title'
  | 'notification.capaStatusChanged.message'
  // 11. capa_finalized
  | 'notification.capaFinalized.title'
  | 'notification.capaFinalized.message'
  | 'notification.localSettingsTitle'
  | 'notification.localSettingsDescription'
  | 'notification.localSettingsHint'
  | 'notification.localEnabled'
  | 'notification.localDisabled'
  | 'notification.openSystemSettings'
  | 'notification.permissionUnavailable'
  | 'notification.localReminderNeutral'

  // ─── Phase 2D.2G: Notification Centre UI ───
  | 'notificationCentre.title'
  | 'notificationCentre.empty'
  | 'notificationCentre.emptySubtitle'
  | 'notificationCentre.markAllRead'
  | 'notificationCentre.markAllReadConfirm'
  | 'notificationCentre.confirm'
  | 'notificationCentre.cancel'
  | 'notificationCentre.retry'
  | 'notificationCentre.unread'
  | 'notificationCentre.read'
  | 'notificationCentre.today'
  | 'notificationCentre.yesterday'
  | 'notificationCentre.tapToOpen'
  | 'notificationCentre.errorLoad'
  | 'notificationCentre.errorNavigation'
  | 'notificationCentre.errorStale'
  | 'notificationCentre.errorUnsupported'
  | 'notificationCentre.unsupported'
  | 'notificationCentre.techAdminRestricted'
  | 'notificationCentre.a11y.unreadBadge'
  | 'notificationCentre.a11y.notificationItem'
  | 'notificationCentre.a11y.markAllRead'

  // ─── Phase 2E.1.2: Batch 2 Onboarding & Synthetic Demo Entry ───
  | 'splash.wordmark'
  | 'splash.tagline'
  | 'splash.description'
  | 'splash.enter'
  | 'splash.languageSelector'
  | 'splash.heroAccessibility'
  | 'access.title'
  | 'access.subtitle'
  | 'access.signIn'
  | 'access.demo'
  | 'access.signInNoticeTitle'
  | 'access.signInNoticeBody'
  | 'access.academy'
  | 'academy.title'
  | 'academy.description'
  | 'academy.independentNotice'
  | 'academy.practice.title'
  | 'academy.practice.subtitle'
  | 'academy.practice.questionPosition'
  | 'academy.practice.next'
  | 'academy.practice.finish'
  | 'academy.practice.leave'
  | 'academy.practice.restart'
  | 'academy.practice.reviewLesson'
  | 'academy.practice.emptyTitle'
  | 'academy.practice.emptyBody'
  | 'academy.practice.finishedTitle'
  | 'academy.practice.finishedBody'
  | 'academy.module.understand'
  | 'academy.module.respond'
  | 'academy.module.consult'
  | 'academy.module.followup'
  | 'academy.module.prevent'
  | 'academy.unavailable'
  | 'academy.glossary'
  | 'academy.glossary.title'
  | 'academy.glossary.searchLabel'
  | 'academy.glossary.searchPlaceholder'
  | 'academy.glossary.clearSearch'
  | 'academy.glossary.empty'
  | 'academy.glossary.noResults'
  | 'academy.glossary.openTerm'
  | 'academy.glossary.unavailable'
  | 'academy.glossary.aliases'
  | 'academy.glossary.abbreviations'
  | 'academy.glossary.sources'
  | 'academy.glossary.relatedLessons'
  | 'academy.lesson.glossaryTerms'
  | 'academy.glossary.visual.title'
  | 'academy.glossary.visualUnavailable'
  | 'academy.educationalAnimation.title'
  | 'academy.educationalAnimation.description'
  | 'academy.educationalAnimation.visualUnavailable'
  | 'academy.educationalAnimation.unavailable'
  | 'academy.educationalAnimation.step'
  | 'academy.educationalAnimation.previous'
  | 'academy.educationalAnimation.next'
  | 'academy.educationalAnimation.play'
  | 'academy.educationalAnimation.pause'
  | 'academy.educationalAnimation.resume'
  | 'academy.educationalAnimation.replay'
  | 'academy.educationalAnimation.reducedMotion'
  | 'academy.educationalAnimation.manualPacing'
  | 'academy.glossary.visual.ppe'
  | 'academy.glossary.visual.sharps'
  | 'academy.glossary.visual.routes'
  | 'academy.glossary.visual.hygiene'
  | 'academy.reference.type'
  | 'academy.reference.type.guideline'
  | 'academy.reference.type.systematicReview'
  | 'academy.reference.type.primaryStudy'
  | 'academy.reference.type.policy'
  | 'academy.reference.type.technical'
  | 'academy.reference.type.other'
  | 'academy.reference.context'
  | 'academy.reference.limitations'
  | 'academy.reference.listed'
  | 'academy.reference.external'
  | 'academy.reference.externalOffline'
  | 'academy.reference.externalError'
  | 'academy.reference.localArtifact'
  | 'academy.reference.provenance'
  | 'academy.reference.provenance.tunisianLaw'
  | 'academy.reference.provenance.tunisianOfficialGuidance'
  | 'academy.reference.provenance.internationalStandard'
  | 'academy.reference.provenance.internationalOfficialGuidance'
  | 'academy.reference.provenance.peerReviewedResearch'
  | 'academy.reference.provenance.professionalRecommendation'
  | 'academy.reference.provenance.institutionalProcedure'
  | 'academy.reference.provenance.educationalReference'
  | 'academy.reference.provenance.unverified'
  | 'academy.reference.jurisdiction'
  | 'academy.reference.retrievalStatus'
  | 'academy.reference.retrieval.archivedLocalArtifact'
  | 'academy.reference.retrieval.verifiedMetadataOnline'
  | 'academy.reference.retrieval.reportedUrlOnly'
  | 'academy.reference.retrieval.unverified'
  | 'academy.reference.retrievedAt'
  | 'academy.reference.undatedPrimaryArtifact'
  | 'academy.reference.discrepancyUnresolved'
  | 'academy.reference.discrepancyTension'
  | 'academy.reference.recordedValues'
  | 'academy.reference.requiredEvidence'
  | 'academy.references.title'
  | 'academy.references.subtitle'
  | 'academy.references.boundaryNotice'
  | 'academy.references.emptyTitle'
  | 'academy.references.emptyBody'
  | 'academy.references.filterAll'
  | 'academy.references.relatedLessons'
  | 'academy.references.claimLocators'
  | 'academy.progress.title'
  | 'academy.progress.empty'
  | 'academy.progress.privacyNotice'
  | 'academy.progress.moduleViewed'
  | 'academy.progress.moduleNotViewed'
  | 'academy.progress.moduleCoverage'
  | 'academy.progress.lessonNotStarted'
  | 'academy.progress.lessonInProgress'
  | 'academy.progress.lessonCompleted'
  | 'academy.progress.lessonNeedsReview'
  | 'academy.progress.lessonUngradedExplored'
  | 'academy.progress.verifiedCardTitle'
  | 'academy.progress.verifiedCardLabel'
  | 'academy.progress.verifiedCardSubLabel'
  | 'academy.progress.breakdownSummary'
  | 'academy.progress.activityNotStarted'
  | 'academy.progress.activityAttempted'
  | 'academy.progress.activityCompleted'
  | 'academy.progress.activityCorrect'
  | 'academy.progress.activityIncorrect'
  | 'academy.progress.activityUngraded'
  | 'academy.progress.activityLabel'
  | 'academy.progress.firstAttempt'
  | 'academy.progress.retriesCount'
  | 'academy.progress.hintViewed'
  | 'academy.progress.outcomeCorrect'
  | 'academy.progress.outcomeIncorrect'
  | 'academy.progress.outcomeUngraded'
  | 'academy.progress.reset'
  | 'academy.progress.resetTitle'
  | 'academy.progress.resetBody'
  | 'academy.progress.resetConfirm'
  | 'academy.progress.cancel'
  | 'academy.search.title'
  | 'academy.search.inputLabel'
  | 'academy.search.placeholder'
  | 'academy.search.clear'
  | 'academy.search.prompt'
  | 'academy.search.noResults'
  | 'academy.search.noPublishedContent'
  | 'academy.search.filter.all'
  | 'academy.search.noCategoryPublished'
  | 'academy.search.noCategoryResults'
  | 'academy.search.categoryPrompt'
  | 'academy.search.type.module'
  | 'academy.search.type.lesson'
  | 'academy.search.type.glossary'
  | 'academy.search.type.reference'
  | 'academy.backToAccess'
  | 'academy.empty.title'
  | 'academy.empty.body'
  | 'academy.module.published'
  | 'academy.module.open'
  | 'academy.module.noLessons'
  | 'academy.module.notFound'
  | 'academy.lesson.open'
  | 'academy.lesson.notFound'
  | 'academy.lesson.completed'
  | 'academy.module.objectives'
  | 'academy.objective.notStarted'
  | 'academy.objective.inProgress'
  | 'academy.objective.completed'
  | 'academy.objective.correctResponseObserved'
  | 'academy.objective.dueForRevision'
  | 'academy.preview.open'
  | 'academy.preview.exit'
  | 'academy.preview.label'
  | 'academy.preview.banner'
  | 'academy.dashboard.title'
  | 'academy.dashboard.lessons'
  | 'academy.dashboard.objectivesLatestResponseCorrect'
  | 'academy.dashboard.continue'
  | 'academy.dashboard.revisionDue'
  | 'academy.supplementary.title'
  | 'academy.supplementary.description'
  | 'academy.landing.curriculumTitle'
  | 'academy.landing.toolsTitle'
  | 'academy.landing.toolsPreparingNote'
  | 'academy.landing.start'
  | 'academy.landing.corePendingNote'
  | 'academy.landing.allCompletedNote'
  | 'academy.landing.openPracticeAction'
  | 'academy.module.startLesson'
  | 'academy.module.continueLesson'
  | 'academy.module.completedSummary'
  | 'academy.lesson.completedSummary'
  | 'academy.lesson.completedHint'
  | 'academy.lesson.nextLesson'
  | 'academy.lesson.backToModule'
  | 'academy.lesson.backToRevision'
  | 'academy.lesson.backToAcademy'
  | 'academy.lesson.estimatedRead'
  | 'academy.lesson.position'
  | 'academy.lesson.revisionContext'
  | 'academy.section.label.warning'
  | 'academy.section.label.summary'
  | 'academy.section.label.reflection'
  | 'academy.section.label.source'
  | 'academy.session.reset'
  | 'academy.session.back'
  | 'academy.session.forward'
  | 'academy.session.orientation'
  | 'academy.glossary.viewFullTerm'
  | 'academy.revision.title'
  | 'academy.revision.subtitle'
  | 'academy.revision.explanation'
  | 'academy.revision.emptyTitle'
  | 'academy.revision.emptyBody'
  | 'academy.revision.unavailable'
  | 'academy.revision.reasonIncorrect'
  | 'academy.revision.reasonWeak'
  | 'academy.revision.reasonScheduled'
  | 'academy.revision.dueNow'
  | 'academy.revision.scheduled'
  | 'academy.revision.open'
  | 'academy.revision.upcomingTitle'
  | 'academy.revision.upcomingBody'
  | 'academy.revision.reviewEarly'
  | 'academy.loading'
  | 'academy.loadError'
  | 'academy.retry'
  | 'academy.backToCatalogue'
  | 'academy.minutes'
  | 'academy.activitiesUnavailable'
  | 'academy.activity.submit'
  | 'academy.activity.retry'
  | 'academy.activity.showHint'
  | 'academy.activity.hideHint'
  | 'academy.activity.hintLabel'
  | 'academy.activity.correct'
  | 'academy.activity.incorrect'
  | 'academy.activity.expectedAnswer'
  | 'academy.feedback.answerSpecific'
  | 'academy.feedback.outcome'
  | 'academy.feedback.rationale'
  | 'academy.feedback.answerExplanation'
  | 'academy.feedback.takeaway'
  | 'academy.feedback.boundary'
  | 'academy.feedback.nextStep'
  | 'academy.activity.multiSelectHint'
  | 'academy.activity.selectExactly'
  | 'academy.activity.selectRange'
  | 'academy.activity.moveUp'
  | 'academy.activity.moveDown'
  | 'academy.activity.matchWith'
  | 'academy.activity.matchingOneToOne'
  | 'academy.activity.matchingReuseAllowed'
  | 'academy.activity.unavailable'
  | 'academy.activity.scenarioUnavailable'
  | 'academy.constructedRecall.responseLabel'
  | 'academy.constructedRecall.placeholder'
  | 'academy.constructedRecall.privacy'
  | 'academy.constructedRecall.reveal'
  | 'academy.constructedRecall.modelAnswer'
  | 'academy.constructedRecall.comparisonLabel'
  | 'academy.constructedRecall.reflectionLabel'
  | 'academy.constructedRecall.retry'
  | 'academy.scenario.instructions'
  | 'academy.scenario.step'
  | 'academy.scenario.confirm'
  | 'academy.scenario.complete'
  | 'academy.scenario.review'
  | 'academy.reader.disclaimer'
  | 'academy.orchestrator.title'
  | 'academy.orchestrator.reason.next'
  | 'academy.orchestrator.reason.incorrect'
  | 'academy.orchestrator.reason.hint'
  | 'academy.orchestrator.reason.ungraded'
  | 'academy.orchestrator.reason.revision'
  | 'academy.section.imageUnavailable'
  | 'academy.section.objectiveUnavailable'
  | 'academy.section.contentUnavailable'
  | 'onboarding.lang.overline'
  | 'onboarding.lang.title'
  | 'onboarding.lang.subtitle'
  | 'onboarding.continue'
  | 'onboarding.disclaimer.title'
  | 'onboarding.disclaimer.badge'
  | 'onboarding.disclaimer.p1'
  | 'onboarding.disclaimer.p2'
  | 'onboarding.disclaimer.p3'
  | 'onboarding.disclaimer.p4'
  | 'onboarding.disclaimer.checkbox'
  | 'onboarding.disclaimer.accept'
  | 'onboarding.picker.title'
  | 'onboarding.picker.subtitle'
  | 'onboarding.picker.syntheticNotice'
  | 'onboarding.picker.enter'
  | 'onboarding.picker.role1.code'
  | 'onboarding.picker.role1.title'
  | 'onboarding.picker.role1.desc'
  | 'onboarding.picker.role2.code'
  | 'onboarding.picker.role2.title'
  | 'onboarding.picker.role2.desc'
  | 'onboarding.picker.role3.code'
  | 'onboarding.picker.role3.title'
  | 'onboarding.picker.role3.desc'
  | 'onboarding.picker.role4.code'
  | 'onboarding.picker.role4.title'
  | 'onboarding.picker.role4.desc'
  | 'onboarding.picker.role5.code'
  | 'onboarding.picker.role5.title'
  | 'onboarding.picker.role5.desc'

  // ─── Phase 2E.1.4.3: Batch 4 Declaration List & Details ───
  | 'list.filter.all'
  | 'list.filter.draft'
  | 'list.filter.submitted'
  | 'list.filter.under_review'
  | 'list.filter.closed'
  | 'list.searchLabel'
  | 'list.searchPlaceholder'
  | 'list.searchClear'
  | 'list.searchEmpty'
  | 'list.adminQueueShortcut'
  | 'list.restrictedTitle'
  | 'list.restrictedMessage'
  | 'list.incidentType'
  | 'list.title.admin'
  | 'details.tab.summary'
  | 'details.tab.incident'
  | 'details.tab.measures'
  | 'details.tab.status'
  | 'details.tab.followup'
  | 'details.followup.noCoordination'
  | 'details.followup.coordinationStatus'
  | 'details.followup.coordinationDate'
  | 'details.followup.updatedAt'
  | 'details.followup.adminSummary'
  | 'details.followup.reason'
  | 'details.followup.acknowledgedAt'
  | 'details.followup.completedAt'
  | 'details.restrictedAccess'
  | 'details.notFound'
  | 'details.reviewHistory'
  | 'details.reviewAction'
  | 'details.createCoordination'
  | 'details.respondToCorrection'
  | 'details.correctionPending'
  | 'role.accessDenied'
  | 'profile.nurse.title'
  | 'profile.nurse.role'
  | 'profile.nurse.clinicianMode'
  | 'profile.nurse.clinicianModeDescription'
  | 'profile.nurse.privacyTitle'
  | 'profile.nurse.privacy'
  | 'nurse.profile.theme'
  | 'theme.appearance'
  | 'biometric.settingsTitle'
  | 'biometric.settingsDescription'
  | 'biometric.settingsHint'
  | 'biometric.unavailableHint'
  | 'biometric.enabled'
  | 'biometric.disabled'
  | 'biometric.unavailable'
  | 'biometric.unavailableDescription'
  | 'biometric.promptTitle'
  | 'biometric.promptSubtitle'
  | 'biometric.cancel'
  | 'biometric.lockTitle'
  | 'biometric.lockBody'
  | 'biometric.cancelled'
  | 'biometric.failed'
  | 'biometric.lockout'
  | 'biometric.retry'
  | 'biometric.disableAndContinue'
  | 'theme.system'
  | 'nurse.profile.prototype'
  | 'nurse.home.title'
  | 'nurse.home.subtitle'
  | 'nurse.home.urgentTitle'
  | 'nurse.home.urgentDescription'
  | 'nurse.home.quickAccess'
  | 'nurse.home.academySection'
  | 'nurse.home.disclaimer'
  | 'nurse.home.newReport'
  | 'nurse.home.newReportDescription'
  | 'nurse.home.myIncidents'
  | 'nurse.home.myIncidentsDescription'
  | 'nurse.education.title'
  | 'nurse.education.description'
  | 'nurse.education.reviewNotice'
  | 'nurse.education.glossaryTitle'
  | 'nurse.education.glossaryDescription'
  | 'nurse.education.academyTitle'
  | 'nurse.education.academyDescription'
  | 'nurse.report.title'
  | 'nurse.report.description'
  | 'nurse.report.captureTitle'
  | 'nurse.report.captureDescription'
  | 'nurse.care.title'
  | 'nurse.care.description'
  | 'nurse.care.orientation'
  | 'nurse.care.recordsTitle'
  | 'nurse.care.loadError'
  | 'nurse.care.empty'
  | 'nurse.care.recorded'
  | 'nurse.care.savedLocally'
  | 'nurse.care.draftAction'
  | 'pdf.export.action'
  | 'pdf.export.generating'
  | 'pdf.export.openingShare'
  | 'pdf.export.success'
  | 'pdf.export.error'
  | 'pdf.export.unavailable'
  | 'care.followup.assigned'
  | 'care.followup.assignedAction'
  | 'care.followup.noPlanAction'
  | 'care.plan.confirmTitle'
  | 'care.plan.confirmMessage'
  | 'care.orientation.heading'
  | 'care.orientation.body'
  | 'care.orientation.inPersonOnly'
  | 'pillarB.title'
  | 'pillarB.purpose'
  | 'pillarB.notClinicalDecision'
  | 'pillarB.reviewTitle'
  | 'pillarB.exposureType'
  | 'pillarB.exposureDate'
  | 'pillarB.bodyFluid'
  | 'pillarB.unknown'
  | 'pillarB.uncertain'
  | 'pillarB.accept'
  | 'pillarB.decline'
  | 'pillarB.accepted'
  | 'pillarB.declineComplete'
  | 'pillarB.unavailable'
  | 'pillarB.openPreparation'
  | 'pillarB.questionsTitle'
  | 'pillarB.questionPlaceholder'
  | 'pillarB.addQuestion'
  | 'pillarB.userProvided'
  | 'pillarB.clinicianTitle'
  | 'pillarB.clinicianDisclaimer'
  | 'pillarB.clinicianProvided'
  | 'pillarB.attributionPlaceholder'
  | 'pillarB.instructionPlaceholder'
  | 'pillarB.addInstruction'
  | 'pillarB.reset'
  | 'pillarB.leave'
  | 'pillarB.percutaneous'
  | 'pillarB.mucocutaneous'
  | 'pillarB.otherExposure'
  | 'pillarB.blood'
  | 'pillarB.potentialFluid'
  | 'care.consultation.heading'
  | 'care.consultation.pending'
  | 'care.consultation.yes'
  | 'care.consultation.no'
  | 'care.consultation.provenanceNurse'
  | 'care.consultation.provenanceClinician'
  | 'care.j0.heading'
  | 'care.j0.pending'
  | 'care.j0.completed'
  | 'care.j0.notApplicable'
  | 'care.j15.conditional'
  | 'care.j15.indicated'
  | 'care.followup.heading'
  | 'care.followup.noPlan'
  | 'care.followup.loadError'
  | 'care.followup.saved'
  | 'care.followup.summaryTitle'
  | 'care.followup.timelineTitle'
  | 'care.followup.completedCount'
  | 'care.followup.dueCount'
  | 'care.followup.upcomingCount'
  | 'care.followup.pendingCount'
  | 'care.followup.noMilestones'
  | 'care.followup.dateUnknown'
  | 'care.followup.nextStep'
  | 'care.followup.onDate'
  | 'care.followup.overdue'
  | 'care.followup.dateConfirm'
  | 'care.followup.noRemainingStep'
  | 'care.dashboard.title'
  | 'care.dashboard.description'
  | 'care.dashboard.assignedPlans'
  | 'care.dashboard.attentionPlans'
  | 'care.dashboard.dueMilestones'
  | 'care.dashboard.upcomingMilestones'
  | 'care.dashboard.completedMilestones'
  | 'care.dashboard.pendingPlans'
  | 'care.dashboard.relevantPlans'
  | 'care.dashboard.openPlan'
  | 'care.dashboard.nextMilestone'
  | 'care.dashboard.noNextMilestone'
  | 'care.dashboard.empty'
  | 'care.dashboard.unavailable'
  | 'care.milestone.J0'
  | 'care.milestone.J15'
  | 'care.milestone.M1_5'
  | 'care.milestone.M3'
  | 'care.milestone.planned'
  | 'care.milestone.completed'
  | 'care.milestone.notApplicable'
  | 'care.milestone.deferred'
  | 'care.reminder.title'
  | 'care.reminder.upcoming_soon'
  | 'care.reminder.due_today'
  | 'care.reminder.overdue'
  | 'care.reminder.backgroundNotice'
  | 'care.guidance.approved'
  | 'care.guidance.awaitingApproval'
  | 'care.guidance.unavailable'
  | 'care.guidance.noSchedule'
  | 'care.clinician.queueTitle'
  | 'care.clinician.unassignedTitle'
  | 'care.clinician.empty'
  | 'care.clinician.assign'
  | 'care.clinician.viewIncident'
  | 'care.clinician.detailTitle'
  | 'care.clinician.incidentReference'
  | 'care.clinician.activateJ15'
  | 'care.clinician.disableJ15'
  | 'care.clinician.privateNote'
  | 'care.clinician.savePlan'
  | 'care.clinician.actionError'
  | 'care.clinician.planCreated'
  | 'nurse.urgent.title'
  | 'nurse.urgent.reviewPending'
  | 'nurse.urgent.body'
  | 'nurse.urgent.doNotSqueeze'
  | 'nurse.urgent.pendingDisclaimer'
  | 'nurse.urgent.wash'
  | 'nurse.urgent.rinse'
  | 'nurse.urgent.antiseptic'
  | 'nurse.urgent.completed'
  | 'nurse.urgent.notCompleted'
  | 'nurse.urgent.timerTitle'
  | 'nurse.urgent.timerDisclaimer'
  | 'nurse.urgent.timerInterrupted'
  | 'nurse.urgent.start'
  | 'nurse.urgent.pause'
  | 'nurse.urgent.reset'
  | 'nurse.urgent.contact'
  | 'incident.title'
  | 'incident.disclaimer'
  | 'incident.privacyNotice'
  | 'incident.date'
  | 'incident.dateLabel'
  | 'incident.time'
  | 'incident.timeLabel'
  | 'incident.timePlaceholder'
  | 'incident.localTimePolicy'
  | 'incident.invalidDate'
  | 'incident.invalidTime'
  | 'incident.exposureType'
  | 'incident.exposure.percutaneous'
  | 'incident.exposure.mucocutaneous'
  | 'incident.exposure.other'
  | 'incident.location'
  | 'incident.location.hand'
  | 'incident.location.finger'
  | 'incident.location.eye'
  | 'incident.location.mucousMembrane'
  | 'incident.mechanism'
  | 'incident.mechanism.hollowNeedle'
  | 'incident.mechanism.sutureNeedle'
  | 'incident.mechanism.scalpel'
  | 'incident.mechanism.otherSharp'
  | 'incident.mechanism.splash'
  | 'incident.activity'
  | 'incident.activity.patientCare'
  | 'incident.activity.specimenHandling'
  | 'incident.activity.deviceDisposal'
  | 'incident.activity.cleaning'
  | 'incident.sourceContext'
  | 'incident.bodyFluid'
  | 'incident.bodyFluid.blood'
  | 'incident.bodyFluid.potentiallyInfectious'
  | 'incident.bodyFluid.unknown'
  | 'incident.pepNote'
  | 'incident.pepNotePlaceholder'
  | 'incident.personalLifecycle'
  | 'incident.personalLifecycle.draft'
  | 'incident.personalLifecycle.recorded'
  | 'incident.personalLifecycle.under_follow_up'
  | 'incident.personalLifecycle.closed'
  | 'incident.edit.action'
  | 'incident.edit.description'
  | 'incident.closedEditBlocked'
  | 'incident.source.notRecorded'
  | 'incident.source.unknown'
  | 'incident.source.contextOnly'
  | 'incident.option.other'
  | 'incident.option.unknown'
  | 'incident.circumstances'
  | 'incident.circumstancesPlaceholder'
  | 'incident.saving'
  | 'incident.draftSaved'
  | 'incident.draft'
  | 'incident.saveError'
  | 'incident.restoreError'
  | 'incident.recordErrorDetail'
  | 'incident.draftFlushFailed'
  | 'incident.save'
  | 'incident.care'
  | 'incident.savedLocally'
  | 'incident.confirmation'
  | 'incident.handoff.title'
  | 'incident.handoff.description'
  | 'incident.handoff.confirmTitle'
  | 'incident.handoff.confirmMessage'
  | 'incident.handoff.accept'
  | 'incident.handoff.decline'
  | 'incident.handoff.accepted'
  | 'incident.handoff.unavailable'
  | 'incident.delete.action'
  | 'incident.delete.description'
  | 'incident.delete.confirmTitle'
  | 'incident.delete.confirmMessage'
  | 'incident.delete.confirmButton'
  | 'incident.delete.error'
  | 'incident.datePrecision'
  | 'incident.datePrecision.exact'
  | 'incident.datePrecision.approximate'
  | 'incident.datePrecision.unknown'
  | 'incident.dateStart'
  | 'incident.dateEnd'
  | 'incident.dateUnknownRecorded'
  | 'incident.timePrecision'
  | 'incident.timePrecision.exact'
  | 'incident.timePrecision.approximate'
  | 'incident.timePrecision.unknown'
  | 'incident.timeStart'
  | 'incident.timeEnd'
  | 'incident.timeUnknownRecorded'
  | 'incident.circumstancesCertainty'
  | 'incident.circumstancesCertainty.known'
  | 'incident.circumstancesCertainty.partial'
  | 'incident.circumstancesCertainty.unknown'
  | 'incident.validationSummary'
  | 'incident.dateRangeInvalid'
  | 'incident.timeRangeInvalid'
  | 'incident.unavailableTitle'
  | 'incident.unavailable'
  | 'nurse.clinician.title'
  | 'nurse.clinician.description'
  | 'nurse.clinician.openQueue'
  | 'nurse.clinician.queueDescription'
  | 'nurse.clinician.exit'
  | 'theme.dark'
  | 'theme.light';

// ─── Translations ─────────────────────────────────────────────────────────────

type TranslationMap = Record<TranslationKey, string>;

const fr: TranslationMap = {
  // Extra keys
  'navigation.back': 'Retour',
  'navigation.tab.home': 'Accueil',
  'navigation.tab.education': 'Éducation',
  'navigation.tab.report': 'Signaler un AES',
  'navigation.tab.care': 'Ma prise en charge',
  'navigation.tab.declare': 'Déclarer',
  'navigation.tab.followup': 'Suivi',
  'navigation.tab.prevention': 'Prévention',
  'navigation.tab.profile': 'Profil',
  'navigation.tab.accessibility': 'Navigation principale',
  'workspace.nav.title': 'Espace SANAD',
  'role.accessDenied': 'Ce mode ne dispose pas d’un accès à cet écran.',
  'profile.nurse.title': 'Profil',
  'profile.nurse.role': 'Infirmier·ère',
  'profile.nurse.clinicianMode': 'Mode professionnel de santé au travail',
  'profile.nurse.clinicianModeDescription': 'Accès de démonstration restreint aux parcours de prise en charge autorisés.',
  'profile.nurse.privacyTitle': 'Confidentialité et données locales',
  'profile.nurse.privacy': 'Les dossiers personnels sont limités au contexte de démonstration local. Ne saisissez aucune donnée réelle dans ce prototype.',
  'nurse.profile.theme': 'Thème',
  'theme.appearance': 'Apparence',
  'theme.system': 'Système',
  'biometric.settingsTitle': 'Authentification biométrique',
  'biometric.settingsDescription': 'Utilisez l’identification native de cet appareil pour verrouiller SANAD à la reprise. Cette option est désactivée par défaut et dépend du matériel et de l’inscription configurés sur l’appareil.',
  'biometric.settingsHint': 'Activer ou désactiver le verrouillage biométrique',
  'biometric.unavailableHint': 'L’authentification native n’est pas disponible sur cet appareil',
  'biometric.enabled': 'Activée',
  'biometric.disabled': 'Désactivée',
  'biometric.unavailable': 'Non disponible',
  'biometric.unavailableDescription': 'Le verrouillage biométrique ne peut pas être activé : aucun matériel compatible ou aucune méthode biométrique inscrite n’est disponible.',
  'biometric.promptTitle': 'Déverrouiller SANAD',
  'biometric.promptSubtitle': 'Utilisez l’authentification native de cet appareil.',
  'biometric.cancel': 'Annuler',
  'biometric.lockTitle': 'SANAD est verrouillée',
  'biometric.lockBody': 'Authentifiez-vous avec le système de l’appareil pour continuer.',
  'biometric.cancelled': 'Authentification annulée. Vous pouvez réessayer ou désactiver le verrouillage.',
  'biometric.failed': 'Authentification non reconnue. Réessayez ou désactivez le verrouillage.',
  'biometric.lockout': 'La méthode native est temporairement verrouillée. Réessayez plus tard ou désactivez le verrouillage.',
  'biometric.retry': 'Réessayer',
  'biometric.disableAndContinue': 'Désactiver et continuer',
  'nurse.profile.prototype': 'SANAD est un prototype académique hors ligne. Il ne remplace pas une consultation médicale et ne fournit ni diagnostic ni prescription.',
  'nurse.home.title': 'Accueil SANAD',
  'nurse.home.subtitle': 'Conseils immédiats, ressources éducatives et suivi personnel.',
  'nurse.home.urgentTitle': 'Exposition au sang ? Informations d’urgence',
  'nurse.home.urgentDescription': 'Contenu en attente de validation médicale. Revoir l’orientation disponible.',
  'nurse.home.quickAccess': 'Accès rapide',
  'nurse.home.academySection': 'Académie indépendante',
  'nurse.home.disclaimer': 'Les contenus cliniques sont soumis à validation médicale. SANAD ne pose pas de diagnostic et ne prescrit pas de traitement.',
  'nurse.home.newReport': 'Nouveau rapport',
  'nurse.home.newReportDescription': 'Ouvrir le formulaire de déclaration AES.',
  'nurse.home.myIncidents': 'Mes incidents',
  'nurse.home.myIncidentsDescription': 'Consulter les incidents enregistrés.',
  'nurse.education.title': 'Éducation AES',
  'nurse.education.description': 'Choisissez entre les modules publics de l’Académie SANAD et le Centre d’aide pour les termes d’utilisation et de déclaration.',
  'nurse.education.reviewNotice': 'Les contenus cliniques et les modules de formation sont en cours de validation par un médecin référent.',
  'nurse.education.glossaryTitle': 'Centre d’aide & définitions AES',
  'nurse.education.glossaryDescription': 'Mode d’emploi hors ligne et repères terminologiques de déclaration (hors modules de cours).',
  'nurse.education.academyTitle': 'Académie SANAD',
  'nurse.education.academyDescription': 'Modules structurés, entraînement et recherche éducative hors ligne.',
  'nurse.report.title': 'Signaler un AES',
  'nurse.report.description': 'L’accès aux informations urgentes ne dépend pas de la saisie d’un formulaire.',
  'nurse.report.captureTitle': 'Enregistrer un événement',
  'nurse.report.captureDescription': 'Enregistrer un AES hors ligne dans un espace personnel. N’utilisez aucune donnée réelle.',
  'nurse.care.title': 'Ma prise en charge',
  'nurse.care.description': 'Retrouvez vos événements enregistrés et les informations générales de prise en charge.',
  'nurse.care.orientation': 'Pour une exposition réelle, contactez en présentiel le médecin du travail ou le référent médical désigné.',
  'nurse.care.recordsTitle': 'Mes événements enregistrés',
  'nurse.care.loadError': 'Impossible de charger vos éléments. Réessayez lorsque la base locale est disponible.',
  'nurse.care.empty': 'Aucun événement enregistré pour le moment.',
  'nurse.care.recorded': 'Événement personnel',
  'nurse.care.savedLocally': 'Enregistré localement',
  'nurse.care.draftAction': 'Reprendre dans la capture',
  'pdf.export.action': 'Exporter le résumé PDF',
  'pdf.export.generating': 'Génération locale du PDF...',
  'pdf.export.openingShare': 'Le PDF est prêt. Feuille de partage ouverte.',
  'pdf.export.success': 'PDF généré localement.',
  'pdf.export.error': 'Impossible de générer ou partager le PDF.',
  'pdf.export.unavailable': 'Le partage PDF n’est pas disponible sur cet appareil.',
  'care.followup.assigned': 'Un plan de suivi est assigné.',
  'care.followup.assignedAction': 'Voir le suivi disponible.',
  'care.followup.noPlanAction': 'Voir les informations de prise en charge disponibles.',
  'care.plan.confirmTitle': 'Créer le plan de suivi ?',
  'care.plan.confirmMessage': 'Le plan sera associé localement à cet incident synthétique.',
  'care.orientation.heading': 'Orientation médicale',
  'care.orientation.body': 'Contactez le médecin du travail ou le référent médical désigné pour une évaluation en personne.',
  'care.orientation.inPersonOnly': 'SANAD ne propose ni téléconsultation, ni choix automatique de traitement, ni interprétation clinique.',
  'pillarB.title': 'Préparer ma consultation',
  'pillarB.purpose': 'Préparez les informations utiles pour une consultation professionnelle, sans vous substituer au clinicien.',
  'pillarB.notClinicalDecision': 'SANAD organise votre préparation. Il ne pose aucun diagnostic, ne calcule aucun risque et ne choisit aucun traitement.',
  'pillarB.reviewTitle': 'Informations transférées depuis mon exposition',
  'pillarB.exposureType': 'Type d’exposition',
  'pillarB.exposureDate': 'Date ou période',
  'pillarB.bodyFluid': 'Liquide corporel',
  'pillarB.unknown': 'Inconnu',
  'pillarB.uncertain': 'Incertain',
  'pillarB.accept': 'Accepter le transfert',
  'pillarB.decline': 'Refuser le transfert',
  'pillarB.accepted': 'Transfert accepté après votre confirmation.',
  'pillarB.declineComplete': 'Transfert refusé. Aucun élément n’a été transféré.',
  'pillarB.unavailable': 'Les informations de préparation ne sont pas disponibles. Laissez ce contenu vide plutôt que d’inventer une réponse.',
  'pillarB.openPreparation': 'Préparer une consultation',
  'pillarB.questionsTitle': 'Mes questions pour le clinicien',
  'pillarB.questionPlaceholder': 'Question que je souhaite poser',
  'pillarB.addQuestion': 'Ajouter la question',
  'pillarB.userProvided': 'Votre information',
  'pillarB.clinicianTitle': 'Instructions fournies par le clinicien',
  'pillarB.clinicianDisclaimer': 'Ajoutez uniquement une information reçue explicitement du clinicien et attribuez-en la source.',
  'pillarB.clinicianProvided': 'Information du clinicien',
  'pillarB.attributionPlaceholder': 'Professionnel ou service ayant fourni l’information',
  'pillarB.instructionPlaceholder': 'Texte exactement reçu',
  'pillarB.addInstruction': 'Ajouter l’information',
  'pillarB.reset': 'Réinitialiser',
  'pillarB.leave': 'Quitter',
  'pillarB.percutaneous': 'Percutanée',
  'pillarB.mucocutaneous': 'Muco-cutanée',
  'pillarB.otherExposure': 'Autre',
  'pillarB.blood': 'Sang',
  'pillarB.potentialFluid': 'Liquide potentiellement infectieux',
  'care.consultation.heading': 'La consultation médicale a-t-elle eu lieu ?',
  'care.consultation.pending': 'En attente',
  'care.consultation.yes': 'Oui',
  'care.consultation.no': 'Non',
  'care.consultation.provenanceNurse': 'Confirmé par vous',
  'care.consultation.provenanceClinician': 'Confirmé par le médecin',
  'care.j0.heading': 'Statut de la sérologie de référence J0',
  'care.j0.pending': 'En attente',
  'care.j0.completed': 'Effectuée',
  'care.j0.notApplicable': 'Non requise selon le médecin',
  'care.j15.conditional': 'J15 est conditionnel et reste inactif sauf indication explicite du médecin selon le protocole approuvé.',
  'care.j15.indicated': 'J15 indiqué par le médecin',
  'care.followup.heading': 'Mon suivi',
  'care.followup.noPlan': 'Aucun plan de suivi n’a été attribué. Contactez votre référent médical en personne.',
  'care.followup.loadError': 'Impossible de charger le suivi local. Réessayez.',
  'care.followup.saved': 'Votre statut a été enregistré localement.',
  'care.followup.summaryTitle': 'Résumé graphique du suivi',
  'care.followup.timelineTitle': 'Chronologie du plan de suivi',
  'timeline.tone.success': 'Succès',
  'timeline.tone.info': 'Information',
  'timeline.tone.warning': 'Avertissement',
  'timeline.tone.neutral': 'Neutre',
  'care.followup.completedCount': 'Effectués',
  'care.followup.dueCount': 'À échéance',
  'care.followup.upcomingCount': 'À venir',
  'care.followup.pendingCount': 'En attente',
  'care.followup.noMilestones': 'Aucune échéance de suivi n’est définie dans ce plan.',
  'care.followup.dateUnknown': 'Date non renseignée',
  'care.followup.nextStep': 'Prochaine étape planifiée :',
  'care.followup.onDate': 'prévue le',
  'care.followup.overdue': 'à vérifier / échue depuis le',
  'care.followup.dateConfirm': '— date à confirmer par le clinicien',
  'care.followup.noRemainingStep': 'Aucune étape restante planifiée.',
  'care.dashboard.title': 'Vue d’ensemble du suivi',
  'care.dashboard.description': 'Les plans qui vous sont attribués.',
  'care.dashboard.assignedPlans': 'Plans attribués',
  'care.dashboard.attentionPlans': 'Plans à examiner',
  'care.dashboard.dueMilestones': 'Échéances arrivées',
  'care.dashboard.upcomingMilestones': 'Échéances à venir',
  'care.dashboard.completedMilestones': 'Étapes effectuées',
  'care.dashboard.pendingPlans': 'Plans incomplets',
  'care.dashboard.relevantPlans': 'Plans à examiner',
  'care.dashboard.openPlan': 'Ouvrir le plan',
  'care.dashboard.nextMilestone': 'Prochaine étape',
  'care.dashboard.noNextMilestone': 'Aucune prochaine étape définie',
  'care.dashboard.empty': 'Aucun plan de suivi ne vous est attribué.',
  'care.dashboard.unavailable': 'Impossible de charger le tableau de suivi local.',
  'care.milestone.J0': 'J0 — statut de référence',
  'care.milestone.J15': 'J15 — suivi conditionnel',
  'care.milestone.M1_5': 'M1,5 — suivi',
  'care.milestone.M3': 'M3 — suivi',
  'care.milestone.planned': 'Planifié',
  'care.milestone.completed': 'Effectué',
  'care.milestone.notApplicable': 'Non applicable',
  'care.milestone.deferred': 'Reporté',
  'care.reminder.title': 'Rappel de suivi',
  'care.reminder.upcoming_soon': 'Un élément de suivi approche.',
  'care.reminder.due_today': 'Un élément de suivi est prévu aujourd’hui.',
  'care.reminder.overdue': 'Un élément de suivi prévu est en retard. Contactez votre référent médical.',
  'care.reminder.backgroundNotice': 'Les rappels de suivi clinique sont indisponibles tant qu’un protocole approuvé n’a pas été vérifié.',
  'care.guidance.approved': 'Un protocole approuvé a été vérifié. Aucun nouveau calendrier clinique n’est enregistré dans cette version.',
  'care.guidance.awaitingApproval': 'Le protocole est en attente d’approbation. Aucun plan, calendrier ou rappel clinique ne peut être activé.',
  'care.guidance.unavailable': 'Les recommandations cliniques approuvées sont indisponibles. Aucune recommandation ni aucun calendrier ne sera affiché.',
  'care.guidance.noSchedule': 'Ce dossier ne contient pas de calendrier clinique approuvé disponible.',
  'care.clinician.queueTitle': 'Dossiers cliniques enregistrés (consultation uniquement)',
  'care.clinician.unassignedTitle': 'Événements enregistrés',
  'care.clinician.empty': 'Aucun suivi attribué ou événement en attente.',
  'care.clinician.assign': 'Créer un plan de suivi',
  'care.clinician.viewIncident': 'Consulter l’événement',
  'care.clinician.detailTitle': 'Plan de prise en charge',
  'care.clinician.incidentReference': 'Référence locale de l’événement',
  'care.clinician.activateJ15': 'Activer J15 selon le protocole approuvé',
  'care.clinician.disableJ15': 'Désactiver J15',
  'care.clinician.privateNote': 'Note clinique confidentielle — visible uniquement dans le mode médecin autorisé.',
  'care.clinician.savePlan': 'Enregistrer le plan localement',
  'care.clinician.actionError': 'Action impossible. Vérifiez le plan local et réessayez.',
  'care.clinician.planCreated': 'Plan de suivi enregistré localement.',
  'nurse.urgent.title': 'Premiers gestes immédiats',
  'nurse.urgent.reviewPending': 'Contenu en attente de validation médicale',
  'nurse.urgent.body': 'SANAD ne fournit pas de protocole clinique autonome.',
  'nurse.urgent.doNotSqueeze': 'Attention : ne pas faire saigner la plaie.',
  'nurse.urgent.pendingDisclaimer': 'SANAD ne prescrit pas, n’évalue pas le risque clinique et ne remplace pas une évaluation médicale immédiate. Les paramètres du minuteur et de l’antiseptique attendent la validation du protocole institutionnel par un médecin.',
  'nurse.urgent.wash': 'Laver soigneusement à l’eau et au savon.',
  'nurse.urgent.rinse': 'Rincer soigneusement.',
  'nurse.urgent.antiseptic': 'Antiseptique approuvé par un médecin — durée à confirmer selon le protocole institutionnel.',
  'nurse.urgent.completed': 'Effectué',
  'nurse.urgent.notCompleted': 'Non effectué',
  'nurse.urgent.timerTitle': 'Minuteur indicatif de 5 minutes',
  'nurse.urgent.timerDisclaimer': 'Le lien entre le minuteur et les étapes de soins reste à valider par le médecin référent. Ceci n’est pas une prescription.',
  'nurse.urgent.timerInterrupted': 'Minuteur interrompu lorsque l’application a quitté l’écran actif. Vérifiez le temps restant avant de reprendre.',
  'nurse.urgent.start': 'Démarrer',
  'nurse.urgent.pause': 'Pause',
  'nurse.urgent.reset': 'Réinitialiser',
  'nurse.urgent.contact': 'Pour toute exposition réelle, contactez rapidement un médecin du travail ou un référent médical en présentiel.',
  'incident.title': 'Enregistrer un AES',
  'incident.disclaimer': 'SANAD ne prescrit pas, n’évalue pas le risque clinique et ne remplace pas une évaluation médicale immédiate.',
  'incident.privacyNotice': 'N’inscrivez aucun nom, date de naissance, numéro CIN, téléphone ou numéro de dossier hospitalier, ni aucune autre donnée permettant d’identifier une personne.',
  'incident.date': 'Date exacte de l’exposition',
  'incident.dateLabel': 'Date de l’exposition',
  'incident.time': 'Heure exacte de l’exposition (HH:MM)',
  'incident.timeLabel': 'Heure de l’exposition',
  'incident.timePlaceholder': 'HH:MM',
  'incident.localTimePolicy': 'La date et l’heure sont conservées telles que saisies, avec le fuseau horaire local et son décalage. Aucun changement de jour UTC n’est appliqué.',
  'incident.invalidDate': 'Saisissez une date valide au format AAAA-MM-JJ.',
  'incident.invalidTime': 'Saisissez une heure valide au format HH:MM (24 heures).',
  'incident.exposureType': 'Type d’exposition',
  'incident.exposure.percutaneous': 'Percutanée',
  'incident.exposure.mucocutaneous': 'Mucocutanée',
  'incident.exposure.other': 'Autre',
  'incident.location': 'Localisation anatomique (configuration provisoire)',
  'incident.location.hand': 'Main',
  'incident.location.finger': 'Doigt',
  'incident.location.eye': 'Œil',
  'incident.location.mucousMembrane': 'Muqueuse',
  'incident.mechanism': 'Dispositif ou mécanisme',
  'incident.mechanism.hollowNeedle': 'Aiguille creuse',
  'incident.mechanism.sutureNeedle': 'Aiguille de suture',
  'incident.mechanism.scalpel': 'Scalpel',
  'incident.mechanism.otherSharp': 'Autre objet piquant ou tranchant',
  'incident.mechanism.splash': 'Projection',
  'incident.activity': 'Activité infirmière',
  'incident.activity.patientCare': 'Soins au patient',
  'incident.activity.specimenHandling': 'Manipulation d’échantillon',
  'incident.activity.deviceDisposal': 'Élimination du dispositif',
  'incident.activity.cleaning': 'Nettoyage',
  'incident.sourceContext': 'Contexte source non identifiant',
  'incident.bodyFluid': 'Liquide corporel',
  'incident.bodyFluid.blood': 'Sang',
  'incident.bodyFluid.potentiallyInfectious': 'Liquide biologique potentiellement infectieux',
  'incident.bodyFluid.unknown': 'Inconnu',
  'incident.pepNote': 'Note personnelle sur la prophylaxie post-exposition',
  'incident.pepNotePlaceholder': 'Votre note personnelle, sans interprétation clinique',
  'incident.personalLifecycle': 'État personnel',
  'incident.personalLifecycle.draft': 'Brouillon',
  'incident.personalLifecycle.recorded': 'Enregistré',
  'incident.personalLifecycle.under_follow_up': 'Sous suivi',
  'incident.personalLifecycle.closed': 'Clôturé',
  'incident.edit.action': 'Modifier le dossier personnel',
  'incident.edit.description': 'Revoir les champs autorisés de ce dossier.',
  'incident.closedEditBlocked': 'Ce dossier clôturé est archivé et ne peut plus être modifié.',
  'incident.source.notRecorded': 'Non renseigné',
  'incident.source.unknown': 'Inconnu',
  'incident.source.contextOnly': 'Contexte général uniquement',
  'incident.option.other': 'Autre',
  'incident.option.unknown': 'Inconnu',
  'incident.circumstances': 'Circonstances concises',
  'incident.circumstancesPlaceholder': 'Décrivez brièvement l’activité et les circonstances, sans identifiant personnel.',
  'incident.saving': 'Enregistrement local en cours…',
  'incident.draftSaved': 'Brouillon enregistré localement.',
  'incident.draft': 'Brouillon local',
  'incident.saveError': 'Enregistrement impossible. Vérifiez votre contexte et réessayez.',
  'incident.restoreError': 'Impossible de charger votre brouillon local pour le moment. Réessayez avant de poursuivre la saisie.',
  'incident.recordErrorDetail': 'L’incident n’a pas pu être enregistré comme dossier final local. Vos informations saisies restent conservées à l’écran ; vous pouvez réessayer.',
  'incident.draftFlushFailed': 'Impossible d’enregistrer les modifications du brouillon localement avant de quitter. Vos informations restent affichées à l’écran ; réessayez ou restez sur cette page.',
  'incident.save': 'Enregistrer l’incident',
  'incident.care': 'Ma prise en charge',
  'incident.savedLocally': 'Enregistré localement',
  'incident.datePrecision': 'Précision de la date',
  'incident.datePrecision.exact': 'Exacte',
  'incident.datePrecision.approximate': 'Approximative',
  'incident.datePrecision.unknown': 'Inconnue',
  'incident.dateStart': 'Date de début',
  'incident.dateEnd': 'Date de fin',
  'incident.dateUnknownRecorded': 'Date non renseignée — enregistrée comme inconnue',
  'incident.timePrecision': 'Précision de l’heure',
  'incident.timePrecision.exact': 'Exacte',
  'incident.timePrecision.approximate': 'Approximative',
  'incident.timePrecision.unknown': 'Inconnue',
  'incident.timeStart': 'Heure de début',
  'incident.timeEnd': 'Heure de fin',
  'incident.timeUnknownRecorded': 'Heure non renseignée — enregistrée comme inconnue',
  'incident.circumstancesCertainty': 'Connaissance des circonstances',
  'incident.circumstancesCertainty.known': 'Connues',
  'incident.circumstancesCertainty.partial': 'Partiellement connues',
  'incident.circumstancesCertainty.unknown': 'Inconnues',
  'incident.validationSummary': 'Vérifiez les champs indiqués avant de poursuivre.',
  'incident.dateRangeInvalid': 'La date de fin doit être postérieure ou égale à la date de début.',
  'incident.timeRangeInvalid': 'L’heure de fin doit être cohérente avec l’heure de début.',
  'incident.confirmation': 'Votre enregistrement personnel est stocké sur cet appareil. Aucune transmission à un service RH n’a lieu.',
  'incident.handoff.title': 'Transfert vers le suivi',
  'incident.handoff.description': 'Partager uniquement les trois données approuvées après votre confirmation.',
  'incident.handoff.confirmTitle': 'Confirmer le transfert vers le suivi',
  'incident.handoff.confirmMessage': 'Seuls le type d’exposition, la date et la catégorie de liquide corporel seront transmis.',
  'incident.handoff.accept': 'Accepter',
  'incident.handoff.decline': 'Refuser',
  'incident.handoff.accepted': 'Transfert confirmé.',
  'incident.handoff.unavailable': 'Le transfert n’a pas pu être créé.',
  'incident.delete.action': 'Supprimer définitivement',
  'incident.delete.description': 'Supprimer votre dossier personnel après avertissement.',
  'incident.delete.confirmTitle': 'Supprimer définitivement ce dossier ?',
  'incident.delete.confirmMessage': 'Cette action supprime le dossier personnel. Elle ne supprime pas automatiquement les informations cliniques indépendantes.',
  'incident.delete.confirmButton': 'Supprimer',
  'incident.delete.error': 'La suppression n’a pas pu être effectuée.',
  'incident.unavailableTitle': 'Enregistrement indisponible',
  'incident.unavailable': 'Cet enregistrement est introuvable ou inaccessible dans le contexte actuel. Retournez à vos éléments personnels ou réessayez.',
  'nurse.clinician.title': 'Mode Santé au Travail',
  'nurse.clinician.description': 'Espace de démonstration restreint aux dossiers et actions autorisés du professionnel de santé au travail.',
  'nurse.clinician.openQueue': 'Ouvrir la file de prise en charge',
  'nurse.clinician.queueDescription': 'Consulter les dossiers assignés et gérer les suivis autorisés.',
  'nurse.clinician.exit': 'Revenir au mode infirmier',
  'theme.dark': 'Sombre',
  'theme.light': 'Clair',
  'prevention.create.acknowledgement.confirm': 'Confirmer la présentation',
  'prevention.create.acknowledgement.inProgress': 'Confirmation en cours...',
  'prevention.create.acknowledgement.error': 'Erreur lors de la confirmation',
  'prevention.create.result.title': 'Action de prévention créée',
  'prevention.create.result.recovery': 'Récupération de l\'action créée',
  'prevention.create.uncertain': 'Création incertaine - statut en attente',
  'prevention.create.reconcileAbsent': 'Action non trouvée lors de la réconciliation',
  'prevention.create.reference': 'Référence',
  'prevention.create.reconcile': 'Réconcilier',
  'surveillance.filters.declarationCountLabel': 'Nombre de déclarations',
  'surveillance.status.empty': 'Aucune donnée de surveillance disponible',
  'app.name': 'SANAD',
  'app.loading': 'Chargement…',
  'app.back': 'Retour',
  'app.ok': 'OK',
  'progress.back': 'Retour',
  'progress.continue': 'Continuer',
  'progress.finish': 'Terminer',
  'progress.label': 'Progression',
  'progress.stepLabel': 'Étape {step} sur {total}',
  'progress.valueText': '{value} sur {max}, progression {percentage} %',
  'toast.close': 'Fermer',
  'toast.draftSaved': 'Brouillon enregistré',
  'toast.coordinationCreated': 'Coordination créée',
  'toast.followUpSaved': 'Événement de suivi enregistré',
  'toast.notificationsRead': 'Toutes les notifications ont été marquées comme lues',
  'toast.notificationsReadFailed': 'Impossible de mettre à jour les notifications',
  'app.offline': 'Hors ligne — Données locales disponibles',
  'db.initializing': 'Initialisation de la base de données…',
  'db.ready': 'Base de données prête',
  'db.error': 'Erreur de base de données',
  'db.retry': 'Réessayer',
  'app.retry': 'Réessayer',
  'sanad.accordion.expand': 'Développer',
  'sanad.accordion.collapse': 'Réduire',

  'nav.declarations': 'Déclarations AES',
  'nav.newDeclaration': 'Nouvelle déclaration',
  'nav.declarationDetails': 'Détails de la déclaration',
  'nav.back': 'Retour',

  'list.title': 'Mes déclarations',
  'list.empty': 'Aucune déclaration',
  'list.emptySubtitle': 'Appuyez sur le bouton ci-dessous pour créer votre première déclaration.',
  'list.newButton': 'Nouvelle déclaration',
  'list.refNumber': 'Référence',
  'list.refUnavailable': 'Référence indisponible',
  'list.incidentDate': 'Date de l\'incident',
  'list.status': 'Statut',

  'form.title.new': 'Nouvelle déclaration AES',
  'form.title.edit': 'Modifier le brouillon',
  'form.unauthorized': "Cette étape est réservée au professionnel ayant déclaré l'incident.",
  'form.incidentDate': 'Date et heure de l\'incident',
  'form.incidentDate.placeholder': 'AAAA-MM-JJ',
  'form.incidentType': 'Type d\'exposition',
  'form.incidentType.placeholder': 'Sélectionner le type d\'exposition',
  'form.incidentType.percutaneous': 'Accident percutané (piqûre / coupure)',
  'form.incidentType.percutaneous.desc': 'Piqûre d\'aiguille, coupure par bistouri ou effraction cutanée souillée',
  'form.incidentType.mucocutaneous': 'Projection muqueuse ou cutanée',
  'form.incidentType.mucocutaneous.desc': 'Projection de liquide biologique sur muqueuse (œil, bouche) ou peau lésée',
  'form.incidentType.other': 'Autre (préciser dans les circonstances)',
  'form.incidentType.other.desc': 'Autre situation d\'exposition professionnelle accidentelle au sang',
  'form.circumstances': 'Circonstances de l\'incident',
  'form.circumstances.placeholder': 'Décrivez les circonstances de l\'incident…',
  'form.exposureDescription': 'Nature de l\'exposition',
  'form.exposureDescription.placeholder': 'Décrivez la nature de l\'exposition…',
  'form.protectiveMeasures': 'Mesures de protection prises',
  'form.protectiveMeasures.placeholder': 'Indiquez les mesures prises…',
  'form.departmentCode': 'Service / unité',
  'form.departmentCode.placeholder': 'Code ou nom du service (optionnel)',
  'form.notes': 'Notes complémentaires',
  'form.notes.placeholder': 'Informations complémentaires…',
  'form.required': 'Obligatoire',
  'form.optional': 'Optionnel',
  'form.valid': 'Valide',
  'form.saveDraft': 'Enregistrer le brouillon',
  'form.submit': 'Soumettre la déclaration',
  'action.retry': 'Réessayer',
  'form.saving': 'Enregistrement…',
  'form.submitting': 'Soumission…',
  'form.savedDraft': 'Brouillon enregistré',
  'form.disclaimer': 'Cette déclaration est destinée à des fins de coordination. Elle ne constitue pas un avis médical.',
  'form.step.counter': 'Étape {step} sur 5',
  'form.step1.title': 'Informations Générales',
  'form.step1.subtitle': 'Date et lieu de survenue de l\'exposition accidentelle au sang.',
  'form.step2.title': 'Caractéristiques de l\'Exposition',
  'form.step2.subtitle': 'Sélectionnez la nature de l\'exposition professionnelle subie.',
  'form.step3.title': 'Circonstances de l\'Incident',
  'form.step3.subtitle': 'Décrivez le geste en cours, le matériel et la nature du contact.',
  'form.step4.title': 'Mesures de Protection',
  'form.step4.subtitle': 'Description des mesures prises suite à l\'exposition (champ libre).',
  'form.step4.advisory': 'Décrivez librement les mesures que vous avez effectivement prises après l’exposition.',
  'form.step5.title': 'Récapitulatif & Attestation',
  'form.step5.subtitle': 'Vérifiez l\'exactitude des informations avant transmission administrative.',
  'form.step.next': 'Continuer',
  'form.step.prev': 'Précédent',
  'keyboard.previous': 'Précédent',
  'keyboard.next': 'Suivant',
  'keyboard.done': 'Terminé',
  'keyboard.previousHint': 'Passe au champ précédent',
  'keyboard.nextHint': 'Passe au champ suivant',
  'keyboard.doneHint': 'Ferme le clavier',
  'form.autoSaved': 'Brouillon local',
  'form.autoSaveFailed': 'Échec de sauvegarde',
  'form.saveDraftError': 'Impossible d\'enregistrer le brouillon localement. Vos modifications restent conservées à l\'écran.',
  'form.authorizationErrorTitle': 'Action non autorisée',
  'form.submitDraftBeforeError': 'Impossible d\'enregistrer le brouillon localement avant la soumission. Aucune soumission n\'a été effectuée et vos saisies restent conservées à l\'écran ; vous pouvez réessayer.',
  'form.submitPersistenceError': 'La déclaration n\'a pas pu être enregistrée localement comme soumise. Vos saisies et votre brouillon restent conservés sur cet appareil ; vous pouvez réessayer.',
  'form.submitAlreadyRecorded': 'Ce brouillon ne peut plus être modifié ou soumis (statut modifié ou dossier introuvable). Revenez à la liste pour vérifier son état avant toute nouvelle saisie.',
  'declaration.loadErrorTitle': 'Chargement du dossier impossible',
  'declaration.loadErrorDetail': 'Ce dossier n\'a pas pu être ouvert depuis la base locale. Vos données enregistrées n\'ont pas été modifiées. Réessayez ou revenez en arrière.',
  'form.invalidExitTitle': 'Date à préciser',
  'form.invalidExitMessage': 'Corrigez la date ou conservez les informations saisies avant de quitter.',
  'draft.reentry': 'Brouillon repris — enregistré le',
  'form.summary.title': 'Synthèse de la Déclaration',
  'form.summary.collapse': 'Réduire le récapitulatif',
  'form.summary.expand': 'Développer le récapitulatif',
  'form.returnToReview': 'Retour au récapitulatif',
  'action.edit': 'Modifier',
  'form.departmentCode.notSpecified': 'Non précisé',
  'form.attestation.label': 'J\'atteste sur l\'honneur l\'exactitude des informations déclarées ci-dessus.',
  'form.attestation.subtitle': 'Cette attestation confirme l\'enregistrement local pour le suivi SST et administratif.',
  'form.attestation.required': 'Veuillez attester l\'exactitude des informations pour soumettre.',

  'validation.required': 'Ce champ est obligatoire',
  'validation.incidentDateRequired': 'La date de l\'incident est obligatoire',
  'validation.incidentTypeRequired': 'Le type d\'exposition est obligatoire',
  'validation.incidentDateInvalid': 'Date invalide. Veuillez saisir une date réelle au format YYYY-MM-DD.',

  'status.draft': 'Brouillon',
  'status.submitted': 'Soumise',
  'status.under_review': 'En révision',
  'status.correction_requested': 'Correction demandée',
  'status.resubmitted': 'Réponse transmise',
  'status.closed': 'Clôturée',

  'details.title': 'Déclaration',
  'details.refNumber': 'Numéro de référence',
  'details.status': 'Statut',
  'details.incidentDate': 'Date de l\'incident',
  'details.incidentType': 'Type d\'exposition',
  'details.circumstances': 'Circonstances',
  'details.exposureDescription': 'Nature de l\'exposition',
  'details.protectiveMeasures': 'Mesures de protection',
  'details.departmentCode': 'Service',
  'details.notes': 'Notes',
  'details.createdAt': 'Créée le',
  'details.submittedAt': 'Soumise le',
  'details.editDraft': 'Modifier le brouillon',
  'details.submitDeclaration': 'Soumettre',
  'details.notSet': 'Non renseigné',
  'details.readOnly': 'Cette déclaration a été soumise et ne peut plus être modifiée.',

  'confirm.title': 'Déclaration soumise',
  'confirm.subtitle': 'Votre déclaration a été enregistrée localement.',
  'confirm.refNumber': 'Référence :',
  'confirm.message': 'Votre déclaration a été soumise pour révision administrative. Conservez le numéro de référence pour le suivi.',
  'confirm.disclaimer': 'Note : cet enregistrement est local et n\'est pas envoyé automatiquement. Il n\'est pas juridiquement probant.',
  'confirm.backToList': 'Retour à mes déclarations',
  'confirm.openDeclaration': 'Ouvrir la déclaration',
  'confirm.openIncident': 'Ouvrir le dossier',
  'confirm.returnHome': 'Retour à l’accueil',
  'confirm.unavailableTitle': 'Déclaration indisponible',
  'confirm.unavailable': 'Cette déclaration est introuvable ou inaccessible dans le contexte actuel.',

  'error.generic': 'Une erreur s\'est produite',
  'error.saveFailed': 'Échec de l\'enregistrement',
  'error.submitFailed': 'Échec de la soumission',
  'error.loadFailed': 'Échec du chargement',

  'role.exposed_professional': 'Professionnel exposé',
  'role.admin_reviewer': 'Réviseur administratif',
  'role.oh_professional': 'Médecin du travail',
  'role.quality_staff': 'Personnel qualité',
  'role.tech_admin': 'Administrateur technique',

  // Phase 2C.3: Review queue & actions (FR)
  'nav.reviewQueue': 'File d\'attente administrative',
  'reviewQueue.title': 'Revue administrative AES',
  'reviewQueue.empty': 'Aucune déclaration en attente',
  'reviewQueue.emptySubtitle': 'Toutes les déclarations soumises ont été traitées ou aucune n\'est en attente.',
  'reviewQueue.filterAll': 'Toutes',
  'reviewQueue.filterSubmitted': 'Soumises',
  'reviewQueue.filterUnderReview': 'En cours d\'examen',
  'reviewQueue.reviewerBadge': 'Session de révision administrative',
  'reviewQueue.submittedAt': 'Soumise le :',
  'reviewQueue.declaredBy': 'Déclarant (synthétique) :',
  'reviewQueue.openReview': 'Examiner la déclaration',
  'reviewQueue.refresh': 'Actualiser',
  'reviewQueue.previousPage': 'Page précédente',
  'reviewQueue.nextPage': 'Page suivante',
  'reviewQueue.page': 'Page {page}',
  'review.title': 'Traitement administratif',
  'review.declarationRef': 'Déclaration :',
  'review.selectOutcome': 'Décision administrative :',
  'review.outcome.acknowledged': 'Déclaration accusée de réception',
  'review.outcome.acknowledgedDesc': 'Dossier administratif reçu, complet et consigné.',
  'review.outcome.transmission_verified': 'Transmission hiérarchique vérifiée',
  'review.outcome.transmission_verifiedDesc': 'Vérification de la chaîne de transmission et information de la médecine du travail.',
  'review.outcome.correction_requested': 'Demande de correction / complément',
  'review.outcome.correction_requestedDesc': 'Informations administratives incomplètes, retour vers le déclarant sans modifier l\'original.',
  'review.comments': 'Commentaires administratifs (optionnel)',
  'review.commentsPlaceholder': 'Notes administratives ou observations de transmission…',
  'review.correctionReason': 'Motif précis de la correction (obligatoire)',
  'review.correctionReasonPlaceholder': 'Précisez les éléments manquants ou à corriger par le déclarant…',
  'review.submitButton': 'Enregistrer la décision',
  'review.submitting': 'Enregistrement en cours…',
  'review.success': 'Décision administrative enregistrée avec succès.',
  'review.confirmTitle': 'Confirmer la décision',
  'review.confirmMessage': 'Êtes-vous sûr de vouloir enregistrer cette décision administrative ? Cette action sera consignée dans le journal d\'audit.',
  'review.confirmButton': 'Confirmer',
  'review.cancelButton': 'Annuler',
  'review.historyTitle': 'Historique des révisions',
  'review.noHistory': 'Aucune révision enregistrée pour cette déclaration.',
  'review.unauthorized': 'Accès réservé exclusivement au rôle réviseur administratif.',
  'review.notReviewable': "Cette déclaration n'est plus disponible pour une révision administrative.",
  'review.correctionReasonRequired': 'Le motif de correction est obligatoire lorsque vous demandez une correction.',
  'review.readOnlyNotice': 'Les déclarations soumises sont en lecture seule. La demande de correction consigne un motif sans altérer la déclaration originale.',

  // Phase 2C.3.1: Correction Response Workflow (FR)
  'reviewQueue.filterCorrectionRequested': 'En attente déclarant',
  'reviewQueue.filterResubmitted': 'Réponses reçues',
  'details.pendingCorrectionTitle': 'Demande de correction reçue',
  'details.pendingCorrectionAction': 'Répondre à la demande de correction',
  'correction.screenTitle': 'Réponse à la correction',
  'correction.requestHeader': 'Demande du réviseur administratif',
  'correction.reasonLabel': 'Motif de correction :',
  'correction.commentsLabel': 'Commentaires du réviseur :',
  'correction.demoContext': 'Données de démonstration synthétiques uniquement.',
  'correction.inputLabel': 'Votre réponse / précisions (obligatoire)',
  'correction.inputPlaceholder': 'Apportez ici les précisions ou compléments demandés…',
  'correction.characterCount': '{count} caractères',
  'correction.submitButton': 'Transmettre la réponse',
  'correction.submitting': 'Transmission en cours…',
  'correction.confirmTitle': 'Confirmer la transmission',
  'correction.confirmMessage': 'Voulez-vous transmettre cette réponse ? Votre déclaration sera transmise pour réexamen administratif.',
  'correction.successTitle': 'Réponse transmise',
  'correction.successMessage': 'Votre réponse a été enregistrée localement et le dossier est de nouveau en attente de réexamen.',
  'correction.unauthorized': 'Seul le déclarant propriétaire de ce dossier peut y répondre.',
  'correction.errorRequired': 'Veuillez saisir votre réponse avant de transmettre.',
  'correction.validationTitle': 'Réponse requise',
  'correction.loadErrorDetail': 'La demande de correction n\'a pas pu être chargée localement. Réessayez ou revenez aux détails du dossier.',
  'correction.saveErrorDetail': 'Votre réponse n\'a pas pu être enregistrée localement. Le texte saisi reste conservé à l\'écran ; la demande demeure en attente et vous pouvez réessayer.',
  'correction.alreadyResponded': 'Une réponse a déjà été enregistrée localement pour cette demande ou son statut a changé. Revenez aux détails du dossier pour vérifier.',
  'review.declarantResponseHeader': 'Dernière réponse du déclarant :',
  'review.rereviewButton': 'Enregistrer le réexamen',
  'reviewAction.declarationSummaryTitle': 'Résumé de la déclaration (Lecture seule)',
  'reviewAction.outcome.approvedEffect': 'Statut résultant : En cours d\'examen',
  'reviewAction.outcome.correctionEffect': 'Statut résultant : Demande de correction',
  'reviewAction.correctionReasonLabel': 'Motif : ',
  'reviewAction.commentsLabel': 'Notes : ',
  'reviewAction.unauthorizedNotice': 'Cette interface est réservée exclusivement aux réviseurs administratifs (admin_reviewer).',

  // Phase 2C.4: Occupational-health coordination (FR)
  'oh.nav.queue': "File de coordination santé au travail",
  'oh.nav.detail': "Détail de la coordination",
  'oh.nav.create': "Créer une coordination",
  'oh.queue.title': "File de coordination — Santé au travail",
  'oh.queue.empty': "Aucune coordination en attente",
  'oh.queue.emptySubtitle': "Il n'y a actuellement aucun dossier de coordination en attente d'action.",
  'oh.queue.reviewerBadge': "Session professionnelle de santé au travail (démo)",
  'oh.queue.reason': "Motif :",
  'oh.queue.openDetail': "Voir le détail",
  'oh.queue.refresh': "Actualiser",
  'oh.create.title': "Créer un enregistrement de coordination",
  'oh.create.reason': "Catégorie de coordination",
  'oh.create.disclaimer': "Ceci est un enregistrement de coordination local à des fins de démonstration. Il ne constitue pas une transmission officielle vers un service médical.",
  'oh.create.confirm': "Confirmer la création",
  'oh.create.confirmMessage': "Créer cet enregistrement de coordination de démonstration pour le dossier sélectionné ?",
  'oh.create.button': "Créer la coordination",
  'oh.create.submitting': "Création en cours…",
  'oh.create.success': "Enregistrement de coordination créé.",
  'oh.detail.title': "Détail de la coordination",
  'oh.detail.noReference': 'Référence indisponible',
  'oh.detail.status': "Statut",
  'oh.detail.acknowledge': "Prendre en charge",
  'oh.detail.complete': "Marquer le suivi comme terminé",
  'oh.detail.completeConfirm': "Confirmer la clôture",
  'oh.detail.completeConfirmMessage': "Marquer ce suivi de coordination comme terminé ? Cette action est irréversible.",
  'oh.detail.events': "Événements de suivi enregistrés",
  'oh.detail.noEvents': "Aucun événement de suivi enregistré pour le moment.",
  'oh.detail.addEvent': "Enregistrer un événement de suivi",
  'oh.detail.coordinator': "Initiateur :",
  'oh.detail.declRef': "Référence déclaration :",
  'oh.detail.reason': "Motif de coordination :",
  'oh.detail.acknowledgedBy': "Pris en charge par :",
  'oh.detail.completedBy': "Clôturé par :",
  'oh.detail.disclaimer': "PROTOTYPE DE DÉMONSTRATION — Cet enregistrement local n'est pas une transmission officielle. Il n'engage pas une prise en charge médicale ou institutionnelle.",
  'oh.event.title': "Enregistrer un événement de suivi",
  'oh.event.category': "Catégorie d'événement",
  'oh.event.date': "Date de l'événement",
  'oh.event.datePlaceholder': 'AAAA-MM-JJ',
  'datePicker.open': 'Ouvrir le calendrier',
  'datePicker.openHint': 'Choisir une date sans modifier la valeur avant confirmation.',
  'datePicker.manualEntryHint': 'Saisissez une date valide au format année-mois-jour.',
  'datePicker.previousMonth': 'Mois précédent',
  'datePicker.nextMonth': 'Mois suivant',
  'datePicker.noSelection': 'Aucune date sélectionnée',
  'datePicker.cancel': 'Annuler',
  'datePicker.confirm': 'Confirmer',
  'oh.event.note': "Note administrative (optionnel)",
  'oh.event.notePlaceholder': "Brève note de coordination non clinique…",
  'oh.event.submit': "Enregistrer l'événement",
  'oh.event.submitting': "Enregistrement…",
  'oh.event.leaveTitle': 'Quitter sans enregistrer ?',
  'oh.event.leaveMessage': 'Les modifications non enregistrées de cet événement seront perdues.',
  'oh.event.leaveCancel': 'Continuer',
  'oh.event.leaveConfirm': 'Quitter',
  'oh.status.pending_acknowledgement': "En attente de prise en charge",
  'oh.status.acknowledged': "Pris en charge",
  'oh.status.completed': "Suivi terminé",
  'oh.status.cancelled': "Annulé",
  'oh.reason.routine_followup': "Suivi de routine",
  'oh.reason.serology_monitoring': "Surveillance sérologique coordonnée",
  'oh.reason.specialized_evaluation': "Évaluation spécialisée coordonnée",
  'oh.reason.other_coordination': "Autre coordination administrative",
  'oh.event.contact_attempt_recorded': "Tentative de contact enregistrée",
  'oh.event.contact_established': "Contact établi",
  'oh.event.appointment_coordinated': "Rendez-vous coordonné",
  'oh.event.consultation_recorded': "Consultation enregistrée",
  'oh.event.follow_up_continued': "Suivi en cours",
  'oh.event.follow_up_completed': "Suivi marqué comme terminé",
  'oh.disclaimer.clinical': "Cet outil ne prend aucune décision clinique. Les actions de coordination sont enregistrées par un professionnel de santé au travail autorisé.",
  'oh.error.unauthorized': "Accès non autorisé à cette action de coordination.",
  'oh.error.alreadyActive': "Un enregistrement de coordination actif existe déjà pour ce dossier.",
  'oh.error.noDeclaration': "Déclaration introuvable.",
  'oh.decl.coordinationStatus': "Statut de coordination santé au travail :",
  'oh.decl.noActiveCoordination': "Aucune coordination de santé au travail active pour ce dossier.",
  'oh.decl.createCoordination': "Créer un enregistrement de coordination",
  // Phase 2E.1.6.1: OH Coordination UI Transformation (FR)
  'oh.queue.tabPending': "En attente",
  'oh.queue.tabAcknowledged': "Suivi en cours",
  'oh.queue.tabCompleted': "Suivi terminé",
  'oh.queue.emptyPending': "Aucune coordination en attente de prise en charge.",
  'oh.queue.emptyAcknowledged': "Aucune coordination en cours de suivi.",
  'oh.queue.emptyCompleted': "Aucun dossier de coordination terminé.",
  'oh.queue.totalRecords': "Total dossiers :",
  'oh.detail.acknowledgedStatus': "Pris en charge",
  'oh.detail.completedStatus': "Suivi clôturé",
  'oh.detail.createdAt': "Date d'initiation :",
  'oh.detail.updatedAt': "Dernière mise à jour :",
  'oh.detail.exposedNotice': "Ce volet résume l'état de la coordination santé au travail liée à votre déclaration.",
  'oh.detail.adminNotice': "Vue administrative en lecture seule de la coordination initiée pour cette déclaration.",
  'oh.detail.timelineTitle': "Historique des événements de suivi",
  'oh.detail.unauthorizedMessage': "Vous n'avez pas l'autorisation d'accéder aux détails de cette coordination.",
  'oh.event.dateInvalid': "Date invalide. Veuillez saisir une date réelle au format AAAA-MM-JJ.",
  'oh.event.charCount': "caractères",
  'oh.event.noteDescription': "Note administrative de traçabilité non clinique (300 caractères max).",
  'oh.create.reasonHelp': "Sélectionnez le motif administratif justifiant cette coordination :",
  'oh.create.disclaimerDetail': "Cette action enregistre une demande de coordination administrative interne. Elle ne remplace pas une prise en charge médicale d'urgence ou un protocole d'exposition au sang.",

  // Phase 2C.5: Surveillance Dashboard (FR)
  'surveillance.nav.title': "Tableau de bord de surveillance",
  'surveillance.title': "Surveillance & Suivi Agrégé AES",
  'surveillance.disclaimer': "DONNÉES DE DÉMONSTRATION SYNTHÉTIQUES — Ce tableau de bord présente des indicateurs agrégés à des fins de démonstration technique. Il ne représente pas des statistiques institutionnelles validées.",
  'surveillance.unauthorized': "Accès réservé exclusivement au personnel autorisé (Qualité, Administration RH, Santé au Travail).",
  'surveillance.unauthorizedDetails': "Ce rôle ne dispose pas des autorisations nécessaires pour accéder aux indicateurs agrégés de surveillance.",
  'surveillance.roleBadge': "Session Surveillance & Qualité (Démo)",
  'surveillance.filters.title': "Filtres de surveillance",
  'surveillance.filters.all': "Tous",
  'surveillance.filters.status': "Statut :",
  'surveillance.filters.exposure': "Type d'exposition :",
  'surveillance.filters.startDate': "Du : AAAA-MM-JJ",
  'surveillance.filters.endDate': "Au : AAAA-MM-JJ",
  'surveillance.filters.invalidDate': "Les dates doivent être valides et au format AAAA-MM-JJ. Les résultats affichés utilisent le dernier filtre valide.",
  'surveillance.filters.invalidDateRange': "La date de début doit précéder ou correspondre à la date de fin. Les résultats affichés utilisent le dernier filtre valide.",
  'surveillance.filters.clear': "Réinitialiser les filtres",
  'surveillance.overview.title': "Indicateurs Généraux",
  'surveillance.overview.total': "Total Déclarations",
  'surveillance.overview.draft': "Brouillons",
  'surveillance.overview.submitted': "Soumises",
  'surveillance.overview.underReview': "En revue",
  'surveillance.overview.correctionRequested': "Correction requise",
  'surveillance.overview.resubmitted': "Resoumises",
  'surveillance.overview.closed': "Clôturées",
  'surveillance.overview.activeOh': "Coordinations SST actives",
  'surveillance.overview.completedOh': "Suivis SST clôturés",
  'surveillance.temporal.title': "Évolution Temporelle des Déclarations",
  'surveillance.temporal.empty': "Aucune donnée temporelle sur la période sélectionnée.",
  'surveillance.exposure.title': "Répartition par Type d'Exposition",
  'surveillance.exposure.empty': "Aucune exposition enregistrée.",
  'surveillance.status.title': "Répartition par Statut de Déclaration",
  'surveillance.admin.title': "Indicateurs de Revue Administrative",
  'surveillance.admin.totalReviews': "Revues administratives totales",
  'surveillance.admin.correctionRequests': "Demandes de correction émises",
  'surveillance.admin.correctionResponses': "Réponses de correction reçues",
  'surveillance.admin.outcomes': "Décisions administratives",
  'surveillance.oh.title': "Indicateurs Santé au Travail",
  'surveillance.oh.status': "Statuts de coordination",
  'surveillance.oh.events': "Événements de suivi enregistrés par catégorie",

  // Phase 2C.6: Prevention & Corrective-Action Management (FR)
  'prevention.nav.title': "Prévention & CAPA",
  'prevention.title': "Prévention & Actions Correctives/Préventives",
  'prevention.disclaimer': "Prototype de démonstration — Données synthétiques uniquement. Ne représente pas de statistiques institutionnelles validées.",
  'prevention.provisional.disclaimer': "Catégories provisoires — validation institutionnelle requise avant tout usage officiel.",
  'prevention.unauthorized': "Accès réservé aux personnels autorisés (Qualité, Admin RH, Santé au Travail).",
  'prevention.overview.title': "Vue d'ensemble des Actions",
  'prevention.overview.total': "Total Actions",
  'prevention.overview.proposed': "Proposées",
  'prevention.overview.in_progress': "En cours",
  'prevention.overview.completed': "Clôturées",
  'prevention.overview.cancelled': "Annulées",
  'prevention.progress.title': "Achèvement des actions CAPA enregistrées",
  'prevention.progress.label': "Actions enregistrées achevées",
  'prevention.progress.subLabel': "Ne mesure pas l'efficacité institutionnelle",
  'progress.oh.completed': "Coordinations SST achevées",
  'prevention.overview.viewRegister': "Voir le Registre",
  'prevention.overview.newAction': "Nouvelle Action",
  'prevention.register.title': "Registre des Actions",
  'prevention.register.empty': "Aucune action enregistrée pour ces critères.",
  'prevention.register.filterStatus': "Statut",
  'prevention.register.filterType': "Type",
  'prevention.register.filterFactor': "Facteur",
  'prevention.register.clearFilters': "Effacer",
  'prevention.register.all': "Tous",
  'prevention.register.retry': "Réessayer",
  'prevention.register.viewDetails': "Voir les détails de l'action",
  'prevention.register.searchLabel': "Rechercher dans le registre",
  'prevention.register.searchPlaceholder': "Référence, titre, description ou date",
  'prevention.register.searchClear': "Effacer la recherche",
  'prevention.register.searchEmpty': "Aucune action ne correspond à votre recherche ou à vos filtres.",
  'prevention.register.previousPage': "Page précédente",
  'prevention.register.nextPage': "Page suivante",
  'prevention.register.page': "Page {page}",
  'prevention.create.title': "Nouvelle Action CAPA",
  'prevention.create.subtitle': "Formuler une mesure corrective ou préventive",
  'prevention.create.actionTitle': "Titre de la mesure *",
  'prevention.create.description': "Description détaillée *",
  'prevention.create.action_type': "Type de Mesure *",
  'prevention.create.corrective': "Corrective",
  'prevention.create.preventive': "Préventive",
  'prevention.create.factor.label': "Facteur Contributif (Provisoire)",
  'prevention.create.factor.none': "— Aucun facteur —",
  'prevention.create.factor.disclaimer': "Catégories provisoires — validation institutionnelle requise.",
  'prevention.create.rationale': "Justification *",
  'prevention.create.target_date': "Date Cible (optionnelle, YYYY-MM-DD)",
  'prevention.create.surveillance_reference': "Référence Surveillance (optionnelle)",
  'prevention.create.submit': "Enregistrer l'action",
  'prevention.create.submitting': "Enregistrement…",
  'prevention.create.success': "Action enregistrée avec succès.",
  'prevention.create.retry': "Réessayer",
  'prevention.create.error': "Impossible d'enregistrer l'action. Vos informations restent disponibles.",
  'prevention.create.denied': "Seul le personnel qualité peut créer des actions CAPA.",
  'prevention.create.validation.title': "Le titre doit comporter au moins 3 caractères.",
  'prevention.create.validation.description': "La description doit comporter au moins 5 caractères.",
  'prevention.create.validation.rationale': "La justification doit comporter au moins 5 caractères.",
  'prevention.create.validation.targetDate': "Date cible invalide. Veuillez saisir une date réelle au format YYYY-MM-DD.",
  'prevention.create.validation.surveillanceReference': "La référence doit être une observation agrégée, sans référence AES individuelle.",
  'prevention.create.placeholder.title': "Exemple : Dotation en collecteurs de sécurité",
  'prevention.create.placeholder.description': "Décrire la mesure proposée",
  'prevention.create.placeholder.rationale': "Justifier la mesure proposée",
  'prevention.create.placeholder.surveillanceReference': "Exemple : Observation T3-2026",
  'prevention.detail.title': "Détail de l'Action",
  'prevention.detail.subtitle': "Informations sur l'action et actions de cycle de vie autorisées",
  'prevention.detail.notFound': "Cette action CAPA est introuvable.",
  'prevention.detail.loadError': "Impossible de charger cette action. Réessayez.",
  'prevention.detail.retry': "Réessayer",
  'prevention.detail.actionInformation': "Informations sur la mesure",
  'prevention.detail.recordInformation': "Informations d'enregistrement",
  'prevention.detail.lifecycleActions': "Actions de cycle de vie",
  'prevention.detail.referenceCode': "Référence",
  'prevention.detail.status.proposed': "Proposée",
  'prevention.detail.status.in_progress': "En cours",
  'prevention.detail.status.completed': "Clôturée",
  'prevention.detail.status.cancelled': "Annulée",
  'prevention.detail.type.corrective': "Corrective",
  'prevention.detail.type.preventive': "Préventive",
  'prevention.detail.factor': "Facteur Contributif",
  'prevention.detail.rationale': "Justification",
  'prevention.detail.targetDate': "Date Cible",
  'prevention.detail.completedAt': "Clôturée le",
  'prevention.detail.completionNotes': "Note de Clôture",
  'prevention.detail.start_action': "Démarrer",
  'prevention.detail.complete_action': "Clôturer",
  'prevention.detail.cancel_action': "Annuler",
  'prevention.detail.completion_note_prompt': "Note de clôture requise (min. 3 caractères)",
  'prevention.detail.completionNoteLabel': "Note de clôture",
  'prevention.detail.cancelNoteLabel': "Note d'annulation (facultative)",
  'prevention.detail.cancelConfirmation': "Confirmer l'annulation de cette action ?",
  'prevention.detail.confirmCancellation': "Confirmer l'annulation",
  'prevention.detail.keepAction': "Conserver l'action",
  'prevention.detail.transitionError': "La mise à jour n'a pas pu être confirmée. Actualisez l'état avant de réessayer.",
  'prevention.detail.refreshRetry': "Actualiser l'état",
  'prevention.detail.validation.completionNote': "La note de clôture doit comporter au moins 3 caractères.",
  'prevention.detail.auditEmpty': "Aucun événement d'audit enregistré.",
  'prevention.detail.audit_history': "Historique des modifications",
  'prevention.detail.createdAt': "Créée le",
  'prevention.detail.updatedAt': "Mise à jour le",
  'prevention.factor.device_safety_design': "Conception dispositif sécurisé",
  'prevention.factor.procedure_compliance': "Conformité procédure",
  'prevention.factor.workload_fatigue': "Charge de travail / Fatigue",
  'prevention.factor.waste_disposal_container': "Conteneur élimination DASRI",
  'prevention.factor.protective_equipment': "Équipement de protection individuelle",
  'prevention.factor.training_supervision': "Formation / Supervision",
  'prevention.factor.environment_workspace': "Environnement / Poste de travail",
  'prevention.factor.other_factor': "Autre facteur",
  'prevention.factor.none': "Non spécifié",

  // Phase 2C.7: Unified Demonstration Workspace (FR)
  'workspace.tagline': "Plateforme intégrée de gestion des Accidents avec Exposition au Sang",
  'workspace.disclaimerTitle': "Prototype de Démonstration PFE — Données Synthétiques",
  'workspace.disclaimerText': "Ce prototype est conçu uniquement pour la soutenance PFE. Les données affichées sont synthétiques et générées localement. Aucune donnée patient ou hospitalière réelle n'est traitée. Les rôles et flux présentés sont simulés en mémoire locale.",
  'workspace.roleSelectorTitle': "Sélecteur de Rôle de Démonstration",
  'workspace.roleSelectorSubtitle': "Basculez entre les 5 rôles pour visualiser les parcours autorisés et les restrictions d'accès.",
  'workspace.roleDesc.exposed': "Déclaration immédiate d’un AES, consultation de ses déclarations, réponse aux demandes de correction administrative.",
  'workspace.roleDesc.admin': "Examen administratif, demande de correction, initiation de la coordination Santé au Travail, consultation CAPA.",
  'workspace.roleDesc.oh': "Prise en charge médico-professionnelle, suivi sérologique (VIH/VHB/VHC), événements de suivi, clôture SST.",
  'workspace.roleDesc.quality': "Surveillance épidémiologique dé-identifiée, consultation des indicateurs agrégés, pilotage du plan d’actions CAPA.",
  'workspace.roleDesc.tech': "Maintenance système, vérification du schéma SQLite et intégrité locale. Accès clinique et personnel strictement interdit.",
  'workspace.dashboard.title': 'Vue d’ensemble',
  'workspace.dashboard.loading': 'Chargement des données autorisées…',
  'workspace.dashboard.error': 'Les données du tableau de bord sont indisponibles. Réessayez.',
  'workspace.dashboard.retry': 'Réessayer',
  'workspace.dashboard.ownDeclarations': 'Déclarations de la liste récente',
  'workspace.dashboard.correctionRequests': 'Corrections dans la liste récente',
  'workspace.dashboard.loadedLimit': 'Derniers enregistrements chargés (maximum 100), pas un total global.',
  'workspace.dashboard.reviewItems': 'Éléments chargés dans la file de revue',
  'workspace.dashboard.activeCoordinations': 'Coordinations actives',
  'workspace.dashboard.activeCoordinationDetail': 'En attente de réception ou prises en charge.',
  'workspace.dashboard.surveillanceDeclarations': 'Déclarations agrégées',
  'workspace.dashboard.deidentifiedAggregate': 'Indicateur agrégé dé-identifié.',
  'workspace.dashboard.preventionActions': 'Actions de prévention',
  'workspace.dashboard.registeredActions': 'Actions du registre autorisé.',
  'workspace.dashboard.unreadNotifications': 'Notifications non lues',
  'workspace.dashboard.databaseEngine': 'Moteur de base de données',
  'workspace.dashboard.schemaVersion': 'Version du schéma',
  'workspace.dashboard.unavailable': 'Indisponible',
  'workspace.dashboard.nextAction': 'Prochaine étape',
  'workspace.dashboard.openDeclarations': 'Ouvrir mes déclarations',
  'workspace.dashboard.openCorrections': 'Consulter les demandes de correction',
  'workspace.dashboard.openReviewQueue': 'Ouvrir la file de revue',
  'workspace.dashboard.openOhQueue': 'Ouvrir le suivi Santé au Travail',
  'workspace.dashboard.openSurveillance': 'Ouvrir la surveillance agrégée',
  'workspace.correctionActionRequired': "Demande de correction en attente",
  'workspace.correctionActionDesc': "L'administrateur RH a requis une correction sur l'une de vos déclarations. Veuillez compléter les informations.",
  'workspace.permittedModulesTitle': "Modules Autorisés pour ce Rôle",
  'workspace.module.newDeclaration': "Déclarer un AES",
  'workspace.module.newDeclarationDesc': "Saisie pas-à-pas d’une déclaration d’accident avec exposition au sang",
  'workspace.module.myDeclarations': "Mes Déclarations",
  'workspace.module.myDeclarationsDesc': "Historique et statut de vos déclarations personnelles d'AES",
  'workspace.module.adminQueue': "File d'Attente Administrative",
  'workspace.module.adminQueueDesc': "Examen des déclarations soumises, validation ou demande de correction",
  'workspace.module.allDeclarations': "Registre Global des Déclarations",
  'workspace.module.allDeclarationsDesc': "Vue administrative d'ensemble de toutes les déclarations de l'établissement",
  'workspace.module.ohQueue': "File Santé au Travail (SST)",
  'workspace.module.ohQueueDesc': "Coordination médico-professionnelle et suivi sérologique des professionnels exposés",
  'workspace.module.surveillanceDashboard': "Tableau de Bord Épidémiologique",
  'workspace.module.surveillanceDashboardDesc': "Indicateurs agrégés dé-identifiés, tendances, types d'exposition et filtres",
  'workspace.module.preventionOverview': "Vue d'Ensemble Prévention & CAPA",
  'workspace.module.preventionOverviewDesc': "Indicateurs synthétiques d'actions préventives et correctives",
  'workspace.module.preventionRegister': "Registre des Actions CAPA",
  'workspace.module.preventionRegisterDesc': "Pilotage opérationnel, transitions d'état et clôture des actions",
  'workspace.module.preventionRegisterReadOnly': "Registre Prévention (Lecture Seule)",
  'workspace.module.preventionRegisterReadOnlyDesc': "Consultation du registre des actions sans droit de modification",
  'workspace.module.preventionCreate': "Créer une Action CAPA",
  'workspace.module.preventionCreateDesc': "Formuler une action corrective ou préventive suite à un constat d'amélioration",
  'workspace.notice.exposedRestrictions': "Cloisonnement : vous n'avez pas accès aux déclarations d'autres soignants, ni au tableau de bord qualité, ni à la gestion CAPA.",
  'workspace.notice.qualityRestrictions': "Protection de la vie privée : vous avez accès aux indicateurs agrégés dé-identifiés et au registre CAPA, mais aucun accès aux déclarations nominatives ni aux dossiers médicaux SST.",
  'workspace.notice.techRestrictions': "Cloisonnement strict : vous avez accès aux outils de diagnostic SQLite et d'intégrité technique, mais aucun accès aux données cliniques ou personnelles.",
  'workspace.tech.sqliteIntegrity': "Diagnostic SQLite Local",
  'workspace.tech.engine': 'Moteur',
  'workspace.tech.schemaVersion': "Version de Schéma",
  'workspace.tech.fkCheck': "Contrôle Clés Étrangères (PRAGMA foreign_key_check)",
  'workspace.tech.fkOk': "0 violation détectée",
  'workspace.badgePending': "en attente",
  'workspace.badgeActive': "actives",
  'workspace.badgeIncidents': "AES",
  'workspace.badgeActions': "actions",
  'workspace.scenarioTitle': "Scénario de Démonstration Guidé (PFE)",
  'workspace.scenarioSubtitle': "Suivez ces 6 étapes pour présenter le cycle de vie complet d'un AES devant le jury :",
  'workspace.step1.title': "1. Déclaration AES",
  'workspace.step1.desc': "Le soignant déclare un accident d'exposition au sang immédiatement après survenue.",
  'workspace.step2.title': "2. Examen Administratif",
  'workspace.step2.desc': "Le cadre ou RH examine la déclaration et valide ou demande des précisions.",
  'workspace.step3.title': "3. Correction Éventuelle",
  'workspace.step3.desc': "Le professionnel complète les informations requises sans altérer l'audit.",
  'workspace.step4.title': "4. Prise en Charge SST",
  'workspace.step4.desc': "La Santé au Travail assure la coordination confidentielle et le suivi sérologique.",
  'workspace.step5.title': "5. Surveillance Qualité",
  'workspace.step5.desc': "Le responsable qualité analyse les indicateurs épidémiologiques dé-identifiés.",
  'workspace.step6.title': "6. Plan d'Actions CAPA",
  'workspace.step6.desc': "Définition, suivi et clôture d'actions correctives pour prévenir la récidive.",
  'workspace.switchRole': "Basculer vers ce rôle",
  'workspace.activeRoleIndicator': "Rôle Actif",

  // ─── Phase 2D.1: Help Centre & Glossary ───

  // Help Sections (1 to 8)
  'help.link.newReport': "Créer un signalement",
  'help.link.myIncidents': "Mes incidents",
  'help.link.myCare': "Mes soins et suivis",
  'help.link.clinicianPlans': "Plans et suivis à examiner",
  'help.link.academy': "Ouvrir l'Académie",
  'help.link.search': "Rechercher dans l'Académie",
  'help.link.glossary': "Consulter le glossaire de l’Académie",
  'help.link.practice': "Pratiquer dans l'Académie",
  'help.link.favorites': "Mes favoris",
  'academy.favorites.title': "Mes favoris",
  'academy.favorites.back': "Retour à l'Académie",
  'academy.favorites.sessionNotice': "Les favoris restent sur cet appareil pendant la session en cours. Ils sont effacés à la réinitialisation de la session ou au redémarrage de l'application.",
  'academy.favorites.emptyTitle': "Aucun favori pour le moment",
  'academy.favorites.emptyDescription': "Ajoutez une leçon publiée ou un terme publié depuis l'Académie pour la retrouver ici.",
  'academy.favorites.add': "Ajouter aux favoris",
  'academy.favorites.remove': "Retirer des favoris",
  'academy.favorites.glossary': "Glossaire",
  'academy.favorites.homeShortcut': "Mes favoris",
  'help.section1.title': "1. SANAD en bref",
  'help.section1.content': "SANAD accompagne les infirmiers et les cliniciens autour de trois espaces : déclaration d'un AES, soins et suivi associés, et Académie indépendante pour apprendre.",
  'help.section2.title': "2. Créer un signalement",
  'help.section2.content': "Depuis l'accueil, choisissez « Créer un signalement » et renseignez les informations demandées sur l'événement. Suivez également les procédures de déclaration de votre établissement.",
  'help.section3.title': "3. Retrouver un incident",
  'help.section3.content': "Ouvrez « Mes incidents » pour consulter les dossiers disponibles et leur état. Les écrans accessibles dépendent de votre rôle et des données présentes sur cet appareil.",
  'help.section4.title': "4. Consulter les soins et suivis",
  'help.section4.content': "Lorsqu'un plan défini par un clinicien est associé à un dossier, l'espace Soins affiche les éléments et jalons enregistrés ainsi que leur état. Les informations saisies par l'infirmier ne remplacent ni ne modifient les décisions cliniques.",
  'help.section5.title': "5. Explorer l'Académie",
  'help.section5.content': "L'Académie est indépendante des dossiers d'incident. Parcourez les contenus disponibles et utilisez le mode Pratique comme activité d'apprentissage distincte.",
  'help.section6.title': "6. Recherche, glossaire et favoris",
  'help.section6.content': "Utilisez la recherche de l'Académie et le glossaire pour retrouver du contenu. « Mes favoris » conserve les leçons et termes publiés pendant la session en cours.",
  'help.section7.title': "7. Langue et apparence",
  'help.section7.content': "Dans Profil, choisissez le français, l'anglais ou l'arabe, ainsi que l'apparence système, claire ou sombre. L'interface arabe s'affiche de droite à gauche.",
  'help.section8.title': "8. Hors ligne, stockage et limites",
  'help.section8.content': "Cette aide fonctionne hors ligne. Les dossiers de l'application sont conservés localement sur l'appareil : cela ne constitue pas une sauvegarde serveur. SANAD ne remplace pas les procédures de l'établissement, les déclarations légales, une évaluation médicale ni les décisions du clinicien.",
  'help.lifecycle.title': "Visualisation statique du parcours AES",
  'help.lifecycle.declaration': "Processus de déclaration AES",
  'help.lifecycle.conditionalBranch': "Branche conditionnelle",
  'help.lifecycle.oh': "Coordination de Santé au Travail",
  'help.lifecycle.optionalIfApplicable': "Processus facultatif, si une coordination existe",
  'help.lifecycle.capa': "Prévention / CAPA",
  'help.lifecycle.independent': "Processus indépendant",
  'help.lifecycle.notLinear': "Ces processus sont liés, mais ne se suivent pas automatiquement.",
  'help.lifecycle.closedNoTransition': "Clôture : aucune autre transition",

  // Glossary Terms (1 to 14)
  'glossary.term1.term': "AES (Accident d'Exposition au Sang)",
  'glossary.term1.category': "Exposition",
  'glossary.term1.definition': "Tout contact accidentel avec du sang ou un liquide biologique contaminé par du sang, survenant par effraction cutanée (piqûre, coupure) ou projection sur une muqueuse ou une peau lésée.",
  'glossary.term2.term': "Exposition percutanée",
  'glossary.term2.category': "Exposition",
  'glossary.term2.definition': "Lésion pénétrante causée par une aiguille creuse, une lame de bistouri ou tout instrument médical piquant ou tranchant souillé de produit biologique.",
  'glossary.term3.term': "Exposition muqueuse",
  'glossary.term3.category': "Exposition",
  'glossary.term3.definition': "Contact accidentel par projection de liquide biologique sur les muqueuses oculaires (yeux) ou buccales du professionnel.",
  'glossary.term4.term': "Peau lésée",
  'glossary.term4.category': "Exposition",
  'glossary.term4.definition': "Zone cutanée présentant une effraction ou dermatose préexistante (plaie, excoriation, brûlure) entrée en contact avec un fluide biologique.",
  'glossary.term5.term': "Déclaration",
  'glossary.term5.category': "Déclaration",
  'glossary.term5.definition': "Enregistrement dématérialisé initial de l'exposition par le professionnel concerné, consignant les circonstances factuelles sans divulgation de données de patients.",
  'glossary.term6.term': "Revue administrative",
  'glossary.term6.category': "Administratif",
  'glossary.term6.definition': "Examen de conformité et de recevabilité opéré par un cadre ou gestionnaire RH pour acter la déclaration et orienter vers les structures adaptées.",
  'glossary.term7.term': "Coordination de Santé au Travail",
  'glossary.term7.category': "Santé au Travail",
  'glossary.term7.definition': "Dispositif d'accompagnement et de suivi médico-légal assuré par le service de Santé au Travail pour protéger le soignant.",
  'glossary.term8.term': "Sérologie",
  'glossary.term8.category': "Santé au Travail",
  'glossary.term8.definition': "Examens de biologie médicale (notamment VIH, VHB, VHC) réalisés dans le cadre du suivi médico-professionnel consécutif à une exposition. Cette application enregistre les jalons administratifs de ce suivi ; elle n'établit ni ne prescrit de calendrier d'examens.",
  'glossary.term9.term': "Surveillance épidémiologique",
  'glossary.term9.category': "Qualité & CAPA",
  'glossary.term9.definition': "Analyse systématique et agrégée des incidents déclarés pour identifier les tendances de risque et évaluer l'efficacité des mesures préventives.",
  'glossary.term10.term': "Dé-identification",
  'glossary.term10.category': "Qualité & CAPA",
  'glossary.term10.definition': "Principe de protection des données dissociant les indicateurs statistiques de toute référence directe ou indirecte à l'identité du soignant.",
  'glossary.term11.term': "Facteur contributif",
  'glossary.term11.category': "Qualité & CAPA",
  'glossary.term11.definition': "Élément organisationnel, matériel, humain ou environnemental ayant favorisé la survenue ou aggravé les conséquences d'un incident.",
  'glossary.term12.term': "CAPA (Actions Correctives et Préventives)",
  'glossary.term12.category': "Qualité & CAPA",
  'glossary.term12.definition': "Méthodologie qualité structurée visant à éliminer les causes profondes d'accidents récurrents et à empêcher leur répétition.",
  'glossary.term13.term': "Événement de suivi",
  'glossary.term13.category': "Santé au Travail",
  'glossary.term13.definition': "Jalon administratif ou médical horodaté consignant une étape franchie dans le cadre du suivi assuré par la Santé au Travail.",
  'glossary.term14.term': "Journal d'audit",
  'glossary.term14.category': "Administratif",
  'glossary.term14.definition': "Registre local chronologique des opérations du système, maintenu pendant la démonstration prototype. Ce registre peut être effacé lors d'une réinitialisation des données de démonstration.",

  // ─── Phase 2D.1: Demonstrator Profile & Settings ───
  'profile.title': "Profil & Réglages Démonstrateur",
  'profile.subtitle': "Gestion du compte synthétique actif, des préférences et du système",
  'profile.accountSection': "Compte de Démonstration Actif",
  'profile.roleSection': "Changer de Rôle Synthétique",
  'profile.permissionsSection': "Habilitations & Restrictions",
  'profile.authorizedCapabilities': "Fonctionnalités Autorisées",
  'profile.restrictedCapabilities': "Restrictions d'Accès Strictes",
  'profile.demoAccountNotice': "Compte de démonstration simulé en mémoire locale. Aucune session persistante ni mot de passe requis pour le prototype.",
  'profile.languageSection': "Langue de l'Application",
  'profile.languageSelectorTitle': "Sélectionner la langue active :",
  'profile.navigationSection': "Documentation & Ressources",
  'profile.helpCenterLink': "Aide et guide d'utilisation",
  'profile.glossaryLink': "Glossaire Terminologique AES",
  'profile.guidedTourLink': "Visite guidée et découverte",
  'profile.privacySection': "Confidentialité & Frontières Éthiques",
  'profile.privacyContent': "Ce prototype traite exclusivement des données synthétiques locales. Aucune donnée personnelle, médicale ou nominative réelle n'est enregistrée. Les données de surveillance présentées à la Qualité sont dé-identifiées dès leur conception.",
  'profile.aboutSection': "À Propos du Prototype",
  'profile.appNameLabel': "Application : SANAD",
  'profile.dbEngineLabel': "Base de données : SQLite (@op-engineering/op-sqlite)",
  'profile.maintenanceSection': "Maintenance Technique (tech_admin)",
  'profile.error.techAdminOnly': "Seul l'administrateur technique peut effectuer cette opération.",
  'profile.error.userIdMissing': "Impossible de réinitialiser sans le contexte du compte actif.",

  // Role capability items for profile
  'profile.cap.declare': "Déclarer un nouvel AES et enregistrer des brouillons",
  'profile.cap.myDeclarations': "Consulter l'état de ses propres déclarations",
  'profile.cap.respondCorrection': "Répondre aux demandes de précision administrative",
  'profile.cap.adminReview': "Instruire la file d'examen et consigner les revues administratives",
  'profile.cap.initiateOH': "Initier la coordination vers la Santé au Travail",
  'profile.cap.ohCoordination': "Prendre en charge les dossiers SST et gérer les jalons",
  'profile.cap.ohFollowUp': "Consigner les événements de suivi sérologique et clôturer",
  'profile.cap.surveillanceDashboard': "Consulter les indicateurs épidémiologiques dé-identifiés",
  'profile.cap.preventionRegister': "Consulter le registre des actions CAPA en lecture",
  'profile.cap.manageCapa': "Créer et piloter le cycle de vie des actions CAPA",
  'profile.cap.techMaintenance': "Vérifier le schéma SQLite et réinitialiser les données",
  'profile.restr.noSurveillance': "Accès interdit au tableau de bord épidémiologique",
  'profile.restr.noCapa': "Gestion des actions CAPA non autorisée",
  'profile.restr.noOtherDeclarations': "Consultation des déclarations d'autres soignants interdite",
  'profile.restr.noClinicalContent': "Accès au contenu clinique et personnel strictement interdit",
  'profile.restr.noAdminQueue': "Accès à la file de revue administrative interdit",
  'profile.restr.noIdentifiableData': "Accès aux identités individuelles des soignants refusé",

  // ─── Phase 2D.1: Secure Data Reset ───
  'reset.sectionTitle': "Réinitialisation des Données de Démonstration",
  'reset.sectionDesc': "Action de maintenance réservée à l'administrateur technique. Permet de purger les ajouts et de restaurer le scénario étalon complet.",
  'reset.buttonLabel': "Réinitialiser les données de démonstration",
  'reset.dialog1Title': "Réinitialiser les données ?",
  'reset.dialog1Message': "Cette opération supprimera l'ensemble des déclarations ajoutées, revues, suivis et actions créées pour restaurer le jeu de données étalon d'origine (4 déclarations, 5 actions CAPA). Cette action est irréversible.",
  'reset.dialog1Cancel': "Annuler",
  'reset.dialog1Continue': "Continuer…",
  'reset.dialog2Title': "Confirmation Définitive",
  'reset.dialog2Message': "Êtes-vous absolument certain de vouloir réinitialiser la base de données locale maintenant ?",
  'reset.dialog2Cancel': "Annuler",
  'reset.dialog2Confirm': "Confirmer la réinitialisation",
  'reset.inProgress': "Réinitialisation en cours…",
  'reset.successTitle': "Réinitialisation Réussie",
  'reset.successMessage': "Le scénario de démonstration a été restauré.",
  'reset.successDeclarationsCount': "Nombre de déclarations : {count}",
  'reset.successCapaCount': "Actions CAPA : {count}",
  'reset.successAuditReset': "Journal d'audit réinitialisé",
  'reset.errorTitle': "Échec de la Réinitialisation",
  'reset.errorMessage': "Une erreur est survenue lors de la réinitialisation transactionnelle :",

  // ─── Phase 2D.2: In-App Notifications (11 Canonical Events) ───
  'notification.declarationSubmitted.title': "Nouvelle déclaration soumise",
  'notification.declarationSubmitted.message': "La déclaration {reference} a été enregistrée et est en attente de revue administrative.",
  'notification.reviewCompleted.title': "Revue administrative finalisée",
  'notification.reviewCompleted.message': "La revue administrative de votre déclaration {reference} est terminée.",
  'notification.correctionRequested.title': "Demande de correction",
  'notification.correctionRequested.message': "Des précisions sont requises pour votre déclaration {reference}.",
  'notification.correctionSubmitted.title': "Réponse à la correction transmise",
  'notification.correctionSubmitted.message': "Le déclarant a transmis les éléments de correction pour le dossier {reference}.",
  'notification.ohCoordinationCreated.title': "Nouveau dossier SST à coordonner",
  'notification.ohCoordinationCreated.message': "Un nouveau dossier de coordination SST a été ouvert pour la déclaration {reference}.",
  'notification.ohCoordinationAcknowledged.title': "Prise en charge SST confirmée",
  'notification.ohCoordinationAcknowledged.message': "Le service de santé au travail a pris en charge votre dossier {reference}.",
  'notification.ohMilestoneRecorded.title': "Étape de suivi SST enregistrée",
  'notification.ohMilestoneRecorded.message': "Une nouvelle étape de suivi a été validée pour votre dossier {reference}.",
  'notification.ohCoordinationCompleted.title': "Suivi SST clôturé",
  'notification.ohCoordinationCompleted.message': "Le suivi de santé au travail pour votre déclaration {reference} est désormais clôturé.",
  'notification.capaCreated.title': "Action de prévention créée",
  'notification.capaCreated.message': "L'action de prévention {reference} a été enregistrée dans le registre CAPA.",
  'notification.capaStatusChanged.title': "Statut CAPA actualisé",
  'notification.capaStatusChanged.message': "Le statut de l'action de prévention {reference} a été mis à jour.",
  'notification.capaFinalized.title': "Action de prévention finalisée",
  'notification.capaFinalized.message': "L'action de prévention {reference} a été finalisée dans le registre CAPA.",
  'notification.localSettingsTitle': "Rappels locaux",
  'notification.localSettingsDescription': "Les rappels cliniques sont indisponibles tant qu’un protocole approuvé n’a pas été vérifié.",
  'notification.localSettingsHint': "Active ou désactive les rappels locaux sur cet appareil.",
  'notification.localEnabled': "Rappels locaux activés",
  'notification.localDisabled': "Rappels locaux désactivés",
  'notification.openSystemSettings': "Ouvrir les réglages système",
  'notification.permissionUnavailable': "Les notifications locales ne sont pas disponibles sur cet appareil ou dans cette version.",
  'notification.localReminderNeutral': "Rappel local",

  // ─── Phase 2D.2G: Notification Centre UI ───
  'notificationCentre.title': "Centre de notifications",
  'notificationCentre.empty': "Aucune notification",
  'notificationCentre.emptySubtitle': "Vous n'avez aucune notification pour le moment.",
  'notificationCentre.markAllRead': "Tout marquer comme lu",
  'notificationCentre.markAllReadConfirm': "Marquer toutes les notifications comme lues ?",
  'notificationCentre.confirm': "Confirmer",
  'notificationCentre.cancel': "Annuler",
  'notificationCentre.retry': "Réessayer",
  'notificationCentre.unread': "Non lu",
  'notificationCentre.read': "Lu",
  'notificationCentre.today': "Aujourd'hui",
  'notificationCentre.yesterday': "Hier",
  'notificationCentre.tapToOpen': "Appuyer pour ouvrir",
  'notificationCentre.errorLoad': "Impossible de charger les notifications.",
  'notificationCentre.errorNavigation': "Destination introuvable ou accès refusé.",
  'notificationCentre.errorStale': "Cette notification est peut-être obsolète ou vous n'y avez plus accès.",
  'notificationCentre.errorUnsupported': "Ce type de notification ne peut pas être ouvert.",
  'notificationCentre.unsupported': "Notification non prise en charge",
  'notificationCentre.techAdminRestricted': "Les administrateurs techniques n'ont pas accès aux notifications opérationnelles.",
  'notificationCentre.a11y.unreadBadge': "Notifications non lues",
  'notificationCentre.a11y.notificationItem': "Notification",
  'notificationCentre.a11y.markAllRead': "Marquer toutes les notifications comme lues",

  // ─── Phase 2E.1.2: Batch 2 Onboarding & Synthetic Demo Entry (FR) ───
  'splash.wordmark': 'SANAD',
  'splash.tagline': 'Déclarer. Suivre. Prévenir.',
  'splash.description': "Une solution dédiée à la déclaration, au suivi et à la prévention des accidents d'exposition au sang.",
  'splash.enter': 'Commencer',
  'splash.languageSelector': 'Choisir la langue',
  'splash.heroAccessibility': 'Illustration de prévention des AES : déclaration, protection, suivi et sensibilisation',
  'access.title': 'Accéder à SANAD',
  'access.subtitle': 'Choisissez votre mode d’accès.',
  'access.signIn': 'Se connecter',
  'access.demo': 'Mode démonstration',
  'access.signInNoticeTitle': 'Connexion indisponible',
  'access.signInNoticeBody': 'La connexion en ligne n’est pas activée dans ce prototype hors ligne. Aucune authentification réelle n’est disponible. Choisissez « Mode démonstration » pour continuer avec des rôles et des données synthétiques.',
  'access.academy': 'Académie',
  'academy.title': 'Académie SANAD',
  'academy.description': 'Apprentissage indépendant sur les accidents d’exposition au sang.',
  'academy.independentNotice': 'L’Académie est accessible librement, sans déclaration AES, plan de suivi ou participation à une étude.',
  'academy.practice.title': 'Mode pratique',
  'academy.practice.subtitle': 'Revoir les questions publiées sans évaluation ni pression.',
  'academy.practice.questionPosition': 'Question {current} sur {total}',
  'academy.practice.next': 'Question suivante',
  'academy.practice.finish': 'Terminer la pratique',
  'academy.practice.leave': 'Quitter la pratique',
  'academy.practice.restart': 'Recommencer une session',
  'academy.practice.reviewLesson': 'Revoir la leçon correspondante',
  'academy.practice.emptyTitle': 'Aucune question publiée disponible',
  'academy.practice.emptyBody': 'Le mode pratique attend des questions publiées, complètes et liées à une leçon accessible.',
  'academy.practice.finishedTitle': 'Session de pratique terminée',
  'academy.practice.finishedBody': 'Vous pouvez recommencer sans que cette participation modifie votre progression des leçons.',
  'academy.module.understand': 'Comprendre les AES',
  'academy.module.respond': 'Réagir immédiatement',
  'academy.module.consult': 'Consulter sans délai',
  'academy.module.followup': 'Comprendre le suivi',
  'academy.module.prevent': 'Prévenir les AES',
  'academy.unavailable': 'En préparation',
  'academy.glossary': 'Consulter le glossaire de l’Académie',
  'academy.glossary.title': 'Glossaire de l’Académie',
  'academy.glossary.searchLabel': 'Rechercher dans le glossaire de l’Académie',
  'academy.glossary.searchPlaceholder': 'Rechercher un terme ou un alias',
  'academy.glossary.clearSearch': 'Effacer la recherche',
  'academy.glossary.empty': 'Aucun terme publié n’est disponible pour le moment.',
  'academy.glossary.noResults': 'Aucun terme ne correspond à cette recherche.',
  'academy.glossary.openTerm': 'Lire la définition',
  'academy.glossary.unavailable': 'Ce terme publié est indisponible dans la langue sélectionnée.',
  'academy.glossary.aliases': 'Autres termes',
  'academy.glossary.abbreviations': 'Abréviations',
  'academy.glossary.sources': 'Sources de référence',
  'academy.glossary.relatedLessons': 'Leçons associées',
  'academy.lesson.glossaryTerms': 'Termes clés liés à cette leçon',
  'academy.glossary.visual.title': 'Illustration éducative',
  'academy.glossary.visualUnavailable': 'Cette illustration n’est pas disponible.',
  'academy.educationalAnimation.title': 'Séquence éducative',
  'academy.educationalAnimation.description': 'Explorez chaque étape à votre rythme.',
  'academy.educationalAnimation.visualUnavailable': 'Le visuel de cette étape n’est pas disponible.',
  'academy.educationalAnimation.unavailable': 'Cette séquence éducative n’est pas disponible.',
  'academy.educationalAnimation.step': 'Étape {current} sur {total}',
  'academy.educationalAnimation.previous': 'Étape précédente',
  'academy.educationalAnimation.next': 'Étape suivante',
  'academy.educationalAnimation.play': 'Animer ce mouvement',
  'academy.educationalAnimation.pause': 'Mettre en pause',
  'academy.educationalAnimation.resume': 'Reprendre le mouvement',
  'academy.educationalAnimation.replay': 'Rejouer depuis le début',
  'academy.educationalAnimation.reducedMotion': 'Le mouvement est réduit. Utilisez les commandes étape par étape.',
  'academy.educationalAnimation.manualPacing': 'La séquence ne passe pas automatiquement à l’étape suivante.',
  'academy.glossary.visual.ppe': 'Équipement de protection individuelle',
  'academy.glossary.visual.sharps': 'Conteneur pour objets tranchants',
  'academy.glossary.visual.routes': 'Principales voies d’exposition',
  'academy.glossary.visual.hygiene': 'Hygiène des mains',
  'academy.reference.type': 'Type de source',
  'academy.reference.type.guideline': 'Recommandation ou guide',
  'academy.reference.type.systematicReview': 'Revue systématique',
  'academy.reference.type.primaryStudy': 'Étude primaire',
  'academy.reference.type.policy': 'Politique ou document institutionnel',
  'academy.reference.type.technical': 'Documentation technique',
  'academy.reference.type.other': 'Autre source',
  'academy.reference.context': 'Contexte de référence',
  'academy.reference.limitations': 'Limites indiquées',
  'academy.reference.listed': 'Référence citée dans le contenu éducatif ; sa présence ne constitue pas une approbation clinique.',
  'academy.reference.external': 'Ouvrir la ressource externe',
  'academy.reference.externalOffline': 'Cette ressource externe nécessite une connexion Internet et ne sera pas téléchargée automatiquement.',
  'academy.reference.externalError': 'Impossible d’ouvrir cette ressource externe.',
  'academy.reference.localArtifact': 'Ressource locale mentionnée',
  'academy.reference.provenance': 'Provenance',
  'academy.reference.provenance.tunisianLaw': 'Législation tunisienne',
  'academy.reference.provenance.tunisianOfficialGuidance': 'Référentiel officiel tunisien',
  'academy.reference.provenance.internationalStandard': 'Norme internationale',
  'academy.reference.provenance.internationalOfficialGuidance': 'Recommandation officielle internationale',
  'academy.reference.provenance.peerReviewedResearch': 'Publication scientifique évaluée par les pairs',
  'academy.reference.provenance.professionalRecommendation': 'Recommandation professionnelle',
  'academy.reference.provenance.institutionalProcedure': 'Procédure institutionnelle',
  'academy.reference.provenance.educationalReference': 'Référence pédagogique',
  'academy.reference.provenance.unverified': 'Provenance non vérifiée',
  'academy.reference.jurisdiction': 'Portée géographique / juridique',
  'academy.reference.retrievalStatus': 'Statut de vérification',
  'academy.reference.retrieval.archivedLocalArtifact': 'Copie locale archivée',
  'academy.reference.retrieval.verifiedMetadataOnline': 'Métadonnées vérifiées en ligne',
  'academy.reference.retrieval.reportedUrlOnly': 'URL signalée sans texte intégral archivé',
  'academy.reference.retrieval.unverified': 'Non vérifiée',
  'academy.reference.retrievedAt': 'Consulté le',
  'academy.reference.undatedPrimaryArtifact': 'Date de publication absente sur le document source',
  'academy.reference.discrepancyUnresolved': 'Conflit bibliographique non résolu',
  'academy.reference.discrepancyTension': 'Note sur les métadonnées bibliographiques',
  'academy.reference.recordedValues': 'Valeurs enregistrées',
  'academy.reference.requiredEvidence': 'Vérification requise',
  'academy.references.title': 'Sources et preuves',
  'academy.references.subtitle': 'Provenance, contexte et limites des références publiées',
  'academy.references.boundaryNotice': 'Centre documentaire en lecture seule. Seules les références liées au contenu éducatif publié sont affichées ici. La présence d’une source n’équivaut ni à une validation clinique ni à un protocole local tunisien ; les guides cliniques en attente de revue médicale restent non publiés.',
  'academy.references.emptyTitle': 'Aucune référence publiée pour le moment',
  'academy.references.emptyBody': 'Les sources apparaîtront ici lorsque les leçons publiées y feront référence.',
  'academy.references.filterAll': 'Toutes',
  'academy.references.relatedLessons': 'Leçons publiées associées',
  'academy.references.claimLocators': 'Repères de traçabilité',
  'academy.progress.title': 'Ma progression d’apprentissage',
  'academy.progress.empty': 'Aucun module publié n’est disponible pour afficher la progression.',
  'academy.progress.privacyNotice': 'Cette progression reste disponible pendant la session actuelle de l’application, y compris lorsque vous changez d’écran. Elle est conservée uniquement en mémoire, n’est pas enregistrée pour une session ultérieure et sera effacée si vous la réinitialisez. Elle n’est liée à aucun compte, rôle ou donnée de recherche.',
  'academy.progress.moduleViewed': 'Module consulté',
  'academy.progress.moduleNotViewed': 'Module non consulté',
  'academy.progress.moduleCoverage': '{completed} leçons avec toutes les interactions terminées sur {total}',
  'academy.progress.lessonNotStarted': 'Non commencée',
  'academy.progress.lessonInProgress': 'En cours',
  'academy.progress.lessonCompleted': 'Toutes les interactions réussies',
  'academy.progress.lessonNeedsReview': 'À revoir après tentative',
  'academy.progress.lessonUngradedExplored': 'Participation explorée (sans notation)',
  'academy.progress.verifiedCardTitle': 'Interactions validées dans cette session',
  'academy.progress.verifiedCardLabel': 'Activités notées avec réponse correcte',
  'academy.progress.verifiedCardSubLabel': 'Ne mesure ni compétence clinique ni certification',
  'academy.progress.breakdownSummary': 'Réussites notées : {correct} · À revoir : {needsReview} · Explorées sans note : {ungraded}',
  'academy.progress.activityNotStarted': 'Non commencée',
  'academy.progress.activityAttempted': 'Tentative enregistrée',
  'academy.progress.activityCompleted': 'Interaction terminée',
  'academy.progress.activityCorrect': 'Interaction terminée · réponse correcte observée',
  'academy.progress.activityIncorrect': 'Tentative enregistrée · à revoir (réponse incorrecte observée)',
  'academy.progress.activityUngraded': 'Participation explorée · sans notation',
  'academy.progress.activityLabel': 'Activité {number}',
  'academy.progress.firstAttempt': '1re tentative : {outcome}',
  'academy.progress.retriesCount': 'Nouvelles tentatives : {count}',
  'academy.progress.hintViewed': 'Indice facultatif consulté',
  'academy.progress.outcomeCorrect': 'correcte',
  'academy.progress.outcomeIncorrect': 'incorrecte',
  'academy.progress.outcomeUngraded': 'sans notation',
  'academy.progress.reset': 'Effacer la progression de cette session',
  'academy.progress.resetTitle': 'Effacer la progression ?',
  'academy.progress.resetBody': 'Tous les indicateurs d’apprentissage temporaires et rappels de révision de cette session de l’application seront effacés.',
  'academy.progress.resetConfirm': 'Effacer',
  'academy.progress.cancel': 'Annuler',
  'academy.search.title': 'Rechercher dans l’Académie',
  'academy.search.inputLabel': 'Rechercher des ressources éducatives',
  'academy.search.placeholder': 'Sujet, leçon, terme…',
  'academy.search.clear': 'Effacer la recherche',
  'academy.search.prompt': 'Recherchez dans les modules, leçons, termes et références publiés.',
  'academy.search.noResults': 'Aucun résultat ne correspond à cette recherche.',
  'academy.search.noPublishedContent': 'Aucun contenu éducatif publié n’est disponible dans cette langue.',
  'academy.search.filter.all': 'Tout',
  'academy.search.noCategoryPublished': 'Aucun contenu publié dans la catégorie « {category} » pour le moment.',
  'academy.search.noCategoryResults': 'Aucun résultat dans « {category} » pour cette recherche.',
  'academy.search.categoryPrompt': 'Contenu publié dans « {category} » ({count}) :',
  'academy.search.type.module': 'Module',
  'academy.search.type.lesson': 'Leçon',
  'academy.search.type.glossary': 'Glossaire',
  'academy.search.type.reference': 'Référence',
  'academy.backToAccess': 'Retour à l’accès',
  'academy.empty.title': 'Les contenus de l’Académie sont en préparation',
  'academy.empty.body': 'Les modules d’apprentissage publiés apparaîtront ici lorsqu’ils seront prêts.',
  'academy.module.published': 'Publié',
  'academy.module.open': 'Ouvrir le module',
  'academy.module.noLessons': 'Aucune leçon publiée n’est disponible dans ce module pour le moment.',
  'academy.module.notFound': 'Ce module publié est introuvable.',
  'academy.lesson.open': 'Ouvrir la leçon',
  'academy.lesson.notFound': 'Cette leçon publiée est introuvable.',
  'academy.lesson.completed': 'Toutes les activités soumises',
  'academy.module.objectives': 'Objectifs du module',
  'academy.objective.notStarted': 'Non commencé',
  'academy.objective.inProgress': 'En cours',
  'academy.objective.completed': 'Terminé',
  'academy.objective.correctResponseObserved': 'Dernière réponse correcte (observation provisoire)',
  'academy.objective.dueForRevision': 'À réviser',
  'academy.preview.open': 'Ouvrir l’aperçu synthétique',
  'academy.preview.exit': 'Quitter l’aperçu',
  'academy.preview.label': 'Aperçu synthétique',
  'academy.preview.banner': 'Aperçu synthétique — ce parcours ne fait pas partie du catalogue publié.',
  'academy.dashboard.title': 'Mon apprentissage',
  'academy.dashboard.lessons': 'Leçons avec toutes les interactions terminées',
  'academy.dashboard.objectivesLatestResponseCorrect': 'Objectifs dont la dernière réponse était correcte',
  'academy.dashboard.continue': 'Continuer l’apprentissage',
  'academy.dashboard.revisionDue': '{count} objectif(s) à réviser',
  'academy.supplementary.title': 'Pratique complémentaire',
  'academy.supplementary.description': 'Exercice facultatif de récupération active, séparé du programme principal.',
  'academy.landing.curriculumTitle': 'Programme principal',
  'academy.landing.toolsTitle': 'Outils d’apprentissage',
  'academy.landing.toolsPreparingNote': 'Les autres outils apparaîtront ici dès que leurs contenus seront publiés.',
  'academy.landing.start': 'Commencer l’apprentissage',
  'academy.landing.corePendingNote': 'Les modules principaux sur les AES sont en attente de validation clinique et éditoriale ; les ressources publiées ci-dessous restent accessibles librement.',
  'academy.landing.allCompletedNote': 'Toutes les ressources actuellement publiées ont été parcourues pour cette session.',
  'academy.landing.openPracticeAction': 'S’entraîner sur les questions publiées',
  'academy.module.startLesson': 'Commencer : {lesson}',
  'academy.module.continueLesson': 'Poursuivre : {lesson}',
  'academy.module.completedSummary': 'Toutes les leçons de ce module ont été parcourues pour cette session.',
  'academy.lesson.completedSummary': 'Interactions terminées pour cette leçon dans cette session.',
  'academy.lesson.completedHint': 'Vous pouvez passer à l’étape suivante ou revenir au catalogue.',
  'academy.lesson.nextLesson': 'Leçon suivante : {lesson}',
  'academy.lesson.backToModule': 'Retour au module',
  'academy.lesson.backToRevision': 'Retour aux révisions',
  'academy.lesson.backToAcademy': 'Retour à l’Académie',
  'academy.lesson.estimatedRead': 'Environ {minutes} min',
  'academy.lesson.position': 'Leçon {current} sur {total}',
  'academy.lesson.revisionContext': 'Révision ciblée pour cet objectif',
  'academy.section.label.warning': 'Point de vigilance',
  'academy.section.label.summary': 'À retenir',
  'academy.section.label.reflection': 'Prenez un instant',
  'academy.section.label.source': 'Source et portée',
  'academy.session.reset': 'Réinitialiser la session',
  'academy.session.back': 'Étape précédente',
  'academy.session.forward': 'Étape suivante',
  'academy.session.orientation': 'Dans cette session',
  'academy.glossary.viewFullTerm': 'Ouvrir la fiche complète',
  'academy.revision.title': 'Révision',
  'academy.revision.subtitle': 'Reprendre les objectifs qui ont besoin d’un rappel.',
  'academy.revision.explanation': 'Ces rappels sont des invitations provisoires à revoir un objectif, fondées sur une réponse enregistrée ou un intervalle indicatif non validé. Ils ne signifient ni échec ni jugement sur vos capacités ou votre maîtrise ; une réponse enregistrée reste une observation, pas une preuve de maîtrise. La progression reste disponible pendant cette session de l’application, mais n’est pas enregistrée pour une session ultérieure.',
  'academy.revision.emptyTitle': 'Aucune révision à faire',
  'academy.revision.emptyBody': 'Aucun objectif ne nécessite actuellement une reprise.',
  'academy.revision.unavailable': 'Aucune activité adaptée n’est disponible pour cet objectif.',
  'academy.revision.reasonIncorrect': 'Une réponse précédente incorrecte peut rendre utile une nouvelle tentative ; cette invitation ne constitue pas un jugement.',
  'academy.revision.reasonWeak': 'Une réponse incorrecte précédente peut justifier une nouvelle tentative.',
  'academy.revision.reasonScheduled': 'Rappel provisoire selon un intervalle indicatif en mémoire de session (non conservé après fermeture et non validé pour mesurer la rétention).',
  'academy.revision.dueNow': 'Vous pouvez reprendre cet objectif',
  'academy.revision.scheduled': 'Prévue à une prochaine étape',
  'academy.revision.open': 'Ouvrir l’activité de révision',
  'academy.revision.upcomingTitle': 'Rappels provisoires dans cette session',
  'academy.revision.upcomingBody': 'Ces repères indicatifs existent uniquement en mémoire pendant cette session (rien n’est conservé après fermeture de l’application). Vous pouvez revoir un objectif dès maintenant pour vous entraîner sans modifier la session.',
  'academy.revision.reviewEarly': 'Revoir maintenant (hors échéance)',
  'academy.loading': 'Chargement du contenu de l’Académie…',
  'academy.loadError': 'Le contenu de l’Académie n’a pas pu être chargé. Réessayez.',
  'academy.retry': 'Réessayer',
  'academy.backToCatalogue': 'Retour au catalogue',
  'academy.minutes': 'min',
  'academy.activitiesUnavailable': 'Les activités de cette leçon ne sont pas encore disponibles.',
  'academy.activity.submit': 'Valider ma réponse',
  'academy.activity.retry': 'Réessayer',
  'academy.activity.showHint': 'Afficher l’indice',
  'academy.activity.hideHint': 'Masquer l’indice',
  'academy.activity.hintLabel': 'Indice facultatif',
  'academy.activity.correct': 'Réponse correcte.',
  'academy.activity.incorrect': 'Cette réponse ne correspond pas à la réponse attendue.',
  'academy.activity.expectedAnswer': 'Réponse attendue',
  'academy.feedback.answerSpecific': 'Explication de ce choix',
  'academy.feedback.outcome': 'Point clé',
  'academy.feedback.rationale': 'Pourquoi',
  'academy.feedback.answerExplanation': 'Pourquoi ce choix ne convient pas',
  'academy.feedback.takeaway': 'À retenir',
  'academy.feedback.boundary': 'Limite importante',
  'academy.feedback.nextStep': 'Étape suivante',
  'academy.activity.multiSelectHint': 'Sélectionnez toutes les réponses qui conviennent.',
  'academy.activity.selectExactly': 'Sélectionnez exactement {count} réponses.',
  'academy.activity.selectRange': 'Sélectionnez entre {minimum} et {maximum} réponses.',
  'academy.activity.moveUp': 'Monter',
  'academy.activity.moveDown': 'Descendre',
  'academy.activity.matchWith': 'Associer',
  'academy.activity.matchingOneToOne': 'Associez chaque élément à une réponse distincte.',
  'academy.activity.matchingReuseAllowed': 'Associez chaque élément à la réponse adaptée ; une même réponse peut être réutilisée.',
  'academy.activity.unavailable': 'Cette activité publiée n’est pas disponible dans la langue sélectionnée.',
  'academy.activity.scenarioUnavailable': 'Les activités de scénario ne sont pas encore prises en charge.',
  'academy.constructedRecall.responseLabel': 'Votre réponse, avec vos propres mots',
  'academy.constructedRecall.placeholder': 'Écrivez quelques mots, ou affichez le modèle sans répondre.',
  'academy.constructedRecall.privacy': 'Votre texte reste temporaire sur cet écran. Il n’est ni enregistré ni évalué.',
  'academy.constructedRecall.reveal': 'Afficher la réponse modèle',
  'academy.constructedRecall.modelAnswer': 'Réponse modèle',
  'academy.constructedRecall.comparisonLabel': 'Comment comparer',
  'academy.constructedRecall.reflectionLabel': 'Question de réflexion',
  'academy.constructedRecall.retry': 'Effacer et recommencer',
  'academy.scenario.instructions': 'Sélectionnez un choix, puis confirmez pour continuer.',
  'academy.scenario.step': 'Étape {step}',
  'academy.scenario.confirm': 'Confirmer le choix',
  'academy.scenario.complete': 'Scénario terminé.',
  'academy.scenario.review': 'Examiner le parcours',
  'academy.reader.disclaimer': 'Un contenu d’apprentissage ne certifie pas, à lui seul, une compétence clinique.',
  'academy.orchestrator.title': 'Suggestion facultative de prochaine étape',
  'academy.orchestrator.reason.next': 'Cette activité suit l’ordre pédagogique rédigé. Vous pouvez poursuivre la leçon autrement.',
  'academy.orchestrator.reason.incorrect': 'Une réponse antérieure à cet objectif a été incorrecte. Cette activité liée offre une autre occasion de revoir le contenu ; ce n’est pas un jugement.',
  'academy.orchestrator.reason.hint': 'Un indice facultatif a été consulté. Cette activité reste une possibilité de pratique ; l’usage d’un indice ne décrit pas votre niveau.',
  'academy.orchestrator.reason.ungraded': 'L’interaction précédente était une participation non notée. Cette activité poursuit la séquence rédigée.',
  'academy.orchestrator.reason.revision': 'Un rappel de révision provisoire est disponible pour cet objectif. Revoir cette activité est facultatif ; le calendrier n’est pas une mesure de rétention validée.',
  'academy.section.imageUnavailable': 'Cette image locale n’est pas disponible dans cette version.',
  'academy.section.objectiveUnavailable': 'Cet objectif publié est indisponible.',
  'academy.section.contentUnavailable': 'Ce contenu n’est pas disponible dans la langue sélectionnée.',
  'onboarding.lang.overline': 'LANGUE DU SYSTÈME',
  'onboarding.lang.title': 'Choisissez votre langue',
  'onboarding.lang.subtitle': 'Sélectionnez la langue d\'affichage du prototype hospitalier.',
  'onboarding.continue': 'Continuer',
  'onboarding.disclaimer.title': 'Avertissement — Prototype de Démonstration',
  'onboarding.disclaimer.badge': 'PROTOCOLE ACADÉMIQUE PFE',
  'onboarding.disclaimer.p1': '1. Ce logiciel est un prototype de recherche académique (PFE). Toutes les données, incidents, personnels et matricules sont 100 % synthétiques.',
  'onboarding.disclaimer.p2': '2. Aucune donnée médicale réelle n\'est stockée ni transmise. Le système fonctionne hors-ligne en base locale SQLite.',
  'onboarding.disclaimer.p3': '3. Cette application ne constitue pas un dispositif médical certifié et n\'effectue aucun triage clinique autonome ni prescription médicamenteuse.',
  'onboarding.disclaimer.p4': '4. Ce prototype ne remplace aucun dispositif de prise en charge d\'urgence. En cas d\'exposition réelle, appliquez les protocoles d\'urgence de votre établissement et consultez sans délai un service médical d\'urgence.',
  'onboarding.disclaimer.checkbox': 'J\'ai compris la nature académique du prototype et le caractère synthétique des données.',
  'onboarding.disclaimer.accept': 'Accepter et continuer',
  'onboarding.picker.title': 'Comptes de Démonstration',
  'onboarding.picker.subtitle': 'Sélectionnez un profil canonique pour explorer les parcours opérationnels et les frontières d\'accès.',
  'onboarding.picker.syntheticNotice': 'Comptes synthétiques locaux sans mot de passe. Les identifiants (ex: NURSE-001) sont des repères de démonstration pour les évaluateurs.',
  'onboarding.picker.enter': 'Accéder à l\'espace',
  'onboarding.picker.role1.code': 'NURSE-001',
  'onboarding.picker.role1.title': 'Professionnel de Santé Exposé',
  'onboarding.picker.role1.desc': 'Déclaration d\'incident AES et suivi de ses dossiers propres.',
  'onboarding.picker.role2.code': 'ADMIN-001',
  'onboarding.picker.role2.title': 'Encadrement & Direction des Soins',
  'onboarding.picker.role2.desc': 'Examen administratif, demande de correction et validation.',
  'onboarding.picker.role3.code': 'OCC-001',
  'onboarding.picker.role3.title': 'Santé au Travail (SST)',
  'onboarding.picker.role3.desc': 'Prise en charge et suivi administratif des dossiers de coordination post-exposition.',
  'onboarding.picker.role4.code': 'QUAL-001',
  'onboarding.picker.role4.title': 'Cellule Qualité & Risques',
  'onboarding.picker.role4.desc': 'Surveillance épidémiologique agrégée et actions correctives (CAPA).',
  'onboarding.picker.role5.code': 'ADMIN-TECH',
  'onboarding.picker.role5.title': 'Administration Technique',
  'onboarding.picker.role5.desc': 'Diagnostics du prototype et réinitialisation des données de démonstration.',

  // ─── Phase 2E.1.4.3: Batch 4 Declaration List & Details ───
  'list.filter.all': 'Toutes',
  'list.filter.draft': 'Brouillons',
  'list.filter.submitted': 'Soumises',
  'list.filter.under_review': 'En révision',
  'list.filter.closed': 'Clôturées',
  'list.searchLabel': 'Rechercher dans les déclarations',
  'list.searchPlaceholder': 'Référence, date ou type d’exposition',
  'list.searchClear': 'Effacer la recherche',
  'list.searchEmpty': 'Aucune déclaration ne correspond à cette recherche',
  'list.adminQueueShortcut': "File d'examen",
  'list.restrictedTitle': 'Accès restreint',
  'list.restrictedMessage': "Votre rôle ne vous autorise pas à accéder à la liste des déclarations.",
  'list.incidentType': "Type d'exposition",
  'list.title.admin': 'Toutes les déclarations',
  'details.tab.summary': 'Résumé',
  'details.tab.incident': 'Incident',
  'details.tab.measures': 'Mesures',
  'details.tab.status': 'Statut',
  'details.tab.followup': 'Suivi',
  'details.followup.noCoordination': 'Aucun suivi de santé au travail enregistré.',
  'details.followup.coordinationStatus': 'Statut du suivi',
  'details.followup.coordinationDate': 'Initié le',
  'details.followup.updatedAt': 'Mis à jour le',
  'details.followup.adminSummary': 'Résumé de coordination (administratif)',
  'details.followup.reason': 'Motif de coordination',
  'details.followup.acknowledgedAt': 'Pris en charge le',
  'details.followup.completedAt': 'Clôturé le',
  'details.restrictedAccess': 'Accès non autorisé',
  'details.notFound': 'Déclaration introuvable.',
  'details.reviewHistory': 'Historique des révisions',
  'details.reviewAction': "Réviser la déclaration",
  'details.createCoordination': 'Initier un suivi SST',
  'details.respondToCorrection': 'Répondre à la demande de correction',
  'details.correctionPending': 'Une correction est demandée pour cette déclaration.',
};

const en: TranslationMap = {
  // Extra keys
  'navigation.back': 'Back',
  'navigation.tab.home': 'Home',
  'navigation.tab.education': 'Education',
  'navigation.tab.report': 'Report an exposure',
  'navigation.tab.care': 'My care',
  'navigation.tab.declare': 'Report',
  'navigation.tab.followup': 'Follow-up',
  'navigation.tab.prevention': 'Prevention',
  'navigation.tab.profile': 'Profile',
  'navigation.tab.accessibility': 'Main navigation',
  'workspace.nav.title': 'SANAD Workspace',
  'role.accessDenied': 'This mode does not have access to this screen.',
  'profile.nurse.title': 'Profile',
  'profile.nurse.role': 'Nurse',
  'profile.nurse.clinicianMode': 'Occupational-health clinician mode',
  'profile.nurse.clinicianModeDescription': 'Restricted demonstration access to authorized care workflows.',
  'profile.nurse.privacyTitle': 'Privacy and local data',
  'profile.nurse.privacy': 'Personal records are limited to the local demonstration context. Do not enter real information in this prototype.',
  'nurse.profile.theme': 'Theme',
  'theme.appearance': 'Appearance',
  'theme.system': 'System',
  'biometric.settingsTitle': 'Biometric authentication',
  'biometric.settingsDescription': 'Use this device’s native authentication to lock SANAD when you return. This is off by default and depends on device hardware and enrolled authentication.',
  'biometric.settingsHint': 'Enable or disable biometric lock',
  'biometric.unavailableHint': 'Native authentication is unavailable on this device',
  'biometric.enabled': 'Enabled',
  'biometric.disabled': 'Disabled',
  'biometric.unavailable': 'Unavailable',
  'biometric.unavailableDescription': 'Biometric lock cannot be enabled because compatible hardware or an enrolled authentication method is unavailable.',
  'biometric.promptTitle': 'Unlock SANAD',
  'biometric.promptSubtitle': 'Use this device’s native authentication.',
  'biometric.cancel': 'Cancel',
  'biometric.lockTitle': 'SANAD is locked',
  'biometric.lockBody': 'Authenticate with the device system to continue.',
  'biometric.cancelled': 'Authentication cancelled. Retry or disable the lock.',
  'biometric.failed': 'Authentication was not recognized. Retry or disable the lock.',
  'biometric.lockout': 'The native method is temporarily locked. Retry later or disable the lock.',
  'biometric.retry': 'Retry',
  'biometric.disableAndContinue': 'Disable and continue',
  'nurse.profile.prototype': 'SANAD is an offline academic prototype. It does not replace medical consultation and provides no diagnosis or prescription.',
  'nurse.home.title': 'SANAD Home',
  'nurse.home.subtitle': 'Immediate guidance, learning resources, and personal follow-up.',
  'nurse.home.urgentTitle': 'Blood exposure? Urgent information',
  'nurse.home.urgentDescription': 'Content pending medical approval. Review available orientation.',
  'nurse.home.quickAccess': 'Quick access',
  'nurse.home.academySection': 'Independent Academy',
  'nurse.home.disclaimer': 'Clinical content requires medical approval. SANAD does not diagnose or prescribe treatment.',
  'nurse.home.newReport': 'New report',
  'nurse.home.newReportDescription': 'Open the AES declaration form.',
  'nurse.home.myIncidents': 'My incidents',
  'nurse.home.myIncidentsDescription': 'View recorded incidents.',
  'nurse.education.title': 'AES Education',
  'nurse.education.description': 'Choose between public SANAD Academy modules and the Help Centre for reporting and operational terms.',
  'nurse.education.reviewNotice': 'Clinical content and learning modules are awaiting review by a supervising physician.',
  'nurse.education.glossaryTitle': 'Help Centre & AES definitions',
  'nurse.education.glossaryDescription': 'Offline app guide and operational reporting definitions (separate from Academy lessons).',
  'nurse.education.academyTitle': 'SANAD Academy',
  'nurse.education.academyDescription': 'Structured learning modules, practice, and offline educational search.',
  'nurse.report.title': 'Report an exposure',
  'nurse.report.description': 'Access to urgent information never depends on completing a form.',
  'nurse.report.captureTitle': 'Record an event',
  'nurse.report.captureDescription': 'Record an AES offline in a personal space. Do not enter real information.',
  'nurse.care.title': 'My care',
  'nurse.care.description': 'Review your saved events and general care-orientation information.',
  'nurse.care.orientation': 'For a real exposure, contact an occupational-health physician or designated medical referent in person.',
  'nurse.care.recordsTitle': 'My recorded events',
  'nurse.care.loadError': 'Your items could not be loaded. Retry when the local database is available.',
  'nurse.care.empty': 'No events recorded yet.',
  'nurse.care.recorded': 'Personal event',
  'nurse.care.savedLocally': 'Saved locally',
  'nurse.care.draftAction': 'Resume in capture',
  'pdf.export.action': 'Export PDF summary',
  'pdf.export.generating': 'Generating PDF locally...',
  'pdf.export.openingShare': 'The PDF is ready. Share sheet opened.',
  'pdf.export.success': 'PDF generated locally.',
  'pdf.export.error': 'The PDF could not be generated or shared.',
  'pdf.export.unavailable': 'PDF sharing is unavailable on this device.',
  'care.followup.assigned': 'A follow-up plan is assigned.',
  'care.followup.assignedAction': 'View available follow-up.',
  'care.followup.noPlanAction': 'View available care information.',
  'care.plan.confirmTitle': 'Create follow-up plan?',
  'care.plan.confirmMessage': 'The plan will be associated locally with this synthetic incident.',
  'care.orientation.heading': 'Medical orientation',
  'care.orientation.body': 'Contact the occupational-health physician or designated medical referent for an in-person evaluation.',
  'care.orientation.inPersonOnly': 'SANAD does not provide teleconsultation, automated treatment selection, or clinical interpretation.',
  'pillarB.title': 'Prepare my consultation',
  'pillarB.purpose': 'Prepare useful information for professional consultation without replacing the clinician.',
  'pillarB.notClinicalDecision': 'SANAD organizes preparation only. It does not diagnose, calculate risk, or select treatment.',
  'pillarB.reviewTitle': 'Information transferred from my exposure',
  'pillarB.exposureType': 'Exposure type',
  'pillarB.exposureDate': 'Date or period',
  'pillarB.bodyFluid': 'Body fluid',
  'pillarB.unknown': 'Unknown',
  'pillarB.uncertain': 'Uncertain',
  'pillarB.accept': 'Accept transfer',
  'pillarB.decline': 'Decline transfer',
  'pillarB.accepted': 'Transfer accepted after your confirmation.',
  'pillarB.declineComplete': 'Transfer declined. No information was transferred.',
  'pillarB.unavailable': 'Preparation information is unavailable. Leave this empty rather than inventing an answer.',
  'pillarB.openPreparation': 'Prepare a consultation',
  'pillarB.questionsTitle': 'My questions for the clinician',
  'pillarB.questionPlaceholder': 'Question I want to ask',
  'pillarB.addQuestion': 'Add question',
  'pillarB.userProvided': 'Your information',
  'pillarB.clinicianTitle': 'Clinician-provided instructions',
  'pillarB.clinicianDisclaimer': 'Add only information explicitly received from a clinician and attribute its source.',
  'pillarB.clinicianProvided': 'Clinician information',
  'pillarB.attributionPlaceholder': 'Professional or service that provided it',
  'pillarB.instructionPlaceholder': 'Text exactly received',
  'pillarB.addInstruction': 'Add information',
  'pillarB.reset': 'Reset',
  'pillarB.leave': 'Leave',
  'pillarB.percutaneous': 'Percutaneous',
  'pillarB.mucocutaneous': 'Mucocutaneous',
  'pillarB.otherExposure': 'Other',
  'pillarB.blood': 'Blood',
  'pillarB.potentialFluid': 'Potentially infectious body fluid',
  'care.consultation.heading': 'Did the medical consultation take place?',
  'care.consultation.pending': 'Pending',
  'care.consultation.yes': 'Yes',
  'care.consultation.no': 'No',
  'care.consultation.provenanceNurse': 'Confirmed by you',
  'care.consultation.provenanceClinician': 'Confirmed by clinician',
  'care.j0.heading': 'J0 baseline serology status',
  'care.j0.pending': 'Pending',
  'care.j0.completed': 'Completed',
  'care.j0.notApplicable': 'Not required per clinician',
  'care.j15.conditional': 'J15 is conditional and remains inactive unless the clinician explicitly indicates it under the approved protocol.',
  'care.j15.indicated': 'J15 indicated by clinician',
  'care.followup.heading': 'My follow-up',
  'care.followup.noPlan': 'No follow-up plan has been assigned. Contact your medical referent in person.',
  'care.followup.loadError': 'Local follow-up could not be loaded. Please retry.',
  'care.followup.saved': 'Your status was saved locally.',
  'care.followup.summaryTitle': 'Graphical follow-up summary',
  'care.followup.timelineTitle': 'Follow-up plan timeline',
  'timeline.tone.success': 'Success',
  'timeline.tone.info': 'Info',
  'timeline.tone.warning': 'Warning',
  'timeline.tone.neutral': 'Neutral',
  'care.followup.completedCount': 'Completed',
  'care.followup.dueCount': 'Due',
  'care.followup.upcomingCount': 'Upcoming',
  'care.followup.pendingCount': 'Pending',
  'care.followup.noMilestones': 'No follow-up date is defined in this plan.',
  'care.followup.dateUnknown': 'Date not set',
  'care.followup.nextStep': 'Next planned step:',
  'care.followup.onDate': 'planned for',
  'care.followup.overdue': 'due since',
  'care.followup.dateConfirm': '— clinician confirmation of the date is pending',
  'care.followup.noRemainingStep': 'No remaining planned step.',
  'care.dashboard.title': 'Follow-up overview',
  'care.dashboard.description': 'Care plans assigned to you.',
  'care.dashboard.assignedPlans': 'Assigned plans',
  'care.dashboard.attentionPlans': 'Plans requiring review',
  'care.dashboard.dueMilestones': 'Due milestones',
  'care.dashboard.upcomingMilestones': 'Upcoming milestones',
  'care.dashboard.completedMilestones': 'Completed milestones',
  'care.dashboard.pendingPlans': 'Incomplete plans',
  'care.dashboard.relevantPlans': 'Plans to review',
  'care.dashboard.openPlan': 'Open plan',
  'care.dashboard.nextMilestone': 'Next milestone',
  'care.dashboard.noNextMilestone': 'No next milestone is defined',
  'care.dashboard.empty': 'No follow-up plan is assigned to you.',
  'care.dashboard.unavailable': 'The local follow-up dashboard could not be loaded.',
  'care.milestone.J0': 'J0 — baseline status',
  'care.milestone.J15': 'J15 — conditional follow-up',
  'care.milestone.M1_5': 'M1.5 — follow-up',
  'care.milestone.M3': 'M3 — follow-up',
  'care.milestone.planned': 'Planned',
  'care.milestone.completed': 'Completed',
  'care.milestone.notApplicable': 'Not applicable',
  'care.milestone.deferred': 'Deferred',
  'care.reminder.title': 'Follow-up reminder',
  'care.reminder.upcoming_soon': 'A follow-up item is coming up.',
  'care.reminder.due_today': 'A follow-up item is due today.',
  'care.reminder.overdue': 'A planned follow-up item is overdue. Contact your medical referent.',
  'care.reminder.backgroundNotice': 'Clinical follow-up reminders are unavailable until an approved protocol has been verified.',
  'care.guidance.approved': 'An approved protocol has been verified. This version does not persist new clinical schedules.',
  'care.guidance.awaitingApproval': 'The protocol is awaiting approval. No clinical plan, schedule, or reminder can be activated.',
  'care.guidance.unavailable': 'Approved clinical guidance is unavailable. No recommendation or schedule will be shown.',
  'care.guidance.noSchedule': 'This record has no available approved clinical schedule.',
  'care.clinician.queueTitle': 'Recorded clinical records (read-only)',
  'care.clinician.unassignedTitle': 'Recorded events',
  'care.clinician.empty': 'No assigned follow-up or waiting events.',
  'care.clinician.assign': 'Create follow-up plan',
  'care.clinician.viewIncident': 'View incident',
  'care.clinician.detailTitle': 'Care plan',
  'care.clinician.incidentReference': 'Local event reference',
  'care.clinician.activateJ15': 'Activate J15 under the approved protocol',
  'care.clinician.disableJ15': 'Deactivate J15',
  'care.clinician.privateNote': 'Confidential clinical note — visible only in authorized clinician mode.',
  'care.clinician.savePlan': 'Save plan locally',
  'care.clinician.actionError': 'Action could not be completed. Check the local plan and retry.',
  'care.clinician.planCreated': 'Follow-up plan saved locally.',
  'nurse.urgent.title': 'Immediate first steps',
  'nurse.urgent.reviewPending': 'Content pending medical approval',
  'nurse.urgent.body': 'SANAD does not provide an autonomous clinical protocol.',
  'nurse.urgent.doNotSqueeze': 'Warning: do not squeeze or make the wound bleed.',
  'nurse.urgent.pendingDisclaimer': 'SANAD does not prescribe, score clinical risk, or replace immediate medical evaluation. Timer and antiseptic settings await physician approval of the institutional protocol.',
  'nurse.urgent.wash': 'Wash thoroughly with soap and water.',
  'nurse.urgent.rinse': 'Rinse thoroughly.',
  'nurse.urgent.antiseptic': 'Physician-approved antiseptic — duration to be confirmed by institutional protocol.',
  'nurse.urgent.completed': 'Completed',
  'nurse.urgent.notCompleted': 'Not completed',
  'nurse.urgent.timerTitle': 'Indicative 5-minute timer',
  'nurse.urgent.timerDisclaimer': 'The relationship between this timer and care steps is pending supervising-physician approval. This is not a prescription.',
  'nurse.urgent.timerInterrupted': 'Timer paused when the app left the active screen. Check the remaining time before resuming.',
  'nurse.urgent.start': 'Start',
  'nurse.urgent.pause': 'Pause',
  'nurse.urgent.reset': 'Reset',
  'nurse.urgent.contact': 'For any real exposure, promptly contact an occupational-health physician or designated medical referent in person.',
  'incident.title': 'Record an AES incident',
  'incident.disclaimer': 'SANAD does not prescribe, score clinical risk, or replace immediate medical evaluation.',
  'incident.privacyNotice': 'Do not enter names, dates of birth, national ID numbers, phone numbers, hospital record numbers, or any other information that could identify a person.',
  'incident.date': 'Exact exposure date',
  'incident.dateLabel': 'Exposure date',
  'incident.time': 'Exact exposure time (HH:MM)',
  'incident.timeLabel': 'Exposure time',
  'incident.timePlaceholder': 'HH:MM',
  'incident.localTimePolicy': 'Date and time are stored exactly as entered, with the local time zone and offset. No UTC day shift is applied.',
  'incident.invalidDate': 'Enter a valid date in YYYY-MM-DD format.',
  'incident.invalidTime': 'Enter a valid time in 24-hour HH:MM format.',
  'incident.exposureType': 'Exposure type',
  'incident.exposure.percutaneous': 'Percutaneous',
  'incident.exposure.mucocutaneous': 'Mucocutaneous',
  'incident.exposure.other': 'Other',
  'incident.location': 'Anatomical location (provisional configuration)',
  'incident.location.hand': 'Hand',
  'incident.location.finger': 'Finger',
  'incident.location.eye': 'Eye',
  'incident.location.mucousMembrane': 'Mucous membrane',
  'incident.mechanism': 'Device or mechanism',
  'incident.mechanism.hollowNeedle': 'Hollow-bore needle',
  'incident.mechanism.sutureNeedle': 'Suture needle',
  'incident.mechanism.scalpel': 'Scalpel',
  'incident.mechanism.otherSharp': 'Other sharp object',
  'incident.mechanism.splash': 'Splash',
  'incident.activity': 'Nursing activity',
  'incident.activity.patientCare': 'Patient care',
  'incident.activity.specimenHandling': 'Specimen handling',
  'incident.activity.deviceDisposal': 'Device disposal',
  'incident.activity.cleaning': 'Cleaning',
  'incident.sourceContext': 'Non-identifying source context',
  'incident.bodyFluid': 'Body fluid',
  'incident.bodyFluid.blood': 'Blood',
  'incident.bodyFluid.potentiallyInfectious': 'Potentially infectious body fluid',
  'incident.bodyFluid.unknown': 'Unknown',
  'incident.pepNote': 'Personal post-exposure prophylaxis note',
  'incident.pepNotePlaceholder': 'Your personal note, not clinical interpretation',
  'incident.personalLifecycle': 'Personal status',
  'incident.personalLifecycle.draft': 'Draft',
  'incident.personalLifecycle.recorded': 'Recorded',
  'incident.personalLifecycle.under_follow_up': 'Under follow-up',
  'incident.personalLifecycle.closed': 'Closed',
  'incident.edit.action': 'Edit personal record',
  'incident.edit.description': 'Review the authorized fields in this record.',
  'incident.closedEditBlocked': 'This closed record is archived and can no longer be edited.',
  'incident.source.notRecorded': 'Not recorded',
  'incident.source.unknown': 'Unknown',
  'incident.source.contextOnly': 'General context only',
  'incident.option.other': 'Other',
  'incident.option.unknown': 'Unknown',
  'incident.circumstances': 'Brief circumstances',
  'incident.circumstancesPlaceholder': 'Briefly describe the activity and circumstances without personal identifiers.',
  'incident.saving': 'Saving locally…',
  'incident.draftSaved': 'Draft saved locally.',
  'incident.draft': 'Local draft',
  'incident.saveError': 'Could not save. Check your context and try again.',
  'incident.restoreError': 'Unable to load your local draft right now. Please retry before continuing entry.',
  'incident.recordErrorDetail': 'The incident could not be saved as a final local record. Your entered details remain preserved on screen; you can try again.',
  'incident.draftFlushFailed': 'Unable to save your draft changes locally before leaving. Your entered details remain on screen; please retry or stay on this screen.',
  'incident.save': 'Save incident',
  'incident.care': 'My care',
  'incident.savedLocally': 'Saved locally',
  'incident.datePrecision': 'Date precision',
  'incident.datePrecision.exact': 'Exact',
  'incident.datePrecision.approximate': 'Approximate',
  'incident.datePrecision.unknown': 'Unknown',
  'incident.dateStart': 'Start date',
  'incident.dateEnd': 'End date',
  'incident.dateUnknownRecorded': 'Date not specified — recorded as unknown',
  'incident.timePrecision': 'Time precision',
  'incident.timePrecision.exact': 'Exact',
  'incident.timePrecision.approximate': 'Approximate',
  'incident.timePrecision.unknown': 'Unknown',
  'incident.timeStart': 'Start time',
  'incident.timeEnd': 'End time',
  'incident.timeUnknownRecorded': 'Time not specified — recorded as unknown',
  'incident.circumstancesCertainty': 'Circumstances knowledge',
  'incident.circumstancesCertainty.known': 'Known',
  'incident.circumstancesCertainty.partial': 'Partly known',
  'incident.circumstancesCertainty.unknown': 'Unknown',
  'incident.validationSummary': 'Review the highlighted fields before continuing.',
  'incident.dateRangeInvalid': 'The end date must be equal to or later than the start date.',
  'incident.timeRangeInvalid': 'The end time must be coherent with the start time.',
  'incident.confirmation': 'Your personal record is stored on this device. No HR transmission takes place.',
  'incident.handoff.title': 'Transfer to follow-up',
  'incident.handoff.description': 'Share only the three approved fields after your confirmation.',
  'incident.handoff.confirmTitle': 'Confirm follow-up handoff',
  'incident.handoff.confirmMessage': 'Only exposure type, exposure date, and body-fluid category will be passed.',
  'incident.handoff.accept': 'Accept',
  'incident.handoff.decline': 'Decline',
  'incident.handoff.accepted': 'Handoff confirmed.',
  'incident.handoff.unavailable': 'The handoff could not be created.',
  'incident.delete.action': 'Delete permanently',
  'incident.delete.description': 'Delete your personal record after warning.',
  'incident.delete.confirmTitle': 'Permanently delete this record?',
  'incident.delete.confirmMessage': 'This deletes the personal record. It does not automatically delete independent clinician information.',
  'incident.delete.confirmButton': 'Delete',
  'incident.delete.error': 'The record could not be deleted.',
  'incident.unavailableTitle': 'Record unavailable',
  'incident.unavailable': 'This record cannot be found or accessed in the current context. Return to your personal records or try again.',
  'nurse.clinician.title': 'Occupational Health Mode',
  'nurse.clinician.description': 'Restricted demonstration space for authorized occupational-health cases and actions.',
  'nurse.clinician.openQueue': 'Open care queue',
  'nurse.clinician.queueDescription': 'View assigned cases and manage authorized follow-up.',
  'nurse.clinician.exit': 'Return to nurse mode',
  'theme.dark': 'Dark',
  'theme.light': 'Light',
  'prevention.create.acknowledgement.confirm': 'Confirm presentation',
  'prevention.create.acknowledgement.inProgress': 'Confirming presentation...',
  'prevention.create.acknowledgement.error': 'Error confirming presentation',
  'prevention.create.result.title': 'Prevention action created',
  'prevention.create.result.recovery': 'Recovery of created action',
  'prevention.create.uncertain': 'Uncertain creation - status pending',
  'prevention.create.reconcileAbsent': 'Action not found during reconciliation',
  'prevention.create.reference': 'Reference',
  'prevention.create.reconcile': 'Reconcile',
  'surveillance.filters.declarationCountLabel': 'Declaration count',
  'surveillance.status.empty': 'No surveillance data available',
  'app.name': 'SANAD',
  'app.loading': 'Loading…',
  'app.back': 'Back',
  'app.ok': 'OK',
  'progress.back': 'Back',
  'progress.continue': 'Continue',
  'progress.finish': 'Finish',
  'progress.label': 'Progress',
  'progress.stepLabel': 'Step {step} of {total}',
  'progress.valueText': '{value} of {max}, {percentage}% complete',
  'toast.close': 'Close',
  'toast.draftSaved': 'Draft saved',
  'toast.coordinationCreated': 'Coordination created',
  'toast.followUpSaved': 'Follow-up event saved',
  'toast.notificationsRead': 'All notifications marked as read',
  'toast.notificationsReadFailed': 'Could not update notifications',
  'app.offline': 'Offline — Local data available',
  'db.initializing': 'Initializing database…',
  'db.ready': 'Database ready',
  'db.error': 'Database error',
  'db.retry': 'Retry',
  'app.retry': 'Retry',
  'sanad.accordion.expand': 'Expand',
  'sanad.accordion.collapse': 'Collapse',

  'nav.declarations': 'AES Declarations',
  'nav.newDeclaration': 'New Declaration',
  'nav.declarationDetails': 'Declaration Details',
  'nav.back': 'Back',

  'list.title': 'My Declarations',
  'list.empty': 'No declarations',
  'list.emptySubtitle': 'Tap the button below to create your first declaration.',
  'list.newButton': 'New Declaration',
  'list.refNumber': 'Reference',
  'list.refUnavailable': 'Reference unavailable',
  'list.incidentDate': 'Incident Date',
  'list.status': 'Status',

  'form.title.new': 'New AES Declaration',
  'form.title.edit': 'Edit Draft',
  'form.unauthorized': 'Only the reporting professional can use this screen.',
  'form.incidentDate': 'Incident Date and Time',
  'form.incidentDate.placeholder': 'YYYY-MM-DD',
  'form.incidentType': 'Type of Exposure',
  'form.incidentType.placeholder': 'Select exposure type',
  'form.incidentType.percutaneous': 'Percutaneous accident (needlestick / cut)',
  'form.incidentType.percutaneous.desc': 'Needlestick injury, surgical blade cut, or contaminated cutaneous puncture',
  'form.incidentType.mucocutaneous': 'Mucocutaneous or cutaneous splash',
  'form.incidentType.mucocutaneous.desc': 'Splash of biological fluid onto mucous membrane (eye, mouth) or non-intact skin',
  'form.incidentType.other': 'Other (describe in circumstances)',
  'form.incidentType.other.desc': 'Other accidental occupational blood or bodily fluid exposure event',
  'form.circumstances': 'Circumstances of the Incident',
  'form.circumstances.placeholder': 'Describe the circumstances of the incident…',
  'form.exposureDescription': 'Nature of Exposure',
  'form.exposureDescription.placeholder': 'Describe the nature of the exposure…',
  'form.protectiveMeasures': 'Protective Measures Taken',
  'form.protectiveMeasures.placeholder': 'Indicate the measures taken…',
  'form.departmentCode': 'Department / Unit',
  'form.departmentCode.placeholder': 'Department code or name (optional)',
  'form.notes': 'Additional Notes',
  'form.notes.placeholder': 'Additional information…',
  'form.required': 'Required',
  'form.optional': 'Optional',
  'form.valid': 'Valid',
  'form.saveDraft': 'Save Draft',
  'form.submit': 'Submit Declaration',
  'action.retry': 'Retry',
  'form.saving': 'Saving…',
  'form.submitting': 'Submitting…',
  'form.savedDraft': 'Draft saved',
  'form.disclaimer': 'This declaration is for coordination purposes only. It does not constitute medical advice.',
  'form.step.counter': 'Step {step} of 5',
  'form.step1.title': 'General Information',
  'form.step1.subtitle': 'Date and location of the accidental blood exposure incident.',
  'form.step2.title': 'Exposure Characteristics',
  'form.step2.subtitle': 'Select the nature of the occupational exposure sustained.',
  'form.step3.title': 'Incident Circumstances',
  'form.step3.subtitle': 'Describe the procedure in progress, device involved, and nature of contact.',
  'form.step4.title': 'Protective Measures',
  'form.step4.subtitle': 'Description of measures taken following the exposure (free text).',
  'form.step4.advisory': 'Describe freely any measures you actually took following the exposure.',
  'form.step5.title': 'Summary & Attestation',
  'form.step5.subtitle': 'Review information accuracy before administrative transmission.',
  'form.step.next': 'Continue',
  'form.step.prev': 'Previous',
  'keyboard.previous': 'Previous',
  'keyboard.next': 'Next',
  'keyboard.done': 'Done',
  'keyboard.previousHint': 'Moves focus to the previous field',
  'keyboard.nextHint': 'Moves focus to the next field',
  'keyboard.doneHint': 'Closes the keyboard',
  'form.autoSaved': 'Saved locally',
  'form.autoSaveFailed': 'Save failed',
  'form.saveDraftError': 'Unable to save draft locally. Your changes remain preserved on screen.',
  'form.authorizationErrorTitle': 'Action unavailable',
  'form.submitDraftBeforeError': 'Unable to save your local draft before submitting. No submission occurred and your entries remain on screen; you can try again.',
  'form.submitPersistenceError': 'The declaration could not be recorded locally as submitted. Your entries and draft remain preserved on this device; you can safely try again.',
  'form.submitAlreadyRecorded': 'This draft can no longer be edited or submitted (its status changed or it is unavailable). Return to the list to verify its status before entering a new one.',
  'declaration.loadErrorTitle': 'Unable to load record',
  'declaration.loadErrorDetail': 'This record could not be opened from the local database. Your saved data was not modified. Retry or go back.',
  'form.invalidExitTitle': 'Date needs correction',
  'form.invalidExitMessage': 'Correct the date or keep the entered information before leaving.',
  'draft.reentry': 'Draft resumed — saved on',
  'form.summary.title': 'Declaration Summary',
  'form.summary.collapse': 'Collapse summary',
  'form.summary.expand': 'Expand summary',
  'form.returnToReview': 'Return to Summary',
  'action.edit': 'Edit',
  'form.departmentCode.notSpecified': 'Not specified',
  'form.attestation.label': 'I certify on my honor the accuracy of the information provided above.',
  'form.attestation.subtitle': 'This attestation confirms local recording for OHS and administrative follow-up.',
  'form.attestation.required': 'Please certify the accuracy of the information to submit.',

  'validation.required': 'This field is required',
  'validation.incidentDateRequired': 'Incident date is required',
  'validation.incidentTypeRequired': 'Exposure type is required',
  'validation.incidentDateInvalid': 'Invalid date. Enter a real calendar date in YYYY-MM-DD format.',

  'status.draft': 'Draft',
  'status.submitted': 'Submitted',
  'status.under_review': 'Under Review',
  'status.correction_requested': 'Correction Requested',
  'status.resubmitted': 'Response Submitted',
  'status.closed': 'Closed',

  'details.title': 'Declaration',
  'details.refNumber': 'Reference Number',
  'details.status': 'Status',
  'details.incidentDate': 'Incident Date',
  'details.incidentType': 'Exposure Type',
  'details.circumstances': 'Circumstances',
  'details.exposureDescription': 'Nature of Exposure',
  'details.protectiveMeasures': 'Protective Measures',
  'details.departmentCode': 'Department',
  'details.notes': 'Notes',
  'details.createdAt': 'Created',
  'details.submittedAt': 'Submitted',
  'details.editDraft': 'Edit Draft',
  'details.submitDeclaration': 'Submit',
  'details.notSet': 'Not set',
  'details.readOnly': 'This declaration has been submitted and can no longer be edited.',

  'confirm.title': 'Declaration Submitted',
  'confirm.subtitle': 'Your declaration has been recorded locally.',
  'confirm.refNumber': 'Reference:',
  'confirm.message': 'Your declaration has been submitted for administrative review. Keep the reference number for follow-up.',
  'confirm.disclaimer': 'Note: this record is local and is not automatically transmitted. It is not a legally binding document.',
  'confirm.backToList': 'Back to My Declarations',
  'confirm.openDeclaration': 'Open Declaration',
  'confirm.openIncident': 'Open Saved Record',
  'confirm.returnHome': 'Return Home',
  'confirm.unavailableTitle': 'Declaration unavailable',
  'confirm.unavailable': 'This declaration cannot be found or accessed in the current context.',

  'error.generic': 'An error occurred',
  'error.saveFailed': 'Save failed',
  'error.submitFailed': 'Submission failed',
  'error.loadFailed': 'Load failed',

  'role.exposed_professional': 'Exposed Professional',
  'role.admin_reviewer': 'Administrative Reviewer',
  'role.oh_professional': 'Occupational Health Professional',
  'role.quality_staff': 'Quality Staff',
  'role.tech_admin': 'Technical Administrator',

  // Phase 2C.3: Review queue & actions (EN)
  'nav.reviewQueue': 'Administrative Queue',
  'reviewQueue.title': 'Administrative Review Queue',
  'reviewQueue.empty': 'No pending declarations',
  'reviewQueue.emptySubtitle': 'All submitted declarations have been processed or none are pending.',
  'reviewQueue.filterAll': 'All',
  'reviewQueue.filterSubmitted': 'Submitted',
  'reviewQueue.filterUnderReview': 'Under Review',
  'reviewQueue.reviewerBadge': 'Administrative Review Session',
  'reviewQueue.submittedAt': 'Submitted:',
  'reviewQueue.declaredBy': 'Declaring Professional (synthetic):',
  'reviewQueue.openReview': 'Review Declaration',
  'reviewQueue.refresh': 'Refresh',
  'reviewQueue.previousPage': 'Previous page',
  'reviewQueue.nextPage': 'Next page',
  'reviewQueue.page': 'Page {page}',
  'review.title': 'Administrative Review',
  'review.declarationRef': 'Declaration:',
  'review.selectOutcome': 'Administrative Outcome:',
  'review.outcome.acknowledged': 'Declaration Acknowledged',
  'review.outcome.acknowledgedDesc': 'Administrative record received, complete, and logged.',
  'review.outcome.transmission_verified': 'Transmission Verified',
  'review.outcome.transmission_verifiedDesc': 'Chain of transmission verified and occupational health informed.',
  'review.outcome.correction_requested': 'Correction / Supplement Requested',
  'review.outcome.correction_requestedDesc': 'Administrative information incomplete, routed to declarant without altering original.',
  'review.comments': 'Administrative Comments (optional)',
  'review.commentsPlaceholder': 'Administrative notes or transmission observations…',
  'review.correctionReason': 'Correction Reason (required)',
  'review.correctionReasonPlaceholder': 'Specify missing details or corrections needed…',
  'review.submitButton': 'Record Decision',
  'review.submitting': 'Recording…',
  'review.success': 'Administrative decision successfully recorded.',
  'review.confirmTitle': 'Confirm Decision',
  'review.confirmMessage': 'Are you sure you want to record this administrative decision? This action will be logged in the audit journal.',
  'review.confirmButton': 'Confirm',
  'review.cancelButton': 'Cancel',
  'review.historyTitle': 'Review History',
  'review.noHistory': 'No reviews recorded for this declaration.',
  'review.unauthorized': 'Access restricted strictly to the Administrative Reviewer role.',
  'review.notReviewable': 'This declaration is no longer available for administrative review.',
  'review.correctionReasonRequired': 'Correction reason is required when requesting a correction.',
  'review.readOnlyNotice': 'Submitted declarations are read-only. Requesting corrections records a reason without altering the original narrative.',

  // Phase 2C.3.1: Correction Response Workflow (EN)
  'reviewQueue.filterCorrectionRequested': 'Awaiting Declarant',
  'reviewQueue.filterResubmitted': 'Responses Received',
  'details.pendingCorrectionTitle': 'Correction Request Received',
  'details.pendingCorrectionAction': 'Respond to Correction Request',
  'correction.screenTitle': 'Correction Response',
  'correction.requestHeader': 'Administrative Reviewer Request',
  'correction.reasonLabel': 'Correction Reason:',
  'correction.commentsLabel': 'Reviewer Comments:',
  'correction.demoContext': 'Synthetic demonstration data only.',
  'correction.inputLabel': 'Your response / clarifications (required)',
  'correction.inputPlaceholder': 'Provide the requested details or clarifications here…',
  'correction.characterCount': '{count} characters',
  'correction.submitButton': 'Submit Response',
  'correction.submitting': 'Submitting…',
  'correction.confirmTitle': 'Confirm Submission',
  'correction.confirmMessage': 'Do you want to submit this response? Your declaration will be submitted for administrative re-review.',
  'correction.successTitle': 'Response Submitted',
  'correction.successMessage': 'Your response has been saved locally and the case is awaiting re-review.',
  'correction.unauthorized': 'Only the declaring professional who owns this declaration may respond.',
  'correction.errorRequired': 'Please enter your response before submitting.',
  'correction.validationTitle': 'Response required',
  'correction.loadErrorDetail': 'The correction request could not be loaded locally. Retry or return to declaration details.',
  'correction.saveErrorDetail': 'Your response could not be saved locally. Your typed text remains preserved on screen; the request stays pending and you can try again.',
  'correction.alreadyResponded': 'A response was already recorded locally for this request or its status changed. Return to declaration details to verify.',
  'review.declarantResponseHeader': 'Declarant Response:',
  'review.rereviewButton': 'Record Re-Review',
  'reviewAction.declarationSummaryTitle': 'Declaration Summary (Read-Only)',
  'reviewAction.outcome.approvedEffect': 'Resulting status: Under review',
  'reviewAction.outcome.correctionEffect': 'Resulting status: Correction requested',
  'reviewAction.correctionReasonLabel': 'Reason: ',
  'reviewAction.commentsLabel': 'Notes: ',
  'reviewAction.unauthorizedNotice': 'This interface is strictly reserved for administrative reviewers (admin_reviewer).',

  // Phase 2C.4: Occupational-health coordination (EN)
  'oh.nav.queue': "OH Coordination Queue",
  'oh.nav.detail': "Coordination Detail",
  'oh.nav.create': "Create Coordination",
  'oh.queue.title': "Coordination Queue — Occupational Health",
  'oh.queue.empty': "No pending coordinations",
  'oh.queue.emptySubtitle': "There are no coordination records currently awaiting action.",
  'oh.queue.reviewerBadge': "Occupational Health Professional Session (Demo)",
  'oh.queue.reason': "Reason:",
  'oh.queue.openDetail': "View Detail",
  'oh.queue.refresh': "Refresh",
  'oh.create.title': "Create Coordination Record",
  'oh.create.reason': "Coordination Category",
  'oh.create.disclaimer': "This is a local coordination record for demonstration purposes only. It does not constitute an official referral to any medical service.",
  'oh.create.confirm': "Confirm Creation",
  'oh.create.confirmMessage': "Create this demonstration coordination record for the selected declaration?",
  'oh.create.button': "Create Coordination",
  'oh.create.submitting': "Creating…",
  'oh.create.success': "Coordination record created.",
  'oh.detail.title': "Coordination Detail",
  'oh.detail.noReference': 'Reference unavailable',
  'oh.detail.status': "Status",
  'oh.detail.acknowledge': "Acknowledge Receipt",
  'oh.detail.complete': "Mark Follow-Up Complete",
  'oh.detail.completeConfirm': "Confirm Completion",
  'oh.detail.completeConfirmMessage': "Mark this coordination follow-up as complete? This action cannot be undone.",
  'oh.detail.events': "Recorded Follow-Up Events",
  'oh.detail.noEvents': "No follow-up events recorded yet.",
  'oh.detail.addEvent': "Record Follow-Up Event",
  'oh.detail.coordinator': "Initiated by:",
  'oh.detail.declRef': "Declaration reference:",
  'oh.detail.reason': "Coordination reason:",
  'oh.detail.acknowledgedBy': "Acknowledged by:",
  'oh.detail.completedBy': "Completed by:",
  'oh.detail.disclaimer': "DEMONSTRATION PROTOTYPE — This local record is not an official referral. It does not establish a medical or institutional commitment.",
  'oh.event.title': "Record Follow-Up Event",
  'oh.event.category': "Event Category",
  'oh.event.date': "Event Date",
  'oh.event.datePlaceholder': 'YYYY-MM-DD',
  'datePicker.open': 'Open calendar',
  'datePicker.openHint': 'Choose a date; the value changes only after confirmation.',
  'datePicker.manualEntryHint': 'Enter a valid date in year-month-day format.',
  'datePicker.previousMonth': 'Previous month',
  'datePicker.nextMonth': 'Next month',
  'datePicker.noSelection': 'No date selected',
  'datePicker.cancel': 'Cancel',
  'datePicker.confirm': 'Confirm',
  'oh.event.note': "Administrative Note (optional)",
  'oh.event.notePlaceholder': "Brief non-clinical coordination note…",
  'oh.event.submit': "Record Event",
  'oh.event.submitting': "Recording…",
  'oh.event.leaveTitle': 'Leave without saving?',
  'oh.event.leaveMessage': 'Unsubmitted changes to this event will be discarded.',
  'oh.event.leaveCancel': 'Continue',
  'oh.event.leaveConfirm': 'Leave',
  'oh.status.pending_acknowledgement': "Pending Acknowledgement",
  'oh.status.acknowledged': "Acknowledged",
  'oh.status.completed': "Follow-Up Complete",
  'oh.status.cancelled': "Cancelled",
  'oh.reason.routine_followup': "Routine Follow-Up",
  'oh.reason.serology_monitoring': "Coordinated Serology Monitoring",
  'oh.reason.specialized_evaluation': "Coordinated Specialist Evaluation",
  'oh.reason.other_coordination': "Other Administrative Coordination",
  'oh.event.contact_attempt_recorded': "Contact Attempt Recorded",
  'oh.event.contact_established': "Contact Established",
  'oh.event.appointment_coordinated': "Appointment Coordinated",
  'oh.event.consultation_recorded': "Consultation Recorded",
  'oh.event.follow_up_continued': "Follow-Up Continued",
  'oh.event.follow_up_completed': "Follow-Up Marked Complete",
  'oh.disclaimer.clinical': "This tool makes no clinical decisions. Coordination actions are recorded by an authorized occupational health professional.",
  'oh.error.unauthorized': "Access to this coordination action is not authorized.",
  'oh.error.alreadyActive': "An active coordination record already exists for this declaration.",
  'oh.error.noDeclaration': "Declaration not found.",
  'oh.decl.coordinationStatus': "Occupational Health Coordination Status:",
  'oh.decl.noActiveCoordination': "No active occupational health coordination for this declaration.",
  'oh.decl.createCoordination': "Create Coordination Record",
  // Phase 2E.1.6.1: OH Coordination UI Transformation (EN)
  'oh.queue.tabPending': "Pending Intake",
  'oh.queue.tabAcknowledged': "In Progress",
  'oh.queue.tabCompleted': "Completed",
  'oh.queue.emptyPending': "No coordinations awaiting intake.",
  'oh.queue.emptyAcknowledged': "No coordinations currently in progress.",
  'oh.queue.emptyCompleted': "No completed coordination records.",
  'oh.queue.totalRecords': "Total records:",
  'oh.detail.acknowledgedStatus': "Acknowledged",
  'oh.detail.completedStatus': "Follow-up closed",
  'oh.detail.createdAt': "Initiation date:",
  'oh.detail.updatedAt': "Last updated:",
  'oh.detail.exposedNotice': "This summary reflects the occupational health coordination status for your declaration.",
  'oh.detail.adminNotice': "Read-only administrative view of the coordination initiated for this declaration.",
  'oh.detail.timelineTitle': "Follow-up event timeline",
  'oh.detail.unauthorizedMessage': "You are not authorized to view details of this coordination record.",
  'oh.event.dateInvalid': "Invalid date. Enter a real calendar date in YYYY-MM-DD format.",
  'oh.event.charCount': "characters",
  'oh.event.noteDescription': "Administrative non-clinical tracking note only (300 characters max).",
  'oh.create.reasonHelp': "Select the administrative reason justifying this coordination:",
  'oh.create.disclaimerDetail': "This action records an internal administrative coordination request. It does not replace emergency medical care or blood exposure protocols.",

  // Phase 2C.5: Surveillance Dashboard (EN)
  'surveillance.nav.title': "Surveillance Dashboard",
  'surveillance.title': "AES Surveillance & Aggregate Monitoring",
  'surveillance.disclaimer': "SYNTHETIC DEMONSTRATION DATA — This dashboard displays aggregate prototype indicators for technical demonstration. It does not represent validated institutional or official statistics.",
  'surveillance.unauthorized': "Access restricted to authorized personnel (Quality Staff, Admin Reviewer, Occupational Health).",
  'surveillance.unauthorizedDetails': "This role does not have permission to access aggregate surveillance indicators.",
  'surveillance.roleBadge': "Surveillance & Quality Staff Session (Demo)",
  'surveillance.filters.title': "Surveillance Filters",
  'surveillance.filters.all': "All",
  'surveillance.filters.status': "Status:",
  'surveillance.filters.exposure': "Exposure Type:",
  'surveillance.filters.startDate': "From: YYYY-MM-DD",
  'surveillance.filters.endDate': "To: YYYY-MM-DD",
  'surveillance.filters.invalidDate': "Enter valid dates in YYYY-MM-DD format. Results shown still use the last valid filters.",
  'surveillance.filters.invalidDateRange': "The start date must be on or before the end date. Results shown still use the last valid filters.",
  'surveillance.filters.clear': "Clear Filters",
  'surveillance.overview.title': "Overview Indicators",
  'surveillance.overview.total': "Total Declarations",
  'surveillance.overview.draft': "Drafts",
  'surveillance.overview.submitted': "Submitted",
  'surveillance.overview.underReview': "Under Review",
  'surveillance.overview.correctionRequested': "Correction Requested",
  'surveillance.overview.resubmitted': "Resubmitted",
  'surveillance.overview.closed': "Closed",
  'surveillance.overview.activeOh': "Active OH Coordinations",
  'surveillance.overview.completedOh': "Completed OH Follow-ups",
  'surveillance.temporal.title': "Declaration Trend Over Time",
  'surveillance.temporal.empty': "No temporal data for the selected criteria.",
  'surveillance.exposure.title': "Exposure Category Distribution",
  'surveillance.exposure.empty': "No exposure records found.",
  'surveillance.status.title': "Declaration Status Distribution",
  'surveillance.admin.title': "Administrative Review Indicators",
  'surveillance.admin.totalReviews': "Total Administrative Reviews",
  'surveillance.admin.correctionRequests': "Correction Requests Issued",
  'surveillance.admin.correctionResponses': "Correction Responses Received",
  'surveillance.admin.outcomes': "Administrative Outcomes",
  'surveillance.oh.title': "Occupational Health Indicators",
  'surveillance.oh.status': "Coordination Statuses",
  'surveillance.oh.events': "Recorded Follow-up Events by Category",

  // Phase 2C.6: Prevention & Corrective-Action Management (EN)
  'prevention.nav.title': "Prevention & CAPA",
  'prevention.title': "Prevention & Corrective/Preventive Actions",
  'prevention.disclaimer': "Demonstration prototype — Synthetic data only. Does not represent validated institutional statistics.",
  'prevention.provisional.disclaimer': "Provisional categories — institutional validation required before any official use.",
  'prevention.unauthorized': "Access restricted to authorised staff (Quality, Admin Reviewer, Occupational Health).",
  'prevention.overview.title': "Action Overview",
  'prevention.overview.total': "Total Actions",
  'prevention.overview.proposed': "Proposed",
  'prevention.overview.in_progress': "In Progress",
  'prevention.overview.completed': "Completed",
  'prevention.overview.cancelled': "Cancelled",
  'prevention.progress.title': "Completion of registered CAPA actions",
  'prevention.progress.label': "Registered actions completed",
  'prevention.progress.subLabel': "Does not measure institutional prevention effectiveness",
  'progress.oh.completed': "Completed occupational-health coordinations",
  'prevention.overview.viewRegister': "View Register",
  'prevention.overview.newAction': "New Action",
  'prevention.register.title': "Action Register",
  'prevention.register.empty': "No actions recorded for these criteria.",
  'prevention.register.filterStatus': "Status",
  'prevention.register.filterType': "Type",
  'prevention.register.filterFactor': "Factor",
  'prevention.register.clearFilters': "Clear",
  'prevention.register.all': "All",
  'prevention.register.retry': "Retry",
  'prevention.register.viewDetails': "View action details",
  'prevention.register.searchLabel': "Search action register",
  'prevention.register.searchPlaceholder': "Reference, title, description, or date",
  'prevention.register.searchClear': "Clear search",
  'prevention.register.searchEmpty': "No actions match your search or selected filters.",
  'prevention.register.previousPage': "Previous page",
  'prevention.register.nextPage': "Next page",
  'prevention.register.page': "Page {page}",
  'prevention.create.title': "New CAPA Action",
  'prevention.create.subtitle': "Formulate a corrective or preventive measure",
  'prevention.create.actionTitle': "Action Title *",
  'prevention.create.description': "Detailed Description *",
  'prevention.create.action_type': "Measure Type *",
  'prevention.create.corrective': "Corrective",
  'prevention.create.preventive': "Preventive",
  'prevention.create.factor.label': "Contributing Factor (Provisional)",
  'prevention.create.factor.none': "— No Factor —",
  'prevention.create.factor.disclaimer': "Provisional categories — institutional validation required.",
  'prevention.create.rationale': "Rationale *",
  'prevention.create.target_date': "Target Date (optional, YYYY-MM-DD)",
  'prevention.create.surveillance_reference': "Surveillance Reference (optional)",
  'prevention.create.submit': "Save Action",
  'prevention.create.submitting': "Saving…",
  'prevention.create.success': "Action saved successfully.",
  'prevention.create.retry': "Retry",
  'prevention.create.error': "The action could not be saved. Your information remains available.",
  'prevention.create.denied': "Only quality staff may create CAPA actions.",
  'prevention.create.validation.title': "The title must contain at least 3 characters.",
  'prevention.create.validation.description': "The description must contain at least 5 characters.",
  'prevention.create.validation.rationale': "The rationale must contain at least 5 characters.",
  'prevention.create.validation.targetDate': "Invalid target date. Enter a real calendar date in YYYY-MM-DD format.",
  'prevention.create.validation.surveillanceReference': "The reference must be an aggregate observation, not an individual AES reference.",
  'prevention.create.placeholder.title': "Example: Provision of safety sharps containers",
  'prevention.create.placeholder.description': "Describe the proposed measure",
  'prevention.create.placeholder.rationale': "Explain the rationale for the measure",
  'prevention.create.placeholder.surveillanceReference': "Example: Observation Q3-2026",
  'prevention.detail.title': "Action Detail",
  'prevention.detail.subtitle': "Action information and authorized lifecycle actions",
  'prevention.detail.notFound': "This CAPA action could not be found.",
  'prevention.detail.loadError': "This action could not be loaded. Please retry.",
  'prevention.detail.retry': "Retry",
  'prevention.detail.actionInformation': "Action information",
  'prevention.detail.recordInformation': "Record information",
  'prevention.detail.lifecycleActions': "Lifecycle actions",
  'prevention.detail.referenceCode': "Reference",
  'prevention.detail.status.proposed': "Proposed",
  'prevention.detail.status.in_progress': "In Progress",
  'prevention.detail.status.completed': "Completed",
  'prevention.detail.status.cancelled': "Cancelled",
  'prevention.detail.type.corrective': "Corrective",
  'prevention.detail.type.preventive': "Preventive",
  'prevention.detail.factor': "Contributing Factor",
  'prevention.detail.rationale': "Rationale",
  'prevention.detail.targetDate': "Target Date",
  'prevention.detail.completedAt': "Completed On",
  'prevention.detail.completionNotes': "Completion Note",
  'prevention.detail.start_action': "Start",
  'prevention.detail.complete_action': "Complete",
  'prevention.detail.cancel_action': "Cancel",
  'prevention.detail.completion_note_prompt': "Completion note required (min. 3 characters)",
  'prevention.detail.completionNoteLabel': "Completion note",
  'prevention.detail.cancelNoteLabel': "Cancellation note (optional)",
  'prevention.detail.cancelConfirmation': "Confirm cancellation of this action?",
  'prevention.detail.confirmCancellation': "Confirm cancellation",
  'prevention.detail.keepAction': "Keep action",
  'prevention.detail.transitionError': "The update could not be confirmed. Refresh the action state before retrying.",
  'prevention.detail.refreshRetry': "Refresh action state",
  'prevention.detail.validation.completionNote': "The completion note must contain at least 3 characters.",
  'prevention.detail.auditEmpty': "No audit events have been recorded.",
  'prevention.detail.audit_history': "Change History",
  'prevention.detail.createdAt': "Created On",
  'prevention.detail.updatedAt': "Updated On",
  'prevention.factor.device_safety_design': "Safe device design",
  'prevention.factor.procedure_compliance': "Procedure compliance",
  'prevention.factor.workload_fatigue': "Workload / Fatigue",
  'prevention.factor.waste_disposal_container': "Sharps disposal container",
  'prevention.factor.protective_equipment': "Personal protective equipment",
  'prevention.factor.training_supervision': "Training / Supervision",
  'prevention.factor.environment_workspace': "Environment / Workspace",
  'prevention.factor.other_factor': "Other factor",
  'prevention.factor.none': "Not specified",

  // Phase 2C.7: Unified Demonstration Workspace (EN)
  'workspace.tagline': "Integrated Blood Exposure Incident (AES) Management Platform",
  'workspace.disclaimerTitle': "PFE Demonstration Prototype — Synthetic Data Only",
  'workspace.disclaimerText': "This prototype is designed exclusively for graduation defense (PFE). All data displayed is synthetic and locally generated. No real patient or hospital data is processed. Roles and workflows are simulated in local memory.",
  'workspace.roleSelectorTitle': "Demonstration Role Selector",
  'workspace.roleSelectorSubtitle': "Switch between the 5 roles to view permitted workflows and access boundaries.",
  'workspace.roleDesc.exposed': "Immediate incident reporting, viewing personal declarations, responding to administrative correction requests.",
  'workspace.roleDesc.admin': "Administrative review, requesting corrections, initiating Occupational Health coordination, viewing CAPA.",
  'workspace.roleDesc.oh': "Occupational health management, serological follow-up (HIV/HBV/HCV), follow-up events, SST closure.",
  'workspace.roleDesc.quality': "De-identified epidemiological surveillance, aggregate metrics review, CAPA action plan management.",
  'workspace.roleDesc.tech': "System maintenance, SQLite schema verification and local integrity. Clinical and personal data strictly prohibited.",
  'workspace.dashboard.title': 'Overview',
  'workspace.dashboard.loading': 'Loading authorized data…',
  'workspace.dashboard.error': 'Dashboard data is unavailable. Please try again.',
  'workspace.dashboard.retry': 'Try again',
  'workspace.dashboard.ownDeclarations': 'Declarations in recent list',
  'workspace.dashboard.correctionRequests': 'Corrections in recent list',
  'workspace.dashboard.loadedLimit': 'Latest loaded records (up to 100), not an overall total.',
  'workspace.dashboard.reviewItems': 'Items loaded in the review queue',
  'workspace.dashboard.activeCoordinations': 'Active coordinations',
  'workspace.dashboard.activeCoordinationDetail': 'Awaiting acknowledgement or acknowledged.',
  'workspace.dashboard.surveillanceDeclarations': 'Aggregated declarations',
  'workspace.dashboard.deidentifiedAggregate': 'De-identified aggregate indicator.',
  'workspace.dashboard.preventionActions': 'Prevention actions',
  'workspace.dashboard.registeredActions': 'Actions in the authorized register.',
  'workspace.dashboard.unreadNotifications': 'Unread notifications',
  'workspace.dashboard.databaseEngine': 'Database engine',
  'workspace.dashboard.schemaVersion': 'Schema version',
  'workspace.dashboard.unavailable': 'Unavailable',
  'workspace.dashboard.nextAction': 'Next step',
  'workspace.dashboard.openDeclarations': 'Open my declarations',
  'workspace.dashboard.openCorrections': 'Review correction requests',
  'workspace.dashboard.openReviewQueue': 'Open review queue',
  'workspace.dashboard.openOhQueue': 'Open Occupational Health follow-up',
  'workspace.dashboard.openSurveillance': 'Open aggregate surveillance',
  'workspace.correctionActionRequired': "Pending Correction Request",
  'workspace.correctionActionDesc': "The administrative reviewer has requested a correction on one of your declarations. Please provide the required information.",
  'workspace.permittedModulesTitle': "Permitted Modules for this Role",
  'workspace.module.newDeclaration': "Report an AES Incident",
  'workspace.module.newDeclarationDesc': "Step-by-step reporting of a blood exposure incident",
  'workspace.module.myDeclarations': "My Declarations",
  'workspace.module.myDeclarationsDesc': "History and status of your personal incident reports",
  'workspace.module.adminQueue': "Administrative Review Queue",
  'workspace.module.adminQueueDesc': "Review submitted declarations, validate or request corrections",
  'workspace.module.allDeclarations': "Global Declaration Register",
  'workspace.module.allDeclarationsDesc': "Facility-wide administrative overview of all incident declarations",
  'workspace.module.ohQueue': "Occupational Health Queue",
  'workspace.module.ohQueueDesc': "Occupational medical coordination and serological follow-up for exposed staff",
  'workspace.module.surveillanceDashboard': "Epidemiological Surveillance Dashboard",
  'workspace.module.surveillanceDashboardDesc': "De-identified aggregate metrics, trends, exposure types, and filters",
  'workspace.module.preventionOverview': "Prevention & CAPA Overview",
  'workspace.module.preventionOverviewDesc': "Summary metrics for corrective and preventive actions",
  'workspace.module.preventionRegister': "CAPA Action Register",
  'workspace.module.preventionRegisterDesc': "Operational management, status transitions, and action completion",
  'workspace.module.preventionRegisterReadOnly': "Prevention Register (Read-Only)",
  'workspace.module.preventionRegisterReadOnlyDesc': "Consultation of the action register without edit rights",
  'workspace.module.preventionCreate': "Create a CAPA Action",
  'workspace.module.preventionCreateDesc': "Formulate a corrective or preventive action following an improvement observation",
  'workspace.notice.exposedRestrictions': "Boundary: You cannot access declarations of other staff, the quality dashboard, or CAPA management.",
  'workspace.notice.qualityRestrictions': "Privacy protection: You have access to de-identified aggregate indicators and the CAPA register, but no access to identifiable declarations or SST medical records.",
  'workspace.notice.techRestrictions': "Strict isolation: You have access to SQLite diagnostics and technical integrity tools, but no access to clinical or personal data.",
  'workspace.tech.sqliteIntegrity': "Local SQLite Diagnostics",
  'workspace.tech.engine': 'Engine',
  'workspace.tech.schemaVersion': "Schema Version",
  'workspace.tech.fkCheck': "Foreign Key Check (PRAGMA foreign_key_check)",
  'workspace.tech.fkOk': "0 violations detected",
  'workspace.badgePending': "pending",
  'workspace.badgeActive': "active",
  'workspace.badgeIncidents': "AES",
  'workspace.badgeActions': "actions",
  'workspace.scenarioTitle': "Guided Demonstration Scenario (PFE)",
  'workspace.scenarioSubtitle': "Follow these 6 steps to present the complete AES lifecycle to the committee:",
  'workspace.step1.title': "1. Incident Declaration",
  'workspace.step1.desc': "The healthcare professional reports a blood exposure accident immediately after occurrence.",
  'workspace.step2.title': "2. Administrative Review",
  'workspace.step2.desc': "The supervisor or HR officer reviews the report and validates or requests clarification.",
  'workspace.step3.title': "3. Clarification / Correction",
  'workspace.step3.desc': "The professional provides requested clarifications without corrupting the audit trail.",
  'workspace.step4.title': "4. Occupational Health Follow-Up",
  'workspace.step4.desc': "Occupational health manages confidential follow-up and serological monitoring.",
  'workspace.step5.title': "5. Quality Surveillance",
  'workspace.step5.desc': "The quality lead analyzes de-identified epidemiological patterns and indicators.",
  'workspace.step6.title': "6. CAPA Action Plan",
  'workspace.step6.desc': "Definition, monitoring, and completion of corrective actions to prevent recurrence.",
  'workspace.switchRole': "Switch to this role",
  'workspace.activeRoleIndicator': "Active Role",

  // ─── Phase 2D.1: Help Centre & Glossary ───

  // Help Sections (1 to 8)
  'help.link.newReport': "Create a report",
  'help.link.myIncidents': "My incidents",
  'help.link.myCare': "My care and follow-up",
  'help.link.clinicianPlans': "Plans and follow-up to review",
  'help.link.academy': "Open Academy",
  'help.link.search': "Search Academy",
  'help.link.glossary': "Browse Academy glossary",
  'help.link.practice': "Practice in Academy",
  'help.link.favorites': "My favorites",
  'academy.favorites.title': "My favorites",
  'academy.favorites.back': "Back to Academy",
  'academy.favorites.sessionNotice': "Favorites stay on this device for the current session. They are cleared when the session is reset or the app restarts.",
  'academy.favorites.emptyTitle': "No favorites yet",
  'academy.favorites.emptyDescription': "Add a published lesson or published term from Academy to find it here.",
  'academy.favorites.add': "Add to favorites",
  'academy.favorites.remove': "Remove from favorites",
  'academy.favorites.glossary': "Glossary",
  'academy.favorites.homeShortcut': "My favorites",
  'help.section1.title': "1. SANAD at a glance",
  'help.section1.content': "SANAD supports nurses and clinicians through three areas: AES reporting, related care and follow-up, and an independent Academy for learning.",
  'help.section2.title': "2. Create a report",
  'help.section2.content': "From Home, choose “Create a report” and enter the requested event information. Also follow your institution's reporting procedures.",
  'help.section3.title': "3. Find an incident",
  'help.section3.content': "Open “My incidents” to review available records and their status. Screens and records depend on your role and the data on this device.",
  'help.section4.title': "4. View care and follow-up",
  'help.section4.content': "When a clinician-defined plan is linked to a record, Care displays its recorded items, milestones, and status. Nurse-entered information does not replace or change clinical decisions.",
  'help.section5.title': "5. Explore Academy",
  'help.section5.content': "Academy is separate from incident records. Browse available content and use Practice as a separate learning activity.",
  'help.section6.title': "6. Search, glossary, and favorites",
  'help.section6.content': "Use Academy search and the glossary to find content. My favorites keeps published lessons and terms available during the current session.",
  'help.section7.title': "7. Language and appearance",
  'help.section7.content': "In Profile, choose French, English, or Arabic and select system, light, or dark appearance. Arabic uses a right-to-left layout.",
  'help.section8.title': "8. Offline use, storage, and limits",
  'help.section8.content': "This Help works offline. App records are stored locally on the device; this is not a server backup. SANAD does not replace institutional procedures, statutory reporting, medical assessment, or clinician decisions.",
  'help.lifecycle.title': "Static AES process overview",
  'help.lifecycle.declaration': "AES Declaration Process",
  'help.lifecycle.conditionalBranch': "Conditional branch",
  'help.lifecycle.oh': "Occupational-Health Coordination",
  'help.lifecycle.optionalIfApplicable': "Optional process when coordination exists",
  'help.lifecycle.capa': "Prevention / CAPA",
  'help.lifecycle.independent': "Independent process",
  'help.lifecycle.notLinear': "These processes are related but do not follow one another automatically.",
  'help.lifecycle.closedNoTransition': "Closed: no further transition",

  // Glossary Terms (1 to 14)
  'glossary.term1.term': "AES (Blood & Body Fluid Exposure)",
  'glossary.term1.category': "Exposure",
  'glossary.term1.definition': "Any accidental contact with blood or biological fluids contaminated with blood, occurring via percutaneous injury (needlestick, cut) or projection onto a mucous membrane or broken skin.",
  'glossary.term2.term': "Percutaneous Exposure",
  'glossary.term2.category': "Exposure",
  'glossary.term2.definition': "Penetrating skin injury caused by a hollow-bore needle, trocar, scalpel blade, or any soiled sharp instrument.",
  'glossary.term3.term': "Mucocutaneous Exposure",
  'glossary.term3.category': "Exposure",
  'glossary.term3.definition': "Accidental splashing or contact of blood or bodily fluid onto mucous membranes, primarily ocular (eyes) or oral (mouth).",
  'glossary.term4.term': "Broken Skin Exposure",
  'glossary.term4.category': "Exposure",
  'glossary.term4.definition': "Skin area with pre-existing cuts, abrasion, dermatitis, or open wounds coming into contact with potentially contaminated biological fluid.",
  'glossary.term5.term': "Declaration",
  'glossary.term5.category': "Declaration",
  'glossary.term5.definition': "Initial digital record of the exposure submitted by the exposed professional, recording factual circumstances without disclosing patient personal data.",
  'glossary.term6.term': "Administrative Review",
  'glossary.term6.category': "Administrative",
  'glossary.term6.definition': "Compliance evaluation conducted by an HR administrator or supervisor to validate the declaration and initiate necessary operational follow-up.",
  'glossary.term7.term': "Occupational-Health Coordination",
  'glossary.term7.category': "Occupational Health",
  'glossary.term7.definition': "Confidential process ensuring regulatory and preventive follow-up of the exposed healthcare professional by occupational-health physicians.",
  'glossary.term8.term': "Serology Monitoring",
  'glossary.term8.category': "Occupational Health",
  'glossary.term8.definition': "Biological laboratory tests (notably HIV, HBV, HCV) used in occupational-health follow-up monitoring after a blood or body-fluid exposure. This application records the administrative milestones of such monitoring; it does not schedule or prescribe tests.",
  'glossary.term9.term': "Epidemiological Surveillance",
  'glossary.term9.category': "Quality & CAPA",
  'glossary.term9.definition': "Systematic, aggregated analysis of reported incidents to detect risk trends and guide organizational prevention policies.",
  'glossary.term10.term': "De-identification",
  'glossary.term10.category': "Quality & CAPA",
  'glossary.term10.definition': "Privacy safeguard ensuring that statistical reports decouple incident metrics from any direct or indirect worker identifying data.",
  'glossary.term11.term': "Contributing Factor",
  'glossary.term11.category': "Quality & CAPA",
  'glossary.term11.definition': "Organizational, procedural, equipment-related, or environmental condition that facilitated the occurrence or worsened the severity of an incident.",
  'glossary.term12.term': "CAPA (Corrective & Preventive Actions)",
  'glossary.term12.category': "Quality & CAPA",
  'glossary.term12.definition': "Quality management process aimed at eliminating root causes of systemic hazards to prevent incident recurrence.",
  'glossary.term13.term': "Follow-Up Event",
  'glossary.term13.category': "Occupational Health",
  'glossary.term13.definition': "Timestamped, neutral milestone tracking an occupational health coordination step without exposing private medical details.",
  'glossary.term14.term': "Audit Log",
  'glossary.term14.category': "Administrative",
  'glossary.term14.definition': "Chronological local record of system operations maintained during the prototype demonstration. Note: this record can be cleared by a demonstration data reset.",

  // ─── Phase 2D.1: Demonstrator Profile & Settings ───
  'profile.title': "Demonstrator Profile & Settings",
  'profile.subtitle': "Manage active synthetic account, system preferences, and local maintenance",
  'profile.accountSection': "Active Demonstration Account",
  'profile.roleSection': "Switch Synthetic Demonstration Role",
  'profile.permissionsSection': "Permissions & Access Boundaries",
  'profile.authorizedCapabilities': "Authorized Capabilities",
  'profile.restrictedCapabilities': "Strictly Prohibited Actions",
  'profile.demoAccountNotice': "In-memory synthetic demonstration account. No persistent session or credentials required.",
  'profile.languageSection': "Application Language",
  'profile.languageSelectorTitle': "Select runtime language:",
  'profile.navigationSection': "Documentation & Resources",
  'profile.helpCenterLink': "Help and user guide",
  'profile.glossaryLink': "AES Terminology Glossary",
  'profile.guidedTourLink': "Guided tour and introduction",
  'profile.privacySection': "Privacy & Ethical Boundaries",
  'profile.privacyContent': "This prototype operates strictly with local synthetic data. No real personal or clinical information is stored. Surveillance data presented to Quality staff is de-identified by design.",
  'profile.aboutSection': "About the Prototype",
  'profile.appNameLabel': "Application: SANAD",
  'profile.dbEngineLabel': "Database: SQLite (@op-engineering/op-sqlite)",
  'profile.maintenanceSection': "Technical Maintenance (tech_admin)",
  'profile.error.techAdminOnly': "Only the technical administrator can perform this operation.",
  'profile.error.userIdMissing': "Cannot reset without an active account context.",

  // Role capability items for profile
  'profile.cap.declare': "Submit new AES declarations and manage drafts",
  'profile.cap.myDeclarations': "View status and history of own declarations",
  'profile.cap.respondCorrection': "Respond to administrative clarification requests",
  'profile.cap.adminReview': "Process administrative queue and record review decisions",
  'profile.cap.initiateOH': "Initiate referral coordination to Occupational Health",
  'profile.cap.ohCoordination': "Acknowledge and manage OH coordination cases",
  'profile.cap.ohFollowUp': "Record serology monitoring milestones and close cases",
  'profile.cap.surveillanceDashboard': "Consult de-identified aggregate surveillance metrics",
  'profile.cap.preventionRegister': "Consult the CAPA prevention register in read-only mode",
  'profile.cap.manageCapa': "Create, track, and close corrective and preventive actions",
  'profile.cap.techMaintenance': "Verify SQLite schema integrity and reset demonstration dataset",
  'profile.restr.noSurveillance': "Access to epidemiological surveillance dashboard denied",
  'profile.restr.noCapa': "Creating or managing CAPA actions not permitted",
  'profile.restr.noOtherDeclarations': "Viewing declarations filed by other workers strictly prohibited",
  'profile.restr.noClinicalContent': "Access to clinical notes or personal health records strictly prohibited",
  'profile.restr.noAdminQueue': "Access to administrative review queue denied",
  'profile.restr.noIdentifiableData': "Access to identifiable healthcare worker identities refused",

  // ─── Phase 2D.1: Secure Data Reset ───
  'reset.sectionTitle': "Synthetic Demonstration Data Reset",
  'reset.sectionDesc': "Maintenance action reserved exclusively for tech_admin. Clears user modifications and restores the pristine baseline demonstration dataset.",
  'reset.buttonLabel': "Reset Demonstration Data",
  'reset.dialog1Title': "Reset Demonstration Data?",
  'reset.dialog1Message': "This operation will erase all added declarations, reviews, follow-up events, and CAPA actions to restore the pristine baseline scenario (4 declarations, 5 CAPAs). This action cannot be undone.",
  'reset.dialog1Cancel': "Cancel",
  'reset.dialog1Continue': "Continue…",
  'reset.dialog2Title': "Final Confirmation",
  'reset.dialog2Message': "Are you absolutely sure you want to reset the local demonstration database now?",
  'reset.dialog2Cancel': "Cancel",
  'reset.dialog2Confirm': "Confirm Reset",
  'reset.inProgress': "Resetting demonstration database…",
  'reset.successTitle': "Reset Completed",
  'reset.successMessage': "The demonstration scenario has been restored.",
  'reset.successDeclarationsCount': "Declarations: {count}",
  'reset.successCapaCount': "CAPA actions: {count}",
  'reset.successAuditReset': "Audit log reset",
  'reset.errorTitle': "Reset Failed",
  'reset.errorMessage': "An error occurred during atomic reset execution:",

  // ─── Phase 2D.2: In-App Notifications (11 Canonical Events) ───
  'notification.declarationSubmitted.title': "New Declaration Submitted",
  'notification.declarationSubmitted.message': "Declaration {reference} has been registered and is pending administrative review.",
  'notification.reviewCompleted.title': "Administrative Review Completed",
  'notification.reviewCompleted.message': "The administrative review for your declaration {reference} has been completed.",
  'notification.correctionRequested.title': "Correction Requested",
  'notification.correctionRequested.message': "Clarifications are required for your declaration {reference}.",
  'notification.correctionSubmitted.title': "Correction Response Submitted",
  'notification.correctionSubmitted.message': "The declarant has submitted corrections for declaration {reference}.",
  'notification.ohCoordinationCreated.title': "New Occupational Health Case",
  'notification.ohCoordinationCreated.message': "A new occupational health coordination case has been opened for declaration {reference}.",
  'notification.ohCoordinationAcknowledged.title': "Occupational Health Case Acknowledged",
  'notification.ohCoordinationAcknowledged.message': "The occupational health service has acknowledged your case {reference}.",
  'notification.ohMilestoneRecorded.title': "Follow-Up Milestone Recorded",
  'notification.ohMilestoneRecorded.message': "A follow-up milestone has been recorded for your case {reference}.",
  'notification.ohCoordinationCompleted.title': "Occupational Health Case Closed",
  'notification.ohCoordinationCompleted.message': "The occupational health follow-up for your declaration {reference} is now closed.",
  'notification.capaCreated.title': "Prevention Action Created",
  'notification.capaCreated.message': "Prevention action {reference} has been registered in the CAPA register.",
  'notification.capaStatusChanged.title': "CAPA Status Updated",
  'notification.capaStatusChanged.message': "The status of prevention action {reference} has been updated.",
  'notification.capaFinalized.title': "Prevention Action Finalized",
  'notification.capaFinalized.message': "Prevention action {reference} has been finalized in the CAPA register.",
  'notification.localSettingsTitle': "Local reminders",
  'notification.localSettingsDescription': "Clinical reminders are unavailable until an approved protocol has been verified.",
  'notification.localSettingsHint': "Enables or disables local reminders on this device.",
  'notification.localEnabled': "Local reminders enabled",
  'notification.localDisabled': "Local reminders disabled",
  'notification.openSystemSettings': "Open system settings",
  'notification.permissionUnavailable': "Local notifications are unavailable on this device or Android version.",
  'notification.localReminderNeutral': "Local reminder",

  // ─── Phase 2D.2G: Notification Centre UI ───
  'notificationCentre.title': "Notification Centre",
  'notificationCentre.empty': "No notifications",
  'notificationCentre.emptySubtitle': "You have no notifications at this time.",
  'notificationCentre.markAllRead': "Mark all as read",
  'notificationCentre.markAllReadConfirm': "Mark all notifications as read?",
  'notificationCentre.confirm': "Confirm",
  'notificationCentre.cancel': "Cancel",
  'notificationCentre.retry': "Retry",
  'notificationCentre.unread': "Unread",
  'notificationCentre.read': "Read",
  'notificationCentre.today': "Today",
  'notificationCentre.yesterday': "Yesterday",
  'notificationCentre.tapToOpen': "Tap to open",
  'notificationCentre.errorLoad': "Unable to load notifications.",
  'notificationCentre.errorNavigation': "Destination not found or access denied.",
  'notificationCentre.errorStale': "This notification may be outdated or you no longer have access.",
  'notificationCentre.errorUnsupported': "This notification type cannot be opened.",
  'notificationCentre.unsupported': "Unsupported notification",
  'notificationCentre.techAdminRestricted': "Technical administrators do not have access to operational notifications.",
  'notificationCentre.a11y.unreadBadge': "Unread notifications",
  'notificationCentre.a11y.notificationItem': "Notification",
  'notificationCentre.a11y.markAllRead': "Mark all notifications as read",

  // ─── Phase 2E.1.2: Batch 2 Onboarding & Synthetic Demo Entry (EN) ───
  'splash.wordmark': 'SANAD',
  'splash.tagline': 'Report. Track. Prevent.',
  'splash.description': 'A solution dedicated to reporting, following up, and preventing occupational blood exposure incidents.',
  'splash.enter': 'Get started',
  'splash.languageSelector': 'Choose language',
  'splash.heroAccessibility': 'AES prevention illustration with declaration, protection, follow-up, and awareness symbols',
  'access.title': 'Access SANAD',
  'access.subtitle': 'Choose how you would like to continue.',
  'access.signIn': 'Sign in',
  'access.demo': 'Demonstration mode',
  'access.signInNoticeTitle': 'Sign-in unavailable',
  'access.signInNoticeBody': 'Online sign-in is not enabled in this offline prototype. No real authentication is available. Choose “Demonstration mode” to continue with synthetic roles and data.',
  'access.academy': 'Academy',
  'academy.title': 'SANAD Academy',
  'academy.description': 'Independent learning about occupational blood exposure incidents.',
  'academy.independentNotice': 'The Academy is freely accessible without an AES declaration, care plan or research participation.',
  'academy.practice.title': 'Practice mode',
  'academy.practice.subtitle': 'Review published questions without assessment or pressure.',
  'academy.practice.questionPosition': 'Question {current} of {total}',
  'academy.practice.next': 'Next question',
  'academy.practice.finish': 'Finish practice',
  'academy.practice.leave': 'Leave practice',
  'academy.practice.restart': 'Start another session',
  'academy.practice.reviewLesson': 'Review related lesson',
  'academy.practice.emptyTitle': 'No published questions available',
  'academy.practice.emptyBody': 'Practice is waiting for complete published questions linked to an accessible lesson.',
  'academy.practice.finishedTitle': 'Practice session finished',
  'academy.practice.finishedBody': 'You can start again; this practice participation does not change lesson progress.',
  'academy.module.understand': 'Understanding blood exposure incidents',
  'academy.module.respond': 'Respond immediately',
  'academy.module.consult': 'Seek medical consultation promptly',
  'academy.module.followup': 'Understand follow-up',
  'academy.module.prevent': 'Prevent blood exposure incidents',
  'academy.unavailable': 'Under preparation',
  'academy.glossary': 'Browse Academy glossary',
  'academy.glossary.title': 'Academy glossary',
  'academy.glossary.searchLabel': 'Search Academy glossary',
  'academy.glossary.searchPlaceholder': 'Search a term or alias',
  'academy.glossary.clearSearch': 'Clear search',
  'academy.glossary.empty': 'No published glossary terms are available yet.',
  'academy.glossary.noResults': 'No terms match this search.',
  'academy.glossary.openTerm': 'Read definition',
  'academy.glossary.unavailable': 'This published term is unavailable in the selected language.',
  'academy.glossary.aliases': 'Also known as',
  'academy.glossary.abbreviations': 'Abbreviations',
  'academy.glossary.sources': 'Reference sources',
  'academy.glossary.relatedLessons': 'Related lessons',
  'academy.lesson.glossaryTerms': 'Key terms for this lesson',
  'academy.glossary.visual.title': 'Educational illustration',
  'academy.glossary.visualUnavailable': 'This illustration is unavailable.',
  'academy.educationalAnimation.title': 'Educational sequence',
  'academy.educationalAnimation.description': 'Explore each step at your own pace.',
  'academy.educationalAnimation.visualUnavailable': 'The visual for this step is unavailable.',
  'academy.educationalAnimation.unavailable': 'This educational sequence is unavailable.',
  'academy.educationalAnimation.step': 'Step {current} of {total}',
  'academy.educationalAnimation.previous': 'Previous step',
  'academy.educationalAnimation.next': 'Next step',
  'academy.educationalAnimation.play': 'Animate this movement',
  'academy.educationalAnimation.pause': 'Pause',
  'academy.educationalAnimation.resume': 'Resume movement',
  'academy.educationalAnimation.replay': 'Replay from beginning',
  'academy.educationalAnimation.reducedMotion': 'Motion is reduced. Use the step-by-step controls.',
  'academy.educationalAnimation.manualPacing': 'The sequence will not advance to the next step automatically.',
  'academy.glossary.visual.ppe': 'Personal protective equipment',
  'academy.glossary.visual.sharps': 'Sharps container',
  'academy.glossary.visual.routes': 'Main exposure routes',
  'academy.glossary.visual.hygiene': 'Hand hygiene',
  'academy.reference.type': 'Source type',
  'academy.reference.type.guideline': 'Guideline',
  'academy.reference.type.systematicReview': 'Systematic review',
  'academy.reference.type.primaryStudy': 'Primary study',
  'academy.reference.type.policy': 'Policy or institutional document',
  'academy.reference.type.technical': 'Technical documentation',
  'academy.reference.type.other': 'Other source',
  'academy.reference.context': 'Reference context',
  'academy.reference.limitations': 'Stated limitations',
  'academy.reference.listed': 'Reference listed in educational content; its presence does not constitute clinical approval.',
  'academy.reference.external': 'Open external resource',
  'academy.reference.externalOffline': 'This external resource requires an Internet connection and will not be downloaded automatically.',
  'academy.reference.externalError': 'Unable to open this external resource.',
  'academy.reference.localArtifact': 'Local resource noted',
  'academy.reference.provenance': 'Provenance',
  'academy.reference.provenance.tunisianLaw': 'Tunisian legislation',
  'academy.reference.provenance.tunisianOfficialGuidance': 'Tunisian official guidance',
  'academy.reference.provenance.internationalStandard': 'International standard',
  'academy.reference.provenance.internationalOfficialGuidance': 'International official guidance',
  'academy.reference.provenance.peerReviewedResearch': 'Peer-reviewed research',
  'academy.reference.provenance.professionalRecommendation': 'Professional recommendation',
  'academy.reference.provenance.institutionalProcedure': 'Institutional procedure',
  'academy.reference.provenance.educationalReference': 'Educational reference',
  'academy.reference.provenance.unverified': 'Unverified provenance',
  'academy.reference.jurisdiction': 'Jurisdiction',
  'academy.reference.retrievalStatus': 'Verification status',
  'academy.reference.retrieval.archivedLocalArtifact': 'Archived local copy',
  'academy.reference.retrieval.verifiedMetadataOnline': 'Verified metadata online',
  'academy.reference.retrieval.reportedUrlOnly': 'Reported URL without archived full text',
  'academy.reference.retrieval.unverified': 'Unverified',
  'academy.reference.retrievedAt': 'Retrieved on',
  'academy.reference.undatedPrimaryArtifact': 'Undated primary document',
  'academy.reference.discrepancyUnresolved': 'Unresolved bibliographic conflict',
  'academy.reference.discrepancyTension': 'Bibliographic metadata note',
  'academy.reference.recordedValues': 'Recorded values',
  'academy.reference.requiredEvidence': 'Verification required',
  'academy.references.title': 'Sources & evidence',
  'academy.references.subtitle': 'Provenance, context, and limitations of published references',
  'academy.references.boundaryNotice': 'Read-only evidence centre. Only references linked to published educational content appear here. Listing a source does not constitute clinical approval or a Tunisian institutional protocol; clinical guidelines awaiting medical review remain unpublished.',
  'academy.references.emptyTitle': 'No published references yet',
  'academy.references.emptyBody': 'Sources will appear here once published lessons reference them.',
  'academy.references.filterAll': 'All',
  'academy.references.relatedLessons': 'Linked published lessons',
  'academy.references.claimLocators': 'Traceability locators',
  'academy.progress.title': 'My learning progress',
  'academy.progress.empty': 'No published modules are available to show progress.',
  'academy.progress.privacyNotice': 'This progress stays available during the current app session, including when you move between screens. It is held only in memory, is not saved for a later session, and will be erased if you reset it. It is not tied to an account, role, or research data.',
  'academy.progress.moduleViewed': 'Module viewed',
  'academy.progress.moduleNotViewed': 'Module not viewed',
  'academy.progress.moduleCoverage': '{completed} of {total} lessons with all interactions completed',
  'academy.progress.lessonNotStarted': 'Not started',
  'academy.progress.lessonInProgress': 'In progress',
  'academy.progress.lessonCompleted': 'All interactions verified',
  'academy.progress.lessonNeedsReview': 'Needs review after attempt',
  'academy.progress.lessonUngradedExplored': 'Participation explored (ungraded)',
  'academy.progress.verifiedCardTitle': 'Verified interactions this session',
  'academy.progress.verifiedCardLabel': 'Graded activities with correct response observed',
  'academy.progress.verifiedCardSubLabel': 'Does not indicate clinical competence or certification',
  'academy.progress.breakdownSummary': 'Correct: {correct} · Needs review: {needsReview} · Explored ungraded: {ungraded}',
  'academy.progress.activityNotStarted': 'Not started',
  'academy.progress.activityAttempted': 'Attempt recorded',
  'academy.progress.activityCompleted': 'Interaction completed',
  'academy.progress.activityCorrect': 'Interaction completed · correct response observed',
  'academy.progress.activityIncorrect': 'Attempt recorded · needs review (incorrect response observed)',
  'academy.progress.activityUngraded': 'Participation explored · not graded',
  'academy.progress.activityLabel': 'Activity {number}',
  'academy.progress.firstAttempt': 'First attempt: {outcome}',
  'academy.progress.retriesCount': 'Retries: {count}',
  'academy.progress.hintViewed': 'Optional hint viewed',
  'academy.progress.outcomeCorrect': 'correct',
  'academy.progress.outcomeIncorrect': 'incorrect',
  'academy.progress.outcomeUngraded': 'not graded',
  'academy.progress.reset': 'Clear this session’s progress',
  'academy.progress.resetTitle': 'Clear progress?',
  'academy.progress.resetBody': 'All temporary learning indicators and revision reminders from this app session will be erased.',
  'academy.progress.resetConfirm': 'Clear',
  'academy.progress.cancel': 'Cancel',
  'academy.search.title': 'Search Academy',
  'academy.search.inputLabel': 'Search educational resources',
  'academy.search.placeholder': 'Topic, lesson, term…',
  'academy.search.clear': 'Clear search',
  'academy.search.prompt': 'Search published modules, lessons, terms, and references.',
  'academy.search.noResults': 'No results match this search.',
  'academy.search.noPublishedContent': 'No educational content is published in this language yet.',
  'academy.search.filter.all': 'All',
  'academy.search.noCategoryPublished': 'No published content in “{category}” yet.',
  'academy.search.noCategoryResults': 'No results in “{category}” match this search.',
  'academy.search.categoryPrompt': 'Published content in “{category}” ({count}):',
  'academy.search.type.module': 'Module',
  'academy.search.type.lesson': 'Lesson',
  'academy.search.type.glossary': 'Glossary',
  'academy.search.type.reference': 'Reference',
  'academy.backToAccess': 'Back to access',
  'academy.empty.title': 'Academy content is being prepared',
  'academy.empty.body': 'Published learning modules will appear here when they are ready.',
  'academy.module.published': 'Published',
  'academy.module.open': 'Open module',
  'academy.module.noLessons': 'No published lessons are available in this module yet.',
  'academy.module.notFound': 'This published module could not be found.',
  'academy.lesson.open': 'Open lesson',
  'academy.lesson.notFound': 'This published lesson could not be found.',
  'academy.lesson.completed': 'All interactions completed',
  'academy.module.objectives': 'Module objectives',
  'academy.objective.notStarted': 'Not started',
  'academy.objective.inProgress': 'In progress',
  'academy.objective.completed': 'Completed',
  'academy.objective.correctResponseObserved': 'Latest response correct (provisional observation)',
  'academy.objective.dueForRevision': 'Due for revision',
  'academy.preview.open': 'Open synthetic preview',
  'academy.preview.exit': 'Exit preview',
  'academy.preview.label': 'Synthetic preview',
  'academy.preview.banner': 'Synthetic preview — this journey is not in the published catalogue.',
  'academy.dashboard.title': 'My learning',
  'academy.dashboard.lessons': 'Lessons with all interactions completed',
  'academy.dashboard.objectivesLatestResponseCorrect': 'Objectives whose latest response was correct',
  'academy.dashboard.continue': 'Continue learning',
  'academy.dashboard.revisionDue': '{count} objective(s) due for revision',
  'academy.supplementary.title': 'Supplementary practice',
  'academy.supplementary.description': 'Optional active-retrieval practice, separate from the core curriculum.',
  'academy.landing.curriculumTitle': 'Core curriculum',
  'academy.landing.toolsTitle': 'Learning tools',
  'academy.landing.toolsPreparingNote': 'Additional tools will appear here once their content is published.',
  'academy.landing.start': 'Start learning',
  'academy.landing.corePendingNote': 'Core AES modules are awaiting clinical and editorial review; the published resources below remain open to browse.',
  'academy.landing.allCompletedNote': 'All currently published resources have been covered for this session.',
  'academy.landing.openPracticeAction': 'Practice published questions',
  'academy.module.startLesson': 'Start: {lesson}',
  'academy.module.continueLesson': 'Continue: {lesson}',
  'academy.module.completedSummary': 'All lessons in this module have been reviewed for this session.',
  'academy.lesson.completedSummary': 'Interactions completed for this lesson in this session.',
  'academy.lesson.completedHint': 'You can move to the next step or return to the catalogue.',
  'academy.lesson.nextLesson': 'Next lesson: {lesson}',
  'academy.lesson.backToModule': 'Back to module',
  'academy.lesson.backToRevision': 'Back to revision',
  'academy.lesson.backToAcademy': 'Back to Academy',
  'academy.lesson.estimatedRead': 'About {minutes} min',
  'academy.lesson.position': 'Lesson {current} of {total}',
  'academy.lesson.revisionContext': 'Focused review for this objective',
  'academy.section.label.warning': 'Key boundary',
  'academy.section.label.summary': 'Takeaway',
  'academy.section.label.reflection': 'Pause and think',
  'academy.section.label.source': 'Source and scope',
  'academy.session.reset': 'Reset session',
  'academy.session.back': 'Previous step',
  'academy.session.forward': 'Next step',
  'academy.session.orientation': 'In this session',
  'academy.glossary.viewFullTerm': 'Open full glossary entry',
  'academy.revision.title': 'Revision',
  'academy.revision.subtitle': 'Review objectives that need another attempt.',
  'academy.revision.explanation': 'These reminders are provisional invitations to revisit an objective, based on a recorded response or an indicative interval that has not been validated. They are not judgments of failure or ability; a recorded answer is an observation, not proof of mastery. Progress stays available during this app session, but is not saved for a later session.',
  'academy.revision.emptyTitle': 'No revision due',
  'academy.revision.emptyBody': 'No objective currently needs another review.',
  'academy.revision.unavailable': 'No suitable activity is available for this objective.',
  'academy.revision.reasonIncorrect': 'A previous incorrect response may make another attempt useful; this invitation is not a judgment.',
  'academy.revision.reasonWeak': 'A previous incorrect response may make another attempt useful.',
  'academy.revision.reasonScheduled': 'Provisional reminder from a session-only indicative interval (not saved after closing and not validated to measure retention).',
  'academy.revision.dueNow': 'You can revisit this objective',
  'academy.revision.scheduled': 'Scheduled for a later step',
  'academy.revision.open': 'Open revision activity',
  'academy.revision.upcomingTitle': 'Provisional reminders in this session',
  'academy.revision.upcomingBody': 'These indicative reminders stay only in session memory and are not saved after you close the app. You can revisit any objective early for practice without changing session intervals.',
  'academy.revision.reviewEarly': 'Review early (practice only)',
  'academy.loading': 'Loading Academy content…',
  'academy.loadError': 'Academy content could not be loaded. Please try again.',
  'academy.retry': 'Try again',
  'academy.backToCatalogue': 'Back to catalogue',
  'academy.minutes': 'min',
  'academy.activitiesUnavailable': 'Activities for this lesson are not available yet.',
  'academy.activity.submit': 'Submit answer',
  'academy.activity.retry': 'Try again',
  'academy.activity.showHint': 'Show hint',
  'academy.activity.hideHint': 'Hide hint',
  'academy.activity.hintLabel': 'Optional hint',
  'academy.activity.correct': 'Correct answer.',
  'academy.activity.incorrect': 'This does not match the expected answer.',
  'academy.activity.expectedAnswer': 'Expected answer',
  'academy.feedback.answerSpecific': 'Why this answer',
  'academy.feedback.outcome': 'Key point',
  'academy.feedback.rationale': 'Why',
  'academy.feedback.answerExplanation': 'Why this choice does not fit',
  'academy.feedback.takeaway': 'Takeaway',
  'academy.feedback.boundary': 'Important boundary',
  'academy.feedback.nextStep': 'Next step',
  'academy.activity.multiSelectHint': 'Select all that apply.',
  'academy.activity.selectExactly': 'Select exactly {count} options.',
  'academy.activity.selectRange': 'Select between {minimum} and {maximum} options.',
  'academy.activity.moveUp': 'Move up',
  'academy.activity.moveDown': 'Move down',
  'academy.activity.matchWith': 'Match',
  'academy.activity.matchingOneToOne': 'Match each item to a distinct option.',
  'academy.activity.matchingReuseAllowed': 'Match each item to a matching option; the same option may be reused.',
  'academy.activity.unavailable': 'This published activity is unavailable in the selected language.',
  'academy.activity.scenarioUnavailable': 'Scenario activities are not supported yet.',
  'academy.constructedRecall.responseLabel': 'Your answer, in your own words',
  'academy.constructedRecall.placeholder': 'Write a few words, or reveal the model without answering.',
  'academy.constructedRecall.privacy': 'Your text stays temporarily on this screen. It is not saved or assessed.',
  'academy.constructedRecall.reveal': 'Reveal model answer',
  'academy.constructedRecall.modelAnswer': 'Model answer',
  'academy.constructedRecall.comparisonLabel': 'How to compare',
  'academy.constructedRecall.reflectionLabel': 'Reflection prompt',
  'academy.constructedRecall.retry': 'Clear and try again',
  'academy.scenario.instructions': 'Select a choice, then confirm to continue.',
  'academy.scenario.step': 'Step {step}',
  'academy.scenario.confirm': 'Confirm choice',
  'academy.scenario.complete': 'Scenario complete.',
  'academy.scenario.review': 'Review completed scenario',
  'academy.reader.disclaimer': 'Learning content alone does not certify clinical competence.',
  'academy.orchestrator.title': 'Optional next-step suggestion',
  'academy.orchestrator.reason.next': 'This activity follows the authored lesson order. You can continue through the lesson another way.',
  'academy.orchestrator.reason.incorrect': 'A previous response to this objective was incorrect. This related activity offers another opportunity to revisit the material; this is not a judgment.',
  'academy.orchestrator.reason.hint': 'An optional hint was viewed. This activity remains an opportunity to practice; hint use does not describe your learning level.',
  'academy.orchestrator.reason.ungraded': 'The previous interaction was ungraded participation. This activity continues the authored sequence.',
  'academy.orchestrator.reason.revision': 'A provisional revision reminder is available for this objective. Revisiting this activity is optional; the schedule is not a validated measure of retention.',
  'academy.section.imageUnavailable': 'This local image is not available in this version.',
  'academy.section.objectiveUnavailable': 'This published objective is unavailable.',
  'academy.section.contentUnavailable': 'This content is unavailable in the selected language.',
  'onboarding.lang.overline': 'SYSTEM LANGUAGE',
  'onboarding.lang.title': 'Choose your language',
  'onboarding.lang.subtitle': 'Select the display language for the hospital demonstration prototype.',
  'onboarding.continue': 'Continue',
  'onboarding.disclaimer.title': 'Warning — Demonstration Prototype',
  'onboarding.disclaimer.badge': 'ACADEMIC PFE PROTOCOL',
  'onboarding.disclaimer.p1': '1. This software is an academic graduation project (PFE) prototype. All data, incidents, personnel, and IDs are 100% synthetic.',
  'onboarding.disclaimer.p2': '2. No real medical data is stored or transmitted. The system operates strictly offline on a local SQLite database.',
  'onboarding.disclaimer.p3': '3. This application is not a certified medical device and does not perform autonomous clinical triage or drug prescription.',
  'onboarding.disclaimer.p4': '4. This prototype does not replace emergency medical care. In case of actual exposure, immediately follow your institution\'s emergency protocol and consult emergency medical services without delay.',
  'onboarding.disclaimer.checkbox': 'I understand the academic nature of the prototype and the synthetic nature of the data.',
  'onboarding.disclaimer.accept': 'Accept and Continue',
  'onboarding.picker.title': 'Demonstration Accounts',
  'onboarding.picker.subtitle': 'Select one of the 5 canonical roles to explore operational workflows and authorization boundaries.',
  'onboarding.picker.syntheticNotice': 'Local synthetic accounts with no password. Identifiers (e.g. NURSE-001) are demonstration codes for evaluators.',
  'onboarding.picker.enter': 'Enter Workspace',
  'onboarding.picker.role1.code': 'NURSE-001',
  'onboarding.picker.role1.title': 'Exposed Healthcare Professional',
  'onboarding.picker.role1.desc': 'AES incident declaration and tracking of own records.',
  'onboarding.picker.role2.code': 'ADMIN-001',
  'onboarding.picker.role2.title': 'Nurse Supervisor / Nursing Directorate',
  'onboarding.picker.role2.desc': 'Administrative review, correction requests, and validation.',
  'onboarding.picker.role3.code': 'OCC-001',
  'onboarding.picker.role3.title': 'Occupational Health (OH)',
  'onboarding.picker.role3.desc': 'Clinical follow-up and administrative management of post-exposure coordination.',
  'onboarding.picker.role4.code': 'QUAL-001',
  'onboarding.picker.role4.title': 'Quality & Risk Management',
  'onboarding.picker.role4.desc': 'Aggregated epidemiological surveillance and CAPA corrective actions.',
  'onboarding.picker.role5.code': 'ADMIN-TECH',
  'onboarding.picker.role5.title': 'Technical Administrator',
  'onboarding.picker.role5.desc': 'Prototype diagnostics and synthetic demonstration data reset.',

  // ─── Phase 2E.1.4.3: Batch 4 Declaration List & Details ───
  'list.filter.all': 'All',
  'list.filter.draft': 'Drafts',
  'list.filter.submitted': 'Submitted',
  'list.filter.under_review': 'Under Review',
  'list.filter.closed': 'Closed',
  'list.searchLabel': 'Search declarations',
  'list.searchPlaceholder': 'Reference, date, or exposure type',
  'list.searchClear': 'Clear search',
  'list.searchEmpty': 'No declarations match this search',
  'list.adminQueueShortcut': 'Review Queue',
  'list.restrictedTitle': 'Restricted Access',
  'list.restrictedMessage': 'Your role does not permit access to the declaration list.',
  'list.incidentType': 'Exposure Type',
  'list.title.admin': 'All Declarations',
  'details.tab.summary': 'Summary',
  'details.tab.incident': 'Incident',
  'details.tab.measures': 'Measures',
  'details.tab.status': 'Status',
  'details.tab.followup': 'Follow-up',
  'details.followup.noCoordination': 'No occupational health follow-up recorded.',
  'details.followup.coordinationStatus': 'Follow-up Status',
  'details.followup.coordinationDate': 'Initiated',
  'details.followup.updatedAt': 'Updated',
  'details.followup.adminSummary': 'Coordination Summary (Administrative)',
  'details.followup.reason': 'Coordination Reason',
  'details.followup.acknowledgedAt': 'Acknowledged',
  'details.followup.completedAt': 'Completed',
  'details.restrictedAccess': 'Unauthorized Access',
  'details.notFound': 'Declaration not found.',
  'details.reviewHistory': 'Review History',
  'details.reviewAction': 'Review Declaration',
  'details.createCoordination': 'Initiate OH Follow-up',
  'details.respondToCorrection': 'Respond to Correction Request',
  'details.correctionPending': 'A correction has been requested for this declaration.',
};

const ar: TranslationMap = {
  // Extra keys
  'navigation.back': 'رجوع',
  'navigation.tab.home': 'الرئيسية',
  'navigation.tab.education': 'التثقيف',
  'navigation.tab.report': 'الإبلاغ عن تعرض',
  'navigation.tab.care': 'رعايتي',
  'navigation.tab.declare': 'الإبلاغ',
  'navigation.tab.followup': 'المتابعة',
  'navigation.tab.prevention': 'الوقاية',
  'navigation.tab.profile': 'الملف الشخصي',
  'navigation.tab.accessibility': 'التنقل الرئيسي',
  'workspace.nav.title': 'مساحة SANAD',
  'role.accessDenied': 'لا يملك هذا الوضع صلاحية الوصول إلى هذه الشاشة.',
  'profile.nurse.title': 'الملف الشخصي',
  'profile.nurse.role': 'ممرض/ة',
  'profile.nurse.clinicianMode': 'وضع طبيب الصحة المهنية',
  'profile.nurse.clinicianModeDescription': 'وصول تجريبي محدود إلى مسارات الرعاية المصرح بها.',
  'profile.nurse.privacyTitle': 'الخصوصية والبيانات المحلية',
  'profile.nurse.privacy': 'تقتصر السجلات الشخصية على سياق العرض المحلي. لا تُدخل بيانات حقيقية في هذا النموذج الأولي.',
  'nurse.profile.theme': 'السمة',
  'theme.appearance': 'المظهر',
  'theme.system': 'النظام',
  'biometric.settingsTitle': 'المصادقة الحيوية',
  'biometric.settingsDescription': 'استخدم المصادقة الأصلية للجهاز لقفل SANAD عند العودة إليه. الخيار غير مفعّل افتراضياً ويعتمد على أجهزة الجهاز وطريقة المصادقة المسجلة.',
  'biometric.settingsHint': 'تفعيل أو إلغاء قفل المصادقة الحيوية',
  'biometric.unavailableHint': 'المصادقة الأصلية غير متاحة على هذا الجهاز',
  'biometric.enabled': 'مفعّل',
  'biometric.disabled': 'غير مفعّل',
  'biometric.unavailable': 'غير متاح',
  'biometric.unavailableDescription': 'لا يمكن تفعيل القفل الحيوي لأن جهازاً متوافقاً أو طريقة مصادقة مسجلة غير متاحة.',
  'biometric.promptTitle': 'فتح SANAD',
  'biometric.promptSubtitle': 'استخدم المصادقة الأصلية لهذا الجهاز.',
  'biometric.cancel': 'إلغاء',
  'biometric.lockTitle': 'SANAD مقفل',
  'biometric.lockBody': 'أجرِ المصادقة باستخدام نظام الجهاز للمتابعة.',
  'biometric.cancelled': 'تم إلغاء المصادقة. يمكنك إعادة المحاولة أو إلغاء القفل.',
  'biometric.failed': 'لم يتم التعرف على المصادقة. أعد المحاولة أو ألغِ القفل.',
  'biometric.lockout': 'الطريقة الأصلية مقفلة مؤقتاً. أعد المحاولة لاحقاً أو ألغِ القفل.',
  'biometric.retry': 'إعادة المحاولة',
  'biometric.disableAndContinue': 'إلغاء القفل والمتابعة',
  'nurse.profile.prototype': 'SANAD نموذج أكاديمي يعمل دون اتصال. لا يحل محل الاستشارة الطبية ولا يقدم تشخيصاً أو وصفة.',
  'nurse.home.title': 'الرئيسية - SANAD',
  'nurse.home.subtitle': 'إرشادات فورية ومصادر تعليمية ومتابعة شخصية.',
  'nurse.home.urgentTitle': 'تعرض للدم؟ معلومات طارئة',
  'nurse.home.urgentDescription': 'المحتوى بانتظار الاعتماد الطبي. راجع التوجيه المتاح.',
  'nurse.home.quickAccess': 'وصول سريع',
  'nurse.home.academySection': 'الأكاديمية المستقلة',
  'nurse.home.disclaimer': 'يجب اعتماد المحتوى السريري طبياً. لا يشخّص SANAD ولا يصف العلاج.',
  'nurse.home.newReport': 'بلاغ جديد',
  'nurse.home.newReportDescription': 'فتح نموذج التصريح بوقوع تعرض.',
  'nurse.home.myIncidents': 'حوادثي',
  'nurse.home.myIncidentsDescription': 'عرض الحوادث المسجلة.',
  'nurse.education.title': 'التثقيف حول التعرض',
  'nurse.education.description': 'اختر بين وحدات أكاديمية SANAD العامة ومركز المساعدة لمصطلحات التبليغ والاستخدام.',
  'nurse.education.reviewNotice': 'المحتوى السريري والوحدات التعليمية بانتظار مراجعة الطبيب المشرف.',
  'nurse.education.glossaryTitle': 'مركز المساعدة ومصطلحات التعرّض',
  'nurse.education.glossaryDescription': 'دليل الاستخدام دون اتصال وتعريفات التبليغ العملية (منفصل عن دروس الأكاديمية).',
  'nurse.education.academyTitle': 'أكاديمية SANAD',
  'nurse.education.academyDescription': 'وحدات تعليمية منظمة وتدريب وبحث تعليمي دون اتصال.',
  'nurse.report.title': 'الإبلاغ عن تعرض',
  'nurse.report.description': 'لا يتوقف الوصول إلى المعلومات العاجلة على إكمال نموذج.',
  'nurse.report.captureTitle': 'تسجيل واقعة',
  'nurse.report.captureDescription': 'سجّل التعرض دون اتصال في مساحة شخصية. لا تُدخل بيانات حقيقية.',
  'nurse.care.title': 'رعايتي',
  'nurse.care.description': 'راجع الوقائع المحفوظة ومعلومات التوجيه العامة للرعاية.',
  'nurse.care.orientation': 'عند حدوث تعرض حقيقي، تواصل حضورياً مع طبيب الصحة المهنية أو المرجع الطبي المحدد.',
  'nurse.care.recordsTitle': 'الوقائع المسجلة',
  'nurse.care.loadError': 'تعذر تحميل العناصر. أعد المحاولة عند توفر قاعدة البيانات المحلية.',
  'nurse.care.empty': 'لا توجد وقائع مسجلة حالياً.',
  'nurse.care.recorded': 'واقعة شخصية',
  'nurse.care.savedLocally': 'حُفظت محلياً',
  'nurse.care.draftAction': 'استئناف في شاشة التصريح',
  'pdf.export.action': 'تصدير ملخص PDF',
  'pdf.export.generating': 'جارٍ إنشاء PDF محلياً...',
  'pdf.export.openingShare': 'الملف جاهز. تم فتح نافذة المشاركة.',
  'pdf.export.success': 'تم إنشاء PDF محلياً.',
  'pdf.export.error': 'تعذر إنشاء PDF أو مشاركته.',
  'pdf.export.unavailable': 'المشاركة بصيغة PDF غير متاحة على هذا الجهاز.',
  'care.followup.assigned': 'خطة متابعة مسندة.',
  'care.followup.assignedAction': 'عرض المتابعة المتاحة.',
  'care.followup.noPlanAction': 'عرض معلومات الرعاية المتاحة.',
  'care.plan.confirmTitle': 'إنشاء خطة متابعة؟',
  'care.plan.confirmMessage': 'ستُربط الخطة محلياً بهذه الواقعة التركيبية.',
  'care.orientation.heading': 'التوجيه الطبي',
  'care.orientation.body': 'تواصل حضورياً مع طبيب الصحة المهنية أو المرجع الطبي المحدد للتقييم.',
  'care.orientation.inPersonOnly': 'لا يوفر SANAD استشارة عن بُعد أو اختياراً آلياً للعلاج أو تفسيراً سريرياً.',
  'pillarB.title': 'التحضير للاستشارة',
  'pillarB.purpose': 'جهز معلومات مفيدة للاستشارة المهنية دون أن يحلّ التطبيق محل الطبيب.',
  'pillarB.notClinicalDecision': 'ينظم SANAD التحضير فقط. لا يشخص ولا يحسب مخاطر ولا يختار علاجاً.',
  'pillarB.reviewTitle': 'المعلومات المنقولة من التعرض',
  'pillarB.exposureType': 'نوع التعرض',
  'pillarB.exposureDate': 'التاريخ أو الفترة',
  'pillarB.bodyFluid': 'السائل الجسدي',
  'pillarB.unknown': 'غير معروف',
  'pillarB.uncertain': 'غير مؤكد',
  'pillarB.accept': 'قبول النقل',
  'pillarB.decline': 'رفض النقل',
  'pillarB.accepted': 'تم قبول النقل بعد تأكيدك.',
  'pillarB.declineComplete': 'تم رفض النقل. لم تُنقل أي معلومات.',
  'pillarB.unavailable': 'معلومات التحضير غير متاحة. اتركها فارغة بدلاً من اختراع إجابة.',
  'pillarB.openPreparation': 'التحضير لاستشارة',
  'pillarB.questionsTitle': 'أسئلتي للطبيب',
  'pillarB.questionPlaceholder': 'السؤال الذي أريد طرحه',
  'pillarB.addQuestion': 'إضافة السؤال',
  'pillarB.userProvided': 'معلوماتك',
  'pillarB.clinicianTitle': 'تعليمات قدمها الطبيب',
  'pillarB.clinicianDisclaimer': 'أضف فقط المعلومات التي تلقيتها صراحةً من الطبيب وحدد مصدرها.',
  'pillarB.clinicianProvided': 'معلومات الطبيب',
  'pillarB.attributionPlaceholder': 'المختص أو الجهة التي قدمت المعلومة',
  'pillarB.instructionPlaceholder': 'النص الذي تم تلقيه',
  'pillarB.addInstruction': 'إضافة المعلومة',
  'pillarB.reset': 'إعادة الضبط',
  'pillarB.leave': 'الخروج',
  'pillarB.percutaneous': 'اختراقي',
  'pillarB.mucocutaneous': 'غشائي مخاطي',
  'pillarB.otherExposure': 'آخر',
  'pillarB.blood': 'دم',
  'pillarB.potentialFluid': 'سائل قد يكون معدياً',
  'care.consultation.heading': 'هل تمت الاستشارة الطبية؟',
  'care.consultation.pending': 'قيد الانتظار',
  'care.consultation.yes': 'نعم',
  'care.consultation.no': 'لا',
  'care.consultation.provenanceNurse': 'أكدتَ ذلك',
  'care.consultation.provenanceClinician': 'أكده الطبيب',
  'care.j0.heading': 'حالة فحوصات خط الأساس J0',
  'care.j0.pending': 'قيد الانتظار',
  'care.j0.completed': 'مكتمل',
  'care.j0.notApplicable': 'غير مطلوب حسب الطبيب',
  'care.j15.conditional': 'موعد J15 مشروط ويبقى غير نشط ما لم يحدده الطبيب صراحةً وفق البروتوكول المعتمد.',
  'care.j15.indicated': 'حدده الطبيب',
  'care.followup.heading': 'متابعتي',
  'care.followup.noPlan': 'لم تُسند خطة متابعة. تواصل حضورياً مع المرجع الطبي.',
  'care.followup.loadError': 'تعذر تحميل المتابعة المحلية. حاول مرة أخرى.',
  'care.followup.saved': 'حُفظت الحالة محلياً.',
  'care.followup.summaryTitle': 'ملخص المتابعة البياني',
  'care.followup.timelineTitle': 'التسلسل الزمني لخطة المتابعة',
  'timeline.tone.success': 'نجاح',
  'timeline.tone.info': 'معلومات',
  'timeline.tone.warning': 'تحذير',
  'timeline.tone.neutral': 'محايد',
  'care.followup.completedCount': 'مكتملة',
  'care.followup.dueCount': 'مستحقة',
  'care.followup.upcomingCount': 'قادمة',
  'care.followup.pendingCount': 'قيد الانتظار',
  'care.followup.noMilestones': 'لا يوجد موعد متابعة محدد في هذه الخطة.',
  'care.followup.dateUnknown': 'التاريخ غير محدد',
  'care.followup.nextStep': 'الخطوة المخطط لها التالية:',
  'care.followup.onDate': 'المقرر في',
  'care.followup.overdue': 'واجبة منذ',
  'care.followup.dateConfirm': '— ينتظر تأكيد الطبيب للتاريخ',
  'care.followup.noRemainingStep': 'لا توجد خطوات متبقية مخطط لها.',
  'care.dashboard.title': 'نظرة عامة على المتابعة',
  'care.dashboard.description': 'خطط الرعاية المسندة إليك.',
  'care.dashboard.assignedPlans': 'الخطط المسندة',
  'care.dashboard.attentionPlans': 'خطط تحتاج إلى مراجعة',
  'care.dashboard.dueMilestones': 'مراحل مستحقة',
  'care.dashboard.upcomingMilestones': 'مراحل قادمة',
  'care.dashboard.completedMilestones': 'مراحل مكتملة',
  'care.dashboard.pendingPlans': 'خطط غير مكتملة',
  'care.dashboard.relevantPlans': 'خطط للمراجعة',
  'care.dashboard.openPlan': 'فتح الخطة',
  'care.dashboard.nextMilestone': 'المرحلة التالية',
  'care.dashboard.noNextMilestone': 'لا توجد مرحلة تالية محددة',
  'care.dashboard.empty': 'لا توجد خطة متابعة مسندة إليك.',
  'care.dashboard.unavailable': 'تعذر تحميل لوحة المتابعة المحلية.',
  'care.milestone.J0': 'J0 — حالة خط الأساس',
  'care.milestone.J15': 'J15 — متابعة مشروطة',
  'care.milestone.M1_5': 'M1.5 — متابعة',
  'care.milestone.M3': 'M3 — متابعة',
  'care.milestone.planned': 'مخطط',
  'care.milestone.completed': 'مكتمل',
  'care.milestone.notApplicable': 'غير منطبق',
  'care.milestone.deferred': 'مؤجل',
  'care.reminder.title': 'تذكير بالمتابعة',
  'care.reminder.upcoming_soon': 'اقترب موعد متابعة.',
  'care.reminder.due_today': 'موعد متابعة مستحق اليوم.',
  'care.reminder.overdue': 'تأخر موعد متابعة مخطط. تواصل مع المرجع الطبي.',
  'care.reminder.backgroundNotice': 'تذكيرات المتابعة السريرية غير متاحة حتى يتم التحقق من بروتوكول معتمد.',
  'care.guidance.approved': 'تم التحقق من بروتوكول معتمد. لا يتم حفظ جداول سريرية جديدة في هذا الإصدار.',
  'care.guidance.awaitingApproval': 'البروتوكول بانتظار الاعتماد. لا يمكن تفعيل خطة أو جدول أو تذكير سريري.',
  'care.guidance.unavailable': 'الإرشادات السريرية المعتمدة غير متاحة. لن يتم عرض توصية أو جدول.',
  'care.guidance.noSchedule': 'لا يتضمن هذا السجل جدولاً سريرياً معتمداً متاحاً.',
  'care.clinician.queueTitle': 'السجلات السريرية المحفوظة (للعرض فقط)',
  'care.clinician.unassignedTitle': 'الوقائع المسجلة',
  'care.clinician.empty': 'لا توجد متابعة مسندة أو وقائع بانتظار التوجيه.',
  'care.clinician.assign': 'إنشاء خطة متابعة',
  'care.clinician.viewIncident': 'عرض الواقعة',
  'care.clinician.detailTitle': 'خطة الرعاية',
  'care.clinician.incidentReference': 'المرجع المحلي للواقعة',
  'care.clinician.activateJ15': 'تفعيل J15 وفق البروتوكول المعتمد',
  'care.clinician.disableJ15': 'إلغاء تفعيل J15',
  'care.clinician.privateNote': 'ملاحظة سريرية سرية — تظهر فقط في وضع الطبيب المصرح به.',
  'care.clinician.savePlan': 'حفظ الخطة محلياً',
  'care.clinician.actionError': 'تعذر تنفيذ الإجراء. تحقق من الخطة المحلية وحاول مجدداً.',
  'care.clinician.planCreated': 'حُفظت خطة المتابعة محلياً.',
  'nurse.urgent.title': 'الخطوات الأولى فوراً',
  'nurse.urgent.reviewPending': 'المحتوى بانتظار الاعتماد الطبي',
  'nurse.urgent.body': 'لا يقدم SANAD بروتوكولاً سريرياً مستقلاً.',
  'nurse.urgent.doNotSqueeze': 'تنبيه: لا تعصر الجرح ولا تحاول إحداث النزف.',
  'nurse.urgent.pendingDisclaimer': 'لا يصف SANAD علاجاً، ولا يقيّم المخاطر السريرية، ولا يحل محل التقييم الطبي الفوري. إعدادات المؤقت والمطهر بانتظار اعتماد الطبيب للبروتوكول المؤسسي.',
  'nurse.urgent.wash': 'اغسل جيداً بالماء والصابون.',
  'nurse.urgent.rinse': 'اشطف جيداً.',
  'nurse.urgent.antiseptic': 'مطهر معتمد من الطبيب — تُحدد المدة وفق البروتوكول المؤسسي.',
  'nurse.urgent.completed': 'تم',
  'nurse.urgent.notCompleted': 'لم يتم',
  'nurse.urgent.timerTitle': 'مؤقت إرشادي لمدة 5 دقائق',
  'nurse.urgent.timerDisclaimer': 'ارتباط المؤقت بخطوات الرعاية بانتظار اعتماد الطبيب المشرف. هذا ليس وصفة علاجية.',
  'nurse.urgent.timerInterrupted': 'توقف المؤقت عند مغادرة التطبيق للشاشة النشطة. تحقق من الوقت المتبقي قبل الاستئناف.',
  'nurse.urgent.start': 'ابدأ',
  'nurse.urgent.pause': 'إيقاف مؤقت',
  'nurse.urgent.reset': 'إعادة ضبط',
  'nurse.urgent.contact': 'عند حدوث تعرض حقيقي، تواصل سريعاً حضورياً مع طبيب الصحة المهنية أو المرجع الطبي المحدد.',
  'incident.title': 'تسجيل واقعة تعرض',
  'incident.disclaimer': 'لا يصف SANAD علاجاً، ولا يقيّم المخاطر السريرية، ولا يحل محل التقييم الطبي الفوري.',
  'incident.privacyNotice': 'لا تُدخل الأسماء أو تواريخ الميلاد أو أرقام الهوية أو الهواتف أو أرقام الملفات الاستشفائية أو أي معلومة تكشف هوية شخص.',
  'incident.date': 'التاريخ الدقيق للتعرض',
  'incident.dateLabel': 'تاريخ التعرض',
  'incident.time': 'الوقت الدقيق للتعرض (HH:MM)',
  'incident.timeLabel': 'وقت التعرض',
  'incident.timePlaceholder': 'HH:MM',
  'incident.localTimePolicy': 'يُحفظ التاريخ والوقت كما أُدخلا مع المنطقة الزمنية المحلية وفارقها. لا يُطبّق تغيير اليوم بتوقيت UTC.',
  'incident.invalidDate': 'أدخل تاريخاً صالحاً بالتنسيق YYYY-MM-DD.',
  'incident.invalidTime': 'أدخل وقتاً صالحاً بنظام 24 ساعة بالتنسيق HH:MM.',
  'incident.exposureType': 'نوع التعرض',
  'incident.exposure.percutaneous': 'عن طريق الجلد',
  'incident.exposure.mucocutaneous': 'مخاطي جلدي',
  'incident.exposure.other': 'أخرى',
  'incident.location': 'الموضع التشريحي (إعداد أولي)',
  'incident.location.hand': 'اليد',
  'incident.location.finger': 'الإصبع',
  'incident.location.eye': 'العين',
  'incident.location.mucousMembrane': 'غشاء مخاطي',
  'incident.mechanism': 'الجهاز أو الآلية',
  'incident.mechanism.hollowNeedle': 'إبرة مجوفة',
  'incident.mechanism.sutureNeedle': 'إبرة خياطة',
  'incident.mechanism.scalpel': 'مشرط',
  'incident.mechanism.otherSharp': 'أداة حادة أخرى',
  'incident.mechanism.splash': 'رذاذ',
  'incident.activity': 'النشاط التمريضي',
  'incident.activity.patientCare': 'رعاية المريض',
  'incident.activity.specimenHandling': 'التعامل مع عينة',
  'incident.activity.deviceDisposal': 'التخلص من الجهاز',
  'incident.activity.cleaning': 'التنظيف',
  'incident.sourceContext': 'سياق المصدر غير المحدد للهوية',
  'incident.bodyFluid': 'السائل الجسدي',
  'incident.bodyFluid.blood': 'الدم',
  'incident.bodyFluid.potentiallyInfectious': 'سائل جسدي قد يكون معدياً',
  'incident.bodyFluid.unknown': 'غير معروف',
  'incident.pepNote': 'ملاحظة شخصية عن الوقاية بعد التعرض',
  'incident.pepNotePlaceholder': 'ملاحظتك الشخصية، وليست تفسيراً سريرياً',
  'incident.personalLifecycle': 'الحالة الشخصية',
  'incident.personalLifecycle.draft': 'مسودة',
  'incident.personalLifecycle.recorded': 'مسجل',
  'incident.personalLifecycle.under_follow_up': 'قيد المتابعة',
  'incident.personalLifecycle.closed': 'مغلق',
  'incident.edit.action': 'تعديل السجل الشخصي',
  'incident.edit.description': 'راجع الحقول المصرح بها في هذا السجل.',
  'incident.closedEditBlocked': 'هذا السجل المغلق مؤرشف ولا يمكن تعديله.',
  'incident.source.notRecorded': 'غير مسجل',
  'incident.source.unknown': 'غير معروف',
  'incident.source.contextOnly': 'سياق عام فقط',
  'incident.option.other': 'أخرى',
  'incident.option.unknown': 'غير معروف',
  'incident.circumstances': 'ظروف موجزة',
  'incident.circumstancesPlaceholder': 'صف النشاط والظروف باختصار دون أي معرّفات شخصية.',
  'incident.saving': 'جارٍ الحفظ محلياً…',
  'incident.draftSaved': 'حُفظت المسودة محلياً.',
  'incident.draft': 'مسودة محلية',
  'incident.saveError': 'تعذر الحفظ. تحقق من السياق وحاول مجدداً.',
  'incident.restoreError': 'تعذر تحميل مسودتك المحلية حالياً. يرجى إعادة المحاولة قبل متابعة الإدخال.',
  'incident.recordErrorDetail': 'تعذر حفظ الحادث كسجل نهائي محلي. معلوماتك المدخلة ما زالت محفوظة على الشاشة؛ يمكنك المحاولة مجدداً.',
  'incident.draftFlushFailed': 'تعذر حفظ تعديلات المسودة محلياً قبل المغادرة. معلوماتك ما زالت ظاهرة على الشاشة؛ أعد المحاولة أو ابقَ في هذه الصفحة.',
  'incident.save': 'حفظ الواقعة',
  'incident.care': 'رعايتي',
  'incident.savedLocally': 'حُفظت محلياً',
  'incident.datePrecision': 'دقة التاريخ',
  'incident.datePrecision.exact': 'دقيق',
  'incident.datePrecision.approximate': 'تقريبي',
  'incident.datePrecision.unknown': 'غير معروف',
  'incident.dateStart': 'تاريخ البداية',
  'incident.dateEnd': 'تاريخ النهاية',
  'incident.dateUnknownRecorded': 'لم يُحدد التاريخ — سُجل كغير معروف',
  'incident.timePrecision': 'دقة الوقت',
  'incident.timePrecision.exact': 'دقيق',
  'incident.timePrecision.approximate': 'تقريبي',
  'incident.timePrecision.unknown': 'غير معروف',
  'incident.timeStart': 'وقت البداية',
  'incident.timeEnd': 'وقت النهاية',
  'incident.timeUnknownRecorded': 'لم يُحدد الوقت — سُجل كغير معروف',
  'incident.circumstancesCertainty': 'معرفة الظروف',
  'incident.circumstancesCertainty.known': 'معروفة',
  'incident.circumstancesCertainty.partial': 'معروفة جزئياً',
  'incident.circumstancesCertainty.unknown': 'غير معروفة',
  'incident.validationSummary': 'راجع الحقول المميزة قبل المتابعة.',
  'incident.dateRangeInvalid': 'يجب أن يكون تاريخ النهاية مساويًا لتاريخ البداية أو بعده.',
  'incident.timeRangeInvalid': 'يجب أن يكون وقت النهاية متسقًا مع وقت البداية.',
  'incident.confirmation': 'حُفظ سجلك الشخصي على هذا الجهاز. لا يتم إرسال أي معلومات إلى الموارد البشرية.',
  'incident.handoff.title': 'التسليم للمتابعة',
  'incident.handoff.description': 'تُمرَّر فقط البيانات الثلاثة المعتمدة بعد تأكيدك.',
  'incident.handoff.confirmTitle': 'تأكيد التسليم للمتابعة',
  'incident.handoff.confirmMessage': 'لن يُمرَّر سوى نوع التعرض وتاريخ التعرض وفئة السائل الجسدي.',
  'incident.handoff.accept': 'قبول',
  'incident.handoff.decline': 'رفض',
  'incident.handoff.accepted': 'تم تأكيد التسليم.',
  'incident.handoff.unavailable': 'تعذّر إنشاء التسليم.',
  'incident.delete.action': 'حذف نهائي',
  'incident.delete.description': 'حذف سجلك الشخصي بعد التحذير.',
  'incident.delete.confirmTitle': 'هل تريد حذف هذا السجل نهائيًا؟',
  'incident.delete.confirmMessage': 'يحذف هذا الإجراء السجل الشخصي ولا يحذف تلقائيًا المعلومات السريرية المستقلة.',
  'incident.delete.confirmButton': 'حذف',
  'incident.delete.error': 'تعذّر حذف السجل.',
  'incident.unavailableTitle': 'السجل غير متاح',
  'incident.unavailable': 'تعذر العثور على هذا السجل أو الوصول إليه في السياق الحالي. عُد إلى سجلاتك الشخصية أو أعد المحاولة.',
  'nurse.clinician.title': 'وضع الصحة المهنية',
  'nurse.clinician.description': 'مساحة عرض محدودة للحالات والإجراءات المصرح بها لمهني الصحة المهنية.',
  'nurse.clinician.openQueue': 'فتح قائمة الرعاية',
  'nurse.clinician.queueDescription': 'عرض الحالات المسندة وإدارة المتابعات المصرح بها.',
  'nurse.clinician.exit': 'العودة إلى وضع الممرض/ة',
  'theme.dark': 'داكن',
  'theme.light': 'فاتح',
  'prevention.create.acknowledgement.confirm': 'تأكيد العرض',
  'prevention.create.acknowledgement.inProgress': 'جاري تأكيد العرض...',
  'prevention.create.acknowledgement.error': 'خطأ أثناء تأكيد العرض',
  'prevention.create.result.title': 'تم إنشاء إجراء الوقاية',
  'prevention.create.result.recovery': 'استرداد الإجراء المنشأ',
  'prevention.create.uncertain': 'إنشاء غير مؤكد - الحالة معلقة',
  'prevention.create.reconcileAbsent': 'لم يتم العثور على الإجراء أثناء المطابقة',
  'prevention.create.reference': 'المرجع',
  'prevention.create.reconcile': 'مطابقة',
  'surveillance.filters.declarationCountLabel': 'عدد التصريحات',
  'surveillance.status.empty': 'لا توجد بيانات مراقبة متاحة',
  // REQUIRES_VALIDATION: Arabic translations should be reviewed by a qualified professional.
  'app.name': 'SANAD',
  'app.loading': '…جارٍ التحميل',
  'app.back': 'رجوع',
  'app.ok': 'حسنًا',
  'progress.back': 'رجوع',
  'progress.continue': 'متابعة',
  'progress.finish': 'إنهاء',
  'progress.label': 'التقدم',
  'progress.stepLabel': 'الخطوة {step} من {total}',
  'progress.valueText': '{value} من {max}، اكتمل {percentage}٪',
  'toast.close': 'إغلاق',
  'toast.draftSaved': 'تم حفظ المسودة',
  'toast.coordinationCreated': 'تم إنشاء التنسيق',
  'toast.followUpSaved': 'تم حفظ حدث المتابعة',
  'toast.notificationsRead': 'تم تحديد جميع الإشعارات كمقروءة',
  'toast.notificationsReadFailed': 'تعذر تحديث الإشعارات',
  'app.offline': 'غير متصل — البيانات المحلية متاحة',
  'db.initializing': '…جارٍ تهيئة قاعدة البيانات',
  'db.ready': 'قاعدة البيانات جاهزة',
  'db.error': 'خطأ في قاعدة البيانات',
  'db.retry': 'إعادة المحاولة',
  'app.retry': 'إعادة المحاولة',
  'sanad.accordion.expand': 'توسيع',
  'sanad.accordion.collapse': 'طي',

  'nav.declarations': 'تصريحات AES',
  'nav.newDeclaration': 'تصريح جديد',
  'nav.declarationDetails': 'تفاصيل التصريح',
  'nav.back': 'رجوع',

  'list.title': 'تصريحاتي',
  'list.empty': 'لا توجد تصريحات',
  'list.emptySubtitle': 'اضغط على الزر أدناه لإنشاء أول تصريح.',
  'list.newButton': 'تصريح جديد',
  'list.refNumber': 'المرجع',
  'list.refUnavailable': 'المرجع غير متاح',
  'list.incidentDate': 'تاريخ الحادثة',
  'list.status': 'الحالة',

  'form.title.new': 'تصريح AES جديد',
  'form.title.edit': 'تعديل المسودة',
  'form.unauthorized': 'هذه الشاشة مخصصة للممارس الذي أبلغ عن الحادث.',
  'form.incidentDate': 'تاريخ ووقت الحادثة',
  'form.incidentDate.placeholder': 'YYYY-MM-DD',
  'form.incidentType': 'نوع التعرض',
  'form.incidentType.placeholder': 'اختر نوع التعرض',
  'form.incidentType.percutaneous': 'تعرض عن طريق الجلد (وخز إبرة / جرح)',
  'form.incidentType.percutaneous.desc': 'وخز إبرة، أو جرح بمشرط، أو اختراق جلدي ملوث',
  'form.incidentType.mucocutaneous': 'تناثر على الأغشية المخاطية أو الجلد',
  'form.incidentType.mucocutaneous.desc': 'تناثر سوائل بيولوجية على الأغشية المخاطية (العين، الفم) أو الجلد المصاب',
  'form.incidentType.other': 'أخرى (يرجى الوصف في خانة الملابسات)',
  'form.incidentType.other.desc': 'حالة أخرى من حالات التعرض المهني العرضي للدم',
  'form.circumstances': 'ملابسات الحادثة',
  'form.circumstances.placeholder': '…صف ملابسات الحادثة',
  'form.exposureDescription': 'طبيعة التعرض',
  'form.exposureDescription.placeholder': '…صف طبيعة التعرض',
  'form.protectiveMeasures': 'التدابير الوقائية المتخذة',
  'form.protectiveMeasures.placeholder': '…أشر إلى التدابير المتخذة',
  'form.departmentCode': 'القسم / الوحدة',
  'form.departmentCode.placeholder': 'رمز القسم أو اسمه (اختياري)',
  'form.notes': 'ملاحظات إضافية',
  'form.notes.placeholder': '…معلومات إضافية',
  'form.required': 'مطلوب',
  'form.optional': 'اختياري',
  'form.valid': 'صحيح',
  'form.saveDraft': 'حفظ المسودة',
  'form.submit': 'تقديم التصريح',
  'action.retry': 'إعادة المحاولة',
  'form.saving': '…جارٍ الحفظ',
  'form.submitting': '…جارٍ التقديم',
  'form.savedDraft': 'تم حفظ المسودة',
  'form.disclaimer': 'هذا التصريح مخصص لأغراض التنسيق فقط. لا يمثل استشارة طبية.',
  'form.step.counter': 'الخطوة {step} من 5',
  'form.step1.title': 'معلومات عامة',
  'form.step1.subtitle': 'تاريخ ومكان وقوع حادث التعرض المهني للدم.',
  'form.step2.title': 'خصائص التعرض',
  'form.step2.subtitle': 'حدد طبيعة التعرض المهني الذي حدث.',
  'form.step3.title': 'ملابسات الحادثة',
  'form.step3.subtitle': 'صف الإجراء الجاري، والأداة المستخدمة، وطبيعة الاتصال.',
  'form.step4.title': 'تدابير الوقاية',
  'form.step4.subtitle': 'وصف التدابير المتخذة إثر التعرض (نص حر).',
  'form.step4.advisory': 'صِف بحرية التدابير التي اتخذتها فعلياً بعد التعرض.',
  'form.step5.title': 'ملخص وإقرار',
  'form.step5.subtitle': 'تحقق من صحة المعلومات قبل الإرسال الإداري.',
  'form.step.next': 'متابعة',
  'form.step.prev': 'السابق',
  'keyboard.previous': 'السابق',
  'keyboard.next': 'التالي',
  'keyboard.done': 'تم',
  'keyboard.previousHint': 'ينقل التركيز إلى الحقل السابق',
  'keyboard.nextHint': 'ينقل التركيز إلى الحقل التالي',
  'keyboard.doneHint': 'يغلق لوحة المفاتيح',
  'form.autoSaved': 'محفوظ محلياً',
  'form.autoSaveFailed': 'فشل الحفظ',
  'form.saveDraftError': 'تعذر حفظ المسودة محلياً. التعديلات ما زالت محفوظة على الشاشة.',
  'form.authorizationErrorTitle': 'الإجراء غير متاح',
  'form.submitDraftBeforeError': 'تعذر حفظ المسودة محلياً قبل التقديم. لم يتم التقديم وما زالت مدخلاتك محفوظة على الشاشة؛ يمكنك المحاولة مجدداً.',
  'form.submitPersistenceError': 'تعذر تسجيل التصريح محلياً كمُقدَّم. جميع مدخلاتك ومسودتك ما زالت محفوظة على هذا الجهاز؛ يمكنك المحاولة مجدداً بأمان.',
  'form.submitAlreadyRecorded': 'لم يعد بالإمكان تعديل هذه المسودة أو تقديمها (تغيرت حالتها أو لم تعد متاحة). عُد إلى القائمة للتحقق من حالتها قبل إدخال تصريح جديد.',
  'declaration.loadErrorTitle': 'تعذر تحميل السجل',
  'declaration.loadErrorDetail': 'تعذر فتح هذا السجل من قاعدة البيانات المحلية. لم تتغير بياناتك المحفوظة. أعد المحاولة أو ارجع للخلف.',
  'form.invalidExitTitle': 'يلزم تصحيح التاريخ',
  'form.invalidExitMessage': 'صحح التاريخ أو حافظ على المعلومات المدخلة قبل المغادرة.',
  'draft.reentry': 'استُؤنف المسودة — حُفظت في',
  'form.summary.title': 'ملخص التصريح',
  'form.summary.collapse': 'طي الملخص',
  'form.summary.expand': 'توسيع الملخص',
  'form.returnToReview': 'العودة إلى الملخص',
  'action.edit': 'تعديل',
  'form.departmentCode.notSpecified': 'غير محدد',
  'form.attestation.label': 'أقر بصحة المعلومات المصرح بها أعلاه.',
  'form.attestation.subtitle': 'يؤكد هذا الإقرار التسجيل المحلي للمتابعة الإدارية والصحة المهنية.',
  'form.attestation.required': 'يرجى الإقرار بصحة المعلومات لتقديم التصريح.',

  'validation.required': 'هذا الحقل مطلوب',
  'validation.incidentDateRequired': 'تاريخ الحادثة مطلوب',
  'validation.incidentTypeRequired': 'نوع التعرض مطلوب',
  'validation.incidentDateInvalid': 'التاريخ غير صالح. أدخل تاريخًا تقويميًا صحيحًا بصيغة YYYY-MM-DD.',

  'status.draft': 'مسودة',
  'status.submitted': 'مُقدَّم',
  'status.under_review': 'قيد المراجعة',
  'status.correction_requested': 'طلب تصحيح',
  'status.resubmitted': 'تم إرسال الرد',
  'status.closed': 'مغلق',

  'details.title': 'التصريح',
  'details.refNumber': 'الرقم المرجعي',
  'details.status': 'الحالة',
  'details.incidentDate': 'تاريخ الحادثة',
  'details.incidentType': 'نوع التعرض',
  'details.circumstances': 'الملابسات',
  'details.exposureDescription': 'طبيعة التعرض',
  'details.protectiveMeasures': 'التدابير الوقائية',
  'details.departmentCode': 'القسم',
  'details.notes': 'ملاحظات',
  'details.createdAt': 'تاريخ الإنشاء',
  'details.submittedAt': 'تاريخ التقديم',
  'details.editDraft': 'تعديل المسودة',
  'details.submitDeclaration': 'تقديم',
  'details.notSet': 'غير محدد',
  'details.readOnly': 'تم تقديم هذا التصريح ولا يمكن تعديله.',

  'confirm.title': 'تم تقديم التصريح',
  'confirm.subtitle': 'تم تسجيل تصريحك محليًا.',
  'confirm.refNumber': 'المرجع:',
  'confirm.message': 'تم تقديم تصريحك للمراجعة الإدارية. احتفظ بالرقم المرجعي للمتابعة.',
  'confirm.disclaimer': 'ملاحظة: هذا السجل محلي ولا يُرسَل تلقائيًا. وهو غير ملزم قانونيًا.',
  'confirm.backToList': 'العودة إلى تصريحاتي',
  'confirm.openDeclaration': 'فتح التصريح',
  'confirm.openIncident': 'فتح السجل المحفوظ',
  'confirm.returnHome': 'العودة إلى الصفحة الرئيسية',
  'confirm.unavailableTitle': 'التصريح غير متاح',
  'confirm.unavailable': 'تعذر العثور على هذا التصريح أو الوصول إليه في السياق الحالي.',

  'error.generic': 'حدث خطأ',
  'error.saveFailed': 'فشل الحفظ',
  'error.submitFailed': 'فشل التقديم',
  'error.loadFailed': 'فشل التحميل',

  'role.exposed_professional': 'المهني المعرَّض',
  'role.admin_reviewer': 'المراجع الإداري',
  'role.oh_professional': 'طبيب الصحة المهنية',
  'role.quality_staff': 'موظف الجودة',
  'role.tech_admin': 'المسؤول التقني',

  // Phase 2C.3: Review queue & actions (AR)
  'nav.reviewQueue': 'قائمة المراجعة الإدارية',
  'reviewQueue.title': 'مراجعة تصريحات AES',
  'reviewQueue.empty': 'لا توجد تصريحات معلقة',
  'reviewQueue.emptySubtitle': 'تمت معالجة جميع التصريحات المُقدَّمة أو لا توجد تصريحات في الانتظار.',
  'reviewQueue.filterAll': 'الكل',
  'reviewQueue.filterSubmitted': 'المُقدَّمة',
  'reviewQueue.filterUnderReview': 'قيد المراجعة',
  'reviewQueue.reviewerBadge': 'جلسة المراجعة الإدارية',
  'reviewQueue.submittedAt': 'تاريخ التقديم:',
  'reviewQueue.declaredBy': 'المصرّح (افتراضي):',
  'reviewQueue.openReview': 'مراجعة التصريح',
  'reviewQueue.refresh': 'تحديث',
  'reviewQueue.previousPage': 'الصفحة السابقة',
  'reviewQueue.nextPage': 'الصفحة التالية',
  'reviewQueue.page': 'الصفحة {page}',
  'review.title': 'المعالجة الإدارية',
  'review.declarationRef': 'التصريح:',
  'review.selectOutcome': 'القرار الإداري:',
  'review.outcome.acknowledged': 'تم استلام التصريح وتأكيده',
  'review.outcome.acknowledgedDesc': 'تم استلام الملف الإداري والتأكد من اكتماله وتسجيله.',
  'review.outcome.transmission_verified': 'تم التحقق من مسار الإرسال',
  'review.outcome.transmission_verifiedDesc': 'تم التحقق من مسار الإرسال وإبلاغ طب العمل.',
  'review.outcome.correction_requested': 'طلب تصحيح / استكمال',
  'review.outcome.correction_requestedDesc': 'البيانات الإدارية غير مكتملة، طلب استكمال دون تعديل التصريح الأصلي.',
  'review.comments': 'ملاحظات إدارية (اختياري)',
  'review.commentsPlaceholder': '…ملاحظات إدارية أو توجيهات',
  'review.correctionReason': 'سبب طلب التصحيح (مطلوب)',
  'review.correctionReasonPlaceholder': '…حدد البيانات الناقصة أو المطلوب تصحيحها',
  'review.submitButton': 'تسجيل القرار',
  'review.submitting': '…جارٍ التسجيل',
  'review.success': 'تم تسجيل القرار الإداري بنجاح.',
  'review.confirmTitle': 'تأكيد القرار',
  'review.confirmMessage': 'هل أنت متأكد من تسجيل هذا القرار الإداري؟ سيتم تقييد الإجراء في سجل التدقيق.',
  'review.confirmButton': 'تأكيد',
  'review.cancelButton': 'إلغاء',
  'review.historyTitle': 'سجل المراجعات',
  'review.noHistory': 'لا توجد مراجعات مسجلة لهذا التصريح.',
  'review.unauthorized': 'الوصول مقتصر حصريًا على المراجع الإداري.',
  'review.notReviewable': 'لم يعد هذا التصريح متاحاً للمراجعة الإدارية.',
  'review.correctionReasonRequired': 'سبب التصحيح مطلوب عند طلب تصحيح.',
  'review.readOnlyNotice': 'التصريحات المُقدَّمة للقراءة فقط. طلب التصحيح يسجل سببًا دون المساس بالبيانات الأصلية.',

  // Phase 2C.3.1: Correction Response Workflow (AR)
  'reviewQueue.filterCorrectionRequested': 'في انتظار المصرّح',
  'reviewQueue.filterResubmitted': 'ردود مستلمة',
  'details.pendingCorrectionTitle': 'تم استلام طلب التصحيح',
  'details.pendingCorrectionAction': 'الرد على طلب التصحيح',
  'correction.screenTitle': 'الرد على طلب التصحيح',
  'correction.requestHeader': 'طلب التصحيح من المراجع الإداري',
  'correction.reasonLabel': 'سبب طلب التصحيح:',
  'correction.commentsLabel': 'ملاحظات المراجع:',
  'correction.demoContext': 'بيانات تجريبية اصطناعية فقط.',
  'correction.inputLabel': 'ردّك / توضيحاتك (مطلوب)',
  'correction.inputPlaceholder': '…اكتب التفاصيل المطلوبة أو توضيحاتك هنا',
  'correction.characterCount': '{count} حرف',
  'correction.submitButton': 'إرسال الرد',
  'correction.submitting': '…جارٍ الإرسال',
  'correction.confirmTitle': 'تأكيد الإرسال',
  'correction.confirmMessage': 'هل تريد إرسال هذا الرد؟ سيُعاد تقديم تصريحك للمراجعة الإدارية مجدداً.',
  'correction.successTitle': 'تم إرسال الرد',
  'correction.successMessage': 'تم حفظ ردّك محلياً والملف الآن في انتظار إعادة المراجعة الإدارية.',
  'correction.unauthorized': 'المهني صاحب التصريح هو المخول الوحيد بالرد.',
  'correction.errorRequired': 'يرجى كتابة ردّك قبل الإرسال.',
  'correction.validationTitle': 'الرد مطلوب',
  'correction.loadErrorDetail': 'تعذر تحميل طلب التصحيح محلياً. أعد المحاولة أو عُد إلى تفاصيل التصريح.',
  'correction.saveErrorDetail': 'تعذر حفظ ردّك محلياً. النص الذي كتبته ما زال محفوظاً على الشاشة؛ الطلب لا يزال قيد الانتظار ويمكنك المحاولة مجدداً.',
  'correction.alreadyResponded': 'تم تسجيل رد محلياً لهذا الطلب مسبقاً أو تغيرت حالته. ارجع إلى تفاصيل التصريح للتحقق.',
  'review.declarantResponseHeader': 'رد المُصرّح:',
  'review.rereviewButton': 'تسجيل إعادة المراجعة',
  'reviewAction.declarationSummaryTitle': 'ملخص الإخطار (للقراءة فقط)',
  'reviewAction.outcome.approvedEffect': 'الحالة الناتجة: قيد المراجعة',
  'reviewAction.outcome.correctionEffect': 'الحالة الناتجة: طلب تصحيح',
  'reviewAction.correctionReasonLabel': 'السبب: ',
  'reviewAction.commentsLabel': 'ملاحظات: ',
  'reviewAction.unauthorizedNotice': 'هذه الواجهة مخصصة حصرياً للمراجعين الإداريين (admin_reviewer).',

  // Phase 2C.4: Occupational-health coordination (AR)
  'oh.nav.queue': "قائمة انتظار تنسيق الصحة المهنية",
  'oh.nav.detail': "تفاصيل التنسيق",
  'oh.nav.create': "إنشاء تنسيق",
  'oh.queue.title': "قائمة التنسيق — الصحة المهنية",
  'oh.queue.empty': "لا توجد تنسيقات معلقة",
  'oh.queue.emptySubtitle': "لا توجد حالياً سجلات تنسيق تنتظر اتخاذ إجراء.",
  'oh.queue.reviewerBadge': "جلسة أخصائي الصحة المهنية (تجريبي)",
  'oh.queue.reason': "السبب:",
  'oh.queue.openDetail': "عرض التفاصيل",
  'oh.queue.refresh': "تحديث",
  'oh.create.title': "إنشاء سجل تنسيق",
  'oh.create.reason': "فئة التنسيق",
  'oh.create.disclaimer': "هذا سجل تنسيق محلي لأغراض العرض التوضيحي فقط. لا يُعدّ إحالة رسمية إلى أي خدمة طبية.",
  'oh.create.confirm': "تأكيد الإنشاء",
  'oh.create.confirmMessage': "هل تريد إنشاء سجل التنسيق التجريبي لهذا الملف؟",
  'oh.create.button': "إنشاء التنسيق",
  'oh.create.submitting': "جارٍ الإنشاء…",
  'oh.create.success': "تم إنشاء سجل التنسيق.",
  'oh.detail.title': "تفاصيل التنسيق",
  'oh.detail.noReference': 'المرجع غير متاح',
  'oh.detail.status': "الحالة",
  'oh.detail.acknowledge': "تأكيد الاستلام",
  'oh.detail.complete': "وضع علامة اكتمال المتابعة",
  'oh.detail.completeConfirm': "تأكيد الإغلاق",
  'oh.detail.completeConfirmMessage': "هل تريد وضع علامة اكتمال متابعة هذا التنسيق؟ لا يمكن التراجع عن هذا الإجراء.",
  'oh.detail.events': "أحداث المتابعة المسجّلة",
  'oh.detail.noEvents': "لم يتم تسجيل أي أحداث متابعة حتى الآن.",
  'oh.detail.addEvent': "تسجيل حدث متابعة",
  'oh.detail.coordinator': "أُنشئ بواسطة:",
  'oh.detail.declRef': "مرجع التصريح:",
  'oh.detail.reason': "سبب التنسيق:",
  'oh.detail.acknowledgedBy': "تم الاستلام بواسطة:",
  'oh.detail.completedBy': "تم الإغلاق بواسطة:",
  'oh.detail.disclaimer': "نموذج أولي تجريبي — هذا السجل المحلي ليس إحالة رسمية ولا يُنشئ التزامًا طبيًا أو مؤسسيًا.",
  'oh.event.title': "تسجيل حدث متابعة",
  'oh.event.category': "فئة الحدث",
  'oh.event.date': "تاريخ الحدث",
  'oh.event.datePlaceholder': 'YYYY-MM-DD',
  'datePicker.open': 'فتح التقويم',
  'datePicker.openHint': 'اختر تاريخًا؛ لن تتغير القيمة قبل التأكيد.',
  'datePicker.manualEntryHint': 'أدخل تاريخًا صحيحًا بصيغة السنة-الشهر-اليوم.',
  'datePicker.previousMonth': 'الشهر السابق',
  'datePicker.nextMonth': 'الشهر التالي',
  'datePicker.noSelection': 'لم يتم اختيار تاريخ',
  'datePicker.cancel': 'إلغاء',
  'datePicker.confirm': 'تأكيد',
  'oh.event.note': "ملاحظة إدارية (اختياري)",
  'oh.event.notePlaceholder': "ملاحظة تنسيق إدارية مختصرة وغير سريرية…",
  'oh.event.submit': "تسجيل الحدث",
  'oh.event.submitting': "جارٍ التسجيل…",
  'oh.event.leaveTitle': 'المغادرة دون الحفظ؟',
  'oh.event.leaveMessage': 'سيتم تجاهل التغييرات غير المسجلة في هذا الحدث.',
  'oh.event.leaveCancel': 'المتابعة',
  'oh.event.leaveConfirm': 'المغادرة',
  'oh.status.pending_acknowledgement': "في انتظار التأكيد",
  'oh.status.acknowledged': "تم التأكيد",
  'oh.status.completed': "اكتملت المتابعة",
  'oh.status.cancelled': "ملغى",
  'oh.reason.routine_followup': "متابعة روتينية",
  'oh.reason.serology_monitoring': "فحص مصلي منسق",
  'oh.reason.specialized_evaluation': "تقييم متخصص منسق",
  'oh.reason.other_coordination': "تنسيق إداري آخر",
  'oh.event.contact_attempt_recorded': "تسجيل محاولة اتصال",
  'oh.event.contact_established': "تم الاتصال",
  'oh.event.appointment_coordinated': "تم تنسيق الموعد",
  'oh.event.consultation_recorded': "تم تسجيل الاستشارة",
  'oh.event.follow_up_continued': "المتابعة مستمرة",
  'oh.event.follow_up_completed': "تم تحديد المتابعة كمكتملة",
  'oh.disclaimer.clinical': "لا يتخذ هذا النظام أي قرارات سريرية. تُسجَّل إجراءات التنسيق بواسطة أخصائي صحة مهنية مفوّض.",
  'oh.error.unauthorized': "لا يوجد تفويض للوصول إلى هذا الإجراء.",
  'oh.error.alreadyActive': "يوجد بالفعل سجل تنسيق نشط لهذا الملف.",
  'oh.error.noDeclaration': "التصريح غير موجود.",
  'oh.decl.coordinationStatus': "حالة تنسيق الصحة المهنية:",
  'oh.decl.noActiveCoordination': "لا يوجد تنسيق صحة مهنية نشط لهذا الملف.",
  'oh.decl.createCoordination': "إنشاء سجل تنسيق",
  // Phase 2E.1.6.1: OH Coordination UI Transformation (AR)
  'oh.queue.tabPending': "قيد الانتظار",
  'oh.queue.tabAcknowledged': "قيد المتابعة",
  'oh.queue.tabCompleted': "مكتمل",
  'oh.queue.emptyPending': "لا توجد ملفات تنسيق بانتظار استلامها.",
  'oh.queue.emptyAcknowledged': "لا توجد ملفات تنسيق قيد المتابعة حالياً.",
  'oh.queue.emptyCompleted': "لا توجد سجلات تنسيق مكتملة.",
  'oh.queue.totalRecords': "إجمالي السجلات:",
  'oh.detail.acknowledgedStatus': "تم الاستلام",
  'oh.detail.completedStatus': "تم إنهاء المتابعة",
  'oh.detail.createdAt': "تاريخ البدء:",
  'oh.detail.updatedAt': "آخر تحديث:",
  'oh.detail.exposedNotice': "يلخص هذا القسم حالة تنسيق الصحة المهنية المرتبطة ببلاغكم.",
  'oh.detail.adminNotice': "عرض إداري للقراءة فقط للتنسيق الذي تم بدؤه لهذا البلاغ.",
  'oh.detail.timelineTitle': "سجل أحداث المتابعة",
  'oh.detail.unauthorizedMessage': "ليس لديك الصلاحية للاطلاع على تفاصيل سجل التنسيق هذا.",
  'oh.event.dateInvalid': "التاريخ غير صالح. أدخل تاريخًا تقويميًا صحيحًا بصيغة YYYY-MM-DD.",
  'oh.event.charCount': "حرف",
  'oh.event.noteDescription': "ملاحظة إدارية للتتبع غير السريري فقط (بحد أقصى 300 حرف).",
  'oh.create.reasonHelp': "حدد السبب الإداري الموجب لهذا التنسيق:",
  'oh.create.disclaimerDetail': "يسجل هذا الإجراء طلب تنسيق إداري داخلي. ولا يغني عن رعاية طبية عاجلة أو بروتوكول التعرض للدم.",

  // Phase 2C.5: Surveillance Dashboard (AR)
  'surveillance.nav.title': "لوحة بيانات المراقبة",
  'surveillance.title': "مراقبة وتتبع حوادث AES الإجمالية",
  'surveillance.disclaimer': "بيانات عرض توضيحي اصطناعية — تعرض لوحة البيانات هذه مؤشرات إجمالية لأغراض العرض التقني فقط، ولا تمثل إحصائيات مؤسسية أو رسمية معتمدة.",
  'surveillance.unauthorized': "الوصول مقتصر حصريًا على الموظفين المصرح لهم (فريق الجودة، المراجع الإداري، طب العمل).",
  'surveillance.unauthorizedDetails': "لا يملك هذا الدور صلاحية الوصول إلى مؤشرات المراقبة الإجمالية.",
  'surveillance.roleBadge': "جلسة موظف المراقبة والجودة (تجريبي)",
  'surveillance.filters.title': "تصفية المراقبة",
  'surveillance.filters.all': "الكل",
  'surveillance.filters.status': "الحالة:",
  'surveillance.filters.exposure': "نوع التعرض:",
  'surveillance.filters.startDate': "من: YYYY-MM-DD",
  'surveillance.filters.endDate': "إلى: YYYY-MM-DD",
  'surveillance.filters.invalidDate': "أدخل تواريخ صحيحة بالتنسيق YYYY-MM-DD. لا تزال النتائج المعروضة تستخدم آخر عوامل تصفية صالحة.",
  'surveillance.filters.invalidDateRange': "يجب أن يكون تاريخ البدء قبل تاريخ الانتهاء أو مساويًا له. لا تزال النتائج المعروضة تستخدم آخر عوامل تصفية صالحة.",
  'surveillance.filters.clear': "إلغاء التصفية",
  'surveillance.overview.title': "المؤشرات العامة",
  'surveillance.overview.total': "إجمالي التصريحات",
  'surveillance.overview.draft': "مسودات",
  'surveillance.overview.submitted': "مُقدَّمة",
  'surveillance.overview.underReview': "قيد المراجعة",
  'surveillance.overview.correctionRequested': "طلب تصحيح",
  'surveillance.overview.resubmitted': "مُعاد تقديمها",
  'surveillance.overview.closed': "مغلقة",
  'surveillance.overview.activeOh': "تنسيقات طب العمل النشطة",
  'surveillance.overview.completedOh': "متابعات طب العمل المكتملة",
  'surveillance.temporal.title': "التوزيع الزمني للتصريحات",
  'surveillance.temporal.empty': "لا توجد بيانات زمنية في النطاق المحدد.",
  'surveillance.exposure.title': "التوزيع حسب نوع التعرض",
  'surveillance.exposure.empty': "لا توجد سجلات تعرض.",
  'surveillance.status.title': "التوزيع حسب حالة التصريح",
  'surveillance.admin.title': "مؤشرات المراجعة الإدارية",
  'surveillance.admin.totalReviews': "إجمالي المراجعات الإدارية",
  'surveillance.admin.correctionRequests': "طلبات التصحيح الصادرة",
  'surveillance.admin.correctionResponses': "ردود التصحيح المستلمة",
  'surveillance.admin.outcomes': "القرارات الإدارية",
  'surveillance.oh.title': "مؤشرات الصحة المهنية",
  'surveillance.oh.status': "حالات التنسيق",
  'surveillance.oh.events': "أحداث المتابعة المسجلة حسب الفئة",

  // Phase 2C.6: Prevention & Corrective-Action Management (AR)
  'prevention.nav.title': "الوقاية والإجراءات التصحيحية",
  'prevention.title': "الوقاية والإجراءات التصحيحية / الوقائية",
  'prevention.disclaimer': "نموذج أولي للعرض — بيانات اصطناعية فقط. لا تمثل إحصائيات مؤسسية معتمدة.",
  'prevention.provisional.disclaimer': "فئات مؤقتة — يلزم التحقق المؤسسي قبل أي استخدام رسمي.",
  'prevention.unauthorized': "الوصول مقتصر على الموظفين المصرح لهم (الجودة، المراجع الإداري، طب العمل).",
  'prevention.overview.title': "نظرة عامة على الإجراءات",
  'prevention.overview.total': "إجمالي الإجراءات",
  'prevention.overview.proposed': "مقترحة",
  'prevention.overview.in_progress': "قيد التنفيذ",
  'prevention.overview.completed': "مكتملة",
  'prevention.overview.cancelled': "ملغاة",
  'prevention.progress.title': "إنجاز إجراءات الوقاية المسجلة",
  'prevention.progress.label': "الإجراءات المسجلة المكتملة",
  'prevention.progress.subLabel': "لا يقيس فعالية الوقاية المؤسسية",
  'progress.oh.completed': "تنسيق الصحة المهنية المكتمل",
  'prevention.overview.viewRegister': "عرض السجل",
  'prevention.overview.newAction': "إجراء جديد",
  'prevention.register.title': "سجل الإجراءات",
  'prevention.register.empty': "لا توجد إجراءات مسجلة لهذه المعايير.",
  'prevention.register.filterStatus': "الحالة",
  'prevention.register.filterType': "النوع",
  'prevention.register.filterFactor': "العامل",
  'prevention.register.clearFilters': "مسح",
  'prevention.register.all': "الكل",
  'prevention.register.retry': "إعادة المحاولة",
  'prevention.register.viewDetails': "عرض تفاصيل الإجراء",
  'prevention.register.searchLabel': "البحث في سجل الإجراءات",
  'prevention.register.searchPlaceholder': "المرجع أو العنوان أو الوصف أو التاريخ",
  'prevention.register.searchClear': "مسح البحث",
  'prevention.register.searchEmpty': "لا توجد إجراءات تطابق البحث أو معايير التصفية.",
  'prevention.register.previousPage': "الصفحة السابقة",
  'prevention.register.nextPage': "الصفحة التالية",
  'prevention.register.page': "صفحة {page}",
  'prevention.create.title': "إجراء CAPA جديد",
  'prevention.create.subtitle': "صياغة إجراء تصحيحي أو وقائي",
  'prevention.create.actionTitle': "عنوان الإجراء *",
  'prevention.create.description': "وصف تفصيلي *",
  'prevention.create.action_type': "نوع الإجراء *",
  'prevention.create.corrective': "تصحيحي",
  'prevention.create.preventive': "وقائي",
  'prevention.create.factor.label': "العامل المساهم (مؤقت)",
  'prevention.create.factor.none': "— بدون عامل —",
  'prevention.create.factor.disclaimer': "فئات مؤقتة — يلزم التحقق المؤسسي.",
  'prevention.create.rationale': "المبرر *",
  'prevention.create.target_date': "التاريخ المستهدف (اختياري، YYYY-MM-DD)",
  'prevention.create.surveillance_reference': "مرجع المراقبة (اختياري)",
  'prevention.create.submit': "حفظ الإجراء",
  'prevention.create.submitting': "جارٍ الحفظ…",
  'prevention.create.success': "تم حفظ الإجراء بنجاح.",
  'prevention.create.retry': "إعادة المحاولة",
  'prevention.create.error': "تعذر حفظ الإجراء. تظل بياناتك محفوظة في النموذج.",
  'prevention.create.denied': "يُسمح لفريق الجودة فقط بإنشاء إجراءات CAPA.",
  'prevention.create.validation.title': "يجب أن يحتوي العنوان على 3 أحرف على الأقل.",
  'prevention.create.validation.description': "يجب أن يحتوي الوصف على 5 أحرف على الأقل.",
  'prevention.create.validation.rationale': "يجب أن يحتوي المبرر على 5 أحرف على الأقل.",
  'prevention.create.validation.targetDate': "التاريخ المستهدف غير صالح. أدخل تاريخًا تقويميًا صحيحًا بصيغة YYYY-MM-DD.",
  'prevention.create.validation.surveillanceReference': "يجب أن يكون المرجع ملاحظة مراقبة مجمعة دون مرجع AES فردي.",
  'prevention.create.placeholder.title': "مثال: توفير حاويات آمنة للأدوات الحادة",
  'prevention.create.placeholder.description': "صف الإجراء المقترح",
  'prevention.create.placeholder.rationale': "اشرح مبرر الإجراء المقترح",
  'prevention.create.placeholder.surveillanceReference': "مثال: ملاحظة T3-2026",
  'prevention.detail.title': "تفاصيل الإجراء",
  'prevention.detail.subtitle': "معلومات الإجراء والإجراءات المسموح بها ضمن دورة الحياة",
  'prevention.detail.notFound': "تعذر العثور على إجراء CAPA هذا.",
  'prevention.detail.loadError': "تعذر تحميل هذا الإجراء. أعد المحاولة.",
  'prevention.detail.retry': "إعادة المحاولة",
  'prevention.detail.actionInformation': "معلومات الإجراء",
  'prevention.detail.recordInformation': "معلومات السجل",
  'prevention.detail.lifecycleActions': "إجراءات دورة الحياة",
  'prevention.detail.referenceCode': "المرجع",
  'prevention.detail.status.proposed': "مقترح",
  'prevention.detail.status.in_progress': "قيد التنفيذ",
  'prevention.detail.status.completed': "مكتمل",
  'prevention.detail.status.cancelled': "ملغى",
  'prevention.detail.type.corrective': "تصحيحي",
  'prevention.detail.type.preventive': "وقائي",
  'prevention.detail.factor': "العامل المساهم",
  'prevention.detail.rationale': "المبرر",
  'prevention.detail.targetDate': "التاريخ المستهدف",
  'prevention.detail.completedAt': "اكتمل في",
  'prevention.detail.completionNotes': "ملاحظة الإغلاق",
  'prevention.detail.start_action': "بدء",
  'prevention.detail.complete_action': "إغلاق",
  'prevention.detail.cancel_action': "إلغاء",
  'prevention.detail.completion_note_prompt': "ملاحظة الإغلاق مطلوبة (3 أحرف على الأقل)",
  'prevention.detail.completionNoteLabel': "ملاحظة الإغلاق",
  'prevention.detail.cancelNoteLabel': "ملاحظة الإلغاء (اختيارية)",
  'prevention.detail.cancelConfirmation': "هل تريد تأكيد إلغاء هذا الإجراء؟",
  'prevention.detail.confirmCancellation': "تأكيد الإلغاء",
  'prevention.detail.keepAction': "الاحتفاظ بالإجراء",
  'prevention.detail.transitionError': "تعذر تأكيد التحديث. حدّث حالة الإجراء قبل إعادة المحاولة.",
  'prevention.detail.refreshRetry': "تحديث حالة الإجراء",
  'prevention.detail.validation.completionNote': "يجب أن تحتوي ملاحظة الإغلاق على 3 أحرف على الأقل.",
  'prevention.detail.auditEmpty': "لم يتم تسجيل أحداث تدقيق.",
  'prevention.detail.audit_history': "سجل التغييرات",
  'prevention.detail.createdAt': "أُنشئ في",
  'prevention.detail.updatedAt': "تم التحديث في",
  'prevention.factor.device_safety_design': "تصميم جهاز آمن",
  'prevention.factor.procedure_compliance': "الامتثال للإجراءات",
  'prevention.factor.workload_fatigue': "عبء العمل / التعب",
  'prevention.factor.waste_disposal_container': "حاوية التخلص من النفايات الحادة",
  'prevention.factor.protective_equipment': "معدات الحماية الشخصية",
  'prevention.factor.training_supervision': "التدريب / الإشراف",
  'prevention.factor.environment_workspace': "البيئة / مكان العمل",
  'prevention.factor.other_factor': "عامل آخر",
  'prevention.factor.none': "غير محدد",

  // Phase 2C.7: Unified Demonstration Workspace (AR)
  // REQUIRES_VALIDATION: Arabic translations should be reviewed by a qualified professional.
  'workspace.tagline': "منصة متكاملة لإدارة حوادث التعرض للدم والملوثات الحيوية",
  'workspace.disclaimerTitle': "نموذج تجريبي لمشروع التخرج — بيانات اصطناعية فقط",
  'workspace.disclaimerText': "هذا النموذج مخصص حصرياً للعرض التوضيحي لمشروع التخرج. جميع البيانات المعروضة اصطناعية وتم إنشاؤها محلياً. لا تتم معالجة أي بيانات حقيقية للمرضى أو المستشفيات. يتم محاكاة الأدوار وسير العمل في الذاكرة المحلية.",
  'workspace.roleSelectorTitle': "محدد الأدوار التجريبي",
  'workspace.roleSelectorSubtitle': "قم بالتبديل بين الأدوار الـ 5 لمعاينة المسارات المصرح بها وحدود الوصول.",
  'workspace.roleDesc.exposed': "الإبلاغ الفوري عن حادث تعرض، مراجعة البلاغات الشخصية، والرد على طلبات التصحيح الإدارية.",
  'workspace.roleDesc.admin': "المراجعة الإدارية، طلب التصحيح، بدء التنسيق مع طب العمل، والاطلاع على إجراءات CAPA.",
  'workspace.roleDesc.oh': "المتابعة الطبية المهنية، الفحوصات المصلية (HIV/HBV/HCV)، تسجيل أحداث المتابعة، وإغلاق الملف.",
  'workspace.roleDesc.quality': "الترصد الوبائي مجهول الهوية، مراجعة المؤشرات التجميعية، وإدارة خطة إجراءات الوقاية CAPA.",
  'workspace.roleDesc.tech': "صيانة النظام، التحقق من مخطط SQLite والسلامة الفنية المحلية. يمنع الوصول للبيانات السريرية والشخصية.",
  'workspace.dashboard.title': 'نظرة عامة',
  'workspace.dashboard.loading': 'جارٍ تحميل البيانات المصرح بها…',
  'workspace.dashboard.error': 'بيانات لوحة المعلومات غير متاحة. يرجى إعادة المحاولة.',
  'workspace.dashboard.retry': 'إعادة المحاولة',
  'workspace.dashboard.ownDeclarations': 'البلاغات في القائمة الأخيرة',
  'workspace.dashboard.correctionRequests': 'طلبات التصحيح في القائمة الأخيرة',
  'workspace.dashboard.loadedLimit': 'أحدث السجلات المحملة (حتى 100)، وليست إجماليًا شاملًا.',
  'workspace.dashboard.reviewItems': 'العناصر المحملة في قائمة المراجعة',
  'workspace.dashboard.activeCoordinations': 'عمليات التنسيق النشطة',
  'workspace.dashboard.activeCoordinationDetail': 'بانتظار الإقرار أو تم الإقرار بها.',
  'workspace.dashboard.surveillanceDeclarations': 'البلاغات المجمعة',
  'workspace.dashboard.deidentifiedAggregate': 'مؤشر تجميعي منزوع الهوية.',
  'workspace.dashboard.preventionActions': 'إجراءات الوقاية',
  'workspace.dashboard.registeredActions': 'إجراءات في السجل المصرح به.',
  'workspace.dashboard.unreadNotifications': 'الإشعارات غير المقروءة',
  'workspace.dashboard.databaseEngine': 'محرك قاعدة البيانات',
  'workspace.dashboard.schemaVersion': 'إصدار المخطط',
  'workspace.dashboard.unavailable': 'غير متاح',
  'workspace.dashboard.nextAction': 'الخطوة التالية',
  'workspace.dashboard.openDeclarations': 'فتح بلاغاتي',
  'workspace.dashboard.openCorrections': 'مراجعة طلبات التصحيح',
  'workspace.dashboard.openReviewQueue': 'فتح قائمة المراجعة',
  'workspace.dashboard.openOhQueue': 'فتح متابعة الصحة المهنية',
  'workspace.dashboard.openSurveillance': 'فتح الترصد التجميعي',
  'workspace.correctionActionRequired': "طلب تصحيح بانتظار الرد",
  'workspace.correctionActionDesc': "طلب المراجع الإداري تصحيحاً على أحد بلاغاتك. يرجى استكمال البيانات المطلوبة.",
  'workspace.permittedModulesTitle': "الوحدات المصرح بها لهذا الدور",
  'workspace.module.newDeclaration': "تسجيل بلاغ حادث تعرض (AES)",
  'workspace.module.newDeclarationDesc': "تسجيل خطوة بخطوة لحادث تعرض مهني للدم",
  'workspace.module.myDeclarations': "بلاغاتي المسجلة",
  'workspace.module.myDeclarationsDesc': "سجل وحالة بلاغاتك الشخصية عن الحوادث",
  'workspace.module.adminQueue': "قائمة المراجعة الإدارية",
  'workspace.module.adminQueueDesc': "مراجعة البلاغات المقدمة، الاعتماد أو طلب تصحيح",
  'workspace.module.allDeclarations': "السجل العام للبلاغات",
  'workspace.module.allDeclarationsDesc': "نظرة إدارية شاملة على جميع بلاغات الحوادث بالمنشأة",
  'workspace.module.ohQueue': "قائمة طب العمل (SST)",
  'workspace.module.ohQueueDesc': "التنسيق الطبي المهني والفحص المصلي للكوادر المعرضة",
  'workspace.module.surveillanceDashboard': "لوحة الترصد الوبائي",
  'workspace.module.surveillanceDashboardDesc': "مؤشرات تجميعية مجهولة الهوية، اتجاهات، أنواع التعرض وفلاتر التحليل",
  'workspace.module.preventionOverview': "نظرة عامة على الوقاية وCAPA",
  'workspace.module.preventionOverviewDesc': "مؤشرات ملخصة للإجراءات التصحيحية والوقائية",
  'workspace.module.preventionRegister': "سجل إجراءات CAPA",
  'workspace.module.preventionRegisterDesc': "الإدارة التشغيلية، مراحل الحالة، واستكمال الإجراءات",
  'workspace.module.preventionRegisterReadOnly': "سجل الوقاية (للقراءة فقط)",
  'workspace.module.preventionRegisterReadOnlyDesc': "الاطلاع على سجل الإجراءات دون صلاحيات التعديل",
  'workspace.module.preventionCreate': "إنشاء إجراء تصحيحي/وقائي",
  'workspace.module.preventionCreateDesc': "صياغة إجراء تصحيحي أو وقائي بناءً على ملاحظة تحسين",
  'workspace.notice.exposedRestrictions': "عزل الصلاحيات: لا يمكنك الوصول إلى بلاغات الزملاء الآخرين أو لوحة تحكم الجودة أو إدارة CAPA.",
  'workspace.notice.qualityRestrictions': "حماية الخصوصية: يمكنك الوصول إلى المؤشرات المجمعة وسجل CAPA، دون الوصول للبلاغات الاسمية أو الملفات الطبية.",
  'workspace.notice.techRestrictions': "عزل تقني صارم: يمكنك الوصول لأدوات تشخيص SQLite وسلامة النظام فقط دون أي وصول للبيانات السريرية.",
  'workspace.tech.sqliteIntegrity': "تشخيص قاعدة بيانات SQLite المحلية",
  'workspace.tech.engine': 'المحرك',
  'workspace.tech.schemaVersion': "إصدار المخطط",
  'workspace.tech.fkCheck': "فحص المفاتيح الخارجية (PRAGMA foreign_key_check)",
  'workspace.tech.fkOk': "تم اكتشاف 0 انتهاك",
  'workspace.badgePending': "قيد الانتظار",
  'workspace.badgeActive': "نشطة",
  'workspace.badgeIncidents': "حوادث",
  'workspace.badgeActions': "إجراءات",
  'workspace.scenarioTitle': "سيناريو العرض التوضيحي الإرشادي (PFE)",
  'workspace.scenarioSubtitle': "اتبع هذه الخطوات الـ 6 لعرض دورة الحياة الكاملة لحادث التعرض أمام لجنة التحكيم:",
  'workspace.step1.title': "1. الإبلاغ عن الحادث",
  'workspace.step1.desc': "يقوم الممارس الصحي بتسجيل بلاغ حادث التعرض للدم فور وقوعه.",
  'workspace.step2.title': "2. المراجعة الإدارية",
  'workspace.step2.desc': "يقوم المشرف أو مسؤول الموارد البشرية بمراجعة البلاغ واعتماده أو طلب توضيحات.",
  'workspace.step3.title': "3. استكمال التصحيحات",
  'workspace.step3.desc': "يقوم الممارس باستكمال البيانات المطلوبة دون الإخلال بسجل التدقيق.",
  'workspace.step4.title': "4. المتابعة بطب العمل",
  'workspace.step4.desc': "يتولى طب العمل التنسيق السري والفحص المصلي الدوري.",
  'workspace.step5.title': "5. ترصد الجودة",
  'workspace.step5.desc': "يحلل مسؤول الجودة المؤشرات الوبائية التجميعية ومصادر الخطر.",
  'workspace.step6.title': "6. خطة إجراءات الوقاية",
  'workspace.step6.desc': "تحديد وتنفيذ وإغلاق الإجراءات التصحيحية والوقائية لمنع التكرار.",
  'workspace.switchRole': "التبديل إلى هذا الدور",
  'workspace.activeRoleIndicator': "الدور النشط",

  // ─── Phase 2D.1: Help Centre & Glossary ───

  // Help Sections (1 to 8)
  'help.link.newReport': "إنشاء بلاغ",
  'help.link.myIncidents': "حوادثي",
  'help.link.myCare': "رعايتي ومتابعتي",
  'help.link.clinicianPlans': "الخطط والمتابعات للمراجعة",
  'help.link.academy': "فتح الأكاديمية",
  'help.link.search': "البحث في الأكاديمية",
  'help.link.glossary': "تصفح مسرد الأكاديمية",
  'help.link.practice': "التدرب في الأكاديمية",
  'help.link.favorites': "مفضلتي",
  'academy.favorites.title': "مفضلتي",
  'academy.favorites.back': "العودة إلى الأكاديمية",
  'academy.favorites.sessionNotice': "تظل المفضلة على هذا الجهاز خلال الجلسة الحالية. تُمسح عند إعادة ضبط الجلسة أو إعادة تشغيل التطبيق.",
  'academy.favorites.emptyTitle': "لا توجد عناصر مفضلة بعد",
  'academy.favorites.emptyDescription': "أضف درساً منشوراً أو مصطلحاً منشوراً من الأكاديمية ليظهر هنا.",
  'academy.favorites.add': "إضافة إلى المفضلة",
  'academy.favorites.remove': "إزالة من المفضلة",
  'academy.favorites.glossary': "المسرد",
  'academy.favorites.homeShortcut': "مفضلتي",
  'help.section1.title': "1. نبذة عن SANAD",
  'help.section1.content': "يدعم SANAD الممرضين والأطباء عبر ثلاثة أقسام: الإبلاغ عن حوادث التعرض للدم، والرعاية والمتابعة المرتبطة بها، وأكاديمية مستقلة للتعلّم.",
  'help.section2.title': "2. إنشاء بلاغ",
  'help.section2.content': "من الصفحة الرئيسية، اختر «إنشاء بلاغ» وأدخل المعلومات المطلوبة عن الحدث. اتبع أيضاً إجراءات الإبلاغ المعتمدة في مؤسستك.",
  'help.section3.title': "3. العثور على حادثة",
  'help.section3.content': "افتح «حوادثي» لمراجعة السجلات المتاحة وحالتها. تعتمد الشاشات والسجلات المتاحة على دورك والبيانات الموجودة على هذا الجهاز.",
  'help.section4.title': "4. عرض الرعاية والمتابعة",
  'help.section4.content': "عند ربط خطة يحددها الطبيب بسجل، يعرض قسم الرعاية عناصرها ومحطاتها المسجلة وحالتها. لا تحل المعلومات التي يسجلها الممرض محل القرارات السريرية ولا تغيّرها.",
  'help.section5.title': "5. استكشاف الأكاديمية",
  'help.section5.content': "الأكاديمية مستقلة عن سجلات الحوادث. تصفح المحتوى المتاح واستخدم وضع التدريب كنشاط تعلّم منفصل.",
  'help.section6.title': "6. البحث والمسرد والمفضلة",
  'help.section6.content': "استخدم البحث في الأكاديمية والمسرد للعثور على المحتوى. تحتفظ «مفضلتي» بالدروس والمصطلحات المنشورة خلال الجلسة الحالية.",
  'help.section7.title': "7. اللغة والمظهر",
  'help.section7.content': "من الملف الشخصي، اختر الفرنسية أو الإنجليزية أو العربية، وحدد مظهر النظام أو الفاتح أو الداكن. تستخدم الواجهة العربية اتجاه الكتابة من اليمين إلى اليسار.",
  'help.section8.title': "8. العمل دون اتصال والتخزين والحدود",
  'help.section8.content': "تعمل هذه المساعدة دون اتصال. تُخزّن سجلات التطبيق محلياً على الجهاز، ولا يُعد ذلك نسخة احتياطية على خادم. لا يحل SANAD محل إجراءات المؤسسة أو البلاغات القانونية أو التقييم الطبي أو قرارات الطبيب.",
  'help.lifecycle.title': "عرض ثابت لمسار عملية AES",
  'help.lifecycle.declaration': "مسار الإبلاغ عن AES",
  'help.lifecycle.conditionalBranch': "فرع مشروط",
  'help.lifecycle.oh': "تنسيق طب العمل",
  'help.lifecycle.optionalIfApplicable': "عملية اختيارية إذا كان التنسيق موجوداً",
  'help.lifecycle.capa': "الوقاية / CAPA",
  'help.lifecycle.independent': "عملية مستقلة",
  'help.lifecycle.notLinear': "هذه العمليات مترابطة لكنها لا تتبع بعضها تلقائياً.",
  'help.lifecycle.closedNoTransition': "مغلق: لا توجد انتقالات أخرى",

  // Glossary Terms (1 to 14)
  'glossary.term1.term': "AES (حادث التعرض للدم)",
  'glossary.term1.category': "التعرض",
  'glossary.term1.definition': "أي تلامس عرضي مع دم أو سائل بيولوجي ملوث بالدم، ناتج عن وخز إبرة أو جرح أو تناثر على الأغشية المخاطية أو الجلد المصاب.",
  'glossary.term2.term': "التعرض الجلدي النافذ",
  'glossary.term2.category': "التعرض",
  'glossary.term2.definition': "إصابة جلدية نافذة ناجمة عن إبرة مجوفة أو مشرط جراحي أو أي أداة حادة ملوثة بمادة بيولوجية.",
  'glossary.term3.term': "التعرض المخاطي",
  'glossary.term3.category': "التعرض",
  'glossary.term3.definition': "تلامس عرضي ناتج عن تناثر سوائل بيولوجية على الأغشية المخاطية، خاصة العينين أو الفم.",
  'glossary.term4.term': "الجلد غير السليم",
  'glossary.term4.category': "التعرض",
  'glossary.term4.definition': "منطقة جلدية بها جروح مسبقة أو حروق أو التهابات تلامست مع سائل بيولوجي محتمل التلوث.",
  'glossary.term5.term': "البلاغ (Déclaration)",
  'glossary.term5.category': "الإبلاغ",
  'glossary.term5.definition': "التسجيل الرقمي الأولي للحادث من قِبل الممارس المعرض لتوثيق الظروف الموضوعية دون إفشاء أسرار المرضى.",
  'glossary.term6.term': "المراجعة الإدارية",
  'glossary.term6.category': "إداري",
  'glossary.term6.definition': "فحص المطابقة والقبول الذي يجريه المشرف أو إدارة الموارد البشرية لاعتماد البلاغ وتوجيهه للمسار المناسب.",
  'glossary.term7.term': "التنسيق مع طب العمل",
  'glossary.term7.category': "طب العمل",
  'glossary.term7.definition': "مسار المرافقة والمتابعة الوقائية والقانونية للممارس المعرض تحت إشراف طبيب العمل.",
  'glossary.term8.term': "الفحص المصلي (Sérologie)",
  'glossary.term8.category': "طب العمل",
  'glossary.term8.definition': "فحوص مخبرية بيولوجية (لفيروسات الكبد B وC ونقص المناعة البشرية) تُستخدم ضمن المتابعة الطبية المهنية عقب التعرض. يسجّل هذا التطبيق المحطات الإدارية لهذه المتابعة دون أن يحدد أي جدول زمني للفحوص أو يصفها.",
  'glossary.term9.term': "الترصد الوبائي",
  'glossary.term9.category': "الجودة والوقاية",
  'glossary.term9.definition': "جمع وتحليل تجميعي منظم لبيانات الحوادث لرصد مؤشرات الخطر وتوجيه سياسات السلامة المهنية.",
  'glossary.term10.term': "تجريد الهوية (Dé-identification)",
  'glossary.term10.category': "الجودة والوقاية",
  'glossary.term10.definition': "إجراء لحماية الخصوصية يفصل المؤشرات الإحصائية عن أي بيانات تعريفية مباشرة أو غير مباشرة للممارس.",
  'glossary.term11.term': "العامل المساهم",
  'glossary.term11.category': "الجودة والوقاية",
  'glossary.term11.definition': "ظرف تنظيمي أو مادي أو بشري أو بيئي ساعد في وقوع الحادث أو فاقم من خطورته.",
  'glossary.term12.term': "إجراءات CAPA (تصحيحية ووقائية)",
  'glossary.term12.category': "الجودة والوقاية",
  'glossary.term12.definition': "منهجية جودة منظمة تهدف لإزالة الأسباب الجذرية للمخاطر المتكررة ومنع حدوثها مجدداً.",
  'glossary.term13.term': "حدث المتابعة",
  'glossary.term13.category': "طب العمل",
  'glossary.term13.definition': "محطة زمنية إدارية محايدة توثق مرحلة تم إنجازها في مسار التكفل بطب العمل.",
  'glossary.term14.term': "سجل التدقيق (Audit Log)",
  'glossary.term14.category': "إداري",
  'glossary.term14.definition': "سجل زمني محلي يوثق عمليات النظام أثناء العرض التوضيحي. ملاحظة: يمكن مسح هذا السجل عند إعادة تعيين بيانات العرض.",

  // ─── Phase 2D.1: Demonstrator Profile & Settings ───
  'profile.title': "ملف وإعدادات العارض",
  'profile.subtitle': "إدارة الحساب التركيبي وتفضيلات النظام والصيانة المحلية",
  'profile.accountSection': "الحساب التركيبي النشط",
  'profile.roleSection': "تبديل الدور التركيبي",
  'profile.permissionsSection': "الصلاحيات والحدود",
  'profile.authorizedCapabilities': "المهام المصرح بها",
  'profile.restrictedCapabilities': "القيود المشددة",
  'profile.demoAccountNotice': "حساب تركيبي محاكى في الذاكرة المحلية. لا يلزم تسجيل دخول أو كلمة مرور للعرض التوضيحي.",
  'profile.languageSection': "لغة التطبيق",
  'profile.languageSelectorTitle': "اختر لغة الواجهة:",
  'profile.navigationSection': "التوثيق والمصادر",
  'profile.helpCenterLink': "المساعدة ودليل الاستخدام",
  'profile.glossaryLink': "مسرد مصطلحات الحوادث",
  'profile.guidedTourLink': "جولة تعريفية",
  'profile.privacySection': "الخصوصية والحدود الأخلاقية",
  'profile.privacyContent': "يتعامل هذا النموذج حصرياً مع بيانات تركيبية محلية. لا تُحفظ أي بيانات حقيقية للمرضى أو الكوادر. مؤشرات الترصد مجردة من الهوية افتراضياً.",
  'profile.aboutSection': "عن النموذج التجريبي",
  'profile.appNameLabel': "التطبيق: SANAD",
  'profile.dbEngineLabel': "قاعدة البيانات: SQLite (@op-engineering/op-sqlite)",
  'profile.maintenanceSection': "الصيانة التقنية (tech_admin)",
  'profile.error.techAdminOnly': "هذا الإجراء متاح للمسؤول التقني فقط.",
  'profile.error.userIdMissing': "تعذرت إعادة الضبط لعدم توفر سياق الحساب النشط.",

  // Role capability items for profile
  'profile.cap.declare': "الإبلاغ عن حادث جديد وحفظ المسودات",
  'profile.cap.myDeclarations': "الاطلاع على حالة وتاريخ البلاغات الخاصة",
  'profile.cap.respondCorrection': "الرد على طلبات الاستيضاح والتصحيح الإداري",
  'profile.cap.adminReview': "معالجة قائمة الانتظار واعتماد قرارات المراجعة الإدارية",
  'profile.cap.initiateOH': "إحالة البلاغ إلى مسار التنسيق بطب العمل",
  'profile.cap.ohCoordination': "استلام ملفات التنسيق وإدارة مراحل المتابعة",
  'profile.cap.ohFollowUp': "تسجيل محطات الفحص المصلي وإغلاق الملفات",
  'profile.cap.surveillanceDashboard': "الاطلاع على مؤشرات الترصد الوبائي التجميعية المجردة من الهوية",
  'profile.cap.preventionRegister': "الاطلاع على سجل إجراءات الوقاية (CAPA) للقراءة فقط",
  'profile.cap.manageCapa': "إنشاء ومتابعة وإغلاق الإجراءات التصحيحية والوقائية",
  'profile.cap.techMaintenance': "فحص سلامة مخطط SQLite وإعادة ضبط بيانات العرض",
  'profile.restr.noSurveillance': "حظر الوصول للوحة مؤشرات الترصد الوبائي",
  'profile.restr.noCapa': "غير مصرح بإنشاء أو تعديل إجراءات الوقاية",
  'profile.restr.noOtherDeclarations': "يُمنع منعاً باتاً الاطلاع على بلاغات الزملاء الآخرين",
  'profile.restr.noClinicalContent': "يُمنع الوصول إلى الملاحظات أو البيانات الصحية الشخصية",
  'profile.restr.noAdminQueue': "حظر الوصول لقائمة المراجعة الإدارية",
  'profile.restr.noIdentifiableData': "حظر الوصول لبيانات التعريف الشخصية للممارسين",

  // ─── Phase 2D.1: Secure Data Reset ───
  'reset.sectionTitle': "إعادة ضبط بيانات العرض التجريبي",
  'reset.sectionDesc': "إجراء صيانة مخصص حصرياً للمسؤول التقني. يتيح حذف التعديلات واستعادة السيناريو المعياري كاملاً.",
  'reset.buttonLabel': "إعادة ضبط بيانات العرض التجريبي",
  'reset.dialog1Title': "إعادة ضبط البيانات؟",
  'reset.dialog1Message': "سيؤدي هذا الإجراء لحذف كافة البلاغات والمراجعات والمتابعات والإجراءات المضافة واستعادة السيناريو القياسي الأصلي (4 بلاغات، 5 إجراءات). هذا الإجراء لا يمكن التراجع عنه.",
  'reset.dialog1Cancel': "إلغاء",
  'reset.dialog1Continue': "متابعة…",
  'reset.dialog2Title': "تأكيد نهائي",
  'reset.dialog2Message': "هل أنت متأكد تماماً من رغبتك في إعادة ضبط قاعدة البيانات المحلية الآن؟",
  'reset.dialog2Cancel': "إلغاء",
  'reset.dialog2Confirm': "تأكيد إعادة الضبط",
  'reset.inProgress': "جارٍ إعادة ضبط قاعدة البيانات…",
  'reset.successTitle': "تمت إعادة الضبط بنجاح",
  'reset.successMessage': "تمت استعادة سيناريو العرض التجريبي.",
  'reset.successDeclarationsCount': "عدد التصريحات: {count}",
  'reset.successCapaCount': "عدد إجراءات CAPA: {count}",
  'reset.successAuditReset': "تمت إعادة ضبط سجل التدقيق",
  'reset.errorTitle': "فشل إعادة الضبط",
  'reset.errorMessage': "حدث خطأ أثناء تنفيذ عملية إعادة الضبط المعاملاتية:",

  // ─── Phase 2D.2: In-App Notifications (11 Canonical Events) ───
  'notification.declarationSubmitted.title': "تم تقديم بلاغ جديد",
  'notification.declarationSubmitted.message': "تم تسجيل البلاغ {reference} وهو في انتظار المراجعة الإدارية.",
  'notification.reviewCompleted.title': "اكتملت المراجعة الإدارية",
  'notification.reviewCompleted.message': "تم الانتهاء من المراجعة الإدارية للبلاغ {reference}.",
  'notification.correctionRequested.title': "طلب تصحيح أو استيضاح",
  'notification.correctionRequested.message': "يرجى تقديم استيضاحات إضافية حول البلاغ {reference}.",
  'notification.correctionSubmitted.title': "تم تقديم الرد على التصحيح",
  'notification.correctionSubmitted.message': "قام صاحب البلاغ بتقديم عناصر التصحيح المطلوبة للملف {reference}.",
  'notification.ohCoordinationCreated.title': "ملف جديد للتنسيق بطب العمل",
  'notification.ohCoordinationCreated.message': "تم فتح ملف تنسيق جديد بطب العمل للبلاغ {reference}.",
  'notification.ohCoordinationAcknowledged.title': "تأكيد استلام ملف طب العمل",
  'notification.ohCoordinationAcknowledged.message': "تم تأكيد استلام وبدء متابعة ملفكم {reference} من قبل مصلحة طب العمل.",
  'notification.ohMilestoneRecorded.title': "تسجيل محطة متابعة بطب العمل",
  'notification.ohMilestoneRecorded.message': "تم تسجيل وتأكيد محطة متابعة جديدة لملفكم {reference}.",
  'notification.ohCoordinationCompleted.title': "إغلاق ملف متابعة طب العمل",
  'notification.ohCoordinationCompleted.message': "تم إغلاق ملف متابعة طب العمل المرتبط بالبلاغ {reference} بنجاح.",
  'notification.capaCreated.title': "إنشاء إجراء وقائي جديد",
  'notification.capaCreated.message': "تم تسجيل الإجراء الوقائي {reference} في سجل إجراءات الوقاية (CAPA).",
  'notification.capaStatusChanged.title': "تحديث حالة إجراء الوقاية",
  'notification.capaStatusChanged.message': "تم تحديث حالة الإجراء الوقائي {reference} في السجل.",
  'notification.capaFinalized.title': "اكتمال إجراء الوقاية",
  'notification.capaFinalized.message': "تم إتمام وإغلاق الإجراء الوقائي {reference} في سجل (CAPA).",
  'notification.localSettingsTitle': "التذكيرات المحلية",
  'notification.localSettingsDescription': "التذكيرات السريرية غير متاحة حتى يتم التحقق من بروتوكول معتمد.",
  'notification.localSettingsHint': "تشغيل التذكيرات المحلية أو تعطيلها على هذا الجهاز.",
  'notification.localEnabled': "التذكيرات المحلية مفعلة",
  'notification.localDisabled': "التذكيرات المحلية معطلة",
  'notification.openSystemSettings': "فتح إعدادات النظام",
  'notification.permissionUnavailable': "الإشعارات المحلية غير متاحة على هذا الجهاز أو إصداره.",
  'notification.localReminderNeutral': "تذكير محلي",

  // ─── Phase 2D.2G: Notification Centre UI ───
  'notificationCentre.title': "مركز الإشعارات",
  'notificationCentre.empty': "لا توجد إشعارات",
  'notificationCentre.emptySubtitle': "ليس لديك أي إشعارات في الوقت الحالي.",
  'notificationCentre.markAllRead': "تحديد الكل كمقروء",
  'notificationCentre.markAllReadConfirm': "هل تريد تحديد جميع الإشعارات كمقروءة؟",
  'notificationCentre.confirm': "تأكيد",
  'notificationCentre.cancel': "إلغاء",
  'notificationCentre.retry': "إعادة المحاولة",
  'notificationCentre.unread': "غير مقروء",
  'notificationCentre.read': "مقروء",
  'notificationCentre.today': "اليوم",
  'notificationCentre.yesterday': "أمس",
  'notificationCentre.tapToOpen': "اضغط للفتح",
  'notificationCentre.errorLoad': "تعذّر تحميل الإشعارات.",
  'notificationCentre.errorNavigation': "الوجهة غير موجودة أو تم رفض الوصول.",
  'notificationCentre.errorStale': "قد يكون هذا الإشعار قديمًا أو لم يعد لديك حق الوصول إليه.",
  'notificationCentre.errorUnsupported': "لا يمكن فتح هذا النوع من الإشعارات.",
  'notificationCentre.unsupported': "إشعار غير مدعوم",
  'notificationCentre.techAdminRestricted': "لا يملك مسؤولو النظام التقنيون صلاحية الوصول إلى إشعارات العمليات.",
  'notificationCentre.a11y.unreadBadge': "إشعارات غير مقروءة",
  'notificationCentre.a11y.notificationItem': "إشعار",
  'notificationCentre.a11y.markAllRead': "تحديد جميع الإشعارات كمقروءة",

  // ─── Phase 2E.1.2: Batch 2 Onboarding & Synthetic Demo Entry (AR) ───
  'splash.wordmark': 'SANAD',
  'splash.tagline': 'أبلِغ. تابِع. امنع.',
  'splash.description': 'حلّ مخصّص للإبلاغ عن حوادث التعرّض المهني للدم ومتابعتها والوقاية منها.',
  'splash.enter': 'ابدأ',
  'splash.languageSelector': 'اختر اللغة',
  'splash.heroAccessibility': 'رسم توضيحي للوقاية من حوادث التعرّض للدم، يضم الإبلاغ والحماية والمتابعة والتوعية',
  'access.title': 'الدخول إلى SANAD',
  'access.subtitle': 'اختر طريقة المتابعة.',
  'access.signIn': 'تسجيل الدخول',
  'access.demo': 'وضع العرض التوضيحي',
  'access.signInNoticeTitle': 'تسجيل الدخول غير متاح',
  'access.signInNoticeBody': 'تسجيل الدخول عبر الإنترنت غير مفعّل في هذا النموذج الأولي غير المتصل. لا تتوفر مصادقة حقيقية. اختر «وضع العرض التوضيحي» للمتابعة باستخدام أدوار وبيانات اصطناعية.',
  'access.academy': 'الأكاديمية',
  'academy.title': 'أكاديمية SANAD',
  'academy.description': 'تعلم مستقل حول حوادث التعرض المهني للدم.',
  'academy.independentNotice': 'الأكاديمية متاحة بحرية دون بلاغ AES أو خطة متابعة أو المشاركة في بحث.',
  'academy.practice.title': 'وضع التدريب',
  'academy.practice.subtitle': 'راجع الأسئلة المنشورة دون تقييم أو ضغط.',
  'academy.practice.questionPosition': 'السؤال {current} من {total}',
  'academy.practice.next': 'السؤال التالي',
  'academy.practice.finish': 'إنهاء التدريب',
  'academy.practice.leave': 'مغادرة التدريب',
  'academy.practice.restart': 'بدء جلسة أخرى',
  'academy.practice.reviewLesson': 'مراجعة الدرس المرتبط',
  'academy.practice.emptyTitle': 'لا توجد أسئلة منشورة متاحة',
  'academy.practice.emptyBody': 'ينتظر وضع التدريب أسئلة منشورة ومكتملة مرتبطة بدروس يمكن الوصول إليها.',
  'academy.practice.finishedTitle': 'انتهت جلسة التدريب',
  'academy.practice.finishedBody': 'يمكنك البدء مرة أخرى؛ لا تغيّر المشاركة في التدريب تقدّم الدروس.',
  'academy.module.understand': 'فهم حوادث التعرض للدم',
  'academy.module.respond': 'التصرف فوراً',
  'academy.module.consult': 'طلب الاستشارة الطبية دون تأخير',
  'academy.module.followup': 'فهم المتابعة',
  'academy.module.prevent': 'الوقاية من حوادث التعرض للدم',
  'academy.unavailable': 'قيد الإعداد',
  'academy.glossary': 'تصفح مسرد الأكاديمية',
  'academy.glossary.title': 'مسرد الأكاديمية',
  'academy.glossary.searchLabel': 'البحث في مسرد الأكاديمية',
  'academy.glossary.searchPlaceholder': 'ابحث عن مصطلح أو اسم بديل',
  'academy.glossary.clearSearch': 'مسح البحث',
  'academy.glossary.empty': 'لا توجد مصطلحات منشورة متاحة حالياً.',
  'academy.glossary.noResults': 'لا توجد مصطلحات تطابق هذا البحث.',
  'academy.glossary.openTerm': 'قراءة التعريف',
  'academy.glossary.unavailable': 'هذا المصطلح المنشور غير متاح باللغة المحددة.',
  'academy.glossary.aliases': 'يُعرف أيضاً باسم',
  'academy.glossary.abbreviations': 'الاختصارات',
  'academy.glossary.sources': 'المصادر المرجعية',
  'academy.glossary.relatedLessons': 'الدروس المرتبطة',
  'academy.lesson.glossaryTerms': 'المصطلحات الأساسية في هذا الدرس',
  'academy.glossary.visual.title': 'رسم توضيحي تعليمي',
  'academy.glossary.visualUnavailable': 'هذا الرسم غير متاح.',
  'academy.educationalAnimation.title': 'تسلسل تعليمي',
  'academy.educationalAnimation.description': 'استكشف كل خطوة بالوتيرة التي تناسبك.',
  'academy.educationalAnimation.visualUnavailable': 'الصورة التوضيحية لهذه الخطوة غير متاحة.',
  'academy.educationalAnimation.unavailable': 'هذا التسلسل التعليمي غير متاح.',
  'academy.educationalAnimation.step': 'الخطوة {current} من {total}',
  'academy.educationalAnimation.previous': 'الخطوة السابقة',
  'academy.educationalAnimation.next': 'الخطوة التالية',
  'academy.educationalAnimation.play': 'تحريك هذه الحركة',
  'academy.educationalAnimation.pause': 'إيقاف مؤقت',
  'academy.educationalAnimation.resume': 'استئناف الحركة',
  'academy.educationalAnimation.replay': 'إعادة التشغيل من البداية',
  'academy.educationalAnimation.reducedMotion': 'تم تقليل الحركة. استخدم عناصر التحكم خطوة بخطوة.',
  'academy.educationalAnimation.manualPacing': 'لا ينتقل التسلسل تلقائياً إلى الخطوة التالية.',
  'academy.glossary.visual.ppe': 'معدات الحماية الشخصية',
  'academy.glossary.visual.sharps': 'حاوية الأدوات الحادة',
  'academy.glossary.visual.routes': 'طرق التعرض الرئيسية',
  'academy.glossary.visual.hygiene': 'نظافة اليدين',
  'academy.reference.type': 'نوع المصدر',
  'academy.reference.type.guideline': 'إرشاد أو دليل',
  'academy.reference.type.systematicReview': 'مراجعة منهجية',
  'academy.reference.type.primaryStudy': 'دراسة أصلية',
  'academy.reference.type.policy': 'سياسة أو وثيقة مؤسسية',
  'academy.reference.type.technical': 'وثائق تقنية',
  'academy.reference.type.other': 'مصدر آخر',
  'academy.reference.context': 'سياق المرجع',
  'academy.reference.limitations': 'القيود المذكورة',
  'academy.reference.listed': 'مرجع مدرج في المحتوى التعليمي؛ ووجوده لا يعني اعتماده سريرياً.',
  'academy.reference.external': 'فتح مورد خارجي',
  'academy.reference.externalOffline': 'يتطلب هذا المورد الخارجي اتصالاً بالإنترنت ولن يُنزّل تلقائياً.',
  'academy.reference.externalError': 'تعذر فتح هذا المورد الخارجي.',
  'academy.reference.localArtifact': 'مورد محلي مذكور',
  'academy.reference.provenance': 'المصدر والجهة',
  'academy.reference.provenance.tunisianLaw': 'تشريع تونسي',
  'academy.reference.provenance.tunisianOfficialGuidance': 'توجيه رسمي تونسي',
  'academy.reference.provenance.internationalStandard': 'معيار دولي',
  'academy.reference.provenance.internationalOfficialGuidance': 'توجيه رسمي دولي',
  'academy.reference.provenance.peerReviewedResearch': 'بحث علمي محكّم',
  'academy.reference.provenance.professionalRecommendation': 'توصية مهنية',
  'academy.reference.provenance.institutionalProcedure': 'إجراء مؤسسي',
  'academy.reference.provenance.educationalReference': 'مرجع تعليمي',
  'academy.reference.provenance.unverified': 'مصدر غير موثق',
  'academy.reference.jurisdiction': 'النطاق الجغرافي أو القانوني',
  'academy.reference.retrievalStatus': 'حالة التحقق',
  'academy.reference.retrieval.archivedLocalArtifact': 'نسخة محلية مؤرشفة',
  'academy.reference.retrieval.verifiedMetadataOnline': 'بيانات ببليوغرافية موثقة عبر الإنترنت',
  'academy.reference.retrieval.reportedUrlOnly': 'رابط مُبلّغ عنه دون نص كامل مؤرشف',
  'academy.reference.retrieval.unverified': 'غير موثق',
  'academy.reference.retrievedAt': 'تاريخ الاطلاع',
  'academy.reference.undatedPrimaryArtifact': 'وثيقة أصلية غير مؤرخة',
  'academy.reference.discrepancyUnresolved': 'تعارض ببليوغرافي غير محلول',
  'academy.reference.discrepancyTension': 'ملاحظة حول البيانات الببليوغرافية',
  'academy.reference.recordedValues': 'القيم المسجلة',
  'academy.reference.requiredEvidence': 'التحقق المطلوب',
  'academy.references.title': 'المصادر والأدلة',
  'academy.references.subtitle': 'مصدر المراجع المنشورة وسياقها وحدودها',
  'academy.references.boundaryNotice': 'مركز أدلة للقراءة فقط. تظهر هنا المراجع المرتبطة بالمحتوى التعليمي المنشور فقط. لا يُعد إدراج المصدر اعتماداً سريرياً ولا بروتوكولاً مؤسسياً تونسياً؛ وتبقى الأدلة السريرية قيد المراجعة الطبية غير منشورة.',
  'academy.references.emptyTitle': 'لا توجد مراجع منشورة بعد',
  'academy.references.emptyBody': 'ستظهر المصادر هنا عندما تشير إليها الدروس المنشورة.',
  'academy.references.filterAll': 'الكل',
  'academy.references.relatedLessons': 'الدروس المنشورة المرتبطة',
  'academy.references.claimLocators': 'مواضع التوثيق',
  'academy.progress.title': 'تقدمي التعليمي',
  'academy.progress.empty': 'لا توجد وحدات منشورة متاحة لعرض التقدم.',
  'academy.progress.privacyNotice': 'يظل هذا التقدم متاحاً خلال جلسة التطبيق الحالية، بما في ذلك عند التنقل بين الشاشات. يُحفظ في الذاكرة فقط، ولا يُحفظ لجلسة لاحقة، ويُمسح عند إعادة تعيينه. وهو غير مرتبط بحساب أو دور أو بيانات بحثية.',
  'academy.progress.moduleViewed': 'تم عرض الوحدة',
  'academy.progress.moduleNotViewed': 'لم تُعرض الوحدة',
  'academy.progress.moduleCoverage': 'اكتملت جميع التفاعلات في {completed} من أصل {total} دروس',
  'academy.progress.lessonNotStarted': 'لم يبدأ',
  'academy.progress.lessonInProgress': 'قيد التقدم',
  'academy.progress.lessonCompleted': 'تم التحقق من جميع التفاعلات',
  'academy.progress.lessonNeedsReview': 'تحتاج إلى مراجعة بعد المحاولة',
  'academy.progress.lessonUngradedExplored': 'مشاركة مُستكشفة (غير مقيّمة)',
  'academy.progress.verifiedCardTitle': 'التفاعلات المتحقق منها في هذه الجلسة',
  'academy.progress.verifiedCardLabel': 'أنشطة مقيّمة مع إجابة صحيحة ملحوظة',
  'academy.progress.verifiedCardSubLabel': 'لا يقيس الكفاءة السريرية أو الاعتماد',
  'academy.progress.breakdownSummary': 'صحيحة: {correct} · تحتاج مراجعة: {needsReview} · مشاركة غير مقيّمة: {ungraded}',
  'academy.progress.activityNotStarted': 'لم يبدأ',
  'academy.progress.activityAttempted': 'سُجلت محاولة',
  'academy.progress.activityCompleted': 'اكتمل التفاعل',
  'academy.progress.activityCorrect': 'اكتمل التفاعل · لوحظت إجابة صحيحة',
  'academy.progress.activityIncorrect': 'محاولة مسجلة · تحتاج إلى مراجعة (لوحظت إجابة غير صحيحة)',
  'academy.progress.activityUngraded': 'مشاركة مُستكشفة · غير مقيّمة بدرجة',
  'academy.progress.activityLabel': 'النشاط {number}',
  'academy.progress.firstAttempt': 'المحاولة الأولى: {outcome}',
  'academy.progress.retriesCount': 'إعادات المحاولة: {count}',
  'academy.progress.hintViewed': 'تم عرض التلميح الاختياري',
  'academy.progress.outcomeCorrect': 'صحيحة',
  'academy.progress.outcomeIncorrect': 'غير صحيحة',
  'academy.progress.outcomeUngraded': 'دون تقييم',
  'academy.progress.reset': 'مسح تقدم هذه الجلسة',
  'academy.progress.resetTitle': 'مسح التقدم؟',
  'academy.progress.resetBody': 'سيتم مسح جميع مؤشرات التعلم المؤقتة وتذكيرات المراجعة لهذه الجلسة في التطبيق.',
  'academy.progress.resetConfirm': 'مسح',
  'academy.progress.cancel': 'إلغاء',
  'academy.search.title': 'البحث في الأكاديمية',
  'academy.search.inputLabel': 'البحث عن موارد تعليمية',
  'academy.search.placeholder': 'موضوع، درس، مصطلح…',
  'academy.search.clear': 'مسح البحث',
  'academy.search.prompt': 'ابحث في الوحدات والدروس والمصطلحات والمراجع المنشورة.',
  'academy.search.noResults': 'لا توجد نتائج تطابق هذا البحث.',
  'academy.search.noPublishedContent': 'لا يوجد محتوى تعليمي منشور بهذه اللغة.',
  'academy.search.filter.all': 'الكل',
  'academy.search.noCategoryPublished': 'لا يوجد محتوى منشور في فئة «{category}» حالياً.',
  'academy.search.noCategoryResults': 'لا توجد نتائج في فئة «{category}» تطابق هذا البحث.',
  'academy.search.categoryPrompt': 'المحتوى المنشور في فئة «{category}» ({count}):',
  'academy.search.type.module': 'وحدة',
  'academy.search.type.lesson': 'درس',
  'academy.search.type.glossary': 'مسرد',
  'academy.search.type.reference': 'مرجع',
  'academy.backToAccess': 'العودة إلى شاشة الدخول',
  'academy.empty.title': 'يجري إعداد محتوى الأكاديمية',
  'academy.empty.body': 'ستظهر وحدات التعلم المنشورة هنا عند جاهزيتها.',
  'academy.module.published': 'منشور',
  'academy.module.open': 'فتح الوحدة',
  'academy.module.noLessons': 'لا تتوفر حالياً دروس منشورة في هذه الوحدة.',
  'academy.module.notFound': 'تعذر العثور على هذه الوحدة المنشورة.',
  'academy.lesson.open': 'فتح الدرس',
  'academy.lesson.notFound': 'تعذر العثور على هذا الدرس المنشور.',
  'academy.lesson.completed': 'اكتملت جميع التفاعلات',
  'academy.module.objectives': 'أهداف الوحدة',
  'academy.objective.notStarted': 'لم يبدأ',
  'academy.objective.inProgress': 'قيد التقدم',
  'academy.objective.completed': 'مكتمل',
  'academy.objective.correctResponseObserved': 'آخر إجابة صحيحة (ملاحظة مؤقتة)',
  'academy.objective.dueForRevision': 'مستحق للمراجعة',
  'academy.preview.open': 'فتح المعاينة التركيبية',
  'academy.preview.exit': 'الخروج من المعاينة',
  'academy.preview.label': 'معاينة تركيبية',
  'academy.preview.banner': 'معاينة تركيبية — هذا المسار ليس في الفهرس المنشور.',
  'academy.dashboard.title': 'تعلمي',
  'academy.dashboard.lessons': 'دروس اكتملت جميع تفاعلاتها',
  'academy.dashboard.objectivesLatestResponseCorrect': 'أهداف كانت آخر إجابة فيها صحيحة',
  'academy.dashboard.continue': 'متابعة التعلم',
  'academy.dashboard.revisionDue': '{count} هدف مستحق للمراجعة',
  'academy.supplementary.title': 'ممارسة تكميلية',
  'academy.supplementary.description': 'تمرين اختياري على الاستدعاء النشط، منفصل عن المنهج الأساسي.',
  'academy.landing.curriculumTitle': 'المنهج الأساسي',
  'academy.landing.toolsTitle': 'أدوات التعلّم',
  'academy.landing.toolsPreparingNote': 'ستظهر الأدوات الأخرى هنا فور نشر محتواها.',
  'academy.landing.start': 'بدء التعلّم',
  'academy.landing.corePendingNote': 'وحدات التعرّض للدم الأساسية بانتظار المراجعة السريرية والتحريرية؛ وتبقى الموارد المنشورة أدناه متاحة بحرية.',
  'academy.landing.allCompletedNote': 'تم استعراض جميع الموارد المنشورة حالياً خلال هذه الجلسة.',
  'academy.landing.openPracticeAction': 'التدرّب على الأسئلة المنشورة',
  'academy.module.startLesson': 'بدء: {lesson}',
  'academy.module.continueLesson': 'متابعة: {lesson}',
  'academy.module.completedSummary': 'تم استعراض جميع دروس هذه الوحدة خلال هذه الجلسة.',
  'academy.lesson.completedSummary': 'اكتملت التفاعلات لهذا الدرس خلال هذه الجلسة.',
  'academy.lesson.completedHint': 'يمكنك الانتقال إلى الخطوة التالية أو العودة إلى الفهرس.',
  'academy.lesson.nextLesson': 'الدرس التالي: {lesson}',
  'academy.lesson.backToModule': 'العودة إلى الوحدة',
  'academy.lesson.backToRevision': 'العودة إلى المراجعة',
  'academy.lesson.backToAcademy': 'العودة إلى الأكاديمية',
  'academy.lesson.estimatedRead': 'حوالي {minutes} دقيقة',
  'academy.lesson.position': 'الدرس {current} من {total}',
  'academy.lesson.revisionContext': 'مراجعة مركزة لهذا الهدف',
  'academy.section.label.warning': 'تنبيه وحدّ مهم',
  'academy.section.label.summary': 'الخلاصة',
  'academy.section.label.reflection': 'توقّف وفكّر',
  'academy.section.label.source': 'المصدر والنطاق',
  'academy.session.reset': 'إعادة ضبط الجلسة',
  'academy.session.back': 'الخطوة السابقة',
  'academy.session.forward': 'الخطوة التالية',
  'academy.session.orientation': 'خلال هذه الجلسة',
  'academy.glossary.viewFullTerm': 'فتح البطاقة الكاملة',
  'academy.revision.title': 'المراجعة',
  'academy.revision.subtitle': 'راجع الأهداف التي تحتاج إلى محاولة أخرى.',
  'academy.revision.explanation': 'هذه التذكيرات دعوات مؤقتة لمراجعة هدف، استناداً إلى إجابة مسجلة أو فاصل إرشادي لم يُتحقق من صلاحيته. ولا تعني الفشل ولا تصدر حكماً على قدرتك أو إتقانك؛ فالإجابة المسجلة ملاحظة وليست دليلاً على الإتقان. يظل التقدم متاحاً خلال جلسة التطبيق الحالية، لكنه لا يُحفظ لجلسة لاحقة.',
  'academy.revision.emptyTitle': 'لا توجد مراجعة مستحقة',
  'academy.revision.emptyBody': 'لا يوجد هدف يحتاج حالياً إلى مراجعة أخرى.',
  'academy.revision.unavailable': 'لا يتوفر نشاط مناسب لهذا الهدف.',
  'academy.revision.reasonIncorrect': 'قد تجعل إجابة سابقة غير صحيحة محاولة أخرى مفيدة؛ وهذه الدعوة ليست حكماً.',
  'academy.revision.reasonWeak': 'قد تجعل إجابة غير صحيحة سابقة محاولة أخرى مفيدة.',
  'academy.revision.reasonScheduled': 'تذكير مؤقت من فاصل إرشادي ضمن هذه الجلسة فقط (لا يُحفظ بعد إغلاق التطبيق ولم يُتحقق من صلاحيته لقياس الاحتفاظ).',
  'academy.revision.dueNow': 'يمكنك مراجعة هذا الهدف',
  'academy.revision.scheduled': 'مجدولة لمرحلة لاحقة',
  'academy.revision.open': 'فتح نشاط المراجعة',
  'academy.revision.upcomingTitle': 'تذكيرات مؤقتة خلال هذه الجلسة',
  'academy.revision.upcomingBody': 'تبقى هذه التذكيرات الإرشادية في ذاكرة هذه الجلسة فقط ولا تُحفظ بعد إغلاق التطبيق. يمكنك مراجعة أي هدف مبكراً للتدرّب فقط دون تعديل فواصل الجلسة.',
  'academy.revision.reviewEarly': 'مراجعة مبكرة (للتدرّب فقط)',
  'academy.loading': 'جارٍ تحميل محتوى الأكاديمية…',
  'academy.loadError': 'تعذر تحميل محتوى الأكاديمية. حاول مرة أخرى.',
  'academy.retry': 'إعادة المحاولة',
  'academy.backToCatalogue': 'العودة إلى الفهرس',
  'academy.minutes': 'دقيقة',
  'academy.activitiesUnavailable': 'أنشطة هذا الدرس غير متاحة بعد.',
  'academy.activity.submit': 'إرسال الإجابة',
  'academy.activity.retry': 'أعد المحاولة',
  'academy.activity.showHint': 'إظهار التلميح',
  'academy.activity.hideHint': 'إخفاء التلميح',
  'academy.activity.hintLabel': 'تلميح اختياري',
  'academy.activity.correct': 'إجابة صحيحة.',
  'academy.activity.incorrect': 'هذه الإجابة لا تطابق الإجابة المتوقعة.',
  'academy.activity.expectedAnswer': 'الإجابة المتوقعة',
  'academy.feedback.answerSpecific': 'تفسير هذه الإجابة',
  'academy.feedback.outcome': 'الفكرة الأساسية',
  'academy.feedback.rationale': 'السبب',
  'academy.feedback.answerExplanation': 'لماذا لا يناسب هذا الاختيار',
  'academy.feedback.takeaway': 'الخلاصة',
  'academy.feedback.boundary': 'حد مهم',
  'academy.feedback.nextStep': 'الخطوة التالية',
  'academy.activity.multiSelectHint': 'اختر جميع الإجابات المناسبة.',
  'academy.activity.selectExactly': 'اختر {count} إجابات بالضبط.',
  'academy.activity.selectRange': 'اختر من {minimum} إلى {maximum} إجابات.',
  'academy.activity.moveUp': 'تحريك إلى الأعلى',
  'academy.activity.moveDown': 'تحريك إلى الأسفل',
  'academy.activity.matchWith': 'طابق',
  'academy.activity.matchingOneToOne': 'طابق كل عنصر مع خيار مختلف.',
  'academy.activity.matchingReuseAllowed': 'طابق كل عنصر مع الخيار المناسب؛ يمكن إعادة استخدام الخيار نفسه.',
  'academy.activity.unavailable': 'هذا النشاط المنشور غير متاح باللغة المحددة.',
  'academy.activity.scenarioUnavailable': 'أنشطة السيناريو غير مدعومة بعد.',
  'academy.constructedRecall.responseLabel': 'إجابتك بكلماتك الخاصة',
  'academy.constructedRecall.placeholder': 'اكتب بضع كلمات، أو اعرض الإجابة النموذجية دون كتابة.',
  'academy.constructedRecall.privacy': 'يبقى نصك مؤقتًا على هذه الشاشة. لا يُحفظ ولا يُقيّم.',
  'academy.constructedRecall.reveal': 'اعرض الإجابة النموذجية',
  'academy.constructedRecall.modelAnswer': 'الإجابة النموذجية',
  'academy.constructedRecall.comparisonLabel': 'كيف تقارن',
  'academy.constructedRecall.reflectionLabel': 'سؤال للتأمل',
  'academy.constructedRecall.retry': 'امسح وأعد المحاولة',
  'academy.scenario.instructions': 'اختر أحد الخيارات ثم أكّد للمتابعة.',
  'academy.scenario.step': 'الخطوة {step}',
  'academy.scenario.confirm': 'تأكيد الاختيار',
  'academy.scenario.complete': 'اكتمل السيناريو.',
  'academy.scenario.review': 'مراجعة السيناريو المكتمل',
  'academy.reader.disclaimer': 'محتوى التعلم وحده لا يثبت الكفاءة السريرية.',
  'academy.orchestrator.title': 'اقتراح اختياري للخطوة التالية',
  'academy.orchestrator.reason.next': 'يتبع هذا النشاط الترتيب التعليمي المُعدّ. ويمكنك متابعة الدرس بطريقة أخرى.',
  'academy.orchestrator.reason.incorrect': 'كانت إحدى الإجابات السابقة عن هذا الهدف غير صحيحة. يتيح هذا النشاط المرتبط فرصة أخرى لمراجعة المحتوى؛ وهذا ليس حكماً عليك.',
  'academy.orchestrator.reason.hint': 'تم الاطلاع على تلميح اختياري. يظل هذا النشاط فرصة للتدرب؛ ولا يحدد استخدام التلميح مستوى تعلمك.',
  'academy.orchestrator.reason.ungraded': 'كانت المشاركة السابقة غير مُقيّمة. ويتابع هذا النشاط التسلسل التعليمي المُعدّ.',
  'academy.orchestrator.reason.revision': 'يتوفر تذكير مؤقت بالمراجعة لهذا الهدف. مراجعة هذا النشاط اختيارية؛ وهذا الجدول ليس مقياساً مُعتمداً للاحتفاظ بالمعلومات.',
  'academy.section.imageUnavailable': 'هذه الصورة المحلية غير متاحة في هذا الإصدار.',
  'academy.section.objectiveUnavailable': 'هذا الهدف المنشور غير متاح.',
  'academy.section.contentUnavailable': 'هذا المحتوى غير متاح باللغة المحددة.',
  'onboarding.lang.overline': 'لغة النظام',
  'onboarding.lang.title': 'اختر لغة النظام',
  'onboarding.lang.subtitle': 'حدد لغة العرض للنموذج الأولي للمستشفى.',
  'onboarding.continue': 'متابعة',
  'onboarding.disclaimer.title': 'تحذير — نموذج أولي للعرض التوضيحي',
  'onboarding.disclaimer.badge': 'بروتوكول أكاديمي لمشروع التخرج',
  'onboarding.disclaimer.p1': '1. هذا البرنامج نموذج أولي للبحث الأكاديمي (مشروع تخرج). جميع البيانات والحوادث والموظفين والأرقام اصطناعية 100%.',
  'onboarding.disclaimer.p2': '2. لا يتم تخزين أو نقل أي بيانات طبية حقيقية. يعمل النظام محلياً بالكامل دون اتصال بالإنترنت عبر قاعدة بيانات SQLite.',
  'onboarding.disclaimer.p3': '3. لا يُعتبر هذا التطبيق جهازاً طبياً معتمداً ولا يقوم بأي فرز سريري تلقائي أو وصفات دوائية.',
  'onboarding.disclaimer.p4': '4. هذا النموذج الأولي لا يحل محل الرعاية الطبية الطارئة. في حال حدوث تعرض فعلي، اتبع فوراً بروتوكول الطوارئ بمؤسستك واستشر الخدمات الطبية المستعجلة دون تأخير.',
  'onboarding.disclaimer.checkbox': 'لقد فهمت الطبيعة الأكاديمية للنموذج الأولي والطابع الاصطناعي للبيانات.',
  'onboarding.disclaimer.accept': 'قبول ومتابعة',
  'onboarding.picker.title': 'حسابات العرض التجريبي',
  'onboarding.picker.subtitle': 'اختر أحد الأدوار الخمسة المعتمدة لمعاينة مسارات العمل وحدود الصلاحيات.',
  'onboarding.picker.syntheticNotice': 'حسابات اصطناعية محلية بدون كلمة مرور. الرموز التعريفية (مثل NURSE-001) هي إشارات توضيحية للمقيّمين.',
  'onboarding.picker.enter': 'الدخول إلى مساحة العمل',
  'onboarding.picker.role1.code': 'NURSE-001',
  'onboarding.picker.role1.title': 'المهني الصحي المعرَّض',
  'onboarding.picker.role1.desc': 'إبلاغ عن حادث تعرض ومتابعة الملفات الخاصة.',
  'onboarding.picker.role2.code': 'ADMIN-001',
  'onboarding.picker.role2.title': 'إشراف التمريض وإدارة الرعاية',
  'onboarding.picker.role2.desc': 'المراجعة الإدارية وطلب التصحيح والتحقق.',
  'onboarding.picker.role3.code': 'OCC-001',
  'onboarding.picker.role3.title': 'الصحة والطب المهني (SST)',
  'onboarding.picker.role3.desc': 'المتابعة الطبية وإدارة ملفات التنسيق بعد التعرض.',
  'onboarding.picker.role4.code': 'QUAL-001',
  'onboarding.picker.role4.title': 'خلية الجودة وإدارة المخاطر',
  'onboarding.picker.role4.desc': 'المراقبة الوبائية التجميعية وخطة الإجراءات الوقائية.',
  'onboarding.picker.role5.code': 'ADMIN-TECH',
  'onboarding.picker.role5.title': 'الإدارة التقنية',
  'onboarding.picker.role5.desc': 'تشخيص النموذج وإعادة تعيين بيانات العرض التوضيحي.',

  // ─── Phase 2E.1.4.3: Batch 4 Declaration List & Details ───
  'list.filter.all': 'الكل',
  'list.filter.draft': 'المسودات',
  'list.filter.submitted': 'المقدمة',
  'list.filter.under_review': 'قيد المراجعة',
  'list.filter.closed': 'مغلقة',
  'list.searchLabel': 'البحث في التصريحات',
  'list.searchPlaceholder': 'المرجع أو التاريخ أو نوع التعرض',
  'list.searchClear': 'مسح البحث',
  'list.searchEmpty': 'لا توجد تصريحات تطابق هذا البحث',
  'list.adminQueueShortcut': 'طابور المراجعة',
  'list.restrictedTitle': 'وصول مقيد',
  'list.restrictedMessage': 'دورك لا يسمح لك بالوصول إلى قائمة التصريحات.',
  'list.incidentType': 'نوع التعرض',
  'list.title.admin': 'جميع التصريحات',
  'details.tab.summary': 'ملخص',
  'details.tab.incident': 'الحادثة',
  'details.tab.measures': 'التدابير',
  'details.tab.status': 'الحالة',
  'details.tab.followup': 'المتابعة',
  'details.followup.noCoordination': 'لا توجد متابعة صحة مهنية مسجلة.',
  'details.followup.coordinationStatus': 'حالة المتابعة',
  'details.followup.coordinationDate': 'بدأ في',
  'details.followup.updatedAt': 'آخر تحديث',
  'details.followup.adminSummary': 'ملخص التنسيق (إداري)',
  'details.followup.reason': 'سبب التنسيق',
  'details.followup.acknowledgedAt': 'تم الاعتراف في',
  'details.followup.completedAt': 'مكتمل في',
  'details.restrictedAccess': 'وصول غير مصرح به',
  'details.notFound': 'التصريح غير موجود.',
  'details.reviewHistory': 'سجل المراجعات',
  'details.reviewAction': 'مراجعة التصريح',
  'details.createCoordination': 'بدء متابعة الصحة المهنية',
  'details.respondToCorrection': 'الرد على طلب التصحيح',
  'details.correctionPending': 'تم طلب تصحيح لهذا التصريح.',
};

export let currentLocale: SupportedLocale = DEFAULT_LOCALE;

type LocaleListener = (locale: SupportedLocale) => void;
const localeListeners = new Set<LocaleListener>();

/**
 * Set active runtime locale. Notifies all active subscribers.
 */
export function setLocale(locale: SupportedLocale): void {
  if (SUPPORTED_LOCALES.includes(locale)) {
    currentLocale = locale;
    I18nManager.allowRTL(locale === 'ar');
    localeListeners.forEach((listener) => {
      try {
        listener(locale);
      } catch {
        // Listener failures are isolated; no locale state or exception object is logged.
      }
    });
  }
}

/** Get current runtime locale */
export function getLocale(): SupportedLocale {
  return currentLocale;
}

/** Subscribe to locale changes */
export function subscribeLocale(listener: LocaleListener): () => void {
  localeListeners.add(listener);
  return () => {
    localeListeners.delete(listener);
  };
}

/**
 * React hook that returns the active runtime locale and triggers a component re-render when it changes.
 */
export function useLocale(): SupportedLocale {
  const [locale, setLocaleState] = useState<SupportedLocale>(currentLocale);
  useEffect(() => {
    return subscribeLocale((newLocale) => setLocaleState(newLocale));
  }, []);
  return locale;
}

export function useLayoutDirection(): LayoutDirection {
  return resolveLayoutDirection(useLocale());
}

export async function initializeLocale(): Promise<void> {
  try {
    const module = require('@react-native-async-storage/async-storage');
    const storage = module?.default ?? module;
    const savedLocale = await storage.getItem(LOCALE_STORAGE_KEY);
    if (RELEASE_LOCALES.includes(savedLocale as SupportedLocale)) {
      setLocale(savedLocale as SupportedLocale);
    }
  } catch {
    // The app remains on its safe in-memory locale.
  }
}

export async function persistLocale(locale: SupportedLocale): Promise<void> {
  if (!RELEASE_LOCALES.includes(locale)) return;
  try {
    const module = require('@react-native-async-storage/async-storage');
    const storage = module?.default ?? module;
    await storage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Locale persistence is recoverable; do not report raw storage errors.
  }
}

export const translations: Record<SupportedLocale, TranslationMap> = { fr, en, ar };

export interface TranslationResolution {
  text: string;
  fallback: 'none' | 'navigation-fr' | 'unavailable';
}

export function resolveTranslation(
  key: TranslationKey,
  locale?: SupportedLocale,
): TranslationResolution {
  const activeLocale = locale ?? currentLocale;
  const category = classifyTranslationKey(key);
  const text = translations[activeLocale]?.[key]?.trim();
  if (text) return { text, fallback: 'none' };

  if (category === 'navigation') {
    const frenchNavigationText = translations.fr?.[key]?.trim();
    if (frenchNavigationText) return { text: frenchNavigationText, fallback: 'navigation-fr' };
  }

  return { text: getUnavailableTranslation(activeLocale), fallback: 'unavailable' };
}

/** Resolve interface text explicitly: navigation may use controlled French fallback. */
export function t(
  key: TranslationKey,
  locale?: SupportedLocale,
  params?: Record<string, string | number | null | undefined>,
): string {
  const resolved = resolveTranslation(key, locale);
  if (!params) return resolved.text;
  return resolved.text
    .replace(/\{([a-zA-Z0-9_]+)\}/g, (_match, name) => {
      const value = params[name];
      return value === undefined || value === null ? '' : String(value);
    })
    .replace(/\s+([.,;:!?])/g, '$1')
    .trim();
}

export function tNavigation(key: TranslationKey, locale?: SupportedLocale): string {
  return t(key, locale);
}

export function tInterface(key: TranslationKey, locale?: SupportedLocale): string {
  return t(key, locale);
}

export function tClinical(key: TranslationKey, locale?: SupportedLocale): string {
  const activeLocale = locale ?? currentLocale;
  const text = translations[activeLocale]?.[key]?.trim();
  return text ?? getUnavailableTranslation(activeLocale);
}

export function tSafety(key: TranslationKey, locale?: SupportedLocale): string {
  return tClinical(key, locale);
}

// ─── Phase 2D.2E: In-App Notification Localization & Formatting ───────────────

export interface NotificationFormatOptions {
  locale?: SupportedLocale;
  params?: Record<string, string | number | null | undefined>;
}

export interface FormattedNotification {
  title: string;
  message: string;
}

/**
 * Formats a single notification text template with fallback and interpolation.
 *
 * Rules:
 * 1. Checks active locale dictionary (or requested locale).
 * 2. If missing, undefined, or empty, returns a neutral unavailable-content string.
 * 3. It never returns a raw key or silently substitutes French.
 * 4. Interpolates `{paramName}` tokens safely.
 * 5. Missing or null/undefined parameters are replaced with an empty string and adjacent
 *    whitespace is normalized, guaranteeing no 'undefined', 'null', or malformed braces remain.
 */
export function formatNotificationText(
  key: string,
  params?: Record<string, string | number | null | undefined>,
  locale?: SupportedLocale,
): string {
  const activeLocale = locale ?? currentLocale;
  const dict = translations[activeLocale] as Record<string, string> | undefined;
  let text = dict?.[key];
  if (!text || text.trim() === '') {
    return getUnavailableTranslation(activeLocale);
  }

  // Safely interpolate parameters
  return text
    .replace(/\{([a-zA-Z0-9_]+)\}/g, (_match, paramName) => {
      const val = params?.[paramName];
      if (val !== undefined && val !== null && String(val).trim() !== '') {
        return String(val);
      }
      return '';
    })
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,;:!?])/g, '$1')
    .trim();
}

/**
 * Pure notification formatting function for in-app notification records.
 * Localizes title and message using active application locale (or explicit locale option),
 * interpolating entity_reference as `{reference}` along with any custom parameters.
 *
 * Fully decoupled from React components, hooks, and SQLite database operations.
 */
export function formatNotification(
  notification: {
    title_key: string;
    message_key: string;
    entity_reference?: string | null;
  },
  options?: NotificationFormatOptions,
): FormattedNotification {
  const locale = options?.locale ?? currentLocale;
  const combinedParams: Record<string, string | number | null | undefined> = {
    reference: notification.entity_reference ?? undefined,
    entity_reference: notification.entity_reference ?? undefined,
    ...(options?.params ?? {}),
  };

  const title = formatNotificationText(notification.title_key, combinedParams, locale);
  const message = formatNotificationText(notification.message_key, combinedParams, locale);

  return { title, message };
}
