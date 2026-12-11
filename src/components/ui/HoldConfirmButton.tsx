import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Hand } from 'lucide-react';
import { triggerHaptic } from '../../audio/haptics';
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
  const lowMotion = useAppStore((s) => s.lowMotion);

  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);
  const [jitter, setJitter] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [armed, setArmed] = useState(false);
  const [tapLocked, setTapLocked] = useState(false);

  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);
  const lastTickBucketRef = useRef<number>(0);

  const cancelHold = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setHolding(false);
    setProgress(0);
    setJitter({ x: 0, y: 0 });
    lastTickBucketRef.current = 0;
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const triggerSuccess = useCallback(() => {
    cancelHold();
    setArmed(false);
    setJustCompleted(true);
    sfxEngine.playConfirmDone();
    triggerHaptic('confirm', lowMotion);
    window.setTimeout(() => setJustCompleted(false), 240);
    onConfirm();
  }, [cancelHold, lowMotion, onConfirm]);

  const startHold = () => {
    if (disabled || confirmMode !== 'hold') return;
    setHolding(true);
    startRef.current = performance.now();
    lastTickBucketRef.current = 0;
    sfxEngine.playTap();
    triggerHaptic('tap', lowMotion);

    const step = (now: number) => {
      const elapsed = now - startRef.current;
      const pct = Math.min(elapsed / HOLD_MS, 1);
      setProgress(pct);

      // Escalating micro-vibration & haptic/audio pulse as bar fills (20% -> 100%)
      if (!lowMotion && pct > 0.18) {
        const amp = 0.45 + (pct - 0.18) * 2.1;
        setJitter({
          x: (Math.random() * 2 - 1) * amp,
          y: (Math.random() * 2 - 1) * (amp * 0.55),
        });
      }

      const bucket = Math.floor(pct * 4);
      if (bucket > lastTickBucketRef.current && bucket < 4) {
        lastTickBucketRef.current = bucket;
        sfxEngine.playHoldTick(pct);
        triggerHaptic('holdTick', lowMotion);
      }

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
      triggerHaptic('tap', lowMotion);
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

  const transformStyle = holding
    ? `translate3d(${jitter.x.toFixed(2)}px, ${(1.5 + jitter.y).toFixed(2)}px, 0) scale(${(
        0.965 -
        progress * 0.015
      ).toFixed(4)})`
    : undefined;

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
        color: armed || progress > 0.55 ? 'var(--text-on-accent)' : 'var(--text-primary)',
        transform: transformStyle,
        boxShadow: holding ? '0px 0px 0px rgba(0,0,0,0)' : undefined,
      }}
      className={`tactile-control btn-bouncy relative flex h-11 w-full items-center justify-center gap-2 overflow-hidden border-2 px-4 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-45 sm:h-12 sm:text-base ${
        justCompleted ? 'anim-confirm-pop' : ''
      } ${className}`}
    >
      {confirmMode === 'hold' && (
        <span
          aria-hidden="true"
          style={{
            backgroundColor: accentVar,
            transform: `scaleX(${progress})`,
            transformOrigin: 'left center',
            opacity: holding ? 0.88 : 0,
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
