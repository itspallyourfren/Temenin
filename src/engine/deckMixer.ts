export function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i]!;
    arr[i] = arr[j]!;
    arr[j] = tmp;
  }
  return arr;
}

export interface WeightedMixOptions<T extends { id: string }> {
  primary: readonly T[];
  carryover: readonly T[];
  /** Default 0.60 (60% primary, 40% carryover), clamped so carryover stays in 40-60% when possible */
  primaryRatio?: number;
  targetCount?: number;
}

/**
 * Universal Carryover Deck Mixer:
 * Blends ~60% primary context cards with ~40% carryover cards (adaptive 40-60% carryover window)
 * without duplicating card IDs.
 */
export function buildWeightedMixedDeck<T extends { id: string }>({
  primary,
  carryover,
  primaryRatio = 0.6,
  targetCount,
}: WeightedMixOptions<T>): T[] {
  const pShuffled = shuffleArray(primary);
  const cShuffled = shuffleArray(carryover);

  if (cShuffled.length === 0) return pShuffled;
  if (pShuffled.length === 0) return cShuffled;

  const clampedPrimaryRatio = Math.max(0, Math.min(1, primaryRatio));
  const maxPossible = pShuffled.length + cShuffled.length;

  let wantPrimary: number;
  let wantCarryover: number;

  if (targetCount !== undefined) {
    const total = Math.min(targetCount, maxPossible);
    wantPrimary = Math.round(total * clampedPrimaryRatio);
    wantCarryover = total - wantPrimary;

    if (wantPrimary > pShuffled.length) {
      wantPrimary = pShuffled.length;
      wantCarryover = Math.min(total - wantPrimary, cShuffled.length);
    } else if (wantCarryover > cShuffled.length) {
      wantCarryover = cShuffled.length;
      wantPrimary = Math.min(total - wantCarryover, pShuffled.length);
    }
  } else {
    if (clampedPrimaryRatio >= 1) return pShuffled;
    if (clampedPrimaryRatio <= 0) return cShuffled;
    wantPrimary = pShuffled.length;
    wantCarryover = Math.min(
      cShuffled.length,
      Math.round(wantPrimary * ((1 - clampedPrimaryRatio) / clampedPrimaryRatio)),
    );
  }

  const seen = new Set<string>();
  const combined: T[] = [];

  for (const item of pShuffled.slice(0, wantPrimary)) {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      combined.push(item);
    }
  }
  for (const item of cShuffled.slice(0, wantCarryover)) {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      combined.push(item);
    }
  }

  return shuffleArray(combined);
}
