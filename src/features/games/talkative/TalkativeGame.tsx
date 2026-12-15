import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Compass,
  Ghost,
  Gift,
  Heart,
  Home,
  Lock,
  MessageSquareText,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import { triggerHaptic } from '../../../audio/haptics';
import { sfxEngine } from '../../../audio/sfxEngine';
import { TabletopShell } from '../../../components/layout/TabletopShell';
import { ExitGameConfirmModal } from '../../../components/shared/ExitGameConfirmModal';
import { InsanitySetupToggle } from '../../../components/shared/InsanitySetupToggle';
import { PaginatedRosterSetup } from '../../../components/shared/PaginatedRosterSetup';
import { RoundBreakView } from '../../../components/shared/RoundBreakView';
import { RoundSummaryView } from '../../../components/shared/RoundSummaryView';
import { CardConfirmOverlay } from '../../../components/ui/CardConfirmOverlay';
import { HoldConfirmButton } from '../../../components/ui/HoldConfirmButton';
import { StageTransition } from '../../../components/ui/StageTransition';
import { useConfirmGesture } from '../../../components/ui/useConfirmGesture';
import { ALL_TALKATIVE_CARDS } from '../../../content/decks/talkative';
import { useI18n } from '../../../content/i18n';
import {
  advanceTalkativeTurn,
  createTalkativeSession,
  drawTalkativePrompt,
  type TalkativeCard,
  type TalkativeMode,
  type TalkativePlayStyle,
  type TalkativeSessionState,
} from '../../../engine/talkative';
import type { SceneTriggers } from '../../../scene/sceneTriggers';
import { loadSavedGameState, saveGameState } from '../../../store/gamePersistence';
import { resolvePlayerNames, useAppStore } from '../../../store/useAppStore';

interface TalkativeGameProps {
  onBack: () => void;
  onOpenSettings: () => void;
  scene: SceneTriggers;
}

type TalkPhase = 'setup_mode' | 'setup_style' | 'setup_roster' | 'round_break' | 'play' | 'summary';

interface SavedTalkativeState {
  phase: TalkPhase;
  mode: TalkativeMode;
  rounds: number;
  insanityEnabled?: boolean;
  session: TalkativeSessionState | null;
  activeCard: TalkativeCard | null;
}

export function TalkativeGame({ onBack, onOpenSettings, scene }: TalkativeGameProps) {
  const dict = useI18n();
  const locale = useAppStore((s) => s.locale);
  const players = useAppStore((s) => s.players);
  const randomTurnOrder = useAppStore((s) => s.randomTurnOrder);
  const lowMotion = useAppStore((s) => s.lowMotion);
  const graphicsTier = useAppStore((s) => s.graphicsTier);

  const [savedInit] = useState<SavedTalkativeState | null>(() =>
    loadSavedGameState<SavedTalkativeState>('talkative'),
  );

  const [phase, setPhase] = useState<TalkPhase>(() => {
    const p = savedInit?.phase ?? 'setup_mode';
    return p === 'round_break' ? 'play' : p;
  });
  const [mode, setMode] = useState<TalkativeMode>(() => savedInit?.mode ?? 'default');
  const [rounds, setRounds] = useState(() => savedInit?.rounds ?? 7);
  const [insanityEnabled, setInsanityEnabled] = useState<boolean>(
    () => savedInit?.insanityEnabled ?? false,
  );
  const [exitModalOpen, setExitModalOpen] = useState(false);

  const [session, setSession] = useState<TalkativeSessionState | null>(
    () => savedInit?.session ?? null,
  );
  const [activeCard, setActiveCard] = useState<TalkativeCard | null>(
    () => savedInit?.activeCard ?? null,
  );
  const [cardExiting, setCardExiting] = useState(false);

  useEffect(() => {
    saveGameState<SavedTalkativeState>('talkative', {
      phase: phase === 'round_break' ? 'play' : phase,
      mode,
      rounds,
      insanityEnabled,
      session,
      activeCard,
    });
  }, [phase, mode, rounds, insanityEnabled, session, activeCard]);

  const handleRequestBack = () => {
    if (phase === 'play' || phase === 'round_break') {
      setExitModalOpen(true);
    } else {
      onBack();
    }
  };

  const modeCards: Array<{
    id: TalkativeMode;
    label: string;
    desc: string;
    icon: typeof MessageSquareText;
  }> = [
    { id: 'default', ...dict.talkative.modes.default, icon: MessageSquareText },
    { id: 'romance', ...dict.talkative.modes.romance, icon: Heart },
    { id: 'friendship', ...dict.talkative.modes.friendship, icon: Users },
    { id: 'deep_self', ...dict.talkative.modes.deepSelf, icon: Compass },
    { id: 'family', ...dict.talkative.modes.family, icon: Home },
    { id: 'scary', ...dict.talkative.modes.scary, icon: Ghost },
    { id: 'surprise', ...dict.talkative.modes.surprise, icon: Gift },
    { id: 'random', ...dict.talkative.modes.random, icon: Sparkles },
  ];

  const startSession = (playStyle: TalkativePlayStyle) => {
    const names = resolvePlayerNames(players);
    const resolvedPlayers = players.map((p, i) => ({
      ...p,
      name: names[i] ?? `Player ${i + 1}`,
    }));

    const init = createTalkativeSession({
      mode,
      playStyle,
      players: resolvedPlayers,
      rounds,
      insanityEnabled,
      randomTurnOrder,
      cards: ALL_TALKATIVE_CARDS,
    });
    const drawn = drawTalkativePrompt(init);
    sfxEngine.playCardFlip();
    triggerHaptic('deal', lowMotion);
    scene.triggerTalkCardDraw();
    setSession(drawn.nextState);
    setActiveCard(drawn.card);
    setCardExiting(false);
    setPhase('play');
  };

  const handleNextCard = useCallback(() => {
    if (!session || cardExiting) return;
    const commit = () => {
      const prevRound = session.currentRound;
      const advanced = advanceTalkativeTurn(session);
      if (advanced.finished) {
        setSession(advanced);
        setCardExiting(false);
        setPhase('summary');
        return;
      }
      if (session.playStyle === 'turn' && advanced.currentRound > prevRound) {
        setSession(advanced);
        setCardExiting(false);
        setPhase('round_break');
        return;
      }
      const drawn = drawTalkativePrompt(advanced);
      sfxEngine.playCardFlip();
      triggerHaptic('deal', lowMotion);
      scene.triggerTalkCardDraw();
      setSession(drawn.nextState);
      setActiveCard(drawn.card);
      setCardExiting(false);
    };

    if (lowMotion) {
      commit();
      return;
    }

    setCardExiting(true);
    window.setTimeout(commit, 150);
  }, [cardExiting, lowMotion, scene, session]);

  const handleRoundBreakDone = useCallback(() => {
    if (!session) return;
    const drawn = drawTalkativePrompt(session);
    sfxEngine.playCardFlip();
    triggerHaptic('deal', lowMotion);
    scene.triggerTalkCardDraw();
    setSession(drawn.nextState);
    setActiveCard(drawn.card);
    setCardExiting(false);
    setPhase('play');
  }, [lowMotion, scene, session]);

  const nextCardRef = useRef(handleNextCard);
  useEffect(() => {
    nextCardRef.current = handleNextCard;
  }, [handleNextCard]);

  const cardConfirm = useConfirmGesture({
    onConfirm: handleNextCard,
    disabled: phase !== 'play' || cardExiting,
    pressScale: 0.985,
    resetKey: activeCard && session ? `${activeCard.id}-${session.currentCardIndex}` : null,
  });

  // Direct 3D clicking on East table Center Deck
  useEffect(() => {
    const active = phase === 'play' && !exitModalOpen;
    scene.setInteractiveProps(active ? ['talk_deck'] : []);
    scene.setPropClickHandler(
      active
        ? (prop) => {
            if (prop === 'talk_deck') nextCardRef.current();
          }
        : null,
    );
    return () => {
      scene.setInteractiveProps([]);
      scene.setPropClickHandler(null);
    };
  }, [exitModalOpen, phase, scene]);

  const currentPlayer =
    session && session.playStyle === 'turn'
      ? session.players[session.currentPlayerIndex]
      : undefined;

  const rosterMeta = mode === 'romance' ? 'romance' : mode === 'family' ? 'family' : 'none';
  const currentModeLabel = modeCards.find((m) => m.id === mode)?.label ?? mode;

  return (
    <TabletopShell
      title={dict.games.talkative.title}
      subtitle={
        session && phase === 'play'
          ? session.playStyle === 'group'
            ? `${dict.talkative.groupTableLabel} · ${Math.min(session.currentCardIndex + 1, session.totalRounds)}/${session.totalRounds}`
            : `${dict.common.roundOf} ${session.currentRound}/${session.totalRounds}`
          : dict.games.talkative.players
      }
      onBack={handleRequestBack}
      onOpenSettings={onOpenSettings}
      dock={
        phase === 'setup_roster' ? (
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                triggerHaptic('tap', lowMotion);
                setPhase('setup_style');
              }}
              className="tactile-control btn-bouncy flex h-11 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-bold text-[var(--text-primary)] sm:h-12"
            >
              {dict.app.back}
            </button>
            <button
              type="button"
              onClick={() => startSession('turn')}
              className="tactile-control btn-bouncy col-span-2 flex h-11 items-center justify-center border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] text-sm font-bold text-[var(--text-on-accent)] sm:h-12 sm:text-base"
            >
              {dict.app.startGame}
            </button>
          </div>
        ) : phase === 'play' ? (
          <div className="flex flex-col gap-1">
            {graphicsTier !== '2d' && (
              <p className="text-center text-[11px] font-semibold text-[var(--text-muted)]">
                {dict.talkative.tapDeckHint}
              </p>
            )}
            <HoldConfirmButton label={dict.app.nextTurn} onConfirm={handleNextCard} />
          </div>
        ) : null
      }
    >
      {/* Step 1: Choose Mode FIRST */}
      {phase === 'setup_mode' && (
        <StageTransition transitionKey="talk-mode" variant="slide" className="pointer-events-auto">
          <div className="tactile-card mx-auto flex w-full max-w-4xl flex-col gap-2.5 p-3 sm:gap-3 sm:p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {dict.talkative.pickModeTitle}
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
              {modeCards.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      sfxEngine.playTap();
                      triggerHaptic('tap', lowMotion);
                      setMode(item.id);
                      setPhase('setup_style');
                    }}
                    className={`tactile-control btn-bouncy flex flex-col justify-between border-2 p-2.5 text-left sm:p-3 ${
                      mode === item.id
                        ? 'border-[var(--accent-primary)] bg-[var(--bg-subtle)]'
                        : 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <Icon className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                      <span className="font-display text-xs font-extrabold text-[var(--text-primary)] sm:text-sm">
                        {item.label}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-[10px] text-[var(--text-muted)] sm:text-[11px]">
                      {item.desc}
                    </p>
                  </button>
                );
              })}
            </div>
            <InsanitySetupToggle enabled={insanityEnabled} onChange={setInsanityEnabled} />
          </div>
        </StageTransition>
      )}

      {/* Step 2: Group Mode vs Turn Mode */}
      {phase === 'setup_style' && (
        <StageTransition transitionKey="talk-style" variant="slide" className="pointer-events-auto">
          <div className="tactile-card mx-auto flex w-full max-w-2xl flex-col gap-3 p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {dict.talkative.pickStyleTitle}
              </p>
              <button
                type="button"
                onClick={() => {
                  sfxEngine.playTap();
                  triggerHaptic('tap', lowMotion);
                  setPhase('setup_mode');
                }}
                className="text-xs font-bold text-[var(--accent-primary)]"
              >
                ← {currentModeLabel}
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => startSession('group')}
                className="tactile-card-accent btn-bouncy flex flex-col justify-between bg-[var(--accent-secondary)] p-4 text-left text-[var(--text-on-accent)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    <span className="font-display text-lg font-extrabold">
                      {dict.talkative.groupMode}
                    </span>
                  </div>
                  <span className="flex items-center gap-1 rounded-[4px] border border-current/40 px-2 py-0.5 font-mono-num text-[11px] font-bold">
                    <Lock className="h-3 w-3" />
                    50
                  </span>
                </div>
                <p className="mt-2 text-xs opacity-90">{dict.talkative.groupModeDesc}</p>
              </button>

              <button
                type="button"
                onClick={() => {
                  sfxEngine.playTap();
                  triggerHaptic('tap', lowMotion);
                  setPhase('setup_roster');
                }}
                className="tactile-card-accent btn-bouncy flex flex-col justify-between bg-[var(--accent-primary)] p-4 text-left text-[var(--text-on-accent)]"
              >
                <div className="flex items-center gap-2">
                  <UserCheck className="h-5 w-5" />
                  <span className="font-display text-lg font-extrabold">
                    {dict.talkative.turnMode}
                  </span>
                </div>
                <p className="mt-2 text-xs opacity-90">{dict.talkative.turnModeDesc}</p>
              </button>
            </div>
          </div>
        </StageTransition>
      )}

      {/* Turn Roster + Round Picker (round choice ONLY for Turn play; Group is locked to 50 cards!) */}
      {phase === 'setup_roster' && (
        <StageTransition transitionKey="talk-roster" variant="slide" className="pointer-events-auto">
          <div className="tactile-card mx-auto flex w-full max-w-4xl flex-col gap-3 p-3 sm:p-5">
            <PaginatedRosterSetup metaMode={rosterMeta} showRandomOrderToggle />
            <div className="flex items-center justify-between rounded-[6px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-2">
              <span className="text-xs font-bold text-[var(--text-primary)]">
                {dict.spill.roundsTitle}
              </span>
              <div className="flex gap-1.5">
                {[5, 7, 10].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      sfxEngine.playTap();
                      triggerHaptic('toggle', lowMotion);
                      setRounds(r);
                    }}
                    className={`tactile-chip btn-bouncy border-2 px-3 py-0.5 font-mono-num text-xs font-bold ${
                      rounds === r
                        ? 'border-[var(--border-ink)] bg-[var(--accent-warm)] text-[var(--text-on-accent)]'
                        : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </StageTransition>
      )}

      {phase === 'round_break' && session && (
        <StageTransition
          transitionKey={`talk-break-${session.currentRound}`}
          variant="pop"
          className="pointer-events-auto"
        >
          <RoundBreakView
            round={session.currentRound}
            totalRounds={session.totalRounds}
            onDone={handleRoundBreakDone}
          />
        </StageTransition>
      )}

      {/* Gameplay — Exact 4-Corner Clean Card Spec */}
      {phase === 'play' && activeCard && session && (
        <StageTransition
          transitionKey={`${activeCard.id}-${session.currentCardIndex}`}
          variant="card"
          exiting={cardExiting}
          className="pointer-events-auto mx-auto flex h-full max-h-[25rem] w-full max-w-2xl flex-col justify-center"
        >
          <div
            role="button"
            tabIndex={0}
            aria-label={dict.confirm.doneNext}
            {...cardConfirm.bind}
            style={{
              containerType: 'size',
              transform: cardConfirm.transformStyle,
              boxShadow: cardConfirm.holding ? '0px 0px 0px rgba(0,0,0,0)' : undefined,
            }}
            className={`tactile-card relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden p-5 sm:p-7 ${
              cardConfirm.justCompleted ? 'anim-confirm-pop' : ''
            }`}
          >
            <CardConfirmOverlay
              holding={cardConfirm.holding}
              progress={cardConfirm.progress}
              armed={cardConfirm.armed}
              accentVar="var(--accent-secondary)"
            />
            {/* Top-Left: Game Name | Top-Right: Player Name ONLY (no status/role!) */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="font-display text-sm font-extrabold text-[var(--accent-secondary)]">
                {dict.games.talkative.title}
              </span>
              {currentPlayer && (
                <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                  {currentPlayer.name}
                </span>
              )}
            </div>

            <p className="fluid-prompt relative z-10 my-auto py-3 text-center font-display font-bold text-[var(--text-primary)]">
              {activeCard.text[locale]}
            </p>

            {/* Bottom-Left: Player Name (if Turn mode) | Bottom-Right: Round info (no category label) */}
            <div className="relative z-10 flex items-center justify-between text-xs font-bold text-[var(--text-muted)]">
              <span>{currentPlayer ? currentPlayer.name : dict.talkative.groupTableLabel}</span>
              <span className="font-mono-num">
                {session.playStyle === 'turn'
                  ? `${dict.common.roundOf} ${session.currentRound}/${session.totalRounds}`
                  : `${Math.min(session.currentCardIndex + 1, session.totalRounds)}/${session.totalRounds}`}
              </span>
            </div>
          </div>
        </StageTransition>
      )}

      {phase === 'summary' && session && (
        <StageTransition transitionKey="talk-summary" variant="pop" className="pointer-events-auto">
          <RoundSummaryView
            roundsPlayed={session.totalRounds}
            playersCount={session.players.length}
            onPlayAgain={() => startSession(session.playStyle)}
            onBackToMenu={onBack}
          />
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
