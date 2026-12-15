import type { GunCard } from '../../../engine/gunToYourHead';
import { gunGooeyPart1 } from './gooey/part1';
import { gunGooeyPart2 } from './gooey/part2';
import { gunGooeyPart3 } from './gooey/part3';

export const gunGooeyCards: GunCard[] = [
  ...gunGooeyPart1,
  ...gunGooeyPart2,
  ...gunGooeyPart3,
];
