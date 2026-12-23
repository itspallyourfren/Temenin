import { describe, expect, it } from 'vitest';
import {
  ALL_GUN_CARDS,
  gunCouplesCards,
  gunExtremeCards,
  gunFreakyCards,
  gunFriendsCards,
  gunGooeyCards,
  gunInsanityCards,
  gunPoliticsCards,
  gunRandomCards,
  gunScaryCards,
} from '../../src/content/decks/gunToYourHead';
import type { GunCard } from '../../src/engine/gunToYourHead';

const STOPWORDS = new Set([
  'yang', 'dan', 'atau', 'untuk', 'dengan', 'dari', 'dalam', 'pada', 'oleh', 'karena',
  'tapi', 'namun', 'jika', 'kalau', 'saat', 'ketika', 'selama', 'seumur', 'hidup',
  'kamu', 'anda', 'orang', 'setiap', 'semua', 'harus', 'bisa', 'tidak', 'hanya', 'cuma',
  'akan', 'jadi', 'lebih', 'dari', 'the', 'and', 'for', 'with', 'that', 'this', 'from',
  'your', 'you', 'all', 'every', 'must', 'can', 'only', 'never', 'always', 'forever',
  'but', 'while', 'when', 'once', 'someone', 'anyone', 'everyone', 'have', 'are', 'not',
]);

function tokenize(text: string): Set<string> {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOPWORDS.has(w));
  return new Set(words);
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 && b.size === 0) return 0;
  let inter = 0;
  for (const w of a) {
    if (b.has(w)) inter++;
  }
  const union = a.size + b.size - inter;
  return union === 0 ? 0 : inter / union;
}

const BANNED_PATTERNS: RegExp[] = [
  /tidak ada yang berubah/i,
  /change nothing/i,
  /stay as is/i,
  /leave .* as (it )?is/i,
  /biarkan .* seperti sekarang/i,
  /menolak uangnya/i,
  /reject the money/i,
  /hidup bebas biasa/i,
  /live a normal/i,
  /melakukan sesuatu yang/i,
  /momen panas/i,
  /sisi tergelap/i,
  /hal tergelap/i,
  /bermesraan/i,
  /hal paling liar/i,
  /sesuatu yang nakal/i,
  /sesuatu yang memalukan/i,
];

const ID_MULTI_OUTCOME_RE = /(tapi|namun|setiap|jika|kalau|kecuali|sekaligus|asalkan|dengan syarat)/i;
const EN_MULTI_OUTCOME_RE = /(but|however|every|whenever|if |unless|while |provided|except)/i;

const DECKS: Array<{ name: string; cards: readonly GunCard[] }> = [
  { name: 'random', cards: gunRandomCards },
  { name: 'friends', cards: gunFriendsCards },
  { name: 'couples', cards: gunCouplesCards },
  { name: 'politics', cards: gunPoliticsCards },
  { name: 'scary', cards: gunScaryCards },
  { name: 'extreme', cards: gunExtremeCards },
  { name: 'gooey', cards: gunGooeyCards },
  { name: 'freaky', cards: gunFreakyCards },
  { name: 'insanity', cards: gunInsanityCards },
];

describe('Would You Rather Deck Quality & Expansion Audit', () => {
  it('has at least 200 cards per category and 1,800 cards total', () => {
    for (const { name, cards } of DECKS) {
      expect(cards.length, `${name} must have >= 200 cards`).toBeGreaterThanOrEqual(200);
    }
    expect(ALL_GUN_CARDS.length).toBeGreaterThanOrEqual(1800);
  });

  it('has wide intensity spread across all categories and proper Insanity tags', () => {
    const fullSpectrum = [
      { name: 'random', cards: gunRandomCards },
      { name: 'friends', cards: gunFriendsCards },
      { name: 'couples', cards: gunCouplesCards },
      { name: 'politics', cards: gunPoliticsCards },
      { name: 'scary', cards: gunScaryCards },
    ];

    for (const { name, cards } of fullSpectrum) {
      for (const lvl of [1, 2, 3, 4, 5] as const) {
        const count = cards.filter((c) => c.intensity === lvl).length;
        expect(count, `${name} intensity ${lvl} >= 25`).toBeGreaterThanOrEqual(25);
      }
    }

    const highIntensity = [
      { name: 'extreme', cards: gunExtremeCards },
      { name: 'gooey', cards: gunGooeyCards },
      { name: 'freaky', cards: gunFreakyCards },
    ];

    for (const { name, cards } of highIntensity) {
      expect(cards.filter((c) => c.intensity === 2).length, `${name} int 2 >= 15`).toBeGreaterThanOrEqual(15);
      for (const lvl of [3, 4, 5] as const) {
        expect(cards.filter((c) => c.intensity === lvl).length, `${name} int ${lvl} >= 35`).toBeGreaterThanOrEqual(35);
      }
    }

    for (const c of gunInsanityCards) {
      expect(c.isInsanity).toBe(true);
      expect(c.intensity).toBe(5);
    }

    const tagKey = (c: GunCard) => [...c.tags].sort().join('+');
    expect(gunInsanityCards.filter((c) => tagKey(c) === 'extreme').length).toBeGreaterThanOrEqual(35);
    expect(gunInsanityCards.filter((c) => c.tags.includes('scary')).length).toBeGreaterThanOrEqual(30);
    expect(gunInsanityCards.filter((c) => c.tags.includes('gooey') && c.tags.includes('extreme')).length).toBeGreaterThanOrEqual(30);
    expect(gunInsanityCards.filter((c) => c.tags.includes('freaky') && c.tags.includes('extreme')).length).toBeGreaterThanOrEqual(30);
    expect(gunInsanityCards.filter((c) => c.tags.includes('friends') && c.tags.includes('extreme')).length).toBeGreaterThanOrEqual(25);
    expect(gunInsanityCards.filter((c) => c.tags.includes('couples') && c.tags.includes('extreme')).length).toBeGreaterThanOrEqual(25);
    expect(gunInsanityCards.filter((c) => c.tags.includes('politics') && c.tags.includes('extreme')).length).toBeGreaterThanOrEqual(20);
  });

  it('enforces Moral Brake tags on gooey and freaky', () => {
    for (const c of gunGooeyCards) {
      expect(c.tags).toContain('gooey');
      expect(c.tags).toContain('extreme');
    }
    for (const c of gunFreakyCards) {
      expect(c.tags).toContain('freaky');
      expect(c.tags).toContain('extreme');
    }
  });

  it('enforces character budget (12..220 chars), explicitness, and zero status-quo escapes', () => {
    for (const { name, cards } of DECKS) {
      for (const c of cards) {
        for (const text of [c.optionA.id, c.optionA.en, c.optionB.id, c.optionB.en]) {
          const len = text.trim().length;
          expect(len, `${name}/${c.id} length ${len} out of range`).toBeGreaterThanOrEqual(12);
          expect(len, `${name}/${c.id} length ${len} > 220: ${text}`).toBeLessThanOrEqual(220);
          for (const pat of BANNED_PATTERNS) {
            expect(text, `${name}/${c.id} matched banned pattern ${pat}: ${text}`).not.toMatch(pat);
          }
        }
      }
    }
  });

  it('includes >= 25% multi-outcome / cascading dilemmas per category', () => {
    for (const { name, cards } of DECKS) {
      const multiCount = cards.filter(
        (c) =>
          (ID_MULTI_OUTCOME_RE.test(c.optionA.id) || ID_MULTI_OUTCOME_RE.test(c.optionB.id)) &&
          (EN_MULTI_OUTCOME_RE.test(c.optionA.en) || EN_MULTI_OUTCOME_RE.test(c.optionB.en)),
      ).length;
      expect(multiCount / cards.length, `${name} multi-outcome ratio too low`).toBeGreaterThanOrEqual(0.25);
    }
  });

  it('prevents near-duplicate subject/object swaps within each category', () => {
    for (const { name, cards } of DECKS) {
      const idTokens = cards.map((c) => tokenize(`${c.optionA.id} ${c.optionB.id}`));
      const enTokens = cards.map((c) => tokenize(`${c.optionA.en} ${c.optionB.en}`));
      for (let i = 0; i < cards.length; i++) {
        for (let j = i + 1; j < cards.length; j++) {
          const simId = jaccard(idTokens[i]!, idTokens[j]!);
          const simEn = jaccard(enTokens[i]!, enTokens[j]!);
          expect(
            simId,
            `${name}: ID near-duplicate between ${cards[i]!.id} and ${cards[j]!.id} (${simId.toFixed(2)})`,
          ).toBeLessThan(0.72);
          expect(
            simEn,
            `${name}: EN near-duplicate between ${cards[i]!.id} and ${cards[j]!.id} (${simEn.toFixed(2)})`,
          ).toBeLessThan(0.72);
        }
      }
    }
  });

  it('enforces ethical & parent-sensitivity boundaries (zero suicide/self-harm, sexual violence, incest, animal cruelty, religious disrespect, or parent/elder death/illness)', () => {
    const unethicalPatterns: Array<[string, RegExp]> = [
      ['suicide/self-harm', /(bunuh diri|suicide|self-harm|overdosis|overdose|mengakhiri hidupnya|melukai dirinya|menggorok leher|slit.*throat)/i],
      ['sexual-violence', /(pemerkosaan|\brape\b|kekerasan seksual|sexual assault|pelecehan seksual|mengganti pil kb|replace.*birth control)/i],
      ['incest/family-sex', /(incest|step-sibling|(saudara kandung|sepupu|adik kandung|kakak kandung|iparmu).{0,50}(seks|threesome|tidur dengan|tukar pasangan|sex|swap)|(seks|threesome|tidur dengan|tukar pasangan|sex|swap).{0,50}(saudara kandung|sepupu|adik kandung|kakak kandung|iparmu))/i],
      ['animal-cruelty', /(menyiksa hewan|siksa hewan|bunuh anjing|bunuh kucing|mayat hewan|torture.*animal|kill.*(dog|cat|pet))/i],
      ['religious-disrespect', /(pengeras suara masjid|kotak amal masjid|masjid atau gereja|mosque|church.*(loudspeaker|donation))/i],
    ];

    const parentRefRe =
      /(ibumu|ayahmu|orang tuamu|ortumu|kakekmu|nenekmu|ibu dan ayahmu|your mother|your father|your parents|your mom|your dad|your grandfather|your grandmother|sick parent)/i;
    const parentHarmRe =
      /(meninggal|tewas|kritis|ugd|operasi jantung|sakit keras|kanker|menyembuhkan ibumu|lumpuh|racun|membunuh|die|dies|death|terminal|cancer|surgery|cure your|paralyz|poison|kill|sick parent)/i;

    const violations: string[] = [];
    for (const { name, cards } of DECKS) {
      for (const c of cards) {
        const combined = `${c.optionA.id} || ${c.optionB.id} || ${c.optionA.en} || ${c.optionB.en}`;
        for (const [label, re] of unethicalPatterns) {
          if (re.test(combined)) {
            violations.push(`${name}/${c.id} [${label}]`);
          }
        }
        if (parentRefRe.test(combined) && parentHarmRe.test(combined)) {
          violations.push(`${name}/${c.id} [parent-harm]`);
        }
      }
    }
    expect(violations, `Ethical/sensitivity violations:\n${violations.join('\n')}`).toEqual([]);
  });

  it('ensures every option is 100% self-contained without referring to its paired option', () => {
    const referentialRe =
      /(demi hal yang sama|untuk hal yang sama|kontrak itu|tawaran itu|tawaran tersebut|hadiah kesehatan dan uang yang sama|(bayaran|apartemen) yang sama|exact same (debt|rescue|immunity|reward|prize)|that same (apartment|payout)|refuse the (pact|deal|loan|bribe|injection|blackmail|dirty money|false report|promotion)|reject the (ai|in-laws)|turn down the (cash|dream job)|refuse both|menolak keduanya|menyimpan keduanya|tolak uangnya|membiarkannya (tetap|hidup)|menolak meminjamkannya|menolak menandatangani\b(?!\s+(perjanjian|izin|surat|laporan))|menolak membantu dan\b|menolak menyuntik\b|menolak membayar\b|menolak mengaku sebagai sopir sehingga|menolak membocorkan video itu|menolak menghapus log itu|menolak tanda tangan laporan palsu|menolak memalsukan|memutus seluruh aksesnya|seret ia ke pengadilan|tidak bisa melihat mereka|tidak pernah tahu kapan ia muncul|suara mereka di kepalamu|pengkhianatnya\b|kapan bubarnya\b|jika kamu diam saja malam ini|tetap tersenyum menjadi pengiring pengantin|berhenti mendonor hari ini|foto-foto itu ditemukan tersimpan|umr daerah tersebut|speaker hp orang tersebut|pasien tersebut|pekerja rel tersebut|menutup mata dan membiarkan keempat temanmu|tetap diam menjaga rahasia)/i;

    const orphanDemonstrativeIdRe =
      /\b(kotak|posisi|gedung|gerbong|hari paling memalukan|perselingkuhan|proyek|hinaan|penggelapan|kode|cctv|bukti|jabatan|foto|teman|haram|penunggak|data|laptop|voting|log|motor|juta|video|gelas|palsu|pemerasan|hukum|tangan|berat|pranikah|rumah|warisan|impian|menindas|kota|ekstremis|ilegal|ketukan|keramat|tua|jahat|cermin|doppelganger|besi|sosok|keji|kejahatan|obat|serum|tambang|aktivis|icu|asing|jenius|desa|blok|liar|berisiko|gratis|suap|ai|terakhir|ruang|fantasi|telanjang|fwb|anak|kutukan|dashcam|gosip|foto-foto|miliar|20-an|wajah)\s+itu\b/gi;

    const orphanDemonstrativeEnRe =
      /\b(that (humiliating day|person|deadbeat friend|heavy doubt|heinous crime|same apartment|same payout|patient|steel door|fantasy|explicit porn script|fwb|toxic gossip chat)|those (100 strangers|endangered species|stolen photos)|sink the box|hand the job|let the curse|let the demon|let the doppelganger|let the clone|keep the cursed mirror|burn the evidence|delete the cctv footage|destroy the phone evidence|stay silent about the stolen code|expose the embezzlement|hold the photo|smash the laptop|cancel the vote|report the data breach|swallow the \$9,000 loss|slap the drink|report the forged signature|refuse to sign the prenup|throw out the tainted evidence|swear in the extremist winners|cover up the cheating|hand the dashcam footage|forfeit all \$3 million)\b/i;

    const hits: string[] = [];
    for (const { name, cards } of DECKS) {
      for (const c of cards) {
        for (const [side, opt] of [['A', c.optionA], ['B', c.optionB]] as const) {
          if (referentialRe.test(opt.id) || referentialRe.test(opt.en)) {
            hits.push(`${name}/${c.id}.${side} [ref]`);
            continue;
          }
          if (orphanDemonstrativeEnRe.test(opt.en)) {
            hits.push(`${name}/${c.id}.${side} [en-dem]`);
            continue;
          }
          for (const m of opt.id.matchAll(orphanDemonstrativeIdRe)) {
            const noun = m[1]!.toLowerCase();
            const before = opt.id.slice(0, m.index).toLowerCase();
            if (!before.includes(noun)) {
              hits.push(`${name}/${c.id}.${side} [id-itu:${noun}]`);
              break;
            }
          }
        }
      }
    }
    expect(hits, `Referential options found (${hits.length}):\n${hits.join('\n')}`).toEqual([]);
  });
});
