import type { GunCard } from '../../../engine/gunToYourHead';
import { gunScaryPart1 } from './scary/part1';
import { gunScaryPart2 } from './scary/part2';
import { gunScaryPart3 } from './scary/part3';

export const gunScaryCards: GunCard[] = [
  ...gunScaryPart1,
  ...gunScaryPart2,
  ...gunScaryPart3,
];
