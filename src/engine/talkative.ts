import type { FamilyRole, PlayerEntry, RomanceStatus } from '../store/useAppStore';
import { buildWeightedMixedDeck, shuffleArray } from './deckMixer';
import type { BilingualText } from './spillOrThrill';

export type TalkativeMode =
  | 'default'
  | 'romance'
  | 'friendship'
  | 'deep_self'
  | 'family'
  | 'scary'
  | 'surprise'
  | 'random';

export type TalkativePlayStyle = 'group' | 'turn';

export type TalkativePromptType =
  | 'choice'
  | 'ranking'
  | 'preference'
  | 'reflection'
  | 'pointing'
  | 'fill_blank'
  | 'open';

export type TalkativeIntensity = 1 | 2 | 3 | 4 | 5;

export interface TalkativeCard {
  id: string;
  mode: TalkativeMode | 'insanity';
  promptType: TalkativePromptType;
  intensity?: TalkativeIntensity;
  targetStatuses?: RomanceStatus[];
  targetRoles?: FamilyRole[];
  isInsanity?: boolean;
  insanityTheme?: 'scary';
  text: BilingualText;
}

export interface TalkativeSessionConfig {
  mode: TalkativeMode;
  playStyle: TalkativePlayStyle;
  players: PlayerEntry[];
  rounds?: number;
  insanityEnabled: boolean;
  randomTurnOrder?: boolean;
  cards: readonly TalkativeCard[];
}

export interface TalkativeSessionState {
  mode: TalkativeMode;
  playStyle: TalkativePlayStyle;
  players: PlayerEntry[];
  totalRounds: number;
  currentRound: number;
  currentPlayerIndex: number;
  currentCardIndex: number;
  randomTurnOrder: boolean;
  turnOrder: number[];
  turnPosition: number;
  pool: TalkativeCard[];
  usedIds: string[];
  finished: boolean;
}

export function isTalkativeCardEligibleForPlayer(
  card: TalkativeCard,
  mode: TalkativeMode,
  player: PlayerEntry | undefined,
): boolean {
  if (!player) return true;
  if (mode === 'romance' && card.targetStatuses && card.targetStatuses.length > 0) {
    return card.targetStatuses.includes(player.romanceStatus);
  }
  if (mode === 'family' && card.targetRoles && card.targetRoles.length > 0) {
    return card.targetRoles.includes(player.familyRole);
  }
  return true;
}

export function buildTalkativePool(
  cards: readonly TalkativeCard[],
  mode: TalkativeMode,
  insanityEnabled: boolean,
): TalkativeCard[] {
  const nonInsanity = cards.filter(
    (c) => !c.isInsanity && (!insanityEnabled || c.mode !== 'random'),
  );
  const def = nonInsanity.filter((c) => c.mode === 'default');
  const insanity = insanityEnabled ? cards.filter((c) => c.isInsanity) : [];

  let basePool: TalkativeCard[];
  if (mode === 'surprise') {
    const surpriseEligible = nonInsanity.filter(
      (c) =>
        c.mode !== 'family' &&
        (c.mode !== 'romance' || !c.targetStatuses || c.targetStatuses.length === 0),
    );
    basePool = shuffleArray(surpriseEligible);
  } else if (mode === 'default' || (mode === 'random' && insanityEnabled)) {
    basePool = shuffleArray(def);
  } else {
    const primary = nonInsanity.filter((c) => c.mode === mode);
    basePool = buildWeightedMixedDeck({
      primary,
      carryover: def,
      primaryRatio: 0.6,
    });
  }

  if (insanity.length > 0) {
    const insTarget = Math.min(insanity.length, Math.max(4, Math.round(basePool.length * 0.25)));
    let pickedInsanity: TalkativeCard[];
    if (mode === 'scary') {
      const scaryIns = shuffleArray(insanity.filter((c) => c.insanityTheme === 'scary'));
      const otherIns = shuffleArray(insanity.filter((c) => c.insanityTheme !== 'scary'));
      pickedInsanity = [...scaryIns, ...otherIns].slice(0, insTarget);
    } else {
      pickedInsanity = shuffleArray(insanity).slice(0, insTarget);
    }
    basePool = shuffleArray([...basePool, ...pickedInsanity]);
  }

  return basePool;
}

export const TALKATIVE_GROUP_CARD_LIMIT = 50;

export function createTalkativeSession(config: TalkativeSessionConfig): TalkativeSessionState {
  const activePlayers = config.playStyle === 'turn' ? config.players : [];
  const baseIndices = activePlayers.map((_, i) => i);
  const randomTurnOrder = Boolean(config.randomTurnOrder);
  const turnOrder = randomTurnOrder ? shuffleArray(baseIndices) : baseIndices;

  return {
    mode: config.mode,
    playStyle: config.playStyle,
    players: activePlayers,
    totalRounds:
      config.playStyle === 'group' ? TALKATIVE_GROUP_CARD_LIMIT : (config.rounds ?? 7),
    currentRound: 1,
    currentPlayerIndex: turnOrder[0] ?? 0,
    currentCardIndex: 0,
    randomTurnOrder,
    turnOrder,
    turnPosition: 0,
    pool: buildTalkativePool(config.cards, config.mode, config.insanityEnabled),
    usedIds: [],
    finished: false,
  };
}

export function drawTalkativePrompt(state: TalkativeSessionState): {
  card: TalkativeCard;
  nextState: TalkativeSessionState;
} {
  const activePlayer =
    state.playStyle === 'turn' ? state.players[state.currentPlayerIndex] : undefined;
  const used = new Set(state.usedIds);

  let candidates = state.pool.filter(
    (c) => !used.has(c.id) && isTalkativeCardEligibleForPlayer(c, state.mode, activePlayer),
  );

  let nextUsed = state.usedIds;
  if (candidates.length === 0) {
    candidates = state.pool.filter((c) =>
      isTalkativeCardEligibleForPlayer(c, state.mode, activePlayer),
    );
    nextUsed = [];
  }

  const picked = (candidates[0] ?? state.pool[0])!;
  return {
    card: picked,
    nextState: {
      ...state,
      usedIds: [...nextUsed, picked.id],
    },
  };
}

export function advanceTalkativeTurn(state: TalkativeSessionState): TalkativeSessionState {
  if (state.playStyle === 'group') {
    const nextCard = state.currentCardIndex + 1;
    if (nextCard >= state.totalRounds) {
      return {
        ...state,
        currentCardIndex: nextCard,
        finished: true,
      };
    }
    return {
      ...state,
      currentCardIndex: nextCard,
    };
  }

  const baseIndices = state.players.map((_, i) => i);
  const order = state.turnOrder?.length ? state.turnOrder : baseIndices;
  const pos = state.turnPosition ?? order.indexOf(state.currentPlayerIndex);

  if (pos + 1 < order.length) {
    const nextPos = pos + 1;
    return {
      ...state,
      turnOrder: order,
      turnPosition: nextPos,
      currentPlayerIndex: order[nextPos]!,
      currentCardIndex: state.currentCardIndex + 1,
    };
  }

  const nextRound = state.currentRound + 1;
  if (nextRound > state.totalRounds) {
    return {
      ...state,
      finished: true,
    };
  }

  const nextOrder = state.randomTurnOrder ? shuffleArray(baseIndices) : baseIndices;
  return {
    ...state,
    currentRound: nextRound,
    turnOrder: nextOrder,
    turnPosition: 0,
    currentPlayerIndex: nextOrder[0] ?? 0,
    currentCardIndex: state.currentCardIndex + 1,
  };
}
