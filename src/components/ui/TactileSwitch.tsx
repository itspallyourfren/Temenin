import { triggerHaptic } from '../../audio/haptics';
import { sfxEngine } from '../../audio/sfxEngine';
import { useAppStore } from '../../store/useAppStore';

interface TactileSwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  accentVar?: string;
}

export function TactileSwitch({
  checked,
  onChange,
  ariaLabel,
  accentVar = 'var(--accent-primary)',
}: TactileSwitchProps) {
  const lowMotion = useAppStore((s) => s.lowMotion);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => {
        sfxEngine.playTap();
        triggerHaptic('toggle', lowMotion);
        onChange(!checked);
      }}
      style={{
        backgroundColor: checked ? accentVar : 'var(--bg-subtle)',
        borderColor: checked ? 'var(--border-ink)' : 'var(--border-strong)',
      }}
      className="btn-bouncy relative flex h-8 w-14 shrink-0 items-center rounded-[6px] border-2 p-0.5 transition-colors"
    >
      <span
        aria-hidden="true"
        style={{
          transform: checked ? 'translate3d(22px, 0, 0)' : 'translate3d(0px, 0, 0)',
        }}
        className="h-6 w-6 rounded-[4px] border-2 border-[var(--border-ink)] bg-[var(--bg-surface)] shadow-[1px_1px_0px_rgba(0,0,0,0.2)] transition-transform duration-200 ease-out"
      />
    </button>
  );
}
