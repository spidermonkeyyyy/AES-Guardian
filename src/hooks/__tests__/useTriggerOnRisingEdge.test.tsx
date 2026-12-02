import React from 'react';
import { Text } from 'react-native';
import { render } from '@testing-library/react-native';
import { useTriggerOnRisingEdge } from '../useTriggerOnRisingEdge';

interface HarnessProps {
  value: boolean;
  callback: () => void;
  revision?: number;
}

const Harness: React.FC<HarnessProps> = ({ value, callback, revision = 0 }) => {
  useTriggerOnRisingEdge(value, callback);
  return <Text testID="revision">{revision}</Text>;
};

describe('useTriggerOnRisingEdge', () => {
  it('fires once on false-to-true and ignores falling or repeated true values', () => {
    const callback = jest.fn();
    const screen = render(<Harness value={false} callback={callback} />);

    screen.rerender(<Harness value={true} callback={callback} />);
    expect(callback).toHaveBeenCalledTimes(1);

    screen.rerender(<Harness value={true} callback={callback} revision={1} />);
    screen.rerender(<Harness value={false} callback={callback} />);
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('does not fire on an initially true value', () => {
    const callback = jest.fn();
    render(<Harness value={true} callback={callback} />);
    expect(callback).not.toHaveBeenCalled();
  });

  it('fires once for each separate rising edge', () => {
    const callback = jest.fn();
    const screen = render(<Harness value={false} callback={callback} />);

    screen.rerender(<Harness value={true} callback={callback} />);
    screen.rerender(<Harness value={false} callback={callback} />);
    screen.rerender(<Harness value={true} callback={callback} />);

    expect(callback).toHaveBeenCalledTimes(2);
  });

  it('uses the latest callback and does not fire on callback-only rerenders', () => {
    const originalCallback = jest.fn();
    const latestCallback = jest.fn();
    const screen = render(<Harness value={false} callback={originalCallback} />);

    screen.rerender(<Harness value={false} callback={latestCallback} revision={1} />);
    expect(originalCallback).not.toHaveBeenCalled();
    expect(latestCallback).not.toHaveBeenCalled();

    screen.rerender(<Harness value={true} callback={latestCallback} />);
    expect(originalCallback).not.toHaveBeenCalled();
    expect(latestCallback).toHaveBeenCalledTimes(1);

    screen.rerender(<Harness value={true} callback={latestCallback} revision={2} />);
    expect(latestCallback).toHaveBeenCalledTimes(1);
  });
});
