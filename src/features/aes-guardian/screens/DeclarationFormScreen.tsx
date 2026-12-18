/**
 * AES Guardian — Screen 4.1: Guided Declaration Wizard (Redesign)
 *
 * Implements the 5-step guided adverse exposure declaration workflow
 * per UI Blueprint Section 4.1 and Reference Mappings:
 * - Cal AI iOS Customizing a diet 0.png
 * - Neo Completing basic info 0.png
 *
 * Critical Boundaries:
 * - Step 1: General Information (date, department code, notes)
 * - Step 2: Exposure Characteristics (selectable incident type cards)
 * - Step 3: Circumstances & Exposure Nature (circumstances, exposure description)
 * - Step 4: Protective Measures Taken (FREE-TEXT ONLY: no clinical taxonomy, checklists, or automated severity)
 * - Step 5: Summary & Honor Attestation (recap of all values + mandatory attestation checkbox)
 * - Auto-saves draft on step transitions (db.createDraft / db.updateDraft)
 * - Role boundary: exposed_professional
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Keyboard,
  StyleSheet,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  BackHandler,
} from 'react-native';
import { useNavigation, useRoute, RouteProp, useIsFocused } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppIcon } from '../../../components/AppIcon';
import { SanadPressable } from '../../../components/SanadPressable';
import { AnimatedAppIcon } from '../../../components/AnimatedAppIcon';
import { useTriggerOnRisingEdge } from '../../../hooks/useTriggerOnRisingEdge';
import { aesTypography, aesSpacing, aesRadii, aesShadows } from '../../../theme/tokens';
import {
  getDatabase,
  AesIncidentType,
  LegacyAesIncidentType,
  logAuditEvent,
  useDemoRoleStore,
  canDeclare,
} from '../../../core';
import { triggerTactileFeedback } from '../../../utils/haptics';
import { useLocale, t, isRTL } from '../../../localization';
import {
  AesScreenContainer,
  AesButton,
  AesCard,
  AesOptionCard,
} from '../components';
import { RootStackParamList } from '../../../navigation/routes';

import AppText from '../../../components/AppText';
import AppTextInput from '../../../components/AppTextInput';
import { AesDatePicker, AesFormControl, ProgressIndicator, useAesToast } from '../../../components';
import { formatLocalIsoDate, formatIsoDateForLocale, isValidIsoDate } from '../../../components/saved/dateOnly';
import { useAesThemePalette, type AesThemePalette } from '../../../theme/useAesThemePalette';
type ParamList = {
  newDeclaration: { declarationId?: number };
};

interface DraftFormFields {
  incidentDate: string;
  incidentType: AesIncidentType;
  departmentCode: string;
  notes: string;
  circumstances: string;
  exposureDescription: string;
  protectiveMeasures: string;
}

function normalizeLegacyIncidentType(value: LegacyAesIncidentType): AesIncidentType {
  return value === 'sexual_assault' ? 'other' : value;
}

const createEmptyFormFields = (defaultIncidentDate = ''): DraftFormFields => ({
  incidentDate: defaultIncidentDate,
  incidentType: 'percutaneous_exposure',
  departmentCode: '',
  notes: '',
  circumstances: '',
  exposureDescription: '',
  protectiveMeasures: '',
});

const buildScopeKey = (
  declarationId: number | undefined,
  userId: number,
  role: string,
  isAuthenticated: boolean
): string => `${declarationId ?? 'new'}:${userId}:${role}:${isAuthenticated ? 'auth' : 'anon'}`;

export const DeclarationFormScreen: React.FC = () => {
  const aesThemeColors = useAesThemePalette();
  const styles = createStyles(aesThemeColors);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const aesToast = useAesToast();
  const route = useRoute<RouteProp<ParamList, 'newDeclaration'>>();
  const editId = route.params?.declarationId;
  const isFocused = useIsFocused();
  const locale = useLocale();
  const rtl = isRTL(locale);

  const { activeContext } = useDemoRoleStore();
  const isAuthorized = canDeclare(activeContext);
  const currentUserId = activeContext.userId ?? 0;
  const currentScopeKey = buildScopeKey(
    editId,
    currentUserId,
    activeContext.role,
    activeContext.isAuthenticated
  );

  // Initial synchronous snapshot for new vs existing declaration
  const initialDefaultDate = editId ? '' : formatLocalIsoDate();

  // Wizard State (Steps 1 to 5)
  const [step, setStep] = useState<number>(1);
  const [draftId, setDraftId] = useState<number | undefined>(editId);
  const [returnToReview, setReturnToReview] = useState(false);
  const [draftUpdatedAt, setDraftUpdatedAt] = useState<string | null>(null);
  const scrollViewRef = useRef<ScrollView>(null);

  // Form Fields
  const [incidentDate, setIncidentDate] = useState<string>(initialDefaultDate);
  const [incidentType, setIncidentType] = useState<AesIncidentType>('percutaneous_exposure');
  const [departmentCode, setDepartmentCode] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [circumstances, setCircumstances] = useState<string>('');
  const [exposureDescription, setExposureDescription] = useState<string>('');
  const [protectiveMeasures, setProtectiveMeasures] = useState<string>('');
  const [isAttested, setIsAttested] = useState<boolean>(false);

  // Status & Progress Flags
  const [saving, setSaving] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [transitioning, setTransitioning] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(Boolean(editId));
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadAttempt, setReloadAttempt] = useState<number>(0);
  const [isAutoSaving, setIsAutoSaving] = useState<boolean>(false);
  const [lastSaved, setLastSaved] = useState<boolean>(false);
  const [savedCheckTrigger, setSavedCheckTrigger] = useState(0);
  const [autoSaveError, setAutoSaveError] = useState<boolean>(false);
  const [operationError, setOperationError] = useState<string | null>(null);
  const savingRef = useRef<boolean>(false);
  const transitionRef = useRef<boolean>(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [validationSummary, setValidationSummary] = useState<string | null>(null);
  const triggerSavedCheck = useCallback(() => {
    setSavedCheckTrigger((current) => current + 1);
  }, []);
  useTriggerOnRisingEdge(lastSaved, triggerSavedCheck);

  const isMountedRef = useRef<boolean>(true);
  const navigationRef = useRef(navigation);
  navigationRef.current = navigation;
  const localeRef = useRef(locale);
  localeRef.current = locale;
  const isFocusedRef = useRef<boolean>(isFocused);
  isFocusedRef.current = isFocused;
  const prevIsFocusedRef = useRef<boolean>(isFocused);

  const draftIdRef = useRef<number | undefined>(editId);
  const isSubmittingRef = useRef<boolean>(false);
  const hasSubmittedRef = useRef<boolean>(false);
  const removalAfterSaveRef = useRef<boolean>(false);
  const sessionTokenRef = useRef<number>(1);
  const loadVersionRef = useRef<number>(0);
  const initializedScopeKeyRef = useRef<string | null>(null);

  // Synchronous field snapshot + revision counters prevent async hydration or concurrent saves
  // from overwriting newer user edits or persisting stale state after submission/reset.
  const formStateRef = useRef<DraftFormFields>(createEmptyFormFields(initialDefaultDate));
  const formRevisionRef = useRef<number>(0);
  const savedRevisionRef = useRef<number>(0);
  const hasUserEditsRef = useRef<boolean>(false);
  const inFlightSaveRef = useRef<{
    sessionToken: number;
    promise: Promise<number | undefined>;
  } | null>(null);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const applyFormSnapshot = useCallback((snapshot: DraftFormFields) => {
    formStateRef.current = { ...snapshot };
    setIncidentDate(snapshot.incidentDate);
    setIncidentType(snapshot.incidentType);
    setDepartmentCode(snapshot.departmentCode);
    setNotes(snapshot.notes);
    setCircumstances(snapshot.circumstances);
    setExposureDescription(snapshot.exposureDescription);
    setProtectiveMeasures(snapshot.protectiveMeasures);
  }, []);

  const updateIncidentDateField = useCallback((value: string) => {
    formStateRef.current = { ...formStateRef.current, incidentDate: value };
    formRevisionRef.current += 1;
    hasUserEditsRef.current = true;
    setIncidentDate(value);
    setAutoSaveError(false);
    setOperationError(null);
    setErrors((prev) => (prev.incidentDate ? { ...prev, incidentDate: '' } : prev));
  }, []);

  const updateIncidentTypeField = useCallback((value: AesIncidentType) => {
    formStateRef.current = { ...formStateRef.current, incidentType: value };
    formRevisionRef.current += 1;
    hasUserEditsRef.current = true;
    setIncidentType(value);
    setAutoSaveError(false);
    setOperationError(null);
  }, []);

  const updateTextField = useCallback(
    (
      field: 'departmentCode' | 'notes' | 'circumstances' | 'exposureDescription' | 'protectiveMeasures',
      value: string
    ) => {
      formStateRef.current = { ...formStateRef.current, [field]: value };
      formRevisionRef.current += 1;
      hasUserEditsRef.current = true;
      setAutoSaveError(false);
      setOperationError(null);
      switch (field) {
        case 'departmentCode':
          setDepartmentCode(value);
          break;
        case 'notes':
          setNotes(value);
          break;
        case 'circumstances':
          setCircumstances(value);
          break;
        case 'exposureDescription':
          setExposureDescription(value);
          break;
        case 'protectiveMeasures':
          setProtectiveMeasures(value);
          break;
      }
    },
    []
  );

  const resetFormState = useCallback(
    (nextDraftId: number | undefined, defaultDate: string) => {
      sessionTokenRef.current += 1;
      loadVersionRef.current += 1;
      inFlightSaveRef.current = null;
      draftIdRef.current = nextDraftId;
      hasUserEditsRef.current = false;
      hasSubmittedRef.current = false;
      formRevisionRef.current = 0;
      savedRevisionRef.current = 0;
      formStateRef.current = createEmptyFormFields(defaultDate);

      if (isMountedRef.current) {
        setDraftId(nextDraftId);
        setStep(1);
        setIncidentDate(defaultDate);
        setIncidentType('percutaneous_exposure');
        setDepartmentCode('');
        setNotes('');
        setCircumstances('');
        setExposureDescription('');
        setProtectiveMeasures('');
        setIsAttested(false);
        setErrors({});
        setValidationSummary(null);
        setOperationError(null);
        setLoadError(null);
        setReturnToReview(false);
        setDraftUpdatedAt(null);
        setLastSaved(false);
        setAutoSaveError(false);
        setIsAutoSaving(false);
      }
    },
    []
  );

  // Scope initialization & draft hydration (strictly independent of locale switches)
  useEffect(() => {
    const scopeChanged =
      initializedScopeKeyRef.current !== null &&
      initializedScopeKeyRef.current !== currentScopeKey;
    const isFirstScopeInit = initializedScopeKeyRef.current === null;
    initializedScopeKeyRef.current = currentScopeKey;

    if (scopeChanged) {
      resetFormState(editId, editId ? '' : formatLocalIsoDate());
    }

    if (!isAuthorized || !currentUserId) {
      loadVersionRef.current += 1;
      setLoading(false);
      return;
    }

    if (!editId) {
      if (isFirstScopeInit && !hasUserEditsRef.current && !formStateRef.current.incidentDate) {
        const today = formatLocalIsoDate();
        formStateRef.current = { ...formStateRef.current, incidentDate: today };
        setIncidentDate(today);
      }
      setLoading(false);
      return;
    }

    const requestVersion = ++loadVersionRef.current;
    const capturedSessionToken = sessionTokenRef.current;
    draftIdRef.current = editId;
    setDraftId(editId);
    setLoadError(null);
    setLoading(true);

    (async () => {
      try {
        const db = getDatabase();
        const decl = await db.getDeclarationById(editId, currentUserId);
        if (
          !isMountedRef.current ||
          loadVersionRef.current !== requestVersion ||
          sessionTokenRef.current !== capturedSessionToken
        ) {
          return;
        }

        const latestContext = useDemoRoleStore.getState().activeContext;
        if (!canDeclare(latestContext) || latestContext.userId !== currentUserId) {
          return;
        }

        if (!decl) {
          Alert.alert(t('declaration.loadErrorTitle', localeRef.current), t('declaration.loadErrorDetail', localeRef.current));
          if (isFocusedRef.current) {
            navigationRef.current.goBack();
          }
          return;
        }

        if (decl.status !== 'draft') {
          Alert.alert(t('details.title', localeRef.current), t('details.readOnly', localeRef.current));
          if (isFocusedRef.current) {
            navigationRef.current.goBack();
          }
          return;
        }

        draftIdRef.current = decl.id;
        setDraftId(decl.id);
        setDraftUpdatedAt(decl.updated_at);
        setLoadError(null);

        // Preserve newer user edits made while async hydration was in-flight
        if (!hasUserEditsRef.current && formRevisionRef.current === 0) {
          applyFormSnapshot({
            incidentDate: decl.incident_date || '',
            incidentType: normalizeLegacyIncidentType(decl.incident_type || 'percutaneous_exposure'),
            circumstances: decl.circumstances || '',
            exposureDescription: decl.exposure_description || '',
            protectiveMeasures: decl.protective_measures_taken || '',
            departmentCode: decl.department_code || '',
            notes: decl.notes || '',
          });
          savedRevisionRef.current = formRevisionRef.current;
          setLastSaved(true);
          setAutoSaveError(false);
        }
      } catch {
        if (
          isMountedRef.current &&
          loadVersionRef.current === requestVersion &&
          sessionTokenRef.current === capturedSessionToken
        ) {
          const message = t('declaration.loadErrorDetail', localeRef.current);
          setLoadError(message);
          Alert.alert(t('declaration.loadErrorTitle', localeRef.current), message);
        }
      } finally {
        if (
          isMountedRef.current &&
          loadVersionRef.current === requestVersion &&
          sessionTokenRef.current === capturedSessionToken
        ) {
          setLoading(false);
        }
      }
    })();
  }, [
    currentScopeKey,
    editId,
    currentUserId,
    isAuthorized,
    reloadAttempt,
    applyFormSnapshot,
    resetFormState,
  ]);

  const getIncidentDateError = (value: string): string | null => {
    const trimmed = value.trim();
    if (!trimmed) {
      return t('validation.incidentDateRequired', locale);
    }
    if (!isValidIsoDate(trimmed)) {
      return t('validation.incidentDateInvalid', locale);
    }
    return null;
  };

  // Validation per step
  const validateStep = (currentStep: number): boolean => {
    const currentSnapshot = formStateRef.current;
    const errs: { [key: string]: string } = {};

    if (currentStep === 1) {
      const incidentDateError = getIncidentDateError(currentSnapshot.incidentDate);
      if (incidentDateError) {
        errs.incidentDate = incidentDateError;
      }
    }

    if (currentStep === 2) {
      if (!currentSnapshot.incidentType) {
        errs.incidentType = t('validation.incidentTypeRequired', locale);
      }
    }

    if (currentStep === 5) {
      const incidentDateError = getIncidentDateError(currentSnapshot.incidentDate);
      if (incidentDateError) {
        errs.incidentDate = incidentDateError;
      }
      if (!isAttested) {
        errs.attestation = t('form.attestation.required', locale);
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Full validation before submission
  const validateAll = (): boolean => {
    const currentSnapshot = formStateRef.current;
    const errs: { [key: string]: string } = {};
    const incidentDateError = getIncidentDateError(currentSnapshot.incidentDate);
    if (incidentDateError) {
      errs.incidentDate = incidentDateError;
    }
    if (!currentSnapshot.incidentType) {
      errs.incidentType = t('validation.incidentTypeRequired', locale);
    }
    if (!isAttested) {
      errs.attestation = t('form.attestation.required', locale);
    }
    setErrors(errs);
    if (errs.incidentDate && !errs.attestation && step !== 1) {
      setStep(1);
    }
    return Object.keys(errs).length === 0;
  };

  // Persistence handler (serialized create or update draft)
  // Non-silent saves throw on failure so callers (e.g. handleSaveDraft) can display an error alert.
  // Silent auto-saves return undefined on failure without blocking wizard step or tab transitions.
  const persistDraft = useCallback(
    async (
      options: {
        silent?: boolean;
        onlyIfDirty?: boolean;
        allowWhileSubmitting?: boolean;
      } = {}
    ): Promise<number | undefined> => {
      const capturedSessionToken = sessionTokenRef.current;
      const initialContext = useDemoRoleStore.getState().activeContext;
      if (!canDeclare(initialContext) || !initialContext.userId) {
        if (!options.silent) {
          throw new Error(t('form.unauthorized', localeRef.current));
        }
        return undefined;
      }
      const saveUserId = initialContext.userId;

      if (isSubmittingRef.current && !options.allowWhileSubmitting) {
        return draftIdRef.current;
      }

      // Wait for any in-flight save in this same editing session to avoid duplicate createDraft calls
      // or out-of-order writes, then flush the newest form revision.
      if (inFlightSaveRef.current && inFlightSaveRef.current.sessionToken === capturedSessionToken) {
        try {
          await inFlightSaveRef.current.promise;
        } catch {
          // Proceed to re-evaluate current form revision if this save still has valid data
        }
      }

      if (sessionTokenRef.current !== capturedSessionToken || !isMountedRef.current) {
        return undefined;
      }

      if (isSubmittingRef.current && !options.allowWhileSubmitting) {
        return draftIdRef.current;
      }

      const activeSaveContext = useDemoRoleStore.getState().activeContext;
      if (!canDeclare(activeSaveContext) || activeSaveContext.userId !== saveUserId) {
        if (!options.silent) {
          throw new Error(t('form.unauthorized', localeRef.current));
        }
        return undefined;
      }

      const trimmedDate = formStateRef.current.incidentDate.trim();
      if (!isValidIsoDate(trimmedDate)) {
        return draftIdRef.current;
      }

      if (
        options.onlyIfDirty &&
        (!hasUserEditsRef.current || formRevisionRef.current <= savedRevisionRef.current)
      ) {
        return draftIdRef.current;
      }

      if (isMountedRef.current && !options.silent) {
        setIsAutoSaving(true);
      }

      const runSave = async (): Promise<number | undefined> => {
        const db = getDatabase();

        while (true) {
          if (sessionTokenRef.current !== capturedSessionToken) {
            return undefined;
          }

          const latestContext = useDemoRoleStore.getState().activeContext;
          if (!canDeclare(latestContext) || latestContext.userId !== saveUserId) {
            throw new Error(t('form.unauthorized', localeRef.current));
          }

          const snapshotRevision = formRevisionRef.current;
          const snapshot = { ...formStateRef.current };
          const snapshotDate = snapshot.incidentDate.trim();
          if (!isValidIsoDate(snapshotDate)) {
            return draftIdRef.current;
          }

          const existingDraftId = draftIdRef.current;
          if (existingDraftId) {
            await db.updateDraft(
              existingDraftId,
              {
                incident_date: snapshotDate,
                incident_type: snapshot.incidentType,
                circumstances: snapshot.circumstances.trim() || null,
                exposure_description: snapshot.exposureDescription.trim() || null,
                protective_measures_taken: snapshot.protectiveMeasures.trim() || null,
                department_code: snapshot.departmentCode.trim() || null,
                notes: snapshot.notes.trim() || null,
              },
              saveUserId
            );

            if (sessionTokenRef.current !== capturedSessionToken) {
              return undefined;
            }

            savedRevisionRef.current = Math.max(savedRevisionRef.current, snapshotRevision);

            try {
              await logAuditEvent({
                eventType: 'DECLARATION_DRAFT_UPDATED',
                userId: saveUserId,
                entityType: 'aes_declaration',
                entityId: existingDraftId,
                description: `Draft declaration updated locally`,
              });
            } catch {
              // Draft update already persisted in SQLite; best-effort audit telemetry must not report false failure.
            }
          } else {
            const newId = await db.createDraft(
              {
                declared_by_user_id: saveUserId,
                incident_date: snapshotDate,
                incident_type: snapshot.incidentType,
                circumstances: snapshot.circumstances.trim() || null,
                exposure_description: snapshot.exposureDescription.trim() || null,
                protective_measures_taken: snapshot.protectiveMeasures.trim() || null,
                department_code: snapshot.departmentCode.trim() || null,
                notes: snapshot.notes.trim() || null,
              },
              saveUserId
            );

            if (sessionTokenRef.current !== capturedSessionToken) {
              return undefined;
            }

            draftIdRef.current = newId;
            savedRevisionRef.current = Math.max(savedRevisionRef.current, snapshotRevision);

            try {
              await logAuditEvent({
                eventType: 'DECLARATION_DRAFT_CREATED',
                userId: saveUserId,
                entityType: 'aes_declaration',
                entityId: newId,
                description: `New draft declaration created locally`,
              });
            } catch {
              // Draft creation already persisted in SQLite; best-effort audit telemetry must not report false failure.
            }

            if (isMountedRef.current && sessionTokenRef.current === capturedSessionToken) {
              setDraftId(newId);
            }
          }

          if (isMountedRef.current && sessionTokenRef.current === capturedSessionToken) {
            setLastSaved(true);
            setAutoSaveError(false);
          }

          // Flush once more if newer edits arrived while SQLite write was in progress
          const hasNewerEdits = formRevisionRef.current > snapshotRevision;
          if (
            !hasNewerEdits ||
            !isMountedRef.current ||
            sessionTokenRef.current !== capturedSessionToken ||
            (isSubmittingRef.current && !options.allowWhileSubmitting) ||
            !isValidIsoDate(formStateRef.current.incidentDate.trim())
          ) {
            return draftIdRef.current;
          }
        }
      };

      const savePromise = runSave();
      inFlightSaveRef.current = { sessionToken: capturedSessionToken, promise: savePromise };

      try {
        return await savePromise;
      } catch (err) {
        if (isMountedRef.current && sessionTokenRef.current === capturedSessionToken) {
          setLastSaved(false);
          setAutoSaveError(true);
        }
        if (!options.silent) {
          throw err;
        }
        return undefined;
      } finally {
        if (inFlightSaveRef.current?.promise === savePromise) {
          inFlightSaveRef.current = null;
        }
        if (isMountedRef.current && !options.silent) {
          setIsAutoSaving(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    const unsubscribe = navigation.addListener?.('beforeRemove', event => {
      if (removalAfterSaveRef.current) {
        removalAfterSaveRef.current = false;
        return;
      }

      const hasPendingEdits =
        hasUserEditsRef.current && formRevisionRef.current > savedRevisionRef.current;
      if (!hasPendingEdits) return;

      event.preventDefault();
      if (transitionRef.current || savingRef.current || isSubmittingRef.current) return;

      transitionRef.current = true;
      setTransitioning(true);
      void persistDraft({ silent: false, onlyIfDirty: true })
        .then(() => {
          if (formRevisionRef.current > savedRevisionRef.current) {
            Alert.alert(t('error.saveFailed', localeRef.current), t('form.saveDraftError', localeRef.current));
            return;
          }
          removalAfterSaveRef.current = true;
          navigation.dispatch(event.data.action);
        })
        .catch(() => {
          Alert.alert(t('error.saveFailed', localeRef.current), t('form.saveDraftError', localeRef.current));
        })
        .finally(() => {
          transitionRef.current = false;
          if (isMountedRef.current) setTransitioning(false);
        });
    });

    return unsubscribe;
  }, [navigation, persistDraft]);

  // Tab/screen focus continuity:
  // - Leaving focus flushes any dirty valid edits silently to SQLite while keeping local state mounted.
  // - Returning to focus verifies an active persisted draft is still editable without clobbering local edits.
  useEffect(() => {
    const wasFocused = prevIsFocusedRef.current;
    prevIsFocusedRef.current = isFocused;

    if (wasFocused && !isFocused) {
      if (
        !isSubmittingRef.current &&
        hasUserEditsRef.current &&
        formRevisionRef.current > savedRevisionRef.current
      ) {
        void persistDraft({ silent: true, onlyIfDirty: true });
      }
      return;
    }

    if (!wasFocused && isFocused && isAuthorized && currentUserId) {
      const activeDraftId = draftIdRef.current;
      if (!activeDraftId || isSubmittingRef.current) {
        return;
      }

      const capturedSessionToken = sessionTokenRef.current;
      const capturedScopeKey = currentScopeKey;
      (async () => {
        try {
          if (
            inFlightSaveRef.current &&
            inFlightSaveRef.current.sessionToken === capturedSessionToken
          ) {
            await inFlightSaveRef.current.promise.catch(() => undefined);
          }
          if (
            !isMountedRef.current ||
            sessionTokenRef.current !== capturedSessionToken ||
            initializedScopeKeyRef.current !== capturedScopeKey
          ) {
            return;
          }

          const db = getDatabase();
          const decl = await db.getDeclarationById(activeDraftId, currentUserId);
          if (
            !isMountedRef.current ||
            sessionTokenRef.current !== capturedSessionToken ||
            initializedScopeKeyRef.current !== capturedScopeKey
          ) {
            return;
          }

          if (!decl || decl.status !== 'draft') {
            resetFormState(undefined, formatLocalIsoDate());
            return;
          }

          if (!hasUserEditsRef.current && formRevisionRef.current === savedRevisionRef.current) {
            applyFormSnapshot({
              incidentDate: decl.incident_date || '',
              incidentType: normalizeLegacyIncidentType(decl.incident_type || 'percutaneous_exposure'),
              circumstances: decl.circumstances || '',
              exposureDescription: decl.exposure_description || '',
              protectiveMeasures: decl.protective_measures_taken || '',
              departmentCode: decl.department_code || '',
              notes: decl.notes || '',
            });
            savedRevisionRef.current = formRevisionRef.current;
            setLastSaved(true);
            setAutoSaveError(false);
          }
        } catch {
          // Focus re-verification is best-effort; preserve local edits on read error
        }
      })();
    }
  }, [
    isFocused,
    isAuthorized,
    currentUserId,
    currentScopeKey,
    persistDraft,
    resetFormState,
    applyFormSnapshot,
  ]);

  // Explicit Save Draft Button
  const handleSaveDraft = async () => {
    if (savingRef.current || submitting || hasSubmittedRef.current) return;
    if (!validateStep(step)) {
      setValidationSummary(t('incident.validationSummary', locale));
      scrollViewRef.current?.scrollTo({ y: 0, animated: true });
      return;
    }
    setValidationSummary(null);
    setOperationError(null);
    savingRef.current = true;
    setSaving(true);
    try {
      const savedId = await persistDraft({ silent: false });
      if (savedId) {
        triggerTactileFeedback('confirmation');
        aesToast.show({
          variant: 'success',
          title: t('toast.draftSaved', locale),
        });
        navigation.goBack();
      }
    } catch {
      // Do not silently report success; preserve in-memory form values; show localized non-clinical error
      const saveError = t('form.saveDraftError', locale);
      if (isMountedRef.current) {
        setOperationError(saveError);
      }
      Alert.alert(t('error.saveFailed', locale), saveError);
    } finally {
      savingRef.current = false;
      if (isMountedRef.current) setSaving(false);
    }
  };

  // Forward Navigation
  const handleNextStep = useCallback(async () => {
    if (transitionRef.current || submitting || saving) return;
    if (!validateStep(step)) {
      setValidationSummary(t('incident.validationSummary', locale));
      scrollViewRef.current?.scrollTo({ y: 0, animated: true });
      return;
    }
    setValidationSummary(null);
    transitionRef.current = true;
    setTransitioning(true);
    try {
      await persistDraft({ silent: true });
      if (returnToReview && isMountedRef.current) {
        setReturnToReview(false);
        setStep(5);
        scrollViewRef.current?.scrollTo({ y: 0, animated: false });
      } else if (step < 5 && isMountedRef.current) {
        setStep((prev) => prev + 1);
        scrollViewRef.current?.scrollTo({ y: 0, animated: false });
      }
    } finally {
      transitionRef.current = false;
      if (isMountedRef.current) setTransitioning(false);
    }
  }, [persistDraft, returnToReview, saving, step, submitting, validateStep]);

  // Backward Navigation
  const handlePrevStep = useCallback(async () => {
    if (transitionRef.current || submitting || saving) return;
    if (step > 1) {
      transitionRef.current = true;
      setTransitioning(true);
      setStep((prev) => prev - 1);
      scrollViewRef.current?.scrollTo({ y: 0, animated: false });
      transitionRef.current = false;
      setTransitioning(false);
      return;
    }

    const hasPendingEdits =
      hasUserEditsRef.current &&
      formRevisionRef.current > savedRevisionRef.current &&
      isAuthorized &&
      Boolean(currentUserId);

    const snapshot = formStateRef.current;
    if (!isValidIsoDate(snapshot.incidentDate.trim()) &&
      (snapshot.departmentCode.trim() || snapshot.notes.trim() || snapshot.circumstances.trim() ||
        snapshot.exposureDescription.trim() || snapshot.protectiveMeasures.trim()) &&
      hasPendingEdits) {
      setErrors({ incidentDate: t('validation.incidentDateRequired', locale) });
      scrollViewRef.current?.scrollTo({ y: 0, animated: true });
      Alert.alert(t('form.invalidExitTitle', locale), t('form.invalidExitMessage', locale));
      return;
    }
    const hasNoValidDraftToLose =
      !isValidIsoDate(snapshot.incidentDate.trim()) &&
      !snapshot.departmentCode.trim() &&
      !snapshot.notes.trim() &&
      !snapshot.circumstances.trim() &&
      !snapshot.exposureDescription.trim() &&
      !snapshot.protectiveMeasures.trim();
    if (hasNoValidDraftToLose) {
      setReturnToReview(false);
      if (isMountedRef.current) navigation.goBack();
      return;
    }

    if (hasPendingEdits) {
      transitionRef.current = true;
      setTransitioning(true);
      try {
        await persistDraft({ silent: false, onlyIfDirty: true });
        if (formRevisionRef.current > savedRevisionRef.current) {
          Alert.alert(t('error.saveFailed', locale), t('form.saveDraftError', locale));
          return;
        }
      } catch {
        Alert.alert(t('error.saveFailed', locale), t('form.saveDraftError', locale));
        return;
      } finally {
        transitionRef.current = false;
        if (isMountedRef.current) setTransitioning(false);
      }
    }
    if (isMountedRef.current) navigation.goBack();
  }, [
    currentUserId,
    isAuthorized,
    locale,
    navigation,
    persistDraft,
    saving,
    step,
    submitting,
    validateStep,
  ]);

  const handleEditSection = useCallback((targetStep: 1 | 2 | 3 | 4) => {
    if (transitionRef.current || submitting || saving) return;
    void persistDraft({ silent: true, onlyIfDirty: true });
    setErrors((previous) => ({ ...previous, attestation: '', incidentDate: '' }));
    setReturnToReview(true);
    setStep(targetStep);
    scrollViewRef.current?.scrollTo({ y: 0, animated: false });
  }, [persistDraft, saving, submitting]);

  useEffect(() => {
    if (!isFocused) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      void handlePrevStep();
      return true;
    });
    return () => subscription.remove();
  }, [handlePrevStep, isFocused]);

  // Submission Handler
  const handleSubmit = async () => {
    const submitContext = useDemoRoleStore.getState().activeContext;
    if (!canDeclare(submitContext) || !submitContext.userId) {
      Alert.alert(t('form.authorizationErrorTitle', locale), t('form.unauthorized', locale));
      return;
    }
    if (!validateAll()) {
      setValidationSummary(t('incident.validationSummary', locale));
      scrollViewRef.current?.scrollTo({ y: 0, animated: true });
      return;
    }
    setValidationSummary(null);
    setOperationError(null);
    if (submitting || isSubmittingRef.current || hasSubmittedRef.current) return;

    const capturedSessionToken = sessionTokenRef.current;
    let stage: 'draft' | 'submit' = 'draft';
    isSubmittingRef.current = true;
    setSubmitting(true);
    try {
      const targetId = await persistDraft({ silent: false, allowWhileSubmitting: true });

      if (!targetId) {
        throw new Error('Unable to save local draft before submission');
      }

      if (sessionTokenRef.current !== capturedSessionToken) {
        return;
      }

      const activeSubmitContext = useDemoRoleStore.getState().activeContext;
      if (
        !canDeclare(activeSubmitContext) ||
        activeSubmitContext.userId !== submitContext.userId
      ) {
        throw new Error(t('form.unauthorized', locale));
      }

      stage = 'submit';
      const db = getDatabase();
      await db.submitDeclaration(targetId, activeSubmitContext.userId);
      hasSubmittedRef.current = true;

      let decl: Awaited<ReturnType<typeof db.getDeclarationById>> = null;
      try {
        decl = await db.getDeclarationById(targetId, activeSubmitContext.userId);
      } catch {
        decl = null;
      }

      try {
        await logAuditEvent({
          eventType: 'DECLARATION_SUBMITTED',
          userId: activeSubmitContext.userId,
          entityType: 'aes_declaration',
          entityId: targetId,
          description: `Declaration ${decl?.reference_number || 'record'} submitted locally`,
        });
      } catch {
        // Submission already persisted in SQLite; best-effort audit telemetry must not report failure.
      }

      const confirmationRef = decl?.reference_number || t('list.refUnavailable', localeRef.current);

      if (sessionTokenRef.current === capturedSessionToken) {
        resetFormState(undefined, formatLocalIsoDate());

        if (isMountedRef.current) {
          triggerTactileFeedback('importantAction');
          const navWithOptionalReplace = navigationRef.current as unknown as {
            replace?: (
              routeName: 'submissionConfirmation',
              params: { referenceNumber: string; declarationId: number }
            ) => void;
            navigate: (
              routeName: 'submissionConfirmation',
              params: { referenceNumber: string; declarationId: number }
            ) => void;
          };
          if (typeof navWithOptionalReplace.replace === 'function') {
            navWithOptionalReplace.replace('submissionConfirmation', {
              referenceNumber: confirmationRef,
              declarationId: targetId,
            });
          } else {
            navWithOptionalReplace.navigate('submissionConfirmation', {
              referenceNumber: confirmationRef,
              declarationId: targetId,
            });
          }
        }
      }
    } catch (error: unknown) {
      // Submission failure: does not navigate to confirmation; preserves in-memory values; displays safe alert
      const rawMessage = error instanceof Error ? error.message : '';
      const localizedUnauthorized = t('form.unauthorized', localeRef.current);
      const lowerMessage = rawMessage.toLowerCase();
      const safeMessage =
        rawMessage === localizedUnauthorized || lowerMessage.includes('unauthorized')
          ? localizedUnauthorized
          : stage === 'draft'
            ? t('form.submitDraftBeforeError', localeRef.current)
            : lowerMessage.includes('cannot be edited') ||
                lowerMessage.includes('cannot submit') ||
                lowerMessage.includes('not found')
              ? t('form.submitAlreadyRecorded', localeRef.current)
              : t('form.submitPersistenceError', localeRef.current);
      if (isMountedRef.current) {
        setOperationError(safeMessage);
      }
      Alert.alert(t('error.submitFailed', localeRef.current), safeMessage);
    } finally {
      isSubmittingRef.current = false;
      if (isMountedRef.current) setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <AesScreenContainer testID="declaration-form-loading">
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={aesThemeColors.primaryAction} />
        </View>
      </AesScreenContainer>
    );
  }

  if (loadError) {
    return (
      <AesScreenContainer testID="declaration-form-load-error">
        <View style={styles.centerContainer}>
          <AppText
            accessibilityRole="alert"
            style={[
              styles.errorText,
              { textAlign: rtl ? 'right' : 'center', writingDirection: rtl ? 'rtl' : 'ltr' },
            ]}
          >
            {loadError}
          </AppText>
          <View style={styles.loadErrorActions}>
            <AesButton
              title={t('app.retry', locale)}
              onPress={() => setReloadAttempt((current) => current + 1)}
              variant="primary"
              fullWidth={false}
              testID="declaration-form-retry-load"
            />
            <AesButton
              title={t('app.back', locale)}
              onPress={() => navigation.goBack()}
              variant="outline"
              fullWidth={false}
              testID="declaration-form-error-back"
            />
          </View>
        </View>
      </AesScreenContainer>
    );
  }

  if (!isAuthorized || !currentUserId) {
    return (
      <AesScreenContainer testID="declaration-form-unauthorized">
        <View style={styles.centerContainer}>
          <AppText style={styles.errorText}>{t('form.unauthorized', locale)}</AppText>
          <AesButton
            title={t('app.back', locale)}
            onPress={() => navigation.goBack()}
            variant="outline"
          />
        </View>
      </AesScreenContainer>
    );
  }

  // Localized Step Heading Text
  const getStepTitle = () => {
    switch (step) {
      case 1:
        return t('form.step1.title', locale);
      case 2:
        return t('form.step2.title', locale);
      case 3:
        return t('form.step3.title', locale);
      case 4:
        return t('form.step4.title', locale);
      case 5:
        return t('form.step5.title', locale);
      default:
        return '';
    }
  };

  const getStepSubtitle = () => {
    switch (step) {
      case 1:
        return t('form.step1.subtitle', locale);
      case 2:
        return t('form.step2.subtitle', locale);
      case 3:
        return t('form.step3.subtitle', locale);
      case 4:
        return t('form.step4.subtitle', locale);
      case 5:
        return t('form.step5.subtitle', locale);
      default:
        return '';
    }
  };

  const stepCounterText = t('form.step.counter', locale).replace('{step}', String(step));

  return (
    <AesScreenContainer testID="aes-declaration-form-screen">
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Wizard Header */}
        <View style={styles.wizardHeader}>
          <View style={[styles.headerTopRow, { flexDirection: rtl ? 'row-reverse' : 'row' }]}>
            <SanadPressable
              style={styles.backButton}
              onPress={handlePrevStep}
              accessibilityRole="button"
              accessibilityLabel={t('form.step.prev', locale)}
              accessibilityState={{ disabled: submitting || saving || transitioning }}
              disabled={submitting || saving || transitioning}
              disabledOpacity={0.4}
              rippleTone="surface"
              rippleBorderless
              rippleRadius={24}
              testID="declaration-back-button"
            >
              <AppIcon
                name={rtl ? 'chevron-right' : 'chevron-left'}
                size={24}
                color={aesThemeColors.textPrimary}
              />
            </SanadPressable>

            <View style={styles.headerCenter}>
              <AppText
                style={[
                  styles.stepIndicatorText,
                  rtl
                    ? { letterSpacing: 0, writingDirection: 'rtl' }
                    : { writingDirection: 'ltr' },
                ]}
              >
                {stepCounterText}
              </AppText>
              <AppText style={[styles.headerTitleText, { writingDirection: rtl ? 'rtl' : 'ltr' }]}>
                {editId ? t('form.title.edit', locale) : t('form.title.new', locale)}
              </AppText>
            </View>

            <View style={styles.headerRight}>
              {isAutoSaving ? (
                <AppText style={styles.syncText}>{t('form.saving', locale)}</AppText>
              ) : autoSaveError ? (
                <View style={styles.syncErrorBadge} testID="declaration-sync-error">
                  <AppIcon name="alert-circle" size={12} color={aesThemeColors.banners.error.text} />
                  <AppText style={styles.syncErrorText}>{t('form.autoSaveFailed', locale)}</AppText>
                </View>
              ) : lastSaved ? (
                <View style={styles.syncedBadge} testID="declaration-sync-success">
                  <AnimatedAppIcon
                    name="check"
                    size={12}
                    color={aesThemeColors.accentGreen}
                    animationName="check-draw"
                    active={lastSaved}
                    trigger={savedCheckTrigger}
                    decorative
                  />
                  <AppText style={styles.syncText}>{t('form.autoSaved', locale)}</AppText>
                </View>
              ) : null}
            </View>
          </View>

          {/* 5-Segment Progress Bar */}
          <ProgressIndicator
            step={step}
            totalSteps={5}
            showActions={false}
            accessibilityLabel={stepCounterText}
            testID="declaration-progress-bar"
          />
        </View>

        {draftUpdatedAt ? (
          <AppText
            testID="declaration-draft-reentry-context"
            style={[styles.draftReentryContext, { fontVariant: ['tabular-nums'] }]}
          >
            {t('draft.reentry', locale)} {formatIsoDateForLocale(draftUpdatedAt.slice(0, 10), locale) ?? draftUpdatedAt}
          </AppText>
        ) : null}

        {/* Scrollable Step Content */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.scrollArea}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          onScrollBeginDrag={() => Keyboard.dismiss()}
          showsVerticalScrollIndicator={false}
        >
          {validationSummary ? (
            <AppText
              testID="declaration-validation-summary"
              accessibilityRole="alert"
              style={styles.validationSummary}
            >
              {validationSummary}
            </AppText>
          ) : null}
          {operationError ? (
            <View style={styles.operationErrorBanner} testID="declaration-operation-error">
              <AppText
                accessibilityRole="alert"
                style={[
                  styles.operationErrorText,
                  { textAlign: rtl ? 'right' : 'left', writingDirection: rtl ? 'rtl' : 'ltr' },
                ]}
              >
                {operationError}
              </AppText>
            </View>
          ) : null}
          {/* Step Section Title & Subtitle */}
          <View style={styles.sectionHeader}>
            <AppText
              style={[
                styles.sectionTitle,
                { textAlign: rtl ? 'right' : 'left' },
              ]}
            >
              {getStepTitle()}
            </AppText>
            <AppText
              style={[
                styles.sectionSubtitle,
                { textAlign: rtl ? 'right' : 'left' },
              ]}
            >
              {getStepSubtitle()}
            </AppText>
          </View>

          {/* ──────────────────────────────────────────────────────────── */}
          {/* STEP 1: Informations Générales */}
          {/* ──────────────────────────────────────────────────────────── */}
          {step === 1 && (
            <View style={styles.stepContainer} testID="declaration-step-1">
              {/* Incident Date */}
              <AesFormControl
                reserveErrorSpace
                label={t('form.incidentDate', locale)}
                required
                error={errors.incidentDate}
                style={styles.fieldGroup}
                testID="declaration-incident-date-field"
              >
                <AesDatePicker
                  value={incidentDate}
                  onChange={updateIncidentDateField}
                  label={t('form.incidentDate', locale)}
                  placeholder={t('form.incidentDate.placeholder', locale)}
                  invalid={Boolean(errors.incidentDate)}
                  testID="declaration-incident-date-picker"
                  inputTestID="declaration-incident-date-input"
                />
              </AesFormControl>

              {/* Department Code */}
              <AesFormControl
                label={t('form.departmentCode', locale)}
                optional
                style={styles.fieldGroup}
                testID="declaration-department-code-field"
              >
                <AppTextInput
                  style={[
                    styles.textInput,
                    { textAlign: rtl ? 'right' : 'left' },
                  ]}
                  value={departmentCode}
                  onChangeText={(value) => updateTextField('departmentCode', value)}
                  placeholder={t('form.departmentCode.placeholder', locale)}
                  placeholderTextColor={aesThemeColors.textPlaceholder}
                  testID="declaration-department-code-input"
                  accessibilityLabel={t('form.departmentCode', locale)}
                  autoCapitalize="characters"
                  returnKeyType="next"
                />
              </AesFormControl>

              {/* Incident Notes / Specific Location */}
              <AesFormControl
                label={t('form.notes', locale)}
                optional
                style={styles.fieldGroup}
                testID="declaration-notes-field"
              >
                <AppTextInput
                  style={[
                    styles.textArea,
                    { textAlign: rtl ? 'right' : 'left' },
                  ]}
                  value={notes}
                  onChangeText={(value) => updateTextField('notes', value)}
                  placeholder={t('form.notes.placeholder', locale)}
                  placeholderTextColor={aesThemeColors.textPlaceholder}
                  multiline
                  numberOfLines={3}
                  testID="declaration-notes-input"
                  accessibilityLabel={t('form.notes', locale)}
                  returnKeyType="done"
                  blurOnSubmit
                />
              </AesFormControl>
            </View>
          )}

          {/* ──────────────────────────────────────────────────────────── */}
          {/* STEP 2: Caractéristiques de l'Exposition */}
          {/* ──────────────────────────────────────────────────────────── */}
          {step === 2 && (
            <View style={styles.stepContainer} testID="declaration-step-2">
              <View style={styles.optionsList}>
                {/* Percutaneous */}
                <AesOptionCard
                  title={t('form.incidentType.percutaneous', locale)}
                  subtitle={t('form.incidentType.percutaneous.desc', locale)}
                  badgeCode="PERC"
                  selected={incidentType === 'percutaneous_exposure'}
                  onPress={() => updateIncidentTypeField('percutaneous_exposure')}
                  variant="radio"
                  testID="incident-type-percutaneous_exposure"
                />

                {/* Mucocutaneous */}
                <AesOptionCard
                  title={t('form.incidentType.mucocutaneous', locale)}
                  subtitle={t('form.incidentType.mucocutaneous.desc', locale)}
                  badgeCode="MUCO"
                  selected={incidentType === 'mucocutaneous_exposure'}
                  onPress={() => updateIncidentTypeField('mucocutaneous_exposure')}
                  variant="radio"
                  testID="incident-type-mucocutaneous_exposure"
                />

                {/* Other */}
                <AesOptionCard
                  title={t('form.incidentType.other', locale)}
                  subtitle={t('form.incidentType.other.desc', locale)}
                  badgeCode="AUTRE"
                  selected={incidentType === 'other'}
                  onPress={() => updateIncidentTypeField('other')}
                  variant="radio"
                  testID="incident-type-other"
                />
              </View>
              {errors.incidentType ? (
                <AppText style={styles.errorText}>{errors.incidentType}</AppText>
              ) : null}
            </View>
          )}

          {/* ──────────────────────────────────────────────────────────── */}
          {/* STEP 3: Matériel & Circonstances */}
          {/* ──────────────────────────────────────────────────────────── */}
          {step === 3 && (
            <View style={styles.stepContainer} testID="declaration-step-3">
              {/* Circumstances */}
              <AesFormControl
                label={t('form.circumstances', locale)}
                optional
                style={styles.fieldGroup}
                testID="declaration-circumstances-field"
              >
                <AppTextInput
                  style={[
                    styles.textArea,
                    { textAlign: rtl ? 'right' : 'left' },
                  ]}
                  value={circumstances}
                  onChangeText={(value) => updateTextField('circumstances', value)}
                  placeholder={t('form.circumstances.placeholder', locale)}
                  placeholderTextColor={aesThemeColors.textPlaceholder}
                  multiline
                  numberOfLines={4}
                  testID="declaration-circumstances-input"
                  accessibilityLabel={t('form.circumstances', locale)}
                  blurOnSubmit
                />
              </AesFormControl>

              {/* Exposure Nature */}
              <AesFormControl
                label={t('form.exposureDescription', locale)}
                optional
                style={styles.fieldGroup}
                testID="declaration-exposure-desc-field"
              >
                <AppTextInput
                  style={[
                    styles.textArea,
                    { textAlign: rtl ? 'right' : 'left' },
                  ]}
                  value={exposureDescription}
                  onChangeText={(value) => updateTextField('exposureDescription', value)}
                  placeholder={t('form.exposureDescription.placeholder', locale)}
                  placeholderTextColor={aesThemeColors.textPlaceholder}
                  multiline
                  numberOfLines={4}
                  testID="declaration-exposure-desc-input"
                  accessibilityLabel={t('form.exposureDescription', locale)}
                  blurOnSubmit
                />
              </AesFormControl>
            </View>
          )}

          {/* ──────────────────────────────────────────────────────────── */}
          {/* STEP 4: Mesures de Protection (FREE-TEXT ONLY BOUNDARY) */}
          {/* ──────────────────────────────────────────────────────────── */}
          {step === 4 && (
            <View style={styles.stepContainer} testID="declaration-step-4">
              <View style={styles.freeTextNotice}>
                <AppIcon name="info" size={16} color={aesThemeColors.banners.info.text} style={styles.noticeIcon} />
                <AppText style={styles.noticeText}>
                  {t('form.step4.advisory', locale)}
                </AppText>
              </View>

              <AesFormControl
                label={t('form.protectiveMeasures', locale)}
                optional
                style={styles.fieldGroup}
                testID="declaration-protective-measures-field"
              >
                <AppTextInput
                  style={[
                    styles.textAreaLarge,
                    { textAlign: rtl ? 'right' : 'left' },
                  ]}
                  value={protectiveMeasures}
                  onChangeText={(value) => updateTextField('protectiveMeasures', value)}
                  placeholder={t('form.protectiveMeasures.placeholder', locale)}
                  placeholderTextColor={aesThemeColors.textPlaceholder}
                  multiline
                  numberOfLines={6}
                  testID="declaration-protective-measures-input"
                  accessibilityLabel={t('form.protectiveMeasures', locale)}
                  blurOnSubmit
                />
              </AesFormControl>
            </View>
          )}

          {/* ──────────────────────────────────────────────────────────── */}
          {/* STEP 5: Récapitulatif & Attestation */}
          {/* ──────────────────────────────────────────────────────────── */}
          {step === 5 && (
            <View style={styles.stepContainer} testID="declaration-step-5">
              {/* Summary Card */}
              <AesCard style={styles.summaryCard}>
                <AppText style={styles.summaryCardHeader}>{t('form.summary.title', locale)}</AppText>
                <View style={[styles.summaryRow, { flexDirection: rtl ? 'row-reverse' : 'row' }]}>
                  <View style={styles.summaryRowContent}>
                    <AppText style={[styles.summaryLabel, { textAlign: rtl ? 'right' : 'left' }]}>{t('form.incidentDate', locale)} :</AppText>
                    <AppText style={[styles.summaryValue, { textAlign: rtl ? 'right' : 'left' }]}>{incidentDate || '—'}</AppText>
                  </View>
                  <AesButton title={t('action.edit', locale)} onPress={() => handleEditSection(1)} variant="outline" fullWidth={false} accessibilityLabel={`${t('action.edit', locale)} — ${t('form.step1.title', locale)}`} testID="declaration-summary-edit-step-1" />
                </View>

                <View style={[styles.summaryRow, { flexDirection: rtl ? 'row-reverse' : 'row' }]}>
                  <View style={styles.summaryRowContent}>
                    <AppText style={[styles.summaryLabel, { textAlign: rtl ? 'right' : 'left' }]}>{t('form.incidentType', locale)} :</AppText>
                    <AppText style={[styles.summaryValue, { textAlign: rtl ? 'right' : 'left' }]}>
                      {t(`form.incidentType.${incidentType === 'percutaneous_exposure' ? 'percutaneous' : incidentType === 'mucocutaneous_exposure' ? 'mucocutaneous' : 'other'}` as any, locale)}
                    </AppText>
                  </View>
                  <AesButton title={t('action.edit', locale)} onPress={() => handleEditSection(2)} variant="outline" fullWidth={false} accessibilityLabel={`${t('action.edit', locale)} — ${t('form.step2.title', locale)}`} testID="declaration-summary-edit-step-2" />
                </View>

                <View style={[styles.summaryRow, { flexDirection: rtl ? 'row-reverse' : 'row' }]}>
                  <View style={[styles.summaryRowContent, { alignItems: rtl ? 'flex-end' : 'flex-start' }]}>
                    <AppText style={[styles.summaryLabel, { textAlign: rtl ? 'right' : 'left' }]}>{t('form.departmentCode', locale)} :</AppText>
                    <AppText style={[styles.summaryValue, { textAlign: rtl ? 'right' : 'left' }]}>{departmentCode || t('form.departmentCode.notSpecified', locale)}</AppText>
                  </View>
                </View>

                {circumstances ? (
                  <View style={[styles.summaryBlock, { alignItems: rtl ? 'flex-end' : 'flex-start' }]}>
                    <AppText style={[styles.summaryLabel, { textAlign: rtl ? 'right' : 'left', writingDirection: rtl ? 'rtl' : 'ltr' }]}>{t('form.circumstances', locale)} :</AppText>
                    <AppText style={[styles.summaryBlockText, { textAlign: rtl ? 'right' : 'left', writingDirection: rtl ? 'rtl' : 'ltr' }]}>{circumstances}</AppText>
                    <AesButton title={t('action.edit', locale)} onPress={() => handleEditSection(3)} variant="outline" fullWidth={false} accessibilityLabel={`${t('action.edit', locale)} — ${t('form.step3.title', locale)}`} testID="declaration-summary-edit-step-3" />
                  </View>
                ) : (
                  <AesButton title={t('action.edit', locale)} onPress={() => handleEditSection(3)} variant="outline" fullWidth={false} accessibilityLabel={`${t('action.edit', locale)} — ${t('form.step3.title', locale)}`} testID="declaration-summary-edit-step-3" />
                )}

                {exposureDescription ? (
                  <View style={[styles.summaryBlock, { alignItems: rtl ? 'flex-end' : 'flex-start' }]}>
                    <AppText style={[styles.summaryLabel, { textAlign: rtl ? 'right' : 'left', writingDirection: rtl ? 'rtl' : 'ltr' }]}>{t('form.exposureDescription', locale)} :</AppText>
                    <AppText style={[styles.summaryBlockText, { textAlign: rtl ? 'right' : 'left', writingDirection: rtl ? 'rtl' : 'ltr' }]}>{exposureDescription}</AppText>
                  </View>
                ) : null}

                {protectiveMeasures ? (
                  <View style={[styles.summaryBlock, { alignItems: rtl ? 'flex-end' : 'flex-start' }]}>
                    <AppText style={[styles.summaryLabel, { textAlign: rtl ? 'right' : 'left', writingDirection: rtl ? 'rtl' : 'ltr' }]}>{t('form.protectiveMeasures', locale)} :</AppText>
                    <AppText style={[styles.summaryBlockText, { textAlign: rtl ? 'right' : 'left', writingDirection: rtl ? 'rtl' : 'ltr' }]}>{protectiveMeasures}</AppText>
                    <AesButton title={t('action.edit', locale)} onPress={() => handleEditSection(4)} variant="outline" fullWidth={false} accessibilityLabel={`${t('action.edit', locale)} — ${t('form.step4.title', locale)}`} testID="declaration-summary-edit-step-4" />
                  </View>
                ) : (
                  <AesButton title={t('action.edit', locale)} onPress={() => handleEditSection(4)} variant="outline" fullWidth={false} accessibilityLabel={`${t('action.edit', locale)} — ${t('form.step4.title', locale)}`} testID="declaration-summary-edit-step-4" />
                )}

                {notes ? (
                  <View style={[styles.summaryBlock, { alignItems: rtl ? 'flex-end' : 'flex-start' }]}>
                    <AppText style={[styles.summaryLabel, { textAlign: rtl ? 'right' : 'left', writingDirection: rtl ? 'rtl' : 'ltr' }]}>{t('form.notes', locale)} :</AppText>
                    <AppText style={[styles.summaryBlockText, { textAlign: rtl ? 'right' : 'left', writingDirection: rtl ? 'rtl' : 'ltr' }]}>{notes}</AppText>
                  </View>
                ) : null}
              </AesCard>

              {/* Honor Attestation Checkbox */}
              <View style={styles.attestationContainer}>
                <AesOptionCard
                  title={t('form.attestation.label', locale)}
                  subtitle={t('form.attestation.subtitle', locale)}
                  selected={isAttested}
                  onPress={() => {
                    setIsAttested(!isAttested);
                    if (errors.attestation) {
                      setErrors((prev) => ({ ...prev, attestation: '' }));
                    }
                  }}
                  variant="checkbox"
                  testID="declaration-attestation-checkbox"
                />
                {errors.incidentDate ? (
                  <AppText
                    accessibilityRole="alert"
                    accessibilityLiveRegion="polite"
                    style={styles.errorText}
                  >
                    {errors.incidentDate}
                  </AppText>
                ) : null}
                {errors.attestation ? (
                  <AppText
                    accessibilityRole="alert"
                    accessibilityLiveRegion="polite"
                    style={styles.errorText}
                  >
                    {errors.attestation}
                  </AppText>
                ) : null}
              </View>

              {/* Institutional Disclaimer */}
              <AppText
                style={[
                  styles.disclaimerText,
                  rtl ? { fontStyle: 'normal', writingDirection: 'rtl' } : { writingDirection: 'ltr' },
                ]}
              >
                {t('form.disclaimer', locale)}
              </AppText>
            </View>
          )}
        </ScrollView>

        {/* Wizard Footer Navigation Actions */}
        <View style={styles.footerBar}>
          <View style={styles.footerButtonsRow}>
            {step > 1 && (
              <AesButton
                title={t('form.step.prev', locale)}
                onPress={handlePrevStep}
                variant="outline"
                disabled={submitting || saving || transitioning}
                style={styles.halfButton}
                testID="declaration-prev-step-button"
              />
            )}

            <AesButton
              title={t('form.saveDraft', locale)}
              onPress={handleSaveDraft}
              variant="secondary"
              loading={saving}
              disabled={submitting || saving || transitioning}
              style={styles.halfButton}
              testID="declaration-save-draft-button"
            />

            {step < 5 ? (
              <AesButton
                title={returnToReview ? t('form.returnToReview', locale) : t('form.step.next', locale)}
                onPress={handleNextStep}
                variant="primary"
                loading={transitioning}
                disabled={submitting || saving || transitioning}
                style={styles.halfButton}
                testID="declaration-next-step-button"
              />
            ) : (
              <AesButton
                title={t('form.submit', locale)}
                onPress={handleSubmit}
                variant="primary"
                loading={submitting}
                disabled={submitting || saving || transitioning}
                style={styles.halfButton}
                testID="declaration-submit-button"
              />
            )}
          </View>
        </View>
      </KeyboardAvoidingView>
    </AesScreenContainer>
  );
};

const createStyles = (aesThemeColors: AesThemePalette) => StyleSheet.create({
  validationSummary: {
    ...aesTypography.caption,
    color: aesThemeColors.banners.error.text,
    textAlign: 'center',
    marginBottom: aesSpacing.xs,
  },
  keyboardContainer: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  wizardHeader: {
    paddingHorizontal: aesSpacing.screenHorizontal,
    paddingTop: aesSpacing.sm,
    paddingBottom: aesSpacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: aesThemeColors.borderSubdued,
    backgroundColor: aesThemeColors.surface,
  },
  draftReentryContext: {
    ...aesTypography.caption,
    color: aesThemeColors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: aesSpacing.screenHorizontal,
    paddingVertical: aesSpacing.xs,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48,
  },
  backButton: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  stepIndicatorText: {
    ...aesTypography.labelSmall,
    color: aesThemeColors.accentGreen,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  headerTitleText: {
    ...aesTypography.label,
    color: aesThemeColors.textPrimary,
    fontWeight: '600',
  },
  headerRight: {
    maxWidth: 110,
    flexShrink: 1,
    alignItems: 'flex-end',
  },
  syncedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  syncText: {
    ...aesTypography.caption,
    color: aesThemeColors.accentGreen,
    textAlign: 'right',
  },
  syncErrorBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  syncErrorText: {
    ...aesTypography.caption,
    color: aesThemeColors.banners.error.text,
  },
  progressBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: aesSpacing.xs,
    paddingHorizontal: 2,
    gap: 4,
  },
  progressSegment: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  progressSegmentFilled: {
    backgroundColor: aesThemeColors.primaryAction,
  },
  progressSegmentEmpty: {
    backgroundColor: aesThemeColors.primaryActionDisabled,
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: aesSpacing.screenHorizontal,
    paddingVertical: aesSpacing.md,
    paddingBottom: aesSpacing.xl,
  },
  sectionHeader: {
    marginBottom: aesSpacing.md,
    gap: 4,
  },
  sectionTitle: {
    ...aesTypography.heading2,
    color: aesThemeColors.textPrimary,
  },
  sectionSubtitle: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.textSecondary,
    lineHeight: 18,
  },
  stepContainer: {
    gap: aesSpacing.md,
  },
  fieldGroup: {
    gap: aesSpacing.xs,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fieldLabel: {
    ...aesTypography.label,
    color: aesThemeColors.textPrimary,
    fontWeight: '600',
  },
  requiredMark: {
    ...aesTypography.caption,
    color: aesThemeColors.banners.error.text,
    fontWeight: '600',
  },
  optionalMark: {
    ...aesTypography.caption,
    color: aesThemeColors.textTertiary,
  },
  textInput: {
    backgroundColor: aesThemeColors.surface,
    borderWidth: 1,
    borderColor: aesThemeColors.borderMedium,
    borderRadius: aesRadii.input,
    paddingHorizontal: aesSpacing.md,
    paddingVertical: aesSpacing.sm,
    ...aesTypography.body,
    color: aesThemeColors.textPrimary,
  },
  textArea: {
    backgroundColor: aesThemeColors.surface,
    borderWidth: 1,
    borderColor: aesThemeColors.borderMedium,
    borderRadius: aesRadii.input,
    paddingHorizontal: aesSpacing.md,
    paddingVertical: aesSpacing.sm,
    ...aesTypography.body,
    color: aesThemeColors.textPrimary,
    textAlignVertical: 'top',
    minHeight: 80,
  },
  textAreaLarge: {
    backgroundColor: aesThemeColors.surface,
    borderWidth: 1,
    borderColor: aesThemeColors.borderMedium,
    borderRadius: aesRadii.input,
    paddingHorizontal: aesSpacing.md,
    paddingVertical: aesSpacing.sm,
    ...aesTypography.body,
    color: aesThemeColors.textPrimary,
    textAlignVertical: 'top',
    minHeight: 140,
  },
  inputErrorBorder: {
    borderColor: aesThemeColors.banners.error.text,
  },
  errorText: {
    ...aesTypography.caption,
    color: aesThemeColors.banners.error.text,
    marginTop: 2,
  },
  optionsList: {
    gap: aesSpacing.xs,
  },
  freeTextNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: aesThemeColors.banners.info.bg,
    padding: aesSpacing.md,
    borderRadius: aesRadii.card,
    borderWidth: 1,
    borderColor: aesThemeColors.banners.info.border,
    gap: aesSpacing.xs,
  },
  noticeIcon: {
    marginRight: 4,
  },
  noticeText: {
    ...aesTypography.caption,
    color: aesThemeColors.banners.info.text,
    flex: 1,
    lineHeight: 16,
  },
  summaryCard: {
    gap: aesSpacing.xs,
    padding: aesSpacing.md,
    backgroundColor: aesThemeColors.surface,
  },
  summaryCardHeader: {
    ...aesTypography.subheading,
    color: aesThemeColors.textPrimary,
    marginBottom: aesSpacing.xs,
  },
  summaryEditGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: aesSpacing.sm,
    marginBottom: aesSpacing.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: aesSpacing.sm,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: aesThemeColors.borderSubdued,
  },
  summaryRowContent: {
    flex: 1,
    gap: 2,
  },
  summaryLabel: {
    ...aesTypography.labelSmall,
    color: aesThemeColors.textSecondary,
    fontWeight: '600',
  },
  summaryValue: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.textPrimary,
    fontWeight: '500',
  },
  summaryBlock: {
    paddingVertical: 4,
    gap: 2,
  },
  summaryBlockText: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.textPrimary,
    backgroundColor: aesThemeColors.surfaceSubdued,
    padding: aesSpacing.xs,
    borderRadius: aesRadii.chip,
  },
  attestationContainer: {
    marginTop: aesSpacing.xs,
    gap: aesSpacing.xs,
  },
  disclaimerText: {
    ...aesTypography.caption,
    color: aesThemeColors.textTertiary,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: aesSpacing.xs,
    lineHeight: 16,
  },
  footerBar: {
    paddingHorizontal: aesSpacing.screenHorizontal,
    paddingTop: aesSpacing.sm,
    paddingBottom: aesSpacing.md,
    backgroundColor: aesThemeColors.surface,
    borderTopWidth: 1,
    borderTopColor: aesThemeColors.borderSubdued,
    ...aesShadows.card,
  },
  footerButtonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: aesSpacing.sm,
  },
  halfButton: {
    flex: 1,
    flexBasis: 120,
  },
  loadErrorActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: aesSpacing.sm,
    marginTop: aesSpacing.md,
  },
  operationErrorBanner: {
    backgroundColor: aesThemeColors.banners.error.bg,
    borderColor: aesThemeColors.banners.error.border,
    borderWidth: 1,
    borderRadius: aesRadii.card,
    padding: aesSpacing.md,
    marginBottom: aesSpacing.md,
  },
  operationErrorText: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.banners.error.text,
  },
});

export default DeclarationFormScreen;
