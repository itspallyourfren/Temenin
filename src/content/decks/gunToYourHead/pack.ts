import type { GunCard, GunCategory, GunIntensity } from '../../../engine/gunToYourHead';

export type SimpleGunRow = [GunIntensity, [string, string], [string, string]];
export type TaggedGunRow = [GunCategory[], GunIntensity, [string, string], [string, string]];
export type InsanityGunRow = [GunCategory[], [string, string], [string, string]];

export function packSimple(
  prefix: string,
  tags: GunCategory[],
  rows: readonly SimpleGunRow[],
  startIndex = 1,
): GunCard[] {
  return rows.map(([intensity, [aId, aEn], [bId, bEn]], idx) => ({
    id: `${prefix}-${startIndex + idx}`,
    tags: [...tags],
    intensity,
    optionA: { id: aId, en: aEn },
    optionB: { id: bId, en: bEn },
  }));
}

export function packTagged(
  prefix: string,
  rows: readonly TaggedGunRow[],
  startIndex = 1,
): GunCard[] {
  return rows.map(([tags, intensity, [aId, aEn], [bId, bEn]], idx) => ({
    id: `${prefix}-${startIndex + idx}`,
    tags: [...tags],
    intensity,
    optionA: { id: aId, en: aEn },
    optionB: { id: bId, en: bEn },
  }));
}

export function packInsanity(
  prefix: string,
  rows: readonly InsanityGunRow[],
  startIndex = 1,
): GunCard[] {
  return rows.map(([tags, [aId, aEn], [bId, bEn]], idx) => ({
    id: `${prefix}-${startIndex + idx}`,
    tags: [...tags],
    intensity: 5,
    isInsanity: true,
    optionA: { id: aId, en: aEn },
    optionB: { id: bId, en: bEn },
  }));
}
