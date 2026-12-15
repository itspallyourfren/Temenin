import type { GameId } from '../features/games/registry';

export type CameraPovId =
  | 'menu'
  | 'spill'
  | 'gun'
  | 'talkative'
  | 'undercover'
  | 'werewolf'
  | 'charades'
  | 'modal';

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
 * Spacious 7-table Cozy Dusk Boardgame Lounge camera stations (18.4m x 15.6m room):
 * - menu: Bartender Counter (South, z=+4.8) looking across the grand room at all 7 decorated tables
 * - spill: West Front (-5.2, 0.785, +0.6) — Spill or Thrill octagonal table (6-sided S/T Die)
 * - gun: Center Mid (0.0, 0.785, -2.2) — Would You Rather duel table (Deck + Revolver)
 * - talkative: East Front (+5.2, 0.785, +0.6) — Talkative café table (Center Deck)
 * - Coming Soon tables visible & glanced from Main Menu:
 *   Quest Me (-6.0, -4.4), Undercover (-2.5, -6.2), Werewolf (+2.5, -6.2), Charades (+6.0, -4.4)
 * - modal: Soft elevated lounge pull-back inside the south wall (z=+7.2)
 */
export const POV_STATIONS: Record<CameraPovId, PovStation> = {
  menu: {
    landscape: { position: [0, 2.5, 6.45], target: [0, 0.9, -2.2], fov: 54 },
    portrait: { position: [0, 2.7, 6.75], target: [0, 0.9, -1.8], fov: 62 },
  },
  spill: {
    landscape: { position: [-5.2, 2.05, 2.3], target: [-5.2, 0.88, 0.6], fov: 38 },
    portrait: { position: [-5.2, 2.5, 2.75], target: [-5.2, 0.92, 0.6], fov: 48 },
  },
  gun: {
    landscape: { position: [0.0, 2.08, -0.35], target: [0.0, 0.88, -2.12], fov: 40 },
    portrait: { position: [0.0, 2.55, 0.05], target: [0.0, 0.9, -2.08], fov: 50 },
  },
  talkative: {
    landscape: { position: [5.2, 2.05, 2.3], target: [5.2, 0.88, 0.6], fov: 38 },
    portrait: { position: [5.2, 2.5, 2.75], target: [5.2, 0.92, 0.6], fov: 48 },
  },
  undercover: {
    landscape: { position: [-2.5, 2.08, -4.35], target: [-2.5, 0.88, -6.15], fov: 40 },
    portrait: { position: [-2.5, 2.55, -3.95], target: [-2.5, 0.9, -6.1], fov: 50 },
  },
  werewolf: {
    landscape: { position: [2.5, 2.12, -4.3], target: [2.5, 0.88, -6.18], fov: 40 },
    portrait: { position: [2.5, 2.6, -3.9], target: [2.5, 0.9, -6.15], fov: 50 },
  },
  charades: {
    landscape: { position: [5.55, 2.08, -2.55], target: [5.55, 0.88, -4.4], fov: 40 },
    portrait: { position: [5.55, 2.55, -2.15], target: [5.55, 0.9, -4.4], fov: 50 },
  },
  modal: {
    landscape: { position: [0, 2.95, 6.7], target: [0, 0.9, -2.0], fov: 56 },
    portrait: { position: [0, 3.2, 6.85], target: [0, 0.9, -1.8], fov: 64 },
  },
};

export const CAROUSEL_GLANCE_TARGETS: Record<GameId, [number, number, number]> = {
  spill_or_thrill: [-4.6, 0.9, 0.6],
  gun_to_your_head: [0.0, 0.9, -2.2],
  talkative: [4.6, 0.9, 0.6],
  quest_me: [-5.6, 0.95, -4.4],
  undercover: [-2.5, 0.95, -6.2],
  werewolf: [2.5, 0.95, -6.2],
  charades: [5.6, 0.95, -4.4],
};
