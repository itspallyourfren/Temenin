import { describe, expect, it } from 'vitest';
import {
  advanceTalkativeTurn,
  createTalkativeSession,
  drawTalkativePrompt,
  isTalkativeCardEligibleForPlayer,
  type TalkativeCard,
} from '../../src/engine/talkative';
import type { PlayerEntry } from '../../src/store/useAppStore';

const makeCard = (
  id: string,
  mode: TalkativeCard['mode'],
  extra: Partial<TalkativeCard> = {},
): TalkativeCard => ({
  id,
  mode,
  promptType: 'open',
  text: { id: `ID ${id}`, en: `EN ${id}` },
  ...extra,
});

const deck: TalkativeCard[] = [
  ...Array.from({ length: 15 }, (_, i) => makeCard(`def-${i}`, 'default')),
  makeCard('rom-gen', 'romance'),
  makeCard('rom-ex', 'romance', { targetStatuses: ['taken', 'single_with_ex'] }),
  makeCard('rom-taken', 'romance', { targetStatuses: ['taken'] }),
  makeCard('fam-all', 'family'),
  makeCard('fam-father', 'family', { targetRoles: ['father'] }),
  makeCard('fam-child', 'family', { targetRoles: ['child'] }),
  makeCard('ins-1', 'insanity', { isInsanity: true }),
];

const players: PlayerEntry[] = [
  { id: '1', name: 'Ayu', romanceStatus: 'single_no_ex', familyRole: 'child' },
  { id: '2', name: 'Bima', romanceStatus: 'single_with_ex', familyRole: 'father' },
  { id: '3', name: 'Cici', romanceStatus: 'taken', familyRole: 'mother' },
];

describe('talkative engine', () => {
  it('filters romance cards strictly by player romanceStatus', () => {
    const noExPlayer = players[0]!;
    const withExPlayer = players[1]!;
    const takenPlayer = players[2]!;

    expect(isTalkativeCardEligibleForPlayer(deck.find((c) => c.id === 'rom-ex')!, 'romance', noExPlayer)).toBe(false);
    expect(isTalkativeCardEligibleForPlayer(deck.find((c) => c.id === 'rom-taken')!, 'romance', noExPlayer)).toBe(false);
    expect(isTalkativeCardEligibleForPlayer(deck.find((c) => c.id === 'rom-gen')!, 'romance', noExPlayer)).toBe(true);

    expect(isTalkativeCardEligibleForPlayer(deck.find((c) => c.id === 'rom-ex')!, 'romance', withExPlayer)).toBe(true);
    expect(isTalkativeCardEligibleForPlayer(deck.find((c) => c.id === 'rom-taken')!, 'romance', withExPlayer)).toBe(false);

    expect(isTalkativeCardEligibleForPlayer(deck.find((c) => c.id === 'rom-taken')!, 'romance', takenPlayer)).toBe(true);
  });

  it('filters family cards by player familyRole', () => {
    const child = players[0]!;
    const father = players[1]!;

    expect(isTalkativeCardEligibleForPlayer(deck.find((c) => c.id === 'fam-father')!, 'family', child)).toBe(false);
    expect(isTalkativeCardEligibleForPlayer(deck.find((c) => c.id === 'fam-child')!, 'family', child)).toBe(true);
    expect(isTalkativeCardEligibleForPlayer(deck.find((c) => c.id === 'fam-father')!, 'family', father)).toBe(true);
    expect(isTalkativeCardEligibleForPlayer(deck.find((c) => c.id === 'fam-all')!, 'family', father)).toBe(true);
  });

  it('locks Group play to 50 cards, ignores custom rounds, and finishes cleanly at card 50', () => {
    let session = createTalkativeSession({
      mode: 'romance',
      playStyle: 'group',
      players: [],
      rounds: 7,
      insanityEnabled: false,
      cards: deck,
    });

    expect(session.totalRounds).toBe(50);
    expect(session.pool.some((c) => c.isInsanity)).toBe(false);

    for (let i = 0; i < 49; i++) {
      const drawn = drawTalkativePrompt(session);
      expect(drawn.card).toBeDefined();
      session = advanceTalkativeTurn(drawn.nextState);
      expect(session.finished).toBe(false);
    }

    expect(session.currentCardIndex).toBe(49);
    const last = drawTalkativePrompt(session);
    session = advanceTalkativeTurn(last.nextState);
    expect(session.finished).toBe(true);
  });

  it('respects custom round count in Turn play', () => {
    const session = createTalkativeSession({
      mode: 'default',
      playStyle: 'turn',
      players,
      rounds: 10,
      insanityEnabled: false,
      cards: deck,
    });
    expect(session.totalRounds).toBe(10);
  });
});
