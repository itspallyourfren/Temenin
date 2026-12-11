import { useState } from 'react';
import {
  Compass,
  Crosshair,
  Download,
  EyeOff,
  Flame,
  Lock,
  MessageSquareText,
  Moon,
  Theater,
  Users,
} from 'lucide-react';
import { sfxEngine } from '../../audio/sfxEngine';
import { TabletopShell } from '../../components/layout/TabletopShell';
import { useI18n } from '../../content/i18n';
import { GAME_REGISTRY, type ActiveGameId, type GameDefinition } from '../games/registry';

interface MainMenuScreenProps {
  onSelectGame: (id: ActiveGameId) => void;
  onOpenSettings: () => void;
  onOpenCredits: () => void;
  canInstallPwa: boolean;
  onInstallPwa: () => void;
}

function GameIcon({ id }: { id: GameDefinition['id'] }) {
  switch (id) {
    case 'spill_or_thrill':
      return <Flame className="h-5 w-5 text-[var(--accent-primary)]" />;
    case 'gun_to_your_head':
      return <Crosshair className="h-5 w-5 text-[var(--accent-danger)]" />;
    case 'talkative':
      return <MessageSquareText className="h-5 w-5 text-[var(--accent-secondary)]" />;
    case 'quest_me':
      return <Compass className="h-5 w-5 text-[var(--accent-warm)]" />;
    case 'undercover':
      return <EyeOff className="h-4 w-4 text-[var(--text-muted)]" />;
    case 'werewolf':
      return <Moon className="h-4 w-4 text-[var(--text-muted)]" />;
    case 'charades':
      return <Theater className="h-4 w-4 text-[var(--text-muted)]" />;
  }
}

export function MainMenuScreen({
  onSelectGame,
  onOpenSettings,
  onOpenCredits,
  canInstallPwa,
  onInstallPwa,
}: MainMenuScreenProps) {
  const dict = useI18n();
  const [soonBanner, setSoonBanner] = useState<string | null>(null);

  const cardModes = GAME_REGISTRY.filter((g) => g.category === 'card');
  const partyModes = GAME_REGISTRY.filter((g) => g.category === 'party');

  return (
    <TabletopShell
      onOpenSettings={onOpenSettings}
      onOpenCredits={onOpenCredits}
      topExtra={
        canInstallPwa ? (
          <button
            type="button"
            onClick={() => {
              sfxEngine.playTap();
              onInstallPwa();
            }}
            className="tactile-control flex h-9 items-center gap-1.5 border-2 border-[var(--accent-secondary)] bg-[var(--bg-surface)] px-2.5 text-xs font-bold text-[var(--accent-secondary)]"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{dict.app.installPwa}</span>
          </button>
        ) : null
      }
      dock={
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {dict.app.partyModesLabel}
            </span>
            {soonBanner && (
              <span className="truncate text-[11px] font-semibold text-[var(--accent-warm)]">
                {soonBanner}
              </span>
            )}
          </div>
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
            {partyModes.map((game) => {
              const info = dict.games[game.i18nKey];
              return (
                <button
                  key={game.id}
                  type="button"
                  onClick={() => {
                    sfxEngine.playTap();
                    setSoonBanner(`${info.title}: ${dict.app.comingSoonHint}`);
                  }}
                  className="tactile-control flex items-center justify-between gap-2 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)]/95 px-2.5 py-2 text-left opacity-85 hover:border-[var(--accent-warm)]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <GameIcon id={game.id} />
                      <span className="truncate font-display text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                        {info.title}
                      </span>
                    </div>
                    <p className="hidden truncate text-[11px] text-[var(--text-muted)] sm:block">
                      {info.players}
                    </p>
                  </div>
                  <Lock className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                </button>
              );
            })}
          </div>
        </div>
      }
    >
      <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 py-1 sm:gap-3 sm:pb-2">
        {/* Hero Header */}
        <div className="short-landscape-hide mx-auto w-full max-w-2xl text-center">
          <p className="inline-block rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-muted)] sm:text-xs">
            {dict.app.tagline}
          </p>
        </div>

        {/* 4 Card Modes Grid */}
        <div className="w-full">
          <div className="short-landscape-hide mb-1 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {dict.app.cardModesLabel}
            </span>
          </div>
          <div className="menu-cards-grid grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
            {cardModes.map((game) => {
              const info = dict.games[game.i18nKey];
              const isSoon = game.status === 'coming_soon';
              return (
                <button
                  key={game.id}
                  type="button"
                  onClick={() => {
                    sfxEngine.playTap();
                    if (isSoon) {
                      setSoonBanner(`${info.title}: ${dict.app.comingSoonHint}`);
                    } else {
                      onSelectGame(game.id as ActiveGameId);
                    }
                  }}
                  className={`tactile-card group flex flex-col justify-between p-2.5 text-left transition-transform active:translate-y-0.5 sm:p-4 [@media(max-height:500px)]:p-2.5 ${
                    isSoon
                      ? 'opacity-85 hover:border-[var(--accent-warm)]'
                      : 'hover:-translate-y-0.5 hover:border-[var(--accent-primary)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-[6px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)]">
                        <GameIcon id={game.id} />
                      </div>
                      <span className="tactile-chip flex items-center gap-1 border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono-num text-[10px] font-bold text-[var(--text-muted)]">
                        <Users className="h-3 w-3" />
                        <span>{info.players}</span>
                      </span>
                    </div>

                    <h2 className="mt-2.5 font-display text-base font-extrabold text-[var(--text-primary)] sm:text-lg">
                      {info.title}
                    </h2>
                    <p className="mt-0.5 line-clamp-2 text-xs text-[var(--text-muted)]">
                      {info.sub}
                    </p>
                  </div>

                  {isSoon && (
                    <span className="tactile-chip mt-2 inline-flex w-fit items-center gap-1 border border-[var(--accent-warm)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] font-bold uppercase text-[var(--accent-warm)]">
                      <Lock className="h-3 w-3" />
                      {dict.app.comingSoon}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </TabletopShell>
  );
}
