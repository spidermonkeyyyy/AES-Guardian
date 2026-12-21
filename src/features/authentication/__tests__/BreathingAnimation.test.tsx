import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { ThemeProvider } from '../../../theme/ThemeContext';
import { BreathingAnimation } from '../widgets/BreathingAnimation';
import { SanadLogo } from '../../../components';

let mockReducedMotion = false;

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.useReducedMotion = () => mockReducedMotion;
  return Reanimated;
});

describe('BreathingAnimation', () => {
  afterEach(() => {
    mockReducedMotion = false;
  });

  it('renders the logo in normal motion mode', () => {
    render(
      <ThemeProvider>
        <BreathingAnimation size={120} />
      </ThemeProvider>
    );
    expect(screen.UNSAFE_getAllByType(SanadLogo).length).toBeGreaterThan(0);
  });

  it('renders a static fallback when reduced motion is active', () => {
    mockReducedMotion = true;
    render(
      <ThemeProvider>
        <BreathingAnimation size={120} />
      </ThemeProvider>
    );
    expect(screen.UNSAFE_getAllByType(SanadLogo).length).toBeGreaterThan(0);
  });

  it('renders consistently when the reduced-motion preference is toggled', () => {
    const { rerender } = render(
      <ThemeProvider>
        <BreathingAnimation size={120} />
      </ThemeProvider>
    );
    expect(screen.UNSAFE_getAllByType(SanadLogo).length).toBeGreaterThan(0);

    mockReducedMotion = true;
    rerender(
      <ThemeProvider>
        <BreathingAnimation size={120} />
      </ThemeProvider>
    );
    expect(screen.UNSAFE_getAllByType(SanadLogo).length).toBeGreaterThan(0);

    mockReducedMotion = false;
    rerender(
      <ThemeProvider>
        <BreathingAnimation size={120} />
      </ThemeProvider>
    );
    expect(screen.UNSAFE_getAllByType(SanadLogo).length).toBeGreaterThan(0);
  });
});
