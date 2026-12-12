import { shuffleArray } from './deckMixer';
import type { BilingualText } from './spillOrThrill';

export type UndercoverRole = 'citizen' | 'undercover' | 'mr_white';
export type UndercoverTopic = 'all' | 'food' | 'daily' | 'entertainment' | 'places' | 'nature';
export type UndercoverWinner = 'citizens' | 'infiltrators' | 'mr_white' | null;

export interface UndercoverWordPair {
  id: string;
  topic: Exclude<UndercoverTopic, 'all'>;
  wordA: BilingualText;
  wordB: BilingualText;
}

export interface UndercoverPlayerState {
  index: number;
  name: string;
  role: UndercoverRole;
  word: BilingualText | null;
  alive: boolean;
  eliminatedRound?: number;
}

export interface UndercoverSessionConfig {
  players: string[];
  undercoverCount: number;
  mrWhiteEnabled: boolean;
  topic: UndercoverTopic;
  pairs: readonly UndercoverWordPair[];
  usedPairIds?: readonly string[];
}

export interface UndercoverSessionState {
  players: UndercoverPlayerState[];
  citizenWord: BilingualText;
  undercoverWord: BilingualText;
  pairId: string;
  topic: UndercoverTopic;
  round: number;
  speakingOrder: number[];
  lastEliminatedIndex: number | null;
  pendingMrWhiteGuessIndex: number | null;
  mrWhiteLastGuess?: string;
  winner: UndercoverWinner;
  finished: boolean;
}

export function getRecommendedUndercoverCount(playerCount: number): number {
  if (playerCount <= 6) return 1;
  if (playerCount <= 10) return 2;
  return 3;
}

export function getMaxUndercoverCount(playerCount: number, mrWhiteEnabled: boolean): number {
  const mw = mrWhiteEnabled && playerCount >= 4 ? 1 : 0;
  // Citizens must strictly outnumber infiltrators at start
  return Math.max(1, Math.floor((playerCount - 1) / 2) - mw);
}

function buildSpeakingOrder(players: readonly UndercoverPlayerState[], round: number): number[] {
  const alive = players.filter((p) => p.alive).map((p) => p.index);
  const order = shuffleArray(alive);
  if (round === 1 && order.length > 1) {
    const first = players[order[0]!];
    if (first?.role === 'mr_white') {
      const nonWhitePos = order.findIndex((idx) => players[idx]?.role !== 'mr_white');
      if (nonWhitePos > 0) {
        const tmp = order[0]!;
        order[0] = order[nonWhitePos]!;
        order[nonWhitePos] = tmp;
      }
    }
  }
  return order;
}

export function evaluateUndercoverWinner(players: readonly UndercoverPlayerState[]): UndercoverWinner {
  const alive = players.filter((p) => p.alive);
  const aliveCitizens = alive.filter((p) => p.role === 'citizen').length;
  const aliveInfiltrators = alive.filter((p) => p.role !== 'citizen').length;

  if (aliveInfiltrators === 0) return 'citizens';
  if (aliveCitizens <= aliveInfiltrators || alive.length <= 2) return 'infiltrators';
  return null;
}

export function createUndercoverSession(config: UndercoverSessionConfig): UndercoverSessionState {
  const names =
    config.players.length >= 3 ? config.players.slice(0, 12) : ['Player 1', 'Player 2', 'Player 3'];
  const mrWhiteCount = config.mrWhiteEnabled && names.length >= 4 ? 1 : 0;
  const maxUc = getMaxUndercoverCount(names.length, mrWhiteCount > 0);
  const ucCount = Math.max(1, Math.min(maxUc, config.undercoverCount));

  const topicPool =
    config.topic === 'all'
      ? [...config.pairs]
      : config.pairs.filter((p) => p.topic === config.topic);
  const used = new Set(config.usedPairIds ?? []);
  const fresh = topicPool.filter((p) => !used.has(p.id));
  const pool = fresh.length > 0 ? fresh : topicPool.length > 0 ? topicPool : [...config.pairs];
  const picked = shuffleArray(pool)[0]!;

  // Randomly swap A/B so repeated plays cannot guess which side is citizen
  const swap = Math.random() < 0.5;
  const citizenWord = swap ? picked.wordB : picked.wordA;
  const undercoverWord = swap ? picked.wordA : picked.wordB;

  const roles: UndercoverRole[] = [
    ...Array.from({ length: ucCount }, () => 'undercover' as const),
    ...Array.from({ length: mrWhiteCount }, () => 'mr_white' as const),
    ...Array.from({ length: names.length - ucCount - mrWhiteCount }, () => 'citizen' as const),
  ];
  const shuffledRoles = shuffleArray(roles);

  const players: UndercoverPlayerState[] = names.map((name, index) => {
    const role = shuffledRoles[index]!;
    return {
      index,
      name,
      role,
      word: role === 'citizen' ? citizenWord : role === 'undercover' ? undercoverWord : null,
      alive: true,
    };
  });

  return {
    players,
    citizenWord,
    undercoverWord,
    pairId: picked.id,
    topic: config.topic,
    round: 1,
    speakingOrder: buildSpeakingOrder(players, 1),
    lastEliminatedIndex: null,
    pendingMrWhiteGuessIndex: null,
    winner: null,
    finished: false,
  };
}

export function eliminateUndercoverPlayer(
  state: UndercoverSessionState,
  targetIndex: number,
): UndercoverSessionState {
  const target = state.players[targetIndex];
  if (!target || !target.alive || state.finished) return state;

  const nextPlayers = state.players.map((p) =>
    p.index === targetIndex ? { ...p, alive: false, eliminatedRound: state.round } : p,
  );

  // If Mr. White is voted out, give them 1 final shot to guess the Citizen word!
  if (target.role === 'mr_white') {
    return {
      ...state,
      players: nextPlayers,
      lastEliminatedIndex: targetIndex,
      pendingMrWhiteGuessIndex: targetIndex,
    };
  }

  const winner = evaluateUndercoverWinner(nextPlayers);
  return {
    ...state,
    players: nextPlayers,
    lastEliminatedIndex: targetIndex,
    pendingMrWhiteGuessIndex: null,
    winner,
    finished: winner !== null,
  };
}

const normalizeWord = (s: string): string =>
  s
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .replace(/\s+/g, ' ');

export function submitMrWhiteGuess(
  state: UndercoverSessionState,
  rawGuess: string,
): UndercoverSessionState {
  if (state.pendingMrWhiteGuessIndex === null) return state;
  const guess = normalizeWord(rawGuess);
  const matchesId = guess.length > 0 && guess === normalizeWord(state.citizenWord.id);
  const matchesEn = guess.length > 0 && guess === normalizeWord(state.citizenWord.en);

  if (matchesId || matchesEn) {
    return {
      ...state,
      pendingMrWhiteGuessIndex: null,
      mrWhiteLastGuess: rawGuess.trim(),
      winner: 'mr_white',
      finished: true,
    };
  }

  const winner = evaluateUndercoverWinner(state.players);
  return {
    ...state,
    pendingMrWhiteGuessIndex: null,
    mrWhiteLastGuess: rawGuess.trim(),
    winner,
    finished: winner !== null,
  };
}

export interface UndercoverBallotTally {
  /** Votes received per alive player index */
  counts: Record<number, number>;
  /** Number of alive players who chose not to vote (abstain) */
  abstainCount: number;
  /** Strictly winning eliminated player index, or null on draw / skip */
  eliminatedIndex: number | null;
  /** True when top player votes are tied, nobody got votes, or abstain >= top votes */
  isDraw: boolean;
  /** Highest vote count among players */
  topVotes: number;
  /** Player indices tied at topVotes (when topVotes > 0) */
  tiedIndices: number[];
}

export function tallyUndercoverBallots(
  players: readonly UndercoverPlayerState[],
  ballots: Record<number, number | null>,
): UndercoverBallotTally {
  const aliveIndices = new Set(players.filter((p) => p.alive).map((p) => p.index));
  const counts: Record<number, number> = {};
  for (const idx of aliveIndices) {
    counts[idx] = 0;
  }

  let abstainCount = 0;
  for (const voterIdx of aliveIndices) {
    const choice = ballots[voterIdx];
    if (choice === null || choice === undefined || !aliveIndices.has(choice)) {
      abstainCount += 1;
    } else {
      counts[choice] = (counts[choice] ?? 0) + 1;
    }
  }

  let topVotes = 0;
  for (const idx of aliveIndices) {
    const v = counts[idx] ?? 0;
    if (v > topVotes) topVotes = v;
  }

  const tiedIndices =
    topVotes > 0
      ? [...aliveIndices].filter((idx) => (counts[idx] ?? 0) === topVotes).sort((a, b) => a - b)
      : [];

  const isDraw = topVotes === 0 || tiedIndices.length !== 1 || abstainCount >= topVotes;
  return {
    counts,
    abstainCount,
    eliminatedIndex: isDraw ? null : tiedIndices[0]!,
    isDraw,
    topVotes,
    tiedIndices,
  };
}

export function advanceUndercoverRound(state: UndercoverSessionState): UndercoverSessionState {
  if (state.finished) return state;
  const nextRound = state.round + 1;
  return {
    ...state,
    round: nextRound,
    speakingOrder: buildSpeakingOrder(state.players, nextRound),
    lastEliminatedIndex: null,
  };
}
