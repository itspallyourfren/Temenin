import { useEffect, useRef } from 'react';
import { RefreshCw } from 'lucide-react';
import { sfxEngine } from '../../audio/sfxEngine';
import { useI18n } from '../../content/i18n';
import { useAppStore } from '../../store/useAppStore';

interface RoundBreakViewProps {
  round: number;
  totalRounds: number;
  onDone: () => void;
  durationMs?: number;
}

export function RoundBreakView({
  round,
  totalRounds,
  onDone,
  durationMs = 2200,
}: RoundBreakViewProps) {
  const dict = useI18n();
  const lowMotion = useAppStore((s) => s.lowMotion);
  const doneRef = useRef(onDone);

  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const delay = lowMotion ? 900 : durationMs;
    const timer = window.setTimeout(() => {
      doneRef.current();
    }, delay);
    return () => window.clearTimeout(timer);
  }, [durationMs, lowMotion]);

  return (
    <button
      type="button"
      onClick={() => {
        sfxEngine.playTap();
        doneRef.current();
      }}
      className="anim-stage-pop mx-auto flex w-full max-w-md flex-col items-center text-center"
    >
      <div className="tactile-card w-full border-2 border-[var(--accent-warm)] p-6 sm:p-8">
        <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-[8px] border-2 border-[var(--border-ink)] bg-[var(--accent-warm)] text-[var(--text-on-accent)]">
          <RefreshCw className="h-5 w-5" />
        </div>

        <span className="tactile-chip inline-block border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono-num text-xs font-bold text-[var(--text-muted)]">
          {round} / {totalRounds}
        </span>

        <h2 className="mt-3 font-display text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl">
          {dict.common.roundBreakTitle} {round}
        </h2>

        <p className="mt-1.5 text-xs font-medium text-[var(--text-muted)] sm:text-sm">
          {dict.common.roundBreakSub}
        </p>

        <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-[var(--accent-primary)]">
          {dict.common.tapToSkip}
        </p>
      </div>
    </button>
  );
}
