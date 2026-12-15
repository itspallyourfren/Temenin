import type { GunCard } from '../../../engine/gunToYourHead';
import { gunCouplesPart1 } from './couples/part1';
import { gunCouplesPart2 } from './couples/part2';
import { gunCouplesPart3 } from './couples/part3';

export const gunCouplesCards: GunCard[] = [
  ...gunCouplesPart1,
  ...gunCouplesPart2,
  ...gunCouplesPart3,
];
