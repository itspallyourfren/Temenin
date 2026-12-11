import type { ReactNode } from 'react';
import { ArrowLeft, BookHeart, Globe, Settings } from 'lucide-react';
import { sfxEngine } from '../../audio/sfxEngine';
import { useI18n } from '../../content/i18n';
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
  const insanityEnabled = useAppStore((s) => s.insanityEnabled);

  return (
    <div className="relative z-10 grid h-[100dvh] w-[100dvw] grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden px-3 py-2 sm:px-5 sm:py-3">
      {/* Top Bar */}
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 pb-1.5">
        <div className="flex min-w-0 items-center gap-2">
          {onBack ? (
            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                onBack();
              }}
              aria-label={dict.app.back}
              className="tactile-control flex h-9 items-center gap-1.5 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{dict.app.back}</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="tactile-chip border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] px-2 py-0.5 font-display text-sm font-bold tracking-tight text-[var(--text-on-accent)]">
                {dict.app.name}
              </span>
            </div>
          )}

          {title && (
            <div className="min-w-0">
              <h1 className="truncate font-display text-base font-bold text-[var(--text-primary)] sm:text-lg">
                {title}
              </h1>
              {subtitle && (
                <p className="hidden truncate text-xs text-[var(--text-muted)] sm:block">
                  {subtitle}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {topExtra}

          {insanityEnabled && (
            <span className="tactile-chip cb-pattern-hatch border-2 border-[var(--accent-insanity)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono-num text-[11px] font-bold text-[var(--accent-insanity)]">
              {dict.app.insanityBadge}
            </span>
          )}

          <button
            type="button"
            onClick={() => {
              sfxEngine.playTap();
              toggleLocale();
            }}
            aria-label="Toggle Language ID/EN"
            className="tactile-control flex h-9 items-center gap-1 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 font-mono-num text-xs font-bold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{locale.toUpperCase()}</span>
          </button>

          {onOpenCredits && (
            <button
              type="button"
              onClick={() => {
                sfxEngine.playTap();
                onOpenCredits();
              }}
              aria-label={dict.credits.title}
              className="tactile-control flex h-9 w-9 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              <BookHeart className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              sfxEngine.playTap();
              onOpenSettings();
            }}
            aria-label={dict.settings.title}
            className="tactile-control flex h-9 w-9 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
          >
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Main Stage */}
      <main className="mx-auto flex min-h-0 w-full max-w-6xl flex-col justify-center overflow-hidden">
        {children}
      </main>

      {/* Bottom Action Dock */}
      {dock ? (
        <footer className="mx-auto w-full max-w-6xl pt-1.5">{dock}</footer>
      ) : (
        <div className="h-0" aria-hidden="true" />
      )}
    </div>
  );
}
