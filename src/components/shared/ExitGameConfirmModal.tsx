import { LogOut, Play } from 'lucide-react';
import { triggerHaptic } from '../../audio/haptics';
import { sfxEngine } from '../../audio/sfxEngine';
import { useI18n } from '../../content/i18n';
import { useAppStore } from '../../store/useAppStore';
import { ModalFrame } from '../layout/ModalFrame';

interface ExitGameConfirmModalProps {
  onStay: () => void;
  onConfirmExit: () => void;
}

export function ExitGameConfirmModal({
  onStay,
  onConfirmExit,
}: ExitGameConfirmModalProps) {
  const dict = useI18n();
  const lowMotion = useAppStore((s) => s.lowMotion);

  return (
    <ModalFrame
      title={dict.exitGuard.title}
      onClose={onStay}
      closeLabel={dict.settings.close}
      maxWidthClass="max-w-sm"
    >
      <div className="flex flex-col gap-4">
        <p className="text-sm leading-relaxed text-[var(--text-primary)]">
          {dict.exitGuard.body}
        </p>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          {/* Primary Safe Action (Default Focus) */}
          <button
            type="button"
            autoFocus
            onClick={() => {
              sfxEngine.playTap();
              triggerHaptic('tap', lowMotion);
              onStay();
            }}
            className="tactile-control btn-bouncy flex h-11 items-center justify-center gap-1.5 border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] px-3 text-xs font-extrabold text-[var(--text-on-accent)] sm:text-sm"
          >
            <Play className="h-4 w-4 shrink-0" />
            <span>{dict.exitGuard.stayBtn}</span>
          </button>

          {/* Destructive Action */}
          <button
            type="button"
            onClick={() => {
              sfxEngine.playTap();
              triggerHaptic('blocked', lowMotion);
              onConfirmExit();
            }}
            className="tactile-control btn-bouncy flex h-11 items-center justify-center gap-1.5 border-2 border-[var(--accent-danger)] bg-[var(--bg-subtle)] px-3 text-xs font-extrabold text-[var(--accent-danger)] hover:bg-[var(--accent-danger)] hover:text-[var(--text-on-accent)] sm:text-sm"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            <span>{dict.exitGuard.leaveBtn}</span>
          </button>
        </div>
      </div>
    </ModalFrame>
  );
}
