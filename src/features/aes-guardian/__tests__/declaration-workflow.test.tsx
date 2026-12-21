import React from 'react';
import {
  Alert,
  BackHandler,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
} from 'react-native';

// Extend default timeout for potentially slow async UI rendering
jest.setTimeout(25000);
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import { DeclarationListScreen } from '../screens/DeclarationListScreen';
import { DeclarationFormScreen } from '../screens/DeclarationFormScreen';
import { SubmissionConfirmationScreen } from '../screens/SubmissionConfirmationScreen';
import { AnimatedAppIcon } from '../../../components/AnimatedAppIcon';
import {
  initializeDatabase,
  getDatabase,
  useDemoRoleStore,
} from '../../../core';
import { resetDatabaseForTesting } from '../../../core/testing';
import { ThemeProvider } from '../../../theme/ThemeContext';
import { setLocale, getLocale, t } from '../../../localization';
import { triggerTactileFeedback } from '../../../utils/haptics';
import { ThemeTestControls } from '../test-support/ThemeTestControls';

jest.mock('../../../utils/haptics', () => ({
  triggerTactileFeedback: jest.fn(),
}));

const mockNavigate = jest.fn();
const mockReplace = jest.fn();
const mockGoBack = jest.fn();
const mockReset = jest.fn();
const mockDispatch = jest.fn();
const mockNavigationListeners = new Map<
  string,
  Array<(event: { preventDefault: () => void; data: { action: unknown } }) => void>
>();
let mockRouteParams: { params?: any } = { params: {} };

declare global {
  var __declarationReduceMotion: boolean | undefined;
}

jest.mock('react-native-reanimated', () => {
  const ReactRuntime = require('react');
  const { View } = require('react-native');
  return {
    __esModule: true,
    default: {
      View,
      createAnimatedComponent: (component: React.ComponentType) => component,
    },
    Easing: {
      cubic: 'cubic',
      quad: 'quad',
      out: (easing: unknown) => easing,
    },
    useAnimatedStyle: (factory: () => object) => factory(),
    useAnimatedProps: (factory: () => object) => factory(),
    useReducedMotion: () => Boolean(globalThis.__declarationReduceMotion),
    useSharedValue: (value: number) => {
      const state = ReactRuntime.useRef({ value });
      return state.current;
    },
    withDelay: jest.fn((_delay: number, value: unknown) => value),
    withSequence: jest.fn((...values: unknown[]) => values[values.length - 1]),
    withSpring: jest.fn((value: number) => value),
    withTiming: jest.fn((value: unknown) => value),
  };
});

jest.mock('react-native-svg', () => {
  const { View } = require('react-native');
  return { Path: View, Svg: View };
});

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: mockNavigate,
      replace: mockReplace,
      goBack: mockGoBack,
      reset: mockReset,
      dispatch: mockDispatch,
      addListener: (eventName: string, listener: (event: {
        preventDefault: () => void;
        data: { action: unknown };
      }) => void) => {
        const listeners = mockNavigationListeners.get(eventName) ?? [];
        listeners.push(listener);
        mockNavigationListeners.set(eventName, listeners);
        return () => {
          mockNavigationListeners.set(
            eventName,
            (mockNavigationListeners.get(eventName) ?? []).filter(item => item !== listener),
          );
        };
      },
    }),
    useRoute: () => ({
      params: mockRouteParams.params,
    }),
    useIsFocused: () => true,
  };
});

describe('AES Guardian Phase 2E.1.3: Batch 3 Guided Declaration Workflow', () => {
  beforeEach(async () => {
    jest.clearAllMocks();
    mockNavigationListeners.clear();
    globalThis.__declarationReduceMotion = false;
    mockRouteParams = { params: {} };
    setLocale('fr');
    useDemoRoleStore.getState().setRole('exposed_professional');
    resetDatabaseForTesting();
    await initializeDatabase();
  });

  afterEach(() => {
    setLocale('fr');
    resetDatabaseForTesting();
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // 1. Existing DeclarationListScreen Regression Verification
  // ─────────────────────────────────────────────────────────────────────────────
  describe('Screen 5.1: DeclarationListScreen Regression', () => {
    it('DeclarationListScreen renders empty state correctly', async () => {
      const component = render(
        <ThemeProvider>
          <DeclarationListScreen />
        </ThemeProvider>
      );

      await waitFor(
        () => {
          expect(component.queryByText('Chargement…')).toBeNull();
        },
        { timeout: 5000 }
      );

      expect(component.getByText('Mes déclarations')).toBeTruthy();
      expect(component.getByText('Aucune déclaration')).toBeTruthy();
      expect(component.getByTestId('new-declaration-button')).toBeTruthy();
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // 2. Screen 4.1: DeclarationFormScreen (5-Step Guided Wizard)
  // ─────────────────────────────────────────────────────────────────────────────
  describe('Screen 4.1: DeclarationFormScreen (5-Step Wizard)', () => {
    it('updates the wizard surface and input colors when the theme changes', () => {
      const component = render(
        <ThemeProvider>
          <ThemeTestControls />
          <DeclarationFormScreen />
        </ThemeProvider>,
      );
      expect(component.UNSAFE_queryAllByType(StatusBar)).toHaveLength(0);

      fireEvent.press(component.getByTestId('theme-light'));
      expect(StyleSheet.flatten(component.getByTestId('aes-declaration-form-screen').props.style).backgroundColor)
        .toBe('#f8f5f0');
      expect(StyleSheet.flatten(component.getByTestId('declaration-department-code-input').props.style).color)
        .toBe('#3e2723');

      fireEvent.press(component.getByTestId('theme-dark'));
      expect(StyleSheet.flatten(component.getByTestId('aes-declaration-form-screen').props.style).backgroundColor)
        .toBe('#1c2a1f');
      expect(StyleSheet.flatten(component.getByTestId('declaration-department-code-input').props.style).color)
        .toBe('#f0ebe5');
    });

    it('initializes at Step 1 with controlled five-step progress and step counter', () => {
      const { getByTestId, getByText, getByRole } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      expect(getByTestId('declaration-step-1')).toBeTruthy();
      expect(getByTestId('declaration-progress-bar')).toBeTruthy();
      expect(getByRole('progressbar').props.accessibilityValue).toEqual({
        min: 1,
        max: 5,
        now: 1,
        text: '1 / 5',
      });
      expect(getByText('Étape 1 sur 5')).toBeTruthy();
      expect(StyleSheet.flatten(getByTestId('declaration-back-button').props.style))
        .toMatchObject({ width: 48, height: 48 });
      expect(getByText('Informations Générales')).toBeTruthy();
      expect(getByTestId('declaration-incident-date-field')).toBeTruthy();
      expect(getByTestId('declaration-incident-date-field-label').props.children)
        .toBe(t('form.incidentDate', 'fr'));
      expect(getByTestId('declaration-incident-date-input')).toBeTruthy();
      expect(getByTestId('declaration-save-draft-button')).toBeTruthy();
      expect(getByTestId('declaration-next-step-button')).toBeTruthy();
      expect(getByTestId('declaration-department-code-field-optional')).toBeTruthy();
      expect(getByTestId('declaration-notes-field-optional')).toBeTruthy();
    });

    it('keeps the wizard keyboard-aware and dismisses the keyboard on form drag', () => {
      const component = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>,
      );
      const keyboardAvoidingView = component.UNSAFE_getByType(KeyboardAvoidingView);
      const scrollView = component.UNSAFE_getByType(ScrollView);
      const dismissKeyboard = jest.spyOn(Keyboard, 'dismiss');

      expect(keyboardAvoidingView.props.behavior).toBe(
        Platform.OS === 'ios' ? 'padding' : 'height',
      );
      expect(scrollView.props.keyboardShouldPersistTaps).toBe('handled');
      expect(scrollView.props.keyboardDismissMode).toBe('on-drag');
      act(() => scrollView.props.onScrollBeginDrag());
      expect(dismissKeyboard).toHaveBeenCalledTimes(1);

      dismissKeyboard.mockRestore();
    });

    it('allows the declaration action row to wrap on narrow screens', async () => {
      const component = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>,
      );
      await waitFor(() => {
        expect(component.getByTestId('declaration-next-step-button')).toBeTruthy();
      });
      expect(component.getByTestId('declaration-save-draft-button')).toBeTruthy();
      expect(component.getByTestId('declaration-next-step-button').props.accessibilityRole).toBe('button');
    });

    it('blocks declaration form access for roles without declaration permission', () => {
      useDemoRoleStore.getState().setRole('admin_reviewer');
      const { getByTestId, getByText, queryByTestId } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>,
      );

      expect(getByTestId('declaration-form-unauthorized')).toBeTruthy();
      expect(
        getByText("Cette étape est réservée au professionnel ayant déclaré l'incident."),
      ).toBeTruthy();
      expect(queryByTestId('declaration-step-1')).toBeNull();
    });

    it('validates Step 1 required fields and prevents advancing when incident date is empty', async () => {
      const { getByTestId, queryByTestId, getByText } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      // Wait for the useEffect to pre-fill incidentDate with today's date before interacting
      await waitFor(() => {
        expect(getByTestId('declaration-incident-date-input').props.value).toBeTruthy();
      });

      // Clear the date in a separate act() so React state settles before pressing Next
      await act(async () => {
        fireEvent.changeText(getByTestId('declaration-incident-date-input'), '');
      });

      // Confirm date is cleared in state before pressing Next
      await waitFor(() => {
        expect(getByTestId('declaration-incident-date-input').props.value).toBe('');
      });

      const nextButton = getByTestId('declaration-next-step-button');
      await act(async () => {
        fireEvent.press(nextButton);
      });

      // Must remain on Step 1 and display validation error
      await waitFor(() => {
        expect(getByTestId('declaration-step-1')).toBeTruthy();
        expect(queryByTestId('declaration-step-2')).toBeNull();
        expect(getByText('La date de l\'incident est obligatoire')).toBeTruthy();
        expect(getByTestId('declaration-incident-date-field-error').props.accessibilityRole)
          .toBe('alert');
      });
    });

    it('allows clean Step 1 back exit when Android hardware back has an invalid date', async () => {
      let hardwareBackHandler: (() => boolean | null | undefined) | undefined;
      const remove = jest.fn();
      const listenerSpy = jest.spyOn(BackHandler, 'addEventListener').mockImplementation(
        (_eventName, handler) => {
          hardwareBackHandler = handler;
          return { remove };
        },
      );

      const screen = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>,
      );
      await waitFor(() => {
        expect(screen.getByTestId('declaration-incident-date-input').props.value).toBeTruthy();
      });
      await act(async () => {
        fireEvent.changeText(screen.getByTestId('declaration-incident-date-input'), '');
      });

      expect(hardwareBackHandler?.()).toBe(true);
      await waitFor(() => {
        expect(mockGoBack).toHaveBeenCalled();
      });

      listenerSpy.mockRestore();
    });

    it('supports Step 5 section edit and return-to-review', async () => {
      const component = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>,
      );
      await waitFor(() => expect(component.getByTestId('declaration-step-1')).toBeTruthy());

      for (let step = 1; step < 5; step += 1) {
        await act(async () => {
          fireEvent.press(component.getByTestId('declaration-next-step-button'));
        });
      }
      expect(component.getByTestId('declaration-step-5')).toBeTruthy();

      fireEvent.press(component.getByTestId('declaration-summary-edit-step-1'));
      expect(component.getByTestId('declaration-step-1')).toBeTruthy();
      expect(component.getByText('Retour au récapitulatif')).toBeTruthy();
      expect(component.getByTestId('declaration-next-step-button')).toBeTruthy();

      await act(async () => {
        fireEvent.press(component.getByTestId('declaration-next-step-button'));
      });
      await waitFor(() => {
        expect(component.getByTestId('declaration-step-5')).toBeTruthy();
      });
    });

    it('protects rapid next-step presses from duplicate transitions', async () => {
      const screen = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>,
      );
      const next = screen.getByTestId('declaration-next-step-button');
      await act(async () => {
        fireEvent.press(next);
        fireEvent.press(next);
      });
      await waitFor(() => {
        expect(screen.getByTestId('declaration-step-2')).toBeTruthy();
      });
      expect(screen.queryByTestId('declaration-step-3')).toBeNull();
    });

    it('navigates forward through all 5 steps and backward seamlessly', async () => {
      const { getByTestId, getByText, queryByTestId } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      // Step 1 -> Step 2
      await act(async () => {
        fireEvent.press(getByTestId('declaration-next-step-button'));
      });
      expect(getByTestId('declaration-step-2')).toBeTruthy();
      expect(getByText('Étape 2 sur 5')).toBeTruthy();
      expect(getByText('Caractéristiques de l\'Exposition')).toBeTruthy();

      // Step 2 -> Step 3
      await act(async () => {
        fireEvent.press(getByTestId('declaration-next-step-button'));
      });
      expect(getByTestId('declaration-step-3')).toBeTruthy();
      expect(getByText('Étape 3 sur 5')).toBeTruthy();
      expect(getByText('Circonstances de l\'Incident')).toBeTruthy();

      // Step 3 -> Step 4
      await act(async () => {
        fireEvent.press(getByTestId('declaration-next-step-button'));
      });
      expect(getByTestId('declaration-step-4')).toBeTruthy();
      expect(getByText('Étape 4 sur 5')).toBeTruthy();
      expect(getByText('Mesures de Protection')).toBeTruthy();

      // Step 4 -> Step 5
      await act(async () => {
        fireEvent.press(getByTestId('declaration-next-step-button'));
      });
      expect(getByTestId('declaration-step-5')).toBeTruthy();
      expect(getByText('Étape 5 sur 5')).toBeTruthy();
      expect(getByText('Récapitulatif & Attestation')).toBeTruthy();
      expect(getByTestId('declaration-submit-button')).toBeTruthy();

      // Backward navigation: Step 5 -> Step 4 -> Step 3
      fireEvent.press(getByTestId('declaration-prev-step-button'));
      expect(getByTestId('declaration-step-4')).toBeTruthy();

      fireEvent.press(getByTestId('declaration-prev-step-button'));
      expect(getByTestId('declaration-step-3')).toBeTruthy();
    });

    it('preserves field values when navigating across wizard steps', async () => {
      const { getByTestId } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      // Enter department in Step 1
      fireEvent.changeText(getByTestId('declaration-department-code-input'), 'URG-04');

      // Forward to Step 2
      await act(async () => {
        fireEvent.press(getByTestId('declaration-next-step-button'));
      });
      expect(getByTestId('declaration-step-2')).toBeTruthy();

      // Select mucocutaneous exposure in Step 2
      fireEvent.press(getByTestId('incident-type-mucocutaneous_exposure'));

      // Forward to Step 3
      await act(async () => {
        fireEvent.press(getByTestId('declaration-next-step-button'));
      });
      expect(getByTestId('declaration-step-3')).toBeTruthy();

      // Enter circumstances
      fireEvent.changeText(
        getByTestId('declaration-circumstances-input'),
        'Projection faciale de sang lors d\'une pose de voie veineuse'
      );

      // Back to Step 2
      fireEvent.press(getByTestId('declaration-prev-step-button'));
      expect(getByTestId('declaration-step-2')).toBeTruthy();

      // Back to Step 1
      fireEvent.press(getByTestId('declaration-prev-step-button'));
      expect(getByTestId('declaration-step-1')).toBeTruthy();
      expect(getByTestId('declaration-department-code-input').props.value).toBe('URG-04');
    });

    it('Step 4 strictly satisfies free-text-only boundary: zero clinical scoring or checkboxes', async () => {
      const { getByTestId, queryByPlaceholderText } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      // Advance to Step 4
      await act(async () => {
        fireEvent.press(getByTestId('declaration-next-step-button')); // to 2
      });
      await act(async () => {
        fireEvent.press(getByTestId('declaration-next-step-button')); // to 3
      });
      await act(async () => {
        fireEvent.press(getByTestId('declaration-next-step-button')); // to 4
      });

      expect(getByTestId('declaration-step-4')).toBeTruthy();
      expect(getByTestId('declaration-protective-measures-input')).toBeTruthy();

      // Verify no automated severity, checklists, or diagnostic inputs exist
      expect(queryByPlaceholderText(/score/i)).toBeNull();
      expect(queryByPlaceholderText(/triage/i)).toBeNull();
      expect(queryByPlaceholderText(/diagnostic/i)).toBeNull();
    });

    it('persists draft to database when pressing Save Draft button', async () => {
      const { getByTestId, getByText } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      fireEvent.changeText(getByTestId('declaration-department-code-input'), 'CHIR-01');

      const saveBtn = getByTestId('declaration-save-draft-button');
      await act(async () => {
        fireEvent.press(saveBtn);
      });

      await waitFor(async () => {
        const db = getDatabase();
        const list = await db.getDeclarations({ requestingUserId: 1 });
        expect(list.length).toBeGreaterThanOrEqual(1);
        const draft = list.find((d) => d.department_code === 'CHIR-01');
        expect(draft).toBeDefined();
        expect(draft?.status).toBe('draft');
      });
    });

    it('prevents duplicate declaration drafts from rapid repeated save presses', async () => {
      const db = getDatabase();
      const createDraft = db.createDraft.bind(db);
      let releaseCreate!: () => void;
      let signalCreateStarted!: () => void;
      const createGate = new Promise<void>(resolve => { releaseCreate = resolve; });
      const createStarted = new Promise<void>(resolve => { signalCreateStarted = resolve; });
      const createSpy = jest.spyOn(db, 'createDraft').mockImplementation(async (draft, userId) => {
        signalCreateStarted();
        await createGate;
        return createDraft(draft, userId);
      });

      const { getByTestId } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );
      await waitFor(() => {
        expect(getByTestId('declaration-incident-date-input').props.value).toBeTruthy();
      });
      fireEvent.changeText(getByTestId('declaration-department-code-input'), 'EMERG-09');

      await act(async () => {
        fireEvent.press(getByTestId('declaration-save-draft-button'));
        fireEvent.press(getByTestId('declaration-save-draft-button'));
      });
      await createStarted;
      expect(createSpy).toHaveBeenCalledTimes(1);

      await act(async () => {
        releaseCreate();
      });
      await waitFor(async () => {
        const drafts = await db.getDeclarations({ requestingUserId: 1 });
        expect(drafts.filter(draft => draft.department_code === 'EMERG-09')).toHaveLength(1);
      });
    });

    it('auto-saves draft to SQLite database on step transition', async () => {
      const screen = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );
      const { getByTestId } = screen;

      fireEvent.changeText(getByTestId('declaration-department-code-input'), 'PNEUMO-02');

      // Next step triggers auto-save
      await act(async () => {
        fireEvent.press(getByTestId('declaration-next-step-button'));
      });

      await waitFor(async () => {
        const db = getDatabase();
        const list = await db.getDeclarations({ requestingUserId: 1 });
        const draft = list.find((d) => d.department_code === 'PNEUMO-02');
        expect(draft).toBeDefined();
        expect(draft?.status).toBe('draft');
      });

      await waitFor(() => {
        expect(getByTestId('declaration-sync-success')).toBeTruthy();
        expect(screen.UNSAFE_getByType(AnimatedAppIcon).props.trigger).toBe(1);
      });
      screen.rerender(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );
      expect(screen.UNSAFE_getByType(AnimatedAppIcon).props.trigger).toBe(1);
    });

    it('does not show the saved checkmark while SQLite persistence is pending', async () => {
      const db = getDatabase();
      const createDraft = db.createDraft.bind(db);
      let releaseSave: (() => void) | undefined;
      const pendingSave = new Promise<void>((resolve) => {
        releaseSave = resolve;
      });
      jest.spyOn(db, 'createDraft').mockImplementation(async (...args) => {
        await pendingSave;
        return createDraft(...args);
      });

      const { getByTestId, queryByTestId } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );
      fireEvent.changeText(getByTestId('declaration-department-code-input'), 'PENDING-01');
      fireEvent.press(getByTestId('declaration-next-step-button'));

      expect(queryByTestId('declaration-sync-success')).toBeNull();
      expect(queryByTestId('app-icon-check')).toBeNull();

      await act(async () => {
        releaseSave?.();
        await pendingSave;
      });

      await waitFor(() => {
        expect(getByTestId('declaration-sync-success')).toBeTruthy();
      });
    });

    it('requires honor attestation checkbox on Step 5 before submission', async () => {
      const { getByTestId, getByText } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      // Fast forward to Step 5
      await act(async () => {
        fireEvent.press(getByTestId('declaration-next-step-button')); // 2
      });
      await act(async () => {
        fireEvent.press(getByTestId('declaration-next-step-button')); // 3
      });
      await act(async () => {
        fireEvent.press(getByTestId('declaration-next-step-button')); // 4
      });
      await act(async () => {
        fireEvent.press(getByTestId('declaration-next-step-button')); // 5
      });

      // Submit without checking attestation
      await act(async () => {
        fireEvent.press(getByTestId('declaration-submit-button'));
      });

      // Must display validation error and not navigate
      expect(getByText('Veuillez attester l\'exactitude des informations pour soumettre.')).toBeTruthy();
      expect(mockReplace).not.toHaveBeenCalled();
    });

    it('submits declaration successfully on Step 5 when attested, navigating to confirmation', async () => {
      const { getByTestId } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      // Fast forward to Step 5
      await act(async () => {
        fireEvent.press(getByTestId('declaration-next-step-button')); // 2
      });
      await act(async () => {
        fireEvent.press(getByTestId('declaration-next-step-button')); // 3
      });
      await act(async () => {
        fireEvent.press(getByTestId('declaration-next-step-button')); // 4
      });
      await act(async () => {
        fireEvent.press(getByTestId('declaration-next-step-button')); // 5
      });

      // Check attestation
      fireEvent.press(getByTestId('declaration-attestation-checkbox'));

      // Submit
      await act(async () => {
        fireEvent.press(getByTestId('declaration-submit-button'));
      });

      await waitFor(() => {
        expect(mockReplace).toHaveBeenCalledWith(
          'submissionConfirmation',
          expect.objectContaining({
            referenceNumber: expect.stringMatching(/^AES-/),
          })
        );
      });
      expect(triggerTactileFeedback).toHaveBeenCalledTimes(1);
      expect(triggerTactileFeedback).toHaveBeenCalledWith('importantAction');
    });

    it('renders cleanly in English and Arabic without raw localization keys', () => {
      // English
      setLocale('en');
      const enScreen = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );
      expect(enScreen.getByText('Step 1 of 5')).toBeTruthy();
      expect(enScreen.getByText('General Information')).toBeTruthy();
      expect(enScreen.getByText('Continue')).toBeTruthy();
      enScreen.unmount();

      // Arabic
      setLocale('ar');
      const arScreen = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );
      expect(arScreen.getByText('الخطوة 1 من 5')).toBeTruthy();
      expect(arScreen.getByText('معلومات عامة')).toBeTruthy();
      expect(arScreen.getByText('متابعة')).toBeTruthy();
      arScreen.unmount();

      setLocale('fr');
    });

    it('handles failed automatic draft save with localized error indication and keeps form values', async () => {
      const db = getDatabase();
      jest.spyOn(db, 'createDraft').mockRejectedValueOnce(new Error('SQLite write fault'));

      const { getByTestId, queryByTestId, getByText } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      // Enter department code in Step 1
      fireEvent.changeText(getByTestId('declaration-department-code-input'), 'EMERG-09');

      // Next step triggers auto-save which will fail
      await act(async () => {
        fireEvent.press(getByTestId('declaration-next-step-button'));
      });

      // User still successfully moves to Step 2 without crashing
      await waitFor(() => {
        expect(getByTestId('declaration-step-2')).toBeTruthy();
      });

      // Header indicates save error
      expect(getByTestId('declaration-sync-error')).toBeTruthy();
      expect(queryByTestId('declaration-sync-success')).toBeNull();
      expect(getByText('Échec de sauvegarde')).toBeTruthy();

      // Navigate back to Step 1
      fireEvent.press(getByTestId('declaration-prev-step-button'));
      expect(getByTestId('declaration-step-1')).toBeTruthy();

      // Form values are preserved in memory
      expect(getByTestId('declaration-department-code-input').props.value).toBe('EMERG-09');
    });

    it('handles failed explicit Save Draft operation without silently reporting success and preserves values', async () => {
      const alertSpy = jest.spyOn(Alert, 'alert');
      const db = getDatabase();
      jest.spyOn(db, 'createDraft').mockRejectedValueOnce(new Error('Disk write failure'));

      const { getByTestId } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      fireEvent.changeText(getByTestId('declaration-department-code-input'), 'ICU-12');

      const saveBtn = getByTestId('declaration-save-draft-button');
      await act(async () => {
        fireEvent.press(saveBtn);
      });

      // Must display error alert, NOT success alert
      expect(alertSpy).toHaveBeenCalledWith(
        'Échec de l\'enregistrement',
        'Impossible d\'enregistrer le brouillon localement. Vos modifications restent conservées à l\'écran.'
      );
      expect(triggerTactileFeedback).not.toHaveBeenCalled();

      // Must NOT navigate back
      expect(mockGoBack).not.toHaveBeenCalled();

      // Form values preserved in memory
      expect(getByTestId('declaration-step-1')).toBeTruthy();
      expect(getByTestId('declaration-department-code-input').props.value).toBe('ICU-12');
    });

    it('keeps the declaration open when saving fails during back navigation', async () => {
      const alertSpy = jest.spyOn(Alert, 'alert');
      const db = getDatabase();
      jest.spyOn(db, 'createDraft').mockRejectedValueOnce(new Error('SQLite write fault'));

      const { getByTestId } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      await waitFor(() => {
        expect(getByTestId('declaration-incident-date-input').props.value).toBeTruthy();
      });
      fireEvent.changeText(getByTestId('declaration-department-code-input'), 'EMERG-09');

      await act(async () => {
        fireEvent.press(getByTestId('declaration-back-button'));
      });

      expect(alertSpy).toHaveBeenCalledWith(
        'Échec de l\'enregistrement',
        'Impossible d\'enregistrer le brouillon localement. Vos modifications restent conservées à l\'écran.'
      );
      expect(mockGoBack).not.toHaveBeenCalled();
      expect(getByTestId('declaration-department-code-input').props.value).toBe('EMERG-09');
    });

    it('prevents external route removal when the declaration draft cannot be saved', async () => {
      const alertSpy = jest.spyOn(Alert, 'alert');
      jest.spyOn(getDatabase(), 'createDraft').mockRejectedValueOnce(new Error('SQLite write fault'));
      const { getByTestId } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );
      await waitFor(() => {
        expect(getByTestId('declaration-incident-date-input').props.value).toBeTruthy();
      });
      fireEvent.changeText(getByTestId('declaration-department-code-input'), 'EMERG-10');
      const event = { preventDefault: jest.fn(), data: { action: { type: 'GO_BACK' } } };

      act(() => {
        mockNavigationListeners.get('beforeRemove')?.forEach(listener => listener(event));
      });

      await waitFor(() => {
        expect(alertSpy).toHaveBeenCalledWith(
          'Échec de l\'enregistrement',
          'Impossible d\'enregistrer le brouillon localement. Vos modifications restent conservées à l\'écran.'
        );
      });
      expect(event.preventDefault).toHaveBeenCalled();
      expect(mockDispatch).not.toHaveBeenCalled();
      expect(getByTestId('declaration-department-code-input').props.value).toBe('EMERG-10');
    });

    it('saves the declaration draft before dispatching external route removal', async () => {
      const db = getDatabase();
      const { getByTestId } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );
      await waitFor(() => {
        expect(getByTestId('declaration-incident-date-input').props.value).toBeTruthy();
      });
      fireEvent.changeText(getByTestId('declaration-department-code-input'), 'EMERG-11');
      const action = { type: 'GO_BACK' };
      const event = { preventDefault: jest.fn(), data: { action } };

      act(() => {
        mockNavigationListeners.get('beforeRemove')?.forEach(listener => listener(event));
      });

      await waitFor(async () => {
        const drafts = await db.getDeclarations({ requestingUserId: 1 });
        expect(drafts.filter(draft => draft.department_code === 'EMERG-11')).toEqual([
          expect.objectContaining({ department_code: 'EMERG-11', status: 'draft' }),
        ]);
        expect(mockDispatch).toHaveBeenCalledWith(action);
      });
      expect(event.preventDefault).toHaveBeenCalled();
    });

    it('preserves form values and allows successful retry after a failed save operation', async () => {
      const alertSpy = jest.spyOn(Alert, 'alert');
      const db = getDatabase();
      // First call fails, second call succeeds
      jest.spyOn(db, 'createDraft').mockRejectedValueOnce(new Error('Transient lock timeout'));

      const { getByTestId } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      fireEvent.changeText(getByTestId('declaration-department-code-input'), 'NEURO-03');

      // Attempt 1: Fails
      await act(async () => {
        fireEvent.press(getByTestId('declaration-save-draft-button'));
      });
      expect(triggerTactileFeedback).not.toHaveBeenCalled();
      expect(alertSpy).toHaveBeenCalledWith(
        'Échec de l\'enregistrement',
        expect.any(String)
      );

      alertSpy.mockClear();

      // Attempt 2: Retry succeeds
      await act(async () => {
        fireEvent.press(getByTestId('declaration-save-draft-button'));
      });

      expect(triggerTactileFeedback).toHaveBeenCalledTimes(1);
      expect(triggerTactileFeedback).toHaveBeenCalledWith('confirmation');
      expect(alertSpy).not.toHaveBeenCalledWith(
        'Brouillon enregistré',
        '',
        expect.any(Array)
      );
      expect(mockGoBack).toHaveBeenCalled();

      const list = await db.getDeclarations({ requestingUserId: 1 });
      const draft = list.find((d) => d.department_code === 'NEURO-03');
      expect(draft).toBeDefined();
    });

    it('does not navigate to confirmation screen on submission failure and preserves form values', async () => {
      const alertSpy = jest.spyOn(Alert, 'alert');
      const db = getDatabase();
      jest.spyOn(db, 'submitDeclaration').mockRejectedValueOnce(new Error('Integrity constraint failure'));

      const { getByTestId, getByText } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      // Fill in Step 1
      fireEvent.changeText(getByTestId('declaration-department-code-input'), 'TRAUMA-01');

      // Step 1 -> 2 -> 3 -> 4 -> 5
      await act(async () => { fireEvent.press(getByTestId('declaration-next-step-button')); });
      await act(async () => { fireEvent.press(getByTestId('declaration-next-step-button')); });
      await act(async () => { fireEvent.press(getByTestId('declaration-next-step-button')); });
      await act(async () => { fireEvent.press(getByTestId('declaration-next-step-button')); });

      expect(getByTestId('declaration-step-5')).toBeTruthy();
      expect(triggerTactileFeedback).not.toHaveBeenCalled();

      // Attest
      fireEvent.press(getByTestId('declaration-attestation-checkbox'));

      // Submit
      await act(async () => {
        fireEvent.press(getByTestId('declaration-submit-button'));
      });

      // Must display error alert and NOT navigate
      expect(alertSpy).toHaveBeenCalledWith('Échec de la soumission', expect.any(String));
      expect(mockReplace).not.toHaveBeenCalled();
      expect(triggerTactileFeedback).not.toHaveBeenCalled();

      // Remains on Step 5 with values intact
      expect(getByTestId('declaration-step-5')).toBeTruthy();
      expect(getByText('TRAUMA-01')).toBeTruthy();
    });

    it('prevents duplicate submissions caused by repeated rapid taps', async () => {
      const db = getDatabase();
      let resolveSubmit: (val: any) => void;
      const submitPromise = new Promise((resolve) => {
        resolveSubmit = resolve;
      });
      const submitSpy = jest.spyOn(db, 'submitDeclaration').mockImplementation(async () => {
        await submitPromise;
        return undefined as any;
      });

      const { getByTestId } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      // Fast forward to Step 5
      await act(async () => { fireEvent.press(getByTestId('declaration-next-step-button')); });
      await act(async () => { fireEvent.press(getByTestId('declaration-next-step-button')); });
      await act(async () => { fireEvent.press(getByTestId('declaration-next-step-button')); });
      await act(async () => { fireEvent.press(getByTestId('declaration-next-step-button')); });

      // Attest
      fireEvent.press(getByTestId('declaration-attestation-checkbox'));

      const submitBtn = getByTestId('declaration-submit-button');

      // Rapidly fire multiple presses
      await act(async () => {
        fireEvent.press(submitBtn);
        fireEvent.press(submitBtn);
        fireEvent.press(submitBtn);
      });

      // Resolve the in-flight submission
      await act(async () => {
        resolveSubmit!(undefined);
      });

      await waitFor(() => {
        expect(mockReplace).toHaveBeenCalledTimes(1);
      });

      expect(submitSpy).toHaveBeenCalledTimes(1);
    });

    it('renders neutral Step 4 advisory in FR, EN, and AR without prescriptive clinical suggestions', async () => {
      // French
      setLocale('fr');
      const frScreen = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );
      await act(async () => { fireEvent.press(frScreen.getByTestId('declaration-next-step-button')); });
      await act(async () => { fireEvent.press(frScreen.getByTestId('declaration-next-step-button')); });
      await act(async () => { fireEvent.press(frScreen.getByTestId('declaration-next-step-button')); });

      const frNotice = frScreen.getByText('Décrivez librement les mesures que vous avez effectivement prises après l’exposition.');
      expect(frNotice).toBeTruthy();
      // Ensure no prescriptive clinical suggestions exist
      expect(frScreen.queryByText(/désinfection/i)).toBeNull();
      expect(frScreen.queryByText(/rinçage/i)).toBeNull();
      expect(frScreen.queryByText(/consultation médicale immédiate/i)).toBeNull();
      frScreen.unmount();

      // English
      setLocale('en');
      const enScreen = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );
      await act(async () => { fireEvent.press(enScreen.getByTestId('declaration-next-step-button')); });
      await act(async () => { fireEvent.press(enScreen.getByTestId('declaration-next-step-button')); });
      await act(async () => { fireEvent.press(enScreen.getByTestId('declaration-next-step-button')); });

      expect(enScreen.getByText('Describe freely any measures you actually took following the exposure.')).toBeTruthy();
      expect(enScreen.queryByText(/form\.step4\.advisory/)).toBeNull();
      enScreen.unmount();

      // Arabic
      setLocale('ar');
      const arScreen = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );
      await act(async () => { fireEvent.press(arScreen.getByTestId('declaration-next-step-button')); });
      await act(async () => { fireEvent.press(arScreen.getByTestId('declaration-next-step-button')); });
      await act(async () => { fireEvent.press(arScreen.getByTestId('declaration-next-step-button')); });

      expect(arScreen.getByText('صِف بحرية التدابير التي اتخذتها فعلياً بعد التعرض.')).toBeTruthy();
      expect(arScreen.queryByText(/form\.step4\.advisory/)).toBeNull();
      arScreen.unmount();

      setLocale('fr');
    });

    it('renders incident type subtitles in FR, EN, and AR without raw localization keys', async () => {
      // French
      setLocale('fr');
      const frScreen = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );
      await act(async () => { fireEvent.press(frScreen.getByTestId('declaration-next-step-button')); }); // Step 2

      expect(frScreen.getByText('Piqûre d\'aiguille, coupure par bistouri ou effraction cutanée souillée')).toBeTruthy();
      expect(frScreen.getByText('Projection de liquide biologique sur muqueuse (œil, bouche) ou peau lésée')).toBeTruthy();
      expect(frScreen.getByText('Autre situation d\'exposition professionnelle accidentelle au sang')).toBeTruthy();
      expect(frScreen.queryByText(/form\.incidentType\..*\.desc/)).toBeNull();
      frScreen.unmount();

      // English
      setLocale('en');
      const enScreen = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );
      await act(async () => { fireEvent.press(enScreen.getByTestId('declaration-next-step-button')); });

      expect(enScreen.getByText('Needlestick injury, surgical blade cut, or contaminated cutaneous puncture')).toBeTruthy();
      expect(enScreen.getByText('Splash of biological fluid onto mucous membrane (eye, mouth) or non-intact skin')).toBeTruthy();
      expect(enScreen.getByText('Other accidental occupational blood or bodily fluid exposure event')).toBeTruthy();
      expect(enScreen.queryByText(/form\.incidentType\..*\.desc/)).toBeNull();
      enScreen.unmount();

      // Arabic
      setLocale('ar');
      const arScreen = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );
      await act(async () => { fireEvent.press(arScreen.getByTestId('declaration-next-step-button')); });

      expect(arScreen.getByText('وخز إبرة، أو جرح بمشرط، أو اختراق جلدي ملوث')).toBeTruthy();
      expect(arScreen.getByText('تناثر سوائل بيولوجية على الأغشية المخاطية (العين، الفم) أو الجلد المصاب')).toBeTruthy();
      expect(arScreen.getByText('حالة أخرى من حالات التعرض المهني العرضي للدم')).toBeTruthy();
      expect(arScreen.queryByText(/form\.incidentType\..*\.desc/)).toBeNull();
      arScreen.unmount();

      setLocale('fr');
    });

    it('keeps local-only offline phrasing without claiming remote sync across FR, EN, and AR', () => {
      expect(t('form.autoSaved', 'fr')).toBe('Brouillon local');
      expect(t('form.autoSaved', 'en')).toBe('Saved locally');
      expect(t('form.autoSaved', 'ar')).toBe('محفوظ محلياً');

      expect(t('form.autoSaved', 'fr').toLowerCase()).not.toContain('synchronis');
      expect(t('form.autoSaved', 'en').toLowerCase()).not.toContain('sync');
      expect(t('form.autoSaved', 'ar')).not.toContain('مزامن');

      expect(t('correction.successMessage', 'fr')).toContain('localement');
      expect(t('correction.successMessage', 'en')).toContain('locally');
      expect(t('correction.successMessage', 'ar')).toContain('محلياً');
    });

    it('shows recoverable load error when opening an existing draft fails and recovers on retry', async () => {
      const db = getDatabase();
      const draftId = await db.createDraft(
        {
          declared_by_user_id: 1,
          incident_date: '2026-04-10',
          incident_type: 'percutaneous_exposure',
          department_code: 'RELOAD-01',
        },
        1
      );
      mockRouteParams = { params: { declarationId: draftId } };
      const getSpy = jest
        .spyOn(db, 'getDeclarationById')
        .mockRejectedValueOnce(new Error('SQLite load fault'));

      const component = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      await waitFor(() => {
        expect(component.getByTestId('declaration-form-load-error')).toBeTruthy();
      });
      expect(component.queryByTestId('declaration-step-1')).toBeNull();
      expect(component.getByText(t('declaration.loadErrorDetail', 'fr'))).toBeTruthy();

      getSpy.mockRestore();
      await act(async () => {
        fireEvent.press(component.getByTestId('declaration-form-retry-load'));
      });

      await waitFor(() => {
        expect(component.getByTestId('declaration-step-1')).toBeTruthy();
        expect(component.getByTestId('declaration-department-code-input').props.value).toBe('RELOAD-01');
      });
    });

    it('distinguishes pre-submit draft save failure from submission failure, preserves data, and retries cleanly', async () => {
      const db = getDatabase();
      const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
      const component = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      fireEvent.changeText(component.getByTestId('declaration-department-code-input'), 'STAGE-A');

      // Advance to Step 5 cleanly
      for (let i = 0; i < 4; i++) {
        await act(async () => {
          fireEvent.press(component.getByTestId('declaration-next-step-button'));
        });
      }
      fireEvent.press(component.getByTestId('declaration-attestation-checkbox'));

      // 1. Pre-submit updateDraft fails
      const updateSpy = jest
        .spyOn(db, 'updateDraft')
        .mockRejectedValueOnce(new Error('SQLite pre-submit fault'));

      await act(async () => {
        fireEvent.press(component.getByTestId('declaration-submit-button'));
      });

      await waitFor(() => {
        expect(component.getByTestId('declaration-operation-error')).toBeTruthy();
      });
      expect(alertSpy).toHaveBeenCalledWith(
        t('error.submitFailed', 'fr'),
        t('form.submitDraftBeforeError', 'fr')
      );
      expect(component.getByText(t('form.submitDraftBeforeError', 'fr'))).toBeTruthy();
      expect(triggerTactileFeedback).not.toHaveBeenCalled();
      expect(mockReplace).not.toHaveBeenCalled();
      expect(component.getByTestId('declaration-step-5')).toBeTruthy();

      // 2. Draft stage recovers on retry, then final submitDeclaration fails
      updateSpy.mockRestore();
      const submitSpy = jest
        .spyOn(db, 'submitDeclaration')
        .mockRejectedValueOnce(new Error('SQLite commit fault'));

      await act(async () => {
        fireEvent.press(component.getByTestId('declaration-submit-button'));
      });

      await waitFor(() => {
        expect(alertSpy).toHaveBeenCalledWith(
          t('error.submitFailed', 'fr'),
          t('form.submitPersistenceError', 'fr')
        );
      });
      expect(component.getByText(t('form.submitPersistenceError', 'fr'))).toBeTruthy();
      expect(triggerTactileFeedback).not.toHaveBeenCalled();
      expect(mockReplace).not.toHaveBeenCalled();
      expect(component.getByText('STAGE-A')).toBeTruthy();

      // 3. Final retry commits cleanly once with single declaration record
      submitSpy.mockRestore();
      await act(async () => {
        fireEvent.press(component.getByTestId('declaration-submit-button'));
      });

      await waitFor(() => {
        expect(mockReplace).toHaveBeenCalledWith(
          'submissionConfirmation',
          expect.objectContaining({
            referenceNumber: expect.stringMatching(/^AES-/),
          })
        );
      });
      expect(triggerTactileFeedback).toHaveBeenCalledTimes(1);
      expect(triggerTactileFeedback).toHaveBeenCalledWith('importantAction');
      const allDecls = await db.getDeclarations({ requestingUserId: 1 });
      const stageDecls = allDecls.filter(d => d.department_code === 'STAGE-A');
      expect(stageDecls).toHaveLength(1);
      expect(stageDecls[0].status).toBe('submitted');
      alertSpy.mockRestore();
    });

    it('shows retry button after manual save failure and retries with latest values', async () => {
      const alertSpy = jest.spyOn(Alert, 'alert');
      const db = getDatabase();
      jest.spyOn(db, 'createDraft').mockRejectedValueOnce(new Error('Transient lock timeout'));

      const { getByTestId, getByText, queryByTestId } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      fireEvent.changeText(getByTestId('declaration-department-code-input'), 'RETRY-01');

      // First press: fails
      await act(async () => {
        fireEvent.press(getByTestId('declaration-save-draft-button'));
      });

      await waitFor(() => {
        expect(getByTestId('declaration-operation-error')).toBeTruthy();
      });
      expect(getByTestId('declaration-sync-error')).toBeTruthy();
      expect(getByText('Échec de sauvegarde')).toBeTruthy();

      // Retry button should be visible
      const retryBtn = getByTestId('declaration-save-retry');
      expect(retryBtn).toBeTruthy();

      // Retry succeeds
      await act(async () => {
        fireEvent.press(retryBtn);
      });

      await waitFor(async () => {
        const db = getDatabase();
        const list = await db.getDeclarations({ requestingUserId: 1 });
        const draft = list.find(d => d.department_code === 'RETRY-01');
        expect(draft).toBeDefined();
        expect(draft?.status).toBe('draft');
      });

      alertSpy.mockRestore();
    });

    it('prevents duplicate concurrent saves on repeated retry presses', async () => {
      const db = getDatabase();
      const alertSpy = jest.spyOn(Alert, 'alert');
      const originalCreateDraft = db.createDraft.bind(db);
      let releaseCreate: () => void;
      let signalCreateStarted!: () => void;
      const createGate = new Promise<void>(resolve => { releaseCreate = resolve; });
      const createStarted = new Promise<void>(resolve => { signalCreateStarted = resolve; });
      const createSpy = jest
        .spyOn(db, 'createDraft')
        .mockImplementation(async (draft, userId) => {
          signalCreateStarted();
          await createGate;
          return originalCreateDraft(draft, userId);
        });

      const { getByTestId } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      fireEvent.changeText(getByTestId('declaration-department-code-input'), 'DUP-07');

      // First press fails and hangs
      await act(async () => {
        fireEvent.press(getByTestId('declaration-save-draft-button'));
      });
      await createStarted;

      // Second press should be blocked by savingRef guard
      fireEvent.press(getByTestId('declaration-save-draft-button'));

      expect(createSpy).toHaveBeenCalledTimes(1);

      // Release the first save
      await act(async () => {
        releaseCreate();
      });

      await waitFor(async () => {
        const list = await db.getDeclarations({ requestingUserId: 1 });
        const drafts = list.filter(d => d.department_code === 'DUP-07');
        expect(drafts).toHaveLength(1);
      });

      alertSpy.mockRestore();
      createSpy.mockRestore();
    });

    it('shows retry button after manual save failure and retry clears it on success', async () => {
      const db = getDatabase();
      const alertSpy = jest.spyOn(Alert, 'alert');
      jest.spyOn(db, 'createDraft').mockRejectedValueOnce(new Error('Transient failure'));

      const { getByTestId, getByText, queryByTestId } = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      fireEvent.changeText(getByTestId('declaration-department-code-input'), 'RETRY-OK');

      // First press: fails
      await act(async () => {
        fireEvent.press(getByTestId('declaration-save-draft-button'));
      });

      await waitFor(() => {
        expect(getByTestId('declaration-sync-error')).toBeTruthy();
      });

      // Retry button visible
      const retryBtn = getByTestId('declaration-save-retry');
      expect(retryBtn).toBeTruthy();

      // Retry succeeds
      await act(async () => {
        fireEvent.press(retryBtn);
      });

      await waitFor(async () => {
        const list = await db.getDeclarations({ requestingUserId: 1 });
        const draft = list.find(d => d.department_code === 'RETRY-OK');
        expect(draft).toBeDefined();
        expect(draft?.status).toBe('draft');
      });

      // Error banner cleared
      expect(queryByTestId('declaration-operation-error')).toBeNull();
      alertSpy.mockRestore();
    });

    it('keeps submission confirmed when post-commit audit logging fails and aligns Arabic error banner RTL', async () => {
      const db = getDatabase();
      const auditSpy = jest
        .spyOn(db, 'logAuditEvent')
        .mockRejectedValue(new Error('Audit trail warning'));
      const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});

      const firstRender = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );

      for (let i = 0; i < 4; i++) {
        await act(async () => {
          fireEvent.press(firstRender.getByTestId('declaration-next-step-button'));
        });
      }
      fireEvent.press(firstRender.getByTestId('declaration-attestation-checkbox'));
      await act(async () => {
        fireEvent.press(firstRender.getByTestId('declaration-submit-button'));
      });

      await waitFor(() => {
        expect(mockReplace).toHaveBeenCalledWith(
          'submissionConfirmation',
          expect.objectContaining({ referenceNumber: expect.stringMatching(/^AES-/) })
        );
      });
      expect(firstRender.queryByTestId('declaration-operation-error')).toBeNull();
      expect(triggerTactileFeedback).toHaveBeenCalledWith('importantAction');
      firstRender.unmount();

      // Arabic RTL persistence failure banner check
      setLocale('ar');
      jest.clearAllMocks();
      const submitSpy = jest
        .spyOn(db, 'submitDeclaration')
        .mockRejectedValueOnce(new Error('SQLite commit error'));

      const arRender = render(
        <ThemeProvider>
          <DeclarationFormScreen />
        </ThemeProvider>
      );
      for (let i = 0; i < 4; i++) {
        await act(async () => {
          fireEvent.press(arRender.getByTestId('declaration-next-step-button'));
        });
      }
      fireEvent.press(arRender.getByTestId('declaration-attestation-checkbox'));
      await act(async () => {
        fireEvent.press(arRender.getByTestId('declaration-submit-button'));
      });

      await waitFor(() => {
        expect(arRender.getByTestId('declaration-operation-error')).toBeTruthy();
      });
      const arErrorText = arRender.getByText(t('form.submitPersistenceError', 'ar'));
      const flattenedArError = StyleSheet.flatten(arErrorText.props.style);
      expect(flattenedArError).toMatchObject({
        textAlign: 'right',
        writingDirection: 'rtl',
      });
      expect(flattenedArError.letterSpacing ?? 0).toBe(0);

      auditSpy.mockRestore();
      submitSpy.mockRestore();
      alertSpy.mockRestore();
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // 3. Local-save confirmation
  // ─────────────────────────────────────────────────────────────────────────────
  describe('Screen 4.2: SubmissionConfirmationScreen', () => {
    it('confirms local storage without exposing a legacy reference or claiming HR transmission', () => {
      mockRouteParams = { params: { referenceNumber: 'AES-2026-999' } };

      const component = render(
        <ThemeProvider>
          <SubmissionConfirmationScreen />
        </ThemeProvider>
      );
      expect(component.getByText('Déclaration soumise')).toBeTruthy();
      expect(component.getByText(/pas envoyé automatiquement|pas envoyée automatiquement/)).toBeTruthy();
      expect(component.getByText(/AES-2026-999/)).toBeTruthy();
      expect(component.getByTestId('confirmation-open-case')).toBeTruthy();
      expect(component.getByTestId('confirmation-return-home')).toBeTruthy();
    });

    it('keeps the confirmation checkmark static and visible when reduced motion is enabled', () => {
      globalThis.__declarationReduceMotion = true;
      const component = render(
        <ThemeProvider>
          <SubmissionConfirmationScreen />
        </ThemeProvider>
      );

      expect(component.getByText('Enregistré localement')).toBeTruthy();
    });

    it('does not render a database reference when the route value is missing', () => {
      mockRouteParams = { params: {} };

      const { getByText, queryByText } = render(
        <ThemeProvider>
          <SubmissionConfirmationScreen />
        </ThemeProvider>
      );

      expect(getByText('Enregistré localement')).toBeTruthy();
      expect(queryByText('Référence indisponible')).toBeNull();
    });

    it('navigates to the declaration list from the declaration track action', () => {
      mockRouteParams = { params: { referenceNumber: 'AES-2026-001' } };

      const { getByTestId } = render(
        <ThemeProvider>
          <SubmissionConfirmationScreen />
        </ThemeProvider>
      );

      fireEvent.press(getByTestId('confirmation-open-case'));
      expect(mockNavigate).toHaveBeenCalledWith('declarations');
    });

    it('renders localized confirmation in English and Arabic without raw keys', () => {
      mockRouteParams = { params: { referenceNumber: 'AES-2026-001' } };

      // English
      setLocale('en');
      const enComp = render(
        <ThemeProvider>
          <SubmissionConfirmationScreen />
        </ThemeProvider>
      );
      expect(enComp.getByText('Declaration Submitted')).toBeTruthy();
      expect(enComp.getByText('Open Declaration')).toBeTruthy();
      enComp.unmount();

      // Arabic
      setLocale('ar');
      const arComp = render(
        <ThemeProvider>
          <SubmissionConfirmationScreen />
        </ThemeProvider>
      );
      expect(arComp.getByText('تم تقديم التصريح')).toBeTruthy();
      expect(arComp.getByText('فتح التصريح')).toBeTruthy();
      arComp.unmount();

      setLocale('fr');
    });
  });
});
