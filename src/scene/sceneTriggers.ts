export interface SceneTriggers {
  triggerDieRoll: (result: 'truth' | 'dare') => void;
  triggerCardSpin: (result: 'truth' | 'dare') => void;
  triggerDeckDeal: (slot: 'A' | 'B' | 'reset') => void;
  triggerRevolverShot: () => void;
}
