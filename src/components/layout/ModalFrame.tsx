import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { sfxEngine } from '../../audio/sfxEngine';

interface ModalFrameProps {
  title: string;
  onClose: () => void;
  closeLabel: string;
  children: ReactNode;
  maxWidthClass?: string;
}

export function ModalFrame({
  title,
  onClose,
  closeLabel,
  children,
  maxWidthClass = 'max-w-lg',
}: ModalFrameProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        sfxEngine.playTap();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const modal = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="pointer-events-auto fixed inset-0 z-[70] flex items-center justify-center bg-black/55 p-3 sm:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          sfxEngine.playTap();
          onClose();
        }
      }}
    >
      <div
        className={`anim-modal-in flex max-h-[88dvh] w-full ${maxWidthClass} flex-col overflow-hidden rounded-[12px] border-2 border-[var(--border-ink)] bg-[var(--bg-surface)] shadow-[6px_6px_0px_rgba(0,0,0,0.28)]`}
      >
        <div className="flex shrink-0 items-center justify-between border-b-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-4 py-3">
          <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">{title}</h2>
          <button
            type="button"
            onClick={() => {
              sfxEngine.playTap();
              onClose();
            }}
            aria-label={closeLabel}
            className="tactile-control btn-bouncy flex h-8 w-8 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-4">{children}</div>
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(modal, document.body);
  }
  return modal;
}
