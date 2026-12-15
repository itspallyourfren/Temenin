export type HapticPattern =
  | 'tap'
  | 'toggle'
  | 'holdTick'
  | 'confirm'
  | 'blocked'
  | 'deal'
  | 'revolver'
  | 'tick'
  | 'alarm';

const PATTERNS: Record<HapticPattern, number | number[]> = {
  tap: 10,
  toggle: [8, 22, 12],
  holdTick: 7,
  confirm: [14, 28, 18],
  blocked: [22, 32, 22],
  deal: 12,
  revolver: [12, 38, 28],
  tick: 12,
  alarm: [120, 80, 120, 80, 220],
};

export function triggerHaptic(pattern: HapticPattern, lowMotion = false): void {
  if (lowMotion) return;
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;
  try {
    navigator.vibrate(PATTERNS[pattern]);
  } catch {
    // Safely ignore unsupported environments
  }
}
