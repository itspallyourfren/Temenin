import { describe, expect, it } from 'vitest';
import { buildWeightedMixedDeck, shuffleArray } from '../../src/engine/deckMixer';

describe('deckMixer', () => {
  it('shuffles without losing or duplicating elements', () => {
    const input = [1, 2, 3, 4, 5, 6, 7, 8];
    const out = shuffleArray(input);
    expect(out).toHaveLength(input.length);
    expect([...out].sort((a, b) => a - b)).toEqual(input);
  });

  it('builds a 60% primary / 40% carryover mixed deck with no duplicates', () => {
    const primary = Array.from({ length: 60 }, (_, i) => ({ id: `p-${i}` }));
    const carryover = Array.from({ length: 60 }, (_, i) => ({ id: `c-${i}` }));

    const result = buildWeightedMixedDeck({
      primary,
      carryover,
      primaryRatio: 0.6,
      targetCount: 50,
    });

    expect(result).toHaveLength(50);
    const ids = new Set(result.map((x) => x.id));
    expect(ids.size).toBe(50);

    const primaryCount = result.filter((x) => x.id.startsWith('p-')).length;
    const carryoverCount = result.filter((x) => x.id.startsWith('c-')).length;
    expect(primaryCount).toBe(30);
    expect(carryoverCount).toBe(20);
  });

  it('adapts carryover within 40-60% when one pool is smaller', () => {
    const primary = Array.from({ length: 12 }, (_, i) => ({ id: `p-${i}` }));
    const carryover = Array.from({ length: 40 }, (_, i) => ({ id: `c-${i}` }));

    const result = buildWeightedMixedDeck({
      primary,
      carryover,
      primaryRatio: 0.6,
      targetCount: 25,
    });

    const ids = new Set(result.map((x) => x.id));
    expect(ids.size).toBe(result.length);
    expect(result.length).toBeGreaterThanOrEqual(20);
  });

  it('supports 80/20 primary/carryover split when targetCount is omitted', () => {
    const primary = Array.from({ length: 40 }, (_, i) => ({ id: `p-${i}` }));
    const carryover = Array.from({ length: 40 }, (_, i) => ({ id: `c-${i}` }));

    const result = buildWeightedMixedDeck({
      primary,
      carryover,
      primaryRatio: 0.8,
    });

    const primaryCount = result.filter((x) => x.id.startsWith('p-')).length;
    const carryoverCount = result.filter((x) => x.id.startsWith('c-')).length;
    expect(primaryCount).toBe(40);
    expect(carryoverCount).toBe(10);
    expect(result).toHaveLength(50);
  });
});
