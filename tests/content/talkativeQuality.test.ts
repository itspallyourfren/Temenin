import { describe, expect, it } from 'vitest';
import {
  ALL_TALKATIVE_CARDS,
  talkDeepSelfCards,
  talkDefaultCards,
  talkFamilyCards,
  talkFriendshipCards,
  talkInsanityCards,
  talkRandomCards,
  talkRomanceCards,
  talkScaryCards,
  talkSurpriseCards,
} from '../../src/content/decks/talkative';
import type { TalkativeCard, TalkativeIntensity, TalkativePromptType } from '../../src/engine/talkative';

const DECKS: Array<{ name: string; cards: readonly TalkativeCard[] }> = [
  { name: 'default', cards: talkDefaultCards },
  { name: 'romance', cards: talkRomanceCards },
  { name: 'friendship', cards: talkFriendshipCards },
  { name: 'deep_self', cards: talkDeepSelfCards },
  { name: 'family', cards: talkFamilyCards },
  { name: 'random', cards: talkRandomCards },
  { name: 'scary', cards: talkScaryCards },
  { name: 'surprise', cards: talkSurpriseCards },
  { name: 'insanity', cards: talkInsanityCards },
];

const STOPWORDS = new Set([
  'yang', 'dan', 'di', 'ke', 'dari', 'ini', 'itu', 'kamu', 'aku', 'kalau', 'atau',
  'apa', 'siapa', 'pernah', 'lebih', 'paling', 'bisa', 'ada', 'tidak', 'nggak',
  'gak', 'ga', 'dengan', 'untuk', 'pada', 'saat', 'lagi', 'jadi', 'buat', 'sama',
  'satu', 'seseorang', 'orang', 'hal', 'punya', 'mau', 'akan', 'sudah', 'masih',
  'the', 'a', 'an', 'to', 'of', 'in', 'on', 'for', 'with', 'you', 'your', 'is',
  'are', 'or', 'if', 'what', 'who', 'have', 'ever', 'most', 'would', 'that',
  'this', 'it', 'at', 'by', 'be', 'do', 'one', 'someone', 'when', 'how', 'why',
  'was', 'were', 'has', 'had', 'can', 'could', 'about', 'from', 'as', 'into',
]);

function contentTokens(text: string): Set<string> {
  const cleaned = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w));
  return new Set(cleaned);
}

function jaccard(a: Set<string>, b: Set<string>): number {
  let intersection = 0;
  for (const t of a) {
    if (b.has(t)) intersection++;
  }
  const union = a.size + b.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

describe('Talkative Deck Quality & Diversity Gate', () => {
  it('ships 150-300 cards per category and at least 1,600 Talkative cards total', () => {
    for (const { name, cards } of DECKS) {
      expect(cards.length, `${name} count`).toBeGreaterThanOrEqual(150);
      expect(cards.length, `${name} count`).toBeLessThanOrEqual(300);
    }
    expect(ALL_TALKATIVE_CARDS.length).toBeGreaterThanOrEqual(1600);
  });

  it('covers all 5 intensity levels (1..5) in every category with >=10% at L1 and >=10% at L5', () => {
    const levels: TalkativeIntensity[] = [1, 2, 3, 4, 5];
    for (const { name, cards } of DECKS) {
      const counts = new Map<number, number>();
      for (const c of cards) {
        expect(c.intensity, `${name}:${c.id} missing intensity`).toBeDefined();
        expect(levels).toContain(c.intensity);
        counts.set(c.intensity!, (counts.get(c.intensity!) ?? 0) + 1);
      }
      for (const lvl of levels) {
        expect(counts.get(lvl) ?? 0, `${name} intensity ${lvl}`).toBeGreaterThan(0);
      }
      const minEdge = Math.floor(cards.length * 0.1);
      expect(counts.get(1) ?? 0, `${name} L1 >= 10%`).toBeGreaterThanOrEqual(minEdge);
      expect(counts.get(5) ?? 0, `${name} L5 >= 10%`).toBeGreaterThanOrEqual(minEdge);
    }
  });

  it('maintains promptType diversity (>=5 types and <=45% max share per category)', () => {
    for (const { name, cards } of DECKS) {
      const counts = new Map<TalkativePromptType, number>();
      for (const c of cards) {
        counts.set(c.promptType, (counts.get(c.promptType) ?? 0) + 1);
      }
      expect(counts.size, `${name} distinct promptTypes`).toBeGreaterThanOrEqual(5);
      for (const [pt, count] of counts.entries()) {
        const ratio = count / cards.length;
        expect(ratio, `${name} promptType ${pt} ratio ${ratio.toFixed(2)}`).toBeLessThanOrEqual(0.45);
      }
    }
  });

  it('rejects near-duplicate / cloned premises within each category (Jaccard >= 0.60)', () => {
    for (const { name, cards } of DECKS) {
      const idTokens = cards.map((c) => contentTokens(c.text.id));
      const enTokens = cards.map((c) => contentTokens(c.text.en));
      const collisions: string[] = [];

      for (let i = 0; i < cards.length; i++) {
        for (let j = i + 1; j < cards.length; j++) {
          const a = cards[i]!;
          const b = cards[j]!;
          if (idTokens[i]!.size >= 4 && idTokens[j]!.size >= 4) {
            const simId = jaccard(idTokens[i]!, idTokens[j]!);
            if (simId >= 0.6) {
              collisions.push(
                `[${name}] ID sim=${simId.toFixed(2)} ${a.id} ("${a.text.id}") <-> ${b.id} ("${b.text.id}")`,
              );
            }
          }
          if (enTokens[i]!.size >= 4 && enTokens[j]!.size >= 4) {
            const simEn = jaccard(enTokens[i]!, enTokens[j]!);
            if (simEn >= 0.6) {
              collisions.push(
                `[${name}] EN sim=${simEn.toFixed(2)} ${a.id} ("${a.text.en}") <-> ${b.id} ("${b.text.en}")`,
              );
            }
          }
        }
      }

      expect(collisions, collisions.slice(0, 10).join('\n')).toEqual([]);
    }
  });

  it('meets targetStatuses, targetRoles, and scary insanity filter quotas', () => {
    const romUniversal = talkRomanceCards.filter((c) => !c.targetStatuses?.length).length;
    const romTaken = talkRomanceCards.filter(
      (c) => c.targetStatuses?.length === 1 && c.targetStatuses[0] === 'taken',
    ).length;
    const romEx = talkRomanceCards.filter(
      (c) => c.targetStatuses?.length === 1 && c.targetStatuses[0] === 'single_with_ex',
    ).length;
    const romNoEx = talkRomanceCards.filter(
      (c) => c.targetStatuses?.length === 1 && c.targetStatuses[0] === 'single_no_ex',
    ).length;
    const romTakenOrEx = talkRomanceCards.filter(
      (c) =>
        c.targetStatuses?.length === 2 &&
        c.targetStatuses.includes('taken') &&
        c.targetStatuses.includes('single_with_ex'),
    ).length;

    expect(romUniversal).toBeGreaterThanOrEqual(100);
    expect(romTaken).toBeGreaterThanOrEqual(25);
    expect(romEx).toBeGreaterThanOrEqual(20);
    expect(romNoEx).toBeGreaterThanOrEqual(25);
    expect(romTakenOrEx).toBeGreaterThanOrEqual(30);

    const famUniversal = talkFamilyCards.filter((c) => !c.targetRoles?.length).length;
    const famFather = talkFamilyCards.filter(
      (c) => c.targetRoles?.length === 1 && c.targetRoles[0] === 'father',
    ).length;
    const famMother = talkFamilyCards.filter(
      (c) => c.targetRoles?.length === 1 && c.targetRoles[0] === 'mother',
    ).length;
    const famParents = talkFamilyCards.filter(
      (c) =>
        c.targetRoles?.length === 2 &&
        c.targetRoles.includes('father') &&
        c.targetRoles.includes('mother'),
    ).length;
    const famChild = talkFamilyCards.filter(
      (c) => c.targetRoles?.length === 1 && c.targetRoles[0] === 'child',
    ).length;
    const famOther = talkFamilyCards.filter(
      (c) => c.targetRoles?.length === 1 && c.targetRoles[0] === 'other',
    ).length;

    expect(famUniversal).toBeGreaterThanOrEqual(85);
    expect(famFather).toBeGreaterThanOrEqual(20);
    expect(famMother).toBeGreaterThanOrEqual(20);
    expect(famParents).toBeGreaterThanOrEqual(25);
    expect(famChild).toBeGreaterThanOrEqual(30);
    expect(famOther).toBeGreaterThanOrEqual(15);

    const insScary = talkInsanityCards.filter((c) => c.insanityTheme === 'scary').length;
    const insGeneral = talkInsanityCards.filter((c) => c.insanityTheme !== 'scary').length;
    expect(insScary).toBeGreaterThanOrEqual(45);
    expect(insGeneral).toBeGreaterThanOrEqual(150);
  });

  it('prevents dry 1-word answers by requiring follow-up cues on closed/choice/pointing/ranking prompts', () => {
    const hasFollowUpId =
      /(jelaskan|kenapa|mengapa|ceritain|ceritakan|alasannya|gimana|bagaimana|sebutkan|spill|bela|apa pertimbangan|apa yang bikin|apa alasannya|apa alasan sebenarnya|kasih satu bukti|tunjuk orangnya|sebut namanya|sebut orangnya)/i;
    const closedOpenId =
      /^(pernah|pernahkah|apakah|siapa|lebih|seberapa|kapan|ada nggak|berapa|mana yang|boleh nggak|setuju|berani|mau nggak|sanggup)/i;
    const binaryEndId =
      /(nggak|tidak|mau|pencet|buka|stay|pilih mana|kamu tolak|tanda tangan|tarik|nggak sih|ya atau tidak)\?$/i;

    for (const { name, cards } of DECKS) {
      const dryCards: string[] = [];
      for (const c of cards) {
        if (c.promptType === 'fill_blank') continue;
        const isClosed =
          c.promptType === 'choice' ||
          c.promptType === 'pointing' ||
          c.promptType === 'preference' ||
          c.promptType === 'ranking' ||
          ((c.promptType === 'open' || c.promptType === 'reflection') &&
            (closedOpenId.test(c.text.id) || binaryEndId.test(c.text.id)));
        if (isClosed && !hasFollowUpId.test(c.text.id)) {
          dryCards.push(`${c.id}: "${c.text.id}"`);
        }
      }
      expect(dryCards, `${name} dry cards:\n${dryCards.join('\n')}`).toEqual([]);
    }
  });
});
