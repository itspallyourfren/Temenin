import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { ALL_CHARADES_CARDS, CHARADES_TWISTS } from '../../src/content/decks/charades';
import { ALL_GUN_CARDS } from '../../src/content/decks/gunToYourHead';
import { ALL_SPILL_CARDS } from '../../src/content/decks/spillOrThrill';
import { ALL_TALKATIVE_CARDS } from '../../src/content/decks/talkative';
import { VECTOR_CARD_ART } from '../../src/components/illustrations/cardPaths';
import { enDict } from '../../src/content/i18n/en';
import { idDict } from '../../src/content/i18n/id';

function collectKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectKeys(v as Record<string, unknown>, full));
    } else {
      keys.push(full);
    }
  }
  return keys.sort();
}

describe('Content & Asset Integrity Audit', () => {
  it('contains at least 1,000 unique bilingual cards across the 3 active games', () => {
    const total =
      ALL_SPILL_CARDS.length + ALL_GUN_CARDS.length + ALL_TALKATIVE_CARDS.length;
    expect(total).toBeGreaterThanOrEqual(1000);
  });

  it('has zero duplicate IDs, zero empty strings, and zero duplicate ID/EN texts per game', () => {
    const allIds = new Set<string>();

    const checkList = (
      items: Array<{ id: string; texts: Array<{ id: string; en: string }> }>,
    ) => {
      const seenIdTexts = new Set<string>();
      const seenEnTexts = new Set<string>();

      for (const item of items) {
        expect(allIds.has(item.id)).toBe(false);
        allIds.add(item.id);

        for (const t of item.texts) {
          expect(t.id.trim().length).toBeGreaterThan(3);
          expect(t.en.trim().length).toBeGreaterThan(3);
          expect(t.id).not.toMatch(/\b(TODO|TBD)\b/i);
          expect(t.en).not.toMatch(/\b(TODO|TBD)\b/i);
        }

        const sigId = item.texts.map((t) => t.id.trim().toLowerCase()).join('||');
        const sigEn = item.texts.map((t) => t.en.trim().toLowerCase()).join('||');
        expect(seenIdTexts.has(sigId)).toBe(false);
        expect(seenEnTexts.has(sigEn)).toBe(false);
        seenIdTexts.add(sigId);
        seenEnTexts.add(sigEn);
      }
    };

    checkList(ALL_SPILL_CARDS.map((c) => ({ id: c.id, texts: [c.text] })));
    checkList(ALL_GUN_CARDS.map((c) => ({ id: c.id, texts: [c.optionA, c.optionB] })));
    checkList(ALL_TALKATIVE_CARDS.map((c) => ({ id: c.id, texts: [c.text] })));
    checkList(ALL_CHARADES_CARDS.map((c) => ({ id: c.id, texts: [c.text] })));
    checkList(CHARADES_TWISTS.map((c) => ({ id: c.id, texts: [c.text] })));
  });

  it('maintains 100% i18n key parity between id and en', () => {
    const idKeys = collectKeys(idDict as unknown as Record<string, unknown>);
    const enKeys = collectKeys(enDict as unknown as Record<string, unknown>);
    expect(idKeys).toEqual(enKeys);
  });

  it('ships all zero-texture Blender .glb models under 250 KB total and 7 inline SVG tarot card backs', () => {
    const modelsDir = path.resolve(process.cwd(), 'public/models');
    const expected = [
      'lounge_room.glb',
      'lounge_table.glb',
      'revolver_prop.glb',
      'fate_die.glb',
      'card_deck.glb',
      'lounge_accents.glb',
    ];

    let totalBytes = 0;
    for (const file of expected) {
      const fullPath = path.join(modelsDir, file);
      expect(fs.existsSync(fullPath)).toBe(true);
      const buf = fs.readFileSync(fullPath);
      totalBytes += buf.byteLength;

      // Verify valid GLB header with zero Draco/required extensions and zero raster textures
      expect(buf.subarray(0, 4).toString('ascii')).toBe('glTF');
      const jsonLen = buf.readUInt32LE(12);
      const gltfJson = JSON.parse(buf.subarray(20, 20 + jsonLen).toString('utf8')) as {
        extensionsRequired?: string[];
        images?: unknown[];
      };
      expect(gltfJson.extensionsRequired ?? []).toEqual([]);
      expect(gltfJson.images ?? []).toEqual([]);
    }
    expect(totalBytes).toBeLessThan(250 * 1024);

    const expectedGames = [
      'spill_or_thrill',
      'gun_to_your_head',
      'talkative',
      'quest_me',
      'undercover',
      'werewolf',
      'charades',
    ];
    for (const gid of expectedGames) {
      expect(VECTOR_CARD_ART[gid]?.ink.length).toBeGreaterThan(200);
      expect(VECTOR_CARD_ART[gid]?.accent.length).toBeGreaterThan(200);
    }
  });
});
