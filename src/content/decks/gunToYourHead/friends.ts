import type { GunCard } from '../../../engine/gunToYourHead';
import { gunFriendsPart1 } from './friends/part1';
import { gunFriendsPart2 } from './friends/part2';
import { gunFriendsPart3 } from './friends/part3';

export const gunFriendsCards: GunCard[] = [
  ...gunFriendsPart1,
  ...gunFriendsPart2,
  ...gunFriendsPart3,
];
