import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlarmClock,
  Check,
  Eye,
  EyeOff,
  Pause,
  Play,
  SkipForward,
  Sparkles,
  Trophy,
  Users,
  Volume2,
} from 'lucide-react';
import { triggerHaptic } from '../../../audio/haptics';
import { sfxEngine } from '../../../audio/sfxEngine';
import { TabletopShell } from '../../../components/layout/TabletopShell';
import { ExitGameConfirmModal } from '../../../components/shared/ExitGameConfirmModal';
import { PaginatedRosterSetup } from '../../../components/shared/PaginatedRosterSetup';
import { HoldConfirmButton } from '../../../components/ui/HoldConfirmButton';
import { StageTransition } from '../../../components/ui/StageTransition';
import { TactileSwitch } from '../../../components/ui/TactileSwitch';
import { ALL_CHARADES_CARDS, CHARADES_TWISTS } from '../../../content/decks/charades';
import { useI18n } from '../../../content/i18n';
import {
  advanceCharadesTurn,
  createCharadesSession,
  finishCharadesTurn,
  getCharadesStandings,
  markCharadesCorrect,
  markCharadesSkip,
  type CharadesCategory,
  type CharadesMode,
  type CharadesSessionState,
  type CharadesSkipLimit,
} from '../../../engine/charades';
import { loadSavedGameState, saveGameState } from '../../../store/gamePersistence';
import { resolvePlayerNames, useAppStore } from '../../../store/useAppStore';

interface CharadesGameProps {
  onBack: () => void;
  onOpenSettings: () => void;
}

type CharadesPhase =
  | 'setup_players'
  | 'setup_rules'
  | 'turn_handoff'
  | 'turn_active'
  | 'turn_recap'
  | 'summary';

interface SavedCharadesState {
  phase: CharadesPhase;
  mode: CharadesMode;
  durationSec: number;
  rounds: number;
  category: CharadesCategory;
  skipLimit: CharadesSkipLimit;
  twistEnabled: boolean;
  secondsLeft: number;
  usedCardIds: string[];
  session: CharadesSessionState | null;
}

const DURATIONS = [45, 60, 90, 120] as const;
const ROUNDS_OPTIONS = [1, 2, 3] as const;
const CATEGORIES: CharadesCategory[] = ['all', 'daily', 'roles', 'objects', 'pop'];
const SKIP_LIMITS: CharadesSkipLimit[] = ['unlimited', 2, 3];
const RECAP_PAGE_SIZE = 5;
const STANDINGS_PAGE_SIZE = 6;

export function CharadesGame({ onBack, onOpenSettings }: CharadesGameProps) {
  const dict = useI18n();
  const locale = useAppStore((s) => s.locale);
  const players = useAppStore((s) => s.players);
  const lowMotion = useAppStore((s) => s.lowMotion);

  const [savedInit] = useState<SavedCharadesState | null>(() =>
    loadSavedGameState<SavedCharadesState>('charades'),
  );

  const [phase, setPhase] = useState<CharadesPhase>(() => savedInit?.phase ?? 'setup_players');
  const [mode, setMode] = useState<CharadesMode>(() => savedInit?.mode ?? 'team');
  const [durationSec, setDurationSec] = useState<number>(() => savedInit?.durationSec ?? 60);
  const [rounds, setRounds] = useState<number>(() => savedInit?.rounds ?? 2);
  const [category, setCategory] = useState<CharadesCategory>(() => savedInit?.category ?? 'all');
  const [skipLimit, setSkipLimit] = useState<CharadesSkipLimit>(
    () => savedInit?.skipLimit ?? 'unlimited',
  );
  const [twistEnabled, setTwistEnabled] = useState<boolean>(() => savedInit?.twistEnabled ?? true);
  const [usedCardIds, setUsedCardIds] = useState<string[]>(() => savedInit?.usedCardIds ?? []);
  const [session, setSession] = useState<CharadesSessionState | null>(
    () => savedInit?.session ?? null,
  );
  const [secondsLeft, setSecondsLeft] = useState<number>(() => savedInit?.secondsLeft ?? 60);
  const [isPaused, setIsPaused] = useState<boolean>(() => savedInit?.phase === 'turn_active');
  const [wordHidden, setWordHidden] = useState(false);
  const [recapPage, setRecapPage] = useState(0);
  const [standingsPage, setStandingsPage] = useState(0);
  const [exitConfirmOpen, setExitConfirmOpen] = useState(false);

  const secondsRef = useRef(secondsLeft);
  useEffect(() => {
    secondsRef.current = secondsLeft;
  }, [secondsLeft]);

  useEffect(() => {
    saveGameState<SavedCharadesState>('charades', {
      phase,
      mode,
      durationSec,
      rounds,
      category,
      skipLimit,
      twistEnabled,
      secondsLeft,
      usedCardIds,
      session,
    });
  }, [phase, mode, durationSec, rounds, category, skipLimit, twistEnabled, secondsLeft, usedCardIds, session]);

  // Active turn 1-second countdown with procedural tick & time-up alarm
  useEffect(() => {
    if (phase !== 'turn_active' || isPaused || exitConfirmOpen) return;

    const timerId = window.setInterval(() => {
      const next = Math.max(0, secondsRef.current - 1);
      secondsRef.current = next;
      setSecondsLeft(next);

      if (next > 0 && next <= 10) {
        sfxEngine.playTimerTick(next <= 5);
        triggerHaptic('tick', lowMotion);
      } else if (next === 0) {
        sfxEngine.playTimeUpAlarm();
        triggerHaptic('alarm', lowMotion);
        setSession((prev) => (prev ? finishCharadesTurn(prev) : prev));
        setRecapPage(0);
        setPhase('turn_recap');
      }
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [phase, isPaused, exitConfirmOpen, lowMotion]);

  const standings = useMemo(
    () => (session ? getCharadesStandings(session) : null),
    [session],
  );

  const handleBackRequest = () => {
    if (phase === 'setup_players') {
      onBack();
      return;
    }
    if (phase === 'setup_rules') {
      setPhase('setup_players');
      return;
    }
    setExitConfirmOpen(true);
  };

  const startSession = () => {
    const names = resolvePlayerNames(players);
    const next = createCharadesSession({
      players: names,
      mode,
      durationSec,
      rounds,
      category,
      skipLimit,
      twistEnabled,
      cards: ALL_CHARADES_CARDS,
      twists: CHARADES_TWISTS,
      usedCardIds,
    });
    setSession(next);
    setUsedCardIds(next.usedCardIds);
    setSecondsLeft(durationSec);
    setIsPaused(false);
    setWordHidden(false);
    setRecapPage(0);
    setStandingsPage(0);
    setPhase('turn_handoff');
  };

  const handleStartTurn = () => {
    if (!session) return;
    sfxEngine.playTurnStart();
    triggerHaptic('confirm', lowMotion);
    setSecondsLeft(session.durationSec);
    secondsRef.current = session.durationSec;
    setIsPaused(false);
    setWordHidden(false);
    setPhase('turn_active');
  };

  const handleCorrect = () => {
    if (!session || isPaused || wordHidden) return;
    sfxEngine.playScoreUp();
    triggerHaptic('confirm', lowMotion);
    const next = markCharadesCorrect(session, ALL_CHARADES_CARDS, CHARADES_TWISTS);
    setSession(next);
    setUsedCardIds(next.usedCardIds);
  };

  const handleSkip = () => {
    if (!session || isPaused || wordHidden) return;
    if (session.skipsRemaining !== null && session.skipsRemaining <= 0) {
      sfxEngine.playBlocked();
      triggerHaptic('blocked', lowMotion);
      return;
    }
    sfxEngine.playSkipCard();
    triggerHaptic('tap', lowMotion);
    const next = markCharadesSkip(session, ALL_CHARADES_CARDS, CHARADES_TWISTS);
    setSession(next);
    setUsedCardIds(next.usedCardIds);
  };

  const handleAdvanceTurn = () => {
    if (!session) return;
    const next = advanceCharadesTurn(session, ALL_CHARADES_CARDS, CHARADES_TWISTS);
    setSession(next);
    setUsedCardIds(next.usedCardIds);
    if (next.finished) {
      setStandingsPage(0);
      setPhase('summary');
    } else {
      setSecondsLeft(next.durationSec);
      setIsPaused(false);
      setWordHidden(false);
      setPhase('turn_handoff');
    }
  };

  const activeTeamLabel =
    session && session.mode === 'team'
      ? session.teams[session.activeTeamIndex]?.id === 'team_a'
        ? dict.charades.teamA
        : dict.charades.teamB
      : null;
  const activeActorName = session ? (session.players[session.activeActorIndex] ?? 'Player 1') : '';

  const categoryLabel = (cat: CharadesCategory): string => dict.charades.categories[cat];

  return (
    <TabletopShell
      title={dict.games.charades.title}
      subtitle={
        session && phase !== 'setup_players' && phase !== 'setup_rules'
          ? `${dict.charades.turnProgress} ${session.turnIndex + 1}/${session.totalTurns}`
          : undefined
      }
      onBack={handleBackRequest}
      onOpenSettings={onOpenSettings}
    >
      <div className="pointer-events-auto mx-auto flex h-full min-h-0 w-full max-w-2xl flex-col justify-center py-1">
        <StageTransition transitionKey={phase} className="flex h-full min-h-0 flex-col justify-center">
          {/* SETUP PLAYERS */}
          {phase === 'setup_players' && (
            <div className="tactile-card flex max-h-full flex-col justify-between gap-3 border-2 border-[var(--border-ink)] bg-[var(--bg-surface)]/95 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-extrabold text-[var(--text-primary)] sm:text-xl">
                  {dict.roster.title}
                </h2>
                <span className="tactile-chip flex items-center gap-1 border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-bold text-[var(--text-muted)]">
                  <Users className="h-3.5 w-3.5" />
                  {dict.games.charades.players}
                </span>
              </div>

              <div className="min-h-0 flex-1 overflow-hidden">
                <PaginatedRosterSetup minPlayers={2} maxPlayers={20} />
              </div>

              <HoldConfirmButton
                label={dict.app.nextTurn}
                onConfirm={() => setPhase('setup_rules')}
              />
            </div>
          )}

          {/* SETUP RULES */}
          {phase === 'setup_rules' && (
            <div className="tactile-card flex max-h-full flex-col justify-between gap-3 border-2 border-[var(--border-ink)] bg-[var(--bg-surface)]/95 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-extrabold text-[var(--text-primary)] sm:text-xl">
                  {dict.charades.setupTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    sfxEngine.playTimeUpAlarm();
                    triggerHaptic('alarm', lowMotion);
                  }}
                  className="tactile-control btn-bouncy flex h-8 items-center gap-1.5 border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 text-xs font-bold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                >
                  <Volume2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  <span>{dict.charades.testAlarmBtn}</span>
                </button>
              </div>

              <div className="flex flex-col gap-2.5">
                {/* Mode */}
                <div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    {dict.charades.modeLabel}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {(['team', 'ffa'] as const).map((m) => {
                      const active = mode === m;
                      return (
                        <button
                          key={m}
                          type="button"
                          onClick={() => {
                            sfxEngine.playTap();
                            setMode(m);
                          }}
                          className={`tactile-control flex flex-col items-start gap-0.5 border-2 p-2.5 text-left ${
                            active
                              ? 'border-[var(--border-ink)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
                              : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                          }`}
                        >
                          <span className="text-xs font-extrabold sm:text-sm">
                            {m === 'team' ? dict.charades.modeTeam : dict.charades.modeFfa}
                          </span>
                          <span
                            className={`text-[11px] leading-snug ${
                              active ? 'text-[var(--text-on-accent)]/90' : 'text-[var(--text-muted)]'
                            }`}
                          >
                            {m === 'team' ? dict.charades.modeTeamDesc : dict.charades.modeFfaDesc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Duration & Rounds */}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      {dict.charades.durationLabel}
                    </p>
                    <div className="grid grid-cols-4 gap-1">
                      {DURATIONS.map((sec) => (
                        <button
                          key={sec}
                          type="button"
                          onClick={() => {
                            sfxEngine.playTap();
                            setDurationSec(sec);
                          }}
                          className={`tactile-control h-8 border-2 font-mono-num text-xs font-extrabold ${
                            durationSec === sec
                              ? 'border-[var(--border-ink)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
                              : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                          }`}
                        >
                          {sec}s
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      {dict.charades.roundsLabel}
                    </p>
                    <div className="grid grid-cols-3 gap-1">
                      {ROUNDS_OPTIONS.map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => {
                            sfxEngine.playTap();
                            setRounds(r);
                          }}
                          className={`tactile-control h-8 border-2 font-mono-num text-xs font-extrabold ${
                            rounds === r
                              ? 'border-[var(--border-ink)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
                              : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                          }`}
                        >
                          {r}x
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Category */}
                <div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    {dict.charades.categoryLabel}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          sfxEngine.playTap();
                          setCategory(cat);
                        }}
                        className={`tactile-control border-2 px-2.5 py-1 text-xs font-bold ${
                          category === cat
                            ? 'border-[var(--border-ink)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
                            : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                        }`}
                      >
                        {categoryLabel(cat)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Skip limit & Twist */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div>
                    <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      {dict.charades.skipLimitLabel}
                    </p>
                    <div className="grid grid-cols-3 gap-1">
                      {SKIP_LIMITS.map((lim) => (
                        <button
                          key={String(lim)}
                          type="button"
                          onClick={() => {
                            sfxEngine.playTap();
                            setSkipLimit(lim);
                          }}
                          className={`tactile-control h-8 border-2 text-xs font-extrabold ${
                            skipLimit === lim
                              ? 'border-[var(--border-ink)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
                              : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                          }`}
                        >
                          {lim === 'unlimited' ? dict.charades.skipUnlimited : `${lim}x`}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-[8px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-2">
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-[var(--text-primary)]">
                        {dict.charades.twistLabel}
                      </p>
                      <p className="truncate text-[11px] text-[var(--text-muted)]">
                        {dict.charades.twistDesc}
                      </p>
                    </div>
                    <TactileSwitch
                      checked={twistEnabled}
                      onChange={setTwistEnabled}
                      ariaLabel={dict.charades.twistLabel}
                    />
                  </div>
                </div>
              </div>

              <HoldConfirmButton label={dict.app.startGame} onConfirm={startSession} />
            </div>
          )}

          {/* TURN HANDOFF */}
          {phase === 'turn_handoff' && session && (
            <div className="tactile-card flex flex-col justify-between gap-4 border-2 border-[var(--border-ink)] bg-[var(--bg-surface)]/95 p-5 sm:p-6">
              {/* Mini Score Strip */}
              {session.mode === 'team' ? (
                <div className="grid grid-cols-2 gap-2">
                  {session.teams.map((team, idx) => {
                    const isTurn = idx === session.activeTeamIndex;
                    return (
                      <div
                        key={team.id}
                        className={`flex items-center justify-between rounded-[8px] border-2 px-3 py-2 ${
                          isTurn
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/12'
                            : 'border-[var(--border-strong)] bg-[var(--bg-subtle)]'
                        }`}
                      >
                        <span className="text-xs font-extrabold text-[var(--text-primary)]">
                          {team.id === 'team_a' ? dict.charades.teamA : dict.charades.teamB}
                        </span>
                        <span className="font-mono-num text-base font-extrabold text-[var(--text-primary)]">
                          {team.score}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="flex items-center justify-between rounded-[8px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    {dict.charades.turnProgress}
                  </span>
                  <span className="font-mono-num text-sm font-extrabold text-[var(--text-primary)]">
                    {session.turnIndex + 1} / {session.totalTurns}
                  </span>
                </div>
              )}

              <div className="flex flex-col items-center gap-2 py-2 text-center">
                {activeTeamLabel && (
                  <span className="tactile-chip border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[var(--text-on-accent)]">
                    {activeTeamLabel}
                  </span>
                )}
                <p className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
                  {dict.charades.handoffActorLabel}
                </p>
                <h2 className="font-display text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
                  {activeActorName}
                </h2>
                <p className="max-w-md text-xs font-medium leading-relaxed text-[var(--text-muted)] sm:text-sm">
                  {dict.charades.handoffHint}
                </p>
              </div>

              <HoldConfirmButton label={dict.charades.startTurnBtn} onConfirm={handleStartTurn} />
            </div>
          )}

          {/* TURN ACTIVE */}
          {phase === 'turn_active' && session && session.currentCard && (
            <div className="flex h-full min-h-0 flex-col justify-between gap-2.5">
              {/* Top Status Bar */}
              <div className="tactile-card flex items-center justify-between gap-2 border-2 border-[var(--border-ink)] bg-[var(--bg-surface)]/95 px-3 py-2">
                <div
                  data-testid="charades-timer"
                  className={`flex items-center gap-1.5 rounded-[6px] border-2 px-2.5 py-1 font-mono-num text-lg font-extrabold sm:text-xl ${
                    secondsLeft <= 10
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                  }`}
                >
                  <AlarmClock className="h-4 w-4 shrink-0" />
                  <span>{secondsLeft}s</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="tactile-chip border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-num text-xs font-extrabold text-[var(--text-primary)]">
                    +{session.turnScore}
                  </span>

                  <button
                    type="button"
                    aria-label={wordHidden ? dict.charades.showWordBtn : dict.charades.hideWordBtn}
                    onClick={() => {
                      sfxEngine.playTap();
                      setWordHidden((v) => !v);
                    }}
                    className="tactile-control flex h-9 items-center gap-1 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 text-xs font-bold text-[var(--text-primary)]"
                  >
                    {wordHidden ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                    <span className="hidden sm:inline">
                      {wordHidden ? dict.charades.showWordBtn : dict.charades.hideWordBtn}
                    </span>
                  </button>

                  <button
                    type="button"
                    aria-label={isPaused ? dict.charades.resumeBtn : dict.charades.pauseBtn}
                    onClick={() => {
                      sfxEngine.playTap();
                      setIsPaused((v) => !v);
                    }}
                    className="tactile-control flex h-9 items-center gap-1 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 text-xs font-bold text-[var(--text-primary)]"
                  >
                    {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                    <span className="hidden sm:inline">
                      {isPaused ? dict.charades.resumeBtn : dict.charades.pauseBtn}
                    </span>
                  </button>
                </div>
              </div>

              {/* Center Prompt Card */}
              <div className="tactile-card flex min-h-0 flex-1 flex-col items-center justify-center gap-3 border-2 border-[var(--border-ink)] bg-[var(--bg-surface)] p-5 text-center sm:p-7">
                {isPaused || wordHidden ? (
                  <div className="flex flex-col items-center gap-2">
                    <EyeOff className="h-8 w-8 text-[var(--text-muted)]" />
                    <p className="font-display text-lg font-extrabold text-[var(--text-muted)]">
                      {isPaused ? dict.charades.pausedOverlay : dict.charades.hiddenOverlay}
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <span className="tactile-chip border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
                        {categoryLabel(session.currentCard.category)}
                      </span>
                      {activeTeamLabel && (
                        <span className="tactile-chip border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs font-bold text-[var(--text-primary)]">
                          {activeTeamLabel} · {activeActorName}
                        </span>
                      )}
                    </div>

                    <h2
                      data-testid="charades-prompt"
                      className="font-display text-2xl font-extrabold leading-snug text-[var(--text-primary)] sm:text-4xl"
                    >
                      {session.currentCard.text[locale]}
                    </h2>

                    {session.currentTwist && (
                      <div className="mt-1 flex items-center gap-1.5 rounded-[8px] border-2 border-[var(--accent-primary)] bg-[var(--accent-primary)]/12 px-3 py-1.5 text-xs font-extrabold text-[var(--text-primary)] sm:text-sm">
                        <Sparkles className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                        <span>
                          {dict.charades.twistBadge}: {session.currentTwist.text[locale]}
                        </span>
                      </div>
                    )}

                    <p className="text-xs font-semibold text-[var(--text-muted)]">
                      {dict.charades.noSpeechHint}
                    </p>
                  </>
                )}
              </div>

              {/* Bottom Controls: Skip & Correct */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={
                    isPaused ||
                    wordHidden ||
                    (session.skipsRemaining !== null && session.skipsRemaining <= 0)
                  }
                  onClick={handleSkip}
                  className="tactile-control btn-bouncy flex h-14 flex-col items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-[var(--text-primary)] disabled:opacity-45"
                >
                  <span className="flex items-center gap-1.5 text-sm font-extrabold">
                    <SkipForward className="h-4 w-4" />
                    {dict.charades.skipBtn}
                  </span>
                  {session.skipsRemaining !== null && (
                    <span className="font-mono-num text-[11px] font-bold text-[var(--text-muted)]">
                      {dict.charades.skipsLeft}: {session.skipsRemaining}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  disabled={isPaused || wordHidden}
                  onClick={handleCorrect}
                  className="tactile-control btn-bouncy flex h-14 items-center justify-center gap-2 border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] px-3 text-base font-extrabold text-[var(--text-on-accent)] disabled:opacity-45"
                >
                  <Check className="h-5 w-5" />
                  <span>{dict.charades.correctBtn}</span>
                </button>
              </div>
            </div>
          )}

          {/* TURN RECAP */}
          {phase === 'turn_recap' && session && (
            <div className="tactile-card flex max-h-full flex-col justify-between gap-3 border-2 border-[var(--border-ink)] bg-[var(--bg-surface)]/95 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-xl font-extrabold text-[var(--text-primary)] sm:text-2xl">
                    {dict.charades.timeUpTitle}
                  </h2>
                  <p className="text-xs font-semibold text-[var(--text-muted)]">
                    {activeTeamLabel ? `${activeTeamLabel} · ` : ''}
                    {activeActorName}
                  </p>
                </div>
                <div className="tactile-chip border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] px-3 py-1.5 font-mono-num text-sm font-extrabold text-[var(--text-on-accent)]">
                  +{session.turnScore} {dict.charades.pointsEarned}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                {session.turnLog
                  .slice(recapPage * RECAP_PAGE_SIZE, (recapPage + 1) * RECAP_PAGE_SIZE)
                  .map((entry, idx) => (
                    <div
                      key={`${entry.card.id}-${idx}`}
                      className="flex items-center justify-between gap-2 rounded-[8px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-2"
                    >
                      <span className="truncate text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                        {entry.card.text[locale]}
                      </span>
                      <span
                        className={`shrink-0 rounded-[4px] border px-2 py-0.5 text-[11px] font-extrabold ${
                          entry.outcome === 'correct'
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
                            : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
                        }`}
                      >
                        {entry.outcome === 'correct'
                          ? dict.charades.outcomeCorrect
                          : entry.outcome === 'skipped'
                            ? dict.charades.outcomeSkipped
                            : dict.charades.outcomeTimeout}
                      </span>
                    </div>
                  ))}
              </div>

              {session.turnLog.length > RECAP_PAGE_SIZE && (
                <div className="flex items-center justify-between text-xs font-bold text-[var(--text-muted)]">
                  <button
                    type="button"
                    disabled={recapPage === 0}
                    onClick={() => setRecapPage((p) => Math.max(0, p - 1))}
                    className="tactile-control border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-1 disabled:opacity-40"
                  >
                    &lt;
                  </button>
                  <span className="font-mono-num">
                    {recapPage + 1} / {Math.ceil(session.turnLog.length / RECAP_PAGE_SIZE)}
                  </span>
                  <button
                    type="button"
                    disabled={(recapPage + 1) * RECAP_PAGE_SIZE >= session.turnLog.length}
                    onClick={() => setRecapPage((p) => p + 1)}
                    className="tactile-control border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-1 disabled:opacity-40"
                  >
                    &gt;
                  </button>
                </div>
              )}

              <HoldConfirmButton
                label={
                  session.turnIndex + 1 >= session.totalTurns
                    ? dict.charades.viewSummaryBtn
                    : dict.charades.nextTurnBtn
                }
                onConfirm={handleAdvanceTurn}
              />
            </div>
          )}

          {/* SUMMARY */}
          {phase === 'summary' && session && standings && (
            <div className="tactile-card flex max-h-full flex-col justify-between gap-3 border-2 border-[var(--border-ink)] bg-[var(--bg-surface)]/95 p-4 sm:p-5">
              <div className="flex flex-col items-center gap-1.5 text-center">
                <Trophy className="h-8 w-8 text-[var(--accent-primary)]" />
                <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                  {standings.isTie
                    ? dict.charades.winTie
                    : `${
                        standings.items[0]?.teamId === 'team_a'
                          ? dict.charades.teamA
                          : standings.items[0]?.teamId === 'team_b'
                            ? dict.charades.teamB
                            : standings.items[0]?.name
                      } ${dict.charades.winsSuffix}`}
                </h2>
              </div>

              {/* Standings */}
              <div className="flex flex-col gap-1.5">
                {standings.items
                  .slice(
                    standingsPage * STANDINGS_PAGE_SIZE,
                    (standingsPage + 1) * STANDINGS_PAGE_SIZE,
                  )
                  .map((item, idx) => {
                    const displayName =
                      item.teamId === 'team_a'
                        ? dict.charades.teamA
                        : item.teamId === 'team_b'
                          ? dict.charades.teamB
                          : item.name;
                    const isWinner = standings.winnerIds.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        className={`flex items-center justify-between rounded-[8px] border-2 px-3 py-2 ${
                          isWinner
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/12'
                            : 'border-[var(--border-strong)] bg-[var(--bg-subtle)]'
                        }`}
                      >
                        <span className="text-xs font-extrabold text-[var(--text-primary)] sm:text-sm">
                          #{standingsPage * STANDINGS_PAGE_SIZE + idx + 1} {displayName}
                        </span>
                        <span className="font-mono-num text-sm font-extrabold text-[var(--text-primary)]">
                          {item.score}
                        </span>
                      </div>
                    );
                  })}
              </div>

              {standings.items.length > STANDINGS_PAGE_SIZE && (
                <div className="flex items-center justify-between text-xs font-bold text-[var(--text-muted)]">
                  <button
                    type="button"
                    disabled={standingsPage === 0}
                    onClick={() => setStandingsPage((p) => Math.max(0, p - 1))}
                    className="tactile-control border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-1 disabled:opacity-40"
                  >
                    &lt;
                  </button>
                  <span className="font-mono-num">
                    {standingsPage + 1} / {Math.ceil(standings.items.length / STANDINGS_PAGE_SIZE)}
                  </span>
                  <button
                    type="button"
                    disabled={(standingsPage + 1) * STANDINGS_PAGE_SIZE >= standings.items.length}
                    onClick={() => setStandingsPage((p) => p + 1)}
                    className="tactile-control border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-1 disabled:opacity-40"
                  >
                    &gt;
                  </button>
                </div>
              )}

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-[8px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] p-2">
                  <p className="text-[10px] font-bold uppercase text-[var(--text-muted)]">
                    {dict.charades.totalCorrectLabel}
                  </p>
                  <p className="font-mono-num text-sm font-extrabold text-[var(--text-primary)]">
                    {session.totalCorrect}
                  </p>
                </div>
                <div className="rounded-[8px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] p-2">
                  <p className="text-[10px] font-bold uppercase text-[var(--text-muted)]">
                    {dict.charades.totalSkippedLabel}
                  </p>
                  <p className="font-mono-num text-sm font-extrabold text-[var(--text-primary)]">
                    {session.totalSkipped}
                  </p>
                </div>
                <div className="rounded-[8px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] p-2">
                  <p className="text-[10px] font-bold uppercase text-[var(--text-muted)]">
                    {dict.charades.bestTurnLabel}
                  </p>
                  <p className="truncate font-mono-num text-xs font-extrabold text-[var(--text-primary)]">
                    {session.bestTurn
                      ? `${session.bestTurn.actorName} (${session.bestTurn.score})`
                      : '-'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    sfxEngine.playTap();
                    startSession();
                  }}
                  className="tactile-control btn-bouncy h-11 border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] text-sm font-extrabold text-[var(--text-on-accent)]"
                >
                  {dict.app.playAgain}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sfxEngine.playTap();
                    onBack();
                  }}
                  className="tactile-control btn-bouncy h-11 border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] text-sm font-extrabold text-[var(--text-primary)]"
                >
                  {dict.app.backToMenu}
                </button>
              </div>
            </div>
          )}
        </StageTransition>
      </div>

      {exitConfirmOpen && (
        <ExitGameConfirmModal
          onStay={() => setExitConfirmOpen(false)}
          onConfirmExit={() => {
            setExitConfirmOpen(false);
            onBack();
          }}
        />
      )}
    </TabletopShell>
  );
}
