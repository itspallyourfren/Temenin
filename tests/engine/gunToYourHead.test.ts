import { describe, expect, it } from 'vitest';
import {
  advanceGunTurn,
  canAdvanceGunVotes,
  castGunVote,
  createGunSession,
  drawGunCard,
  filterGunCards,
  pullGunTrigger,
  toggleGunCategory,
  type GunCard,
  type GunCategory,
} from '../../src/engine/gunToYourHead';

const makeDilemma = (
  id: string,
  tags: GunCategory[],
  intensity: 1 | 2 | 3 | 4 | 5 = 2,
  isInsanity = false,
): GunCard => ({
  id,
  tags,
  intensity,
  isInsanity,
  optionA: { id: `A ${id}`, en: `A ${id}` },
  optionB: { id: `B ${id}`, en: `B ${id}` },
});

const deck: GunCard[] = [
  makeDilemma('r1', ['random'], 1),
  makeDilemma('r2', ['random'], 3),
  makeDilemma('r3', ['random'], 5),
  makeDilemma('f1', ['friends'], 1),
  makeDilemma('f2', ['friends'], 3),
  makeDilemma('f3', ['friends'], 5),
  makeDilemma('c1', ['couples'], 2),
  makeDilemma('fp1', ['friends', 'politics'], 3),
  makeDilemma('fe1', ['freaky', 'extreme'], 4),
  makeDilemma('ge1', ['gooey', 'extreme'], 4),
  makeDilemma('ins1', ['extreme'], 5, true),
];

describe('gunToYourHead engine', () => {
  it('always includes default random cards even when zero optional categories are enabled', () => {
    const filtered = filterGunCards(deck, [], false);
    expect(filtered.map((c) => c.id)).toEqual(['r1', 'r2', 'r3']);

    const session = createGunSession({
      players: ['Adi', 'Budi'],
      categories: [],
      gunEnabled: true,
      insanityEnabled: false,
      cards: deck,
    });
    expect(session.pool.length).toBe(3);
    expect(drawGunCard(session).card.tags).toEqual(['random']);
  });

  it('enforces Strict Subset Moral Brake: multi-tag cards require ALL tags enabled', () => {
    const enabled: GunCategory[] = ['friends', 'freaky']; // extreme is OFF!
    const filtered = filterGunCards(deck, enabled, false);

    expect(filtered.some((c) => c.id === 'r1')).toBe(true); // random always active
    expect(filtered.some((c) => c.id === 'f1')).toBe(true);
    expect(filtered.some((c) => c.id === 'fp1')).toBe(false); // politics is OFF
    expect(filtered.some((c) => c.id === 'fe1')).toBe(false); // extreme is OFF
    expect(filtered.some((c) => c.id === 'ins1')).toBe(false); // insanity is OFF
  });

  it('blocks enabling gooey/freaky unless extreme is enabled, and auto-disables them when extreme turns off', () => {
    const step1 = toggleGunCategory(['friends'], 'gooey');
    expect(step1.blockedReason).toBe('requires_extreme');
    expect(step1.categories).toEqual(['friends']);

    const step2 = toggleGunCategory(['friends'], 'extreme');
    expect(step2.blockedReason).toBeUndefined();
    expect(step2.categories).toContain('extreme');

    const step3 = toggleGunCategory(step2.categories, 'freaky');
    expect(step3.categories).toContain('freaky');

    const step4 = toggleGunCategory(step3.categories, 'extreme');
    expect(step4.categories).not.toContain('extreme');
    expect(step4.categories).not.toContain('freaky');
    expect(step4.categories).not.toContain('gooey');
  });

  it('ends immediately with Last Survivor when Gun Mode leaves <= 1 player', () => {
    let session = createGunSession({
      players: ['Adi', 'Budi', 'Citra'],
      categories: ['friends', 'couples'],
      gunEnabled: true,
      insanityEnabled: false,
      cards: deck,
    });

    session = pullGunTrigger(session);
    expect(session.aliveIndices).toEqual([1, 2]);
    expect(session.finished).toBe(false);

    session = pullGunTrigger(session);
    expect(session.aliveIndices).toEqual([2]);
    expect(session.finished).toBe(true);
    expect(session.endedBySurvivor).toBe(true);
  });

  it('requires at least ceil(N / 2) votes in Gun OFF mode before advancing', () => {
    let session = createGunSession({
      players: ['Adi', 'Budi', 'Citra', 'Dina', 'Eka'],
      categories: ['friends'],
      gunEnabled: false,
      insanityEnabled: false,
      cards: deck,
    });

    const card = drawGunCard(session).card;
    expect(card).toBeDefined();

    // 5 players -> ceil(5/2) = 3 votes required
    expect(canAdvanceGunVotes(session)).toBe(false);
    session = castGunVote(session, 0, 'A');
    session = castGunVote(session, 1, 'B');
    expect(canAdvanceGunVotes(session)).toBe(false);
    session = castGunVote(session, 2, 'A');
    expect(canAdvanceGunVotes(session)).toBe(true);

    const next = advanceGunTurn(session);
    expect(next.currentPlayerIndex).toBe(1);
    expect(next.currentVotes).toEqual({});
  });
});
