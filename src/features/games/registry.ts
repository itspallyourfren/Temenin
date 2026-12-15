import type { CameraPovId } from '../../scene/povConfig';

export type ActiveGameId =
  | 'spill_or_thrill'
  | 'gun_to_your_head'
  | 'talkative'
  | 'undercover'
  | 'werewolf'
  | 'charades';
export type ComingSoonGameId = 'quest_me';
export type GameId = ActiveGameId | ComingSoonGameId;

export interface GameDefinition {
  id: GameId;
  category: 'card' | 'party';
  status: 'active' | 'coming_soon';
  pov: CameraPovId;
  i18nKey:
    | 'spillOrThrill'
    | 'gunToYourHead'
    | 'talkative'
    | 'questMe'
    | 'undercover'
    | 'werewolf'
    | 'charades';
}

export const GAME_REGISTRY: GameDefinition[] = [
  {
    id: 'spill_or_thrill',
    category: 'card',
    status: 'active',
    pov: 'spill',
    i18nKey: 'spillOrThrill',
  },
  {
    id: 'gun_to_your_head',
    category: 'card',
    status: 'active',
    pov: 'gun',
    i18nKey: 'gunToYourHead',
  },
  {
    id: 'talkative',
    category: 'card',
    status: 'active',
    pov: 'talkative',
    i18nKey: 'talkative',
  },
  {
    id: 'quest_me',
    category: 'card',
    status: 'coming_soon',
    pov: 'menu',
    i18nKey: 'questMe',
  },
  {
    id: 'undercover',
    category: 'party',
    status: 'active',
    pov: 'undercover',
    i18nKey: 'undercover',
  },
  {
    id: 'werewolf',
    category: 'party',
    status: 'active',
    pov: 'werewolf',
    i18nKey: 'werewolf',
  },
  {
    id: 'charades',
    category: 'party',
    status: 'active',
    pov: 'charades',
    i18nKey: 'charades',
  },
];
