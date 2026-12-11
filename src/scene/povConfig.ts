import type { GameId } from '../features/games/registry';

export type CameraPovId = 'menu' | 'spill' | 'gun' | 'talkative' | 'modal';

export interface CameraPose {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}

export interface PovStation {
  landscape: CameraPose;
  portrait: CameraPose;
}

/**
 * Spacious 4-zone Cozy Dusk Multi-Table Lounge camera stations:
 * - menu: Bartender Counter (South, z=+4.6) looking across the room at all 3 separate tables
 * - spill: Far West Alcove (-5.0, 0.79, -0.8) — Spill or Thrill table (S/T Fate Die)
 * - gun: Far North Alcove (0.0, 0.79, -4.4) — Gun to Your Head table (Deck + Revolver)
 * - talkative: Far East Alcove (+5.0, 0.79, -0.8) — Talkative table (Center Deck)
 * - modal: Soft elevated lounge pull-back
 */
export const POV_STATIONS: Record<CameraPovId, PovStation> = {
  menu: {
    landscape: { position: [0, 2.05, 6.15], target: [0, 0.95, -1.2], fov: 48 },
    portrait: { position: [0, 2.35, 6.7], target: [0, 0.95, -1.0], fov: 58 },
  },
  spill: {
    landscape: { position: [-5.0, 2.1, 0.95], target: [-5.0, 0.88, -0.8], fov: 38 },
    portrait: { position: [-5.0, 2.55, 1.4], target: [-5.0, 0.92, -0.8], fov: 48 },
  },
  gun: {
    landscape: { position: [0.0, 2.12, -2.52], target: [0.0, 0.88, -4.3], fov: 40 },
    portrait: { position: [0.0, 2.65, -2.05], target: [0.0, 0.9, -4.25], fov: 50 },
  },
  talkative: {
    landscape: { position: [5.0, 2.08, 0.95], target: [5.0, 0.88, -0.8], fov: 38 },
    portrait: { position: [5.0, 2.52, 1.4], target: [5.0, 0.92, -0.8], fov: 48 },
  },
  modal: {
    landscape: { position: [0, 2.9, 6.8], target: [0, 0.9, -1.2], fov: 50 },
    portrait: { position: [0, 3.3, 7.2], target: [0, 0.9, -1.2], fov: 58 },
  },
};

export const CAROUSEL_GLANCE_TARGETS: Record<GameId, [number, number, number]> = {
  spill_or_thrill: [-4.2, 0.92, -0.8],
  gun_to_your_head: [0.0, 0.92, -4.4],
  talkative: [4.2, 0.92, -0.8],
  quest_me: [-3.4, 0.95, -4.2],
  undercover: [3.4, 0.95, -4.2],
  werewolf: [-2.4, 0.98, -4.6],
  charades: [2.4, 0.98, -4.6],
};
