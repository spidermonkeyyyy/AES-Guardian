import React from 'react';
import { ConstructedRecallActivityRenderer } from '../ConstructedRecallActivityRenderer';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { AppState, Keyboard, Text, TouchableOpacity, type AppStateStatus } from 'react-native';
import { ThemeProvider } from '../../../../theme/ThemeContext';
import { setLocale } from '../../../../localization';
import type { AcademyActivity } from '../../activities';
import { AcademyActivityRenderer } from '../AcademyActivityRenderer';

const Stack = createNativeStackNavigator();
const modelAnswer = 'Hide the source, recall, then check and correct.';
const appStateListeners: Array<(state: AppStateStatus) => void> = [];

const activity: AcademyActivity = {
  id: 'constructed-recall-test',
  type: 'constructed_recall',
  prompt: {
    fr: 'Décrivez la séquence.',
    en: 'Describe the sequence.',
    ar: 'صِف التسلسل.',
  },
  instructions: {
    fr: 'Écrivez puis comparez.',
    en: 'Write, then compare.',
    ar: 'اكتب ثم قارن.',
  },
  feedback: {
    fr: 'Votre réponse reste privée.',
    en: 'Your response remains private.',
    ar: 'تبقى إجابتك خاصة.',
  },
  modelAnswer: {
    fr: modelAnswer,
    en: modelAnswer,
    ar: 'أخفِ المصدر، وتذكّر، ثم تحقّق وصحّح.',
  },
  comparisonGuidance: {
    fr: 'La formulation peut varier.',
    en: 'Wording may vary.',
    ar: 'يمكن أن تختلف الصياغة.',
  },
  reflectionPrompt: {
    fr: 'Réfléchissez en silence.',
    en: 'Reflect privately.',
    ar: 'تأمل لنفسك.',
  },
  status: 'published',
};

function NavigationAwayButton() {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      accessibilityRole="button"
      onPress={() => navigation.navigate('Other' as never)}
      testID="navigate-away"
    >
      <Text>Leave activity</Text>
    </TouchableOpacity>
  );
}

function OtherScreen() {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      accessibilityRole="button"
      onPress={() => navigation.goBack()}
      testID="return-to-activity"
    >
      <Text>Return</Text>
    </TouchableOpacity>
  );
}

function renderActivity() {
  const onSubmitted = jest.fn();
  const onAttempt = jest.fn();
  const onCompleted = jest.fn();
  const result = render(
    <ThemeProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Activity">
          <Stack.Screen name="Activity">
            {() => (
              <>
                <AcademyActivityRenderer
                  activity={activity}
                  onSubmitted={onSubmitted}
                  onAttempt={onAttempt}
                  onCompleted={onCompleted}
                />
                <NavigationAwayButton />
              </>
            )}
          </Stack.Screen>
          <Stack.Screen name="Other" component={OtherScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </ThemeProvider>,
  );
  return { ...result, onSubmitted, onAttempt, onCompleted };
}

describe('constructed recall activity', () => {
  beforeEach(() => {
    setLocale('en');
    appStateListeners.length = 0;
    jest.spyOn(AppState, 'addEventListener').mockImplementation((event, listener) => {
      if (event === 'change') appStateListeners.push(listener);
      return { remove: jest.fn() };
    });
  });

  afterEach(() => jest.restoreAllMocks());

  it('keeps the model answer hidden until reveal and does not grade or report progress', () => {
    const { onSubmitted, onAttempt, onCompleted } = renderActivity();
    const input = screen.getByTestId('academy-constructed-recall-input-constructed-recall-test');

    expect(screen.queryByText(modelAnswer)).toBeNull();
    expect(onAttempt).not.toHaveBeenCalled();
    fireEvent.changeText(input, 'Hide the note and remember it first.');
    expect(onAttempt).toHaveBeenCalledTimes(1);
    expect(screen.queryByText(modelAnswer)).toBeNull();
    fireEvent.press(screen.getByTestId('academy-constructed-recall-reveal-constructed-recall-test'));

    expect(screen.getByText(modelAnswer)).toBeTruthy();
    expect(screen.getByText('Wording may vary.')).toBeTruthy();
    expect(screen.getByText('Reflect privately.')).toBeTruthy();
    expect(onSubmitted).not.toHaveBeenCalled();
    expect(onAttempt).toHaveBeenCalledTimes(2);
    expect(onCompleted).toHaveBeenCalledTimes(1);
  });

  it('allows reveal without an answer and clears the response when reset', () => {
    const { onSubmitted, onAttempt, onCompleted } = renderActivity();
    const input = screen.getByTestId('academy-constructed-recall-input-constructed-recall-test');
    fireEvent.press(screen.getByTestId('academy-constructed-recall-reveal-constructed-recall-test'));
    expect(screen.getByText(modelAnswer)).toBeTruthy();
    expect(input.props.value).toBe('');
    expect(onAttempt).toHaveBeenCalledTimes(1);
    expect(onCompleted).toHaveBeenCalledTimes(1);
    expect(onSubmitted).not.toHaveBeenCalled();

    fireEvent.press(screen.getByTestId('academy-constructed-recall-reset-constructed-recall-test'));
    expect(screen.queryByText(modelAnswer)).toBeNull();
    expect(input.props.value).toBe('');
    expect(onCompleted).toHaveBeenCalledTimes(1);
  });

  it('dismisses the keyboard on submit and leaves input scrolling to the lesson reader', () => {
    renderActivity();
    const input = screen.getByTestId('academy-constructed-recall-input-constructed-recall-test');
    const dismiss = jest.spyOn(Keyboard, 'dismiss').mockImplementation(() => {});
    expect(input.props.scrollEnabled).toBe(false);
    fireEvent(input, 'submitEditing');
    expect(dismiss).toHaveBeenCalled();
    dismiss.mockRestore();
  });

  it('clears entered text and the revealed model when leaving the activity', async () => {
    renderActivity();
    const input = screen.getByTestId('academy-constructed-recall-input-constructed-recall-test');
    fireEvent.changeText(input, 'Ephemeral learner response.');
    fireEvent.press(screen.getByTestId('academy-constructed-recall-reveal-constructed-recall-test'));
    fireEvent.press(screen.getByTestId('navigate-away'));
    fireEvent.press(screen.getByTestId('return-to-activity'));

    const returnedInput = await screen.findByTestId(
      'academy-constructed-recall-input-constructed-recall-test',
    );
    expect(returnedInput.props.value).toBe('');
    expect(screen.queryByText(modelAnswer)).toBeNull();
  });

  it('clears the learner response when the app moves to the background', () => {
    renderActivity();
    const input = screen.getByTestId('academy-constructed-recall-input-constructed-recall-test');
    fireEvent.changeText(input, 'Ephemeral learner response.');
    act(() => appStateListeners.forEach((listener) => listener('background')));

    expect(input.props.value).toBe('');
  });

  it.each([
    ['fr', 'Afficher la réponse modèle', 'Réponse modèle', 'ltr', 'La formulation peut varier.', modelAnswer],
    ['en', 'Reveal model answer', 'Model answer', 'ltr', 'Wording may vary.', modelAnswer],
    ['ar', 'اعرض الإجابة النموذجية', 'الإجابة النموذجية', 'rtl', 'يمكن أن تختلف الصياغة.', 'أخفِ المصدر، وتذكّر، ثم تحقّق وصحّح.'],
  ] as const)('localizes %s and sets the matching text direction', (locale, reveal, heading, direction, guidance, answer) => {
    setLocale(locale);
    renderActivity();
    const input = screen.getByTestId('academy-constructed-recall-input-constructed-recall-test');
    expect(screen.getByText(reveal)).toBeTruthy();
    expect(input.props.accessibilityLabel).toBe(locale === 'fr'
      ? 'Votre réponse, avec vos propres mots'
      : locale === 'ar' ? 'إجابتك بكلماتك الخاصة' : 'Your answer, in your own words');
    expect(input.props.accessibilityHint).toBe(locale === 'fr'
      ? 'Votre texte reste temporaire sur cet écran. Il n’est ni enregistré ni évalué.'
      : locale === 'ar' ? 'يبقى نصك مؤقتًا على هذه الشاشة. لا يُحفظ ولا يُقيّم.'
        : 'Your text stays temporarily on this screen. It is not saved or assessed.');
    expect(input.props.importantForAutofill).toBe('no');
    expect(input.props.autoComplete).toBe('off');
    expect(input.props.autoCorrect).toBe(false);
    expect(input.props.textContentType).toBe('none');
    expect(screen.getByText(locale === 'fr'
      ? 'Votre texte reste temporaire sur cet écran. Il n’est ni enregistré ni évalué.'
      : locale === 'ar' ? 'يبقى نصك مؤقتًا على هذه الشاشة. لا يُحفظ ولا يُقيّم.'
        : 'Your text stays temporarily on this screen. It is not saved or assessed.')).toBeTruthy();

    if (locale === 'ar') {
      expect(input.props.style).toEqual(expect.arrayContaining([
        expect.objectContaining({ textAlign: 'right', writingDirection: direction }),
      ]));
    }

    fireEvent.press(screen.getByTestId('academy-constructed-recall-reveal-constructed-recall-test'));
    expect(screen.getByText(heading)).toBeTruthy();
    expect(screen.getByText(guidance)).toBeTruthy();
    expect(screen.getByText(answer)).toBeTruthy();
    expect(screen.getByText(locale === 'fr'
      ? 'Effacer et recommencer'
      : locale === 'ar' ? 'امسح وأعد المحاولة' : 'Clear and try again')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-constructed-recall-reset-constructed-recall-test'));
    expect(screen.queryByText(locale === 'fr'
      ? 'Effacer et recommencer'
      : locale === 'ar' ? 'امسح وأعد المحاولة' : 'Clear and try again')).toBeNull();
  });

  it('supports optional hints without storing private text and resets hint state on clear', async () => {
    await setLocale('en');
    const onHintUsed = jest.fn();
    const onCompleted = jest.fn();
    const withHint = {
      ...activity,
      hint: {
        fr: 'Pensez au rappel avant vérification.',
        en: 'Think about recall before checking.',
        ar: 'فكّر في الاستدعاء قبل التحقق.',
      },
    };
    const HintStack = createNativeStackNavigator();

    render(
      <NavigationContainer>
        <HintStack.Navigator>
          <HintStack.Screen name="HintTest">
            {() => (
              <ConstructedRecallActivityRenderer
                activity={withHint}
                onHintUsed={onHintUsed}
                onCompleted={onCompleted}
              />
            )}
          </HintStack.Screen>
        </HintStack.Navigator>
      </NavigationContainer>,
    );

    const secretText = 'Private reflection words';
    fireEvent.changeText(
      await screen.findByTestId('academy-constructed-recall-input-constructed-recall-test'),
      secretText,
    );
    fireEvent.press(screen.getByTestId('academy-activity-hint-toggle-constructed-recall-test'));
    expect(screen.getByTestId('academy-activity-hint-constructed-recall-test')).toBeTruthy();
    expect(onHintUsed).toHaveBeenCalledTimes(1);

    fireEvent.press(screen.getByTestId('academy-constructed-recall-reveal-constructed-recall-test'));
    expect(onCompleted).toHaveBeenNthCalledWith(1, { hintUsed: true });
    expect(JSON.stringify(onCompleted.mock.calls)).not.toContain(secretText);

    fireEvent.press(screen.getByTestId('academy-constructed-recall-reset-constructed-recall-test'));
    expect(screen.queryByTestId('academy-activity-hint-constructed-recall-test')).toBeNull();
    fireEvent.press(screen.getByTestId('academy-constructed-recall-reveal-constructed-recall-test'));
    expect(onCompleted).toHaveBeenNthCalledWith(2, { hintUsed: false });
  });

  it('reveals summary feedback and structured feedbackSpec only after model reveal and hides them on reset', async () => {
    await setLocale('fr');
    const enriched: AcademyActivity = {
      ...activity,
      feedbackSpec: {
        outcome: {
          fr: 'Restitution autonome vérifiée.',
          en: 'Verified independent recall.',
          ar: 'تم التحقق من الاسترجاع الذاتي.',
        },
        rationale: {
          fr: 'Comparer après coup consolide la trace mémorielle.',
          en: 'Checking afterward consolidates memory.',
          ar: 'المقارنة بعد المحاولة تعزز التذكر.',
        },
        correctiveTakeaway: {
          fr: 'À retenir : rappeler puis vérifier.',
          en: 'Takeaway: recall then verify.',
          ar: 'الخلاصة: استرجع ثم تحقق.',
        },
        clinicalBoundary: {
          fr: 'Exercice sans notation.',
          en: 'Ungraded reflection.',
          ar: 'تمرين غير مقيّم.',
        },
        retryGuidance: {
          fr: 'Effacez et reformulez librement.',
          en: 'Clear and rephrase freely.',
          ar: 'امسح وأعد الصياغة بحرية.',
        },
      },
    };
    const FeedbackStack = createNativeStackNavigator();

    render(
      <ThemeProvider>
        <NavigationContainer>
          <FeedbackStack.Navigator>
            <FeedbackStack.Screen name="FeedbackTest">
              {() => <ConstructedRecallActivityRenderer activity={enriched} />}
            </FeedbackStack.Screen>
          </FeedbackStack.Navigator>
        </NavigationContainer>
      </ThemeProvider>,
    );

    await screen.findByTestId('academy-constructed-recall-input-constructed-recall-test');
    expect(screen.queryByTestId('academy-constructed-recall-feedback-summary-constructed-recall-test')).toBeNull();
    expect(screen.queryByTestId('academy-constructed-recall-feedback-constructed-recall-test-rationale')).toBeNull();

    fireEvent.press(screen.getByTestId('academy-constructed-recall-reveal-constructed-recall-test'));
    expect(screen.getByTestId('academy-constructed-recall-feedback-summary-constructed-recall-test')).toBeTruthy();
    expect(screen.getByText('Votre réponse reste privée.')).toBeTruthy();
    expect(screen.getByText('Comparer après coup consolide la trace mémorielle.')).toBeTruthy();
    expect(screen.getByText('À retenir : rappeler puis vérifier.')).toBeTruthy();
    expect(screen.getByText('Exercice sans notation.')).toBeTruthy();

    fireEvent.press(screen.getByTestId('academy-constructed-recall-reset-constructed-recall-test'));
    expect(screen.queryByTestId('academy-constructed-recall-feedback-summary-constructed-recall-test')).toBeNull();
    expect(screen.queryByTestId('academy-constructed-recall-feedback-constructed-recall-test-rationale')).toBeNull();
  });
});
