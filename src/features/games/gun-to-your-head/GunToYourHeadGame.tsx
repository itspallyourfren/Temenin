import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle, Check, Crosshair, Layers, Lock, ShieldAlert, Smartphone } from 'lucide-react';
import { triggerHaptic } from '../../../audio/haptics';
import { sfxEngine } from '../../../audio/sfxEngine';
import { ModalFrame } from '../../../components/layout/ModalFrame';
import { TabletopShell } from '../../../components/layout/TabletopShell';
import { ExitGameConfirmModal } from '../../../components/shared/ExitGameConfirmModal';
import { InsanitySetupToggle } from '../../../components/shared/InsanitySetupToggle';
import { PaginatedRosterSetup } from '../../../components/shared/PaginatedRosterSetup';
import { RoundBreakView } from '../../../components/shared/RoundBreakView';
import { RoundSummaryView } from '../../../components/shared/RoundSummaryView';
import { TurnAnnounceView } from '../../../components/shared/TurnAnnounceView';
import { CardConfirmOverlay } from '../../../components/ui/CardConfirmOverlay';
import { HoldConfirmButton } from '../../../components/ui/HoldConfirmButton';
import { StageTransition } from '../../../components/ui/StageTransition';
import { useConfirmGesture } from '../../../components/ui/useConfirmGesture';
import { ALL_GUN_CARDS } from '../../../content/decks/gunToYourHead';
import { useI18n } from '../../../content/i18n';
import {
  advanceGunTurn,
  canAdvanceGunVotes,
  castGunVote,
  createGunSession,
  drawGunCard,
  GUN_OPTIONAL_CATEGORIES,
  pullGunTrigger,
  toggleGunCategory,
  type GunCard,
  type GunCategory,
  type GunOptionalCategory,
  type GunSessionState,
} from '../../../engine/gunToYourHead';
import type { SceneTriggers } from '../../../scene/sceneTriggers';
import { loadSavedGameState, saveGameState } from '../../../store/gamePersistence';
import { resolvePlayerNames, useAppStore } from '../../../store/useAppStore';

interface GunToYourHeadGameProps {
  onBack: () => void;
  onOpenSettings: () => void;
  scene: SceneTriggers;
}

type GunPhase =
  | 'setup_players'
  | 'setup_rules'
  | 'round_break'
  | 'turn_announce'
  | 'deck_reveal'
  | 'decision'
  | 'firing'
  | 'eliminated'
  | 'summary';

interface SavedGunState {
  phase: GunPhase;
  categories: GunOptionalCategory[];
  gunEnabled: boolean;
  rounds: number;
  insanityEnabled?: boolean;
  session: GunSessionState | null;
  activeCard: GunCard | null;
  revealStep: 0 | 1 | 2;
  selectedChoice: 'A' | 'B' | null;
  eliminatedName: string;
}

function RevolverGlyph({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 22" fill="none" aria-hidden="true" className={className}>
      <path
        d="M33 6.5H16.5L14 5H10.5L9.5 7.5H7.5C6.5 7.5 6 8.3 6.2 9.2L7 12.2L4.2 19.2C3.9 19.9 4.4 20.5 5.1 20.5H8.8C9.4 20.5 9.9 20.1 10.1 19.5L12.1 13.8H16.2L17.4 11.4H22.2V9.4H33V6.5Z"
        fill="currentColor"
      />
      <rect x="13.5" y="7.2" width="6.2" height="3.8" rx="0.8" stroke="var(--bg-surface)" strokeWidth="1.2" />
      <path d="M13 13.6C13.4 15.2 14.8 15.8 16 15.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function GunToYourHeadGame({ onBack, onOpenSettings, scene }: GunToYourHeadGameProps) {
  const dict = useI18n();
  const locale = useAppStore((s) => s.locale);
  const players = useAppStore((s) => s.players);
  const randomTurnOrder = useAppStore((s) => s.randomTurnOrder);
  const lowMotion = useAppStore((s) => s.lowMotion);

  const [savedInit] = useState<SavedGunState | null>(() =>
    loadSavedGameState<SavedGunState>('gun_to_your_head'),
  );

  const [phase, setPhase] = useState<GunPhase>(() => {
    const p = savedInit?.phase ?? 'setup_players';
    return p === 'firing' ? 'decision' : p === 'round_break' ? 'turn_announce' : p;
  });
  const [categories, setCategories] = useState<GunOptionalCategory[]>(
    () => savedInit?.categories ?? [],
  );
  const [lockedNotice, setLockedNotice] = useState(false);
  const [shakingCat, setShakingCat] = useState<GunOptionalCategory | null>(null);
  const [gunEnabled, setGunEnabled] = useState(() => savedInit?.gunEnabled ?? true);
  const [rounds, setRounds] = useState(() => savedInit?.rounds ?? 7);
  const [insanityEnabled, setInsanityEnabled] = useState<boolean>(
    () => savedInit?.insanityEnabled ?? false,
  );
  const [pendingRoundBreak, setPendingRoundBreak] = useState(false);

  const [session, setSession] = useState<GunSessionState | null>(
    () => savedInit?.session ?? null,
  );
  const [activeCard, setActiveCard] = useState<GunCard | null>(
    () => savedInit?.activeCard ?? null,
  );
  const [revealStep, setRevealStep] = useState<0 | 1 | 2>(() => savedInit?.revealStep ?? 0);
  const [selectedChoice, setSelectedChoice] = useState<'A' | 'B' | null>(
    () => savedInit?.selectedChoice ?? null,
  );
  const [triggerModalOpen, setTriggerModalOpen] = useState(false);
  const [exitModalOpen, setExitModalOpen] = useState(false);
  const [eliminatedName, setEliminatedName] = useState<string>(
    () => savedInit?.eliminatedName ?? '',
  );
  const [voteLocked, setVoteLocked] = useState(false);
  const [cardExiting, setCardExiting] = useState(false);

  useEffect(() => {
    saveGameState<SavedGunState>('gun_to_your_head', {
      phase: phase === 'firing' ? 'decision' : phase === 'round_break' ? 'turn_announce' : phase,
      categories,
      gunEnabled,
      rounds,
      insanityEnabled,
      session,
      activeCard,
      revealStep,
      selectedChoice,
      eliminatedName,
    });
  }, [
    phase,
    categories,
    gunEnabled,
    rounds,
    insanityEnabled,
    session,
    activeCard,
    revealStep,
    selectedChoice,
    eliminatedName,
  ]);

  const [isPortrait, setIsPortrait] = useState(
    () => typeof window !== 'undefined' && window.innerHeight > window.innerWidth,
  );
  const [hintDismissed, setHintDismissed] = useState(false);

  const isMatchActive =
    phase === 'round_break' ||
    phase === 'turn_announce' ||
    phase === 'deck_reveal' ||
    phase === 'decision' ||
    phase === 'firing' ||
    phase === 'eliminated';

  useEffect(() => {
    const onResize = () => setIsPortrait(window.innerHeight > window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleRequestBack = () => {
    if (isMatchActive) {
      setExitModalOpen(true);
    } else {
      onBack();
    }
  };

  const handleToggleCat = (cat: GunOptionalCategory) => {
    const res = toggleGunCategory(categories, cat);
    if (res.blockedReason === 'requires_extreme') {
      sfxEngine.playBlocked();
      triggerHaptic('blocked', lowMotion);
      setLockedNotice(true);
      setShakingCat(cat);
      window.setTimeout(() => setShakingCat(null), 320);
      return;
    }
    sfxEngine.playTap();
    triggerHaptic('toggle', lowMotion);
    setLockedNotice(false);
    setCategories(res.categories);
  };

  const startSession = () => {
    const names = resolvePlayerNames(players);
    const next = createGunSession({
      players: names,
      categories,
      gunEnabled,
      rounds,
      insanityEnabled,
      randomTurnOrder,
      cards: ALL_GUN_CARDS,
    });
    scene.triggerDeckDeal('reset');
    setSession(next);
    setActiveCard(null);
    setRevealStep(0);
    setSelectedChoice(null);
    setPendingRoundBreak(false);
    setPhase('turn_announce');
  };

  const beginTurnDeck = () => {
    if (!session) return;
    const { card, nextState } = drawGunCard(session);
    scene.triggerDeckDeal('reset');
    setSession(nextState);
    setActiveCard(card);
    setRevealStep(0);
    setSelectedChoice(null);
    setCardExiting(false);
    setPhase('deck_reveal');
  };

  const handleDeckClick = useCallback(() => {
    if (revealStep === 0) {
      sfxEngine.playCardFlip();
      triggerHaptic('deal', lowMotion);
      scene.triggerDeckDeal('A');
      setRevealStep(1);
    } else if (revealStep === 1) {
      sfxEngine.playCardFlip();
      triggerHaptic('deal', lowMotion);
      scene.triggerDeckDeal('B');
      setRevealStep(2);
      setPhase('decision');
    }
  }, [lowMotion, revealStep, scene]);

  const deckClickRef = useRef(handleDeckClick);
  useEffect(() => {
    deckClickRef.current = handleDeckClick;
  }, [handleDeckClick]);

  // Direct 3D clicking on North table Center Deck & Revolver
  useEffect(() => {
    if (phase === 'deck_reveal') {
      scene.setInteractiveProps(['gun_deck']);
      scene.setPropClickHandler((prop) => {
        if (prop === 'gun_deck') deckClickRef.current();
      });
    } else if (phase === 'decision' && session?.gunEnabled && !triggerModalOpen) {
      scene.setInteractiveProps(['revolver']);
      scene.setPropClickHandler((prop) => {
        if (prop === 'revolver') {
          sfxEngine.playTap();
          triggerHaptic('tap', lowMotion);
          setTriggerModalOpen(true);
        }
      });
    } else {
      scene.setInteractiveProps([]);
      scene.setPropClickHandler(null);
    }
    return () => {
      scene.setInteractiveProps([]);
      scene.setPropClickHandler(null);
    };
  }, [lowMotion, phase, scene, session?.gunEnabled, triggerModalOpen]);

  // Lift & aim the 3D Revolver whenever the Pull-the-Trigger modal is open
  useEffect(() => {
    scene.setRevolverAimed(triggerModalOpen);
    return () => scene.setRevolverAimed(false);
  }, [scene, triggerModalOpen]);

  const transitionToNextTurn = useCallback(
    (next: GunSessionState) => {
      const prevRound = session?.currentRound ?? 1;
      const commit = () => {
        setSession(next);
        setCardExiting(false);
        if (next.finished) {
          setPhase('summary');
        } else if (next.currentRound > prevRound) {
          setPhase('round_break');
        } else {
          setPhase('turn_announce');
        }
      };
      if (lowMotion) {
        commit();
        return;
      }
      setCardExiting(true);
      window.setTimeout(commit, 150);
    },
    [lowMotion, session?.currentRound],
  );

  const handleGunConfirmChoice = useCallback(() => {
    if (!session || !selectedChoice || cardExiting) return;
    transitionToNextTurn(advanceGunTurn(session));
  }, [cardExiting, selectedChoice, session, transitionToNextTurn]);

  const handleDirectCardConfirm = useCallback(() => {
    if (!session || cardExiting) return;
    transitionToNextTurn(advanceGunTurn(session));
  }, [cardExiting, session, transitionToNextTurn]);

  const handlePullTrigger = () => {
    if (!session) return;
    const victimName = session.players[session.currentPlayerIndex] ?? 'Player';
    sfxEngine.playCylinderSpin();
    triggerHaptic('revolver', lowMotion);
    window.setTimeout(() => sfxEngine.playTriggerClick(), 1120);
    scene.triggerRevolverShot();

    const next = pullGunTrigger(session);
    setTriggerModalOpen(false);
    setEliminatedName(victimName);
    setPendingRoundBreak(!next.finished && next.currentRound > session.currentRound);

    const finalize = () => {
      setSession(next);
      if (next.finished) {
        setPhase('summary');
      } else {
        setPhase('eliminated');
      }
    };

    if (lowMotion) {
      finalize();
    } else {
      // Clear cards & UI immediately so the staged tilt->spin->aim-at-head->fire animation shines!
      setPhase('firing');
      window.setTimeout(finalize, 1700);
    }
  };

  const handleSequentialVote = (choice: 'A' | 'B') => {
    if (!session || voteLocked) return;
    const nextVoterIdx = session.aliveIndices.find((idx) => session.currentVotes[idx] === undefined);
    if (nextVoterIdx === undefined) return;

    sfxEngine.playTap();
    triggerHaptic('tap', lowMotion);
    const updated = castGunVote(session, nextVoterIdx, choice);
    setSession(updated);
    setVoteLocked(true);
    window.setTimeout(() => setVoteLocked(false), 300);
  };

  const handleAdvanceAfterVotes = () => {
    if (!session || cardExiting) return;
    transitionToNextTurn(advanceGunTurn(session));
  };

  const currentPlayerName = session
    ? (session.players[session.currentPlayerIndex] ?? 'Player')
    : '';
  const nextVoterIndex =
    session && !session.gunEnabled
      ? session.aliveIndices.find((idx) => session.currentVotes[idx] === undefined)
      : undefined;
  const nextVoterName =
    nextVoterIndex !== undefined && session ? session.players[nextVoterIndex] : undefined;

  const votesCount = session ? Object.keys(session.currentVotes).length : 0;
  const votesRequired = session ? Math.max(1, Math.ceil(session.aliveIndices.length / 2)) : 1;
  const canAdvanceVotes = session ? canAdvanceGunVotes(session) : false;

  const cardConfirmEnabled =
    phase === 'decision' &&
    !cardExiting &&
    Boolean(session && (session.gunEnabled || (!nextVoterName && canAdvanceVotes)));

  const cardAConfirm = useConfirmGesture({
    onConfirm: handleDirectCardConfirm,
    disabled: !cardConfirmEnabled || revealStep < 1,
    active: !session?.gunEnabled || selectedChoice === 'A',
    onEngage: () => {
      if (session?.gunEnabled) setSelectedChoice('A');
    },
    pressScale: 0.985,
    resetKey: activeCard?.id ?? null,
  });

  const cardBConfirm = useConfirmGesture({
    onConfirm: handleDirectCardConfirm,
    disabled: !cardConfirmEnabled || revealStep < 2,
    active: !session?.gunEnabled || selectedChoice === 'B',
    onEngage: () => {
      if (session?.gunEnabled) setSelectedChoice('B');
    },
    pressScale: 0.985,
    resetKey: activeCard?.id ?? null,
  });

  const categoryLabels: Record<GunCategory, string> = {
    random: dict.gun.catRandom,
    friends: dict.gun.catFriends,
    couples: dict.gun.catCouples,
    politics: dict.gun.catPolitics,
    scary: dict.gun.catScary,
    extreme: dict.gun.catExtreme,
    gooey: dict.gun.catGooey,
    freaky: dict.gun.catFreaky,
  };

  const roundLabel = session
    ? `${dict.common.roundOf} ${session.currentRound}/${session.totalRounds}`
    : '';

  return (
    <TabletopShell
      title={dict.games.gunToYourHead.title}
      subtitle={
        session && isMatchActive
          ? `${dict.common.roundOf} ${session.currentRound}/${session.totalRounds}${
              session.gunEnabled
                ? ` · ${dict.gun.survivorsLeft}: ${session.aliveIndices.length}`
                : ''
            }`
          : dict.games.gunToYourHead.players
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
        ) : phase === 'decision' && session?.gunEnabled ? (
          <HoldConfirmButton
            disabled={selectedChoice === null}
            onConfirm={handleGunConfirmChoice}
          />
        ) : phase === 'decision' && session && !session.gunEnabled ? (
          <HoldConfirmButton disabled={!canAdvanceVotes} onConfirm={handleAdvanceAfterVotes} />
        ) : null
      }
    >
      {isPortrait && !hintDismissed && (phase === 'deck_reveal' || phase === 'decision') && (
        <div className="pointer-events-auto mb-1.5 flex items-center justify-between gap-2 rounded-[6px] border border-[var(--accent-warm)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)]">
          <span className="flex items-center gap-1.5">
            <Smartphone className="h-3.5 w-3.5 rotate-90 text-[var(--accent-warm)]" />
            {dict.app.landscapeHint}
          </span>
          <button
            type="button"
            onClick={() => setHintDismissed(true)}
            className="font-bold text-[var(--accent-primary)]"
          >
            {dict.app.dismiss}
          </button>
        </div>
      )}

      {phase === 'setup_players' && (
        <StageTransition transitionKey="gun-players" variant="slide" className="pointer-events-auto">
          <div className="tactile-card mx-auto w-full max-w-4xl p-3 sm:p-5">
            <PaginatedRosterSetup showRandomOrderToggle />
          </div>
        </StageTransition>
      )}

      {phase === 'setup_rules' && (
        <StageTransition transitionKey="gun-rules" variant="slide" className="pointer-events-auto">
          <div className="tactile-card mx-auto flex w-full max-w-3xl flex-col gap-2.5 p-3 sm:gap-3.5 sm:p-5">
            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {dict.gun.categoriesTitle}
              </p>

              {/* Built-in Always-Active Random Default Pool */}
              <div className="mb-1.5 flex items-center justify-between gap-2 rounded-[6px] border-2 border-[var(--accent-secondary)] bg-[var(--accent-secondary)]/12 px-3 py-1">
                <div className="min-w-0">
                  <span className="text-xs font-extrabold text-[var(--text-primary)] sm:text-sm">
                    {dict.gun.randomDefaultLabel}
                  </span>
                  <p className="truncate text-[11px] font-medium text-[var(--text-muted)]">
                    {dict.gun.randomDefaultHint}
                  </p>
                </div>
                <Check className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
              </div>

              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 sm:gap-2">
                {GUN_OPTIONAL_CATEGORIES.map((cat) => {
                  const active = categories.includes(cat);
                  const locked =
                    (cat === 'gooey' || cat === 'freaky') && !categories.includes('extreme');
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleToggleCat(cat)}
                      className={`tactile-control btn-bouncy flex items-center justify-between gap-1.5 border-2 px-2.5 py-1.5 text-xs font-bold sm:px-3 sm:py-2 sm:text-sm ${
                        shakingCat === cat ? 'anim-shake' : ''
                      } ${
                        active
                          ? 'border-[var(--border-ink)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
                          : locked
                            ? 'border-[var(--border-strong)] bg-[var(--bg-subtle)]/60 text-[var(--text-muted)]'
                            : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{categoryLabels[cat]}</span>
                      {locked && <Lock className="h-3.5 w-3.5 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {lockedNotice && (
                <div className="anim-stage-pop mt-1.5 flex items-start gap-2 rounded-[6px] border-2 border-[var(--accent-danger)] bg-[var(--bg-subtle)] p-2 text-xs font-medium text-[var(--text-primary)]">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-danger)]" />
                  <span>{dict.gun.lockedNotice}</span>
                </div>
              )}
            </div>

            <InsanitySetupToggle enabled={insanityEnabled} onChange={setInsanityEnabled} />

            <div className="grid gap-2.5 sm:grid-cols-4">
              <button
                type="button"
                onClick={() => {
                  sfxEngine.playTap();
                  triggerHaptic('toggle', lowMotion);
                  setGunEnabled((v) => !v);
                }}
                className={`tactile-control btn-bouncy flex items-center justify-between border-2 p-3 text-left sm:col-span-3 ${
                  gunEnabled
                    ? 'border-[var(--border-ink)] bg-[var(--accent-danger)] text-[var(--text-on-accent)]'
                    : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                }`}
              >
                <div>
                  <div className="font-display text-sm font-extrabold">
                    {dict.gun.gunToggleTitle} ·{' '}
                    {gunEnabled ? dict.gun.gunOnLabel : dict.gun.gunOffLabel}
                  </div>
                  <div className="mt-0.5 text-[11px] opacity-90">{dict.gun.gunToggleDesc}</div>
                </div>
                <Crosshair className="h-5 w-5 shrink-0" />
              </button>

              <div>
                <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  {dict.spill.roundsTitle}
                </p>
                <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-1">
                  {[5, 7, 10].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => {
                        sfxEngine.playTap();
                        triggerHaptic('toggle', lowMotion);
                        setRounds(r);
                      }}
                      className={`tactile-control btn-bouncy border-2 py-1 font-mono-num text-xs font-bold ${
                        rounds === r
                          ? 'border-[var(--border-ink)] bg-[var(--accent-warm)] text-[var(--text-on-accent)]'
                          : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </StageTransition>
      )}

      {phase === 'round_break' && session && (
        <StageTransition
          transitionKey={`gun-break-${session.currentRound}`}
          variant="pop"
          className="pointer-events-auto"
        >
          <RoundBreakView
            round={session.currentRound}
            totalRounds={session.totalRounds}
            onDone={() => {
              setPendingRoundBreak(false);
              setPhase('turn_announce');
            }}
          />
        </StageTransition>
      )}

      {phase === 'turn_announce' && session && (
        <StageTransition
          transitionKey={`gun-turn-${session.currentRound}-${session.currentPlayerIndex}`}
          variant="pop"
          className="pointer-events-auto"
        >
          <TurnAnnounceView
            playerName={currentPlayerName}
            round={session.currentRound}
            totalRounds={session.totalRounds}
            subtitle={
              session.gunEnabled
                ? `${dict.gun.survivorsLeft}: ${session.aliveIndices.length}`
                : undefined
            }
            onReady={beginTurnDeck}
          />
        </StageTransition>
      )}

      {(phase === 'deck_reveal' || phase === 'decision') && activeCard && session && (
        <StageTransition
          transitionKey={activeCard.id}
          variant="card"
          exiting={cardExiting}
          className="flex min-h-0 flex-1 flex-col justify-center gap-2 sm:gap-3"
        >
          {/* Active Turn / Voting Info Bar */}
          <div className="pointer-events-auto mx-auto flex w-full max-w-4xl items-center justify-between gap-2 rounded-[6px] border-2 border-[var(--border-strong)] bg-[var(--bg-surface)]/95 px-3 py-1.5 text-xs font-bold">
            {phase === 'decision' && !session.gunEnabled ? (
              <>
                <span className="truncate text-[var(--accent-primary)]">
                  {nextVoterName
                    ? `${dict.gun.votePrompt}: ${nextVoterName}`
                    : dict.gun.voteMinReached}
                </span>
                <span className="shrink-0 font-mono-num text-[var(--text-muted)]">
                  {votesCount}/{session.aliveIndices.length} (min {votesRequired})
                </span>
              </>
            ) : (
              <>
                <span className="truncate font-display text-[var(--text-primary)]">
                  {dict.common.turnOf}: {currentPlayerName}
                </span>
                <span className="shrink-0 font-mono-num text-[11px] font-bold text-[var(--text-muted)]">
                  {roundLabel}
                </span>
              </>
            )}
          </div>

          {/* Dual Card Stage + Center Deck (No LVL!) */}
          <div className="mx-auto grid min-h-0 w-full max-w-5xl flex-1 grid-cols-1 items-center gap-2 sm:grid-cols-[1fr_auto_1fr] sm:gap-3">
            {/* Card A */}
            <button
              type="button"
              disabled={revealStep < 1}
              onPointerDown={cardAConfirm.bind.onPointerDown}
              onPointerUp={cardAConfirm.bind.onPointerUp}
              onPointerLeave={cardAConfirm.bind.onPointerLeave}
              onPointerCancel={cardAConfirm.bind.onPointerCancel}
              onKeyDown={cardAConfirm.bind.onKeyDown}
              onKeyUp={cardAConfirm.bind.onKeyUp}
              onClick={() => {
                if (phase !== 'decision') return;
                if (cardConfirmEnabled) {
                  cardAConfirm.bind.onClick();
                } else if (!session.gunEnabled) {
                  handleSequentialVote('A');
                }
              }}
              style={{
                containerType: 'size',
                transform: cardAConfirm.transformStyle,
                boxShadow: cardAConfirm.holding ? '0px 0px 0px rgba(0,0,0,0)' : undefined,
              }}
              className={`tactile-card btn-bouncy pointer-events-auto relative flex h-full min-h-[7.5rem] max-h-[17.5rem] flex-col justify-between overflow-hidden p-3.5 text-left sm:p-5 ${
                revealStep < 1
                  ? 'opacity-30'
                  : selectedChoice === 'A'
                    ? 'border-[var(--accent-primary)] ring-2 ring-[var(--accent-primary)]'
                    : 'hover:border-[var(--accent-primary)]'
              } ${cardAConfirm.justCompleted ? 'anim-confirm-pop' : ''}`}
            >
              <CardConfirmOverlay
                holding={cardAConfirm.holding}
                progress={cardAConfirm.progress}
                armed={cardAConfirm.armed}
                accentVar="var(--accent-primary)"
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-display text-xs font-extrabold uppercase tracking-wider text-[var(--accent-primary)]">
                  {dict.gun.optionA}
                </span>
                {!session.gunEnabled && revealStep >= 2 && (
                  <span className="font-mono-num text-xs font-bold text-[var(--text-muted)]">
                    {Object.values(session.currentVotes).filter((v) => v === 'A').length}
                  </span>
                )}
              </div>
              <p
                className={`${
                  revealStep >= 1 && activeCard.optionA[locale].length > 110
                    ? 'fluid-prompt-dilemma'
                    : 'fluid-prompt'
                } relative z-10 my-auto font-display font-bold text-[var(--text-primary)]`}
              >
                {revealStep >= 1 ? activeCard.optionA[locale] : '???'}
              </p>
              <span className="relative z-10 text-[11px] font-bold text-[var(--text-muted)]">
                {currentPlayerName}
              </span>
            </button>

            {/* Center Deck */}
            <div className="pointer-events-auto flex flex-col items-center justify-center gap-1">
              {phase === 'deck_reveal' ? (
                <button
                  type="button"
                  onClick={handleDeckClick}
                  className="tactile-card-accent btn-bouncy flex items-center gap-2 bg-[var(--accent-warm)] px-4 py-3 font-display text-xs font-extrabold text-[var(--text-on-accent)] sm:flex-col sm:px-3.5 sm:py-5 sm:text-sm"
                >
                  <Layers className="h-5 w-5" />
                  <span>{revealStep === 0 ? dict.gun.deckTapFirst : dict.gun.deckTapSecond}</span>
                </button>
              ) : (
                <div className="pointer-events-none hidden h-11 w-11 items-center justify-center rounded-[8px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] font-display text-xs font-extrabold text-[var(--text-muted)] sm:flex">
                  VS
                </div>
              )}
            </div>

            {/* Card B */}
            <button
              type="button"
              disabled={revealStep < 2}
              onPointerDown={cardBConfirm.bind.onPointerDown}
              onPointerUp={cardBConfirm.bind.onPointerUp}
              onPointerLeave={cardBConfirm.bind.onPointerLeave}
              onPointerCancel={cardBConfirm.bind.onPointerCancel}
              onKeyDown={cardBConfirm.bind.onKeyDown}
              onKeyUp={cardBConfirm.bind.onKeyUp}
              onClick={() => {
                if (phase !== 'decision') return;
                if (cardConfirmEnabled) {
                  cardBConfirm.bind.onClick();
                } else if (!session.gunEnabled) {
                  handleSequentialVote('B');
                }
              }}
              style={{
                containerType: 'size',
                transform: cardBConfirm.transformStyle,
                boxShadow: cardBConfirm.holding ? '0px 0px 0px rgba(0,0,0,0)' : undefined,
              }}
              className={`tactile-card btn-bouncy pointer-events-auto relative flex h-full min-h-[7.5rem] max-h-[17.5rem] flex-col justify-between overflow-hidden p-3.5 text-left sm:p-5 ${
                revealStep < 2
                  ? 'opacity-30'
                  : selectedChoice === 'B'
                    ? 'border-[var(--accent-secondary)] ring-2 ring-[var(--accent-secondary)]'
                    : 'hover:border-[var(--accent-secondary)]'
              } ${cardBConfirm.justCompleted ? 'anim-confirm-pop' : ''}`}
            >
              <CardConfirmOverlay
                holding={cardBConfirm.holding}
                progress={cardBConfirm.progress}
                armed={cardBConfirm.armed}
                accentVar="var(--accent-secondary)"
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-display text-xs font-extrabold uppercase tracking-wider text-[var(--accent-secondary)]">
                  {dict.gun.optionB}
                </span>
                {!session.gunEnabled && revealStep >= 2 && (
                  <span className="font-mono-num text-xs font-bold text-[var(--text-muted)]">
                    {Object.values(session.currentVotes).filter((v) => v === 'B').length}
                  </span>
                )}
              </div>
              <p
                className={`${
                  revealStep >= 2 && activeCard.optionB[locale].length > 110
                    ? 'fluid-prompt-dilemma'
                    : 'fluid-prompt'
                } relative z-10 my-auto font-display font-bold text-[var(--text-primary)]`}
              >
                {revealStep >= 2 ? activeCard.optionB[locale] : '???'}
              </p>
              <span className="relative z-10 font-mono-num text-[11px] font-bold text-[var(--text-muted)]">
                {roundLabel}
              </span>
            </button>
          </div>

          {/* Dedicated Tactile Revolver Trigger Plate positioned directly on the table stage */}
          {phase === 'decision' && session.gunEnabled && (
            <div className="pointer-events-auto flex justify-center pt-1">
              <button
                type="button"
                onClick={() => {
                  sfxEngine.playTap();
                  triggerHaptic('tap', lowMotion);
                  setTriggerModalOpen(true);
                }}
                className="tactile-card-accent btn-bouncy group flex items-center gap-2.5 bg-[var(--accent-danger)] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[var(--text-on-accent)] sm:px-6 sm:py-3 sm:text-sm"
              >
                <RevolverGlyph className="h-5 w-8 shrink-0 transition-transform group-hover:-rotate-6" />
                <span>{dict.gun.pullTrigger}</span>
              </button>
            </div>
          )}
        </StageTransition>
      )}

      {phase === 'eliminated' && session && (
        <StageTransition
          transitionKey={`elim-${eliminatedName}`}
          variant="pop"
          className="pointer-events-auto mx-auto w-full max-w-md text-center"
        >
          <div className="tactile-card border-[var(--accent-danger)] p-6">
            <Crosshair className="mx-auto h-10 w-10 text-[var(--accent-danger)]" />
            <h2 className="mt-3 font-display text-2xl font-extrabold text-[var(--text-primary)]">
              {eliminatedName} {dict.gun.eliminatedBanner}
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {dict.gun.survivorsLeft}: {session.aliveIndices.length}
            </p>
            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                triggerHaptic('tap', lowMotion);
                if (pendingRoundBreak) {
                  setPendingRoundBreak(false);
                  setPhase('round_break');
                } else {
                  setPhase('turn_announce');
                }
              }}
              className="tactile-control btn-bouncy mt-5 h-11 w-full border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] font-bold text-[var(--text-on-accent)]"
            >
              {dict.app.nextTurn}
            </button>
          </div>
        </StageTransition>
      )}

      {phase === 'summary' && session && (
        <StageTransition transitionKey="gun-summary" variant="pop" className="pointer-events-auto">
          <RoundSummaryView
            title={session.endedBySurvivor ? dict.gun.survivorTitle : dict.common.summaryTitle}
            subtitle={
              session.endedBySurvivor
                ? `${session.players[session.aliveIndices[0] ?? 0]} — ${dict.gun.survivorDesc}`
                : undefined
            }
            roundsPlayed={session.currentRound}
            playersCount={session.players.length}
            onPlayAgain={startSession}
            onBackToMenu={onBack}
          />
        </StageTransition>
      )}

      {triggerModalOpen && (
        <ModalFrame
          title={dict.gun.triggerConfirmTitle}
          onClose={() => setTriggerModalOpen(false)}
          closeLabel={dict.settings.close}
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-danger)]" />
              <p>{dict.gun.triggerConfirmBody}</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  sfxEngine.playTap();
                  triggerHaptic('tap', lowMotion);
                  setTriggerModalOpen(false);
                }}
                className="tactile-control btn-bouncy border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-2.5 text-xs font-bold text-[var(--text-primary)]"
              >
                {dict.gun.triggerConfirmNo}
              </button>
              <button
                type="button"
                onClick={handlePullTrigger}
                className="tactile-control btn-bouncy border-2 border-[var(--border-ink)] bg-[var(--accent-danger)] px-3 py-2.5 text-xs font-bold text-[var(--text-on-accent)]"
              >
                {dict.gun.triggerConfirmYes}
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
