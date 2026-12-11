import { useEffect, useState } from 'react';
import { AlertCircle, Crosshair, Layers, Lock, ShieldAlert, Smartphone } from 'lucide-react';
import { sfxEngine } from '../../../audio/sfxEngine';
import { ModalFrame } from '../../../components/layout/ModalFrame';
import { TabletopShell } from '../../../components/layout/TabletopShell';
import { PaginatedRosterSetup } from '../../../components/shared/PaginatedRosterSetup';
import { RoundSummaryView } from '../../../components/shared/RoundSummaryView';
import { TurnAnnounceView } from '../../../components/shared/TurnAnnounceView';
import { HoldConfirmButton } from '../../../components/ui/HoldConfirmButton';
import { ALL_GUN_CARDS } from '../../../content/decks/gunToYourHead';
import { useI18n } from '../../../content/i18n';
import {
  advanceGunTurn,
  canAdvanceGunVotes,
  castGunVote,
  createGunSession,
  drawGunCard,
  pullGunTrigger,
  toggleGunCategory,
  type GunCard,
  type GunCategory,
  type GunSessionState,
} from '../../../engine/gunToYourHead';
import type { SceneTriggers } from '../../../scene/sceneTriggers';
import { resolvePlayerNames, useAppStore } from '../../../store/useAppStore';

interface GunToYourHeadGameProps {
  onBack: () => void;
  onOpenSettings: () => void;
  scene: SceneTriggers;
}

type GunPhase =
  | 'setup_players'
  | 'setup_rules'
  | 'turn_announce'
  | 'deck_reveal'
  | 'decision'
  | 'eliminated'
  | 'summary';

export function GunToYourHeadGame({ onBack, onOpenSettings, scene }: GunToYourHeadGameProps) {
  const dict = useI18n();
  const locale = useAppStore((s) => s.locale);
  const players = useAppStore((s) => s.players);
  const insanityEnabled = useAppStore((s) => s.insanityEnabled);

  const [phase, setPhase] = useState<GunPhase>('setup_players');
  const [categories, setCategories] = useState<GunCategory[]>(['friends', 'couples']);
  const [lockedNotice, setLockedNotice] = useState(false);
  const [gunEnabled, setGunEnabled] = useState(true);
  const [rounds, setRounds] = useState(7);

  const [session, setSession] = useState<GunSessionState | null>(null);
  const [activeCard, setActiveCard] = useState<GunCard | null>(null);
  const [revealStep, setRevealStep] = useState<0 | 1 | 2>(0);
  const [selectedChoice, setSelectedChoice] = useState<'A' | 'B' | null>(null);
  const [triggerModalOpen, setTriggerModalOpen] = useState(false);
  const [eliminatedName, setEliminatedName] = useState<string>('');
  const [voteLocked, setVoteLocked] = useState(false);

  const [isPortrait, setIsPortrait] = useState(
    () => typeof window !== 'undefined' && window.innerHeight > window.innerWidth,
  );
  const [hintDismissed, setHintDismissed] = useState(false);

  useEffect(() => {
    const onResize = () => setIsPortrait(window.innerHeight > window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleToggleCat = (cat: GunCategory) => {
    const res = toggleGunCategory(categories, cat);
    if (res.blockedReason === 'requires_extreme') {
      sfxEngine.playTap();
      setLockedNotice(true);
      return;
    }
    sfxEngine.playTap();
    setLockedNotice(false);
    // Keep at least one category selected
    if (res.categories.length === 0) return;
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
      cards: ALL_GUN_CARDS,
    });
    scene.triggerDeckDeal('reset');
    setSession(next);
    setActiveCard(null);
    setRevealStep(0);
    setSelectedChoice(null);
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
    setPhase('deck_reveal');
  };

  const handleDeckClick = () => {
    if (revealStep === 0) {
      sfxEngine.playCardFlip();
      scene.triggerDeckDeal('A');
      setRevealStep(1);
    } else if (revealStep === 1) {
      sfxEngine.playCardFlip();
      scene.triggerDeckDeal('B');
      setRevealStep(2);
      setPhase('decision');
    }
  };

  const handleGunConfirmChoice = () => {
    if (!session || !selectedChoice) return;
    const next = advanceGunTurn(session);
    setSession(next);
    if (next.finished) {
      setPhase('summary');
    } else {
      setPhase('turn_announce');
    }
  };

  const handlePullTrigger = () => {
    if (!session) return;
    const victimName = session.players[session.currentPlayerIndex] ?? 'Player';
    sfxEngine.playCylinderSpin();
    window.setTimeout(() => sfxEngine.playTriggerClick(), 180);
    scene.triggerRevolverShot();

    const next = pullGunTrigger(session);
    setTriggerModalOpen(false);
    setSession(next);
    setEliminatedName(victimName);

    if (next.finished) {
      setPhase('summary');
    } else {
      setPhase('eliminated');
    }
  };

  const handleSequentialVote = (choice: 'A' | 'B') => {
    if (!session || voteLocked) return;
    const nextVoterIdx = session.aliveIndices.find((idx) => session.currentVotes[idx] === undefined);
    if (nextVoterIdx === undefined) return;

    sfxEngine.playTap();
    const updated = castGunVote(session, nextVoterIdx, choice);
    setSession(updated);
    setVoteLocked(true);
    window.setTimeout(() => setVoteLocked(false), 300);
  };

  const handleAdvanceAfterVotes = () => {
    if (!session) return;
    const next = advanceGunTurn(session);
    setSession(next);
    if (next.finished) {
      setPhase('summary');
    } else {
      setPhase('turn_announce');
    }
  };

  const currentPlayerName = session ? (session.players[session.currentPlayerIndex] ?? 'Player') : '';
  const nextVoterIndex =
    session && !session.gunEnabled
      ? session.aliveIndices.find((idx) => session.currentVotes[idx] === undefined)
      : undefined;
  const nextVoterName =
    nextVoterIndex !== undefined && session ? session.players[nextVoterIndex] : undefined;

  const votesCount = session ? Object.keys(session.currentVotes).length : 0;
  const votesRequired = session ? Math.max(1, Math.ceil(session.aliveIndices.length / 2)) : 1;
  const canAdvanceVotes = session ? canAdvanceGunVotes(session) : false;

  const categoryLabels: Record<GunCategory, string> = {
    friends: dict.gun.catFriends,
    couples: dict.gun.catCouples,
    politics: dict.gun.catPolitics,
    extreme: dict.gun.catExtreme,
    gooey: dict.gun.catGooey,
    freaky: dict.gun.catFreaky,
  };

  return (
    <TabletopShell
      title={dict.games.gunToYourHead.title}
      subtitle={
        session && phase !== 'setup_players' && phase !== 'setup_rules'
          ? `${dict.common.roundOf} ${session.currentRound}/${session.totalRounds}${
              session.gunEnabled ? ` · ${dict.gun.survivorsLeft}: ${session.aliveIndices.length}` : ''
            }`
          : dict.games.gunToYourHead.players
      }
      onBack={onBack}
      onOpenSettings={onOpenSettings}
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
        ) : phase === 'decision' && session?.gunEnabled ? (
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                setTriggerModalOpen(true);
              }}
              className="tactile-control flex h-11 items-center justify-center gap-1.5 border-2 border-[var(--border-ink)] bg-[var(--accent-danger)] px-3 text-xs font-bold text-[var(--text-on-accent)] sm:h-12 sm:text-sm"
            >
              <Crosshair className="h-4 w-4 shrink-0" />
              <span className="truncate">{dict.gun.pullTrigger}</span>
            </button>
            <HoldConfirmButton
              disabled={selectedChoice === null}
              onConfirm={handleGunConfirmChoice}
            />
          </div>
        ) : phase === 'decision' && session && !session.gunEnabled ? (
          <HoldConfirmButton
            disabled={!canAdvanceVotes}
            onConfirm={handleAdvanceAfterVotes}
          />
        ) : null
      }
    >
      {isPortrait && !hintDismissed && (phase === 'deck_reveal' || phase === 'decision') && (
        <div className="mb-1.5 flex items-center justify-between gap-2 rounded-[6px] border border-[var(--accent-warm)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)]">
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
        <div className="tactile-card mx-auto w-full max-w-4xl p-3 sm:p-5">
          <PaginatedRosterSetup />
        </div>
      )}

      {phase === 'setup_rules' && (
        <div className="tactile-card mx-auto flex w-full max-w-3xl flex-col gap-3 p-3 sm:gap-4 sm:p-5">
          <div>
            <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {dict.gun.categoriesTitle}
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(['friends', 'couples', 'politics', 'extreme', 'gooey', 'freaky'] as GunCategory[]).map(
                (cat) => {
                  const active = categories.includes(cat);
                  const locked =
                    (cat === 'gooey' || cat === 'freaky') && !categories.includes('extreme');
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleToggleCat(cat)}
                      className={`tactile-control flex items-center justify-between gap-1.5 border-2 px-3 py-2 text-xs font-bold sm:text-sm ${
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
                },
              )}
            </div>

            {lockedNotice && (
              <div className="mt-2 flex items-start gap-2 rounded-[6px] border-2 border-[var(--accent-danger)] bg-[var(--bg-subtle)] p-2.5 text-xs font-medium text-[var(--text-primary)]">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-danger)]" />
                <span>{dict.gun.lockedNotice}</span>
              </div>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                setGunEnabled((v) => !v);
              }}
              className={`tactile-control flex items-center justify-between border-2 p-3 text-left sm:col-span-3 ${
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
                      setRounds(r);
                    }}
                    className={`tactile-control border-2 py-1 font-mono-num text-xs font-bold ${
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
          subtitle={
            session.gunEnabled
              ? `${dict.gun.survivorsLeft}: ${session.aliveIndices.length}`
              : undefined
          }
          onReady={beginTurnDeck}
        />
      )}

      {(phase === 'deck_reveal' || phase === 'decision') && activeCard && session && (
        <div className="flex min-h-0 flex-1 flex-col justify-center gap-2 sm:gap-3">
          {/* Status bar for Gun OFF voting */}
          {phase === 'decision' && !session.gunEnabled && (
            <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-2 rounded-[6px] border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-bold">
              <span className="truncate text-[var(--accent-primary)]">
                {nextVoterName
                  ? `${dict.gun.votePrompt}: ${nextVoterName}`
                  : dict.gun.voteMinReached}
              </span>
              <span className="shrink-0 font-mono-num text-[var(--text-muted)]">
                {dict.gun.voteCount}: {votesCount}/{session.aliveIndices.length} (min {votesRequired})
              </span>
            </div>
          )}

          {/* Dual Card Stage + Center Deck */}
          <div className="mx-auto grid min-h-0 w-full max-w-5xl flex-1 grid-cols-1 items-center gap-2 sm:grid-cols-[1fr_auto_1fr] sm:gap-3">
            {/* Card A */}
            <button
              type="button"
              disabled={revealStep < 1 || (phase === 'decision' && !session.gunEnabled && !nextVoterName)}
              onClick={() => {
                if (phase !== 'decision') return;
                if (session.gunEnabled) {
                  sfxEngine.playTap();
                  setSelectedChoice('A');
                } else {
                  handleSequentialVote('A');
                }
              }}
              style={{ containerType: 'size' }}
              className={`tactile-card flex h-full min-h-[7.5rem] max-h-[18rem] flex-col justify-between p-3.5 text-left transition-transform sm:p-5 ${
                revealStep < 1
                  ? 'opacity-30'
                  : selectedChoice === 'A'
                    ? 'border-[var(--accent-primary)] ring-2 ring-[var(--accent-primary)]'
                    : 'hover:-translate-y-0.5 hover:border-[var(--accent-primary)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="tactile-chip border border-[var(--border-ink)] bg-[var(--accent-primary)] px-2 py-0.5 font-display text-[11px] font-extrabold text-[var(--text-on-accent)]">
                  {dict.gun.optionA}
                </span>
                {!session.gunEnabled && revealStep >= 2 && (
                  <span className="font-mono-num text-xs font-bold text-[var(--text-muted)]">
                    {Object.values(session.currentVotes).filter((v) => v === 'A').length}
                  </span>
                )}
              </div>
              <p className="fluid-prompt my-auto font-display font-bold text-[var(--text-primary)]">
                {revealStep >= 1 ? activeCard.optionA[locale] : '???'}
              </p>
              <span className="text-[10px] font-bold uppercase text-[var(--text-muted)]">
                {activeCard.tags.join(' · ')}
              </span>
            </button>

            {/* Center Deck */}
            <div className="flex justify-center">
              {phase === 'deck_reveal' ? (
                <button
                  type="button"
                  onClick={handleDeckClick}
                  className="tactile-card flex items-center gap-2 border-2 border-[var(--border-ink)] bg-[var(--accent-warm)] px-4 py-3 font-display text-xs font-extrabold text-[var(--text-on-accent)] sm:flex-col sm:px-3.5 sm:py-5 sm:text-sm"
                >
                  <Layers className="h-5 w-5" />
                  <span>{revealStep === 0 ? dict.gun.deckTapFirst : dict.gun.deckTapSecond}</span>
                </button>
              ) : (
                <div className="hidden h-12 w-12 items-center justify-center rounded-[8px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] font-display text-xs font-extrabold text-[var(--text-muted)] sm:flex">
                  VS
                </div>
              )}
            </div>

            {/* Card B */}
            <button
              type="button"
              disabled={revealStep < 2 || (phase === 'decision' && !session.gunEnabled && !nextVoterName)}
              onClick={() => {
                if (phase !== 'decision') return;
                if (session.gunEnabled) {
                  sfxEngine.playTap();
                  setSelectedChoice('B');
                } else {
                  handleSequentialVote('B');
                }
              }}
              style={{ containerType: 'size' }}
              className={`tactile-card flex h-full min-h-[7.5rem] max-h-[18rem] flex-col justify-between p-3.5 text-left transition-transform sm:p-5 ${
                revealStep < 2
                  ? 'opacity-30'
                  : selectedChoice === 'B'
                    ? 'border-[var(--accent-secondary)] ring-2 ring-[var(--accent-secondary)]'
                    : 'hover:-translate-y-0.5 hover:border-[var(--accent-secondary)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="tactile-chip border border-[var(--border-ink)] bg-[var(--accent-secondary)] px-2 py-0.5 font-display text-[11px] font-extrabold text-[var(--text-on-accent)]">
                  {dict.gun.optionB}
                </span>
                {!session.gunEnabled && revealStep >= 2 && (
                  <span className="font-mono-num text-xs font-bold text-[var(--text-muted)]">
                    {Object.values(session.currentVotes).filter((v) => v === 'B').length}
                  </span>
                )}
              </div>
              <p className="fluid-prompt my-auto font-display font-bold text-[var(--text-primary)]">
                {revealStep >= 2 ? activeCard.optionB[locale] : '???'}
              </p>
              <span className="text-[10px] font-bold uppercase text-[var(--text-muted)]">
                LVL {activeCard.intensity}/5
              </span>
            </button>
          </div>
        </div>
      )}

      {phase === 'eliminated' && session && (
        <div className="anim-card-in mx-auto w-full max-w-md text-center">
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
                setPhase('turn_announce');
              }}
              className="tactile-control mt-5 h-11 w-full border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] font-bold text-[var(--text-on-accent)]"
            >
              {dict.app.nextTurn}
            </button>
          </div>
        </div>
      )}

      {phase === 'summary' && session && (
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
                  setTriggerModalOpen(false);
                }}
                className="tactile-control border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-2.5 text-xs font-bold text-[var(--text-primary)]"
              >
                {dict.gun.triggerConfirmNo}
              </button>
              <button
                type="button"
                onClick={handlePullTrigger}
                className="tactile-control border-2 border-[var(--border-ink)] bg-[var(--accent-danger)] px-3 py-2.5 text-xs font-bold text-[var(--text-on-accent)]"
              >
                {dict.gun.triggerConfirmYes}
              </button>
            </div>
          </div>
        </ModalFrame>
      )}
    </TabletopShell>
  );
}
