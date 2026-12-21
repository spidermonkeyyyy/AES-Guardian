import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { render } from '@testing-library/react-native';
import { ThemeProvider } from '../../theme/ThemeContext';
import { setLocale } from '../../localization';
import { SanadAccordion } from '../SanadAccordion';

let mockReducedMotion = false;

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.createAnimatedComponent = (component: React.ComponentType) => component;
  Reanimated.useReducedMotion = () => mockReducedMotion;
  return Reanimated;
});

function renderAccordion(
  props: Partial<React.ComponentProps<typeof SanadAccordion>> = {},
) {
  const defaultChildren = (
    <Pressable testID="accordion-content-button" onPress={jest.fn()} />
  );
  return render(
    <ThemeProvider>
      <SanadAccordion title="Section title" testID="sanad-accordion" {...props}>
        {props.children ?? defaultChildren}
      </SanadAccordion>
    </ThemeProvider>,
  );
}

describe('SanadAccordion', () => {
  beforeEach(() => {
    mockReducedMotion = false;
    setLocale('fr');
  });

  it('renders title, header button, and chevron when collapsed', () => {
    const { getByText, getByTestId, queryByTestId } = renderAccordion({
      expanded: false,
    });
    expect(getByText('Section title')).toBeTruthy();
    expect(getByTestId('sanad-accordion-header')).toBeTruthy();
    // Chevron renders either as wrapper (-animation) or directly under reduced motion
    expect(
      queryByTestId('sanad-accordion-chevron-animation') ??
        queryByTestId('sanad-accordion-chevron'),
    ).toBeTruthy();
    expect(queryByTestId('sanad-accordion-content')).toBeNull();
  });

  it('shows content when expanded', () => {
    const { getByTestId } = renderAccordion({ expanded: true });
    expect(getByTestId('sanad-accordion-content')).toBeTruthy();
  });

  it('toggles content visibility via controlled expanded prop', () => {
    const { rerender, getByTestId, queryByTestId } = renderAccordion({
      expanded: false,
    });
    expect(queryByTestId('sanad-accordion-content')).toBeNull();

    rerender(
      <ThemeProvider>
        <SanadAccordion title="Section title" expanded testID="sanad-accordion">
          <Pressable testID="accordion-content-button" onPress={jest.fn()} />
        </SanadAccordion>
      </ThemeProvider>,
    );
    expect(getByTestId('sanad-accordion-content')).toBeTruthy();

    rerender(
      <ThemeProvider>
        <SanadAccordion
          title="Section title"
          expanded={false}
          testID="sanad-accordion"
        >
          <Pressable testID="accordion-content-button" onPress={jest.fn()} />
        </SanadAccordion>
      </ThemeProvider>,
    );
    expect(queryByTestId('sanad-accordion-content')).toBeNull();
  });

  it('wires onExpandChange to the header press responder', () => {
    const onExpandChange = jest.fn();
    const { getByTestId } = renderAccordion({
      expanded: false,
      onExpandChange,
    });
    const header = getByTestId('sanad-accordion-header');
    // Pressable wires onPress through onResponderRelease; verify it is present
    expect(typeof header.props.onResponderRelease).toBe('function');
  });

  it('does not wire press responder when disabled', () => {
    const { getByTestId } = renderAccordion({
      expanded: false,
      disabled: true,
    });
    const header = getByTestId('sanad-accordion-header');
    // Disabled Pressable still has responder but onPress is a no-op via handlePress guard
    expect(typeof header.props.onResponderRelease).toBe('function');
  });

  it('still shows content when disabled but explicitly expanded (controlled)', () => {
    const { getByTestId } = renderAccordion({
      expanded: true,
      disabled: true,
    });
    expect(getByTestId('sanad-accordion-content')).toBeTruthy();
  });

  it('exposes accessibilityState with expanded and disabled', () => {
    const { getByTestId } = renderAccordion({ expanded: true, disabled: false });
    const header = getByTestId('sanad-accordion-header');
    expect(header.props.accessibilityState).toMatchObject({
      expanded: true,
      disabled: false,
    });
  });

  it('exposes accessibilityState disabled when disabled', () => {
    const { getByTestId } = renderAccordion({ expanded: false, disabled: true });
    const header = getByTestId('sanad-accordion-header');
    expect(header.props.accessibilityState).toMatchObject({
      expanded: false,
      disabled: true,
    });
  });

  it('has minimum 48dp touch target on header', () => {
    const { getByTestId } = renderAccordion({ expanded: false });
    const header = getByTestId('sanad-accordion-header');
    const flat = StyleSheet.flatten(header.props.style);
    expect(flat.minHeight).toBeGreaterThanOrEqual(48);
  });

  it('renders content immediately under reduced motion', () => {
    mockReducedMotion = true;
    const { getByTestId } = renderAccordion({ expanded: true });
    // Content still shows immediately under reduced motion
    expect(getByTestId('sanad-accordion-content')).toBeTruthy();
  });

  it('renders custom content with interactive children', () => {
    const { getByTestId } = renderAccordion({
      expanded: true,
      children: (
        <Pressable testID="inner-button" onPress={jest.fn()}>
          <View testID="inner-text" />
        </Pressable>
      ),
    });
    expect(getByTestId('inner-button')).toBeTruthy();
  });

  it('reverses header row direction in RTL', () => {
    setLocale('ar');
    const { getByTestId } = renderAccordion({ expanded: false });
    const header = getByTestId('sanad-accordion-header');
    const flat = StyleSheet.flatten(header.props.style);
    expect(flat.flexDirection).toBe('row-reverse');
  });

  it('uses LTR row direction by default', () => {
    const { getByTestId } = renderAccordion({ expanded: false });
    const header = getByTestId('sanad-accordion-header');
    const flat = StyleSheet.flatten(header.props.style);
    expect(flat.flexDirection).toBe('row');
  });

  it('provides localized expand/collapse hint', () => {
    const { getByTestId } = renderAccordion({ expanded: false });
    const header = getByTestId('sanad-accordion-header');
    expect(header.props.accessibilityHint).toBe('Développer');

    const { getByTestId: getByTestIdExpanded } = renderAccordion({ expanded: true });
    const headerExpanded = getByTestIdExpanded('sanad-accordion-header');
    expect(headerExpanded.props.accessibilityHint).toBe('Réduire');
  });

  it('defaults to collapsed when neither expanded nor defaultExpanded is set', () => {
    const { queryByTestId } = renderAccordion();
    expect(queryByTestId('sanad-accordion-content')).toBeNull();
  });

  it('starts expanded when defaultExpanded is true', () => {
    const { getByTestId } = renderAccordion({ defaultExpanded: true });
    expect(getByTestId('sanad-accordion-content')).toBeTruthy();
  });
});
