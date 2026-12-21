import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { Pressable, Text } from 'react-native';
import { ThemeProvider } from '../../theme/ThemeContext';
import { setLocale } from '../../localization';
import { AppIcon } from '../AppIcon';
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from '../saved/Alert';
import {
  Empty,
  EmptyAction,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '../saved/Empty';

jest.mock('react-native-reanimated', () => {
  const ReactRuntime = require('react');
  const { View } = require('react-native');
  const identity = (value: unknown) => value;
  return {
    __esModule: true,
    default: {
      View: (props: Record<string, unknown>) => ReactRuntime.createElement(View, props),
    },
    Easing: {
      out: () => identity,
      cubic: identity,
      bezier: () => identity,
    },
    runOnJS: (callback: (...args: unknown[]) => unknown) => callback,
    useAnimatedStyle: (callback: () => Record<string, unknown>) => callback(),
    useReducedMotion: () => true,
    useSharedValue: (initialValue: unknown) => ({ value: initialValue }),
    withDelay: (_delay: number, value: unknown) => value,
    withTiming: (value: unknown) => value,
  };
});

describe('Saved Alert and Empty components', () => {
  beforeEach(() => setLocale('fr'));

  test.each([
    ['info', 'Information'],
    ['warning', 'Attention'],
    ['error', 'Échec'],
  ] as const)('renders %s alert content and semantics', (variant, text) => {
    const { getByText, getByTestId } = render(
      <ThemeProvider>
        <Alert variant={variant} testID={`alert-${variant}`} accessibilityRole="alert">
          <AlertIcon><AppIcon name="info" size={16} decorative /></AlertIcon>
          <AlertTitle>{text}</AlertTitle>
          <AlertDescription>Contenu localisé</AlertDescription>
        </Alert>
      </ThemeProvider>,
    );
    expect(getByTestId(`alert-${variant}`)).toBeTruthy();
    expect(getByText(text)).toBeTruthy();
    expect(getByText('Contenu localisé')).toBeTruthy();
  });

  test('mandatory alert remains non-dismissible', () => {
    const { queryByTestId, getByText } = render(
      <ThemeProvider>
        <Alert variant="warning" dismissible={false} testID="mandatory-alert">
          <AlertDescription>Données synthétiques</AlertDescription>
        </Alert>
      </ThemeProvider>,
    );
    expect(getByText('Données synthétiques')).toBeTruthy();
    expect(queryByTestId('alert-close')).toBeNull();
  });

  test('dismiss action invokes open-change callback and retry action invokes callback', () => {
    const onOpenChange = jest.fn();
    const onRetry = jest.fn();
    const { getByLabelText, getByText } = render(
      <ThemeProvider>
        <Alert
          variant="error"
          dismissible
          closeLabel="Fermer"
          onOpenChange={onOpenChange}
        >
          <AlertDescription>Erreur</AlertDescription>
          <AlertAction>
            <Pressable
              accessibilityRole="button"
              onPress={onRetry}
              testID="saved-alert-retry"
            >
              <Text>Réessayer</Text>
            </Pressable>
          </AlertAction>
        </Alert>
      </ThemeProvider>,
    );
    fireEvent.press(getByText('Réessayer'));
    expect(onRetry).toHaveBeenCalledTimes(1);
    fireEvent.press(getByLabelText('Fermer'));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  test('renders Empty in Arabic RTL with localized text', () => {
    setLocale('ar');
    const { getByText, getByTestId } = render(
      <ThemeProvider>
        <Empty testID="notification-empty">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <AppIcon name="bell" size={24} decorative />
            </EmptyMedia>
            <EmptyTitle>لا توجد إشعارات</EmptyTitle>
          </EmptyHeader>
          <EmptyDescription>ليس لديك أي إشعارات في الوقت الحالي.</EmptyDescription>
        </Empty>
      </ThemeProvider>,
    );
    expect(getByTestId('notification-empty')).toBeTruthy();
    expect(getByText('لا توجد إشعارات')).toBeTruthy();
    expect(getByText('ليس لديك أي إشعارات في الوقت الحالي.')).toBeTruthy();
  });

  test('renders Empty with illustration slot', () => {
    const { getByTestId, getByText } = render(
      <ThemeProvider>
        <Empty testID="empty-with-illustration" illustration={<AppIcon name="bell" size={32} decorative />}>
          <EmptyTitle>Titre vide</EmptyTitle>
        </Empty>
      </ThemeProvider>,
    );
    expect(getByTestId('empty-with-illustration')).toBeTruthy();
    expect(getByTestId('empty-with-illustration-illustration')).toBeTruthy();
    expect(getByText('Titre vide')).toBeTruthy();
  });

  test('renders Empty with illustration variant icon', () => {
    const { getByTestId } = render(
      <ThemeProvider>
        <Empty testID="empty-icon-variant" illustration={<AppIcon name="bell" size={24} decorative />} illustrationVariant="icon">
          <EmptyTitle>Titre</EmptyTitle>
        </Empty>
      </ThemeProvider>,
    );
    expect(getByTestId('empty-icon-variant-illustration')).toBeTruthy();
  });

  test('renders Empty with action slot', () => {
    const onPress = jest.fn();
    const { getByTestId, getByText } = render(
      <ThemeProvider>
        <Empty testID="empty-with-action" action={
          <Pressable accessibilityRole="button" onPress={onPress} testID="empty-action-button">
            <Text>Agir</Text>
          </Pressable>
        }>
          <EmptyTitle>Titre vide</EmptyTitle>
        </Empty>
      </ThemeProvider>,
    );
    expect(getByTestId('empty-with-action')).toBeTruthy();
    expect(getByTestId('empty-with-action-action')).toBeTruthy();
    expect(getByText('Agir')).toBeTruthy();
    fireEvent.press(getByTestId('empty-action-button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  test('hides illustration from assistive technology', () => {
    const { getByTestId } = render(
      <ThemeProvider>
        <Empty testID="empty-a11y" illustration={<AppIcon name="bell" size={32} decorative />}>
          <EmptyTitle>Titre accessible</EmptyTitle>
        </Empty>
      </ThemeProvider>,
    );
    const illustration = getByTestId('empty-a11y-illustration');
    expect(illustration.props.accessible).toBe(false);
    expect(illustration.props.importantForAccessibility).toBe('no');
  });

  test('keeps title and description accessible when illustration is present', () => {
    const { getByText } = render(
      <ThemeProvider>
        <Empty testID="empty-a11y-content" illustration={<AppIcon name="bell" size={32} decorative />}>
          <EmptyTitle>Titre accessible</EmptyTitle>
          <EmptyDescription>Description accessible</EmptyDescription>
        </Empty>
      </ThemeProvider>,
    );
    expect(getByText('Titre accessible')).toBeTruthy();
    expect(getByText('Description accessible')).toBeTruthy();
  });

  test('renders Empty in Arabic RTL with illustration and static fallback (no Lottie)', () => {
    setLocale('ar');
    const { getByText, getByTestId } = render(
      <ThemeProvider>
        <Empty testID="empty-ar-illustration" illustration={<AppIcon name="bell" size={32} decorative />}>
          <EmptyTitle>لا توجد إشعارات</EmptyTitle>
          <EmptyDescription>ليس لديك أي إشعارات في الوقت الحالي.</EmptyDescription>
        </Empty>
      </ThemeProvider>,
    );
    expect(getByTestId('empty-ar-illustration')).toBeTruthy();
    expect(getByText('لا توجد إشعارات')).toBeTruthy();
    expect(getByText('ليس لديك أي إشعارات في الوقت الحالي.')).toBeTruthy();
  });

  test('Empty action is pressable and triggers callback', () => {
    const onPress = jest.fn();
    const { getByTestId } = render(
      <ThemeProvider>
        <Empty testID="empty-action-press" action={
          <Pressable accessibilityRole="button" onPress={onPress} testID="pressable-action">
            <Text>Action</Text>
          </Pressable>
        }>
          <EmptyTitle>Titre</EmptyTitle>
        </Empty>
      </ThemeProvider>,
    );
    fireEvent.press(getByTestId('pressable-action'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
