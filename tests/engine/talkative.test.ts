import { describe, expect, it } from 'vitest';
import {
  advanceTalkativeTurn,
  buildTalkativePool,
  createTalkativeSession,
  drawTalkativePrompt,
  isTalkativeCardEligibleForPlayer,
  type TalkativeCard,
  type TalkativeMode,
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

  it('supports surprise mode excluding family cards and suppresses random cards when insanityEnabled is true', () => {
    const extendedDeck: TalkativeCard[] = [
      ...deck,
      makeCard('scary-1', 'scary'),
      makeCard('surp-1', 'surprise'),
      makeCard('rand-1', 'random'),
      makeCard('ins-scary', 'insanity', { isInsanity: true, insanityTheme: 'scary' }),
    ];

    const surpriseOff = createTalkativeSession({
      mode: 'surprise',
      playStyle: 'group',
      players: [],
      insanityEnabled: false,
      cards: extendedDeck,
    });
    expect(surpriseOff.pool.some((c) => c.mode === 'family')).toBe(false);
    expect(surpriseOff.pool.some((c) => c.id === 'surp-1')).toBe(true);
    expect(surpriseOff.pool.some((c) => c.id === 'rand-1')).toBe(true);

    const surpriseIns = createTalkativeSession({
      mode: 'surprise',
      playStyle: 'group',
      players: [],
      insanityEnabled: true,
      cards: extendedDeck,
    });
    expect(surpriseIns.pool.some((c) => c.mode === 'random')).toBe(false);
    expect(surpriseIns.pool.some((c) => c.isInsanity)).toBe(true);
  });

  it('keeps each dedicated category strictly isolated (no cross-mode carryover, only optional insanity)', () => {
    const dedicatedModes: TalkativeMode[] = [
      'default',
      'romance',
      'friendship',
      'deep_self',
      'family',
      'scary',
      'random',
    ];
    const fullTestDeck: TalkativeCard[] = [
      ...dedicatedModes.flatMap((m) => [makeCard(`${m}-1`, m), makeCard(`${m}-2`, m)]),
      makeCard('surp-1', 'surprise'),
      makeCard('ins-gen', 'insanity', { isInsanity: true }),
      makeCard('ins-scary', 'insanity', { isInsanity: true, insanityTheme: 'scary' }),
    ];

    for (const mode of dedicatedModes) {
      const purePool = buildTalkativePool(fullTestDeck, mode, false);
      expect(purePool.length, `${mode} pure pool length`).toBe(2);
      expect(
        purePool.every((c) => c.mode === mode && !c.isInsanity),
        `${mode} pure pool must contain only ${mode} cards`,
      ).toBe(true);

      const insPool = buildTalkativePool(fullTestDeck, mode, true);
      expect(
        insPool.some((c) => c.mode === mode),
        `${mode} + insanity must still include ${mode} cards`,
      ).toBe(true);
      expect(
        insPool.some((c) => c.isInsanity),
        `${mode} + insanity must include insanity cards`,
      ).toBe(true);
      expect(
        insPool.every((c) => c.mode === mode || Boolean(c.isInsanity)),
        `${mode} + insanity must not leak other categories`,
      ).toBe(true);
    }

    const scaryInsPool = buildTalkativePool(fullTestDeck, 'scary', true);
    expect(scaryInsPool.some((c) => c.id === 'ins-scary')).toBe(true);
  });

  it('supports randomTurnOrder in Turn play across rounds', () => {
    let session = createTalkativeSession({
      mode: 'default',
      playStyle: 'turn',
      players,
      rounds: 2,
      insanityEnabled: false,
      randomTurnOrder: true,
      cards: deck,
    });

    for (let r = 1; r <= 2; r++) {
      const seen = new Set<number>();
      for (let i = 0; i < players.length; i++) {
        expect(session.currentRound).toBe(r);
        seen.add(session.currentPlayerIndex);
        session = advanceTalkativeTurn(session);
      }
      expect(seen.size).toBe(players.length);
    }
    expect(session.finished).toBe(true);
  });
});
