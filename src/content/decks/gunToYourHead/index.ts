import type { GunCard } from '../../../engine/gunToYourHead';
import { gunCouplesCards } from './couples';
import { gunExtremeCards } from './extreme';
import { gunFreakyCards } from './freaky';
import { gunFriendsCards } from './friends';
import { gunGooeyCards } from './gooey';
import { gunInsanityCards } from './insanity';
import { gunPoliticsCards } from './politics';
import { gunRandomCards } from './random';

export const ALL_GUN_CARDS: GunCard[] = [
  ...gunRandomCards,
  ...gunFriendsCards,
  ...gunCouplesCards,
  ...gunPoliticsCards,
  ...gunExtremeCards,
  ...gunGooeyCards,
  ...gunFreakyCards,
  ...gunInsanityCards,
];

export {
  gunRandomCards,
  gunFriendsCards,
  gunCouplesCards,
  gunPoliticsCards,
  gunExtremeCards,
  gunGooeyCards,
  gunFreakyCards,
  gunInsanityCards,
};
