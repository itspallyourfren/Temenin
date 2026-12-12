import { useCallback, useEffect, useRef, useState } from 'react';
import { triggerHaptic } from '../../audio/haptics';
import { sfxEngine } from '../../audio/sfxEngine';
import { useAppStore } from '../../store/useAppStore';

export const CONFIRM_HOLD_MS = 600;
export const DOUBLE_TAP_LOCK_MS = 260;

export interface UseConfirmGestureOptions {
  onConfirm: () => void;
  disabled?: boolean;
  /** Optional callback fired immediately on pointer-down (hold) or first tap (double_tap). */
  onEngage?: () => void;
  /** Subtle scale depth for press-in shrink feedback (buttons use 0.965, large cards use 0.985). */
  pressScale?: number;
  /** Reset key (e.g., active card id) to clear armed state cleanly across turns. */
  resetKey?: string | number | null;
  /** Optional external guard: when false, armed state is suppressed (e.g., another card is selected). */
  active?: boolean;
}

export function useConfirmGesture({
  onConfirm,
  disabled = false,
  onEngage,
  pressScale = 0.965,
  resetKey,
  active = true,
}: UseConfirmGestureOptions) {
  const confirmMode = useAppStore((s) => s.confirmMode);
  const lowMotion = useAppStore((s) => s.lowMotion);

  const effectiveKey = `${resetKey ?? ''}|${confirmMode}`;
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);
  const [jitter, setJitter] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [armedKey, setArmedKey] = useState<string | null>(null);

  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);
  const lastTickBucketRef = useRef<number>(0);
  const tapLockTimerRef = useRef<number | null>(null);
  const tapLockedRef = useRef(false);

  const armed = !disabled && active && confirmMode === 'double_tap' && armedKey === effectiveKey;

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
      if (tapLockTimerRef.current !== null) window.clearTimeout(tapLockTimerRef.current);
    };
  }, []);

  const triggerSuccess = useCallback(() => {
    cancelHold();
    setArmedKey(null);
    setJustCompleted(true);
    sfxEngine.playConfirmDone();
    triggerHaptic('confirm', lowMotion);
    window.setTimeout(() => setJustCompleted(false), 240);
    onConfirm();
  }, [cancelHold, lowMotion, onConfirm]);

  const startHold = useCallback(() => {
    if (disabled || confirmMode !== 'hold') return;
    onEngage?.();
    setHolding(true);
    startRef.current = performance.now();
    lastTickBucketRef.current = 0;
    sfxEngine.playTap();
    triggerHaptic('tap', lowMotion);

    const step = (now: number) => {
      const elapsed = now - startRef.current;
      const pct = Math.min(elapsed / CONFIRM_HOLD_MS, 1);
      setProgress(pct);

      // Escalating micro-vibration & haptic/audio pulse as bar fills (18% -> 100%)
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
  }, [confirmMode, disabled, lowMotion, onEngage, triggerSuccess]);

  const handleClick = useCallback(() => {
    if (disabled || confirmMode !== 'double_tap' || tapLockedRef.current) return;
    if (!armed) {
      onEngage?.();
      sfxEngine.playTap();
      triggerHaptic('tap', lowMotion);
      setArmedKey(effectiveKey);
      tapLockedRef.current = true;
      if (tapLockTimerRef.current !== null) window.clearTimeout(tapLockTimerRef.current);
      tapLockTimerRef.current = window.setTimeout(() => {
        tapLockedRef.current = false;
      }, DOUBLE_TAP_LOCK_MS);
      return;
    }
    triggerSuccess();
  }, [armed, confirmMode, disabled, effectiveKey, lowMotion, onEngage, triggerSuccess]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (disabled) return;
      if (e.key === ' ' || e.key === 'Enter') {
        if (confirmMode === 'hold' && !holding) {
          e.preventDefault();
          startHold();
        }
      }
    },
    [confirmMode, disabled, holding, startHold],
  );

  const handleKeyUp = useCallback(
    (e: React.KeyboardEvent) => {
      if (confirmMode === 'hold' && (e.key === ' ' || e.key === 'Enter')) {
        cancelHold();
      }
    },
    [cancelHold, confirmMode],
  );

  const activeHolding = !disabled && holding;
  const activeProgress = activeHolding ? progress : 0;
  const transformStyle = activeHolding
    ? `translate3d(${jitter.x.toFixed(2)}px, ${(1.5 + jitter.y).toFixed(2)}px, 0) scale(${(
        pressScale -
        activeProgress * 0.015
      ).toFixed(4)})`
    : undefined;

  return {
    confirmMode,
    holding: activeHolding,
    progress: activeProgress,
    armed,
    justCompleted,
    transformStyle,
    bind: {
      onPointerDown: startHold,
      onPointerUp: cancelHold,
      onPointerLeave: cancelHold,
      onPointerCancel: cancelHold,
      onClick: handleClick,
      onKeyDown: handleKeyDown,
      onKeyUp: handleKeyUp,
    },
  };
}
