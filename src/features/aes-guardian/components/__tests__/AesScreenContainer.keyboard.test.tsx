import React from 'react';
import { render } from '@testing-library/react-native';
import { ScrollView } from 'react-native';
import { AesScreenContainer } from '../AesScreenContainer';

describe('AesScreenContainer keyboard integration', () => {
  it('uses keyboard-aware scrolling with drag dismissal and persistent taps when opted in', () => {
    const { getByTestId } = render(
      <AesScreenContainer scrollable keyboardAware testID="keyboard-container-test">
        <></>
      </AesScreenContainer>,
    );

    const scrollView = getByTestId('keyboard-aware-scroll-view');
    expect(scrollView.props.keyboardDismissMode).toBe('on-drag');
    expect(scrollView.props.keyboardShouldPersistTaps).toBe('handled');
  });

  it('keeps predictable drag dismissal and taps in regular scroll mode', () => {
    const screen = render(
      <AesScreenContainer scrollable testID="regular-scroll-test">
        <></>
      </AesScreenContainer>,
    );

    const scrollView = screen.UNSAFE_getByType(ScrollView);
    expect(scrollView.props.keyboardDismissMode).toBe('on-drag');
    expect(scrollView.props.keyboardShouldPersistTaps).toBe('handled');
  });
});
