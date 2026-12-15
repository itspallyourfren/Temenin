import type { GunCard } from '../../../engine/gunToYourHead';
import { gunExtremePart1 } from './extreme/part1';
import { gunExtremePart2 } from './extreme/part2';
import { gunExtremePart3 } from './extreme/part3';

export const gunExtremeCards: GunCard[] = [
  ...gunExtremePart1,
  ...gunExtremePart2,
  ...gunExtremePart3,
];
