import type { TalkativeCard } from '../../../engine/talkative';
import { talkDeepSelfCards } from './deepSelf';
import { talkDefaultCards } from './default';
import { talkFamilyCards } from './family';
import { talkFriendshipCards } from './friendship';
import { talkInsanityCards } from './insanity';
import { talkRandomCards } from './random';
import { talkRomanceCards } from './romance';
import { talkScaryCards } from './scary';
import { talkSurpriseCards } from './surprise';

export const ALL_TALKATIVE_CARDS: TalkativeCard[] = [
  ...talkDefaultCards,
  ...talkRomanceCards,
  ...talkFriendshipCards,
  ...talkDeepSelfCards,
  ...talkFamilyCards,
  ...talkScaryCards,
  ...talkSurpriseCards,
  ...talkRandomCards,
  ...talkInsanityCards,
];

export {
  talkDefaultCards,
  talkRomanceCards,
  talkFriendshipCards,
  talkDeepSelfCards,
  talkFamilyCards,
  talkScaryCards,
  talkSurpriseCards,
  talkRandomCards,
  talkInsanityCards,
};
