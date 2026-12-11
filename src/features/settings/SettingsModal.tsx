import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { sfxEngine } from '../../audio/sfxEngine';
import { ModalFrame } from '../../components/layout/ModalFrame';
import { useI18n } from '../../content/i18n';
import {
  useAppStore,
  type ConfirmMode,
  type GraphicsTier,
  type ReadabilityScale,
} from '../../store/useAppStore';

interface SettingsModalProps {
  onClose: () => void;
}

export function SettingsModal({ onClose }: SettingsModalProps) {
  const dict = useI18n();
  const state = useAppStore();
  const [showInsanityGate, setShowInsanityGate] = useState(false);

  const optionBtn = (active: boolean, onClick: () => void, label: string) => (
    <button
      type="button"
      onClick={() => {
        sfxEngine.playTap();
        onClick();
      }}
      className={`tactile-control border-2 px-3 py-1.5 text-xs font-bold transition-colors ${
        active
          ? 'border-[var(--border-ink)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
          : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]'
      }`}
    >
      {label}
    </button>
  );

  return (
    <ModalFrame title={dict.settings.title} onClose={onClose} closeLabel={dict.settings.close}>
      {showInsanityGate ? (
        <div className="flex flex-col gap-3 rounded-[8px] border-2 border-[var(--accent-insanity)] bg-[var(--bg-subtle)] p-4">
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
                setShowInsanityGate(false);
              }}
              className="tactile-control border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-bold text-[var(--text-primary)]"
            >
              {dict.settings.insanityGateCancel}
            </button>
            <button
              type="button"
              onClick={() => {
                sfxEngine.playConfirmDone();
                state.setInsanityEnabled(true);
                setShowInsanityGate(false);
              }}
              className="tactile-control border-2 border-[var(--border-ink)] bg-[var(--accent-insanity)] px-3 py-2 text-xs font-bold text-[var(--text-on-accent)]"
            >
              {dict.settings.insanityGateConfirm}
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {/* Language */}
          <section className="flex items-center justify-between gap-3">
            <span className="text-sm font-bold text-[var(--text-primary)]">{dict.settings.language}</span>
            <div className="flex gap-1.5">
              {optionBtn(state.locale === 'id', () => state.setLocale('id'), 'Indonesia')}
              {optionBtn(state.locale === 'en', () => state.setLocale('en'), 'English')}
            </div>
          </section>

          {/* Theme */}
          <section className="flex items-center justify-between gap-3">
            <span className="text-sm font-bold text-[var(--text-primary)]">{dict.settings.theme}</span>
            <div className="flex gap-1.5">
              {optionBtn(state.theme === 'light', () => state.setTheme('light'), dict.settings.themeLight)}
              {optionBtn(state.theme === 'dark', () => state.setTheme('dark'), dict.settings.themeDark)}
            </div>
          </section>

          {/* Color-blind */}
          <section className="flex items-center justify-between gap-3">
            <span className="text-sm font-bold text-[var(--text-primary)]">{dict.settings.colorBlind}</span>
            <div className="flex gap-1.5">
              {optionBtn(!state.colorBlind, () => state.setColorBlind(false), dict.settings.off)}
              {optionBtn(state.colorBlind, () => state.setColorBlind(true), dict.settings.on)}
            </div>
          </section>

          {/* Readability */}
          <section className="flex flex-col gap-1.5">
            <span className="text-sm font-bold text-[var(--text-primary)]">{dict.settings.readability}</span>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  ['standard', dict.settings.readabilityStandard],
                  ['large', dict.settings.readabilityLarge],
                  ['xlarge', dict.settings.readabilityXLarge],
                ] as [ReadabilityScale, string][]
              ).map(([val, lbl]) => optionBtn(state.readability === val, () => state.setReadability(val), lbl))}
            </div>
          </section>

          {/* Low Motion */}
          <section className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-[var(--text-primary)]">{dict.settings.lowMotion}</div>
              <div className="text-xs text-[var(--text-muted)]">{dict.settings.lowMotionHint}</div>
            </div>
            <div className="flex shrink-0 gap-1.5">
              {optionBtn(!state.lowMotion, () => state.setLowMotion(false), dict.settings.off)}
              {optionBtn(state.lowMotion, () => state.setLowMotion(true), dict.settings.on)}
            </div>
          </section>

          {/* Graphics Tier */}
          <section className="flex flex-col gap-1.5">
            <span className="text-sm font-bold text-[var(--text-primary)]">{dict.settings.graphicsTier}</span>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  ['full', dict.settings.graphicsFull],
                  ['lite', dict.settings.graphicsLite],
                  ['2d', dict.settings.graphics2d],
                ] as [GraphicsTier, string][]
              ).map(([val, lbl]) => optionBtn(state.graphicsTier === val, () => state.setGraphicsTier(val), lbl))}
            </div>
          </section>

          {/* Confirm Mode */}
          <section className="flex items-center justify-between gap-3">
            <span className="text-sm font-bold text-[var(--text-primary)]">{dict.settings.confirmMode}</span>
            <div className="flex gap-1.5">
              {(
                [
                  ['hold', dict.settings.confirmHold],
                  ['double_tap', dict.settings.confirmDoubleTap],
                ] as [ConfirmMode, string][]
              ).map(([val, lbl]) => optionBtn(state.confirmMode === val, () => state.setConfirmMode(val), lbl))}
            </div>
          </section>

          {/* SFX */}
          <section className="flex items-center justify-between gap-3">
            <span className="text-sm font-bold text-[var(--text-primary)]">{dict.settings.sfx}</span>
            <div className="flex gap-1.5">
              {optionBtn(!state.sfxEnabled, () => state.setSfxEnabled(false), dict.settings.off)}
              {optionBtn(state.sfxEnabled, () => state.setSfxEnabled(true), dict.settings.on)}
            </div>
          </section>

          {/* Insanity Mode */}
          <section className="flex items-center justify-between gap-3 rounded-[8px] border-2 border-[var(--accent-insanity)] bg-[var(--bg-subtle)] p-3">
            <div>
              <div className="text-sm font-extrabold text-[var(--accent-insanity)]">
                {dict.settings.insanityMode}
              </div>
              <div className="text-xs text-[var(--text-muted)]">{dict.settings.insanityDesc}</div>
            </div>
            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                if (state.insanityEnabled) {
                  state.setInsanityEnabled(false);
                } else {
                  setShowInsanityGate(true);
                }
              }}
              className={`tactile-control shrink-0 border-2 px-3 py-1.5 text-xs font-bold ${
                state.insanityEnabled
                  ? 'border-[var(--border-ink)] bg-[var(--accent-insanity)] text-[var(--text-on-accent)]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
              }`}
            >
              {state.insanityEnabled ? dict.settings.on : dict.settings.off}
            </button>
          </section>
        </div>
      )}
    </ModalFrame>
  );
}
