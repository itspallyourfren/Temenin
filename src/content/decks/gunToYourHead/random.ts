import type { GunCard } from '../../../engine/gunToYourHead';
import { gunRandomPart1 } from './random/part1';
import { gunRandomPart2 } from './random/part2';
import { gunRandomPart3 } from './random/part3';

export const gunRandomCards: GunCard[] = [
  ...gunRandomPart1,
  ...gunRandomPart2,
  ...gunRandomPart3,
];
