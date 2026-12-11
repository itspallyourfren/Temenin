import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { triggerHaptic } from '../../audio/haptics';
import { sfxEngine } from '../../audio/sfxEngine';
import { ModalFrame } from '../../components/layout/ModalFrame';
import { SegmentedSlider } from '../../components/ui/SegmentedSlider';
import { TactileSwitch } from '../../components/ui/TactileSwitch';
import { useI18n } from '../../content/i18n';
import {
  useAppStore,
  type ConfirmMode,
  type GraphicsTier,
  type Locale,
  type ReadabilityScale,
  type ThemeMode,
} from '../../store/useAppStore';

interface SettingsModalProps {
  onClose: () => void;
}

export function SettingsModal({ onClose }: SettingsModalProps) {
  const dict = useI18n();
  const state = useAppStore();
  const [showInsanityGate, setShowInsanityGate] = useState(false);

  return (
    <ModalFrame title={dict.settings.title} onClose={onClose} closeLabel={dict.settings.close}>
      {showInsanityGate ? (
        <div className="anim-stage-pop flex flex-col gap-3 rounded-[8px] border-2 border-[var(--accent-insanity)] bg-[var(--bg-subtle)] p-4">
          <div className="flex items-center gap-2 text-[var(--accent-insanity)]">
            <AlertTriangle className="h-5 w-5 shrink-0" />
            <h3 className="font-display text-base font-extrabold">{dict.settings.insanityGateTitle}</h3>
          </div>
          <p className="text-sm text-[var(--text-primary)]">{dict.settings.insanityGateBody}</p>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                triggerHaptic('tap', state.lowMotion);
                setShowInsanityGate(false);
              }}
              className="tactile-control btn-bouncy border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-bold text-[var(--text-primary)]"
            >
              {dict.settings.insanityGateCancel}
            </button>
            <button
              type="button"
              onClick={() => {
                sfxEngine.playConfirmDone();
                triggerHaptic('confirm', state.lowMotion);
                state.setInsanityEnabled(true);
                setShowInsanityGate(false);
              }}
              className="tactile-control btn-bouncy border-2 border-[var(--border-ink)] bg-[var(--accent-insanity)] px-3 py-2 text-xs font-bold text-[var(--text-on-accent)]"
            >
              {dict.settings.insanityGateConfirm}
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {/* Language */}
          <section className="flex flex-col gap-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {dict.settings.language}
            </span>
            <SegmentedSlider<Locale>
              ariaLabel={dict.settings.language}
              value={state.locale}
              onChange={(v) => state.setLocale(v)}
              options={[
                { value: 'id', label: 'Indonesia' },
                { value: 'en', label: 'English' },
              ]}
            />
          </section>

          {/* Theme */}
          <section className="flex flex-col gap-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {dict.settings.theme}
            </span>
            <SegmentedSlider<ThemeMode>
              ariaLabel={dict.settings.theme}
              value={state.theme}
              onChange={(v) => state.setTheme(v)}
              options={[
                { value: 'light', label: dict.settings.themeLight },
                { value: 'dark', label: dict.settings.themeDark },
              ]}
            />
          </section>

          {/* Readability */}
          <section className="flex flex-col gap-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {dict.settings.readability}
            </span>
            <SegmentedSlider<ReadabilityScale>
              ariaLabel={dict.settings.readability}
              value={state.readability}
              onChange={(v) => state.setReadability(v)}
              options={[
                { value: 'standard', label: dict.settings.readabilityStandard },
                { value: 'large', label: dict.settings.readabilityLarge },
                { value: 'xlarge', label: dict.settings.readabilityXLarge },
              ]}
            />
          </section>

          {/* Graphics Tier */}
          <section className="flex flex-col gap-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {dict.settings.graphicsTier}
            </span>
            <SegmentedSlider<GraphicsTier>
              ariaLabel={dict.settings.graphicsTier}
              value={state.graphicsTier}
              onChange={(v) => state.setGraphicsTier(v)}
              options={[
                { value: 'full', label: dict.settings.graphicsFull },
                { value: 'lite', label: dict.settings.graphicsLite },
                { value: '2d', label: dict.settings.graphics2d },
              ]}
            />
          </section>

          {/* Confirm Mode */}
          <section className="flex flex-col gap-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {dict.settings.confirmMode}
            </span>
            <SegmentedSlider<ConfirmMode>
              ariaLabel={dict.settings.confirmMode}
              value={state.confirmMode}
              onChange={(v) => state.setConfirmMode(v)}
              options={[
                { value: 'hold', label: dict.settings.confirmHold },
                { value: 'double_tap', label: dict.settings.confirmDoubleTap },
              ]}
            />
          </section>

          {/* Sliding Switches */}
          <div className="flex flex-col gap-3 border-t-2 border-[var(--border-strong)] pt-3">
            <section className="flex items-center justify-between gap-3">
              <span className="text-sm font-bold text-[var(--text-primary)]">
                {dict.settings.colorBlind}
              </span>
              <TactileSwitch
                ariaLabel={dict.settings.colorBlind}
                checked={state.colorBlind}
                onChange={(v) => state.setColorBlind(v)}
              />
            </section>

            <section className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-bold text-[var(--text-primary)]">
                  {dict.settings.lowMotion}
                </div>
                <div className="text-xs text-[var(--text-muted)]">{dict.settings.lowMotionHint}</div>
              </div>
              <TactileSwitch
                ariaLabel={dict.settings.lowMotion}
                checked={state.lowMotion}
                onChange={(v) => state.setLowMotion(v)}
              />
            </section>

            <section className="flex items-center justify-between gap-3">
              <span className="text-sm font-bold text-[var(--text-primary)]">{dict.settings.sfx}</span>
              <TactileSwitch
                ariaLabel={dict.settings.sfx}
                checked={state.sfxEnabled}
                onChange={(v) => state.setSfxEnabled(v)}
              />
            </section>
          </div>

          {/* Insanity Mode */}
          <section className="flex items-center justify-between gap-3 rounded-[8px] border-2 border-[var(--accent-insanity)] bg-[var(--bg-subtle)] p-3">
            <div>
              <div className="text-sm font-extrabold text-[var(--accent-insanity)]">
                {dict.settings.insanityMode}
              </div>
              <div className="text-xs text-[var(--text-muted)]">{dict.settings.insanityDesc}</div>
            </div>
            <TactileSwitch
              ariaLabel={dict.settings.insanityMode}
              checked={state.insanityEnabled}
              accentVar="var(--accent-insanity)"
              onChange={(next) => {
                if (!next) {
                  state.setInsanityEnabled(false);
                } else {
                  setShowInsanityGate(true);
                }
              }}
            />
          </section>
        </div>
      )}
    </ModalFrame>
  );
}
