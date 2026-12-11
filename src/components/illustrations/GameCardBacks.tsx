import type { GameId } from '../../features/games/registry';
import { VECTOR_CARD_ART } from './cardPaths';

interface TarotCardBackProps {
  gameId: GameId;
  numeral: string;
  title: string;
  accentVar: string;
  locked?: boolean;
  className?: string;
}

export function TarotCardBack({
  gameId,
  numeral,
  title,
  accentVar,
  locked = false,
  className = '',
}: TarotCardBackProps) {
  const art = VECTOR_CARD_ART[gameId];

  return (
    <div
      className={`relative flex aspect-[5/7] w-full flex-col justify-between overflow-hidden rounded-[10px] border-[3px] border-[var(--border-ink)] bg-[var(--bg-surface)] p-2.5 shadow-[5px_5px_0px_rgba(43,34,29,0.22)] select-none sm:p-3 ${className}`}
    >
      {/* Top Tarot Numeral */}
      <div className="flex items-center justify-center">
        <span className="font-mono-num text-xs font-extrabold tracking-widest text-[var(--border-ink)] sm:text-sm">
          {numeral}
        </span>
      </div>

      {/* Centered 2-Color Vectorized Nano Banana Tarot Artwork */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-1 py-1">
        {art && (
          <svg
            viewBox="0 0 240 240"
            role="img"
            aria-label={title}
            className="h-full w-full max-h-[185px] max-w-[185px]"
          >
            <path
              d={art.accent}
              fill={accentVar}
              fillRule="evenodd"
              opacity={locked ? 0.65 : 0.92}
            />
            <path
              d={art.ink}
              fill="var(--border-ink)"
              fillRule="evenodd"
              opacity={locked ? 0.72 : 1}
            />
          </svg>
        )}
      </div>

      {/* Bottom Tarot Title Banner */}
      <div className="border-t-2 border-[var(--border-ink)]/20 pt-1.5 text-center">
        <div className="truncate font-display text-xs font-extrabold uppercase tracking-wider text-[var(--border-ink)] sm:text-sm">
          {title}
        </div>
      </div>
    </div>
  );
}
