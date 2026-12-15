import { describe, expect, it } from 'vitest';
import {
  ALL_SPILL_CARDS,
  spillDefaultCards,
  spillExtremeCards,
  spillInsanityCards,
  spillSparksCards,
} from '../../src/content/decks/spillOrThrill';
import type {
  SpillCard,
  SpillDareArchetype,
  SpillIntensity,
  SpillTruthArchetype,
} from '../../src/engine/spillOrThrill';

const TRUTH_ARCHETYPES: readonly SpillTruthArchetype[] = [
  'confession',
  'table_read',
  'hypothetical',
  'turning_point',
  'self_audit',
  'digital_receipt',
  'moral_gray',
  'structured',
];

const DARE_ARCHETYPES: readonly SpillDareArchetype[] = [
  'improv_act',
  'table_duel',
  'vocal_audio',
  'dexterity',
  'digital_risk',
  'rule_curse',
  'brain_rush',
  'group_bet',
];

const TIER_SPEC: Array<{
  name: SpillCard['tier'];
  cards: readonly SpillCard[];
  expectedPerKind: number;
  allowedIntensities: readonly SpillIntensity[];
}> = [
  { name: 'default', cards: spillDefaultCards, expectedPerKind: 220, allowedIntensities: [1, 2, 3] },
  { name: 'sparks', cards: spillSparksCards, expectedPerKind: 180, allowedIntensities: [1, 2, 3, 4] },
  { name: 'extreme', cards: spillExtremeCards, expectedPerKind: 180, allowedIntensities: [2, 3, 4, 5] },
  { name: 'insanity', cards: spillInsanityCards, expectedPerKind: 160, allowedIntensities: [3, 4, 5] },
];

const STOPWORDS = new Set([
  // Indonesian
  'yang', 'dan', 'di', 'ke', 'dari', 'untuk', 'pada', 'dengan', 'atau', 'ini', 'itu',
  'kamu', 'mu', 'kau', 'aku', 'ku', 'kita', 'kalian', 'dia', 'mereka', 'ada', 'tidak',
  'nggak', 'gak', 'tak', 'bisa', 'akan', 'sudah', 'udah', 'lagi', 'pernah', 'paling',
  'satu', 'dua', 'tiga', 'orang', 'meja', 'dalam', 'soal', 'tentang', 'kalau', 'jika',
  'saat', 'pas', 'buat', 'jadi', 'sama', 'tapi', 'namun', 'karena', 'agar', 'supaya',
  'adalah', 'yaitu', 'apa', 'siapa', 'mana', 'kapan', 'kenapa', 'bagaimana', 'berapa',
  'hal', 'sesuatu', 'seseorang', 'sekarang', 'selama', 'detik', 'menit', 'putaran',
  // English
  'the', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'on', 'at', 'for', 'with', 'from',
  'by', 'about', 'into', 'your', 'you', 'my', 'me', 'we', 'our', 'they', 'their', 'is',
  'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'ever',
  'what', 'who', 'which', 'when', 'where', 'why', 'how', 'most', 'one', 'two', 'three',
  'someone', 'something', 'anyone', 'anything', 'person', 'people', 'table', 'if', 'that',
  'this', 'than', 'then', 'but', 'just', 'right', 'now', 'during', 'seconds', 'minutes',
]);

function normalizeWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function contentTokenSet(text: string): Set<string> {
  return new Set(normalizeWords(text).filter((w) => w.length > 1 && !STOPWORDS.has(w)));
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const w of a) {
    if (b.has(w)) inter++;
  }
  const union = a.size + b.size - inter;
  return union === 0 ? 0 : inter / union;
}

describe('Spill or Thrill Deck Volume, Intensity & Variety Gate', () => {
  it('meets exact expanded counts (440 default, 360 sparks, 360 extreme, 320 insanity = 1,480)', () => {
    expect(ALL_SPILL_CARDS.length).toBe(1480);
    for (const spec of TIER_SPEC) {
      const truths = spec.cards.filter((c) => c.kind === 'truth');
      const dares = spec.cards.filter((c) => c.kind === 'dare');
      expect(truths.length).toBe(spec.expectedPerKind);
      expect(dares.length).toBe(spec.expectedPerKind);
    }
  });

  it('has wide intensity coverage (>= 10% per allowed level) and balanced 8-archetype diversity', () => {
    for (const spec of TIER_SPEC) {
      for (const kind of ['truth', 'dare'] as const) {
        const subset = spec.cards.filter((c) => c.kind === kind);
        const expectedArchs = kind === 'truth' ? TRUTH_ARCHETYPES : DARE_ARCHETYPES;

        const intensityCounts = new Map<number, number>();
        const archCounts = new Map<string, number>();

        for (const card of subset) {
          expect(card.intensity).toBeDefined();
          expect(spec.allowedIntensities).toContain(card.intensity);
          intensityCounts.set(card.intensity!, (intensityCounts.get(card.intensity!) ?? 0) + 1);

          expect(card.archetype).toBeDefined();
          expect(expectedArchs).toContain(card.archetype);
          archCounts.set(card.archetype!, (archCounts.get(card.archetype!) ?? 0) + 1);
        }

        for (const lvl of spec.allowedIntensities) {
          const share = (intensityCounts.get(lvl) ?? 0) / subset.length;
          expect(share).toBeGreaterThanOrEqual(0.1);
        }

        for (const arch of expectedArchs) {
          const count = archCounts.get(arch) ?? 0;
          expect(count).toBeGreaterThanOrEqual(1);
          expect(count / subset.length).toBeLessThanOrEqual(0.22);
        }
      }
    }
  });

  it('prevents near-duplicate or subject/setting swap clones (Jaccard < 0.65) and opening-stem repetition (<= 8%)', () => {
    const idTokens = ALL_SPILL_CARDS.map((c) => contentTokenSet(c.text.id));
    const enTokens = ALL_SPILL_CARDS.map((c) => contentTokenSet(c.text.en));

    const violations: string[] = [];
    for (let i = 0; i < ALL_SPILL_CARDS.length; i++) {
      for (let j = i + 1; j < ALL_SPILL_CARDS.length; j++) {
        const a = ALL_SPILL_CARDS[i]!;
        const b = ALL_SPILL_CARDS[j]!;
        if (a.kind !== b.kind) continue;
        const jId = jaccard(idTokens[i]!, idTokens[j]!);
        const jEn = jaccard(enTokens[i]!, enTokens[j]!);
        if (jId >= 0.65 || jEn >= 0.65) {
          violations.push(
            `${a.id} vs ${b.id} (jId=${jId.toFixed(2)}, jEn=${jEn.toFixed(2)}): "${a.text.id}" <-> "${b.text.id}"`,
          );
          if (violations.length >= 25) break;
        }
      }
      if (violations.length >= 25) break;
    }
    expect(violations).toEqual([]);

    for (const spec of TIER_SPEC) {
      for (const kind of ['truth', 'dare'] as const) {
        const subset = spec.cards.filter((c) => c.kind === kind);
        const cap = Math.ceil(subset.length * 0.08);
        const idStems = new Map<string, number>();
        const enStems = new Map<string, number>();

        for (const card of subset) {
          const wId = normalizeWords(card.text.id).slice(0, 3).join(' ');
          const wEn = normalizeWords(card.text.en).slice(0, 3).join(' ');
          if (wId) idStems.set(wId, (idStems.get(wId) ?? 0) + 1);
          if (wEn) enStems.set(wEn, (enStems.get(wEn) ?? 0) + 1);
        }

        const badId = [...idStems.entries()].filter(([, n]) => n > cap);
        const badEn = [...enStems.entries()].filter(([, n]) => n > cap);
        expect({ tier: spec.name, kind, badId, badEn }).toEqual({
          tier: spec.name,
          kind,
          badId: [],
          badEn: [],
        });
      }
    }
  });

  it('contains zero invented penalty or forfeit clauses', () => {
    const offending: string[] = [];
    for (const card of ALL_SPILL_CARDS) {
      if (/\b(penalti|penalty|forfeit)\b/i.test(card.text.id) || /\b(penalti|penalty|forfeit)\b/i.test(card.text.en)) {
        offending.push(`${card.id}: ${card.text.id} | ${card.text.en}`);
      }
    }
    expect(offending).toEqual([]);
  });
});
