import { ModalFrame } from '../../components/layout/ModalFrame';
import { SegmentedSlider } from '../../components/ui/SegmentedSlider';
import { TactileSwitch } from '../../components/ui/TactileSwitch';
import { useI18n } from '../../content/i18n';
import {
  useAppStore,
  type ConfirmMode,
  type Locale,
  type ReadabilityScale,
} from '../../store/useAppStore';

interface SettingsModalProps {
  onClose: () => void;
}

export function SettingsModal({ onClose }: SettingsModalProps) {
  const dict = useI18n();
  const state = useAppStore();

  return (
    <ModalFrame title={dict.settings.title} onClose={onClose} closeLabel={dict.settings.close}>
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

          {/* Text Size */}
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
              <div>
                <div className="text-sm font-bold text-[var(--text-primary)]">
                  {dict.settings.lowGraphics}
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  {dict.settings.lowGraphicsHint}
                </div>
              </div>
              <TactileSwitch
                ariaLabel={dict.settings.lowGraphics}
                checked={state.graphicsTier === '2d'}
                onChange={(isLow) => state.setGraphicsTier(isLow ? '2d' : 'lite')}
              />
            </section>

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
      </div>
    </ModalFrame>
  );
}
