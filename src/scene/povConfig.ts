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
 * Multi-table Cozy Dusk Lounge camera stations:
 * - menu: Seated/standing at the Bartender Counter looking into the lounge room
 * - spill: West octagonal table (Spill or Thrill — S/T Fate Die)
 * - gun: North-Center rectangular table (Gun to Your Head — Center Deck + Revolver)
 * - talkative: East lamp-lit cafe table (Talkative — Center Deck)
 * - modal: Soft elevated pull-back
 */
export const POV_STATIONS: Record<CameraPovId, PovStation> = {
  menu: {
    landscape: { position: [0, 1.85, 3.85], target: [0, 0.95, -0.8], fov: 46 },
    portrait: { position: [0, 2.15, 4.35], target: [0, 0.95, -0.7], fov: 56 },
  },
  spill: {
    landscape: { position: [-2.6, 2.05, 0.95], target: [-2.6, 0.88, -0.6], fov: 38 },
    portrait: { position: [-2.6, 2.45, 1.35], target: [-2.6, 0.92, -0.6], fov: 48 },
  },
  gun: {
    landscape: { position: [0.0, 2.05, -0.35], target: [0.0, 0.85, -1.82], fov: 40 },
    portrait: { position: [0.0, 2.55, 0.05], target: [0.0, 0.88, -1.78], fov: 50 },
  },
  talkative: {
    landscape: { position: [2.6, 2.0, 0.92], target: [2.6, 0.88, -0.6], fov: 38 },
    portrait: { position: [2.6, 2.42, 1.32], target: [2.6, 0.92, -0.6], fov: 48 },
  },
  modal: {
    landscape: { position: [0, 2.6, 4.4], target: [0, 0.9, -0.9], fov: 48 },
    portrait: { position: [0, 2.95, 4.8], target: [0, 0.9, -0.9], fov: 56 },
  },
};

/**
 * Bartender Counter subtle camera glance targets when swiping the Home Menu carousel
 */
export const CAROUSEL_GLANCE_TARGETS: Record<GameId, [number, number, number]> = {
  spill_or_thrill: [-1.85, 0.92, -0.65],
  gun_to_your_head: [0.0, 0.92, -1.85],
  talkative: [1.85, 0.92, -0.65],
  quest_me: [-1.15, 0.95, -2.6],
  undercover: [1.15, 0.95, -2.6],
  werewolf: [-0.85, 1.0, -2.9],
  charades: [0.85, 1.0, -2.9],
};
