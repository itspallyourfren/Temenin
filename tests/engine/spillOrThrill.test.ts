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

  it('mixes 80% sparks and 20% default carryover when tier is sparks', () => {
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
    expect(sparksCount).toBe(40);
    expect(defaultCount).toBe(10);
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

  it('supports randomTurnOrder and visits every player once per round across multiple rounds', () => {
    let state = createSpillSession({
      players: ['Adi', 'Budi', 'Citra', 'Dina'],
      choiceMode: 'self_choose',
      rollStyle: 'die',
      tier: 'default',
      rounds: 3,
      insanityEnabled: false,
      randomTurnOrder: true,
      cards: sampleDeck,
    });

    for (let r = 1; r <= 3; r++) {
      const seen = new Set<number>();
      for (let p = 0; p < 4; p++) {
        expect(state.currentRound).toBe(r);
        seen.add(state.currentPlayerIndex);
        state = advanceSpillTurn(state);
      }
      expect(seen.size).toBe(4);
    }
    expect(state.finished).toBe(true);
  });

  it('avoids drawing two consecutive cards with the same archetype when another archetype exists', () => {
    const cards: SpillCard[] = [
      { id: 't1', kind: 'truth', tier: 'default', intensity: 1, archetype: 'confession', text: { id: 'T1', en: 'T1' } },
      { id: 't2', kind: 'truth', tier: 'default', intensity: 2, archetype: 'confession', text: { id: 'T2', en: 'T2' } },
      { id: 't3', kind: 'truth', tier: 'default', intensity: 2, archetype: 'table_read', text: { id: 'T3', en: 'T3' } },
      { id: 'd1', kind: 'dare', tier: 'default', intensity: 1, archetype: 'improv_act', text: { id: 'D1', en: 'D1' } },
    ];
    const base = createSpillSession({
      players: ['Adi', 'Budi'],
      choiceMode: 'self_choose',
      rollStyle: 'die',
      tier: 'default',
      insanityEnabled: false,
      cards,
    });
    const deterministicState = { ...base, pool: cards, usedIds: [] };

    const first = drawSpillPrompt(deterministicState, 'truth');
    const second = drawSpillPrompt(first.nextState, 'truth');
    expect(first.card.archetype).toBe('confession');
    expect(second.card.archetype).toBe('table_read');
  });
});
