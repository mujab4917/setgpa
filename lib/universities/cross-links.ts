import { getRegion, REGION_ORDER } from "@/lib/regions";

/** The few fields the cross-link picker needs, so it is easy to test. */
export interface CrossLinkItem {
  id: string;
  citySlug: string;
  name: string;
}

/** Stable order: by region (Punjab, Sindh, ...), then city, then name. */
function stableOrder<T extends CrossLinkItem>(all: readonly T[]): T[] {
  const regionRank = (citySlug: string) => REGION_ORDER.indexOf(getRegion(citySlug));
  return [...all].sort(
    (a, b) =>
      regionRank(a.citySlug) - regionRank(b.citySlug) ||
      a.citySlug.localeCompare(b.citySlug) ||
      a.name.localeCompare(b.name),
  );
}

/**
 * Universities in OTHER cities for a university page to link to.
 *
 * The universities sit in one fixed order and each page links to `count` of
 * them spaced evenly round that order (every N / (count + 1) places, wrapping
 * at the end). Moving by a fixed step is a one-to-one mapping, so every
 * university receives the same number of these links, however big or small
 * its city is. (Linking to "the next few" instead piles every link onto the
 * first universities of the next big city and leaves the rest with none.)
 *
 * A pick in the page's own city is skipped (the page already lists those), by
 * moving on to the next university. The result is the same on every build
 * unless a university is added or removed.
 */
export function pickCrossLinks<T extends CrossLinkItem>(
  all: readonly T[],
  currentId: string,
  count = 6,
): T[] {
  const ordered = stableOrder(all);
  const total = ordered.length;
  const start = ordered.findIndex((item) => item.id === currentId);
  if (start === -1) return [];

  const current = ordered[start];
  const step = Math.max(1, Math.floor(total / (count + 1)));
  const picked: T[] = [];
  const used = new Set<string>([current.id]);

  for (let k = 1; k <= count; k += 1) {
    let index = (start + k * step) % total;
    // Skip the own city and anything already chosen; give up after one lap.
    for (let tries = 0; tries < total; tries += 1) {
      const candidate = ordered[index];
      if (candidate.citySlug !== current.citySlug && !used.has(candidate.id)) {
        picked.push(candidate);
        used.add(candidate.id);
        break;
      }
      index = (index + 1) % total;
    }
  }
  return picked;
}
