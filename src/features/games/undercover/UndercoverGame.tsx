import { useEffect, useState } from 'react';
import { HelpCircle, Minus, Plus, Search, ShieldCheck, Trophy, UserX } from 'lucide-react';
import { triggerHaptic } from '../../../audio/haptics';
import { sfxEngine } from '../../../audio/sfxEngine';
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
  | 'discuss_vote'
  | 'mr_white_guess'
  | 'reveal_elim'
  | 'summary';

interface SavedUndercoverState {
  phase: UndercoverPhase;
  undercoverCount: number;
  mrWhiteEnabled: boolean;
  topic: UndercoverTopic;
  revealIndex: number;
  usedPairIds: string[];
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
  const [usedPairIds, setUsedPairIds] = useState<string[]>(() => savedInit?.usedPairIds ?? []);
  const [session, setSession] = useState<UndercoverSessionState | null>(
    () => savedInit?.session ?? null,
  );

  const [selectedVoteIndex, setSelectedVoteIndex] = useState<number | null>(null);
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
      usedPairIds,
      session,
    });
  }, [phase, safeUcCount, effectiveMrWhite, topic, revealIndex, usedPairIds, session]);

  const isMatchActive =
    phase === 'reveal_pass' ||
    phase === 'discuss_vote' ||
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
    setSelectedVoteIndex(null);
    setMrWhiteInput('');
    setPhase('reveal_pass');
  };

  const handleConfirmVote = () => {
    if (!session || selectedVoteIndex === null) return;
    const next = eliminateUndercoverPlayer(session, selectedVoteIndex);
    setSession(next);
    setSelectedVoteIndex(null);
    if (next.pendingMrWhiteGuessIndex !== null) {
      setMrWhiteInput('');
      setPhase('mr_white_guess');
    } else if (next.finished) {
      setPhase('summary');
    } else {
      setPhase('reveal_elim');
    }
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
          confirmLabel={
            revealIndex + 1 < session.players.length
              ? dict.curtain.confirmPass
              : dict.curtain.confirmStart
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
              setPhase('discuss_vote');
            }
          }}
        />
      )}

      {/* Step 4: Speaking Order + Vote Suspect */}
      {phase === 'discuss_vote' && session && (
        <StageTransition
          transitionKey={`uc-vote-${session.round}`}
          variant="card"
          className="pointer-events-auto mx-auto flex w-full max-w-4xl flex-col gap-2.5"
        >
          {/* Compact Speaking Order Strip */}
          <div className="tactile-card flex flex-wrap items-center gap-1.5 px-3 py-2 text-xs">
            <span className="mr-1 font-extrabold uppercase tracking-wider text-[var(--accent-warm)]">
              {dict.undercover.speakingOrderLabel}:
            </span>
            {session.speakingOrder.map((idx, pos) => (
              <span
                key={idx}
                className="tactile-chip border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2 py-0.5 font-bold text-[var(--text-primary)]"
              >
                <span className="mr-1 font-mono-num text-[var(--text-muted)]">{pos + 1}.</span>
                {session.players[idx]?.name}
              </span>
            ))}
          </div>

          {/* Alive Players Voting Grid */}
          <div className="tactile-card flex flex-col gap-2.5 p-3.5 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4 text-[var(--accent-primary)]" />
                <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-primary)] sm:text-sm">
                  {dict.undercover.voteTitle}
                </p>
              </div>
              <span className="font-mono-num text-xs font-bold text-[var(--text-muted)]">
                {session.players.filter((p) => p.alive).length}/{session.players.length}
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
                    className={`tactile-control btn-bouncy flex flex-col items-start justify-between border-2 px-3 py-2.5 text-left disabled:cursor-not-allowed disabled:opacity-40 ${
                      selected
                        ? 'border-[var(--border-ink)] bg-[var(--accent-danger)] text-[var(--text-on-accent)]'
                        : p.alive
                          ? 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]'
                          : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-muted)] line-through'
                    }`}
                  >
                    <span className="w-full truncate text-sm font-extrabold">{p.name}</span>
                    {!p.alive && (
                      <span className="mt-0.5 text-[11px] font-bold">{roleLabel(p.role)}</span>
                    )}
                  </button>
                );
              })}
            </div>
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
                setPhase('discuss_vote');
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
