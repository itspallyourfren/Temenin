import { describe, expect, it } from 'vitest';
import { ALL_UNDERCOVER_PAIRS } from '../../src/content/decks/undercover';
import {
  advanceUndercoverRound,
  createUndercoverSession,
  eliminateUndercoverPlayer,
  getMaxUndercoverCount,
  getRecommendedUndercoverCount,
  submitMrWhiteGuess,
} from '../../src/engine/undercover';

describe('undercover engine', () => {
  it('ships at least 150 unique bilingual word pairs with zero duplicates', () => {
    expect(ALL_UNDERCOVER_PAIRS.length).toBeGreaterThanOrEqual(150);
    const ids = new Set<string>();
    for (const pair of ALL_UNDERCOVER_PAIRS) {
      expect(ids.has(pair.id)).toBe(false);
      ids.add(pair.id);
      expect(pair.wordA.id.trim().length).toBeGreaterThan(1);
      expect(pair.wordA.en.trim().length).toBeGreaterThan(1);
      expect(pair.wordB.id.trim().length).toBeGreaterThan(1);
      expect(pair.wordB.en.trim().length).toBeGreaterThan(1);
      expect(pair.wordA.id.toLowerCase()).not.toBe(pair.wordB.id.toLowerCase());
    }
  });

  it('assigns exact roles, keeps Mr. White out of first speaker on Round 1, and lets Citizens win when infiltrators are eliminated', () => {
    const session = createUndercoverSession({
      players: ['Ayu', 'Budi', 'Citra', 'Deni', 'Eka'],
      undercoverCount: 1,
      mrWhiteEnabled: true,
      topic: 'food',
      pairs: ALL_UNDERCOVER_PAIRS,
    });

    expect(session.players.filter((p) => p.role === 'undercover')).toHaveLength(1);
    expect(session.players.filter((p) => p.role === 'mr_white')).toHaveLength(1);
    expect(session.players.filter((p) => p.role === 'citizen')).toHaveLength(3);

    // Mr. White must never speak first in Round 1
    const firstSpeaker = session.players[session.speakingOrder[0]!]!;
    expect(firstSpeaker.role).not.toBe('mr_white');

    const uc = session.players.find((p) => p.role === 'undercover')!;
    const mw = session.players.find((p) => p.role === 'mr_white')!;
    expect(mw.word).toBeNull();
    expect(uc.word).toEqual(session.undercoverWord);

    // Eliminate Undercover first -> game continues because Mr. White is still alive
    let next = eliminateUndercoverPlayer(session, uc.index);
    expect(next.finished).toBe(false);

    next = advanceUndercoverRound(next);
    expect(next.round).toBe(2);

    // Eliminate Mr. White -> triggers 1-shot guess; wrong guess lets Citizens win!
    next = eliminateUndercoverPlayer(next, mw.index);
    expect(next.pendingMrWhiteGuessIndex).toBe(mw.index);
    expect(next.finished).toBe(false);

    next = submitMrWhiteGuess(next, 'definitely-wrong-guess');
    expect(next.winner).toBe('citizens');
    expect(next.finished).toBe(true);
  });

  it('awards instant solo win to Mr. White when guessing the Citizen word in either ID or EN', () => {
    const session = createUndercoverSession({
      players: ['Ayu', 'Budi', 'Citra', 'Deni'],
      undercoverCount: 1,
      mrWhiteEnabled: true,
      topic: 'all',
      pairs: ALL_UNDERCOVER_PAIRS,
    });

    const mw = session.players.find((p) => p.role === 'mr_white')!;
    let next = eliminateUndercoverPlayer(session, mw.index);
    expect(next.pendingMrWhiteGuessIndex).toBe(mw.index);

    // Case-insensitive + extra whitespace match against EN citizen word
    next = submitMrWhiteGuess(next, `  ${session.citizenWord.en.toUpperCase()}  `);
    expect(next.winner).toBe('mr_white');
    expect(next.finished).toBe(true);
  });

  it('awards win to infiltrators when alive citizens drop to <= alive infiltrators', () => {
    const session = createUndercoverSession({
      players: ['Ayu', 'Budi', 'Citra'],
      undercoverCount: 1,
      mrWhiteEnabled: false,
      topic: 'daily',
      pairs: ALL_UNDERCOVER_PAIRS,
    });

    expect(getRecommendedUndercoverCount(5)).toBe(1);
    expect(getMaxUndercoverCount(6, true)).toBe(1);

    const citizen = session.players.find((p) => p.role === 'citizen')!;
    const afterVote = eliminateUndercoverPlayer(session, citizen.index);
    expect(afterVote.winner).toBe('infiltrators');
    expect(afterVote.finished).toBe(true);
  });
});
