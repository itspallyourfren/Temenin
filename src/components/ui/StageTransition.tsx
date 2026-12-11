import type { ReactNode } from 'react';

interface StageTransitionProps {
  transitionKey: string;
  variant?: 'slide' | 'pop' | 'card';
  exiting?: boolean;
  className?: string;
  children: ReactNode;
}

export function StageTransition({
  transitionKey,
  variant = 'slide',
  exiting = false,
  className = '',
  children,
}: StageTransitionProps) {
  const animClass = exiting
    ? 'anim-card-out'
    : variant === 'pop'
      ? 'anim-stage-pop'
      : variant === 'card'
        ? 'anim-card-in'
        : 'anim-stage-slide';

  return (
    <div key={transitionKey} className={`${animClass} ${className}`}>
      {children}
    </div>
  );
}
