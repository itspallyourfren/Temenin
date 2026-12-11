import type { SpillCard } from '../../../engine/spillOrThrill';
import { spillDefaultCards } from './default';
import { spillExtremeCards } from './extreme';
import { spillInsanityCards } from './insanity';
import { spillSparksCards } from './sparks';

export const ALL_SPILL_CARDS: SpillCard[] = [
  ...spillDefaultCards,
  ...spillSparksCards,
  ...spillExtremeCards,
  ...spillInsanityCards,
];

export { spillDefaultCards, spillSparksCards, spillExtremeCards, spillInsanityCards };
