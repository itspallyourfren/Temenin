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

  it('allows scary independently without requiring extreme', () => {
    const res = toggleGunCategory(['friends'], 'scary');
    expect(res.blockedReason).toBeUndefined();
    expect(res.categories).toContain('scary');
  });

  it('caps random carryover at <= 10% and splits active categories equally', () => {
    const richDeck: GunCard[] = [
      ...Array.from({ length: 30 }, (_, i) => makeDilemma(`rand-${i}`, ['random'], 2)),
      ...Array.from({ length: 20 }, (_, i) => makeDilemma(`fr-${i}`, ['friends'], 2)),
      ...Array.from({ length: 10 }, (_, i) => makeDilemma(`sc-${i}`, ['scary'], 2)),
    ];

    const session = createGunSession({
      players: ['Adi', 'Budi'],
      categories: ['friends', 'scary'],
      gunEnabled: true,
      insanityEnabled: false,
      cards: richDeck,
    });

    const randomCount = session.pool.filter((c) => c.tags.every((t) => t === 'random')).length;
    const friendsCount = session.pool.filter((c) => c.tags.includes('friends')).length;
    const scaryCount = session.pool.filter((c) => c.tags.includes('scary')).length;

    expect(friendsCount).toBe(10);
    expect(scaryCount).toBe(10);
    expect(randomCount / session.pool.length).toBeLessThanOrEqual(0.1);
  });

  it('prioritizes insanity cards and suppresses random when insanityEnabled is true', () => {
    const insDeck: GunCard[] = [
      ...Array.from({ length: 15 }, (_, i) => makeDilemma(`rand-${i}`, ['random'], 2)),
      ...Array.from({ length: 10 }, (_, i) => makeDilemma(`ext-${i}`, ['extreme'], 3)),
      makeDilemma('ins-ext', ['extreme'], 5, true),
      makeDilemma('ins-scary', ['scary'], 5, true),
    ];

    const session = createGunSession({
      players: ['Adi', 'Budi'],
      categories: ['extreme', 'scary'],
      gunEnabled: true,
      insanityEnabled: true,
      cards: insDeck,
    });

    const randomCount = session.pool.filter((c) => c.tags.every((t) => t === 'random')).length;
    expect(randomCount).toBe(0);

    // Insanity cards are eligible in Round 1 and prioritized at the front of the pool
    const first = drawGunCard(session).card;
    expect(first.isInsanity).toBe(true);
  });

  it('supports randomTurnOrder with advanceGunTurn and pullGunTrigger', () => {
    let session = createGunSession({
      players: ['Adi', 'Budi', 'Citra', 'Dina'],
      categories: ['friends'],
      gunEnabled: true,
      rounds: 3,
      insanityEnabled: false,
      randomTurnOrder: true,
      cards: deck,
    });

    const seenR1 = new Set<number>();
    for (let i = 0; i < 4; i++) {
      expect(session.currentRound).toBe(1);
      seenR1.add(session.currentPlayerIndex);
      session = advanceGunTurn(session);
    }
    expect(seenR1.size).toBe(4);
    expect(session.currentRound).toBe(2);

    const beforeElim = session.aliveIndices.length;
    session = pullGunTrigger(session);
    expect(session.aliveIndices.length).toBe(beforeElim - 1);
    expect(session.finished).toBe(false);
  });

  it('dynamically pairs standalone options across active categories of matching intensity without repeating options', () => {
    const crossDeck: GunCard[] = [
      {
        id: 'sc-1',
        tags: ['scary'],
        intensity: 3,
        optionA: { id: 'Terkunci di kamar gelap berhantu', en: 'Locked in a haunted dark room' },
        optionB: { id: 'Dikejar bayangan di lorong kosong', en: 'Chased by a shadow in an empty hall' },
      },
      {
        id: 'fr-1',
        tags: ['friends'],
        intensity: 3,
        optionA: { id: 'Semua chat grup bocor ke publik', en: 'All group chats leak to the public' },
        optionB: { id: 'Saldo tabunganmu dibekukan sebulan', en: 'Your bank savings are frozen for a month' },
      },
    ];

    let session = createGunSession({
      players: ['Adi', 'Budi'],
      categories: ['scary', 'friends'],
      gunEnabled: true,
      insanityEnabled: false,
      cards: crossDeck,
    });

    const first = drawGunCard(session);
    session = first.nextState;
    expect(first.card.intensity).toBe(3);
    // Option A and Option B should come from different source cards (cross-paired)
    const [srcA, srcB] = first.card.id.split('+').map((part) => part.split(':')[0]);
    expect(srcA).not.toBe(srcB);
    expect(session.usedIds.length).toBe(2);

    const second = drawGunCard(session);
    expect(second.nextState.usedIds.length).toBe(4);
    expect(second.card.optionA.id).not.toBe(first.card.optionA.id);
    expect(second.card.optionB.id).not.toBe(first.card.optionB.id);
  });

  it('matches valence when dynamically pairing options (never pairs pure positive with pure negative)', () => {
    const valenceDeck: GunCard[] = [
      {
        id: 'pos-1',
        tags: ['random'],
        intensity: 2,
        optionA: { id: 'Dapat gaji Rp50 juta gratis tiap bulan', en: 'Get $3,000 free monthly salary' },
        optionB: { id: 'Dapat kopi dan makan siang gratis selamanya', en: 'Get free coffee and lunch forever' },
      },
      {
        id: 'pos-2',
        tags: ['friends'],
        intensity: 2,
        optionA: { id: 'Menang hadiah liburan gratis keliling Eropa', en: 'Win a free Europe vacation prize' },
        optionB: { id: 'Dapat bonus tahunan Rp100 juta langsung cair', en: 'Get a $6,000 instant annual bonus' },
      },
      {
        id: 'neg-1',
        tags: ['random'],
        intensity: 2,
        optionA: { id: 'Kehilangan sinyal internet di rumah selama sebulan', en: 'Lose home internet for a whole month' },
        optionB: { id: 'Kena denda tilang Rp500 ribu tiap minggu', en: 'Get a $30 traffic ticket every week' },
      },
      {
        id: 'neg-2',
        tags: ['friends'],
        intensity: 2,
        optionA: { id: 'Harus mencuci piring kotor satu kafe seharian', en: 'Wash dirty dishes for a whole cafe all day' },
        optionB: { id: 'Harus jalan kaki 10 km pulang kerja tiap malam', en: 'Walk 10 km home from work every night' },
      },
    ];

    let session = createGunSession({
      players: ['Adi', 'Budi'],
      categories: ['friends'],
      gunEnabled: true,
      insanityEnabled: false,
      cards: valenceDeck,
    });

    for (let i = 0; i < 4; i++) {
      const { card, nextState } = drawGunCard(session);
      session = nextState;
      const srcA = card.id.split('+')[0]!.split('-')[0];
      const srcB = card.id.split('+')[1]!.split('-')[0];
      expect(srcA).toBe(srcB);
    }
  });
});
