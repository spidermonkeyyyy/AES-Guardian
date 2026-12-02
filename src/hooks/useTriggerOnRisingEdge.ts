import { useEffect, useRef } from 'react';

export function useTriggerOnRisingEdge(
  value: boolean,
  callback: () => void,
): void {
  const previousValue = useRef(value);
  const latestCallback = useRef(callback);
  latestCallback.current = callback;

  useEffect(() => {
    if (!previousValue.current && value) {
      latestCallback.current();
    }
    previousValue.current = value;
  }, [value]);
}
