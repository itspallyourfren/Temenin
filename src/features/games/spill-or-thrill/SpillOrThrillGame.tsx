import { useCallback, useEffect, useRef, useState } from 'react';
import { Dices, Flame, Hand, HelpCircle, MessageCircle } from 'lucide-react';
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
import { ALL_SPILL_CARDS } from '../../../content/decks/spillOrThrill';
import { useI18n } from '../../../content/i18n';
import {
  advanceSpillTurn,
  createSpillSession,
  drawSpillPrompt,
  type SpillCard,
  type SpillCardKind,
  type SpillChoiceMode,
  type SpillSessionState,
  type SpillTier,
} from '../../../engine/spillOrThrill';
import type { SceneTriggers } from '../../../scene/sceneTriggers';
import { loadSavedGameState, saveGameState } from '../../../store/gamePersistence';
import { resolvePlayerNames, useAppStore } from '../../../store/useAppStore';

interface SpillOrThrillGameProps {
  onBack: () => void;
  onOpenSettings: () => void;
  scene: SceneTriggers;
}

type SpillPhase =
  | 'setup_players'
  | 'setup_rules'
  | 'round_break'
  | 'turn_announce'
  | 'choose_or_roll'
  | 'prompt_active'
  | 'summary';

interface SavedSpillState {
  phase: SpillPhase;
  choiceMode: SpillChoiceMode;
  tier: SpillTier;
  rounds: number;
  insanityEnabled?: boolean;
  session: SpillSessionState | null;
  activeCard: SpillCard | null;
}

export function SpillOrThrillGame({ onBack, onOpenSettings, scene }: SpillOrThrillGameProps) {
  const dict = useI18n();
  const locale = useAppStore((s) => s.locale);
  const players = useAppStore((s) => s.players);
  const randomTurnOrder = useAppStore((s) => s.randomTurnOrder);
  const lowMotion = useAppStore((s) => s.lowMotion);
  const graphicsTier = useAppStore((s) => s.graphicsTier);

  const [savedInit] = useState<SavedSpillState | null>(() =>
    loadSavedGameState<SavedSpillState>('spill_or_thrill'),
  );

  const [phase, setPhase] = useState<SpillPhase>(() => {
    const p = savedInit?.phase ?? 'setup_players';
    return p === 'round_break' ? 'turn_announce' : p;
  });
  const [choiceMode, setChoiceMode] = useState<SpillChoiceMode>(
    () => savedInit?.choiceMode ?? 'self_choose',
  );
  const [tier, setTier] = useState<SpillTier>(() => savedInit?.tier ?? 'default');
  const [rounds, setRounds] = useState<number>(() => savedInit?.rounds ?? 7);
  const [insanityEnabled, setInsanityEnabled] = useState<boolean>(
    () => savedInit?.insanityEnabled ?? false,
  );
  const [houseRulesOpen, setHouseRulesOpen] = useState(false);
  const [exitModalOpen, setExitModalOpen] = useState(false);

  const [session, setSession] = useState<SpillSessionState | null>(
    () => savedInit?.session ?? null,
  );
  const [activeCard, setActiveCard] = useState<SpillCard | null>(
    () => savedInit?.activeCard ?? null,
  );
  const [isRolling, setIsRolling] = useState(false);
  const [cardExiting, setCardExiting] = useState(false);

  useEffect(() => {
    saveGameState<SavedSpillState>('spill_or_thrill', {
      phase: phase === 'round_break' ? 'turn_announce' : phase,
      choiceMode,
      tier,
      rounds,
      insanityEnabled,
      session,
      activeCard,
    });
  }, [phase, choiceMode, tier, rounds, insanityEnabled, session, activeCard]);

  const isMatchActive =
    phase === 'round_break' ||
    phase === 'turn_announce' ||
    phase === 'choose_or_roll' ||
    phase === 'prompt_active';

  const handleRequestBack = () => {
    if (isMatchActive) {
      setExitModalOpen(true);
    } else {
      onBack();
    }
  };

  const startSession = () => {
    const names = resolvePlayerNames(players);
    const next = createSpillSession({
      players: names,
      choiceMode,
      rollStyle: 'die',
      tier,
      rounds,
      insanityEnabled,
      randomTurnOrder,
      cards: ALL_SPILL_CARDS,
    });
    setSession(next);
    setActiveCard(null);
    setPhase('turn_announce');
  };

  const handlePickKind = useCallback(
    (kind: SpillCardKind) => {
      if (!session) return;
      sfxEngine.playCardFlip();
      triggerHaptic('deal', lowMotion);
      const { card, nextState } = drawSpillPrompt(session, kind);
      setSession(nextState);
      setActiveCard(card);
      setCardExiting(false);
      setPhase('prompt_active');
    },
    [lowMotion, session],
  );

  const handleSystemRoll = useCallback(() => {
    if (!session || isRolling) return;
    const rolledKind: SpillCardKind = Math.random() < 0.5 ? 'truth' : 'dare';
    triggerHaptic('deal', lowMotion);
    sfxEngine.playDieRoll();
    scene.triggerDieRoll(rolledKind);

    if (lowMotion) {
      handlePickKind(rolledKind);
      return;
    }

    setIsRolling(true);
    window.setTimeout(() => {
      setIsRolling(false);
      handlePickKind(rolledKind);
    }, 1150);
  }, [handlePickKind, isRolling, lowMotion, scene, session]);

  const rollRef = useRef(handleSystemRoll);
  useEffect(() => {
    rollRef.current = handleSystemRoll;
  }, [handleSystemRoll]);

  // Wire 3D direct click on West table S/T Fate Die
  useEffect(() => {
    const dieClickable =
      phase === 'choose_or_roll' && session?.choiceMode === 'system_roll' && !isRolling;
    scene.setInteractiveProps(dieClickable ? ['die'] : []);
    scene.setPropClickHandler(
      dieClickable
        ? (prop) => {
            if (prop === 'die') rollRef.current();
          }
        : null,
    );
    return () => {
      scene.setInteractiveProps([]);
      scene.setPropClickHandler(null);
    };
  }, [isRolling, phase, scene, session?.choiceMode]);

  const handleCompleteTurn = useCallback(() => {
    if (!session || cardExiting) return;
    const finishAdvance = () => {
      const prevRound = session.currentRound;
      const next = advanceSpillTurn(session);
      setSession(next);
      setActiveCard(null);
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
      finishAdvance();
      return;
    }

    setCardExiting(true);
    window.setTimeout(finishAdvance, 150);
  }, [cardExiting, lowMotion, session]);

  const cardConfirm = useConfirmGesture({
    onConfirm: handleCompleteTurn,
    disabled: phase !== 'prompt_active' || cardExiting,
    pressScale: 0.985,
    resetKey: activeCard?.id ?? null,
  });

  const currentPlayerName = session
    ? (session.players[session.currentPlayerIndex] ?? 'Player')
    : '';

  return (
    <TabletopShell
      title={dict.games.spillOrThrill.title}
      subtitle={
        session && isMatchActive
          ? `${dict.common.roundOf} ${session.currentRound}/${session.totalRounds}`
          : dict.games.spillOrThrill.players
      }
      onBack={handleRequestBack}
      onOpenSettings={onOpenSettings}
      topExtra={
        choiceMode === 'self_choose' ? (
          <button
            type="button"
            aria-label={dict.spill.houseRulesBtn}
            onClick={() => {
              sfxEngine.playTap();
              triggerHaptic('tap', lowMotion);
              setHouseRulesOpen(true);
            }}
            className="tactile-control btn-bouncy flex h-9 items-center gap-1.5 border-2 border-[var(--accent-warm)] bg-[var(--bg-surface)] px-2.5 text-xs font-bold text-[var(--accent-warm)]"
          >
            <HelpCircle className="h-4 w-4" />
            <span className="hidden sm:inline">{dict.spill.houseRulesBtn}</span>
          </button>
        ) : null
      }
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
        ) : phase === 'choose_or_roll' && session?.choiceMode === 'system_roll' ? (
          <div className="mx-auto flex w-full max-w-sm flex-col items-center gap-1">
            {graphicsTier !== '2d' && (
              <p className="text-[11px] font-semibold text-[var(--text-muted)]">
                {dict.spill.tapDieHint}
              </p>
            )}
            <button
              type="button"
              disabled={isRolling}
              onClick={handleSystemRoll}
              className="tactile-control btn-bouncy flex h-11 w-full items-center justify-center gap-2 border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] px-5 font-display text-sm font-extrabold text-[var(--text-on-accent)] disabled:opacity-70 sm:h-12 sm:text-base"
            >
              <Dices className="h-4 w-4" />
              <span>{isRolling ? dict.spill.rollingLabel : dict.spill.rollAction}</span>
            </button>
          </div>
        ) : phase === 'prompt_active' ? (
          <HoldConfirmButton onConfirm={handleCompleteTurn} />
        ) : null
      }
    >
      {phase === 'setup_players' && (
        <StageTransition transitionKey="spill-players" variant="slide" className="pointer-events-auto">
          <div className="tactile-card mx-auto w-full max-w-4xl p-3 sm:p-5">
            <PaginatedRosterSetup showRandomOrderToggle />
          </div>
        </StageTransition>
      )}

      {phase === 'setup_rules' && (
        <StageTransition transitionKey="spill-rules" variant="slide" className="pointer-events-auto">
          <div className="tactile-card mx-auto flex w-full max-w-2xl flex-col gap-4 p-4 sm:p-6">
            {/* 1. Selection Mode: Pilih Sendiri / Acak (auto-uses 6-sided S/T Die) */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  {dict.spill.choiceModeTitle}
                </p>
                <span className="font-mono-num text-xs font-bold text-[var(--accent-warm)]">
                  {dict.spill.setupLegend}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    sfxEngine.playTap();
                    triggerHaptic('toggle', lowMotion);
                    setChoiceMode('self_choose');
                  }}
                  className={`tactile-control btn-bouncy flex h-12 items-center justify-center gap-2 border-2 px-3 text-sm font-extrabold ${
                    choiceMode === 'self_choose'
                      ? 'border-[var(--border-ink)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                  }`}
                >
                  <Hand className="h-4 w-4 shrink-0" />
                  <span>{dict.spill.selfChoose}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sfxEngine.playTap();
                    triggerHaptic('toggle', lowMotion);
                    setChoiceMode('system_roll');
                  }}
                  className={`tactile-control btn-bouncy flex h-12 items-center justify-center gap-2 border-2 px-3 text-sm font-extrabold ${
                    choiceMode === 'system_roll'
                      ? 'border-[var(--border-ink)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                  }`}
                >
                  <Dices className="h-4 w-4 shrink-0" />
                  <span>{dict.spill.systemRoll}</span>
                </button>
              </div>
            </div>

            {/* 2. Topic Tier: Clean Label-Only Pills (Zero Subtext Clutter) */}
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {dict.spill.tierTitle}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    ['default', dict.spill.tierDefault],
                    ['sparks', dict.spill.tierSparks],
                    ['extreme', dict.spill.tierExtreme],
                  ] as const
                ).map(([val, title]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => {
                      sfxEngine.playTap();
                      triggerHaptic('toggle', lowMotion);
                      setTier(val);
                    }}
                    className={`tactile-control btn-bouncy flex h-11 items-center justify-center border-2 px-2 text-center text-xs font-extrabold sm:text-sm ${
                      tier === val
                        ? 'border-[var(--border-ink)] bg-[var(--accent-secondary)] text-[var(--text-on-accent)]'
                        : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                    }`}
                  >
                    {title}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Insanity Deck + Rounds + Optional House Rules shortcut */}
            <InsanitySetupToggle enabled={insanityEnabled} onChange={setInsanityEnabled} />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex-1">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  {dict.spill.roundsTitle}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[5, 7, 10].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => {
                        sfxEngine.playTap();
                        triggerHaptic('toggle', lowMotion);
                        setRounds(r);
                      }}
                      className={`tactile-control btn-bouncy flex h-10 items-center justify-center border-2 font-mono-num text-sm font-extrabold ${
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

              {choiceMode === 'self_choose' && (
                <button
                  type="button"
                  onClick={() => {
                    sfxEngine.playTap();
                    triggerHaptic('tap', lowMotion);
                    setHouseRulesOpen(true);
                  }}
                  className="tactile-control btn-bouncy flex h-10 shrink-0 items-center justify-center gap-2 border-2 border-[var(--accent-warm)] bg-[var(--bg-subtle)] px-3.5 text-xs font-bold text-[var(--accent-warm)]"
                >
                  <HelpCircle className="h-4 w-4" />
                  <span>{dict.spill.houseRulesBtn}</span>
                </button>
              )}
            </div>
          </div>
        </StageTransition>
      )}

      {phase === 'round_break' && session && (
        <StageTransition
          transitionKey={`spill-break-${session.currentRound}`}
          variant="pop"
          className="pointer-events-auto"
        >
          <RoundBreakView
            round={session.currentRound}
            totalRounds={session.totalRounds}
            onDone={() => setPhase('turn_announce')}
          />
        </StageTransition>
      )}

      {phase === 'turn_announce' && session && (
        <StageTransition
          transitionKey={`turn-${session.currentRound}-${session.currentPlayerIndex}`}
          variant="pop"
          className="pointer-events-auto"
        >
          <TurnAnnounceView
            playerName={currentPlayerName}
            round={session.currentRound}
            totalRounds={session.totalRounds}
            onReady={() => setPhase('choose_or_roll')}
          />
        </StageTransition>
      )}

      {phase === 'choose_or_roll' && session && (
        <div className="mx-auto flex w-full max-w-xl flex-col items-center justify-between gap-3 text-center">
          {session.choiceMode === 'self_choose' ? (
            <StageTransition
              transitionKey={`choose-${session.currentRound}-${session.currentPlayerIndex}`}
              variant="pop"
              className="pointer-events-auto w-full"
            >
              <div className="tactile-card p-4 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  {currentPlayerName} · {dict.spill.choosePrompt}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handlePickKind('truth')}
                    className="tactile-card-accent btn-bouncy flex flex-col items-center gap-2 bg-[var(--accent-primary)] p-5 text-[var(--text-on-accent)]"
                  >
                    <MessageCircle className="h-7 w-7" />
                    <span className="font-display text-lg font-extrabold">
                      {dict.spill.truthLabel}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePickKind('dare')}
                    className="tactile-card-accent btn-bouncy flex flex-col items-center gap-2 bg-[var(--accent-secondary)] p-5 text-[var(--text-on-accent)]"
                  >
                    <Flame className="h-7 w-7" />
                    <span className="font-display text-lg font-extrabold">
                      {dict.spill.dareLabel}
                    </span>
                  </button>
                </div>
              </div>
            </StageTransition>
          ) : (
            /* System Roll: leave center open so player sees & taps the 3D S/T Fate Die on the West table! */
            <div className="pointer-events-none flex flex-col items-center gap-2">
              <div className="rounded-[6px] border-2 border-[var(--border-strong)] bg-[var(--bg-surface)]/92 px-3 py-1 font-display text-xs font-bold text-[var(--text-primary)]">
                {currentPlayerName} · {isRolling ? dict.spill.rollingLabel : 'S / T'}
              </div>
            </div>
          )}
        </div>
      )}

      {phase === 'prompt_active' && activeCard && session && (
        <StageTransition
          transitionKey={activeCard.id}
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
              accentVar={
                activeCard.kind === 'truth' ? 'var(--accent-primary)' : 'var(--accent-secondary)'
              }
            />
            {/* Clean Card Header: SPILL / THRILL (untranslated) + Player Name */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span
                className="font-display text-sm font-extrabold uppercase tracking-widest"
                style={{
                  color:
                    activeCard.kind === 'truth'
                      ? 'var(--accent-primary)'
                      : 'var(--accent-secondary)',
                }}
              >
                {activeCard.kind === 'truth' ? dict.spill.truthLabel : dict.spill.dareLabel}
              </span>
              <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                {currentPlayerName}
              </span>
            </div>

            <p className="fluid-prompt relative z-10 my-auto py-3 text-center font-display font-bold text-[var(--text-primary)]">
              {activeCard.text[locale]}
            </p>

            {/* Clean Card Footer: Player Turn & Round (no category/tier label) */}
            <div className="relative z-10 flex items-center justify-between text-xs font-bold text-[var(--text-muted)]">
              <span>{currentPlayerName}</span>
              <span className="font-mono-num">
                {dict.common.roundOf} {session.currentRound}/{session.totalRounds}
              </span>
            </div>
          </div>
        </StageTransition>
      )}

      {phase === 'summary' && session && (
        <StageTransition transitionKey="spill-summary" variant="pop" className="pointer-events-auto">
          <RoundSummaryView
            roundsPlayed={session.totalRounds}
            playersCount={session.players.length}
            onPlayAgain={startSession}
            onBackToMenu={onBack}
          />
        </StageTransition>
      )}

      {houseRulesOpen && (
        <ModalFrame
          title={dict.spill.houseRulesTitle}
          onClose={() => setHouseRulesOpen(false)}
          closeLabel={dict.settings.close}
        >
          <ul className="flex flex-col gap-2.5 text-sm text-[var(--text-primary)]">
            {dict.spill.houseRulesList.map((rule, i) => (
              <li
                key={i}
                className="rounded-[6px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] p-3 font-medium"
              >
                <span className="mr-2 font-mono-num font-bold text-[var(--accent-primary)]">
                  0{i + 1}.
                </span>
                {rule}
              </li>
            ))}
          </ul>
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
