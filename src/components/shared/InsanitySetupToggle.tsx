import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { triggerHaptic } from '../../audio/haptics';
import { sfxEngine } from '../../audio/sfxEngine';
import { useI18n } from '../../content/i18n';
import { useAppStore } from '../../store/useAppStore';
import { ModalFrame } from '../layout/ModalFrame';
import { TactileSwitch } from '../ui/TactileSwitch';

interface InsanitySetupToggleProps {
  enabled: boolean;
  onChange: (next: boolean) => void;
}

export function InsanitySetupToggle({ enabled, onChange }: InsanitySetupToggleProps) {
  const dict = useI18n();
  const lowMotion = useAppStore((s) => s.lowMotion);
  const [gateOpen, setGateOpen] = useState(false);

  return (
    <>
      <div className="flex items-center justify-between gap-3 rounded-[6px] border-2 border-[var(--accent-insanity)] bg-[var(--bg-subtle)] px-3 py-2">
        <div className="min-w-0">
          <div className="text-xs font-extrabold text-[var(--accent-insanity)] sm:text-sm">
            {dict.settings.insanityMode}
          </div>
          <div className="truncate text-[11px] text-[var(--text-muted)]">
            {dict.settings.insanityDesc}
          </div>
        </div>
        <TactileSwitch
          ariaLabel={dict.settings.insanityMode}
          checked={enabled}
          accentVar="var(--accent-insanity)"
          onChange={(next) => {
            if (!next) {
              onChange(false);
            } else {
              setGateOpen(true);
            }
          }}
        />
      </div>

      {gateOpen && (
        <ModalFrame
          title={dict.settings.insanityGateTitle}
          onClose={() => setGateOpen(false)}
          closeLabel={dict.settings.close}
        >
          <div className="flex flex-col gap-3 rounded-[8px] border-2 border-[var(--accent-insanity)] bg-[var(--bg-subtle)] p-4">
            <div className="flex items-center gap-2 text-[var(--accent-insanity)]">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              <h3 className="font-display text-base font-extrabold">
                {dict.settings.insanityGateTitle}
              </h3>
            </div>
            <p className="text-sm text-[var(--text-primary)]">{dict.settings.insanityGateBody}</p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  sfxEngine.playTap();
                  triggerHaptic('tap', lowMotion);
                  setGateOpen(false);
                }}
                className="tactile-control btn-bouncy border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-bold text-[var(--text-primary)]"
              >
                {dict.settings.insanityGateCancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  sfxEngine.playConfirmDone();
                  triggerHaptic('confirm', lowMotion);
                  onChange(true);
                  setGateOpen(false);
                }}
                className="tactile-control btn-bouncy border-2 border-[var(--border-ink)] bg-[var(--accent-insanity)] px-3 py-2 text-xs font-bold text-[var(--text-on-accent)]"
              >
                {dict.settings.insanityGateConfirm}
              </button>
            </div>
          </div>
        </ModalFrame>
      )}
    </>
  );
}
