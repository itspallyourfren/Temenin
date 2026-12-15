import type { GunCard } from '../../../engine/gunToYourHead';
import { gunFreakyPart1 } from './freaky/part1';
import { gunFreakyPart2 } from './freaky/part2';
import { gunFreakyPart3 } from './freaky/part3';

export const gunFreakyCards: GunCard[] = [
  ...gunFreakyPart1,
  ...gunFreakyPart2,
  ...gunFreakyPart3,
];
