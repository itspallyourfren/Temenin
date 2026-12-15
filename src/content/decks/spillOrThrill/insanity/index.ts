import type { SpillCard } from '../../../../engine/spillOrThrill';
import { packSpillCards } from '../pack';
import { insanityDareRows } from './dares';
import { insanityTruthRows } from './truths';

export const spillInsanityCards: SpillCard[] = [
  ...packSpillCards('insanity', 'truth', 'sot-ins-t', insanityTruthRows),
  ...packSpillCards('insanity', 'dare', 'sot-ins-d', insanityDareRows),
];
