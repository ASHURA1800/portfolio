import { adminFetch } from './admin-fetch';

export type Orderable = { id: string; order_index: number };

/** Return a copy sorted by order_index. */
export function sortedByOrder<T extends Orderable>(items: T[]): T[] {
  return [...items].sort((a, b) => a.order_index - b.order_index);
}

/**
 * Pure helper: swap two adjacent entries in display order and reassign
 * sequential order_index values. Returns null when the move is out of bounds.
 */
export function computeMovedOrder<T extends Orderable>(
  items: T[],
  index: number,
  direction: -1 | 1
): T[] | null {
  const target = index + direction;
  if (index < 0 || index >= items.length || target < 0 || target >= items.length) return null;
  const next = [...items];
  [next[index], next[target]] = [next[target], next[index]];
  return next.map((item, i) => ({ ...item, order_index: i }));
}

/** Persist a move up/down: only changed rows are PATCHed to `${baseUrl}/${id}`. */
export async function moveItemUpDown<T extends Orderable>(
  items: T[],
  index: number,
  direction: -1 | 1,
  baseUrl: string
): Promise<T[] | null> {
  const next = computeMovedOrder(items, index, direction);
  if (!next) return null;
  const before = new Map(items.map((item) => [item.id, item.order_index]));
  const changed = next.filter((item) => before.get(item.id) !== item.order_index);

  await Promise.all(
    changed.map(async (item) => {
      const res = await adminFetch(`${baseUrl}/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_index: item.order_index }),
      });
      if (!res.ok) throw new Error('Reorder failed');
    })
  );

  return next;
}
