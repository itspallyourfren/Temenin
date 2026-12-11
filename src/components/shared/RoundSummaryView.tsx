import { Home, RotateCcw, Trophy } from 'lucide-react';
import { sfxEngine } from '../../audio/sfxEngine';
import { useI18n } from '../../content/i18n';

interface RoundSummaryViewProps {
  title?: string;
  subtitle?: string;
  roundsPlayed: number;
  playersCount: number;
  onPlayAgain: () => void;
  onBackToMenu: () => void;
}

export function RoundSummaryView({
  title,
  subtitle,
  roundsPlayed,
  playersCount,
  onPlayAgain,
  onBackToMenu,
}: RoundSummaryViewProps) {
  const dict = useI18n();

  return (
    <div className="anim-card-in mx-auto flex w-full max-w-md flex-col items-center text-center">
      <div className="tactile-card w-full p-5 sm:p-7">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[8px] border-2 border-[var(--border-ink)] bg-[var(--accent-warm)] text-[var(--text-on-accent)]">
          <Trophy className="h-6 w-6" />
        </div>

        <h2 className="mt-3 font-display text-2xl font-extrabold text-[var(--text-primary)]">
          {title ?? dict.common.summaryTitle}
        </h2>
        {subtitle && (
          <p className="mt-1 text-sm text-[var(--text-muted)]">{subtitle}</p>
        )}

        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="rounded-[6px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] p-2.5">
            <div className="text-[11px] font-bold uppercase text-[var(--text-muted)]">
              {dict.common.roundsPlayed}
            </div>
            <div className="font-mono-num text-xl font-extrabold text-[var(--text-primary)]">
              {roundsPlayed}
            </div>
          </div>
          <div className="rounded-[6px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] p-2.5">
            <div className="text-[11px] font-bold uppercase text-[var(--text-muted)]">
              {dict.common.playersCount}
            </div>
            <div className="font-mono-num text-xl font-extrabold text-[var(--text-primary)]">
              {playersCount}
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              sfxEngine.playTap();
              onBackToMenu();
            }}
            className="tactile-control btn-bouncy flex h-11 items-center justify-center gap-1.5 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-sm font-bold text-[var(--text-primary)]"
          >
            <Home className="h-4 w-4" />
            <span>{dict.app.backToMenu}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              sfxEngine.playTap();
              onPlayAgain();
            }}
            className="tactile-control btn-bouncy flex h-11 items-center justify-center gap-1.5 border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] px-3 text-sm font-bold text-[var(--text-on-accent)]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>{dict.app.playAgain}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
