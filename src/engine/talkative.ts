import type { FamilyRole, PlayerEntry, RomanceStatus } from '../store/useAppStore';
import { buildWeightedMixedDeck, shuffleArray } from './deckMixer';
import type { BilingualText } from './spillOrThrill';

export type TalkativeMode =
  | 'default'
  | 'romance'
  | 'friendship'
  | 'deep_self'
  | 'family'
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

export interface TalkativeCard {
  id: string;
  mode: TalkativeMode | 'insanity';
  promptType: TalkativePromptType;
  targetStatuses?: RomanceStatus[];
  targetRoles?: FamilyRole[];
  isInsanity?: boolean;
  text: BilingualText;
}

export interface TalkativeSessionConfig {
  mode: TalkativeMode;
  playStyle: TalkativePlayStyle;
  players: PlayerEntry[];
  rounds?: number;
  insanityEnabled: boolean;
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
  const primary = cards.filter((c) => c.mode === mode && !c.isInsanity);
  const def = cards.filter((c) => c.mode === 'default' && !c.isInsanity);
  const insanity = insanityEnabled ? cards.filter((c) => c.isInsanity) : [];

  let basePool =
    mode === 'default'
      ? shuffleArray(def)
      : buildWeightedMixedDeck({
          primary,
          carryover: def,
          primaryRatio: 0.6,
        });

  if (insanity.length > 0) {
    const insTarget = Math.min(insanity.length, Math.max(4, Math.round(basePool.length * 0.25)));
    basePool = shuffleArray([...basePool, ...shuffleArray(insanity).slice(0, insTarget)]);
  }

  return basePool;
}

export const TALKATIVE_GROUP_CARD_LIMIT = 50;

export function createTalkativeSession(config: TalkativeSessionConfig): TalkativeSessionState {
  return {
    mode: config.mode,
    playStyle: config.playStyle,
    players: config.playStyle === 'turn' ? config.players : [],
    totalRounds:
      config.playStyle === 'group' ? TALKATIVE_GROUP_CARD_LIMIT : (config.rounds ?? 7),
    currentRound: 1,
    currentPlayerIndex: 0,
    currentCardIndex: 0,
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

  const nextPlayer = state.currentPlayerIndex + 1;
  if (nextPlayer < state.players.length) {
    return {
      ...state,
      currentPlayerIndex: nextPlayer,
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

  return {
    ...state,
    currentRound: nextRound,
    currentPlayerIndex: 0,
    currentCardIndex: state.currentCardIndex + 1,
  };
}
