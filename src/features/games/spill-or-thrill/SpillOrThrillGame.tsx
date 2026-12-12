import { useCallback, useEffect, useRef, useState } from 'react';
import { BookOpen, Dices, Flame, MessageCircle, RefreshCw } from 'lucide-react';
import { triggerHaptic } from '../../../audio/haptics';
import { sfxEngine } from '../../../audio/sfxEngine';
import { ModalFrame } from '../../../components/layout/ModalFrame';
import { TabletopShell } from '../../../components/layout/TabletopShell';
import { ExitGameConfirmModal } from '../../../components/shared/ExitGameConfirmModal';
import { PaginatedRosterSetup } from '../../../components/shared/PaginatedRosterSetup';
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
  type SpillRollStyle,
  type SpillSessionState,
  type SpillTier,
} from '../../../engine/spillOrThrill';
import type { SceneTriggers } from '../../../scene/sceneTriggers';
import { resolvePlayerNames, useAppStore } from '../../../store/useAppStore';

interface SpillOrThrillGameProps {
  onBack: () => void;
  onOpenSettings: () => void;
  scene: SceneTriggers;
}

type SpillPhase =
  | 'setup_players'
  | 'setup_rules'
  | 'turn_announce'
  | 'choose_or_roll'
  | 'prompt_active'
  | 'summary';

export function SpillOrThrillGame({ onBack, onOpenSettings, scene }: SpillOrThrillGameProps) {
  const dict = useI18n();
  const locale = useAppStore((s) => s.locale);
  const players = useAppStore((s) => s.players);
  const insanityEnabled = useAppStore((s) => s.insanityEnabled);
  const lowMotion = useAppStore((s) => s.lowMotion);
  const graphicsTier = useAppStore((s) => s.graphicsTier);

  const [phase, setPhase] = useState<SpillPhase>('setup_players');
  const [choiceMode, setChoiceMode] = useState<SpillChoiceMode>('self_choose');
  const [rollStyle, setRollStyle] = useState<SpillRollStyle>('die');
  const [tier, setTier] = useState<SpillTier>('default');
  const [rounds, setRounds] = useState<number>(7);
  const [houseRulesOpen, setHouseRulesOpen] = useState(false);
  const [exitModalOpen, setExitModalOpen] = useState(false);

  const [session, setSession] = useState<SpillSessionState | null>(null);
  const [activeCard, setActiveCard] = useState<SpillCard | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [cardExiting, setCardExiting] = useState(false);

  const isMatchActive =
    phase === 'turn_announce' || phase === 'choose_or_roll' || phase === 'prompt_active';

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
      rollStyle,
      tier,
      rounds,
      insanityEnabled,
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
    if (rollStyle === 'die') {
      sfxEngine.playDieRoll();
      scene.triggerDieRoll(rolledKind);
    } else {
      sfxEngine.playCardFlip();
      scene.triggerCardSpin(rolledKind);
    }

    if (lowMotion) {
      handlePickKind(rolledKind);
      return;
    }

    setIsRolling(true);
    window.setTimeout(() => {
      setIsRolling(false);
      handlePickKind(rolledKind);
    }, 1150);
  }, [handlePickKind, isRolling, lowMotion, rollStyle, scene, session]);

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
      const next = advanceSpillTurn(session);
      setSession(next);
      setActiveCard(null);
      setCardExiting(false);
      if (next.finished) {
        setPhase('summary');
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

  const tierLabel = (t: SpillCard['tier']): string => {
    if (t === 'sparks') return dict.spill.tierSparks;
    if (t === 'extreme') return dict.spill.tierExtreme;
    if (t === 'insanity') return dict.app.insanityBadge;
    return dict.spill.tierDefault;
  };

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
            onClick={() => {
              sfxEngine.playTap();
              triggerHaptic('tap', lowMotion);
              setHouseRulesOpen(true);
            }}
            className="tactile-control btn-bouncy flex h-9 items-center gap-1.5 border-2 border-[var(--accent-warm)] bg-[var(--bg-surface)] px-2.5 text-xs font-bold text-[var(--accent-warm)]"
          >
            <BookOpen className="h-3.5 w-3.5" />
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
              {rollStyle === 'die' ? (
                <Dices className="h-4 w-4" />
              ) : (
                <RefreshCw className="h-4 w-4" />
              )}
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
            <PaginatedRosterSetup />
          </div>
        </StageTransition>
      )}

      {phase === 'setup_rules' && (
        <StageTransition transitionKey="spill-rules" variant="slide" className="pointer-events-auto">
          <div className="tactile-card mx-auto flex w-full max-w-3xl flex-col gap-3 p-3 sm:gap-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {dict.spill.choiceModeTitle}
              </p>
              <span className="font-mono-num text-[11px] font-bold text-[var(--accent-warm)]">
                {dict.spill.setupLegend}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  ['self_choose', dict.spill.selfChoose, dict.spill.selfChooseDesc],
                  ['system_roll', dict.spill.systemRoll, dict.spill.systemRollDesc],
                ] as const
              ).map(([val, title, desc]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    sfxEngine.playTap();
                    triggerHaptic('toggle', lowMotion);
                    setChoiceMode(val);
                  }}
                  className={`tactile-control btn-bouncy border-2 p-2.5 text-left ${
                    choiceMode === val
                      ? 'border-[var(--border-ink)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                  }`}
                >
                  <div className="font-display text-sm font-extrabold">{title}</div>
                  <div className="mt-0.5 line-clamp-2 text-[11px] opacity-90">{desc}</div>
                </button>
              ))}
            </div>

            {choiceMode === 'system_roll' ? (
              <div className="flex items-center justify-between gap-2 rounded-[6px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-2">
                <span className="text-xs font-bold text-[var(--text-primary)]">
                  {dict.spill.rollStyleTitle}
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      sfxEngine.playTap();
                      triggerHaptic('toggle', lowMotion);
                      setRollStyle('die');
                    }}
                    className={`tactile-chip btn-bouncy flex items-center gap-1 border-2 px-2.5 py-1 text-xs font-bold ${
                      rollStyle === 'die'
                        ? 'border-[var(--border-ink)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
                        : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                    }`}
                  >
                    <Dices className="h-3.5 w-3.5" />
                    {dict.spill.rollDie}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sfxEngine.playTap();
                      triggerHaptic('toggle', lowMotion);
                      setRollStyle('spin');
                    }}
                    className={`tactile-chip btn-bouncy flex items-center gap-1 border-2 px-2.5 py-1 text-xs font-bold ${
                      rollStyle === 'spin'
                        ? 'border-[var(--border-ink)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
                        : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                    }`}
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    {dict.spill.rollSpin}
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  sfxEngine.playTap();
                  triggerHaptic('tap', lowMotion);
                  setHouseRulesOpen(true);
                }}
                className="tactile-control btn-bouncy flex items-center justify-between border-2 border-[var(--accent-warm)] bg-[var(--bg-subtle)] px-3 py-2 text-left text-xs font-bold text-[var(--accent-warm)]"
              >
                <span className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  {dict.spill.houseRulesTitle}
                </span>
                <span>→</span>
              </button>
            )}

            <div className="grid gap-3 sm:grid-cols-4">
              <div className="sm:col-span-3">
                <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  {dict.spill.tierTitle}
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      ['default', dict.spill.tierDefault, dict.spill.tierDefaultDesc],
                      ['sparks', dict.spill.tierSparks, dict.spill.tierSparksDesc],
                      ['extreme', dict.spill.tierExtreme, dict.spill.tierExtremeDesc],
                    ] as const
                  ).map(([val, title, desc]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        sfxEngine.playTap();
                        triggerHaptic('toggle', lowMotion);
                        setTier(val);
                      }}
                      className={`tactile-control btn-bouncy border-2 p-2 text-left ${
                        tier === val
                          ? 'border-[var(--border-ink)] bg-[var(--accent-secondary)] text-[var(--text-on-accent)]'
                          : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                      }`}
                    >
                      <div className="font-display text-xs font-extrabold sm:text-sm">{title}</div>
                      <div className="mt-0.5 hidden text-[10px] opacity-90 sm:block">{desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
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
                      className={`tactile-control btn-bouncy border-2 py-1.5 font-mono-num text-xs font-bold ${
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
              activeCard.tier === 'insanity' ? 'cb-pattern-hatch border-[var(--accent-insanity)]' : ''
            } ${cardConfirm.justCompleted ? 'anim-confirm-pop' : ''}`}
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

            {/* Clean Card Footer: Mode + Round */}
            <div className="relative z-10 flex items-center justify-between text-xs font-bold text-[var(--text-muted)]">
              <span>{tierLabel(activeCard.tier)}</span>
              <span className="font-mono-num">
                {session.currentRound}/{session.totalRounds}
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
