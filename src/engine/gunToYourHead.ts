import { buildWeightedMixedDeck, shuffleArray } from './deckMixer';
import type { BilingualText } from './spillOrThrill';

export type GunCategory =
  | 'friends'
  | 'couples'
  | 'politics'
  | 'extreme'
  | 'gooey'
  | 'freaky';

export type GunIntensity = 1 | 2 | 3 | 4 | 5;

export interface GunCard {
  id: string;
  tags: GunCategory[];
  intensity: GunIntensity;
  isInsanity?: boolean;
  optionA: BilingualText;
  optionB: BilingualText;
}

export interface GunSessionConfig {
  players: string[];
  categories: GunCategory[];
  gunEnabled: boolean;
  rounds?: number;
  insanityEnabled: boolean;
  cards: readonly GunCard[];
}

export interface GunSessionState {
  players: string[];
  aliveIndices: number[];
  categories: GunCategory[];
  gunEnabled: boolean;
  totalRounds: number;
  currentRound: number;
  currentPlayerIndex: number;
  pool: GunCard[];
  usedIds: string[];
  currentVotes: Record<number, 'A' | 'B'>;
  endedBySurvivor: boolean;
  finished: boolean;
}

export function toggleGunCategory(
  current: readonly GunCategory[],
  target: GunCategory,
): { categories: GunCategory[]; blockedReason?: 'requires_extreme' } {
  const set = new Set(current);
  const isAdding = !set.has(target);

  if (isAdding && (target === 'gooey' || target === 'freaky') && !set.has('extreme')) {
    return { categories: [...current], blockedReason: 'requires_extreme' };
  }

  if (isAdding) {
    set.add(target);
  } else {
    set.delete(target);
    if (target === 'extreme') {
      set.delete('gooey');
      set.delete('freaky');
    }
  }

  return { categories: Array.from(set) };
}

/**
 * Strict Subset Moral Brake:
 * A card only passes if EVERY tag on the card is enabled, and insanity cards
 * only pass when global insanityEnabled is true.
 */
export function filterGunCards(
  cards: readonly GunCard[],
  enabledCategories: readonly GunCategory[],
  insanityEnabled: boolean,
): GunCard[] {
  const enabled = new Set(enabledCategories);
  return cards.filter(
    (card) =>
      (!card.isInsanity || insanityEnabled) &&
      card.tags.length > 0 &&
      card.tags.every((t) => enabled.has(t)),
  );
}

export function createGunSession(config: GunSessionConfig): GunSessionState {
  const players = config.players.length >= 2 ? config.players : ['Player 1', 'Player 2'];
  const allowed = filterGunCards(config.cards, config.categories, config.insanityEnabled);

  // Universal 60/40 balance: 60% higher-intensity/specialist tags, 40% base tags
  const highOrSpec = allowed.filter(
    (c) =>
      c.intensity >= 3 ||
      c.tags.includes('extreme') ||
      c.tags.includes('gooey') ||
      c.tags.includes('freaky') ||
      c.isInsanity,
  );
  const base = allowed.filter((c) => !highOrSpec.includes(c));
  const pool =
    highOrSpec.length > 0 && base.length > 0
      ? buildWeightedMixedDeck({ primary: highOrSpec, carryover: base, primaryRatio: 0.6 })
      : shuffleArray(allowed);

  return {
    players,
    aliveIndices: players.map((_, i) => i),
    categories: [...config.categories],
    gunEnabled: config.gunEnabled,
    totalRounds: config.rounds ?? 7,
    currentRound: 1,
    currentPlayerIndex: 0,
    pool,
    usedIds: [],
    currentVotes: {},
    endedBySurvivor: false,
    finished: false,
  };
}

/**
 * Escalation Curve:
 * Round 1-2 prefers intensity 1-2, Round 3-4 prefers 2-4, Round 5+ prefers 3-5.
 */
export function drawGunCard(state: GunSessionState): {
  card: GunCard;
  nextState: GunSessionState;
} {
  const used = new Set(state.usedIds);
  let unused = state.pool.filter((c) => !used.has(c.id));
  let nextUsed = state.usedIds;
  if (unused.length === 0) {
    unused = state.pool;
    nextUsed = [];
  }

  const minI = state.currentRound <= 2 ? 1 : state.currentRound <= 4 ? 2 : 3;
  const maxI = state.currentRound <= 2 ? 3 : state.currentRound <= 4 ? 4 : 5;

  const tiered = unused.filter((c) => c.intensity >= minI && c.intensity <= maxI);
  const picked = (tiered.length > 0 ? tiered[0] : unused[0])!;

  return {
    card: picked,
    nextState: {
      ...state,
      usedIds: [...nextUsed, picked.id],
      currentVotes: {},
    },
  };
}

export function castGunVote(
  state: GunSessionState,
  playerIndex: number,
  choice: 'A' | 'B',
): GunSessionState {
  return {
    ...state,
    currentVotes: {
      ...state.currentVotes,
      [playerIndex]: choice,
    },
  };
}

export function canAdvanceGunVotes(state: GunSessionState): boolean {
  const required = Math.max(1, Math.ceil(state.aliveIndices.length / 2));
  return Object.keys(state.currentVotes).length >= required;
}

export function pullGunTrigger(state: GunSessionState): GunSessionState {
  const remaining = state.aliveIndices.filter((idx) => idx !== state.currentPlayerIndex);
  if (remaining.length <= 1) {
    return {
      ...state,
      aliveIndices: remaining,
      endedBySurvivor: true,
      finished: true,
    };
  }

  // Find next alive player after currentPlayerIndex
  const nextAlive = remaining.find((idx) => idx > state.currentPlayerIndex);
  if (nextAlive !== undefined) {
    return {
      ...state,
      aliveIndices: remaining,
      currentPlayerIndex: nextAlive,
      currentVotes: {},
    };
  }

  const nextRound = state.currentRound + 1;
  if (nextRound > state.totalRounds) {
    return {
      ...state,
      aliveIndices: remaining,
      finished: true,
    };
  }

  return {
    ...state,
    aliveIndices: remaining,
    currentRound: nextRound,
    currentPlayerIndex: remaining[0]!,
    currentVotes: {},
  };
}

export function advanceGunTurn(state: GunSessionState): GunSessionState {
  const pos = state.aliveIndices.indexOf(state.currentPlayerIndex);
  if (pos >= 0 && pos + 1 < state.aliveIndices.length) {
    return {
      ...state,
      currentPlayerIndex: state.aliveIndices[pos + 1]!,
      currentVotes: {},
    };
  }

  const nextRound = state.currentRound + 1;
  if (nextRound > state.totalRounds) {
    return {
      ...state,
      finished: true,
    };
  }

  return {
    ...state,
    currentRound: nextRound,
    currentPlayerIndex: state.aliveIndices[0] ?? 0,
    currentVotes: {},
  };
}
