import { describe, expect, it } from 'vitest';
import { ALL_UNDERCOVER_PAIRS } from '../../src/content/decks/undercover';
import {
  advanceUndercoverRound,
  createUndercoverSession,
  eliminateUndercoverPlayer,
  getMaxUndercoverCount,
  getRecommendedUndercoverCount,
  submitMrWhiteGuess,
  tallyUndercoverBallots,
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

  it('tallies per-player ballots accurately across plurality winner, player ties, and abstain draws', () => {
    const session = createUndercoverSession({
      players: ['Ayu', 'Budi', 'Citra', 'Deni', 'Eka'],
      undercoverCount: 1,
      mrWhiteEnabled: false,
      topic: 'all',
      pairs: ALL_UNDERCOVER_PAIRS,
    });

    // Clear plurality winner (3 votes for Budi vs 1 for Citra vs 1 abstain)
    const clearWin = tallyUndercoverBallots(session.players, {
      0: 1,
      1: 2,
      2: 1,
      3: 1,
      4: null,
    });
    expect(clearWin.isDraw).toBe(false);
    expect(clearWin.eliminatedIndex).toBe(1);
    expect(clearWin.counts[1]).toBe(3);
    expect(clearWin.abstainCount).toBe(1);

    // 2-way tie between players -> draw
    const playerTie = tallyUndercoverBallots(session.players, {
      0: 1,
      1: 2,
      2: 1,
      3: 2,
      4: null,
    });
    expect(playerTie.isDraw).toBe(true);
    expect(playerTie.eliminatedIndex).toBeNull();
    expect(playerTie.tiedIndices).toEqual([1, 2]);

    // Abstain ties or exceeds top player votes -> draw (no elimination)
    const abstainTie = tallyUndercoverBallots(session.players, {
      0: 1,
      1: 2,
      2: 1,
      3: null,
      4: null,
    });
    expect(abstainTie.isDraw).toBe(true);
    expect(abstainTie.eliminatedIndex).toBeNull();
    expect(abstainTie.abstainCount).toBe(2);

    // Everyone chooses not to vote -> draw
    const allAbstain = tallyUndercoverBallots(session.players, {
      0: null,
      1: null,
      2: null,
      3: null,
      4: null,
    });
    expect(allAbstain.isDraw).toBe(true);
    expect(allAbstain.eliminatedIndex).toBeNull();
    expect(allAbstain.topVotes).toBe(0);
    expect(allAbstain.abstainCount).toBe(5);
  });
});
