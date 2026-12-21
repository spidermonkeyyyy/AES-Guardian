import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { Pressable, StyleSheet } from 'react-native';
import { ThemeProvider, useTheme } from '../../theme/ThemeContext';
import { darkTheme, lightTheme } from '../../theme/tokens/colors';
import { setLocale } from '../../localization';
import { AppIcon } from '../AppIcon';
import { CircleProgress } from '../saved/CircleProgress';
import { AnimatedProgressCard } from '../saved/AnimatedProgressCard';
import { ProgressIndicator } from '../saved/ProgressIndicator';

let mockReducedMotion = true;

jest.mock('react-native-reanimated', () => {
  const ReactRuntime = require('react');
  const { View } = require('react-native');
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.createAnimatedComponent = (component: unknown) => {
    if (typeof component === 'string') return component;
    return (props: Record<string, unknown>) => ReactRuntime.createElement(component as React.ComponentType, props);
  };
  Reanimated.default.View = (props: Record<string, unknown>) => ReactRuntime.createElement(View, props);
  Reanimated.withTiming = jest.fn(Reanimated.withTiming);
  Reanimated.withSpring = jest.fn(Reanimated.withSpring);
  Reanimated.useReducedMotion = () => mockReducedMotion;
  return Reanimated;
});

describe('Saved progress components', () => {
  beforeEach(() => {
    mockReducedMotion = true;
    setLocale('fr');
    jest.clearAllMocks();
  });

  test('CircleProgress clamps valid and positive ratios', () => {
    const { getByRole, getByTestId, getByText } = render(
      <ThemeProvider>
        <CircleProgress
          value={15}
          maxValue={10}
          showValue
          accessibilityLabel="Achèvement"
          accessibilityValueText="15 / 10"
          testID="circle-valid"
        />
      </ThemeProvider>,
    );
    expect(getByTestId('circle-valid').props.accessibilityRole).toBe('progressbar');
    expect(getByRole('progressbar').props.accessibilityValue).toEqual({
      min: 0,
      max: 10,
      now: 10,
      text: '15 / 10',
    });
    expect(getByText('10')).toBeTruthy();
  });

  test.each([
    [0, 5],
    [2, 5],
    [5, 5],
  ])('CircleProgress exposes safe zero, partial, and complete values (%p/%p)', (value, maxValue) => {
    const { getByRole } = render(
      <ThemeProvider>
        <CircleProgress value={value} maxValue={maxValue} />
      </ThemeProvider>,
    );
    expect(getByRole('progressbar').props.accessibilityValue.now).toBe(value);
  });

  test.each([
    [0, 0, 0, 0],
    [-3, 10, 0, 10],
    [Number.NaN, 10, 0, 10],
    [3, 0, 0, 0],
    [3, Number.POSITIVE_INFINITY, 0, 0],
  ])('CircleProgress safely handles value=%p max=%p', (value, maxValue, expectedNow, expectedMax) => {
    const { getByRole, getByTestId } = render(
      <ThemeProvider>
        <CircleProgress value={value} maxValue={maxValue} testID="circle-invalid" disableAnimation />
      </ThemeProvider>,
    );
    expect(getByTestId('circle-invalid')).toBeTruthy();
    expect(getByRole('progressbar').props.accessibilityValue).toMatchObject({
      min: 0,
      max: expectedMax,
      now: expectedNow,
    });
  });

  test.each([
    ['fr', 'Progression', '3 sur 5'],
    ['en', 'Progress', '3 of 5'],
    ['ar', 'التقدم', '٣ من ٥'],
  ] as const)('CircleProgress exposes localized accessible content for %s', (locale, label, valueText) => {
    setLocale(locale);
    const { getByRole } = render(
      <ThemeProvider>
        <CircleProgress value={3} maxValue={5} accessibilityLabel={label} accessibilityValueText={valueText} />
      </ThemeProvider>,
    );
    expect(getByRole('progressbar').props.accessibilityLabel).toBe(label);
    expect(getByRole('progressbar').props.accessibilityValue.text).toBe(valueText);
  });

  test.each([
    ['fr', 'Progression', '3 sur 5, progression 60 %'],
    ['en', 'Progress', '3 of 5, 60% complete'],
    ['ar', 'التقدم', '3 من 5، اكتمل 60٪'],
  ] as const)('CircleProgress localizes its default accessible announcement in %s', (locale, label, valueText) => {
    setLocale(locale);
    const { getByRole } = render(
      <ThemeProvider>
        <CircleProgress value={3} maxValue={5} />
      </ThemeProvider>,
    );
    expect(getByRole('progressbar').props.accessibilityLabel).toBe(label);
    expect(getByRole('progressbar').props.accessibilityValue.text).toBe(valueText);
  });

  test('AnimatedProgressCard shows actual completed and total values', () => {
    const { getByText, getByTestId } = render(
      <ThemeProvider>
        <AnimatedProgressCard
          icon={<AppIcon name="check-circle" size={18} decorative />}
          title="Achèvement des actions CAPA enregistrées"
          progressLabel="Actions enregistrées achevées"
          progressSubLabel="Ne mesure pas l'efficacité institutionnelle"
          currentValue={3}
          maxValue={5}
          testID="capa-progress"
        />
      </ThemeProvider>,
    );
    expect(getByTestId('capa-progress').props.accessibilityValue).toEqual({
      min: 0,
      max: 5,
      now: 3,
      text: '3 / 5',
    });
    expect(getByText('3')).toBeTruthy();
    expect(getByText(' / 5')).toBeTruthy();
  });

  test.each([
    ['fr', 'Progression', 'Actions enregistrées achevées', 'Ne mesure pas l’efficacité'],
    ['en', 'Progress', 'Registered actions completed', 'Does not measure effectiveness'],
    ['ar', 'التقدم', 'الإجراءات المسجلة المكتملة', 'لا يقيس الفعالية'],
  ] as const)('AnimatedProgressCard renders caller-localized content in %s', (locale, title, label, subLabel) => {
    setLocale(locale);
    const { getByRole, getByText } = render(
      <ThemeProvider>
        <AnimatedProgressCard
          icon={<AppIcon name="check-circle" size={18} decorative />}
          title={title}
          progressLabel={label}
          progressSubLabel={subLabel}
          currentValue={2}
          maxValue={5}
        />
      </ThemeProvider>,
    );
    expect(getByRole('progressbar').props.accessibilityLabel).toBe(title);
    expect(getByText(label)).toBeTruthy();
    expect(getByText(subLabel)).toBeTruthy();
  });

  test('AnimatedProgressCard clamps values and provides progressbar accessibility', () => {
    const { getByRole, getByText } = render(
      <ThemeProvider>
        <AnimatedProgressCard
          icon={<AppIcon name="check-circle" size={18} decorative />}
          title="Progression"
          progressLabel="Terminé"
          progressSubLabel="Actions enregistrées"
          currentValue={12}
          maxValue={5}
        />
      </ThemeProvider>,
    );
    expect(getByRole('progressbar').props.accessibilityValue).toEqual({
      min: 0,
      max: 5,
      now: 5,
      text: '5 / 5',
    });
    expect(getByText('5')).toBeTruthy();
  });

  test('AnimatedProgressCard uses static safe values for zero and invalid totals', () => {
    const { getByTestId, getByText } = render(
      <ThemeProvider>
        <AnimatedProgressCard
          icon={<AppIcon name="check-circle" size={18} decorative />}
          title="Progression"
          progressLabel="Terminé"
          progressSubLabel="Détail"
          currentValue={-4}
          maxValue={0}
          testID="progress-zero"
        />
      </ThemeProvider>,
    );
    expect(getByTestId('progress-zero').props.accessibilityValue.now).toBe(0);
    expect(getByText('0')).toBeTruthy();
  });

  test.each([
    [Number.NaN, 5, 0, 5],
    [Number.POSITIVE_INFINITY, 5, 0, 5],
    [3, -5, 0, 0],
    [3, Number.POSITIVE_INFINITY, 0, 0],
  ])('AnimatedProgressCard normalizes invalid current=%p max=%p', (currentValue, maxValue, expectedNow, expectedMax) => {
    const { getByRole } = render(
      <ThemeProvider>
        <AnimatedProgressCard
          icon={<AppIcon name="check-circle" size={18} decorative />}
          title="Progress"
          progressLabel="Complete"
          progressSubLabel="Actions"
          currentValue={currentValue}
          maxValue={maxValue}
        />
      </ThemeProvider>,
    );
    expect(getByRole('progressbar').props.accessibilityValue).toMatchObject({
      max: expectedMax,
      now: expectedNow,
    });
  });

  test('progress card theme colors follow light and dark SANAD themes', () => {
    const ThemeModeControl = () => {
      const { setThemeMode } = useTheme();
      return <Pressable testID="switch-to-dark" onPress={() => setThemeMode('dark')} />;
    };
    const { getByTestId } = render(
      <ThemeProvider>
        <ThemeModeControl />
        <AnimatedProgressCard
          icon={<AppIcon name="check-circle" size={18} decorative />}
          title="Progress"
          progressLabel="Complete"
          progressSubLabel="Registered actions"
          currentValue={1}
          maxValue={2}
          testID="themed-progress-card"
        />
      </ThemeProvider>,
    );
    const card = getByTestId('themed-progress-card');
    expect(card.props.style[1].backgroundColor).toBe(lightTheme.colors.primary);
    fireEvent.press(getByTestId('switch-to-dark'));
    expect(getByTestId('themed-progress-card').props.style[1].backgroundColor).toBe(darkTheme.colors.primary);
  });

  test('animations are skipped for reduced motion and settle through Reanimated otherwise', () => {
    const reanimated = require('react-native-reanimated') as {
      withSpring: jest.Mock;
      withTiming: jest.Mock;
    };
    const renderComponents = () => render(
      <ThemeProvider>
        <CircleProgress value={2} maxValue={4} />
        <AnimatedProgressCard
          icon={<AppIcon name="check-circle" size={18} decorative />}
          title="Progress"
          progressLabel="Complete"
          progressSubLabel="Actions"
          currentValue={2}
          maxValue={4}
        />
        <ProgressIndicator step={2} totalSteps={4} showActions={false} />
      </ThemeProvider>,
    );

    renderComponents();
    expect(reanimated.withTiming).not.toHaveBeenCalled();
    expect(reanimated.withSpring).not.toHaveBeenCalled();

    mockReducedMotion = false;
    renderComponents();
    expect(reanimated.withTiming).toHaveBeenCalled();
    expect(reanimated.withSpring).toHaveBeenCalled();
  });

  test('ProgressIndicator is controlled and exposes callbacks', () => {
    const onBack = jest.fn();
    const onContinue = jest.fn();
    const onFinish = jest.fn();
    const { rerender, getByRole, getByLabelText } = render(
      <ThemeProvider>
        <ProgressIndicator
          step={1}
          totalSteps={5}
          backLabel="Retour"
          continueLabel="Continuer"
          finishLabel="Soumettre"
          accessibilityLabel="Étape 1 sur 5"
          onBack={onBack}
          onContinue={onContinue}
          onFinish={onFinish}
          testID="declaration-progress"
        />
      </ThemeProvider>,
    );
    fireEvent.press(getByLabelText('Continuer'));
    expect(onContinue).toHaveBeenCalledTimes(1);
    expect(onFinish).not.toHaveBeenCalled();

    rerender(
      <ThemeProvider>
        <ProgressIndicator
          step={5}
          totalSteps={5}
          backLabel="Retour"
          continueLabel="Continuer"
          finishLabel="Soumettre"
          accessibilityLabel="Étape 5 sur 5"
          onBack={onBack}
          onContinue={onContinue}
          onFinish={onFinish}
          testID="declaration-progress"
        />
      </ThemeProvider>,
    );
    fireEvent.press(getByLabelText('Soumettre'));
    expect(onFinish).toHaveBeenCalledTimes(1);
    expect(getByRole('progressbar').props.accessibilityValue.now).toBe(5);
  });

  test.each([
    ['fr', 'Progression', 'Retour', 'Continuer', 'Terminer'],
    ['en', 'Progress', 'Back', 'Continue', 'Finish'],
    ['ar', 'التقدم', 'رجوع', 'متابعة', 'إنهاء'],
  ] as const)('ProgressIndicator uses localized defaults and accessible actions for %s', (locale, progressLabel, back, next, finish) => {
    setLocale(locale);
    const { getByRole, rerender } = render(
      <ThemeProvider>
        <ProgressIndicator step={2} totalSteps={3} />
      </ThemeProvider>,
    );
    expect(getByRole('progressbar').props.accessibilityLabel).toBe(progressLabel);
    expect(getByRole('button', { name: back })).toBeTruthy();
    expect(getByRole('button', { name: next })).toBeTruthy();
    const backButton = getByRole('button', { name: back });
    const nextButton = getByRole('button', { name: next });
    expect(StyleSheet.flatten(backButton.props.style).minHeight).toBeGreaterThanOrEqual(48);
    expect(StyleSheet.flatten(nextButton.props.style).minHeight).toBeGreaterThanOrEqual(48);

    rerender(
      <ThemeProvider>
        <ProgressIndicator step={3} totalSteps={3} />
      </ThemeProvider>,
    );
    expect(getByRole('button', { name: finish })).toBeTruthy();
  });

  test.each([
    [Number.NaN, 5, 1, 5],
    [Number.POSITIVE_INFINITY, 5, 1, 5],
    [-2, 5, 1, 5],
    [99, 5, 5, 5],
    [2.8, 5, 2, 5],
    [3, 0, 1, 1],
    [2, Number.NaN, 1, 1],
  ])('ProgressIndicator normalizes step=%p total=%p', (step, totalSteps, expectedNow, expectedMax) => {
    const { getByRole } = render(
      <ThemeProvider>
        <ProgressIndicator step={step} totalSteps={totalSteps} showActions={false} />
      </ThemeProvider>,
    );
    expect(getByRole('progressbar').props.accessibilityValue).toEqual({
      min: 1,
      max: expectedMax,
      now: expectedNow,
      text: `${expectedNow} / ${expectedMax}`,
    });
  });

  test('ProgressIndicator can render presentation-only in Arabic RTL', () => {
    setLocale('ar');
    const { getByRole } = render(
      <ThemeProvider>
        <ProgressIndicator
          step={3}
          totalSteps={5}
          showActions={false}
          accessibilityLabel="الخطوة 3 من 5"
          testID="declaration-progress-ar"
        />
      </ThemeProvider>,
    );
    expect(getByRole('progressbar').props.accessibilityValue).toEqual({
      min: 1,
      max: 5,
      now: 3,
      text: '3 / 5',
    });
    expect(getByRole('progressbar').props.style).toEqual(
      expect.arrayContaining([expect.objectContaining({ flexDirection: 'row-reverse' })]),
    );
  });

  test('ProgressIndicator hides step label by default', () => {
    const { queryByText } = render(
      <ThemeProvider>
        <ProgressIndicator step={2} totalSteps={5} showActions={false} />
      </ThemeProvider>,
    );
    expect(queryByText('Étape 2 sur 5')).toBeNull();
  });

  test('ProgressIndicator shows visible step label when showStepLabel is true', () => {
    const { getByText } = render(
      <ThemeProvider>
        <ProgressIndicator step={2} totalSteps={5} showActions={false} showStepLabel />
      </ThemeProvider>,
    );
    expect(getByText('Étape 2 sur 5')).toBeTruthy();
  });

  test('ProgressIndicator shows localized step label in fr/en/ar', () => {
    setLocale('fr');
    const frScreen = render(
      <ThemeProvider>
        <ProgressIndicator step={2} totalSteps={5} showActions={false} showStepLabel />
      </ThemeProvider>,
    );
    expect(frScreen.getByText('Étape 2 sur 5')).toBeTruthy();

    setLocale('en');
    const enScreen = render(
      <ThemeProvider>
        <ProgressIndicator step={2} totalSteps={5} showActions={false} showStepLabel />
      </ThemeProvider>,
    );
    expect(enScreen.getByText('Step 2 of 5')).toBeTruthy();

    setLocale('ar');
    const arScreen = render(
      <ThemeProvider>
        <ProgressIndicator step={2} totalSteps={5} showActions={false} showStepLabel />
      </ThemeProvider>,
    );
    expect(arScreen.getByText('الخطوة 2 من 5')).toBeTruthy();
  });

  test('ProgressIndicator shows single step label when step equals total', () => {
    const { getByText } = render(
      <ThemeProvider>
        <ProgressIndicator step={3} totalSteps={3} showActions={false} showStepLabel />
      </ThemeProvider>,
    );
    expect(getByText('Étape 3 sur 3')).toBeTruthy();
  });

  test('ProgressIndicator step label respects RTL text alignment', () => {
    setLocale('ar');
    const { getByText } = render(
      <ThemeProvider>
        <ProgressIndicator step={2} totalSteps={5} showActions={false} showStepLabel />
      </ThemeProvider>,
    );
    const label = getByText('الخطوة 2 من 5');
    expect(StyleSheet.flatten(label.props.style)).toMatchObject({
      textAlign: 'right',
    });
  });

  test('ProgressIndicator renders step label immediately under reduced motion', () => {
    mockReducedMotion = true;
    const { getByText } = render(
      <ThemeProvider>
        <ProgressIndicator step={2} totalSteps={5} showActions={false} showStepLabel />
      </ThemeProvider>,
    );
    expect(getByText('Étape 2 sur 5')).toBeTruthy();
  });

  test('ProgressIndicator step label uses custom progressLabel override', () => {
    const { getByText, queryByText } = render(
      <ThemeProvider>
        <ProgressIndicator step={2} totalSteps={5} showActions={false} showStepLabel progressLabel="Custom step" />
      </ThemeProvider>,
    );
    expect(getByText('Custom step')).toBeTruthy();
    expect(queryByText('Étape 2 sur 5')).toBeNull();
  });

  test('ProgressIndicator keeps accessibilityValue min/max/now with step label', () => {
    const { getByRole } = render(
      <ThemeProvider>
        <ProgressIndicator step={2} totalSteps={5} showActions={false} showStepLabel />
      </ThemeProvider>,
    );
    expect(getByRole('progressbar').props.accessibilityValue).toEqual({
      min: 1,
      max: 5,
      now: 2,
      text: '2 / 5',
    });
  });
});
