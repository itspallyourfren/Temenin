import { triggerHaptic } from '../../audio/haptics';
import { sfxEngine } from '../../audio/sfxEngine';
import { useAppStore } from '../../store/useAppStore';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedSliderProps<T extends string> {
  value: T;
  options: readonly SegmentedOption<T>[];
  onChange: (next: T) => void;
  ariaLabel: string;
}

export function SegmentedSlider<T extends string>({
  value,
  options,
  onChange,
  ariaLabel,
}: SegmentedSliderProps<T>) {
  const lowMotion = useAppStore((s) => s.lowMotion);
  const activeIndex = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  );
  const pct = 100 / options.length;

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className="relative grid rounded-[6px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] p-0.5"
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {/* Gliding active thumb */}
      <span
        aria-hidden="true"
        style={{
          width: `calc(${pct}% - 4px)`,
          transform: `translate3d(calc(${activeIndex * 100}% + ${activeIndex * 4}px), 0, 0)`,
        }}
        className="pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 rounded-[4px] border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] transition-transform duration-200 ease-out"
      />

      {options.map((opt) => {
        const isActive = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => {
              if (opt.value === value) return;
              sfxEngine.playTap();
              triggerHaptic('toggle', lowMotion);
              onChange(opt.value);
            }}
            className={`relative z-10 truncate px-2.5 py-1.5 text-center text-xs font-bold transition-colors ${
              isActive ? 'text-[var(--text-on-accent)]' : 'text-[var(--text-primary)]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
