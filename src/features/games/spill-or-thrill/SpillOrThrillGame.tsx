import { useState } from 'react';
import { BookOpen, Dices, Flame, MessageCircle, RefreshCw } from 'lucide-react';
import { sfxEngine } from '../../../audio/sfxEngine';
import { ModalFrame } from '../../../components/layout/ModalFrame';
import { TabletopShell } from '../../../components/layout/TabletopShell';
import { PaginatedRosterSetup } from '../../../components/shared/PaginatedRosterSetup';
import { RoundSummaryView } from '../../../components/shared/RoundSummaryView';
import { TurnAnnounceView } from '../../../components/shared/TurnAnnounceView';
import { HoldConfirmButton } from '../../../components/ui/HoldConfirmButton';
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

type SpillPhase = 'setup_players' | 'setup_rules' | 'turn_announce' | 'choose_or_roll' | 'prompt_active' | 'summary';

export function SpillOrThrillGame({ onBack, onOpenSettings, scene }: SpillOrThrillGameProps) {
  const dict = useI18n();
  const locale = useAppStore((s) => s.locale);
  const players = useAppStore((s) => s.players);
  const insanityEnabled = useAppStore((s) => s.insanityEnabled);
  const lowMotion = useAppStore((s) => s.lowMotion);

  const [phase, setPhase] = useState<SpillPhase>('setup_players');
  const [choiceMode, setChoiceMode] = useState<SpillChoiceMode>('self_choose');
  const [rollStyle, setRollStyle] = useState<SpillRollStyle>('die');
  const [tier, setTier] = useState<SpillTier>('default');
  const [rounds, setRounds] = useState<number>(7);
  const [houseRulesOpen, setHouseRulesOpen] = useState(false);

  const [session, setSession] = useState<SpillSessionState | null>(null);
  const [activeCard, setActiveCard] = useState<SpillCard | null>(null);
  const [isRolling, setIsRolling] = useState(false);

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

  const handlePickKind = (kind: SpillCardKind) => {
    if (!session) return;
    sfxEngine.playCardFlip();
    const { card, nextState } = drawSpillPrompt(session, kind);
    setSession(nextState);
    setActiveCard(card);
    setPhase('prompt_active');
  };

  const handleSystemRoll = () => {
    if (!session || isRolling) return;
    const rolledKind: SpillCardKind = Math.random() < 0.5 ? 'truth' : 'dare';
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
    }, 850);
  };

  const handleCompleteTurn = () => {
    if (!session) return;
    const next = advanceSpillTurn(session);
    setSession(next);
    setActiveCard(null);
    if (next.finished) {
      setPhase('summary');
    } else {
      setPhase('turn_announce');
    }
  };

  const currentPlayerName = session ? (session.players[session.currentPlayerIndex] ?? 'Player') : '';

  return (
    <TabletopShell
      title={dict.games.spillOrThrill.title}
      subtitle={
        session && phase !== 'setup_players' && phase !== 'setup_rules'
          ? `${dict.common.roundOf} ${session.currentRound}/${session.totalRounds}`
          : dict.games.spillOrThrill.players
      }
      onBack={onBack}
      onOpenSettings={onOpenSettings}
      topExtra={
        choiceMode === 'self_choose' ? (
          <button
            type="button"
            onClick={() => {
              sfxEngine.playTap();
              setHouseRulesOpen(true);
            }}
            className="tactile-control flex h-9 items-center gap-1.5 border-2 border-[var(--accent-warm)] bg-[var(--bg-surface)] px-2.5 text-xs font-bold text-[var(--accent-warm)]"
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
              setPhase('setup_rules');
            }}
            className="tactile-control flex h-11 w-full items-center justify-center border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] text-sm font-bold text-[var(--text-on-accent)] sm:h-12 sm:text-base"
          >
            {dict.app.nextTurn}
          </button>
        ) : phase === 'setup_rules' ? (
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                setPhase('setup_players');
              }}
              className="tactile-control flex h-11 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-bold text-[var(--text-primary)] sm:h-12"
            >
              {dict.app.back}
            </button>
            <button
              type="button"
              onClick={() => {
                sfxEngine.playConfirmDone();
                startSession();
              }}
              className="tactile-control col-span-2 flex h-11 items-center justify-center border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] text-sm font-bold text-[var(--text-on-accent)] sm:h-12 sm:text-base"
            >
              {dict.app.startGame}
            </button>
          </div>
        ) : phase === 'prompt_active' ? (
          <HoldConfirmButton onConfirm={handleCompleteTurn} />
        ) : null
      }
    >
      {phase === 'setup_players' && (
        <div className="tactile-card mx-auto w-full max-w-4xl p-3 sm:p-5">
          <PaginatedRosterSetup />
        </div>
      )}

      {phase === 'setup_rules' && (
        <div className="tactile-card mx-auto flex w-full max-w-3xl flex-col gap-3 p-3 sm:gap-4 sm:p-5">
          {/* Choice Mode */}
          <div>
            <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {dict.spill.choiceModeTitle}
            </p>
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
                    setChoiceMode(val);
                  }}
                  className={`tactile-control border-2 p-2.5 text-left ${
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
          </div>

          {/* 3D Roll Style (when System Roll) or House Rules Tip (when Self Choose) */}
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
                    setRollStyle('die');
                  }}
                  className={`tactile-chip flex items-center gap-1 border-2 px-2.5 py-1 text-xs font-bold ${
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
                    setRollStyle('spin');
                  }}
                  className={`tactile-chip flex items-center gap-1 border-2 px-2.5 py-1 text-xs font-bold ${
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
                setHouseRulesOpen(true);
              }}
              className="tactile-control flex items-center justify-between border-2 border-[var(--accent-warm)] bg-[var(--bg-subtle)] px-3 py-2 text-left text-xs font-bold text-[var(--accent-warm)]"
            >
              <span className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                {dict.spill.houseRulesTitle}
              </span>
              <span>→</span>
            </button>
          )}

          {/* Tier & Rounds */}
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
                      setTier(val);
                    }}
                    className={`tactile-control border-2 p-2 text-left ${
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
                      setRounds(r);
                    }}
                    className={`tactile-control border-2 py-1.5 font-mono-num text-xs font-bold ${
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
      )}

      {phase === 'turn_announce' && session && (
        <TurnAnnounceView
          playerName={currentPlayerName}
          round={session.currentRound}
          totalRounds={session.totalRounds}
          onReady={() => setPhase('choose_or_roll')}
        />
      )}

      {phase === 'choose_or_roll' && session && (
        <div className="anim-card-in mx-auto flex w-full max-w-xl flex-col gap-3 text-center">
          <div className="tactile-card p-4 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {currentPlayerName} · {dict.spill.choosePrompt}
            </p>

            {session.choiceMode === 'self_choose' ? (
              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handlePickKind('truth')}
                  className="tactile-card flex flex-col items-center gap-2 border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] p-5 text-[var(--text-on-accent)] transition-transform active:translate-y-0.5"
                >
                  <MessageCircle className="h-7 w-7" />
                  <span className="font-display text-lg font-extrabold">{dict.spill.truthLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePickKind('dare')}
                  className="tactile-card flex flex-col items-center gap-2 border-2 border-[var(--border-ink)] bg-[var(--accent-secondary)] p-5 text-[var(--text-on-accent)] transition-transform active:translate-y-0.5"
                >
                  <Flame className="h-7 w-7" />
                  <span className="font-display text-lg font-extrabold">{dict.spill.dareLabel}</span>
                </button>
              </div>
            ) : (
              <div className="mt-4 flex flex-col items-center gap-3">
                <button
                  type="button"
                  disabled={isRolling}
                  onClick={handleSystemRoll}
                  className="tactile-control flex h-14 w-full max-w-xs items-center justify-center gap-2 border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] px-6 font-display text-lg font-extrabold text-[var(--text-on-accent)] disabled:opacity-70"
                >
                  {rollStyle === 'die' ? (
                    <Dices className="h-5 w-5" />
                  ) : (
                    <RefreshCw className="h-5 w-5" />
                  )}
                  <span>{isRolling ? dict.spill.rollingLabel : dict.spill.rollAction}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {phase === 'prompt_active' && activeCard && session && (
        <div className="anim-card-in mx-auto flex h-full max-h-[26rem] w-full max-w-2xl flex-col justify-center">
          <div
            style={{ containerType: 'size' }}
            className={`tactile-card flex h-full w-full flex-col justify-between p-5 sm:p-7 ${
              activeCard.tier === 'insanity' ? 'cb-pattern-hatch border-[var(--accent-insanity)]' : ''
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="tactile-chip border-2 border-[var(--border-ink)] px-2.5 py-0.5 font-display text-xs font-extrabold text-[var(--text-on-accent)]"
                style={{
                  backgroundColor:
                    activeCard.kind === 'truth'
                      ? 'var(--accent-primary)'
                      : 'var(--accent-secondary)',
                }}
              >
                {activeCard.kind === 'truth' ? dict.spill.truthLabel : dict.spill.dareLabel}
              </span>
              <span className="font-mono-num text-xs font-bold text-[var(--text-muted)]">
                {currentPlayerName}
              </span>
            </div>

            <p className="fluid-prompt my-auto py-3 text-center font-display font-bold text-[var(--text-primary)]">
              {activeCard.text[locale]}
            </p>

            <div className="flex items-center justify-between text-[11px] font-bold uppercase text-[var(--text-muted)]">
              <span>{activeCard.tier}</span>
              <span>
                {dict.common.roundOf} {session.currentRound}/{session.totalRounds}
              </span>
            </div>
          </div>
        </div>
      )}

      {phase === 'summary' && session && (
        <RoundSummaryView
          roundsPlayed={session.totalRounds}
          playersCount={session.players.length}
          onPlayAgain={startSession}
          onBackToMenu={onBack}
        />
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
    </TabletopShell>
  );
}
