import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Hand } from 'lucide-react';
import { sfxEngine } from '../../audio/sfxEngine';
import { useI18n } from '../../content/i18n';
import { useAppStore } from '../../store/useAppStore';

interface HoldConfirmButtonProps {
  onConfirm: () => void;
  label?: string;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
  className?: string;
}

const HOLD_MS = 600;

export function HoldConfirmButton({
  onConfirm,
  label,
  disabled = false,
  variant = 'primary',
  className = '',
}: HoldConfirmButtonProps) {
  const dict = useI18n();
  const confirmMode = useAppStore((s) => s.confirmMode);

  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [armed, setArmed] = useState(false);
  const [tapLocked, setTapLocked] = useState(false);

  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);
  const completedRef = useRef(false);

  const cancelHold = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setHolding(false);
    setProgress(0);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const triggerSuccess = useCallback(() => {
    completedRef.current = true;
    cancelHold();
    setArmed(false);
    sfxEngine.playConfirmDone();
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(15);
    }
    onConfirm();
  }, [cancelHold, onConfirm]);

  const startHold = () => {
    if (disabled || confirmMode !== 'hold') return;
    completedRef.current = false;
    setHolding(true);
    startRef.current = performance.now();

    const step = (now: number) => {
      const elapsed = now - startRef.current;
      const pct = Math.min(elapsed / HOLD_MS, 1);
      setProgress(pct);
      if (pct >= 1) {
        triggerSuccess();
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
  };

  const handleClick = () => {
    if (disabled || confirmMode !== 'double_tap' || tapLocked) return;
    if (!armed) {
      sfxEngine.playTap();
      setArmed(true);
      setTapLocked(true);
      window.setTimeout(() => setTapLocked(false), 260);
      return;
    }
    triggerSuccess();
  };

  const accentVar =
    variant === 'danger'
      ? 'var(--accent-danger)'
      : variant === 'secondary'
        ? 'var(--accent-secondary)'
        : 'var(--accent-primary)';

  const displayText =
    confirmMode === 'hold'
      ? holding
        ? dict.confirm.holding
        : (label ?? dict.confirm.holdHint)
      : armed
        ? dict.confirm.tapConfirm
        : (label ?? dict.confirm.tapFirst);

  return (
    <button
      type="button"
      disabled={disabled}
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          if (confirmMode === 'hold' && !holding) {
            e.preventDefault();
            startHold();
          }
        }
      }}
      onKeyUp={(e) => {
        if (confirmMode === 'hold' && (e.key === ' ' || e.key === 'Enter')) {
          cancelHold();
        }
      }}
      style={{
        borderColor: accentVar,
        backgroundColor: armed ? accentVar : 'var(--bg-surface)',
        color: armed ? 'var(--text-on-accent)' : 'var(--text-primary)',
      }}
      className={`tactile-control relative flex h-11 w-full items-center justify-center gap-2 overflow-hidden border-2 px-4 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-45 sm:h-12 sm:text-base ${className}`}
    >
      {confirmMode === 'hold' && (
        <span
          aria-hidden="true"
          style={{
            backgroundColor: accentVar,
            transform: `scaleX(${progress})`,
            transformOrigin: 'left center',
            opacity: 0.25,
          }}
          className="pointer-events-none absolute inset-0"
        />
      )}
      {confirmMode === 'hold' ? (
        <Hand className="relative z-10 h-4 w-4 shrink-0" />
      ) : (
        <Check className="relative z-10 h-4 w-4 shrink-0" />
      )}
      <span className="relative z-10 truncate">{displayText}</span>
    </button>
  );
}
