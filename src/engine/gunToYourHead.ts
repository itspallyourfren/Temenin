import { shuffleArray } from './deckMixer';
import type { BilingualText } from './spillOrThrill';

export type GunOptionalCategory =
  | 'friends'
  | 'couples'
  | 'politics'
  | 'scary'
  | 'extreme'
  | 'gooey'
  | 'freaky';

export type GunCategory = 'random' | GunOptionalCategory;

export const GUN_OPTIONAL_CATEGORIES: readonly GunOptionalCategory[] = [
  'friends',
  'couples',
  'politics',
  'scary',
  'extreme',
  'gooey',
  'freaky',
];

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
  randomTurnOrder?: boolean;
  cards: readonly GunCard[];
}

export interface GunSessionState {
  players: string[];
  aliveIndices: number[];
  categories: GunCategory[];
  gunEnabled: boolean;
  insanityEnabled: boolean;
  totalRounds: number;
  currentRound: number;
  currentPlayerIndex: number;
  randomTurnOrder: boolean;
  turnOrder: number[];
  turnPosition: number;
  pool: GunCard[];
  usedIds: string[];
  currentVotes: Record<number, 'A' | 'B'>;
  endedBySurvivor: boolean;
  finished: boolean;
}

export function toggleGunCategory(
  current: readonly GunOptionalCategory[],
  target: GunOptionalCategory,
): { categories: GunOptionalCategory[]; blockedReason?: 'requires_extreme' } {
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
 * 'random' is always enabled as the default base pool.
 * Any card only passes if EVERY tag on the card is enabled, and insanity cards
 * only pass when global insanityEnabled is true.
 */
export function filterGunCards(
  cards: readonly GunCard[],
  enabledCategories: readonly GunCategory[],
  insanityEnabled: boolean,
): GunCard[] {
  const enabled = new Set<GunCategory>(['random', ...enabledCategories]);
  return cards.filter(
    (card) =>
      (!card.isInsanity || insanityEnabled) &&
      card.tags.length > 0 &&
      card.tags.every((t) => enabled.has(t)),
  );
}

const CATEGORY_SPECIFICITY: readonly GunOptionalCategory[] = [
  'gooey',
  'freaky',
  'scary',
  'friends',
  'couples',
  'politics',
  'extreme',
];

function buildBalancedOptionalCards(
  regularOptionalCards: readonly GunCard[],
  activeOptionals: readonly GunOptionalCategory[],
): GunCard[] {
  const buckets = new Map<GunOptionalCategory, GunCard[]>();
  for (const cat of activeOptionals) {
    buckets.set(cat, []);
  }

  for (const card of regularOptionalCards) {
    const primaryTag =
      CATEGORY_SPECIFICITY.find((t) => activeOptionals.includes(t) && card.tags.includes(t)) ??
      activeOptionals.find((t) => card.tags.includes(t));
    if (primaryTag) {
      buckets.get(primaryTag)!.push(card);
    }
  }

  const nonEmpty = Array.from(buckets.values()).filter((b) => b.length > 0);
  if (nonEmpty.length === 0) return [];
  if (nonEmpty.length === 1) return shuffleArray(nonEmpty[0]!);

  const perBucket = Math.min(...nonEmpty.map((b) => b.length));
  const balanced: GunCard[] = [];
  for (const bucket of nonEmpty) {
    balanced.push(...shuffleArray(bucket).slice(0, perBucket));
  }
  return shuffleArray(balanced);
}

export function buildGunPool(
  cards: readonly GunCard[],
  categories: readonly GunCategory[],
  insanityEnabled: boolean,
): GunCard[] {
  const allowed = filterGunCards(cards, categories, insanityEnabled);
  const activeOptionals = categories.filter((c): c is GunOptionalCategory => c !== 'random');

  if (activeOptionals.length === 0) {
    if (!insanityEnabled) return shuffleArray(allowed);
    const ins = shuffleArray(allowed.filter((c) => c.isInsanity));
    const reg = shuffleArray(allowed.filter((c) => !c.isInsanity));
    return [...ins, ...reg];
  }

  const randomCards = allowed.filter(
    (c) => !c.isInsanity && c.tags.every((t) => t === 'random'),
  );
  const insanityPriorityCards = insanityEnabled
    ? allowed.filter((c) => c.isInsanity)
    : [];
  const regularOptionalCards = allowed.filter(
    (c) => !c.isInsanity && c.tags.some((t) => t !== 'random'),
  );

  const balancedRegular = buildBalancedOptionalCards(regularOptionalCards, activeOptionals);

  if (insanityEnabled && insanityPriorityCards.length > 0) {
    // When Insanity is active, prioritize insanity cards and press random to 0%
    return [...shuffleArray(insanityPriorityCards), ...balancedRegular];
  }

  // Random carryover capped at max 10% of total pool
  const maxRandom = Math.min(randomCards.length, Math.floor(balancedRegular.length / 9));
  const selectedRandom = maxRandom > 0 ? shuffleArray(randomCards).slice(0, maxRandom) : [];
  return shuffleArray([...balancedRegular, ...selectedRandom]);
}

export function createGunSession(config: GunSessionConfig): GunSessionState {
  const players = config.players.length >= 2 ? config.players : ['Player 1', 'Player 2'];
  const aliveIndices = players.map((_, i) => i);
  const randomTurnOrder = Boolean(config.randomTurnOrder);
  const turnOrder = randomTurnOrder ? shuffleArray(aliveIndices) : [...aliveIndices];
  const pool = buildGunPool(config.cards, config.categories, config.insanityEnabled);

  return {
    players,
    aliveIndices,
    categories: [...config.categories],
    gunEnabled: config.gunEnabled,
    insanityEnabled: config.insanityEnabled,
    totalRounds: config.rounds ?? 7,
    currentRound: 1,
    currentPlayerIndex: turnOrder[0] ?? 0,
    randomTurnOrder,
    turnOrder,
    turnPosition: 0,
    pool,
    usedIds: [],
    currentVotes: {},
    endedBySurvivor: false,
    finished: false,
  };
}

/**
 * Escalation Curve:
 * Round 1-2 prefers intensity 1-3, Round 3-4 prefers 2-4, Round 5+ prefers 3-5.
 * When insanityEnabled is true, insanity cards are eligible in every round.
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

  const tiered = unused.filter(
    (c) => (state.insanityEnabled && c.isInsanity) || (c.intensity >= minI && c.intensity <= maxI),
  );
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
      turnOrder: remaining,
      turnPosition: 0,
      endedBySurvivor: true,
      finished: true,
    };
  }

  const currentOrder = state.turnOrder?.length ? state.turnOrder : state.aliveIndices;
  const currentPos = state.turnPosition ?? currentOrder.indexOf(state.currentPlayerIndex);
  const nextOrder = currentOrder.filter((idx) => idx !== state.currentPlayerIndex);

  if (currentPos >= 0 && currentPos < nextOrder.length) {
    return {
      ...state,
      aliveIndices: remaining,
      turnOrder: nextOrder,
      turnPosition: currentPos,
      currentPlayerIndex: nextOrder[currentPos]!,
      currentVotes: {},
    };
  }

  const nextRound = state.currentRound + 1;
  if (nextRound > state.totalRounds) {
    return {
      ...state,
      aliveIndices: remaining,
      turnOrder: nextOrder,
      finished: true,
    };
  }

  const freshOrder = state.randomTurnOrder ? shuffleArray(remaining) : [...remaining];
  return {
    ...state,
    aliveIndices: remaining,
    currentRound: nextRound,
    turnOrder: freshOrder,
    turnPosition: 0,
    currentPlayerIndex: freshOrder[0]!,
    currentVotes: {},
  };
}

export function advanceGunTurn(state: GunSessionState): GunSessionState {
  const order = state.turnOrder?.length ? state.turnOrder : state.aliveIndices;
  const pos = state.turnPosition ?? order.indexOf(state.currentPlayerIndex);
  if (pos >= 0 && pos + 1 < order.length) {
    const nextPos = pos + 1;
    return {
      ...state,
      turnOrder: order,
      turnPosition: nextPos,
      currentPlayerIndex: order[nextPos]!,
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

  const freshOrder = state.randomTurnOrder
    ? shuffleArray(state.aliveIndices)
    : [...state.aliveIndices];
  return {
    ...state,
    currentRound: nextRound,
    turnOrder: freshOrder,
    turnPosition: 0,
    currentPlayerIndex: freshOrder[0] ?? 0,
    currentVotes: {},
  };
}
