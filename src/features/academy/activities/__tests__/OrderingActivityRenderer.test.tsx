import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { setLocale } from '../../../../localization';
import type { OrderingActivity } from '../../activities';
import { OrderingActivityRenderer } from '../OrderingActivityRenderer';
import { createInitialOrderingOrder } from '../ordering-utils';

const ORDERING_ACTIVITY: OrderingActivity = {
  id: 'ordering-test',
  type: 'ordering',
  prompt: {
    fr: 'Ordonnez les étapes.',
    en: 'Order the steps.',
    ar: 'رتّب الخطوات.',
  },
  items: [
    { id: 'step-1', text: { fr: 'Étape 1', en: 'Step 1', ar: 'الخطوة 1' } },
    { id: 'step-2', text: { fr: 'Étape 2', en: 'Step 2', ar: 'الخطوة 2' } },
    { id: 'step-3', text: { fr: 'Étape 3', en: 'Step 3', ar: 'الخطوة 3' } },
  ],
  correctOrder: ['step-1', 'step-2', 'step-3'],
  hint: {
    fr: 'Commencez par l’étape 1.',
    en: 'Start with Step 1.',
    ar: 'ابدأ بالخطوة 1.',
  },
  feedback: {
    fr: 'Ordre clinique attendu.',
    en: 'Expected clinical sequence.',
    ar: 'التسلسل السريري المتوقع.',
  },
  retryPolicy: { allowRetry: true },
  status: 'published',
  review: {
    version: '1.0',
    publicationEvidence: [
      {
        category: 'technical',
        reviewerReference: 'SANAD-P1A-TEST',
        reviewedAt: '2026-04-01',
        contentVersion: '1.0',
        status: 'approved',
      },
    ],
  },
};

function renderOrdering(
  activity: OrderingActivity = ORDERING_ACTIVITY,
  props: {
    onSubmitted?: (correct: boolean, context?: { hintUsed?: boolean }) => void;
    onAttempt?: () => void;
    onHintUsed?: () => void;
    randomFn?: () => number;
  } = {},
) {
  return render(<OrderingActivityRenderer activity={activity} {...props} />);
}

describe('createInitialOrderingOrder', () => {
  it('never returns correctOrder when 2 or more distinct items exist, even with adversarial RNG', () => {
    const twoItems = ORDERING_ACTIVITY.items.slice(0, 2);
    const twoCorrect = ['step-1', 'step-2'];
    expect(createInitialOrderingOrder(twoItems, twoCorrect, () => 0.99)).not.toEqual(twoCorrect);
    expect(createInitialOrderingOrder(twoItems, twoCorrect, () => 0)).not.toEqual(twoCorrect);

    const threeItems = ORDERING_ACTIVITY.items;
    const threeCorrect = ['step-1', 'step-2', 'step-3'];
    for (const value of [0, 0.25, 0.5, 0.75, 0.99, Number.NaN, -5, 42]) {
      const initial = createInitialOrderingOrder(threeItems, threeCorrect, () => value);
      expect(initial).toHaveLength(3);
      expect([...initial].sort()).toEqual(['step-1', 'step-2', 'step-3']);
      expect(initial).not.toEqual(threeCorrect);
    }
  });

  it('preserves source pack immutability', () => {
    const itemsCopy = ORDERING_ACTIVITY.items.map((item) => Object.freeze({ ...item }));
    const frozenItems = Object.freeze(itemsCopy);
    const frozenCorrectOrder = Object.freeze([...ORDERING_ACTIVITY.correctOrder]);

    const result = createInitialOrderingOrder(frozenItems, frozenCorrectOrder, () => 0.99);
    expect(result).not.toEqual(frozenCorrectOrder);
    expect(frozenItems.map((item) => item.id)).toEqual(['step-1', 'step-2', 'step-3']);
  });

  it('handles empty, single-item, duplicate-id, and malformed correctOrder inputs safely', () => {
    expect(createInitialOrderingOrder([], ['step-1'])).toEqual([]);
    expect(createInitialOrderingOrder(undefined, ['step-1'])).toEqual([]);
    expect(createInitialOrderingOrder([ORDERING_ACTIVITY.items[0]], ['step-1'])).toEqual(['step-1']);

    const duplicates = [
      { id: 'same', text: { fr: 'A', en: 'A', ar: 'أ' } },
      { id: 'same', text: { fr: 'B', en: 'B', ar: 'ب' } },
    ];
    expect(createInitialOrderingOrder(duplicates, ['same', 'same'])).toEqual(['same', 'same']);

    const mismatched = createInitialOrderingOrder(ORDERING_ACTIVITY.items, ['unknown-id']);
    expect([...mismatched].sort()).toEqual(['step-1', 'step-2', 'step-3']);
  });
});

describe('OrderingActivityRenderer', () => {
  beforeEach(() => {
    setLocale('en');
  });

  it('does not start in correctOrder and remains stable across parent re-renders', () => {
    const onSubmitted = jest.fn();
    const view = renderOrdering(ORDERING_ACTIVITY, {
      onSubmitted,
      randomFn: () => 0.99,
    });

    const getOrder = () =>
      ['step-1', 'step-2', 'step-3'].sort((left, right) => {
        const upLeft = screen.getByTestId(`academy-order-up-ordering-test-${left}`).props.accessibilityState.disabled;
        const downLeft = screen.getByTestId(`academy-order-down-ordering-test-${left}`).props.accessibilityState.disabled;
        const upRight = screen.getByTestId(`academy-order-up-ordering-test-${right}`).props.accessibilityState.disabled;
        const downRight = screen.getByTestId(`academy-order-down-ordering-test-${right}`).props.accessibilityState.disabled;
        const rank = (upDisabled: boolean, downDisabled: boolean) => (upDisabled ? 0 : downDisabled ? 2 : 1);
        return rank(upLeft, downLeft) - rank(upRight, downRight);
      });

    const initialOrder = getOrder();
    expect(initialOrder).not.toEqual(['step-1', 'step-2', 'step-3']);

    // Re-render the same activity instance cleanly without resetting user order.
    view.rerender(
      <OrderingActivityRenderer
        activity={ORDERING_ACTIVITY}
        onSubmitted={onSubmitted}
        randomFn={() => 0.1}
      />,
    );
    expect(getOrder()).toEqual(initialOrder);

    fireEvent.press(screen.getByTestId('academy-activity-submit-ordering-test'));
    expect(onSubmitted).toHaveBeenCalledWith(false, { hintUsed: false });
  });

  it('supports retry reset to a non-solved order and resets optional hint tracking between attempts', () => {
    const onSubmitted = jest.fn();
    const onHintUsed = jest.fn();
    renderOrdering(ORDERING_ACTIVITY, {
      onSubmitted,
      onHintUsed,
      randomFn: () => 0.99,
    });

    // Move steps to ['step-1', 'step-2', 'step-3'] via move controls, while viewing optional hint.
    fireEvent.press(screen.getByTestId('academy-activity-hint-toggle-ordering-test'));
    expect(screen.getByTestId('academy-activity-hint-ordering-test')).toBeTruthy();
    expect(onHintUsed).toHaveBeenCalledTimes(1);

    while (!screen.getByTestId('academy-order-up-ordering-test-step-1').props.accessibilityState.disabled) {
      fireEvent.press(screen.getByTestId('academy-order-up-ordering-test-step-1'));
    }
    while (!screen.getByTestId('academy-order-down-ordering-test-step-3').props.accessibilityState.disabled) {
      fireEvent.press(screen.getByTestId('academy-order-down-ordering-test-step-3'));
    }

    fireEvent.press(screen.getByTestId('academy-activity-submit-ordering-test'));
    expect(onSubmitted).toHaveBeenNthCalledWith(1, true, { hintUsed: true });

    // Retry clears hint state and returns to a guaranteed non-solved order.
    fireEvent.press(screen.getByTestId('academy-activity-retry-ordering-test'));
    expect(screen.queryByTestId('academy-activity-hint-ordering-test')).toBeNull();
    fireEvent.press(screen.getByTestId('academy-activity-submit-ordering-test'));
    expect(onSubmitted).toHaveBeenNthCalledWith(2, false, { hintUsed: false });
  });
});
