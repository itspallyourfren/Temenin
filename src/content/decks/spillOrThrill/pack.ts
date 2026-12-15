import type {
  SpillCard,
  SpillCardKind,
  SpillDareArchetype,
  SpillIntensity,
  SpillTier,
  SpillTruthArchetype,
} from '../../../engine/spillOrThrill';

export type SpillTruthTuple = readonly [SpillIntensity, SpillTruthArchetype, string, string];
export type SpillDareTuple = readonly [SpillIntensity, SpillDareArchetype, string, string];

export function packSpillCards(
  tier: SpillTier | 'insanity',
  kind: SpillCardKind,
  prefix: string,
  rows: readonly (SpillTruthTuple | SpillDareTuple)[],
): SpillCard[] {
  return rows.map(([intensity, archetype, id, en], idx) => ({
    id: `${prefix}-${idx + 1}`,
    kind,
    tier,
    intensity,
    archetype,
    text: { id, en },
  }));
}
