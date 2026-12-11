import { UserCheck } from 'lucide-react';
import { sfxEngine } from '../../audio/sfxEngine';
import { useI18n } from '../../content/i18n';

interface TurnAnnounceViewProps {
  playerName: string;
  round: number;
  totalRounds: number;
  subtitle?: string;
  onReady: () => void;
}

export function TurnAnnounceView({
  playerName,
  round,
  totalRounds,
  subtitle,
  onReady,
}: TurnAnnounceViewProps) {
  const dict = useI18n();

  return (
    <div className="anim-card-in mx-auto flex w-full max-w-md flex-col items-center gap-4 text-center">
      <div className="tactile-card w-full p-5 sm:p-7">
        <span className="tactile-chip inline-block border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono-num text-xs font-bold text-[var(--text-muted)]">
          {dict.common.roundOf} {round} / {totalRounds}
        </span>

        <p className="mt-3 text-xs font-bold uppercase tracking-widest text-[var(--accent-warm)]">
          {dict.common.turnOf}
        </p>

        <h2 className="mt-1 break-words font-display text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl">
          {playerName}
        </h2>

        {subtitle && (
          <p className="mt-2 text-xs font-medium text-[var(--text-muted)] sm:text-sm">
            {subtitle}
          </p>
        )}

        <button
          type="button"
          onClick={() => {
            sfxEngine.playTap();
            onReady();
          }}
          className="tactile-control btn-bouncy mt-5 flex h-11 w-full items-center justify-center gap-2 border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] px-5 text-sm font-bold text-[var(--text-on-accent)] sm:text-base"
        >
          <UserCheck className="h-4 w-4" />
          <span>{dict.common.readyBtn}</span>
        </button>
      </div>
    </div>
  );
}
