import { shuffleArray } from './deckMixer';
import type { CharadesCard, CharadesDeckCategory, CharadesTwist } from '../content/decks/charades';

export type CharadesMode = 'team' | 'ffa';
export type CharadesCategory = 'all' | CharadesDeckCategory;
export type CharadesSkipLimit = 'unlimited' | 2 | 3;

export interface CharadesTurnLogEntry {
  card: CharadesCard;
  outcome: 'correct' | 'skipped' | 'timeout';
  twist: CharadesTwist | null;
}

export interface CharadesTeamState {
  id: 'team_a' | 'team_b';
  playerIndices: number[];
  score: number;
  nextActorCursor: number;
}

export interface CharadesPlayerScore {
  index: number;
  name: string;
  score: number;
}

export interface CharadesBestTurn {
  actorName: string;
  teamId: 'team_a' | 'team_b' | null;
  score: number;
}

export interface CharadesSessionConfig {
  players: string[];
  mode: CharadesMode;
  durationSec: number;
  rounds: number;
  category: CharadesCategory;
  skipLimit: CharadesSkipLimit;
  twistEnabled: boolean;
  cards: readonly CharadesCard[];
  twists?: readonly CharadesTwist[];
  usedCardIds?: readonly string[];
  rng?: () => number;
}

export interface CharadesSessionState {
  mode: CharadesMode;
  durationSec: number;
  rounds: number;
  category: CharadesCategory;
  skipLimit: CharadesSkipLimit;
  twistEnabled: boolean;
  players: string[];
  teams: CharadesTeamState[];
  playerScores: CharadesPlayerScore[];
  activeTeamIndex: number;
  activeActorIndex: number;
  turnIndex: number;
  totalTurns: number;
  turnScore: number;
  skipsRemaining: number | null;
  currentCard: CharadesCard | null;
  currentTwist: CharadesTwist | null;
  drawPile: CharadesCard[];
  usedCardIds: string[];
  turnLog: CharadesTurnLogEntry[];
  turnEnded: boolean;
  totalCorrect: number;
  totalSkipped: number;
  bestTurn: CharadesBestTurn | null;
  finished: boolean;
}

export interface CharadesStandingItem {
  id: string;
  name: string;
  score: number;
  teamId?: 'team_a' | 'team_b';
}

export interface CharadesStandings {
  items: CharadesStandingItem[];
  isTie: boolean;
  winnerIds: string[];
}

function filterCardsByCategory(
  cards: readonly CharadesCard[],
  category: CharadesCategory,
): CharadesCard[] {
  if (category === 'all') return [...cards];
  const filtered = cards.filter((c) => c.category === category);
  return filtered.length > 0 ? filtered : [...cards];
}

function buildDrawPile(
  allCards: readonly CharadesCard[],
  category: CharadesCategory,
  usedCardIds: readonly string[],
): CharadesCard[] {
  const pool = filterCardsByCategory(allCards, category);
  const used = new Set(usedCardIds);
  const fresh = pool.filter((c) => !used.has(c.id));
  if (fresh.length > 0) {
    return shuffleArray(fresh);
  }
  return shuffleArray(pool);
}

function pickTwist(
  twistEnabled: boolean,
  twists: readonly CharadesTwist[],
  rng: () => number,
): CharadesTwist | null {
  if (!twistEnabled || twists.length === 0) return null;
  if (rng() >= 0.5) return null;
  const idx = Math.min(twists.length - 1, Math.floor(rng() * twists.length));
  return twists[idx] ?? null;
}

function drawNextCard(
  drawPile: readonly CharadesCard[],
  allCards: readonly CharadesCard[],
  category: CharadesCategory,
  usedCardIds: readonly string[],
  twistEnabled: boolean,
  twists: readonly CharadesTwist[],
  rng: () => number,
): {
  nextCard: CharadesCard | null;
  nextTwist: CharadesTwist | null;
  nextPile: CharadesCard[];
  nextUsedIds: string[];
} {
  let pile = [...drawPile];
  if (pile.length === 0) {
    pile = buildDrawPile(allCards, category, []);
  }
  const [nextCard, ...rest] = pile;
  if (!nextCard) {
    return {
      nextCard: null,
      nextTwist: null,
      nextPile: [],
      nextUsedIds: [...usedCardIds],
    };
  }
  const nextUsedIds = usedCardIds.includes(nextCard.id)
    ? [...usedCardIds]
    : [...usedCardIds, nextCard.id];

  return {
    nextCard,
    nextTwist: pickTwist(twistEnabled, twists, rng),
    nextPile: rest,
    nextUsedIds,
  };
}

export function createCharadesSession(config: CharadesSessionConfig): CharadesSessionState {
  const rng = config.rng ?? Math.random;
  const twists = config.twists ?? [];
  const names =
    config.players.length >= 2 ? config.players.slice(0, 20) : ['Player 1', 'Player 2'];
  const rounds = Math.max(1, config.rounds);

  const teams: CharadesTeamState[] =
    config.mode === 'team'
      ? [
          {
            id: 'team_a',
            playerIndices: names.map((_, i) => i).filter((i) => i % 2 === 0),
            score: 0,
            nextActorCursor: 0,
          },
          {
            id: 'team_b',
            playerIndices: names.map((_, i) => i).filter((i) => i % 2 === 1),
            score: 0,
            nextActorCursor: 0,
          },
        ]
      : [];

  const playerScores: CharadesPlayerScore[] = names.map((name, index) => ({
    index,
    name,
    score: 0,
  }));

  const activeTeamIndex = 0;
  const activeActorIndex =
    config.mode === 'team' ? (teams[0]?.playerIndices[0] ?? 0) : 0;
  const totalTurns = config.mode === 'team' ? rounds * 2 : rounds * names.length;

  const initialPile = buildDrawPile(config.cards, config.category, config.usedCardIds ?? []);
  const drawn = drawNextCard(
    initialPile,
    config.cards,
    config.category,
    config.usedCardIds ?? [],
    config.twistEnabled,
    twists,
    rng,
  );

  return {
    mode: config.mode,
    durationSec: config.durationSec,
    rounds,
    category: config.category,
    skipLimit: config.skipLimit,
    twistEnabled: config.twistEnabled,
    players: names,
    teams,
    playerScores,
    activeTeamIndex,
    activeActorIndex,
    turnIndex: 0,
    totalTurns,
    turnScore: 0,
    skipsRemaining: config.skipLimit === 'unlimited' ? null : config.skipLimit,
    currentCard: drawn.nextCard,
    currentTwist: drawn.nextTwist,
    drawPile: drawn.nextPile,
    usedCardIds: drawn.nextUsedIds,
    turnLog: [],
    turnEnded: false,
    totalCorrect: 0,
    totalSkipped: 0,
    bestTurn: null,
    finished: false,
  };
}

export function markCharadesCorrect(
  state: CharadesSessionState,
  allCards: readonly CharadesCard[],
  twists: readonly CharadesTwist[] = [],
  rng: () => number = Math.random,
): CharadesSessionState {
  if (state.turnEnded || state.finished || !state.currentCard) return state;

  const nextLog: CharadesTurnLogEntry[] = [
    ...state.turnLog,
    { card: state.currentCard, outcome: 'correct', twist: state.currentTwist },
  ];

  const nextTeams =
    state.mode === 'team'
      ? state.teams.map((t, idx) =>
          idx === state.activeTeamIndex ? { ...t, score: t.score + 1 } : t,
        )
      : state.teams;

  const nextPlayerScores =
    state.mode === 'ffa'
      ? state.playerScores.map((p) =>
          p.index === state.activeActorIndex ? { ...p, score: p.score + 1 } : p,
        )
      : state.playerScores;

  const drawn = drawNextCard(
    state.drawPile,
    allCards,
    state.category,
    state.usedCardIds,
    state.twistEnabled,
    twists,
    rng,
  );

  return {
    ...state,
    teams: nextTeams,
    playerScores: nextPlayerScores,
    turnScore: state.turnScore + 1,
    totalCorrect: state.totalCorrect + 1,
    turnLog: nextLog,
    currentCard: drawn.nextCard,
    currentTwist: drawn.nextTwist,
    drawPile: drawn.nextPile,
    usedCardIds: drawn.nextUsedIds,
  };
}

export function markCharadesSkip(
  state: CharadesSessionState,
  allCards: readonly CharadesCard[],
  twists: readonly CharadesTwist[] = [],
  rng: () => number = Math.random,
): CharadesSessionState {
  if (state.turnEnded || state.finished || !state.currentCard) return state;
  if (state.skipsRemaining !== null && state.skipsRemaining <= 0) return state;

  const nextLog: CharadesTurnLogEntry[] = [
    ...state.turnLog,
    { card: state.currentCard, outcome: 'skipped', twist: state.currentTwist },
  ];

  const drawn = drawNextCard(
    state.drawPile,
    allCards,
    state.category,
    state.usedCardIds,
    state.twistEnabled,
    twists,
    rng,
  );

  return {
    ...state,
    skipsRemaining: state.skipsRemaining === null ? null : state.skipsRemaining - 1,
    totalSkipped: state.totalSkipped + 1,
    turnLog: nextLog,
    currentCard: drawn.nextCard,
    currentTwist: drawn.nextTwist,
    drawPile: drawn.nextPile,
    usedCardIds: drawn.nextUsedIds,
  };
}

export function finishCharadesTurn(state: CharadesSessionState): CharadesSessionState {
  if (state.turnEnded || state.finished) return state;

  const nextLog: CharadesTurnLogEntry[] = state.currentCard
    ? [
        ...state.turnLog,
        { card: state.currentCard, outcome: 'timeout', twist: state.currentTwist },
      ]
    : state.turnLog;

  const actorName = state.players[state.activeActorIndex] ?? 'Player 1';
  const teamId = state.mode === 'team' ? (state.teams[state.activeTeamIndex]?.id ?? null) : null;
  const shouldUpdateBest =
    state.bestTurn === null || state.turnScore > state.bestTurn.score;

  return {
    ...state,
    turnLog: nextLog,
    turnEnded: true,
    bestTurn: shouldUpdateBest
      ? { actorName, teamId, score: state.turnScore }
      : state.bestTurn,
  };
}

export function advanceCharadesTurn(
  state: CharadesSessionState,
  allCards: readonly CharadesCard[],
  twists: readonly CharadesTwist[] = [],
  rng: () => number = Math.random,
): CharadesSessionState {
  if (!state.turnEnded || state.finished) return state;

  const nextTurnIndex = state.turnIndex + 1;
  if (nextTurnIndex >= state.totalTurns) {
    return {
      ...state,
      finished: true,
    };
  }

  let nextActiveTeamIndex = state.activeTeamIndex;
  let nextActiveActorIndex = state.activeActorIndex;
  let nextTeams = state.teams;

  if (state.mode === 'team') {
    const finishedTeam = state.teams[state.activeTeamIndex];
    nextTeams = state.teams.map((t, idx) =>
      idx === state.activeTeamIndex && finishedTeam
        ? {
            ...t,
            nextActorCursor: (t.nextActorCursor + 1) % Math.max(1, t.playerIndices.length),
          }
        : t,
    );
    nextActiveTeamIndex = (state.activeTeamIndex + 1) % Math.max(1, nextTeams.length);
    const upcomingTeam = nextTeams[nextActiveTeamIndex];
    if (upcomingTeam && upcomingTeam.playerIndices.length > 0) {
      nextActiveActorIndex =
        upcomingTeam.playerIndices[upcomingTeam.nextActorCursor % upcomingTeam.playerIndices.length] ?? 0;
    }
  } else {
    nextActiveActorIndex = nextTurnIndex % Math.max(1, state.players.length);
  }

  const drawn = drawNextCard(
    state.drawPile,
    allCards,
    state.category,
    state.usedCardIds,
    state.twistEnabled,
    twists,
    rng,
  );

  return {
    ...state,
    teams: nextTeams,
    activeTeamIndex: nextActiveTeamIndex,
    activeActorIndex: nextActiveActorIndex,
    turnIndex: nextTurnIndex,
    turnScore: 0,
    skipsRemaining: state.skipLimit === 'unlimited' ? null : state.skipLimit,
    currentCard: drawn.nextCard,
    currentTwist: drawn.nextTwist,
    drawPile: drawn.nextPile,
    usedCardIds: drawn.nextUsedIds,
    turnLog: [],
    turnEnded: false,
  };
}

export function getCharadesStandings(state: CharadesSessionState): CharadesStandings {
  const items: CharadesStandingItem[] =
    state.mode === 'team'
      ? state.teams
          .map((t) => ({
            id: t.id,
            name: t.id === 'team_a' ? 'Team A' : 'Team B',
            score: t.score,
            teamId: t.id,
          }))
          .sort((a, b) => b.score - a.score)
      : [...state.playerScores]
          .map((p) => ({
            id: `p-${p.index}`,
            name: p.name,
            score: p.score,
          }))
          .sort((a, b) => b.score - a.score);

  const topScore = items[0]?.score ?? 0;
  const winnerIds = items.filter((item) => item.score === topScore).map((item) => item.id);
  const isTie = winnerIds.length > 1;

  return {
    items,
    isTie,
    winnerIds,
  };
}
