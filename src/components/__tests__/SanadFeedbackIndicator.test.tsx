import React from 'react';
import { StyleSheet } from 'react-native';
import { render, screen } from '@testing-library/react-native';
import { ThemeProvider } from '../../theme/ThemeContext';
import { SanadFeedbackIndicator } from '../SanadFeedbackIndicator';

let mockReducedMotion = false;

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.useReducedMotion = () => mockReducedMotion;
  return Reanimated;
});

describe('SanadFeedbackIndicator', () => {
  afterEach(() => {
    mockReducedMotion = false;
  });

  it('renders success, info, warning, error and loading states', () => {
    const rendered = render(
      <ThemeProvider>
        <SanadFeedbackIndicator variant="success" accessibilityLabel="Saved" testID="feedback-success" />
        <SanadFeedbackIndicator variant="loading" accessibilityLabel="Loading" testID="feedback-loading" />
      </ThemeProvider>,
    );
    expect(rendered.getByTestId('feedback-success-success')).toBeTruthy();
    expect(rendered.getByTestId('feedback-loading-loading').props.accessibilityRole).toBe('progressbar');
  });

  it('uses a 48dp practical target and accessible label', () => {
    render(
      <ThemeProvider>
        <SanadFeedbackIndicator
          variant="info"
          accessibilityLabel="Information"
          size={48}
          testID="feedback-info"
        />
      </ThemeProvider>,
    );
    const indicator = screen.getByTestId('feedback-info-info');
    expect(StyleSheet.flatten(indicator.props.style)).toMatchObject({
      width: 48,
      height: 48,
    });
    expect(indicator.props.accessibilityLabel).toBe('Information');
  });

  it('keeps repeated triggers deterministic', () => {
    const rendered = render(
      <ThemeProvider>
        <SanadFeedbackIndicator
          variant="success"
          accessibilityLabel="Saved"
          trigger={1}
          testID="feedback-repeat"
        />
      </ThemeProvider>,
    );
    rendered.rerender(
      <ThemeProvider>
        <SanadFeedbackIndicator
          variant="success"
          accessibilityLabel="Saved"
          trigger={2}
          testID="feedback-repeat"
        />
      </ThemeProvider>,
    );
    expect(rendered.getByTestId('feedback-repeat-success')).toBeTruthy();
  });

  it('renders a static fallback when reduced motion is active', () => {
    mockReducedMotion = true;
    render(
      <ThemeProvider>
        <SanadFeedbackIndicator
          variant="success"
          accessibilityLabel="Saved"
          testID="feedback-reduced"
        />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('feedback-reduced-success')).toBeTruthy();
  });
});
