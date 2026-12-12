import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  Ban,
  Check,
  Eye,
  EyeOff,
  HelpCircle,
  MessageSquareQuote,
  Minus,
  Plus,
  Scale,
  ShieldCheck,
  Trophy,
  Users,
  UserX,
  Vote,
} from 'lucide-react';
import { triggerHaptic } from '../../../audio/haptics';
import { sfxEngine } from '../../../audio/sfxEngine';
import { ModalFrame } from '../../../components/layout/ModalFrame';
import { TabletopShell } from '../../../components/layout/TabletopShell';
import { ExitGameConfirmModal } from '../../../components/shared/ExitGameConfirmModal';
import { PaginatedRosterSetup } from '../../../components/shared/PaginatedRosterSetup';
import { SecretRevealCurtain } from '../../../components/shared/SecretRevealCurtain';
import { HoldConfirmButton } from '../../../components/ui/HoldConfirmButton';
import { StageTransition } from '../../../components/ui/StageTransition';
import { TactileSwitch } from '../../../components/ui/TactileSwitch';
import { ALL_UNDERCOVER_PAIRS } from '../../../content/decks/undercover';
import { useI18n } from '../../../content/i18n';
import {
  advanceUndercoverRound,
  createUndercoverSession,
  eliminateUndercoverPlayer,
  getMaxUndercoverCount,
  getRecommendedUndercoverCount,
  submitMrWhiteGuess,
  tallyUndercoverBallots,
  type UndercoverBallotTally,
  type UndercoverRole,
  type UndercoverSessionState,
  type UndercoverTopic,
} from '../../../engine/undercover';
import { loadSavedGameState, saveGameState } from '../../../store/gamePersistence';
import { resolvePlayerNames, useAppStore } from '../../../store/useAppStore';

interface UndercoverGameProps {
  onBack: () => void;
  onOpenSettings: () => void;
}

type UndercoverPhase =
  | 'setup_players'
  | 'setup_rules'
  | 'reveal_pass'
  | 'clue_turn'
  | 'discuss_vote'
  | 'secret_vote_pass'
  | 'vote_tally'
  | 'mr_white_guess'
  | 'reveal_elim'
  | 'summary';

interface SavedUndercoverState {
  phase: UndercoverPhase;
  undercoverCount: number;
  mrWhiteEnabled: boolean;
  topic: UndercoverTopic;
  revealIndex: number;
  clueTurnIdx?: number;
  usedPairIds: string[];
  voterStepIdx?: number;
  ballots?: Record<number, number | null>;
  lastTally?: UndercoverBallotTally | null;
  session: UndercoverSessionState | null;
}

const TOPICS: UndercoverTopic[] = ['all', 'food', 'daily', 'entertainment', 'places', 'nature'];

export function UndercoverGame({ onBack, onOpenSettings }: UndercoverGameProps) {
  const dict = useI18n();
  const locale = useAppStore((s) => s.locale);
  const players = useAppStore((s) => s.players);
  const lowMotion = useAppStore((s) => s.lowMotion);

  const [savedInit] = useState<SavedUndercoverState | null>(() =>
    loadSavedGameState<SavedUndercoverState>('undercover'),
  );

  const clampedPlayerCount = Math.max(3, Math.min(12, players.length));

  const [phase, setPhase] = useState<UndercoverPhase>(
    () => savedInit?.phase ?? 'setup_players',
  );
  const [undercoverCount, setUndercoverCount] = useState<number>(
    () => savedInit?.undercoverCount ?? getRecommendedUndercoverCount(clampedPlayerCount),
  );
  const [mrWhiteEnabled, setMrWhiteEnabled] = useState<boolean>(
    () => savedInit?.mrWhiteEnabled ?? clampedPlayerCount >= 4,
  );
  const [topic, setTopic] = useState<UndercoverTopic>(() => savedInit?.topic ?? 'all');
  const [revealIndex, setRevealIndex] = useState<number>(() => savedInit?.revealIndex ?? 0);
  const [clueTurnIdx, setClueTurnIdx] = useState<number>(() => savedInit?.clueTurnIdx ?? 0);
  const [usedPairIds, setUsedPairIds] = useState<string[]>(() => savedInit?.usedPairIds ?? []);
  const [session, setSession] = useState<UndercoverSessionState | null>(
    () => savedInit?.session ?? null,
  );
  const [voterStepIdx, setVoterStepIdx] = useState<number>(() => savedInit?.voterStepIdx ?? 0);
  const [ballots, setBallots] = useState<Record<number, number | null>>(
    () => savedInit?.ballots ?? {},
  );
  const [lastTally, setLastTally] = useState<UndercoverBallotTally | null>(
    () => savedInit?.lastTally ?? null,
  );

  const [selectedVoteIndex, setSelectedVoteIndex] = useState<number | null>(null);
  const [peekingClueKey, setPeekingClueKey] = useState<string | null>(null);
  const [perPlayerConfirmOpen, setPerPlayerConfirmOpen] = useState(false);
  const [voteUnlockedKey, setVoteUnlockedKey] = useState<string | null>(null);
  /** undefined = not chosen yet, null = explicit abstain, number = chosen player index */
  const [pendingBallotChoice, setPendingBallotChoice] = useState<number | null | undefined>(
    undefined,
  );
  const [mrWhiteInput, setMrWhiteInput] = useState('');
  const [exitModalOpen, setExitModalOpen] = useState(false);

  const effectiveMrWhite = mrWhiteEnabled && clampedPlayerCount >= 4;
  const maxUc = getMaxUndercoverCount(clampedPlayerCount, effectiveMrWhite);
  const safeUcCount = Math.max(1, Math.min(maxUc, undercoverCount));

  useEffect(() => {
    saveGameState<SavedUndercoverState>('undercover', {
      phase,
      undercoverCount: safeUcCount,
      mrWhiteEnabled: effectiveMrWhite,
      topic,
      revealIndex,
      clueTurnIdx,
      usedPairIds,
      voterStepIdx,
      ballots,
      lastTally,
      session,
    });
  }, [
    phase,
    safeUcCount,
    effectiveMrWhite,
    topic,
    revealIndex,
    clueTurnIdx,
    usedPairIds,
    voterStepIdx,
    ballots,
    lastTally,
    session,
  ]);

  const isMatchActive =
    phase === 'reveal_pass' ||
    phase === 'clue_turn' ||
    phase === 'discuss_vote' ||
    phase === 'secret_vote_pass' ||
    phase === 'vote_tally' ||
    phase === 'mr_white_guess' ||
    phase === 'reveal_elim';

  const handleRequestBack = () => {
    if (isMatchActive) {
      setExitModalOpen(true);
    } else {
      onBack();
    }
  };

  const startSession = () => {
    const names = resolvePlayerNames(players).slice(0, 12);
    const next = createUndercoverSession({
      players: names,
      undercoverCount: safeUcCount,
      mrWhiteEnabled: effectiveMrWhite,
      topic,
      pairs: ALL_UNDERCOVER_PAIRS,
      usedPairIds,
    });
    setSession(next);
    setUsedPairIds((prev) => [...prev.slice(-60), next.pairId]);
    setRevealIndex(0);
    setClueTurnIdx(0);
    setPeekingClueKey(null);
    setVoterStepIdx(0);
    setBallots({});
    setLastTally(null);
    setSelectedVoteIndex(null);
    setPerPlayerConfirmOpen(false);
    setVoteUnlockedKey(null);
    setPendingBallotChoice(undefined);
    setMrWhiteInput('');
    setPhase('reveal_pass');
  };

  const applyElimination = (targetIndex: number) => {
    if (!session) return;
    const next = eliminateUndercoverPlayer(session, targetIndex);
    setSession(next);
    setSelectedVoteIndex(null);
    setLastTally(null);
    if (next.pendingMrWhiteGuessIndex !== null) {
      setMrWhiteInput('');
      setPhase('mr_white_guess');
    } else if (next.finished) {
      setPhase('summary');
    } else {
      setPhase('reveal_elim');
    }
  };

  const handleConfirmVote = () => {
    if (selectedVoteIndex === null) return;
    applyElimination(selectedVoteIndex);
  };

  const startPerPlayerVoting = () => {
    setPerPlayerConfirmOpen(false);
    setSelectedVoteIndex(null);
    setVoterStepIdx(0);
    setBallots({});
    setLastTally(null);
    setVoteUnlockedKey(null);
    setPendingBallotChoice(undefined);
    setPhase('secret_vote_pass');
  };

  const handleMrWhiteSubmit = () => {
    if (!session) return;
    sfxEngine.playConfirmDone();
    triggerHaptic('confirm', lowMotion);
    const next = submitMrWhiteGuess(session, mrWhiteInput);
    setSession(next);
    setMrWhiteInput('');
    if (next.finished) {
      setPhase('summary');
    } else {
      setPhase('reveal_elim');
    }
  };

  const roleLabel = (role: UndercoverRole): string => {
    if (role === 'undercover') return dict.undercover.roleUndercover;
    if (role === 'mr_white') return dict.undercover.roleMrWhite;
    return dict.undercover.roleCitizen;
  };

  const winnerTitle = (): string => {
    if (!session) return dict.common.summaryTitle;
    if (session.winner === 'citizens') return dict.undercover.winCitizens;
    if (session.winner === 'mr_white') return dict.undercover.winMrWhite;
    return dict.undercover.winInfiltrators;
  };

  const revealPlayer = session?.players[revealIndex];
  const alivePlayers = session ? session.players.filter((p) => p.alive) : [];
  const clueSpeakerIndex = session?.speakingOrder[clueTurnIdx];
  const currentClueSpeaker =
    session && clueSpeakerIndex !== undefined ? session.players[clueSpeakerIndex] : undefined;
  const clueTurnKey = session ? `uc-clue-${session.round}-${clueTurnIdx}` : 'none';
  const isPeekingClue = peekingClueKey === clueTurnKey;
  const currentVoter = alivePlayers[voterStepIdx];
  const voteTurnKey = session ? `uc-sv-${session.round}-${voterStepIdx}` : 'none';
  const isVoteUnlocked = voteUnlockedKey === voteTurnKey;
  const lastElimPlayer =
    session && session.lastEliminatedIndex !== null
      ? session.players[session.lastEliminatedIndex]
      : undefined;

  return (
    <TabletopShell
      title={dict.games.undercover.title}
      subtitle={
        session && isMatchActive
          ? `${dict.common.roundOf} ${session.round}`
          : dict.games.undercover.players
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
              setUndercoverCount(getRecommendedUndercoverCount(clampedPlayerCount));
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
        ) : phase === 'clue_turn' && session && currentClueSpeaker ? (
          <HoldConfirmButton
            label={
              clueTurnIdx + 1 < session.speakingOrder.length
                ? dict.undercover.clueNextBtn
                : dict.undercover.clueToVoteBtn
            }
            onConfirm={() => {
              setPeekingClueKey(null);
              if (clueTurnIdx + 1 < session.speakingOrder.length) {
                setClueTurnIdx(clueTurnIdx + 1);
              } else {
                setSelectedVoteIndex(null);
                setPhase('discuss_vote');
              }
            }}
          />
        ) : phase === 'discuss_vote' ? (
          <HoldConfirmButton
            disabled={selectedVoteIndex === null}
            label={dict.undercover.voteConfirmBtn}
            variant="danger"
            onConfirm={handleConfirmVote}
          />
        ) : null
      }
    >
      {/* Step 1: Roster (3–12 Players) */}
      {phase === 'setup_players' && (
        <StageTransition transitionKey="uc-players" variant="slide" className="pointer-events-auto">
          <div className="tactile-card mx-auto w-full max-w-4xl p-3 sm:p-5">
            <PaginatedRosterSetup minPlayers={3} maxPlayers={12} />
          </div>
        </StageTransition>
      )}

      {/* Step 2: Undercover Count, Mr. White & Word Topic */}
      {phase === 'setup_rules' && (
        <StageTransition transitionKey="uc-rules" variant="slide" className="pointer-events-auto">
          <div className="tactile-card mx-auto flex w-full max-w-2xl flex-col gap-4 p-4 sm:p-6">
            {/* Undercover Count */}
            <div className="flex items-center justify-between gap-3 rounded-[6px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] p-3">
              <div>
                <div className="text-sm font-extrabold text-[var(--text-primary)]">
                  {dict.undercover.undercoverCount}
                </div>
                <div className="text-xs font-medium text-[var(--text-muted)]">
                  {clampedPlayerCount - safeUcCount - (effectiveMrWhite ? 1 : 0)}{' '}
                  {dict.undercover.roleCitizen} · {safeUcCount} {dict.undercover.roleUndercover}
                  {effectiveMrWhite ? ` · 1 ${dict.undercover.roleMrWhite}` : ''}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Decrease undercover"
                  disabled={safeUcCount <= 1}
                  onClick={() => {
                    sfxEngine.playTap();
                    setUndercoverCount(Math.max(1, safeUcCount - 1));
                  }}
                  className="tactile-control btn-bouncy flex h-9 w-9 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[2rem] text-center font-mono-num text-base font-extrabold text-[var(--text-primary)]">
                  {safeUcCount}
                </span>
                <button
                  type="button"
                  aria-label="Increase undercover"
                  disabled={safeUcCount >= maxUc}
                  onClick={() => {
                    sfxEngine.playTap();
                    setUndercoverCount(Math.min(maxUc, safeUcCount + 1));
                  }}
                  className="tactile-control btn-bouncy flex h-9 w-9 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] disabled:opacity-40"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Mr. White Toggle */}
            <div className="flex items-center justify-between gap-3 rounded-[6px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] p-3">
              <div>
                <div className="text-sm font-extrabold text-[var(--text-primary)]">
                  {dict.undercover.mrWhiteLabel}
                </div>
                <div className="text-xs font-medium text-[var(--text-muted)]">
                  {dict.undercover.mrWhiteDesc}
                </div>
              </div>
              <TactileSwitch
                ariaLabel={dict.undercover.mrWhiteLabel}
                checked={effectiveMrWhite}
                onChange={(v) => {
                  if (clampedPlayerCount < 4) return;
                  setMrWhiteEnabled(v);
                }}
              />
            </div>

            {/* Topic Picker */}
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {dict.undercover.topicLabel}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      sfxEngine.playTap();
                      triggerHaptic('toggle', lowMotion);
                      setTopic(t);
                    }}
                    className={`tactile-control btn-bouncy border-2 px-2.5 py-2 text-xs font-extrabold sm:text-sm ${
                      topic === t
                        ? 'border-[var(--border-ink)] bg-[var(--accent-secondary)] text-[var(--text-on-accent)]'
                        : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                    }`}
                  >
                    {dict.undercover.topics[t]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </StageTransition>
      )}

      {/* Step 3: Full-Screen Pitch-Dark Anti-Peek Curtain */}
      {phase === 'reveal_pass' && session && revealPlayer && (
        <SecretRevealCurtain
          passKey={`uc-${session.pairId}-${revealIndex}`}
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
              : dict.undercover.confirmStartClues
          }
          secretContent={
            revealPlayer.role === 'mr_white' ? (
              <div className="flex flex-col items-center gap-2">
                <HelpCircle className="h-9 w-9 text-[#D5A86E]" />
                <p className="font-display text-2xl font-extrabold text-[#FCF8F2] sm:text-3xl">
                  {dict.undercover.mrWhiteCardTitle}
                </p>
                <p className="max-w-sm text-sm font-medium text-[#E5D7C6]">
                  {dict.undercover.mrWhiteCardDesc}
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#BFB1A4]">
                  {dict.undercover.yourSecretWord}
                </span>
                <p className="font-display text-3xl font-extrabold text-[#FCF8F2] sm:text-4xl">
                  {revealPlayer.word?.[locale]}
                </p>
              </div>
            )
          }
          onConfirmNext={() => {
            if (revealIndex + 1 < session.players.length) {
              setRevealIndex(revealIndex + 1);
            } else {
              setClueTurnIdx(0);
              setPeekingClueKey(null);
              setPhase('clue_turn');
            }
          }}
        />
      )}

      {/* Step 3B: Per-Player Clue Turn (Putaran Penjelasan) */}
      {phase === 'clue_turn' && session && currentClueSpeaker && (
        <StageTransition
          transitionKey={clueTurnKey}
          variant="card"
          className="pointer-events-auto mx-auto flex w-full max-w-3xl flex-col gap-3"
        >
          {/* Speaking Order Progress Strip */}
          <div className="tactile-card flex flex-wrap items-center justify-center gap-1.5 px-3 py-2 text-xs">
            <span className="mr-1 font-extrabold uppercase tracking-wider text-[var(--accent-warm)]">
              {dict.undercover.speakingOrderLabel}:
            </span>
            {session.speakingOrder.map((idx, pos) => {
              const isCurrent = pos === clueTurnIdx;
              const isDone = pos < clueTurnIdx;
              return (
                <span
                  key={idx}
                  className={`tactile-chip flex items-center gap-1 border px-2 py-0.5 font-bold ${
                    isCurrent
                      ? 'border-[var(--border-ink)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
                      : isDone
                        ? 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-muted)] opacity-65'
                        : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                  }`}
                >
                  {isDone ? (
                    <Check className="h-3 w-3 shrink-0" />
                  ) : (
                    <span className="font-mono-num opacity-80">{pos + 1}.</span>
                  )}
                  <span>{session.players[idx]?.name}</span>
                </span>
              );
            })}
          </div>

          {/* Focused Active Speaker Card */}
          <div className="tactile-card flex flex-col items-center gap-4 p-5 text-center sm:p-7">
            <div className="flex w-full items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[var(--accent-primary)]">
                <MessageSquareQuote className="h-4 w-4" />
                {dict.undercover.clueTurnBadge}
              </span>
              <span className="tactile-chip border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono-num text-xs font-extrabold text-[var(--text-muted)]">
                {clueTurnIdx + 1}/{session.speakingOrder.length}
              </span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <h2 className="font-display text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
                {currentClueSpeaker.name}
              </h2>
              <p className="max-w-md text-sm font-medium leading-relaxed text-[var(--text-muted)]">
                {dict.undercover.clueTurnPrompt}
              </p>
            </div>

            {/* Anti-Peek Small Card (Press & Hold to Peek Secret Word) */}
            <div
              role="button"
              tabIndex={0}
              aria-label={dict.undercover.cluePeekLabel}
              onPointerDown={() => {
                if (!isPeekingClue) {
                  sfxEngine.playTap();
                  triggerHaptic('tap', lowMotion);
                }
                setPeekingClueKey(clueTurnKey);
              }}
              onPointerUp={() => setPeekingClueKey(null)}
              onPointerLeave={() => setPeekingClueKey(null)}
              onPointerCancel={() => setPeekingClueKey(null)}
              onContextMenu={(e) => e.preventDefault()}
              onKeyDown={(e) => {
                if ((e.key === ' ' || e.key === 'Enter') && !isPeekingClue) {
                  e.preventDefault();
                  sfxEngine.playTap();
                  triggerHaptic('tap', lowMotion);
                  setPeekingClueKey(clueTurnKey);
                }
              }}
              onKeyUp={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  setPeekingClueKey(null);
                }
              }}
              className={`flex min-h-[5.5rem] w-full max-w-sm cursor-pointer flex-col items-center justify-center rounded-[8px] border-2 px-4 py-3 select-none transition-colors ${
                isPeekingClue
                  ? 'border-[var(--border-ink)] bg-[#1F1A18] text-[#FCF8F2]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]'
              }`}
            >
              {isPeekingClue ? (
                <div
                  data-testid="clue-secret-revealed"
                  className="flex flex-col items-center gap-1"
                >
                  <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#DC937B]">
                    <Eye className="h-3.5 w-3.5" />
                    {dict.undercover.yourSecretWord}
                  </span>
                  <span className="font-display text-xl font-extrabold text-[#FCF8F2] sm:text-2xl">
                    {currentClueSpeaker.role === 'mr_white'
                      ? dict.undercover.clueMrWhitePeek
                      : currentClueSpeaker.word?.[locale]}
                  </span>
                  <span className="text-[11px] font-medium text-[#BFB1A4]">
                    {dict.undercover.cluePeekRelease}
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2.5">
                  <EyeOff className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                  <span className="text-xs font-extrabold sm:text-sm">
                    {dict.undercover.cluePeekLabel}
                  </span>
                </div>
              )}
            </div>
          </div>
        </StageTransition>
      )}

      {/* Step 4A: Waktunya Voting (Clean — without duplicate Clue Order strip) */}
      {phase === 'discuss_vote' && session && (
        <StageTransition
          transitionKey={`uc-vote-${session.round}`}
          variant="card"
          className="pointer-events-auto mx-auto flex w-full max-w-4xl flex-col gap-2.5"
        >
          {/* Main "Waktunya Voting" Card */}
          <div className="tactile-card flex flex-col gap-3 p-3.5 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border-strong)] pb-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]">
                  <Vote className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-base font-extrabold text-[var(--text-primary)] sm:text-lg">
                      {dict.undercover.voteTitle}
                    </h2>
                    <span className="tactile-chip border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-num text-[11px] font-extrabold text-[var(--text-muted)]">
                      {alivePlayers.length}/{session.players.length}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    {dict.undercover.voteSubtitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  sfxEngine.playTap();
                  triggerHaptic('tap', lowMotion);
                  setPerPlayerConfirmOpen(true);
                }}
                className="tactile-control btn-bouncy flex h-9 shrink-0 items-center gap-1.5 border-2 border-[var(--border-ink)] bg-[var(--bg-subtle)] px-3 text-xs font-extrabold text-[var(--text-primary)] hover:border-[var(--accent-secondary)] hover:bg-[var(--accent-secondary)] hover:text-[var(--text-on-accent)]"
              >
                <Users className="h-3.5 w-3.5" />
                <span>{dict.undercover.perPlayerVoteBtn}</span>
              </button>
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
                    className={`tactile-control btn-bouncy flex items-center justify-between gap-2 border-2 px-3 py-2.5 text-left disabled:cursor-not-allowed disabled:opacity-40 ${
                      selected
                        ? 'border-[var(--border-ink)] bg-[var(--accent-danger)] text-[var(--text-on-accent)]'
                        : p.alive
                          ? 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]'
                          : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-muted)] line-through'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="block truncate text-sm font-extrabold">{p.name}</span>
                      {!p.alive && (
                        <span className="mt-0.5 block text-[11px] font-bold">
                          {roleLabel(p.role)}
                        </span>
                      )}
                    </div>
                    {selected && <Check className="h-4 w-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </StageTransition>
      )}

      {/* Step 4B: Per-Player Secret Voting behind Pitch-Dark Anti-Peek Curtain */}
      {phase === 'secret_vote_pass' &&
        session &&
        currentVoter &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            data-testid="undercover-secret-vote-curtain"
            className="pointer-events-auto fixed inset-0 z-50 flex h-[100dvh] w-[100dvw] flex-col justify-between overflow-hidden bg-[#171412] px-4 py-5 text-[#FCF8F2] select-none sm:px-8 sm:py-7"
          >
            {/* Top bar with persistent Exit button & voter step */}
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
                  {voterStepIdx + 1}/{alivePlayers.length}
                </span>
              </div>
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#D5A86E]">
                  <Vote className="h-3.5 w-3.5" />
                  {dict.undercover.secretVoteTurnLabel} · {dict.curtain.passTo}
                </p>
                <h2 className="truncate font-display text-2xl font-extrabold text-[#FCF8F2] sm:text-3xl">
                  {currentVoter.name}
                </h2>
              </div>
            </div>

            {/* Center: Locked Anti-Peek Gate OR Secret Ballot Picker */}
            <div className="mx-auto flex min-h-0 w-full max-w-xl flex-1 flex-col items-center justify-center py-3">
              {!isVoteUnlocked ? (
                <div className="flex w-full flex-col items-center gap-4 rounded-[10px] border-2 border-[#3E352F] bg-[#1F1A18] p-6 text-center">
                  <EyeOff className="h-9 w-9 text-[#9E8E81]" />
                  <p className="text-sm font-semibold text-[#BFB1A4]">
                    {dict.curtain.releaseToHide}
                  </p>
                  <HoldConfirmButton
                    label={dict.undercover.secretVoteOpenBtn}
                    onConfirm={() => {
                      setPendingBallotChoice(undefined);
                      setVoteUnlockedKey(voteTurnKey);
                    }}
                  />
                </div>
              ) : (
                <div className="flex w-full flex-col gap-3 rounded-[10px] border-2 border-[#DC937B] bg-[#241E1B] p-4 sm:p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#E5D7C6]">
                    {dict.undercover.secretVotePrompt}
                  </p>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {alivePlayers
                      .filter((p) => p.index !== currentVoter.index)
                      .map((p) => {
                        const chosen = pendingBallotChoice === p.index;
                        return (
                          <button
                            key={p.index}
                            type="button"
                            onClick={() => {
                              sfxEngine.playTap();
                              triggerHaptic('toggle', lowMotion);
                              setPendingBallotChoice(p.index);
                            }}
                            className={`tactile-control btn-bouncy flex items-center justify-between gap-1.5 border-2 px-3 py-2.5 text-left text-xs font-extrabold sm:text-sm ${
                              chosen
                                ? 'border-[#FCF8F2] bg-[var(--accent-danger)] text-[#FCF8F2]'
                                : 'border-[#463C35] bg-[#1B1614] text-[#FCF8F2] hover:border-[#DC937B]'
                            }`}
                          >
                            <span className="truncate">{p.name}</span>
                            {chosen && <Check className="h-4 w-4 shrink-0" />}
                          </button>
                        );
                      })}
                  </div>

                  {/* Explicit Abstain Option */}
                  <button
                    type="button"
                    onClick={() => {
                      sfxEngine.playTap();
                      triggerHaptic('toggle', lowMotion);
                      setPendingBallotChoice(null);
                    }}
                    className={`tactile-control btn-bouncy flex items-center justify-between gap-2 border-2 px-3 py-2.5 text-left ${
                      pendingBallotChoice === null
                        ? 'border-[#FCF8F2] bg-[#463C35] text-[#FCF8F2]'
                        : 'border-[#3E352F] bg-[#1B1614] text-[#BFB1A4] hover:border-[#9E8E81]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Ban className="h-4 w-4 shrink-0" />
                      <div>
                        <div className="text-xs font-extrabold sm:text-sm">
                          {dict.undercover.secretVoteAbstain}
                        </div>
                        <div className="text-[11px] opacity-80">
                          {dict.undercover.secretVoteAbstainDesc}
                        </div>
                      </div>
                    </div>
                    {pendingBallotChoice === null && <Check className="h-4 w-4 shrink-0" />}
                  </button>
                </div>
              )}
            </div>

            {/* Bottom Hold Confirm Lock Ballot */}
            <div className="mx-auto w-full max-w-xl">
              {isVoteUnlocked && (
                <HoldConfirmButton
                  disabled={pendingBallotChoice === undefined}
                  label={
                    voterStepIdx + 1 < alivePlayers.length
                      ? dict.undercover.secretVoteLockNext
                      : dict.undercover.secretVoteLockFinish
                  }
                  onConfirm={() => {
                    if (pendingBallotChoice === undefined) return;
                    const nextBallots: Record<number, number | null> = {
                      ...ballots,
                      [currentVoter.index]: pendingBallotChoice,
                    };
                    setBallots(nextBallots);
                    setVoteUnlockedKey(null);
                    setPendingBallotChoice(undefined);

                    if (voterStepIdx + 1 < alivePlayers.length) {
                      setVoterStepIdx(voterStepIdx + 1);
                    } else {
                      const tally = tallyUndercoverBallots(session.players, nextBallots);
                      setLastTally(tally);
                      setPhase('vote_tally');
                    }
                  }}
                />
              )}
            </div>
          </div>,
          document.body,
        )}

      {/* Step 4C: Per-Player Secret Voting Tally Result (Eliminated OR Draw) */}
      {phase === 'vote_tally' && session && lastTally && (
        <StageTransition
          transitionKey={`uc-tally-${session.round}`}
          variant="pop"
          className="pointer-events-auto mx-auto w-full max-w-xl"
        >
          <div className="tactile-card flex flex-col gap-3.5 p-5 text-center sm:p-6">
            <div className="flex flex-col items-center gap-1.5">
              {lastTally.isDraw ? (
                <Scale className="h-9 w-9 text-[var(--accent-warm)]" />
              ) : (
                <UserX className="h-9 w-9 text-[var(--accent-danger)]" />
              )}
              <h2 className="font-display text-xl font-extrabold text-[var(--text-primary)] sm:text-2xl">
                {lastTally.isDraw
                  ? dict.undercover.tallyDrawTitle
                  : `${dict.undercover.tallyOutTitle}: ${session.players[lastTally.eliminatedIndex!]?.name}`}
              </h2>
              {lastTally.isDraw && (
                <p className="max-w-md text-xs font-medium text-[var(--text-muted)]">
                  {dict.undercover.tallyDrawDesc}
                </p>
              )}
            </div>

            {/* Vote breakdown grid */}
            <div className="grid grid-cols-2 gap-2 text-left sm:grid-cols-3">
              {[...alivePlayers]
                .sort((a, b) => (lastTally.counts[b.index] ?? 0) - (lastTally.counts[a.index] ?? 0))
                .map((p) => {
                  const count = lastTally.counts[p.index] ?? 0;
                  const isTop = count > 0 && count === lastTally.topVotes;
                  return (
                    <div
                      key={p.index}
                      className={`flex items-center justify-between gap-2 rounded-[6px] border-2 px-2.5 py-2 text-xs ${
                        isTop && !lastTally.isDraw
                          ? 'border-[var(--accent-danger)] bg-[var(--accent-danger)]/10 font-extrabold text-[var(--text-primary)]'
                          : isTop
                            ? 'border-[var(--accent-warm)] bg-[var(--accent-warm)]/10 font-extrabold text-[var(--text-primary)]'
                            : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] font-bold text-[var(--text-primary)]'
                      }`}
                    >
                      <span className="truncate">{p.name}</span>
                      <span className="shrink-0 font-mono-num text-[var(--text-muted)]">
                        {count} {dict.undercover.tallyVoteUnit}
                      </span>
                    </div>
                  );
                })}
            </div>

            {lastTally.abstainCount > 0 && (
              <p className="text-xs font-bold text-[var(--text-muted)]">
                {dict.undercover.tallyAbstainLabel}:{' '}
                <span className="font-mono-num text-[var(--text-primary)]">
                  {lastTally.abstainCount}
                </span>
              </p>
            )}

            {lastTally.isDraw ? (
              <button
                type="button"
                onClick={() => {
                  sfxEngine.playTap();
                  triggerHaptic('tap', lowMotion);
                  setSession(advanceUndercoverRound(session));
                  setLastTally(null);
                  setClueTurnIdx(0);
                  setPeekingClueKey(null);
                  setPhase('clue_turn');
                }}
                className="tactile-control btn-bouncy mt-1 flex h-11 w-full items-center justify-center border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] text-sm font-extrabold text-[var(--text-on-accent)]"
              >
                {dict.undercover.nextRoundBtn}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  sfxEngine.playConfirmDone();
                  triggerHaptic('confirm', lowMotion);
                  if (lastTally.eliminatedIndex !== null) {
                    applyElimination(lastTally.eliminatedIndex);
                  }
                }}
                className="tactile-control btn-bouncy mt-1 flex h-11 w-full items-center justify-center border-2 border-[var(--border-ink)] bg-[var(--accent-danger)] text-sm font-extrabold text-[var(--text-on-accent)]"
              >
                {dict.undercover.tallyRevealRoleBtn} ·{' '}
                {session.players[lastTally.eliminatedIndex!]?.name}
              </button>
            )}
          </div>
        </StageTransition>
      )}

      {/* Step 5: Mr. White Last-Chance Guess */}
      {phase === 'mr_white_guess' && session && lastElimPlayer && (
        <StageTransition
          transitionKey="uc-mw-guess"
          variant="pop"
          className="pointer-events-auto mx-auto w-full max-w-md"
        >
          <div className="tactile-card flex flex-col gap-3.5 border-[var(--accent-warm)] p-5 text-center sm:p-6">
            <HelpCircle className="mx-auto h-10 w-10 text-[var(--accent-warm)]" />
            <div>
              <h2 className="font-display text-xl font-extrabold text-[var(--text-primary)]">
                {dict.undercover.mrWhiteGuessTitle}
              </h2>
              <p className="mt-1 text-xs font-semibold text-[var(--text-muted)]">
                {lastElimPlayer.name} — {dict.undercover.mrWhiteGuessDesc}
              </p>
            </div>
            <input
              type="text"
              value={mrWhiteInput}
              onChange={(e) => setMrWhiteInput(e.target.value)}
              placeholder={dict.undercover.mrWhiteGuessPlaceholder}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && mrWhiteInput.trim().length > 0) {
                  handleMrWhiteSubmit();
                }
              }}
              className="w-full rounded-[6px] border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-center text-sm font-bold text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleMrWhiteSubmit}
              className="tactile-control btn-bouncy flex h-11 w-full items-center justify-center border-2 border-[var(--border-ink)] bg-[var(--accent-warm)] text-sm font-extrabold text-[var(--text-on-accent)]"
            >
              {dict.undercover.mrWhiteGuessSubmit}
            </button>
          </div>
        </StageTransition>
      )}

      {/* Step 6: Elimination Reveal */}
      {phase === 'reveal_elim' && session && lastElimPlayer && (
        <StageTransition
          transitionKey={`uc-elim-${lastElimPlayer.index}`}
          variant="pop"
          className="pointer-events-auto mx-auto w-full max-w-md text-center"
        >
          <div className="tactile-card flex flex-col items-center gap-3 p-6">
            {lastElimPlayer.role === 'citizen' ? (
              <UserX className="h-10 w-10 text-[var(--accent-danger)]" />
            ) : (
              <ShieldCheck className="h-10 w-10 text-[var(--accent-secondary)]" />
            )}
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
              {dict.undercover.elimTitle}
            </p>
            <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
              {lastElimPlayer.name}
            </h2>
            <span className="tactile-chip border-2 border-[var(--border-ink)] bg-[var(--bg-subtle)] px-3 py-1 text-sm font-extrabold text-[var(--text-primary)]">
              {roleLabel(lastElimPlayer.role)}
            </span>
            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                triggerHaptic('tap', lowMotion);
                setSession(advanceUndercoverRound(session));
                setClueTurnIdx(0);
                setPeekingClueKey(null);
                setPhase('clue_turn');
              }}
              className="tactile-control btn-bouncy mt-2 flex h-11 w-full items-center justify-center border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] text-sm font-extrabold text-[var(--text-on-accent)]"
            >
              {dict.undercover.nextRoundBtn}
            </button>
          </div>
        </StageTransition>
      )}

      {/* Step 7: Match Summary with Full Role & Word Reveal */}
      {phase === 'summary' && session && (
        <StageTransition
          transitionKey="uc-summary"
          variant="pop"
          className="pointer-events-auto mx-auto w-full max-w-2xl"
        >
          <div className="tactile-card flex flex-col gap-3.5 p-4 text-center sm:p-6">
            <div className="flex flex-col items-center gap-1">
              <Trophy className="h-9 w-9 text-[var(--accent-warm)]" />
              <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                {winnerTitle()}
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-[6px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] p-2.5">
                <div className="text-[11px] font-bold uppercase text-[var(--text-muted)]">
                  {dict.undercover.citizenWordLabel}
                </div>
                <div className="mt-0.5 text-base font-extrabold text-[var(--accent-secondary)]">
                  {session.citizenWord[locale]}
                </div>
              </div>
              <div className="rounded-[6px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] p-2.5">
                <div className="text-[11px] font-bold uppercase text-[var(--text-muted)]">
                  {dict.undercover.undercoverWordLabel}
                </div>
                <div className="mt-0.5 text-base font-extrabold text-[var(--accent-danger)]">
                  {session.undercoverWord[locale]}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5 text-left sm:grid-cols-3">
              {session.players.map((p) => (
                <div
                  key={p.index}
                  className="flex items-center justify-between gap-1 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs"
                >
                  <span className="truncate font-bold text-[var(--text-primary)]">{p.name}</span>
                  <span
                    className={`shrink-0 font-extrabold ${
                      p.role === 'citizen'
                        ? 'text-[var(--accent-secondary)]'
                        : p.role === 'mr_white'
                          ? 'text-[var(--accent-warm)]'
                          : 'text-[var(--accent-danger)]'
                    }`}
                  >
                    {roleLabel(p.role)}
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

      {perPlayerConfirmOpen && (
        <ModalFrame
          title={dict.undercover.perPlayerConfirmTitle}
          onClose={() => setPerPlayerConfirmOpen(false)}
          closeLabel={dict.settings.close}
          maxWidthClass="max-w-md"
        >
          <div className="flex flex-col gap-4">
            <p className="text-sm leading-relaxed text-[var(--text-primary)]">
              {dict.undercover.perPlayerConfirmBody}
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  sfxEngine.playTap();
                  triggerHaptic('tap', lowMotion);
                  setPerPlayerConfirmOpen(false);
                }}
                className="tactile-control btn-bouncy flex h-11 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 text-xs font-extrabold text-[var(--text-primary)] sm:text-sm"
              >
                {dict.undercover.perPlayerConfirmCancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  sfxEngine.playConfirmDone();
                  triggerHaptic('confirm', lowMotion);
                  startPerPlayerVoting();
                }}
                className="tactile-control btn-bouncy flex h-11 items-center justify-center border-2 border-[var(--border-ink)] bg-[var(--accent-secondary)] px-3 text-xs font-extrabold text-[var(--text-on-accent)] sm:text-sm"
              >
                {dict.undercover.perPlayerConfirmStart}
              </button>
            </div>
          </div>
        </ModalFrame>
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
