interface CardConfirmOverlayProps {
  holding: boolean;
  progress: number;
  armed: boolean;
  accentVar: string;
}

/**
 * Tactile hold-fill & 2-tap armed visual indicator rendered inside playable cards
 * so pressing/holding the card directly gives clear tactile progress feedback.
 */
export function CardConfirmOverlay({
  holding,
  progress,
  armed,
  accentVar,
}: CardConfirmOverlayProps) {
  if (!holding && !armed) return null;

  return (
    <>
      {/* Subtle tint sweep across the card surface while holding */}
      <span
        aria-hidden="true"
        style={{
          backgroundColor: accentVar,
          transform: `scaleX(${armed ? 1 : progress})`,
          transformOrigin: 'left center',
          opacity: armed ? 0.14 : 0.18,
        }}
        className="pointer-events-none absolute inset-0"
      />
      {/* Crisp bottom progress edge bar */}
      <span
        aria-hidden="true"
        style={{
          backgroundColor: accentVar,
          transform: `scaleX(${armed ? 1 : progress})`,
          transformOrigin: 'left center',
        }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5"
      />
    </>
  );
}
