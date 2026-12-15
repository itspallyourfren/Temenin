import type { SpillCard } from '../../../../engine/spillOrThrill';
import { packSpillCards } from '../pack';
import { extremeDareRows } from './dares';
import { extremeTruthRows } from './truths';

export const spillExtremeCards: SpillCard[] = [
  ...packSpillCards('extreme', 'truth', 'sot-ext-t', extremeTruthRows),
  ...packSpillCards('extreme', 'dare', 'sot-ext-d', extremeDareRows),
];
