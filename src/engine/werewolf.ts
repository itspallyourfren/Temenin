import { shuffleArray } from './deckMixer';

export type WerewolfRole =
  | 'villager'
  | 'hunter'
  | 'werewolf'
  | 'vigilante'
  | 'guard'
  | 'seer'
  | 'terrorist'
  | 'sorcerer';

export type WerewolfPlayStyle = 'moderator' | 'pass_and_play';
export type WerewolfWinner = 'village' | 'werewolves' | 'terrorist' | 'draw' | null;

export type WerewolfDeathCause =
  | 'werewolf_attack'
  | 'vigilante_shot'
  | 'day_vote'
  | 'hunter_shot'
  | 'terrorist_blast'
  | 'sorcerer_link';

export type WerewolfRoleCounts = Record<WerewolfRole, number>;

export interface WerewolfPlayerState {
  index: number;
  name: string;
  role: WerewolfRole;
  alive: boolean;
  deathCause?: WerewolfDeathCause;
  diedOnCycle?: number;
}

export interface WerewolfNightActions {
  guardTarget: number | null;
  werewolfTarget: number | null;
  werewolfKillerIndex: number | null;
  vigilanteTarget: number | null;
  seerTarget: number | null;
  sorcererReviveTarget: number | null;
}

export interface WerewolfEvent {
  type: 'killed' | 'revived' | 'saved_peaceful' | 'terrorist_vote_win';
  playerIndex?: number;
  cause?: WerewolfDeathCause;
}

export interface WerewolfSessionConfig {
  players: string[];
  playStyle: WerewolfPlayStyle;
  roleCounts: WerewolfRoleCounts;
  /** Optional fixed role order for deterministic testing */
  fixedRoles?: readonly WerewolfRole[];
}

export interface WerewolfSessionState {
  players: WerewolfPlayerState[];
  playStyle: WerewolfPlayStyle;
  cycle: number; // Night 1 -> Day 1 -> Night 2 -> Day 2 ...
  lastGuardedIndex: number | null;
  vigilanteBullets: number;
  sorcererReviveUsed: boolean;
  sorcererRevivedIndex: number | null;
  pendingHunterIndices: number[];
  lastEvents: WerewolfEvent[];
  winner: WerewolfWinner;
  finished: boolean;
}

export type WerewolfSpecialRole =
  | 'guard'
  | 'seer'
  | 'vigilante'
  | 'hunter'
  | 'terrorist'
  | 'sorcerer';

export const WEREWOLF_SPECIAL_ROLES: readonly WerewolfSpecialRole[] = [
  'guard',
  'seer',
  'vigilante',
  'hunter',
  'terrorist',
  'sorcerer',
];

export const ALL_WEREWOLF_ROLES: readonly WerewolfRole[] = [
  'werewolf',
  ...WEREWOLF_SPECIAL_ROLES,
  'villager',
];

export function getMaxWerewolves(playerCount: number): number {
  const n = Math.max(5, Math.min(15, playerCount));
  // Village must strictly outnumber Werewolves at start, with at least 1 Villager
  return Math.max(1, Math.min(4, Math.floor((n - 1) / 2)));
}

export function normalizeWerewolfRoleCounts(
  raw: WerewolfRoleCounts,
  playerCount: number,
): WerewolfRoleCounts {
  const n = Math.max(5, Math.min(15, playerCount));
  const maxWolves = getMaxWerewolves(n);
  let werewolf = Math.max(1, Math.min(maxWolves, raw.werewolf ?? 1));

  const specials: Record<WerewolfSpecialRole, number> = {
    guard: raw.guard > 0 ? 1 : 0,
    seer: raw.seer > 0 ? 1 : 0,
    vigilante: raw.vigilante > 0 ? 1 : 0,
    hunter: raw.hunter > 0 ? 1 : 0,
    terrorist: raw.terrorist > 0 ? 1 : 0,
    sorcerer: raw.sorcerer > 0 ? 1 : 0,
  };

  // Ensure at least 1 Villager always remains
  const specialSum = () =>
    WEREWOLF_SPECIAL_ROLES.reduce((sum, r) => sum + specials[r], 0);

  // Trim specials from last to first if player count shrank
  for (let i = WEREWOLF_SPECIAL_ROLES.length - 1; i >= 0 && werewolf + specialSum() > n - 1; i--) {
    const r = WEREWOLF_SPECIAL_ROLES[i]!;
    if (specials[r] > 0) specials[r] = 0;
  }
  if (werewolf + specialSum() > n - 1) {
    werewolf = Math.max(1, n - 1 - specialSum());
  }

  return {
    werewolf,
    ...specials,
    villager: Math.max(1, n - werewolf - specialSum()),
  };
}

export function adjustWerewolfCount(
  current: WerewolfRoleCounts,
  playerCount: number,
  delta: 1 | -1,
): WerewolfRoleCounts {
  const base = normalizeWerewolfRoleCounts(current, playerCount);
  if (delta > 0) {
    if (base.villager <= 1 || base.werewolf >= getMaxWerewolves(playerCount)) return base;
    return {
      ...base,
      werewolf: base.werewolf + 1,
      villager: base.villager - 1,
    };
  }
  if (base.werewolf <= 1) return base;
  return {
    ...base,
    werewolf: base.werewolf - 1,
    villager: base.villager + 1,
  };
}

export function toggleWerewolfSpecialRole(
  current: WerewolfRoleCounts,
  playerCount: number,
  role: WerewolfSpecialRole,
): WerewolfRoleCounts {
  const base = normalizeWerewolfRoleCounts(current, playerCount);
  if (base[role] > 0) {
    return {
      ...base,
      [role]: 0,
      villager: base.villager + 1,
    };
  }
  if (base.villager <= 1) return base;
  return {
    ...base,
    [role]: 1,
    villager: base.villager - 1,
  };
}

export function getRecommendedWerewolfRoles(playerCount: number): WerewolfRoleCounts {
  const n = Math.max(5, Math.min(15, playerCount));
  return normalizeWerewolfRoleCounts(
    {
      werewolf: n >= 12 ? 3 : n >= 8 ? 2 : 1,
      guard: 1,
      seer: 1,
      vigilante: n >= 6 ? 1 : 0,
      hunter: n >= 7 ? 1 : 0,
      terrorist: n >= 9 ? 1 : 0,
      sorcerer: n >= 10 ? 1 : 0,
      villager: 1,
    },
    n,
  );
}

export function getTotalRoleCount(counts: WerewolfRoleCounts): number {
  return ALL_WEREWOLF_ROLES.reduce((sum, r) => sum + Math.max(0, counts[r] ?? 0), 0);
}

export function isWerewolfTeam(role: WerewolfRole): boolean {
  return role === 'werewolf';
}

export function inspectWithSeer(
  players: readonly WerewolfPlayerState[],
  targetIndex: number,
): 'werewolf' | 'not_werewolf' {
  const target = players[targetIndex];
  return target && target.role === 'werewolf' ? 'werewolf' : 'not_werewolf';
}

export function evaluateWerewolfWinner(players: readonly WerewolfPlayerState[]): WerewolfWinner {
  const alive = players.filter((p) => p.alive);
  if (alive.length === 0) return 'draw';
  const aliveWolves = alive.filter((p) => isWerewolfTeam(p.role)).length;
  const aliveNonWolves = alive.length - aliveWolves;

  if (aliveWolves === 0) return 'village';
  if (aliveWolves >= aliveNonWolves) return 'werewolves';
  return null;
}

export function createWerewolfSession(config: WerewolfSessionConfig): WerewolfSessionState {
  const names =
    config.players.length >= 5
      ? config.players.slice(0, 15)
      : ['Player 1', 'Player 2', 'Player 3', 'Player 4', 'Player 5'];

  let roles: WerewolfRole[];
  if (config.fixedRoles && config.fixedRoles.length === names.length) {
    roles = [...config.fixedRoles];
  } else {
    const built: WerewolfRole[] = [];
    for (const role of ALL_WEREWOLF_ROLES) {
      const count = Math.max(0, config.roleCounts[role] ?? 0);
      for (let i = 0; i < count; i++) built.push(role);
    }
    // Pad or trim safely to exact player count
    while (built.length < names.length) built.push('villager');
    roles = shuffleArray(built.slice(0, names.length));
  }

  const players: WerewolfPlayerState[] = names.map((name, index) => ({
    index,
    name,
    role: roles[index]!,
    alive: true,
  }));

  const hasVigilante = players.some((p) => p.role === 'vigilante');

  return {
    players,
    playStyle: config.playStyle,
    cycle: 1,
    lastGuardedIndex: null,
    vigilanteBullets: hasVigilante ? 1 : 0,
    sorcererReviveUsed: false,
    sorcererRevivedIndex: null,
    pendingHunterIndices: [],
    lastEvents: [],
    winner: null,
    finished: false,
  };
}

/**
 * Applies a death with automatic Terrorist blast & Sorcerer soul-link cascades,
 * queuing any dying Hunter for revenge shot without ever looping infinitely.
 */
function applyDeathCascade(
  players: WerewolfPlayerState[],
  stateMeta: {
    cycle: number;
    sorcererRevivedIndex: number | null;
    pendingHunterIndices: number[];
    events: WerewolfEvent[];
  },
  victimIndex: number,
  cause: WerewolfDeathCause,
  killerIndex: number | null,
): void {
  const victim = players[victimIndex];
  if (!victim || !victim.alive) return;

  victim.alive = false;
  victim.deathCause = cause;
  victim.diedOnCycle = stateMeta.cycle;
  stateMeta.events.push({ type: 'killed', playerIndex: victimIndex, cause });

  if (victim.role === 'hunter' && !stateMeta.pendingHunterIndices.includes(victimIndex)) {
    stateMeta.pendingHunterIndices.push(victimIndex);
  }

  // Terrorist explodes their killer when killed (night attack, vigilante, hunter)
  if (
    victim.role === 'terrorist' &&
    killerIndex !== null &&
    killerIndex !== victimIndex &&
    players[killerIndex]?.alive
  ) {
    applyDeathCascade(players, stateMeta, killerIndex, 'terrorist_blast', null);
  }

  // Sorcerer Soul-Link: when Sorcerer dies, the player they revived dies immediately too!
  if (
    victim.role === 'sorcerer' &&
    stateMeta.sorcererRevivedIndex !== null &&
    players[stateMeta.sorcererRevivedIndex]?.alive
  ) {
    applyDeathCascade(
      players,
      stateMeta,
      stateMeta.sorcererRevivedIndex,
      'sorcerer_link',
      null,
    );
  }
}

export function resolveWerewolfNight(
  state: WerewolfSessionState,
  actions: WerewolfNightActions,
): WerewolfSessionState {
  if (state.finished) return state;

  const players = state.players.map((p) => ({ ...p }));
  const events: WerewolfEvent[] = [];
  const pendingHunterIndices = [...state.pendingHunterIndices];
  let vigilanteBullets = state.vigilanteBullets;
  let sorcererReviveUsed = state.sorcererReviveUsed;
  let sorcererRevivedIndex = state.sorcererRevivedIndex;

  // Validate Guard protection (cannot protect same player 2 nights in a row)
  const guardAlive = players.some((p) => p.alive && p.role === 'guard');
  const guardedTarget =
    guardAlive &&
    actions.guardTarget !== null &&
    actions.guardTarget !== state.lastGuardedIndex &&
    players[actions.guardTarget]?.alive
      ? actions.guardTarget
      : null;

  const meta = {
    cycle: state.cycle,
    sorcererRevivedIndex,
    pendingHunterIndices,
    events,
  };

  // 1. Werewolf night attack (blocked if guarded)
  const aliveWolves = players.filter((p) => p.alive && p.role === 'werewolf');
  if (
    aliveWolves.length > 0 &&
    actions.werewolfTarget !== null &&
    players[actions.werewolfTarget]?.alive &&
    actions.werewolfTarget !== guardedTarget
  ) {
    const killerIdx =
      actions.werewolfKillerIndex !== null &&
      players[actions.werewolfKillerIndex]?.alive &&
      players[actions.werewolfKillerIndex]?.role === 'werewolf'
        ? actions.werewolfKillerIndex
        : aliveWolves[0]!.index;
    applyDeathCascade(players, meta, actions.werewolfTarget, 'werewolf_attack', killerIdx);
  }

  // 2. Vigilante 1x night shot (blocked if guarded; bullet still spent if fired!)
  const vigPlayer = players.find((p) => p.role === 'vigilante');
  const vigWasAliveAtStart = state.players.some((p) => p.alive && p.role === 'vigilante');
  if (
    vigWasAliveAtStart &&
    vigPlayer &&
    vigilanteBullets > 0 &&
    actions.vigilanteTarget !== null &&
    players[actions.vigilanteTarget] !== undefined
  ) {
    vigilanteBullets = 0;
    if (actions.vigilanteTarget !== guardedTarget && players[actions.vigilanteTarget]?.alive) {
      applyDeathCascade(
        players,
        meta,
        actions.vigilanteTarget,
        'vigilante_shot',
        vigPlayer.index,
      );
    }
  }

  // 3. Sorcerer 1x revive (succeeds only if Sorcerer is still alive at dawn!)
  const sorcererAlive = players.some((p) => p.alive && p.role === 'sorcerer');
  if (
    sorcererAlive &&
    !sorcererReviveUsed &&
    actions.sorcererReviveTarget !== null &&
    players[actions.sorcererReviveTarget] &&
    !players[actions.sorcererReviveTarget]!.alive
  ) {
    const revived = players[actions.sorcererReviveTarget]!;
    revived.alive = true;
    revived.deathCause = undefined;
    revived.diedOnCycle = undefined;
    sorcererReviveUsed = true;
    sorcererRevivedIndex = revived.index;
    meta.sorcererRevivedIndex = revived.index;
    events.push({ type: 'revived', playerIndex: revived.index });
  }

  if (events.length === 0) {
    events.push({ type: 'saved_peaceful' });
  }

  // Only evaluate game-over immediately if no Hunter still has a pending revenge shot
  const canEndNow = meta.pendingHunterIndices.length === 0;
  const winner = canEndNow ? evaluateWerewolfWinner(players) : null;

  return {
    ...state,
    players,
    lastGuardedIndex: guardedTarget,
    vigilanteBullets,
    sorcererReviveUsed,
    sorcererRevivedIndex,
    pendingHunterIndices: meta.pendingHunterIndices,
    lastEvents: events,
    winner,
    finished: winner !== null,
  };
}

export function resolveWerewolfDayVote(
  state: WerewolfSessionState,
  targetIndex: number | null,
): WerewolfSessionState {
  if (state.finished) return state;

  // Skip / Tie vote: nobody dies, advance to next Night
  if (targetIndex === null || !state.players[targetIndex]?.alive) {
    return {
      ...state,
      cycle: state.cycle + 1,
      lastEvents: [{ type: 'saved_peaceful' }],
    };
  }

  const players = state.players.map((p) => ({ ...p }));
  const target = players[targetIndex]!;

  // Special Rule: If Terrorist is eliminated by Day Vote, Terrorist explodes & WINS immediately!
  if (target.role === 'terrorist') {
    target.alive = false;
    target.deathCause = 'day_vote';
    target.diedOnCycle = state.cycle;
    return {
      ...state,
      players,
      lastEvents: [{ type: 'terrorist_vote_win', playerIndex: targetIndex, cause: 'day_vote' }],
      winner: 'terrorist',
      finished: true,
    };
  }

  const events: WerewolfEvent[] = [];
  const pendingHunterIndices = [...state.pendingHunterIndices];
  const meta = {
    cycle: state.cycle,
    sorcererRevivedIndex: state.sorcererRevivedIndex,
    pendingHunterIndices,
    events,
  };

  applyDeathCascade(players, meta, targetIndex, 'day_vote', null);

  const canEndNow = meta.pendingHunterIndices.length === 0;
  const winner = canEndNow ? evaluateWerewolfWinner(players) : null;

  return {
    ...state,
    players,
    cycle: winner || !canEndNow ? state.cycle : state.cycle + 1,
    pendingHunterIndices: meta.pendingHunterIndices,
    lastEvents: events,
    winner,
    finished: winner !== null,
  };
}

export function resolveHunterShot(
  state: WerewolfSessionState,
  hunterIndex: number,
  targetIndex: number | null,
  advanceCycleAfter = false,
): WerewolfSessionState {
  if (state.finished) return state;
  const remainingHunters = state.pendingHunterIndices.filter((idx) => idx !== hunterIndex);
  const players = state.players.map((p) => ({ ...p }));
  const events: WerewolfEvent[] = [];
  const meta = {
    cycle: state.cycle,
    sorcererRevivedIndex: state.sorcererRevivedIndex,
    pendingHunterIndices: remainingHunters,
    events,
  };

  if (targetIndex !== null && players[targetIndex]?.alive) {
    applyDeathCascade(players, meta, targetIndex, 'hunter_shot', hunterIndex);
  }

  const canEndNow = meta.pendingHunterIndices.length === 0;
  const winner = canEndNow ? evaluateWerewolfWinner(players) : null;

  return {
    ...state,
    players,
    cycle: advanceCycleAfter && canEndNow && !winner ? state.cycle + 1 : state.cycle,
    pendingHunterIndices: meta.pendingHunterIndices,
    lastEvents: events.length > 0 ? [...state.lastEvents, ...events] : state.lastEvents,
    winner,
    finished: winner !== null,
  };
}
