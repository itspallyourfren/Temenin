import { buildWeightedMixedDeck, shuffleArray } from './deckMixer';

export type SpillCardKind = 'truth' | 'dare';
export type SpillTier = 'default' | 'sparks' | 'extreme';
export type SpillChoiceMode = 'self_choose' | 'system_roll';
export type SpillRollStyle = 'die' | 'spin';

export interface BilingualText {
  id: string;
  en: string;
}

export interface SpillCard {
  id: string;
  kind: SpillCardKind;
  tier: SpillTier | 'insanity';
  text: BilingualText;
}

export interface SpillSessionConfig {
  players: string[];
  choiceMode: SpillChoiceMode;
  rollStyle: SpillRollStyle;
  tier: SpillTier;
  rounds?: number;
  insanityEnabled: boolean;
  cards: readonly SpillCard[];
}

export interface SpillSessionState {
  players: string[];
  choiceMode: SpillChoiceMode;
  rollStyle: SpillRollStyle;
  tier: SpillTier;
  totalRounds: number;
  currentRound: number;
  currentPlayerIndex: number;
  pool: SpillCard[];
  usedIds: string[];
  finished: boolean;
}

export function buildSpillPool(
  cards: readonly SpillCard[],
  tier: SpillTier,
  insanityEnabled: boolean,
): SpillCard[] {
  const byTier = (t: SpillCard['tier']) => cards.filter((c) => c.tier === t);
  const def = byTier('default');
  const sparks = byTier('sparks');
  const extreme = byTier('extreme');
  const insanity = insanityEnabled ? byTier('insanity') : [];

  let basePool: SpillCard[];
  if (tier === 'default') {
    basePool = shuffleArray(def);
  } else if (tier === 'sparks') {
    basePool = buildWeightedMixedDeck({
      primary: sparks,
      carryover: def,
      primaryRatio: 0.6,
    });
  } else {
    basePool = buildWeightedMixedDeck({
      primary: extreme,
      carryover: [...def, ...sparks],
      primaryRatio: 0.6,
    });
  }

  if (insanity.length === 0) return basePool;

  // Blend insanity cards at ~25% without violating 40-60% tier feel
  const insTarget = Math.min(insanity.length, Math.max(4, Math.round(basePool.length * 0.25)));
  return shuffleArray([...basePool, ...shuffleArray(insanity).slice(0, insTarget)]);
}

export function createSpillSession(config: SpillSessionConfig): SpillSessionState {
  const players = config.players.length >= 2 ? config.players : ['Player 1', 'Player 2'];
  return {
    players,
    choiceMode: config.choiceMode,
    rollStyle: config.rollStyle,
    tier: config.tier,
    totalRounds: config.rounds ?? 7,
    currentRound: 1,
    currentPlayerIndex: 0,
    pool: buildSpillPool(config.cards, config.tier, config.insanityEnabled),
    usedIds: [],
    finished: false,
  };
}

export function drawSpillPrompt(
  state: SpillSessionState,
  kind: SpillCardKind,
): { card: SpillCard; nextState: SpillSessionState } {
  const usedSet = new Set(state.usedIds);
  let candidates = state.pool.filter((c) => c.kind === kind && !usedSet.has(c.id));

  if (candidates.length === 0) {
    // Reset used IDs for this kind if exhausted
    candidates = state.pool.filter((c) => c.kind === kind);
    const remainingUsed = state.usedIds.filter((id) => {
      const card = state.pool.find((c) => c.id === id);
      return card ? card.kind !== kind : false;
    });
    const picked = candidates[Math.floor(Math.random() * candidates.length)] ?? state.pool[0]!;
    return {
      card: picked,
      nextState: {
        ...state,
        usedIds: [...remainingUsed, picked.id],
      },
    };
  }

  const picked = candidates[0]!;
  return {
    card: picked,
    nextState: {
      ...state,
      usedIds: [...state.usedIds, picked.id],
    },
  };
}

export function advanceSpillTurn(state: SpillSessionState): SpillSessionState {
  const nextPlayer = state.currentPlayerIndex + 1;
  if (nextPlayer < state.players.length) {
    return {
      ...state,
      currentPlayerIndex: nextPlayer,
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
    currentPlayerIndex: 0,
  };
}
