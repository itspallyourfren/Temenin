import type { GunCard } from '../../../engine/gunToYourHead';
import { gunInsanityPart1 } from './insanity/part1';
import { gunInsanityPart2 } from './insanity/part2';
import { gunInsanityPart3 } from './insanity/part3';

export const gunInsanityCards: GunCard[] = [
  ...gunInsanityPart1,
  ...gunInsanityPart2,
  ...gunInsanityPart3,
];
