import type { SpillCard } from '../../../../engine/spillOrThrill';
import { packSpillCards } from '../pack';
import { sparksDareRows } from './dares';
import { sparksTruthRows } from './truths';

export const spillSparksCards: SpillCard[] = [
  ...packSpillCards('sparks', 'truth', 'sot-spk-t', sparksTruthRows),
  ...packSpillCards('sparks', 'dare', 'sot-spk-d', sparksDareRows),
];
