import type { GameId } from '../features/games/registry';

export type InteractivePropId = 'die' | 'gun_deck' | 'revolver' | 'talk_deck';

export interface SceneTriggers {
  triggerDieRoll: (result: 'truth' | 'dare') => void;
  triggerCardSpin: (result: 'truth' | 'dare') => void;
  triggerDeckDeal: (slot: 'A' | 'B' | 'reset') => void;
  triggerTalkCardDraw: () => void;
  setRevolverAimed: (aimed: boolean) => void;
  triggerRevolverShot: () => void;
  setCarouselGlance: (gameId: GameId) => void;
  setInteractiveProps: (props: InteractivePropId[]) => void;
  setPropClickHandler: (handler: ((prop: InteractivePropId) => void) | null) => void;
  setMenuTableClickHandler: (handler: ((gameId: GameId) => void) | null) => void;
}
