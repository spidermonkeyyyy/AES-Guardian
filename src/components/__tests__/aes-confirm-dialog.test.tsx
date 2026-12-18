import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { AccessibilityInfo, StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { setLocale } from '../../localization';
import { ThemeProvider } from '../../theme/ThemeContext';
import { AnimatedAppIcon } from '../AnimatedAppIcon';
import { AppIcon } from '../AppIcon';
import { AesConfirmDialog } from '../saved/AesConfirmDialog';

let mockReducedMotion = false;

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.FadeIn = { duration: () => ({}) };
  Reanimated.FadeOut = { duration: () => ({}) };
  Reanimated.useReducedMotion = () => mockReducedMotion;
  return Reanimated;
});

describe('AesConfirmDialog', () => {
  beforeEach(() => {
    mockReducedMotion = false;
    setLocale('fr');
    jest.spyOn(AccessibilityInfo, 'setAccessibilityFocus').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  const renderDialog = (props: Partial<React.ComponentProps<typeof AesConfirmDialog>> = {}) =>
    render(
      <ThemeProvider>
        <AesConfirmDialog
          visible
          title="Confirmer l’action"
          description="Cette action modifiera uniquement l’état de lecture."
          confirmLabel="Confirmer"
          cancelLabel="Annuler"
          onConfirm={jest.fn()}
          onCancel={jest.fn()}
          testID="test-confirm-dialog"
          {...props}
        />
      </ThemeProvider>,
    );

  test('renders accessible dialog semantics and focuses the title when shown', async () => {
    const { getByTestId, getByText } = renderDialog();
    const dialog = getByTestId('test-confirm-dialog');
    expect(dialog.props.visible).toBe(true);
    expect(getByTestId('test-confirm-dialog').props.onRequestClose).toBeInstanceOf(Function);
    expect(getByText('Confirmer l’action').props.accessibilityRole).toBe('header');
    fireEvent(dialog, 'show');
    await waitFor(() => {
      expect(AccessibilityInfo.setAccessibilityFocus).toHaveBeenCalled();
    });
  });

  test('animates the icon on hidden-to-visible transitions without replaying on rerenders', () => {
    const screen = renderDialog({ visible: false });

    expect(screen.queryByTestId('test-confirm-dialog')).toBeNull();
    expect(screen.UNSAFE_queryAllByType(AnimatedAppIcon)).toHaveLength(0);

    screen.rerender(
      <ThemeProvider>
        <AesConfirmDialog
          visible
          title="Confirmer l’action"
          description="Cette action modifiera uniquement l’état de lecture."
          confirmLabel="Confirmer"
          cancelLabel="Annuler"
          onConfirm={jest.fn()}
          onCancel={jest.fn()}
          testID="test-confirm-dialog"
        />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('test-confirm-dialog').props.visible).toBe(true);
    expect(screen.UNSAFE_getByType(AnimatedAppIcon).props).toMatchObject({
      animationName: 'entrance-pop',
      trigger: 1,
      name: 'alert-triangle',
    });

    screen.rerender(
      <ThemeProvider>
        <AesConfirmDialog
          visible
          title="Confirmer l’action"
          description="Cette action modifiera uniquement l’état de lecture."
          confirmLabel="Confirmer"
          cancelLabel="Annuler"
          onConfirm={jest.fn()}
          onCancel={jest.fn()}
          testID="test-confirm-dialog"
        />
      </ThemeProvider>,
    );
    expect(screen.UNSAFE_getByType(AnimatedAppIcon).props.trigger).toBe(1);
  });

  test('a fresh hidden-to-visible transition triggers another entrance', () => {
    const screen = renderDialog({ visible: false });
    const renderWithVisibility = (visible: boolean) => (
      <ThemeProvider>
        <AesConfirmDialog
          visible={visible}
          title="Confirmer l’action"
          description="Cette action modifiera uniquement l’état de lecture."
          confirmLabel="Confirmer"
          cancelLabel="Annuler"
          onConfirm={jest.fn()}
          onCancel={jest.fn()}
          testID="test-confirm-dialog"
        />
      </ThemeProvider>
    );

    screen.rerender(renderWithVisibility(true));
    expect(screen.UNSAFE_getByType(AnimatedAppIcon).props.trigger).toBe(1);
    screen.rerender(renderWithVisibility(false));
    expect(screen.UNSAFE_queryAllByType(AnimatedAppIcon)).toHaveLength(0);
    screen.rerender(renderWithVisibility(true));
    expect(screen.UNSAFE_getByType(AnimatedAppIcon).props.trigger).toBe(2);
  });

  test('confirmation invokes the callback once and blocks duplicate presses while pending', async () => {
    let resolveConfirm!: () => void;
    const onConfirm = jest.fn(() => new Promise<void>((resolve) => { resolveConfirm = resolve; }));
    const { getByTestId } = renderDialog({ onConfirm });
    const confirmButton = getByTestId('test-confirm-dialog-confirm');

    fireEvent.press(confirmButton);
    fireEvent.press(confirmButton);

    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(getByTestId('test-confirm-dialog-cancel').props.accessibilityState.disabled).toBe(true);
    expect(getByTestId('test-confirm-dialog-confirm').props.accessibilityState.busy).toBe(true);

    resolveConfirm();
    await waitFor(() => {
      expect(getByTestId('test-confirm-dialog-confirm').props.accessibilityState.busy).toBe(false);
    });
  });

  test('cancel and Android back request dismiss only while idle', () => {
    const onCancel = jest.fn();
    const { getByTestId } = renderDialog({ onCancel });
    fireEvent.press(getByTestId('test-confirm-dialog-cancel'));
    expect(onCancel).toHaveBeenCalledTimes(1);

    fireEvent(getByTestId('test-confirm-dialog'), 'requestClose');
    expect(onCancel).toHaveBeenCalledTimes(2);
  });

  test('does not cancel or confirm while externally marked loading', () => {
    const onConfirm = jest.fn();
    const onCancel = jest.fn();
    const { getByTestId } = renderDialog({ loading: true, onConfirm, onCancel });
    fireEvent.press(getByTestId('test-confirm-dialog-confirm'));
    fireEvent.press(getByTestId('test-confirm-dialog-cancel'));
    fireEvent(getByTestId('test-confirm-dialog'), 'requestClose');
    fireEvent.press(getByTestId('test-confirm-dialog-backdrop', { includeHiddenElements: true }));
    expect(onConfirm).not.toHaveBeenCalled();
    expect(onCancel).not.toHaveBeenCalled();
  });

  test('supports destructive action styling and optional backdrop dismissal', () => {
    const onCancel = jest.fn();
    const { getByTestId } = renderDialog({
      destructive: true,
      dismissOnBackdrop: false,
      onCancel,
    });
    const confirmStyle = getByTestId('test-confirm-dialog-confirm').props.style;
    expect(JSON.stringify(confirmStyle)).toContain('#c62828');
    fireEvent.press(getByTestId('test-confirm-dialog-backdrop', { includeHiddenElements: true }));
    expect(onCancel).not.toHaveBeenCalled();
  });

  test.each([
    ['fr', 'Confirmer l’action', 'Annuler'],
    ['en', 'Confirm action', 'Cancel'],
    ['ar', 'تأكيد الإجراء', 'إلغاء'],
  ] as const)('renders caller-provided localized actions and RTL layout for %s', (locale, title, cancelLabel) => {
    setLocale(locale);
    const { getByText, getByTestId } = renderDialog({
      title,
      cancelLabel,
      testID: `dialog-${locale}`,
    });
    expect(getByText(title)).toBeTruthy();
    expect(getByText(cancelLabel)).toBeTruthy();
    if (locale === 'ar') {
      expect(getByTestId(`dialog-${locale}`).props.visible).toBe(true);
      expect(StyleSheet.flatten(getByText(title).props.style).textAlign).toBe('right');
    }
  });

  test('keeps long dialog content scrollable and action areas responsive', () => {
    const screen = renderDialog({
      title: 'A long confirmation title that may wrap on a small screen',
      description: 'A longer localized explanation that should remain readable without clipping when the viewport or text scale is constrained.',
    });
    expect(screen.getByTestId('test-confirm-dialog-scroll')).toBeTruthy();
  });

  test('uses the reduced-motion path without animated entering or exiting transitions', () => {
    mockReducedMotion = true;
    const { UNSAFE_getByType } = renderDialog();
    const animatedDialog = UNSAFE_getByType(Animated.View);
    expect(animatedDialog.props.entering).toBeUndefined();
    expect(animatedDialog.props.exiting).toBeUndefined();
  });

  test('keeps the dialog icon static and visible when reduced motion is enabled', () => {
    mockReducedMotion = true;
    const screen = renderDialog();

    expect(screen.UNSAFE_getAllByType(AppIcon).some(
      (icon) => icon.props.name === 'alert-triangle',
    )).toBe(true);
    expect(screen.getByText('Confirmer l’action')).toBeTruthy();
  });
});
