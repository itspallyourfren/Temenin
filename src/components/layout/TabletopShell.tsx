import type { ReactNode } from 'react';
import { ArrowLeft, BookHeart, Globe, Maximize2, Minimize2, Settings } from 'lucide-react';
import { triggerHaptic } from '../../audio/haptics';
import { sfxEngine } from '../../audio/sfxEngine';
import { useI18n } from '../../content/i18n';
import { useFullscreen } from '../../hooks/useFullscreen';
import { useAppStore } from '../../store/useAppStore';

interface TabletopShellProps {
  title?: string;
  subtitle?: string;
  onBack?: () => void;
  onOpenSettings: () => void;
  onOpenCredits?: () => void;
  topExtra?: ReactNode;
  dock?: ReactNode;
  children: ReactNode;
}

export function TabletopShell({
  title,
  subtitle,
  onBack,
  onOpenSettings,
  onOpenCredits,
  topExtra,
  dock,
  children,
}: TabletopShellProps) {
  const dict = useI18n();
  const locale = useAppStore((s) => s.locale);
  const toggleLocale = useAppStore((s) => s.toggleLocale);
  const lowMotion = useAppStore((s) => s.lowMotion);
  const { isSupported: fullscreenSupported, isFullscreen, toggleFullscreen } = useFullscreen();
  const fullscreenLabel = isFullscreen ? dict.app.exitFullscreen : dict.app.enterFullscreen;

  return (
    <div className="pointer-events-none relative z-10 grid h-[100dvh] w-[100dvw] grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden px-3 py-2 sm:px-5 sm:py-3">
      {/* Minimal Clean Top Bar */}
      <header className="pointer-events-auto mx-auto flex w-full max-w-6xl items-center justify-between gap-2 pb-1">
        <div className="flex min-w-0 items-center gap-2">
          {onBack ? (
            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                triggerHaptic('tap', lowMotion);
                onBack();
              }}
              aria-label={dict.app.back}
              className="tactile-control btn-bouncy flex h-9 items-center gap-1.5 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{dict.app.back}</span>
            </button>
          ) : (
            <span className="tactile-control flex h-9 items-center border-2 border-[var(--border-strong)] bg-[var(--bg-surface)]/95 px-3 font-display text-base font-extrabold tracking-tight text-[var(--text-primary)] sm:text-lg">
              {dict.app.name}
            </span>
          )}

          {title && (
            <div className="tactile-control flex h-9 min-w-0 items-center gap-2 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)]/95 px-3">
              <h1 className="truncate font-display text-sm font-extrabold tracking-tight text-[var(--text-primary)] sm:text-base">
                {title}
              </h1>
              {subtitle && (
                <span className="hidden shrink-0 border-l-2 border-[var(--border-strong)] pl-2 text-xs font-bold text-[var(--text-muted)] md:inline">
                  {subtitle}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {topExtra}

          <button
            type="button"
            onClick={() => {
              sfxEngine.playTap();
              triggerHaptic('toggle', lowMotion);
              toggleLocale();
            }}
            aria-label="Toggle Language ID/EN"
            className="tactile-control btn-bouncy flex h-9 items-center gap-1 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 font-mono-num text-xs font-bold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{locale.toUpperCase()}</span>
          </button>

          {fullscreenSupported && (
            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                triggerHaptic('toggle', lowMotion);
                void toggleFullscreen();
              }}
              aria-label={fullscreenLabel}
              aria-pressed={isFullscreen}
              title={fullscreenLabel}
              className="tactile-control btn-bouncy flex h-9 w-9 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </button>
          )}

          {onOpenCredits && (
            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                triggerHaptic('tap', lowMotion);
                onOpenCredits();
              }}
              aria-label={dict.credits.title}
              className="tactile-control btn-bouncy flex h-9 w-9 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              <BookHeart className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              sfxEngine.playTap();
              triggerHaptic('tap', lowMotion);
              onOpenSettings();
            }}
            aria-label={dict.settings.title}
            className="tactile-control btn-bouncy flex h-9 w-9 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
          >
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Main Stage — pointer-events-none so empty space lets user click 3D tabletop objects! */}
      <main className="mx-auto flex min-h-0 w-full max-w-6xl flex-col justify-center overflow-hidden">
        {children}
      </main>

      {/* Bottom Action Dock */}
      {dock ? (
        <footer className="pointer-events-auto mx-auto w-full max-w-6xl pt-1.5">{dock}</footer>
      ) : (
        <div className="h-0" aria-hidden="true" />
      )}
    </div>
  );
}
