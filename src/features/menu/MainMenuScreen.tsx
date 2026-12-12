import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Lock, Play, Users } from 'lucide-react';
import { triggerHaptic } from '../../audio/haptics';
import { sfxEngine } from '../../audio/sfxEngine';
import { TarotCardBack } from '../../components/illustrations/GameCardBacks';
import { TabletopShell } from '../../components/layout/TabletopShell';
import { StageTransition } from '../../components/ui/StageTransition';
import { useI18n } from '../../content/i18n';
import { useAppStore } from '../../store/useAppStore';
import { GAME_REGISTRY, type ActiveGameId, type GameId } from '../games/registry';

interface MainMenuScreenProps {
  onSelectGame: (id: ActiveGameId) => void;
  onFocusGameChange: (id: GameId) => void;
  onBindMenuTableClick: (handler: ((gameId: GameId) => void) | null) => void;
  onOpenSettings: () => void;
  onOpenCredits: () => void;
  canInstallPwa: boolean;
  onInstallPwa: () => void;
}

const ACCENT_BY_GAME: Record<GameId, string> = {
  spill_or_thrill: 'var(--accent-primary)',
  gun_to_your_head: 'var(--accent-danger)',
  talkative: 'var(--accent-secondary)',
  quest_me: 'var(--accent-warm)',
  undercover: 'var(--accent-secondary)',
  werewolf: 'var(--accent-insanity)',
  charades: 'var(--accent-primary)',
};

export function MainMenuScreen({
  onSelectGame,
  onFocusGameChange,
  onBindMenuTableClick,
  onOpenSettings,
  onOpenCredits,
  canInstallPwa,
  onInstallPwa,
}: MainMenuScreenProps) {
  const dict = useI18n();
  const lowMotion = useAppStore((s) => s.lowMotion);

  const [index, setIndex] = useState(0);
  const [shakingLocked, setShakingLocked] = useState(false);
  const swipeStartX = useRef<number | null>(null);

  const total = GAME_REGISTRY.length;
  const active = GAME_REGISTRY[index]!;
  const activeInfo = dict.games[active.i18nKey];
  const isSoon = active.status === 'coming_soon';

  useEffect(() => {
    onFocusGameChange(active.id);
  }, [active.id, onFocusGameChange]);

  const stepCarousel = useCallback(
    (delta: number) => {
      sfxEngine.playCardFlip();
      triggerHaptic('tap', lowMotion);
      setIndex((prev) => (prev + delta + total) % total);
    },
    [lowMotion, total],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') stepCarousel(-1);
      if (e.key === 'ArrowRight') stepCarousel(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stepCarousel]);

  const handleLaunch = useCallback(() => {
    if (isSoon) {
      sfxEngine.playBlocked();
      triggerHaptic('blocked', lowMotion);
      setShakingLocked(true);
      window.setTimeout(() => setShakingLocked(false), 320);
      return;
    }
    sfxEngine.playConfirmDone();
    triggerHaptic('confirm', lowMotion);
    onSelectGame(active.id as ActiveGameId);
  }, [active.id, isSoon, lowMotion, onSelectGame]);

  // Allow clicking any of the 7 3D tables directly while browsing Main Menu
  useEffect(() => {
    onBindMenuTableClick((clickedGameId) => {
      const targetIdx = GAME_REGISTRY.findIndex((g) => g.id === clickedGameId);
      if (targetIdx < 0) return;
      if (targetIdx === index) {
        handleLaunch();
        return;
      }
      sfxEngine.playCardFlip();
      triggerHaptic('tap', lowMotion);
      setIndex(targetIdx);
    });
    return () => onBindMenuTableClick(null);
  }, [handleLaunch, index, lowMotion, onBindMenuTableClick]);

  return (
    <TabletopShell
      onOpenSettings={onOpenSettings}
      onOpenCredits={onOpenCredits}
      topExtra={
        canInstallPwa ? (
          <button
            type="button"
            onClick={() => {
              sfxEngine.playTap();
              triggerHaptic('tap', lowMotion);
              onInstallPwa();
            }}
            className="tactile-control btn-bouncy flex h-9 items-center gap-1.5 border-2 border-[var(--accent-secondary)] bg-[var(--bg-surface)] px-2.5 text-xs font-bold text-[var(--accent-secondary)]"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{dict.app.installPwa}</span>
          </button>
        ) : null
      }
      dock={
        <div className="mx-auto flex w-full max-w-md flex-col items-center gap-1.5">
          {/* Action CTA */}
          <button
            type="button"
            onClick={handleLaunch}
            className={`tactile-control btn-bouncy flex h-11 w-full items-center justify-center gap-2 border-2 font-display text-sm font-extrabold sm:h-12 sm:text-base ${
              shakingLocked ? 'anim-shake' : ''
            } ${
              isSoon
                ? 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                : 'border-[var(--border-ink)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
            }`}
          >
            {isSoon ? (
              <>
                <Lock className="h-4 w-4" />
                <span>{dict.app.comingSoon}</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                <span>
                  {dict.app.playNow} · {activeInfo.title}
                </span>
              </>
            )}
          </button>

          {/* Crisp square position indicator bars (ZERO pills/dots!) */}
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Games">
            {GAME_REGISTRY.map((g, i) => (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={dict.games[g.i18nKey].title}
                onClick={() => {
                  sfxEngine.playTap();
                  triggerHaptic('tap', lowMotion);
                  setIndex(i);
                }}
                className={`h-2 rounded-[2px] border border-[var(--border-ink)] transition-all ${
                  i === index
                    ? 'w-7 bg-[var(--accent-primary)]'
                    : 'w-2.5 bg-[var(--bg-surface)]/80 hover:bg-[var(--bg-subtle)]'
                }`}
              />
            ))}
          </div>
        </div>
      }
    >
      {/* Center 1-Game Tarot Card-Back Carousel — outer area stays pointer-events-none so 3D tables stay clickable! */}
      <div className="pointer-events-none flex min-h-0 flex-1 flex-col items-center justify-center gap-2 py-1">
        <div
          onPointerDown={(e) => {
            swipeStartX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (swipeStartX.current === null) return;
            const dx = e.clientX - swipeStartX.current;
            swipeStartX.current = null;
            if (Math.abs(dx) > 42) {
              stepCarousel(dx < 0 ? 1 : -1);
            }
          }}
          className="flex w-full max-w-xl items-center justify-center gap-3 sm:gap-6"
        >
          <button
            type="button"
            aria-label="Previous game"
            onClick={() => stepCarousel(-1)}
            className="tactile-control btn-bouncy pointer-events-auto flex h-11 w-11 shrink-0 items-center justify-center border-2 border-[var(--border-ink)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Hero Tarot Card Back */}
          <StageTransition
            transitionKey={active.id}
            variant="card"
            className="carousel-card-frame pointer-events-auto shrink-0"
          >
            <button
              type="button"
              onClick={handleLaunch}
              className={`btn-bouncy block w-full text-left ${shakingLocked ? 'anim-shake' : ''}`}
            >
              <TarotCardBack
                gameId={active.id}
                numeral={String(index + 1).padStart(2, '0')}
                title={activeInfo.title}
                accentVar={ACCENT_BY_GAME[active.id]}
                locked={isSoon}
              />
            </button>
          </StageTransition>

          <button
            type="button"
            aria-label="Next game"
            onClick={() => stepCarousel(1)}
            className="tactile-control btn-bouncy pointer-events-auto flex h-11 w-11 shrink-0 items-center justify-center border-2 border-[var(--border-ink)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Clean Info Caption below Card Back */}
        <div className="short-landscape-hide pointer-events-auto flex max-w-md flex-col items-center rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 px-3 py-1 text-center shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-primary)]">
            <Users className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <span className="font-mono-num">{activeInfo.players}</span>
            <span className="text-[var(--text-muted)]">·</span>
            <span className="text-[var(--text-muted)]">{activeInfo.sub}</span>
          </div>
          {shakingLocked && isSoon && (
            <p className="mt-1 text-[11px] font-semibold text-[var(--accent-warm)]">
              {dict.app.comingSoonHint}
            </p>
          )}
        </div>
      </div>
    </TabletopShell>
  );
}
