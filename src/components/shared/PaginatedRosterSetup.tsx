import { useEffect, useState } from 'react';
import { Dices, Minus, Plus, Shuffle } from 'lucide-react';
import { sfxEngine } from '../../audio/sfxEngine';
import { useI18n } from '../../content/i18n';
import {
  useAppStore,
  type FamilyRole,
  type RomanceStatus,
} from '../../store/useAppStore';

interface PaginatedRosterSetupProps {
  metaMode?: 'none' | 'romance' | 'family';
  minPlayers?: number;
  maxPlayers?: number;
  showRandomOrderToggle?: boolean;
}

function getPageSizeForViewport(hasMeta: boolean): number {
  if (typeof window === 'undefined') return 12;
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (w >= 1024 && h >= 660) return 20;
  if (h < 520) return hasMeta ? 6 : 8;
  if (w < 640) return 6;
  return 12;
}

export function PaginatedRosterSetup({
  metaMode = 'none',
  minPlayers = 2,
  maxPlayers = 20,
  showRandomOrderToggle = false,
}: PaginatedRosterSetupProps) {
  const dict = useI18n();
  const players = useAppStore((s) => s.players);
  const setPlayerCount = useAppStore((s) => s.setPlayerCount);
  const updatePlayer = useAppStore((s) => s.updatePlayer);
  const shufflePlayers = useAppStore((s) => s.shufflePlayers);
  const randomTurnOrder = useAppStore((s) => s.randomTurnOrder);
  const setRandomTurnOrder = useAppStore((s) => s.setRandomTurnOrder);

  useEffect(() => {
    if (players.length < minPlayers) {
      setPlayerCount(minPlayers);
    } else if (players.length > maxPlayers) {
      setPlayerCount(maxPlayers);
    }
  }, [maxPlayers, minPlayers, players.length, setPlayerCount]);

  const hasMeta = metaMode !== 'none';
  const [pageSize, setPageSize] = useState<number>(() => getPageSizeForViewport(hasMeta));
  const [page, setPage] = useState(0);

  useEffect(() => {
    const onResize = () => setPageSize(getPageSizeForViewport(hasMeta));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [hasMeta]);

  const totalPages = Math.max(1, Math.ceil(players.length / pageSize));
  const safePage = Math.min(page, totalPages - 1);
  const startIdx = safePage * pageSize;
  const visiblePlayers = players.slice(startIdx, startIdx + pageSize);

  return (
    <div className="flex min-h-0 flex-col gap-2">
      {/* Controls row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {dict.roster.playerCount}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Decrease players"
              disabled={players.length <= minPlayers}
              onClick={() => {
                sfxEngine.playTap();
                setPlayerCount(Math.max(minPlayers, players.length - 1));
              }}
              className="tactile-control flex h-8 w-8 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] disabled:opacity-40"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="tactile-chip min-w-[2.5rem] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2 py-1 text-center font-mono-num text-sm font-bold">
              {players.length}
            </span>
            <button
              type="button"
              aria-label="Increase players"
              disabled={players.length >= maxPlayers}
              onClick={() => {
                sfxEngine.playTap();
                setPlayerCount(Math.min(maxPlayers, players.length + 1));
              }}
              className="tactile-control flex h-8 w-8 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] disabled:opacity-40"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {totalPages > 1 && (
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    sfxEngine.playTap();
                    setPage(i);
                  }}
                  className={`tactile-chip h-8 min-w-[2rem] border-2 px-2 font-mono-num text-xs font-bold ${
                    safePage === i
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}

          {showRandomOrderToggle && (
            <button
              type="button"
              aria-pressed={randomTurnOrder}
              title={dict.roster.randomOrderHint}
              onClick={() => {
                sfxEngine.playTap();
                setRandomTurnOrder(!randomTurnOrder);
              }}
              className={`tactile-control flex h-8 items-center gap-1.5 border-2 px-2.5 text-xs font-semibold ${
                randomTurnOrder
                  ? 'border-[var(--border-ink)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]'
              }`}
            >
              <Dices className="h-3.5 w-3.5" />
              <span>{dict.roster.randomOrderLabel}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              sfxEngine.playTap();
              shufflePlayers();
            }}
            className="tactile-control flex h-8 items-center gap-1.5 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{dict.roster.shuffle}</span>
          </button>
        </div>
      </div>

      {/* Zero-Scroll Grid */}
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {visiblePlayers.map((player, localIdx) => {
          const globalIdx = startIdx + localIdx;
          return (
            <div
              key={player.id}
              className="flex flex-col gap-1 rounded-[6px] border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] p-1.5"
            >
              <div className="flex items-center gap-1.5">
                <span className="font-mono-num text-[11px] font-bold text-[var(--text-muted)]">
                  {String(globalIdx + 1).padStart(2, '0')}
                </span>
                <input
                  type="text"
                  maxLength={22}
                  value={player.name}
                  placeholder={`${dict.roster.placeholderPrefix} ${globalIdx + 1}`}
                  onChange={(e) => updatePlayer(globalIdx, { name: e.target.value })}
                  className="min-w-0 flex-1 bg-transparent text-xs font-semibold text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:outline-none sm:text-sm"
                />
              </div>

              {metaMode === 'romance' && (
                <select
                  aria-label={`${dict.roster.romanceStatusLabel} ${globalIdx + 1}`}
                  value={player.romanceStatus}
                  onChange={(e) =>
                    updatePlayer(globalIdx, { romanceStatus: e.target.value as RomanceStatus })
                  }
                  className="rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
                >
                  <option value="taken">{dict.roster.romanceTaken}</option>
                  <option value="single_with_ex">{dict.roster.romanceSingleWithEx}</option>
                  <option value="single_no_ex">{dict.roster.romanceSingleNoEx}</option>
                </select>
              )}

              {metaMode === 'family' && (
                <select
                  aria-label={`${dict.roster.familyRoleLabel} ${globalIdx + 1}`}
                  value={player.familyRole}
                  onChange={(e) =>
                    updatePlayer(globalIdx, { familyRole: e.target.value as FamilyRole })
                  }
                  className="rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
                >
                  <option value="child">{dict.roster.roleChild}</option>
                  <option value="father">{dict.roster.roleFather}</option>
                  <option value="mother">{dict.roster.roleMother}</option>
                  <option value="other">{dict.roster.roleOther}</option>
                </select>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
