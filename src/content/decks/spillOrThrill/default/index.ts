import type { SpillCard } from '../../../../engine/spillOrThrill';
import { packSpillCards } from '../pack';
import { defaultDareRows } from './dares';
import { defaultTruthRows } from './truths';

export const spillDefaultCards: SpillCard[] = [
  ...packSpillCards('default', 'truth', 'sot-def-t', defaultTruthRows),
  ...packSpillCards('default', 'dare', 'sot-def-d', defaultDareRows),
];
