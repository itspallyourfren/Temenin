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

export const POV_STATIONS: Record<CameraPovId, PovStation> = {
  menu: {
    landscape: { position: [0, 3.1, 4.6], target: [0, 0.25, 0], fov: 42 },
    portrait: { position: [0, 4.1, 5.4], target: [0, 0.35, -0.3], fov: 50 },
  },
  spill: {
    landscape: { position: [-1.45, 2.25, 2.55], target: [-0.95, 0.22, 0.15], fov: 38 },
    portrait: { position: [-1.15, 2.9, 3.25], target: [-0.95, 0.25, 0.1], fov: 46 },
  },
  gun: {
    landscape: { position: [0.1, 2.35, 2.85], target: [0.0, 0.2, 0.05], fov: 39 },
    portrait: { position: [0.05, 3.2, 3.55], target: [0.0, 0.2, 0.0], fov: 48 },
  },
  talkative: {
    landscape: { position: [1.55, 2.2, 2.65], target: [1.05, 0.25, -0.1], fov: 38 },
    portrait: { position: [1.15, 2.95, 3.3], target: [1.0, 0.25, -0.1], fov: 46 },
  },
  modal: {
    landscape: { position: [0, 4.2, 5.8], target: [0, 0.2, -0.2], fov: 44 },
    portrait: { position: [0, 4.9, 6.2], target: [0, 0.2, -0.2], fov: 52 },
  },
};
