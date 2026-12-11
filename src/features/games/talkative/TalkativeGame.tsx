import { useState } from 'react';
import {
  Compass,
  Heart,
  Home,
  MessageSquareText,
  Sparkles,
  Users,
  UserCheck,
} from 'lucide-react';
import { sfxEngine } from '../../../audio/sfxEngine';
import { TabletopShell } from '../../../components/layout/TabletopShell';
import { PaginatedRosterSetup } from '../../../components/shared/PaginatedRosterSetup';
import { RoundSummaryView } from '../../../components/shared/RoundSummaryView';
import { HoldConfirmButton } from '../../../components/ui/HoldConfirmButton';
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
import { resolvePlayerNames, useAppStore } from '../../../store/useAppStore';

interface TalkativeGameProps {
  onBack: () => void;
  onOpenSettings: () => void;
}

type TalkPhase = 'setup_mode' | 'setup_style' | 'setup_roster' | 'play' | 'summary';

export function TalkativeGame({ onBack, onOpenSettings }: TalkativeGameProps) {
  const dict = useI18n();
  const locale = useAppStore((s) => s.locale);
  const players = useAppStore((s) => s.players);
  const insanityEnabled = useAppStore((s) => s.insanityEnabled);

  const [phase, setPhase] = useState<TalkPhase>('setup_mode');
  const [mode, setMode] = useState<TalkativeMode>('default');
  const [rounds, setRounds] = useState(7);

  const [session, setSession] = useState<TalkativeSessionState | null>(null);
  const [activeCard, setActiveCard] = useState<TalkativeCard | null>(null);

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
      cards: ALL_TALKATIVE_CARDS,
    });
    const drawn = drawTalkativePrompt(init);
    sfxEngine.playCardFlip();
    setSession(drawn.nextState);
    setActiveCard(drawn.card);
    setPhase('play');
  };

  const handleNextCard = () => {
    if (!session) return;
    const advanced = advanceTalkativeTurn(session);
    if (advanced.finished) {
      setSession(advanced);
      setPhase('summary');
      return;
    }
    const drawn = drawTalkativePrompt(advanced);
    sfxEngine.playCardFlip();
    setSession(drawn.nextState);
    setActiveCard(drawn.card);
  };

  const currentPlayer =
    session && session.playStyle === 'turn'
      ? session.players[session.currentPlayerIndex]
      : undefined;

  const rosterMeta = mode === 'romance' ? 'romance' : mode === 'family' ? 'family' : 'none';

  const statusTagLabel = (() => {
    if (!currentPlayer) return null;
    if (mode === 'romance') {
      if (currentPlayer.romanceStatus === 'taken') return dict.roster.romanceTaken;
      if (currentPlayer.romanceStatus === 'single_no_ex') return dict.roster.romanceSingleNoEx;
      return dict.roster.romanceSingleWithEx;
    }
    if (mode === 'family') {
      if (currentPlayer.familyRole === 'father') return dict.roster.roleFather;
      if (currentPlayer.familyRole === 'mother') return dict.roster.roleMother;
      if (currentPlayer.familyRole === 'other') return dict.roster.roleOther;
      return dict.roster.roleChild;
    }
    return null;
  })();

  return (
    <TabletopShell
      title={dict.games.talkative.title}
      subtitle={
        session && phase === 'play'
          ? session.playStyle === 'group'
            ? `${dict.talkative.groupTableLabel} · #${session.currentCardIndex + 1}`
            : `${dict.common.roundOf} ${session.currentRound}/${session.totalRounds}`
          : dict.games.talkative.players
      }
      onBack={onBack}
      onOpenSettings={onOpenSettings}
      dock={
        phase === 'setup_roster' ? (
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                setPhase('setup_style');
              }}
              className="tactile-control flex h-11 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-bold text-[var(--text-primary)] sm:h-12"
            >
              {dict.app.back}
            </button>
            <button
              type="button"
              onClick={() => startSession('turn')}
              className="tactile-control col-span-2 flex h-11 items-center justify-center border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] text-sm font-bold text-[var(--text-on-accent)] sm:h-12 sm:text-base"
            >
              {dict.app.startGame}
            </button>
          </div>
        ) : phase === 'play' ? (
          <HoldConfirmButton label={dict.app.nextTurn} onConfirm={handleNextCard} />
        ) : null
      }
    >
      {/* Step 1: Choose Mode FIRST */}
      {phase === 'setup_mode' && (
        <div className="tactile-card mx-auto flex w-full max-w-4xl flex-col gap-3 p-3 sm:p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {dict.talkative.pickModeTitle}
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
            {modeCards.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    sfxEngine.playTap();
                    setMode(item.id);
                    setPhase('setup_style');
                  }}
                  className={`tactile-control flex flex-col justify-between border-2 p-3 text-left transition-transform hover:-translate-y-0.5 ${
                    mode === item.id
                      ? 'border-[var(--accent-primary)] bg-[var(--bg-subtle)]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                    <span className="font-display text-sm font-extrabold text-[var(--text-primary)] sm:text-base">
                      {item.label}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-[11px] text-[var(--text-muted)] sm:text-xs">
                    {item.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 2: Group Mode vs Turn Mode */}
      {phase === 'setup_style' && (
        <div className="tactile-card mx-auto flex w-full max-w-2xl flex-col gap-3 p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {dict.talkative.pickStyleTitle}
            </p>
            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                setPhase('setup_mode');
              }}
              className="text-xs font-bold text-[var(--accent-primary)]"
            >
              ← {modeCards.find((m) => m.id === mode)?.label}
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => startSession('group')}
              className="tactile-card flex flex-col justify-between border-2 border-[var(--border-ink)] bg-[var(--accent-secondary)] p-4 text-left text-[var(--text-on-accent)] transition-transform hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                <span className="font-display text-lg font-extrabold">{dict.talkative.groupMode}</span>
              </div>
              <p className="mt-2 text-xs opacity-90">{dict.talkative.groupModeDesc}</p>
            </button>

            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                setPhase('setup_roster');
              }}
              className="tactile-card flex flex-col justify-between border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] p-4 text-left text-[var(--text-on-accent)] transition-transform hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-2">
                <UserCheck className="h-5 w-5" />
                <span className="font-display text-lg font-extrabold">{dict.talkative.turnMode}</span>
              </div>
              <p className="mt-2 text-xs opacity-90">{dict.talkative.turnModeDesc}</p>
            </button>
          </div>

          <div className="flex items-center justify-between rounded-[6px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-2">
            <span className="text-xs font-bold text-[var(--text-primary)]">
              {dict.spill.roundsTitle} ({dict.talkative.turnMode})
            </span>
            <div className="flex gap-1.5">
              {[5, 7, 10].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    sfxEngine.playTap();
                    setRounds(r);
                  }}
                  className={`tactile-chip border-2 px-2.5 py-0.5 font-mono-num text-xs font-bold ${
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
      )}

      {/* Optional Turn Roster with Romance Status / Family Role */}
      {phase === 'setup_roster' && (
        <div className="tactile-card mx-auto w-full max-w-4xl p-3 sm:p-5">
          <PaginatedRosterSetup metaMode={rosterMeta} />
        </div>
      )}

      {/* Gameplay */}
      {phase === 'play' && activeCard && session && (
        <div className="anim-card-in mx-auto flex h-full max-h-[26rem] w-full max-w-2xl flex-col justify-center">
          <div
            style={{ containerType: 'size' }}
            className={`tactile-card flex h-full w-full flex-col justify-between p-5 sm:p-7 ${
              activeCard.isInsanity ? 'cb-pattern-hatch border-[var(--accent-insanity)]' : ''
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="tactile-chip border-2 border-[var(--border-ink)] bg-[var(--accent-secondary)] px-2.5 py-0.5 font-display text-xs font-extrabold text-[var(--text-on-accent)]">
                  {dict.talkative.promptTypes[activeCard.promptType]}
                </span>
                <span className="tactile-chip border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-bold uppercase text-[var(--text-muted)]">
                  {activeCard.isInsanity
                    ? dict.app.insanityBadge
                    : modeCards.find((m) => m.id === mode)?.label}
                </span>
              </div>

              {currentPlayer ? (
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-sm font-extrabold text-[var(--accent-primary)]">
                    {currentPlayer.name}
                  </span>
                  {statusTagLabel && (
                    <span className="tactile-chip border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--text-muted)]">
                      {statusTagLabel}
                    </span>
                  )}
                </div>
              ) : (
                <span className="font-mono-num text-xs font-bold text-[var(--text-muted)]">
                  #{session.currentCardIndex + 1}
                </span>
              )}
            </div>

            <p className="fluid-prompt my-auto py-3 text-center font-display font-bold text-[var(--text-primary)]">
              {activeCard.text[locale]}
            </p>

            <div className="flex items-center justify-between text-[11px] font-bold uppercase text-[var(--text-muted)]">
              <span>{dict.games.talkative.title}</span>
              {session.playStyle === 'turn' ? (
                <span className="font-mono-num">
                  {dict.common.roundOf} {session.currentRound}/{session.totalRounds}
                </span>
              ) : (
                <span>{dict.talkative.groupMode}</span>
              )}
            </div>
          </div>
        </div>
      )}

      {phase === 'summary' && session && (
        <RoundSummaryView
          roundsPlayed={session.totalRounds}
          playersCount={session.players.length}
          onPlayAgain={() => startSession(session.playStyle)}
          onBackToMenu={onBack}
        />
      )}
    </TabletopShell>
  );
}
