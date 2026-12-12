import { Check, Hand } from 'lucide-react';
import { useI18n } from '../../content/i18n';
import { useConfirmGesture } from './useConfirmGesture';

interface HoldConfirmButtonProps {
  onConfirm: () => void;
  label?: string;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
  className?: string;
}

export function HoldConfirmButton({
  onConfirm,
  label,
  disabled = false,
  variant = 'primary',
  className = '',
}: HoldConfirmButtonProps) {
  const dict = useI18n();
  const { confirmMode, holding, progress, armed, justCompleted, transformStyle, bind } =
    useConfirmGesture({
      onConfirm,
      disabled,
      pressScale: 0.965,
    });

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
      {...bind}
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
