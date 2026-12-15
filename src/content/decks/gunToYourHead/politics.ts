import type { GunCard } from '../../../engine/gunToYourHead';
import { gunPoliticsPart1 } from './politics/part1';
import { gunPoliticsPart2 } from './politics/part2';
import { gunPoliticsPart3 } from './politics/part3';

export const gunPoliticsCards: GunCard[] = [
  ...gunPoliticsPart1,
  ...gunPoliticsPart2,
  ...gunPoliticsPart3,
];
