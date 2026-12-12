import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  Check,
  Crosshair,
  Eye,
  EyeOff,
  Flame,
  HeartPulse,
  Minus,
  Moon,
  Plus,
  RotateCcw,
  Shield,
  Skull,
  Sparkles,
  Sun,
  Target,
  Trophy,
  UserCheck,
  Users,
} from 'lucide-react';
import { triggerHaptic } from '../../../audio/haptics';
import { sfxEngine } from '../../../audio/sfxEngine';
import { TabletopShell } from '../../../components/layout/TabletopShell';
import { ExitGameConfirmModal } from '../../../components/shared/ExitGameConfirmModal';
import { PaginatedRosterSetup } from '../../../components/shared/PaginatedRosterSetup';
import { SecretRevealCurtain } from '../../../components/shared/SecretRevealCurtain';
import { HoldConfirmButton } from '../../../components/ui/HoldConfirmButton';
import { StageTransition } from '../../../components/ui/StageTransition';
import { useI18n } from '../../../content/i18n';
import {
  adjustWerewolfCount,
  createWerewolfSession,
  getMaxWerewolves,
  getRecommendedWerewolfRoles,
  inspectWithSeer,
  normalizeWerewolfRoleCounts,
  resolveHunterShot,
  resolveWerewolfDayVote,
  resolveWerewolfNight,
  toggleWerewolfSpecialRole,
  WEREWOLF_SPECIAL_ROLES,
  type WerewolfDeathCause,
  type WerewolfNightActions,
  type WerewolfPlayStyle,
  type WerewolfRoleCounts,
  type WerewolfSessionState,
  type WerewolfSpecialRole,
} from '../../../engine/werewolf';
import { loadSavedGameState, saveGameState } from '../../../store/gamePersistence';
import { resolvePlayerNames, useAppStore } from '../../../store/useAppStore';

interface WerewolfGameProps {
  onBack: () => void;
  onOpenSettings: () => void;
}

type WerewolfPhase =
  | 'setup_players'
  | 'setup_rules'
  | 'role_reveal'
  | 'night'
  | 'dawn'
  | 'hunter_revenge'
  | 'day_vote'
  | 'day_result'
  | 'summary';

type ModeratorStepRole = 'werewolf' | 'guard' | 'seer' | 'vigilante' | 'sorcerer';

interface SavedWerewolfState {
  phase: WerewolfPhase;
  playStyle: WerewolfPlayStyle;
  roleCounts: WerewolfRoleCounts;
  revealIndex: number;
  nightStepIdx: number;
  nightActions: WerewolfNightActions;
  hunterAdvanceCycle: boolean;
  session: WerewolfSessionState | null;
}

const EMPTY_NIGHT: WerewolfNightActions = {
  guardTarget: null,
  werewolfTarget: null,
  werewolfKillerIndex: null,
  vigilanteTarget: null,
  seerTarget: null,
  sorcererReviveTarget: null,
};

function getModeratorSteps(session: WerewolfSessionState): ModeratorStepRole[] {
  const steps: ModeratorStepRole[] = [];
  if (session.players.some((p) => p.alive && p.role === 'werewolf')) steps.push('werewolf');
  if (session.players.some((p) => p.alive && p.role === 'guard')) steps.push('guard');
  if (session.players.some((p) => p.alive && p.role === 'seer')) steps.push('seer');
  if (
    session.vigilanteBullets > 0 &&
    session.players.some((p) => p.alive && p.role === 'vigilante')
  ) {
    steps.push('vigilante');
  }
  if (
    !session.sorcererReviveUsed &&
    session.players.some((p) => p.alive && p.role === 'sorcerer') &&
    session.players.some((p) => !p.alive)
  ) {
    steps.push('sorcerer');
  }
  return steps;
}

export function WerewolfGame({ onBack, onOpenSettings }: WerewolfGameProps) {
  const dict = useI18n();
  const players = useAppStore((s) => s.players);
  const lowMotion = useAppStore((s) => s.lowMotion);

  const [savedInit] = useState<SavedWerewolfState | null>(() =>
    loadSavedGameState<SavedWerewolfState>('werewolf'),
  );

  const clampedPlayerCount = Math.max(5, Math.min(15, players.length));

  const [phase, setPhase] = useState<WerewolfPhase>(() => savedInit?.phase ?? 'setup_players');
  const [playStyle, setPlayStyle] = useState<WerewolfPlayStyle>(
    () => savedInit?.playStyle ?? 'moderator',
  );
  const [roleCounts, setRoleCounts] = useState<WerewolfRoleCounts>(
    () => savedInit?.roleCounts ?? getRecommendedWerewolfRoles(clampedPlayerCount),
  );
  const [revealIndex, setRevealIndex] = useState<number>(() => savedInit?.revealIndex ?? 0);
  const [nightStepIdx, setNightStepIdx] = useState<number>(() => savedInit?.nightStepIdx ?? 0);
  const [nightActions, setNightActions] = useState<WerewolfNightActions>(
    () => savedInit?.nightActions ?? { ...EMPTY_NIGHT },
  );
  const [hunterAdvanceCycle, setHunterAdvanceCycle] = useState<boolean>(
    () => savedInit?.hunterAdvanceCycle ?? false,
  );
  const [session, setSession] = useState<WerewolfSessionState | null>(
    () => savedInit?.session ?? null,
  );

  const [passUnlockedKey, setPassUnlockedKey] = useState<string | null>(null);
  const [seerCheckedTarget, setSeerCheckedTarget] = useState<number | null>(null);
  const [selectedVoteIndex, setSelectedVoteIndex] = useState<number | null>(null);
  const [selectedHunterTarget, setSelectedHunterTarget] = useState<number | null>(null);
  const [exitModalOpen, setExitModalOpen] = useState(false);

  const safeRoleCounts = normalizeWerewolfRoleCounts(roleCounts, clampedPlayerCount);
  const maxWolves = getMaxWerewolves(clampedPlayerCount);

  useEffect(() => {
    saveGameState<SavedWerewolfState>('werewolf', {
      phase,
      playStyle,
      roleCounts: safeRoleCounts,
      revealIndex,
      nightStepIdx,
      nightActions,
      hunterAdvanceCycle,
      session,
    });
  }, [
    phase,
    playStyle,
    safeRoleCounts,
    revealIndex,
    nightStepIdx,
    nightActions,
    hunterAdvanceCycle,
    session,
  ]);

  const isMatchActive =
    phase === 'role_reveal' ||
    phase === 'night' ||
    phase === 'dawn' ||
    phase === 'hunter_revenge' ||
    phase === 'day_vote' ||
    phase === 'day_result';

  const handleRequestBack = () => {
    if (isMatchActive) {
      setExitModalOpen(true);
    } else {
      onBack();
    }
  };

  const handleAdjustWolves = (delta: 1 | -1) => {
    sfxEngine.playTap();
    triggerHaptic('toggle', lowMotion);
    setRoleCounts((prev) => adjustWerewolfCount(prev, clampedPlayerCount, delta));
  };

  const handleToggleSpecial = (role: WerewolfSpecialRole) => {
    sfxEngine.playTap();
    triggerHaptic('toggle', lowMotion);
    setRoleCounts((prev) => toggleWerewolfSpecialRole(prev, clampedPlayerCount, role));
  };

  const startSession = () => {
    const names = resolvePlayerNames(players).slice(0, 15);
    const next = createWerewolfSession({
      players: names,
      playStyle,
      roleCounts: safeRoleCounts,
    });
    setSession(next);
    setRevealIndex(0);
    setNightStepIdx(0);
    setNightActions({ ...EMPTY_NIGHT });
    setSeerCheckedTarget(null);
    setSelectedVoteIndex(null);
    setSelectedHunterTarget(null);
    setPassUnlockedKey(null);
    setPhase('role_reveal');
  };

  const beginNight = () => {
    setNightStepIdx(0);
    setNightActions({ ...EMPTY_NIGHT });
    setSeerCheckedTarget(null);
    setPassUnlockedKey(null);
    setPhase('night');
  };

  const finishNightResolution = (finalActions: WerewolfNightActions) => {
    if (!session) return;
    const next = resolveWerewolfNight(session, finalActions);
    setSession(next);
    setNightActions({ ...EMPTY_NIGHT });
    setSeerCheckedTarget(null);
    setPassUnlockedKey(null);
    setHunterAdvanceCycle(false);
    setPhase('dawn');
  };

  const handleConfirmDayVote = (targetIdx: number | null) => {
    if (!session) return;
    const next = resolveWerewolfDayVote(session, targetIdx);
    setSession(next);
    setSelectedVoteIndex(null);

    if (next.finished) {
      setPhase('summary');
    } else if (next.pendingHunterIndices.length > 0) {
      setSelectedHunterTarget(null);
      setHunterAdvanceCycle(true);
      setPhase('hunter_revenge');
    } else if (targetIdx === null) {
      beginNight();
    } else {
      setPhase('day_result');
    }
  };

  const handleConfirmHunterShot = () => {
    if (!session) return;
    const hunterIdx = session.pendingHunterIndices[0];
    if (hunterIdx === undefined) return;
    const next = resolveHunterShot(session, hunterIdx, selectedHunterTarget, hunterAdvanceCycle);
    setSession(next);
    setSelectedHunterTarget(null);

    if (next.finished) {
      setPhase('summary');
    } else if (next.pendingHunterIndices.length > 0) {
      setPhase('hunter_revenge');
    } else if (hunterAdvanceCycle) {
      setPhase('day_result');
    } else {
      setPhase('day_vote');
    }
  };

  const causeText = (cause?: WerewolfDeathCause): string => {
    if (cause === 'werewolf_attack') return dict.werewolf.causeWolf;
    if (cause === 'vigilante_shot') return dict.werewolf.causeVigilante;
    if (cause === 'terrorist_blast') return dict.werewolf.causeBlast;
    if (cause === 'sorcerer_link') return dict.werewolf.causeSorcererLink;
    if (cause === 'hunter_shot') return dict.werewolf.causeHunter;
    return dict.werewolf.causeVote;
  };

  const winnerTitle = (): string => {
    if (!session) return dict.common.summaryTitle;
    if (session.winner === 'village') return dict.werewolf.winVillage;
    if (session.winner === 'werewolves') return dict.werewolf.winWerewolves;
    if (session.winner === 'terrorist') return dict.werewolf.winTerrorist;
    return dict.werewolf.winDraw;
  };

  const revealPlayer = session?.players[revealIndex];
  const alivePlayers = session ? session.players.filter((p) => p.alive) : [];
  const deadPlayers = session ? session.players.filter((p) => !p.alive) : [];

  const modSteps = session ? getModeratorSteps(session) : [];
  const currentModRole = modSteps[nightStepIdx];

  const passPlayer =
    session && session.playStyle === 'pass_and_play' ? alivePlayers[nightStepIdx] : undefined;
  const passTurnKey = session && passPlayer ? `ww-n${session.cycle}-p${passPlayer.index}` : '';
  const isPassUnlocked = passUnlockedKey === passTurnKey && passTurnKey !== '';

  const activeHunter =
    session && session.pendingHunterIndices.length > 0
      ? session.players[session.pendingHunterIndices[0]!]
      : undefined;

  const renderRoleActionPicker = (
    role: ModeratorStepRole,
    actorIndex: number | null,
    isDark: boolean,
  ) => {
    if (!session) return null;
    const isSorcerer = role === 'sorcerer';
    const isSeer = role === 'seer';
    const isGuard = role === 'guard';
    const isWolf = role === 'werewolf';
    const isVigilante = role === 'vigilante';

    const candidates = isSorcerer ? deadPlayers : alivePlayers;
    const selectedTarget = isWolf
      ? nightActions.werewolfTarget
      : isGuard
        ? nightActions.guardTarget
        : isSeer
          ? nightActions.seerTarget
          : isVigilante
            ? nightActions.vigilanteTarget
            : nightActions.sorcererReviveTarget;

    const selectTarget = (idx: number | null) => {
      sfxEngine.playTap();
      triggerHaptic('toggle', lowMotion);
      if (isWolf) {
        setNightActions((a) => ({
          ...a,
          werewolfTarget: idx,
          werewolfKillerIndex: idx !== null ? (actorIndex ?? a.werewolfKillerIndex) : null,
        }));
      } else if (isGuard) {
        setNightActions((a) => ({ ...a, guardTarget: idx }));
      } else if (isSeer) {
        setNightActions((a) => ({ ...a, seerTarget: idx }));
        setSeerCheckedTarget(idx);
      } else if (isVigilante) {
        setNightActions((a) => ({ ...a, vigilanteTarget: idx }));
      } else if (isSorcerer) {
        setNightActions((a) => ({ ...a, sorcererReviveTarget: idx }));
      }
    };

    const seerResult =
      isSeer && seerCheckedTarget !== null
        ? inspectWithSeer(session.players, seerCheckedTarget)
        : null;

    return (
      <div className="flex w-full flex-col gap-2.5">
        {isVigilante && (
          <div className="text-center text-xs font-bold text-[#D5A86E]">
            {dict.werewolf.bulletsLeft}: {session.vigilanteBullets}
          </div>
        )}
        {isSorcerer && candidates.length === 0 && (
          <p className="text-center text-xs font-semibold opacity-80">{dict.werewolf.noDeadYet}</p>
        )}

        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
          {candidates.map((p) => {
            const disabled =
              (isGuard && p.index === session.lastGuardedIndex) ||
              (isSeer && actorIndex !== null && p.index === actorIndex);
            const selected = selectedTarget === p.index;
            return (
              <button
                key={p.index}
                type="button"
                disabled={disabled}
                onClick={() => selectTarget(selected ? null : p.index)}
                className={`tactile-control btn-bouncy truncate border-2 px-2.5 py-2 text-xs font-extrabold disabled:cursor-not-allowed disabled:opacity-35 sm:text-sm ${
                  selected
                    ? 'border-[#FCF8F2] bg-[var(--accent-primary)] text-[#FCF8F2]'
                    : isDark
                      ? 'border-[#4A3F38] bg-[#26201D] text-[#FCF8F2] hover:border-[#DC937B]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]'
                }`}
              >
                {p.name}
              </button>
            );
          })}
        </div>

        {(isVigilante || isSorcerer || isGuard) && (
          <button
            type="button"
            onClick={() => selectTarget(null)}
            className={`tactile-chip mx-auto border px-3 py-1 text-xs font-bold ${
              selectedTarget === null
                ? 'border-[var(--accent-warm)] bg-[var(--accent-warm)] text-[#FCF8F2]'
                : isDark
                  ? 'border-[#4A3F38] bg-transparent text-[#BFB1A4]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
            }`}
          >
            {dict.werewolf.passSkipAction}
          </button>
        )}

        {seerResult && (
          <div
            className={`rounded-[6px] border-2 px-3 py-2 text-center text-xs font-extrabold sm:text-sm ${
              seerResult === 'werewolf'
                ? 'border-[var(--accent-danger)] bg-[var(--accent-danger)] text-[#FCF8F2]'
                : 'border-[var(--accent-secondary)] bg-[var(--accent-secondary)] text-[#FCF8F2]'
            }`}
          >
            {seerResult === 'werewolf'
              ? dict.werewolf.modSeerResultWolf
              : dict.werewolf.modSeerResultSafe}
          </div>
        )}
      </div>
    );
  };

  return (
    <TabletopShell
      title={dict.games.werewolf.title}
      subtitle={
        session && isMatchActive
          ? `${phase === 'night' ? dict.werewolf.nightLabel : dict.werewolf.dayLabel} ${session.cycle} · ${alivePlayers.length}/${session.players.length}`
          : dict.games.werewolf.players
      }
      onBack={handleRequestBack}
      onOpenSettings={onOpenSettings}
      dock={
        phase === 'setup_players' ? (
          <button
            type="button"
            onClick={() => {
              sfxEngine.playTap();
              triggerHaptic('tap', lowMotion);
              setRoleCounts(getRecommendedWerewolfRoles(clampedPlayerCount));
              setPhase('setup_rules');
            }}
            className="tactile-control btn-bouncy flex h-11 w-full items-center justify-center border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] text-sm font-bold text-[var(--text-on-accent)] sm:h-12 sm:text-base"
          >
            {dict.app.nextTurn}
          </button>
        ) : phase === 'setup_rules' ? (
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                triggerHaptic('tap', lowMotion);
                setPhase('setup_players');
              }}
              className="tactile-control btn-bouncy flex h-11 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-bold text-[var(--text-primary)] sm:h-12"
            >
              {dict.app.back}
            </button>
            <button
              type="button"
              onClick={() => {
                sfxEngine.playConfirmDone();
                triggerHaptic('confirm', lowMotion);
                startSession();
              }}
              className="tactile-control btn-bouncy col-span-2 flex h-11 items-center justify-center border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] text-sm font-bold text-[var(--text-on-accent)] sm:h-12 sm:text-base"
            >
              {dict.app.startGame}
            </button>
          </div>
        ) : phase === 'day_vote' ? (
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                triggerHaptic('tap', lowMotion);
                handleConfirmDayVote(null);
              }}
              className="tactile-control btn-bouncy flex h-11 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-2 text-xs font-bold text-[var(--text-primary)] sm:h-12 sm:text-sm"
            >
              {dict.werewolf.daySkipVote}
            </button>
            <div className="col-span-2">
              <HoldConfirmButton
                disabled={selectedVoteIndex === null}
                label={dict.werewolf.dayConfirmVote}
                variant="danger"
                onConfirm={() => handleConfirmDayVote(selectedVoteIndex)}
              />
            </div>
          </div>
        ) : phase === 'hunter_revenge' ? (
          <HoldConfirmButton
            disabled={selectedHunterTarget === null}
            label={dict.werewolf.hunterShootBtn}
            variant="danger"
            onConfirm={handleConfirmHunterShot}
          />
        ) : null
      }
    >
      {/* Step 1: Roster (5–15 Players) */}
      {phase === 'setup_players' && (
        <StageTransition transitionKey="ww-players" variant="slide" className="pointer-events-auto">
          <div className="tactile-card mx-auto w-full max-w-4xl p-3 sm:p-5">
            <PaginatedRosterSetup minPlayers={5} maxPlayers={15} />
          </div>
        </StageTransition>
      )}

      {/* Step 2: Moderator vs Pass-and-Play + 8 Custom Roles */}
      {phase === 'setup_rules' && (
        <StageTransition transitionKey="ww-rules" variant="slide" className="pointer-events-auto">
          <div className="tactile-card mx-auto flex w-full max-w-4xl flex-col gap-3 p-3 sm:p-5">
            {/* Play Style Picker */}
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {dict.werewolf.playStyleTitle}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ['moderator', dict.werewolf.moderatorStyle, dict.werewolf.moderatorStyleDesc, UserCheck],
                    ['pass_and_play', dict.werewolf.passStyle, dict.werewolf.passStyleDesc, Users],
                  ] as const
                ).map(([val, title, desc, Icon]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => {
                      sfxEngine.playTap();
                      triggerHaptic('toggle', lowMotion);
                      setPlayStyle(val);
                    }}
                    className={`tactile-control btn-bouncy border-2 p-2.5 text-left ${
                      playStyle === val
                        ? 'border-[var(--border-ink)] bg-[var(--accent-secondary)] text-[var(--text-on-accent)]'
                        : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-extrabold sm:text-sm">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{title}</span>
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-[11px] opacity-90">{desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Core Roles Strip: Werewolf (min 1) + Villager (Auto-Balanced Remainder) */}
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  {dict.werewolf.coreRolesTitle} ·{' '}
                  <span className="font-mono-num text-[var(--text-primary)]">
                    {clampedPlayerCount}/{clampedPlayerCount}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    sfxEngine.playTap();
                    triggerHaptic('tap', lowMotion);
                    setRoleCounts(getRecommendedWerewolfRoles(clampedPlayerCount));
                  }}
                  className="flex items-center gap-1 text-xs font-bold text-[var(--accent-primary)] hover:underline"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{dict.werewolf.resetPreset}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {/* Werewolf Core Stepper (Min 1) */}
                <div className="flex items-center justify-between gap-2 rounded-[6px] border-2 border-[var(--accent-danger)] bg-[var(--bg-surface)] px-3 py-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[var(--accent-danger)] text-[var(--text-on-accent)]">
                      <Moon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-extrabold text-[var(--text-primary)]">
                        {dict.werewolf.roles.werewolf.name}
                      </div>
                      <div className="text-[11px] font-semibold text-[var(--text-muted)]">
                        {dict.werewolf.wolfMinHint}
                      </div>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Decrease werewolf"
                      disabled={safeRoleCounts.werewolf <= 1}
                      onClick={() => handleAdjustWolves(-1)}
                      className="tactile-control btn-bouncy flex h-7 w-7 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] disabled:opacity-35"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span
                      data-testid="werewolf-count"
                      className="w-5 text-center font-mono-num text-sm font-extrabold text-[var(--text-primary)]"
                    >
                      {safeRoleCounts.werewolf}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase werewolf"
                      disabled={
                        safeRoleCounts.werewolf >= maxWolves || safeRoleCounts.villager <= 1
                      }
                      onClick={() => handleAdjustWolves(1)}
                      className="tactile-control btn-bouncy flex h-7 w-7 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] disabled:opacity-35"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Villager Auto-Remainder Indicator */}
                <div className="flex items-center justify-between gap-2 rounded-[6px] border-2 border-[var(--accent-secondary)] bg-[var(--accent-secondary)]/10 px-3 py-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[var(--accent-secondary)] text-[var(--text-on-accent)]">
                      <Users className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-extrabold text-[var(--text-primary)]">
                        {dict.werewolf.roles.villager.name}
                      </div>
                      <div className="text-[11px] font-semibold text-[var(--accent-secondary)]">
                        {dict.werewolf.villagerAutoHint}
                      </div>
                    </div>
                  </div>
                  <span
                    data-testid="villager-count"
                    className="tactile-chip min-w-[2.25rem] border-2 border-[var(--accent-secondary)] bg-[var(--bg-surface)] px-2 py-0.5 text-center font-mono-num text-base font-extrabold text-[var(--text-primary)]"
                  >
                    {safeRoleCounts.villager}
                  </span>
                </div>
              </div>
            </div>

            {/* Special Roles: Clean 1-Tap Toggle Cards (Pulling from Villager automatically) */}
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {dict.werewolf.specialRolesTitle}
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {WEREWOLF_SPECIAL_ROLES.map((r) => {
                  const active = safeRoleCounts[r] > 0;
                  const canAdd = safeRoleCounts.villager > 1;
                  const Icon =
                    r === 'guard'
                      ? Shield
                      : r === 'seer'
                        ? Eye
                        : r === 'vigilante'
                          ? Crosshair
                          : r === 'hunter'
                            ? Target
                            : r === 'terrorist'
                              ? Flame
                              : Sparkles;
                  return (
                    <button
                      key={r}
                      type="button"
                      aria-pressed={active}
                      disabled={!active && !canAdd}
                      onClick={() => handleToggleSpecial(r)}
                      className={`tactile-control btn-bouncy flex items-center justify-between gap-2 border-2 px-2.5 py-2 text-left disabled:cursor-not-allowed disabled:opacity-40 ${
                        active
                          ? 'border-[var(--border-ink)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
                          : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <Icon className="h-4 w-4 shrink-0" />
                        <div className="min-w-0">
                          <div className="truncate text-xs font-extrabold sm:text-sm">
                            {dict.werewolf.roles[r].name}
                          </div>
                          <div
                            className={`truncate text-[10px] font-semibold ${
                              active ? 'opacity-90' : 'text-[var(--text-muted)]'
                            }`}
                          >
                            {dict.werewolf.roleShort[r]}
                          </div>
                        </div>
                      </div>
                      {active && <Check className="h-4 w-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </StageTransition>
      )}

      {/* Step 3: Private Role Reveal Curtain */}
      {phase === 'role_reveal' && session && revealPlayer && (
        <SecretRevealCurtain
          passKey={`ww-rev-${revealIndex}`}
          passLabel={dict.curtain.passTo}
          playerName={revealPlayer.name}
          stepText={`${revealIndex + 1}/${session.players.length}`}
          holdToPeekLabel={dict.curtain.holdToPeek}
          releaseToHideHint={dict.curtain.releaseToHide}
          peekFirstHint={dict.curtain.peekFirstHint}
          exitLabel={dict.app.back}
          onRequestExit={handleRequestBack}
          confirmLabel={
            revealIndex + 1 < session.players.length
              ? dict.curtain.confirmPass
              : dict.werewolf.toNightBtn
          }
          secretContent={
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#BFB1A4]">
                {dict.werewolf.yourRole}
              </span>
              <p className="font-display text-3xl font-extrabold text-[#FCF8F2]">
                {dict.werewolf.roles[revealPlayer.role].name}
              </p>
              <p className="max-w-sm text-sm font-medium text-[#E5D7C6]">
                {dict.werewolf.roles[revealPlayer.role].desc}
              </p>
              {revealPlayer.role === 'werewolf' &&
                session.players.filter((p) => p.role === 'werewolf' && p.index !== revealPlayer.index)
                  .length > 0 && (
                  <div className="mt-1 rounded-[6px] border border-[#99383F] bg-[#2D1A1C] px-3 py-1.5 text-xs font-bold text-[#F2B8BC]">
                    {dict.werewolf.fellowWolves}:{' '}
                    {session.players
                      .filter((p) => p.role === 'werewolf' && p.index !== revealPlayer.index)
                      .map((p) => p.name)
                      .join(', ')}
                  </div>
                )}
            </div>
          }
          onConfirmNext={() => {
            if (revealIndex + 1 < session.players.length) {
              setRevealIndex(revealIndex + 1);
            } else {
              beginNight();
            }
          }}
        />
      )}

      {/* Step 4A: Moderator Night Console */}
      {phase === 'night' && session && session.playStyle === 'moderator' && currentModRole && (
        <StageTransition
          transitionKey={`ww-mod-${session.cycle}-${nightStepIdx}`}
          variant="card"
          className="pointer-events-auto mx-auto w-full max-w-2xl"
        >
          <div className="tactile-card flex flex-col gap-3 border-[var(--border-ink)] bg-[#1F1B19] p-4 text-[#FCF8F2] sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Moon className="h-5 w-5 text-[#D5A86E]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#BFB1A4]">
                  {dict.werewolf.nightLabel} {session.cycle} · {nightStepIdx + 1}/{modSteps.length}
                </span>
              </div>
              <span className="text-xs font-semibold text-[#BFB1A4]">
                {session.players
                  .filter((p) => p.alive && p.role === currentModRole)
                  .map((p) => p.name)
                  .join(', ')}
              </span>
            </div>

            <div>
              <h2 className="font-display text-xl font-extrabold text-[#FCF8F2] sm:text-2xl">
                {dict.werewolf.modWakePrompt}: {dict.werewolf.roles[currentModRole].name}
              </h2>
              <p className="mt-0.5 text-xs text-[#BFB1A4]">
                {dict.werewolf.roles[currentModRole].desc}
              </p>
            </div>

            {renderRoleActionPicker(currentModRole, null, true)}

            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                triggerHaptic('tap', lowMotion);
                setSeerCheckedTarget(null);
                if (nightStepIdx + 1 < modSteps.length) {
                  setNightStepIdx(nightStepIdx + 1);
                } else {
                  finishNightResolution(nightActions);
                }
              }}
              className="tactile-control btn-bouncy mt-1 flex h-11 w-full items-center justify-center border-2 border-[#FCF8F2] bg-[var(--accent-primary)] text-sm font-extrabold text-[#FCF8F2]"
            >
              {nightStepIdx + 1 < modSteps.length
                ? dict.werewolf.modNextStep
                : dict.werewolf.modFinishNight}
            </button>
          </div>
        </StageTransition>
      )}

      {/* Step 4B: Pass-and-Play Full-Screen Dark Night Curtain */}
      {phase === 'night' &&
        session &&
        session.playStyle === 'pass_and_play' &&
        passPlayer &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            data-testid="werewolf-night-curtain"
            className="pointer-events-auto fixed inset-0 z-50 flex h-[100dvh] w-[100dvw] flex-col justify-between overflow-hidden bg-[#171412] px-4 py-5 text-[#FCF8F2] select-none sm:px-8 sm:py-7"
          >
            <div className="mx-auto flex w-full max-w-xl flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    sfxEngine.playTap();
                    triggerHaptic('tap', lowMotion);
                    handleRequestBack();
                  }}
                  aria-label={dict.app.back}
                  className="tactile-control btn-bouncy flex h-9 items-center gap-1.5 border-2 border-[#463C35] bg-[#241E1B] px-3 text-xs font-bold text-[#FCF8F2] hover:border-[#DC937B]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{dict.app.back}</span>
                </button>
                <span className="shrink-0 rounded-[6px] border-2 border-[#463C35] bg-[#241E1B] px-3 py-1 font-mono-num text-xs font-extrabold text-[#E5D7C6]">
                  {nightStepIdx + 1}/{alivePlayers.length}
                </span>
              </div>
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#D5A86E]">
                  <Moon className="h-3.5 w-3.5" />
                  {dict.werewolf.nightLabel} {session.cycle} · {dict.curtain.passTo}
                </p>
                <h2 className="truncate font-display text-2xl font-extrabold text-[#FCF8F2] sm:text-3xl">
                  {passPlayer.name}
                </h2>
              </div>
            </div>

            <div className="mx-auto flex min-h-0 w-full max-w-xl flex-1 flex-col items-center justify-center py-3">
              {!isPassUnlocked ? (
                <div className="flex w-full flex-col items-center gap-4 rounded-[10px] border-2 border-[#3E352F] bg-[#1F1A18] p-6 text-center">
                  <EyeOff className="h-9 w-9 text-[#9E8E81]" />
                  <p className="text-sm font-semibold text-[#BFB1A4]">
                    {dict.curtain.releaseToHide}
                  </p>
                  <HoldConfirmButton
                    label={dict.curtain.holdToPeek}
                    onConfirm={() => {
                      setSeerCheckedTarget(null);
                      setPassUnlockedKey(passTurnKey);
                    }}
                  />
                </div>
              ) : (
                <div className="flex w-full flex-col gap-3 rounded-[10px] border-2 border-[#DC937B] bg-[#241E1B] p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#DC937B]">
                      <Eye className="h-4 w-4" />
                      {dict.werewolf.roles[passPlayer.role].name}
                    </span>
                  </div>

                  {passPlayer.role === 'werewolf' ||
                  passPlayer.role === 'guard' ||
                  passPlayer.role === 'seer' ||
                  (passPlayer.role === 'vigilante' && session.vigilanteBullets > 0) ||
                  (passPlayer.role === 'sorcerer' && !session.sorcererReviveUsed) ? (
                    <>
                      <p className="text-xs font-medium text-[#E5D7C6]">
                        {dict.werewolf.roles[passPlayer.role].desc}
                      </p>
                      {renderRoleActionPicker(passPlayer.role, passPlayer.index, true)}
                    </>
                  ) : (
                    <div className="flex flex-col items-center gap-2 py-6 text-center">
                      <Moon className="h-8 w-8 text-[#D5A86E]" />
                      <h3 className="font-display text-xl font-extrabold text-[#FCF8F2]">
                        {dict.werewolf.passQuietNight}
                      </h3>
                      <p className="max-w-xs text-xs text-[#BFB1A4]">
                        {dict.werewolf.passQuietNightDesc}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="mx-auto w-full max-w-xl">
              {isPassUnlocked && (
                <HoldConfirmButton
                  label={
                    nightStepIdx + 1 < alivePlayers.length
                      ? dict.curtain.confirmPass
                      : dict.werewolf.modFinishNight
                  }
                  onConfirm={() => {
                    setPassUnlockedKey(null);
                    setSeerCheckedTarget(null);
                    if (nightStepIdx + 1 < alivePlayers.length) {
                      setNightStepIdx(nightStepIdx + 1);
                    } else {
                      finishNightResolution(nightActions);
                    }
                  }}
                />
              )}
            </div>
          </div>,
          document.body,
        )}

      {/* Step 5: Dawn Report */}
      {phase === 'dawn' && session && (
        <StageTransition
          transitionKey={`ww-dawn-${session.cycle}`}
          variant="pop"
          className="pointer-events-auto mx-auto w-full max-w-lg"
        >
          <div className="tactile-card flex flex-col gap-4 p-5 text-center sm:p-6">
            <div className="flex flex-col items-center gap-1">
              <Sun className="h-9 w-9 text-[var(--accent-warm)]" />
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
                {dict.werewolf.dayLabel} {session.cycle}
              </p>
              <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                {dict.werewolf.dawnTitle}
              </h2>
            </div>

            <div className="flex flex-col gap-2">
              {session.lastEvents.map((ev, i) => {
                if (ev.type === 'saved_peaceful') {
                  return (
                    <div
                      key={i}
                      className="flex items-center justify-center gap-2 rounded-[6px] border-2 border-[var(--accent-secondary)] bg-[var(--bg-subtle)] p-3 text-sm font-bold text-[var(--accent-secondary)]"
                    >
                      <Shield className="h-4 w-4" />
                      <span>{dict.werewolf.dawnPeaceful}</span>
                    </div>
                  );
                }
                const target = ev.playerIndex !== undefined ? session.players[ev.playerIndex] : null;
                if (!target) return null;
                if (ev.type === 'revived') {
                  return (
                    <div
                      key={i}
                      className="flex items-center justify-center gap-2 rounded-[6px] border-2 border-[var(--accent-secondary)] bg-[var(--bg-subtle)] p-3 text-sm font-bold text-[var(--text-primary)]"
                    >
                      <HeartPulse className="h-4 w-4 text-[var(--accent-secondary)]" />
                      <span>
                        <strong>{target.name}</strong> {dict.werewolf.dawnRevived}
                      </span>
                    </div>
                  );
                }
                return (
                  <div
                    key={i}
                    className="flex items-center justify-center gap-2 rounded-[6px] border-2 border-[var(--accent-danger)] bg-[var(--bg-subtle)] p-3 text-sm font-bold text-[var(--text-primary)]"
                  >
                    <Skull className="h-4 w-4 text-[var(--accent-danger)]" />
                    <span>
                      <strong>{target.name}</strong> {dict.werewolf.dawnKilled} ({causeText(ev.cause)})
                    </span>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                triggerHaptic('tap', lowMotion);
                if (session.pendingHunterIndices.length > 0) {
                  setSelectedHunterTarget(null);
                  setPhase('hunter_revenge');
                } else if (session.finished) {
                  setPhase('summary');
                } else {
                  setSelectedVoteIndex(null);
                  setPhase('day_vote');
                }
              }}
              className="tactile-control btn-bouncy flex h-11 w-full items-center justify-center border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] text-sm font-extrabold text-[var(--text-on-accent)]"
            >
              {session.pendingHunterIndices.length > 0
                ? dict.werewolf.hunterTitle
                : session.finished
                  ? dict.common.summaryTitle
                  : dict.werewolf.toDayBtn}
            </button>
          </div>
        </StageTransition>
      )}

      {/* Step 6: Hunter Final Revenge Shot */}
      {phase === 'hunter_revenge' && session && activeHunter && (
        <StageTransition
          transitionKey={`ww-hunter-${activeHunter.index}`}
          variant="pop"
          className="pointer-events-auto mx-auto w-full max-w-xl"
        >
          <div className="tactile-card flex flex-col gap-3 border-[var(--accent-danger)] p-5 text-center sm:p-6">
            <Crosshair className="mx-auto h-9 w-9 text-[var(--accent-danger)]" />
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                {activeHunter.name} · {dict.werewolf.hunterTitle}
              </h2>
              <p className="mt-1 text-xs font-semibold text-[var(--text-muted)]">
                {dict.werewolf.hunterDesc}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {alivePlayers.map((p) => {
                const selected = selectedHunterTarget === p.index;
                return (
                  <button
                    key={p.index}
                    type="button"
                    onClick={() => {
                      sfxEngine.playTap();
                      triggerHaptic('toggle', lowMotion);
                      setSelectedHunterTarget(selected ? null : p.index);
                    }}
                    className={`tactile-control btn-bouncy truncate border-2 px-3 py-2.5 text-sm font-extrabold ${
                      selected
                        ? 'border-[var(--border-ink)] bg-[var(--accent-danger)] text-[var(--text-on-accent)]'
                        : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                    }`}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>
          </div>
        </StageTransition>
      )}

      {/* Step 7: Day Debate & Vote */}
      {phase === 'day_vote' && session && (
        <StageTransition
          transitionKey={`ww-day-${session.cycle}`}
          variant="card"
          className="pointer-events-auto mx-auto w-full max-w-4xl"
        >
          <div className="tactile-card flex flex-col gap-3 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sun className="h-5 w-5 text-[var(--accent-warm)]" />
                <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-[var(--text-primary)] sm:text-base">
                  {dict.werewolf.dayVoteTitle}
                </h2>
              </div>
              <span className="font-mono-num text-xs font-bold text-[var(--text-muted)]">
                {alivePlayers.length} {dict.werewolf.aliveTag}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
              {session.players.map((p) => {
                const selected = selectedVoteIndex === p.index;
                return (
                  <button
                    key={p.index}
                    type="button"
                    disabled={!p.alive}
                    onClick={() => {
                      sfxEngine.playTap();
                      triggerHaptic('toggle', lowMotion);
                      setSelectedVoteIndex(selected ? null : p.index);
                    }}
                    className={`tactile-control btn-bouncy flex flex-col items-start border-2 px-3 py-2.5 text-left disabled:cursor-not-allowed disabled:opacity-40 ${
                      selected
                        ? 'border-[var(--border-ink)] bg-[var(--accent-danger)] text-[var(--text-on-accent)]'
                        : p.alive
                          ? 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]'
                          : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-muted)] line-through'
                    }`}
                  >
                    <span className="w-full truncate text-sm font-extrabold">{p.name}</span>
                    {!p.alive && (
                      <span className="text-[11px] font-bold">{dict.werewolf.deadTag}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </StageTransition>
      )}

      {/* Step 8: Day Elimination Result */}
      {phase === 'day_result' && session && (
        <StageTransition
          transitionKey={`ww-dayres-${session.cycle}`}
          variant="pop"
          className="pointer-events-auto mx-auto w-full max-w-lg"
        >
          <div className="tactile-card flex flex-col gap-3.5 p-5 text-center sm:p-6">
            <Sparkles className="mx-auto h-9 w-9 text-[var(--accent-primary)]" />
            <div className="flex flex-col gap-2">
              {session.lastEvents.map((ev, i) => {
                const target = ev.playerIndex !== undefined ? session.players[ev.playerIndex] : null;
                if (!target) return null;
                return (
                  <div
                    key={i}
                    className="rounded-[6px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] p-3 text-sm font-bold text-[var(--text-primary)]"
                  >
                    <strong>{target.name}</strong> {dict.werewolf.dawnKilled} ({causeText(ev.cause)})
                  </div>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                triggerHaptic('tap', lowMotion);
                beginNight();
              }}
              className="tactile-control btn-bouncy flex h-11 w-full items-center justify-center border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] text-sm font-extrabold text-[var(--text-on-accent)]"
            >
              {dict.werewolf.toNightBtn}
            </button>
          </div>
        </StageTransition>
      )}

      {/* Step 9: Match Summary & Full 8-Role Reveal */}
      {phase === 'summary' && session && (
        <StageTransition
          transitionKey="ww-summary"
          variant="pop"
          className="pointer-events-auto mx-auto w-full max-w-2xl"
        >
          <div className="tactile-card flex flex-col gap-3.5 p-4 text-center sm:p-6">
            <div className="flex flex-col items-center gap-1">
              {session.winner === 'terrorist' ? (
                <Flame className="h-10 w-10 text-[var(--accent-danger)]" />
              ) : (
                <Trophy className="h-9 w-9 text-[var(--accent-warm)]" />
              )}
              <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                {session.winner === 'terrorist' ? dict.werewolf.terroristBoomTitle : winnerTitle()}
              </h2>
              {session.winner === 'terrorist' && (
                <p className="text-xs font-semibold text-[var(--text-muted)]">
                  {dict.werewolf.terroristBoomDesc}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-1.5 text-left sm:grid-cols-3">
              {session.players.map((p) => (
                <div
                  key={p.index}
                  className="flex items-center justify-between gap-1 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs"
                >
                  <span
                    className={`truncate font-bold ${
                      p.alive ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)] line-through'
                    }`}
                  >
                    {p.name}
                  </span>
                  <span
                    className={`shrink-0 font-extrabold ${
                      p.role === 'werewolf'
                        ? 'text-[var(--accent-danger)]'
                        : p.role === 'terrorist'
                          ? 'text-[var(--accent-warm)]'
                          : 'text-[var(--accent-secondary)]'
                    }`}
                  >
                    {dict.werewolf.roles[p.role].name}
                  </span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  sfxEngine.playTap();
                  triggerHaptic('tap', lowMotion);
                  onBack();
                }}
                className="tactile-control btn-bouncy flex h-11 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] text-sm font-bold text-[var(--text-primary)]"
              >
                {dict.app.backToMenu}
              </button>
              <button
                type="button"
                onClick={() => {
                  sfxEngine.playConfirmDone();
                  triggerHaptic('confirm', lowMotion);
                  startSession();
                }}
                className="tactile-control btn-bouncy flex h-11 items-center justify-center border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] text-sm font-extrabold text-[var(--text-on-accent)]"
              >
                {dict.app.playAgain}
              </button>
            </div>
          </div>
        </StageTransition>
      )}

      {exitModalOpen && (
        <ExitGameConfirmModal
          onStay={() => setExitModalOpen(false)}
          onConfirmExit={() => {
            setExitModalOpen(false);
            onBack();
          }}
        />
      )}
    </TabletopShell>
  );
}
