import type { OrderingActivity } from '../activities';
import { isCorrectOrdering } from './activity-utils';

/**
 * Generates an initial item-ID permutation for ordering activities without
 * mutating the source pack. Whenever 2+ items have at least two distinct IDs,
 * the returned order is guaranteed not to start in `correctOrder`.
 */
export function createInitialOrderingOrder(
  items: readonly OrderingActivity['items'][number][] | null | undefined,
  correctOrder: readonly string[] | null | undefined,
  randomFn: () => number = Math.random,
): string[] {
  if (!Array.isArray(items) || items.length === 0) return [];

  const shuffled = items.map((item) => item.id);
  if (shuffled.length < 2) return shuffled;

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const raw = randomFn();
    const bounded = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), 0.999999999999) : 0;
    const targetIndex = Math.floor(bounded * (index + 1));
    [shuffled[index], shuffled[targetIndex]] = [shuffled[targetIndex], shuffled[index]];
  }

  const targetOrder = Array.isArray(correctOrder) ? [...correctOrder] : [];
  if (isCorrectOrdering(shuffled, targetOrder)) {
    for (let index = 0; index < shuffled.length - 1; index += 1) {
      const nextIndex = shuffled.findIndex((id, candidateIndex) => candidateIndex > index && id !== shuffled[index]);
      if (nextIndex >= 0) {
        [shuffled[index], shuffled[nextIndex]] = [shuffled[nextIndex], shuffled[index]];
        break;
      }
    }
  }

  return shuffled;
}
