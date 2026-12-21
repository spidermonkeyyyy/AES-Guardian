import React from 'react';
import { StyleSheet, View } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';
import { ThemeProvider } from '../../theme/ThemeContext';
import { setLocale } from '../../localization';
import { SanadChipGroup, type SanadChipOption } from '../SanadChipGroup';

let mockReducedMotion = false;

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.createAnimatedComponent = (component: React.ComponentType) => component;
  Reanimated.useReducedMotion = () => mockReducedMotion;
  return Reanimated;
});

const makeOptions = (overrides?: SanadChipOption[]): SanadChipOption[] => [
  { value: 'all', label: 'Toutes' },
  { value: 'draft', label: 'Brouillons' },
  { value: 'submitted', label: 'Soumises' },
  { value: 'under_review', label: 'En révision' },
  { value: 'closed', label: 'Clôturées' },
  ...(overrides ?? []),
];

function renderChipGroup(
  props: Partial<React.ComponentProps<typeof SanadChipGroup>> = {},
) {
  const defaultOptions = makeOptions();
  return render(
    <ThemeProvider>
      <SanadChipGroup
        mode="single"
        value="all"
        onValueChange={jest.fn()}
        options={defaultOptions}
        testID="filter-chip-bar"
        {...props}
      />
    </ThemeProvider>,
  );
}

describe('SanadChipGroup', () => {
  beforeEach(() => {
    mockReducedMotion = false;
    setLocale('fr');
  });

  it('renders all options as chips', () => {
    const { getByText, getByTestId } = renderChipGroup();
    expect(getByText('Toutes')).toBeTruthy();
    expect(getByText('Brouillons')).toBeTruthy();
    expect(getByText('Soumises')).toBeTruthy();
    expect(getByText('En révision')).toBeTruthy();
    expect(getByText('Clôturées')).toBeTruthy();
    expect(getByTestId('filter-chip-bar')).toBeTruthy();
    expect(getByTestId('filter-chip-bar-all')).toBeTruthy();
    expect(getByTestId('filter-chip-bar-draft')).toBeTruthy();
  });

  it('exposes accessibilityState with selected and disabled on each chip', () => {
    const screen = renderChipGroup({
      value: 'draft',
    });
    const selected = screen.getByTestId('filter-chip-bar-draft');
    expect(selected.props.accessibilityState.selected).toBe(true);
    expect(selected.props.accessibilityState.disabled).toBe(false);
    const unselected = screen.getByTestId('filter-chip-bar-all');
    expect(unselected.props.accessibilityState.selected).toBe(false);
    expect(unselected.props.accessibilityState.disabled).toBe(false);
  });

  it('marks disabled chips with accessibilityState.disabled', () => {
    const screen = renderChipGroup({
      options: [
        { value: 'all', label: 'Toutes', disabled: true },
        { value: 'draft', label: 'Brouillons' },
      ],
      value: 'draft',
    });
    const disabledChip = screen.getByTestId('filter-chip-bar-all');
    expect(disabledChip.props.accessibilityState.disabled).toBe(true);
  });

  it('calls onValueChange with the selected value in single mode', () => {
    const onValueChange = jest.fn();
    const screen = renderChipGroup({
      mode: 'single',
      value: 'all',
      onValueChange,
    });
    fireEvent.press(screen.getByTestId('filter-chip-bar-submitted'));
    expect(onValueChange).toHaveBeenCalledWith('submitted');
  });

  it('supports multiple selection mode', () => {
    const onValueChange = jest.fn();
    const screen = renderChipGroup({
      mode: 'multiple',
      value: ['all'],
      onValueChange,
    });
    fireEvent.press(screen.getByTestId('filter-chip-bar-draft'));
    expect(onValueChange).toHaveBeenCalledWith(['all', 'draft']);
    // Re-render with the new controlled value
    screen.rerender(
      <ThemeProvider>
        <SanadChipGroup
          mode="multiple"
          value={['all', 'draft']}
          onValueChange={onValueChange}
          options={makeOptions()}
          testID="filter-chip-bar"
        />
      </ThemeProvider>,
    );
    fireEvent.press(screen.getByTestId('filter-chip-bar-all'));
    expect(onValueChange).toHaveBeenCalledWith(['draft']);
  });

  it('does not call onValueChange when group is disabled', () => {
    const onValueChange = jest.fn();
    const screen = renderChipGroup({
      disabled: true,
      onValueChange,
    });
    fireEvent.press(screen.getByTestId('filter-chip-bar-draft'));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('applies selected styling to the active chip', () => {
    const screen = renderChipGroup({
      value: 'draft',
    });
    const selected = screen.getByTestId('filter-chip-bar-draft');
    const selectedFlat = StyleSheet.flatten(selected.props.style);
    const unselected = screen.getByTestId('filter-chip-bar-all');
    const unselectedFlat = StyleSheet.flatten(unselected.props.style);
    // Selected chip differs from unselected chip (primary vs card background)
    expect(selectedFlat.backgroundColor).not.toEqual(unselectedFlat.backgroundColor);
    expect(selectedFlat.borderColor).not.toEqual(unselectedFlat.borderColor);
  });

  it('provides accessible label for icon-only chips', () => {
    const screen = renderChipGroup({
      options: [
        { value: 'icon-only', label: '', icon: <View testID="chip-icon" /> },
      ],
      value: 'icon-only',
    });
    const chip = screen.getByTestId('filter-chip-bar-icon-only');
    expect(chip.props.accessibilityLabel).toBe('icon-only');
  });

  it('reverses row direction in RTL', () => {
    setLocale('ar');
    const screen = renderChipGroup();
    const container = screen.getByTestId('filter-chip-bar');
    const contentStyle = StyleSheet.flatten(container.props.contentContainerStyle);
    expect(contentStyle.flexDirection).toBe('row-reverse');
  });

  it('uses LTR row direction by default', () => {
    const screen = renderChipGroup();
    const container = screen.getByTestId('filter-chip-bar');
    const contentStyle = StyleSheet.flatten(container.props.contentContainerStyle);
    expect(contentStyle.flexDirection).toBe('row');
  });

  it('has minimum 48dp touch target on each chip', () => {
    const screen = renderChipGroup();
    const chip = screen.getByTestId('filter-chip-bar-all');
    const flat = StyleSheet.flatten(chip.props.style);
    expect(flat.minHeight).toBeGreaterThanOrEqual(48);
  });

  it('renders custom content with interactive children', () => {
    const screen = renderChipGroup({
      options: [
        {
          value: 'custom',
          label: 'Custom',
          icon: <View testID="chip-leading-icon" />,
        },
      ],
      value: 'custom',
    });
    expect(screen.getByTestId('chip-leading-icon')).toBeTruthy();
  });

  it('renders empty options gracefully', () => {
    const screen = renderChipGroup({
      options: [],
      value: 'all',
    });
    expect(screen.getByTestId('filter-chip-bar')).toBeTruthy();
  });
});
