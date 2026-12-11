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
 * Spacious 4-zone Cozy Dusk Multi-Table Lounge camera stations (14.4m x 12.4m room):
 * - menu: Bartender Counter (South, z=+4.0) looking across the room at all 3 separate tables
 * - spill: West Alcove (-4.0, 0.785, -0.4) — Spill or Thrill octagonal table (S/T Fate Die)
 * - gun: North Alcove (0.0, 0.785, -3.4) — Gun to Your Head duel table (Deck + Revolver)
 * - talkative: East Alcove (+4.0, 0.785, -0.4) — Talkative café table (Center Deck)
 * - modal: Soft elevated lounge pull-back inside the south wall
 */
export const POV_STATIONS: Record<CameraPovId, PovStation> = {
  menu: {
    landscape: { position: [0, 2.2, 5.55], target: [0, 0.9, -1.6], fov: 52 },
    portrait: { position: [0, 2.4, 5.85], target: [0, 0.9, -1.4], fov: 60 },
  },
  spill: {
    landscape: { position: [-4.0, 2.05, 1.3], target: [-4.0, 0.88, -0.4], fov: 38 },
    portrait: { position: [-4.0, 2.5, 1.75], target: [-4.0, 0.92, -0.4], fov: 48 },
  },
  gun: {
    landscape: { position: [0.0, 2.08, -1.55], target: [0.0, 0.88, -3.32], fov: 40 },
    portrait: { position: [0.0, 2.55, -1.15], target: [0.0, 0.9, -3.28], fov: 50 },
  },
  talkative: {
    landscape: { position: [4.0, 2.05, 1.3], target: [4.0, 0.88, -0.4], fov: 38 },
    portrait: { position: [4.0, 2.5, 1.75], target: [4.0, 0.92, -0.4], fov: 48 },
  },
  modal: {
    landscape: { position: [0, 2.75, 5.75], target: [0, 0.9, -1.5], fov: 54 },
    portrait: { position: [0, 3.05, 5.9], target: [0, 0.9, -1.4], fov: 62 },
  },
};

export const CAROUSEL_GLANCE_TARGETS: Record<GameId, [number, number, number]> = {
  spill_or_thrill: [-3.2, 0.9, -0.4],
  gun_to_your_head: [0.0, 0.9, -3.4],
  talkative: [3.2, 0.9, -0.4],
  quest_me: [-3.0, 0.95, -3.6],
  undercover: [3.0, 0.95, -3.6],
  werewolf: [-2.0, 0.95, -3.8],
  charades: [2.0, 0.95, -3.8],
};
