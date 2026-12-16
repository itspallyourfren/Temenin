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
export type GunOptionValence = 'neg' | 'pos' | 'tradeoff';

const REWARD_SIGNAL_RE =
  /(rp\s?\d|juta|miliar|triliun|gratis|hadiah|kekuatan|kemampuan|bebas cicilan|bebas utang|gaji|bonus|lolos|kaya raya|selamat|kebal|\$\d|million|billion|free |reward|prize|power|ability|salary|bonus|rich|debt[- ]free|immunity)/i;
const DOWNSIDE_SIGNAL_RE =
  /(tapi|namun|kecuali|dengan syarat|sebagai gantinya|risiko|kehilangan|hancur|penjara|malu|sakit|but|however|unless|except|in exchange|risk|lose|losing|ruin|prison|pain|cost)/i;

export function classifyOptionValence(text: BilingualText): GunOptionValence {
  const combined = `${text.id} ${text.en}`;
  const hasReward = REWARD_SIGNAL_RE.test(combined);
  const hasDownside = DOWNSIDE_SIGNAL_RE.test(combined);
  if (hasReward && hasDownside) return 'tradeoff';
  if (hasReward) return 'pos';
  return 'neg';
}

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
 * Escalation Curve + Dynamic Cross-Category Pairing:
 * Splits all pool cards into standalone options, picks Option A matching the
 * round's escalation window (prioritizing Insanity when active), and pairs it
 * with an unused Option B of matching intensity & valence from another card.
 */
export function drawGunCard(state: GunSessionState): {
  card: GunCard;
  nextState: GunSessionState;
} {
  const allOptions = state.pool.flatMap((c) => {
    const tagSig = [...c.tags].sort().join('+');
    return [
      {
        id: `${c.id}:A`,
        sourceCardId: c.id,
        tags: c.tags,
        tagSig,
        intensity: c.intensity,
        isInsanity: Boolean(c.isInsanity),
        valence: classifyOptionValence(c.optionA),
        text: c.optionA,
      },
      {
        id: `${c.id}:B`,
        sourceCardId: c.id,
        tags: c.tags,
        tagSig,
        intensity: c.intensity,
        isInsanity: Boolean(c.isInsanity),
        valence: classifyOptionValence(c.optionB),
        text: c.optionB,
      },
    ];
  });

  const used = new Set(state.usedIds);
  let unused = allOptions.filter((o) => !used.has(o.id));
  let nextUsed = state.usedIds;
  if (unused.length < 2) {
    unused = allOptions;
    nextUsed = [];
  }

  const minI = state.currentRound <= 2 ? 1 : state.currentRound <= 4 ? 2 : 3;
  const maxI = state.currentRound <= 2 ? 3 : state.currentRound <= 4 ? 4 : 5;

  const eligible = unused.filter(
    (o) => (state.insanityEnabled && o.isInsanity) || (o.intensity >= minI && o.intensity <= maxI),
  );
  const poolA = eligible.length > 0 ? eligible : unused;
  const insanityPoolA = state.insanityEnabled ? poolA.filter((o) => o.isInsanity) : [];
  const candidatesA = insanityPoolA.length > 0 ? insanityPoolA : poolA;
  const optA = candidatesA[Math.floor(Math.random() * candidatesA.length)]!;

  const others = unused.filter((o) => o.id !== optA.id);
  const diffSrc = others.filter((o) => o.sourceCardId !== optA.sourceCardId);
  const sameTagDiff = diffSrc.filter((o) => o.tagSig === optA.tagSig);
  const sameTagAll = others.filter((o) => o.tagSig === optA.tagSig);
  const pickB = (list: typeof others) =>
    list.length > 0 ? list[Math.floor(Math.random() * list.length)] : undefined;

  const optB =
    pickB(sameTagDiff.filter((o) => o.intensity === optA.intensity && o.valence === optA.valence)) ??
    pickB(sameTagAll.filter((o) => o.intensity === optA.intensity && o.valence === optA.valence)) ??
    pickB(sameTagDiff.filter((o) => o.intensity === optA.intensity)) ??
    pickB(sameTagAll.filter((o) => o.intensity === optA.intensity)) ??
    pickB(sameTagDiff.filter((o) => o.valence === optA.valence)) ??
    pickB(sameTagDiff) ??
    pickB(sameTagAll) ??
    pickB(diffSrc) ??
    others[0]!;

  const mergedTags = Array.from(new Set([...optA.tags, ...optB.tags]));

  return {
    card: {
      id: `${optA.id}+${optB.id}`,
      tags: mergedTags,
      intensity: optA.intensity,
      isInsanity: optA.isInsanity || optB.isInsanity,
      optionA: optA.text,
      optionB: optB.text,
    },
    nextState: {
      ...state,
      usedIds: [...nextUsed, optA.id, optB.id],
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
