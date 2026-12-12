import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { ActiveGameId } from '../features/games/registry';

export type Locale = 'id' | 'en';
export type ThemeMode = 'light';
export type ReadabilityScale = 'standard' | 'large' | 'xlarge';
export type GraphicsTier = 'lite' | '2d';
export type ConfirmMode = 'hold' | 'double_tap';

export type RomanceStatus = 'taken' | 'single_with_ex' | 'single_no_ex';
export type FamilyRole = 'child' | 'father' | 'mother' | 'other';

export interface PlayerEntry {
  id: string;
  name: string;
  romanceStatus: RomanceStatus;
  familyRole: FamilyRole;
}

export interface SettingsState {
  locale: Locale;
  theme: ThemeMode;
  colorBlind: boolean;
  readability: ReadabilityScale;
  lowMotion: boolean;
  graphicsTier: GraphicsTier;
  confirmMode: ConfirmMode;
  sfxEnabled: boolean;
  insanityEnabled: boolean;
}

interface AppStoreState extends SettingsState {
  activeGame: ActiveGameId | null;
  players: PlayerEntry[];
  setActiveGame: (game: ActiveGameId | null) => void;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  setColorBlind: (enabled: boolean) => void;
  setReadability: (scale: ReadabilityScale) => void;
  setLowMotion: (enabled: boolean) => void;
  setGraphicsTier: (tier: GraphicsTier) => void;
  setConfirmMode: (mode: ConfirmMode) => void;
  setSfxEnabled: (enabled: boolean) => void;
  setInsanityEnabled: (enabled: boolean) => void;

  setPlayerCount: (count: number) => void;
  updatePlayer: (index: number, patch: Partial<PlayerEntry>) => void;
  shufflePlayers: () => void;
}

const detectReducedMotion = (): boolean => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const createDefaultPlayers = (count: number): PlayerEntry[] =>
  Array.from({ length: count }, (_, idx) => ({
    id: `p-${idx + 1}`,
    name: '',
    romanceStatus: 'single_with_ex',
    familyRole: 'child',
  }));

export const useAppStore = create<AppStoreState>()(
  persist(
    (set) => ({
      activeGame: null,
      locale: 'id',
      theme: 'light',
      colorBlind: false,
      readability: 'standard',
      lowMotion: detectReducedMotion(),
      graphicsTier: 'lite',
      confirmMode: 'hold',
      sfxEnabled: true,
      insanityEnabled: false,
      players: createDefaultPlayers(4),

      setActiveGame: (activeGame) => set({ activeGame }),
      setLocale: (locale) => set({ locale }),
      toggleLocale: () => set((s) => ({ locale: s.locale === 'id' ? 'en' : 'id' })),
      setColorBlind: (colorBlind) => set({ colorBlind }),
      setReadability: (readability) => set({ readability }),
      setLowMotion: (lowMotion) => set({ lowMotion }),
      setGraphicsTier: (graphicsTier) => set({ graphicsTier }),
      setConfirmMode: (confirmMode) => set({ confirmMode }),
      setSfxEnabled: (sfxEnabled) => set({ sfxEnabled }),
      setInsanityEnabled: (insanityEnabled) => set({ insanityEnabled }),

      setPlayerCount: (count) =>
        set((state) => {
          const clamped = Math.max(2, Math.min(20, count));
          if (clamped === state.players.length) return state;
          if (clamped < state.players.length) {
            return { players: state.players.slice(0, clamped) };
          }
          const extra = Array.from({ length: clamped - state.players.length }, (_, i) => {
            const num = state.players.length + i + 1;
            return {
              id: `p-${num}-${Date.now()}`,
              name: '',
              romanceStatus: 'single_with_ex' as RomanceStatus,
              familyRole: 'child' as FamilyRole,
            };
          });
          return { players: [...state.players, ...extra] };
        }),

      updatePlayer: (index, patch) =>
        set((state) => ({
          players: state.players.map((p, i) => (i === index ? { ...p, ...patch } : p)),
        })),

      shufflePlayers: () =>
        set((state) => {
          const copy = [...state.players];
          for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = copy[i]!;
            copy[i] = copy[j]!;
            copy[j] = tmp;
          }
          return { players: copy };
        }),
    }),
    {
      name: 'temenin:settings:v1',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        activeGame: state.activeGame,
        players: state.players,
        locale: state.locale,
        colorBlind: state.colorBlind,
        readability: state.readability,
        lowMotion: state.lowMotion,
        graphicsTier: state.graphicsTier,
        confirmMode: state.confirmMode,
        sfxEnabled: state.sfxEnabled,
        insanityEnabled: state.insanityEnabled,
      }),
      merge: (persisted, current) => {
        const raw = (persisted ?? {}) as Partial<AppStoreState> & {
          graphicsTier?: string;
        };
        const normalizedGraphics: GraphicsTier = raw.graphicsTier === '2d' ? '2d' : 'lite';
        return {
          ...current,
          ...raw,
          theme: 'light',
          graphicsTier: normalizedGraphics,
        };
      },
    },
  ),
);

export function resolvePlayerNames(players: PlayerEntry[]): string[] {
  return players.map((p, idx) => {
    const trimmed = p.name.trim();
    return trimmed.length > 0 ? trimmed : `Player ${idx + 1}`;
  });
}
