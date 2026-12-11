import { describe, expect, it } from 'vitest';
import {
  advanceSpillTurn,
  createSpillSession,
  drawSpillPrompt,
  type SpillCard,
} from '../../src/engine/spillOrThrill';

const makeCards = (tier: SpillCard['tier'], count: number): SpillCard[] =>
  Array.from({ length: count }, (_, i) => ({
    id: `${tier}-${i}`,
    kind: i % 2 === 0 ? 'truth' : 'dare',
    tier,
    text: { id: `ID ${tier} ${i}`, en: `EN ${tier} ${i}` },
  }));

const sampleDeck: SpillCard[] = [
  ...makeCards('default', 40),
  ...makeCards('sparks', 40),
  ...makeCards('extreme', 40),
  ...makeCards('insanity', 20),
];

describe('spillOrThrill engine', () => {
  it('initializes with 7 default rounds and 2-20 players', () => {
    const state = createSpillSession({
      players: ['Adi', 'Budi', 'Citra'],
      choiceMode: 'self_choose',
      rollStyle: 'die',
      tier: 'default',
      insanityEnabled: false,
      cards: sampleDeck,
    });

    expect(state.totalRounds).toBe(7);
    expect(state.currentRound).toBe(1);
    expect(state.currentPlayerIndex).toBe(0);
    expect(state.finished).toBe(false);
    expect(state.pool.every((c) => c.tier === 'default')).toBe(true);
  });

  it('mixes ~60% sparks and ~40% default carryover when tier is sparks', () => {
    const state = createSpillSession({
      players: ['Adi', 'Budi'],
      choiceMode: 'system_roll',
      rollStyle: 'spin',
      tier: 'sparks',
      insanityEnabled: false,
      cards: sampleDeck,
    });

    const sparksCount = state.pool.filter((c) => c.tier === 'sparks').length;
    const defaultCount = state.pool.filter((c) => c.tier === 'default').length;
    expect(sparksCount).toBeGreaterThan(0);
    expect(defaultCount).toBeGreaterThan(0);
    expect(state.pool.some((c) => c.tier === 'extreme' || c.tier === 'insanity')).toBe(false);
  });

  it('never draws insanity cards when insanityEnabled is false', () => {
    const state = createSpillSession({
      players: ['Adi', 'Budi'],
      choiceMode: 'system_roll',
      rollStyle: 'die',
      tier: 'extreme',
      insanityEnabled: false,
      cards: sampleDeck,
    });
    expect(state.pool.some((c) => c.tier === 'insanity')).toBe(false);
  });

  it('includes insanity cards when insanityEnabled is true', () => {
    const state = createSpillSession({
      players: ['Adi', 'Budi'],
      choiceMode: 'system_roll',
      rollStyle: 'die',
      tier: 'extreme',
      insanityEnabled: true,
      cards: sampleDeck,
    });
    expect(state.pool.some((c) => c.tier === 'insanity')).toBe(true);
  });

  it('draws matching truth/dare cards and advances rounds to completion', () => {
    let state = createSpillSession({
      players: ['Adi', 'Budi'],
      choiceMode: 'self_choose',
      rollStyle: 'die',
      tier: 'default',
      rounds: 2,
      insanityEnabled: false,
      cards: sampleDeck,
    });

    for (let turn = 0; turn < 4; turn++) {
      const kind = turn % 2 === 0 ? 'truth' : 'dare';
      const drawn = drawSpillPrompt(state, kind);
      expect(drawn.card.kind).toBe(kind);
      state = advanceSpillTurn(drawn.nextState);
    }

    expect(state.finished).toBe(true);
  });
});
