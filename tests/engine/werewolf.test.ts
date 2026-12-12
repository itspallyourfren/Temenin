import { describe, expect, it } from 'vitest';
import {
  adjustWerewolfCount,
  createWerewolfSession,
  getRecommendedWerewolfRoles,
  getTotalRoleCount,
  inspectWithSeer,
  normalizeWerewolfRoleCounts,
  resolveHunterShot,
  resolveWerewolfDayVote,
  resolveWerewolfNight,
  toggleWerewolfSpecialRole,
  type WerewolfNightActions,
  type WerewolfRole,
} from '../../src/engine/werewolf';

const emptyNight: WerewolfNightActions = {
  guardTarget: null,
  werewolfTarget: null,
  werewolfKillerIndex: null,
  vigilanteTarget: null,
  seerTarget: null,
  sorcererReviveTarget: null,
};

function makeFixedGame(fixedRoles: WerewolfRole[]) {
  const names = fixedRoles.map((_, i) => `P${i}`);
  return createWerewolfSession({
    players: names,
    playStyle: 'moderator',
    roleCounts: getRecommendedWerewolfRoles(fixedRoles.length),
    fixedRoles,
  });
}

describe('werewolf 8-role engine', () => {
  it('generates balanced role presets summing to exact player count with >=1 Werewolf and >=1 Villager', () => {
    for (let n = 5; n <= 15; n++) {
      const preset = getRecommendedWerewolfRoles(n);
      expect(getTotalRoleCount(preset)).toBe(n);
      expect(preset.werewolf).toBeGreaterThanOrEqual(1);
      expect(preset.villager).toBeGreaterThanOrEqual(1);
      expect(preset.guard).toBe(1);
      expect(preset.seer).toBe(1);
    }
  });

  it('auto-decrements Villager when adding special roles or Werewolves, and enforces min 1 Werewolf & min 1 Villager', () => {
    // 5 players preset: 1 Wolf, 1 Guard, 1 Seer, 2 Villagers
    let counts = getRecommendedWerewolfRoles(5);
    expect(counts.villager).toBe(2);
    expect(counts.werewolf).toBe(1);

    // Cannot drop Werewolf below 1
    counts = adjustWerewolfCount(counts, 5, -1);
    expect(counts.werewolf).toBe(1);
    expect(counts.villager).toBe(2);

    // Toggling Hunter ON pulls 1 from Villager -> Villager becomes 1
    counts = toggleWerewolfSpecialRole(counts, 5, 'hunter');
    expect(counts.hunter).toBe(1);
    expect(counts.villager).toBe(1);
    expect(getTotalRoleCount(counts)).toBe(5);

    // Adding another role when Villager === 1 is blocked (Villager always >= 1!)
    const blocked = toggleWerewolfSpecialRole(counts, 5, 'terrorist');
    expect(blocked.terrorist).toBe(0);
    expect(blocked.villager).toBe(1);

    // Toggling Guard OFF returns 1 slot back to Villager
    counts = toggleWerewolfSpecialRole(counts, 5, 'guard');
    expect(counts.guard).toBe(0);
    expect(counts.villager).toBe(2);

    // Shrinking player count rebalances cleanly with >=1 Villager
    const shrunk = normalizeWerewolfRoleCounts(getRecommendedWerewolfRoles(10), 5);
    expect(getTotalRoleCount(shrunk)).toBe(5);
    expect(shrunk.villager).toBeGreaterThanOrEqual(1);
  });

  it('Guard blocks Werewolf attack and cannot guard the same player two nights in a row', () => {
    let s = makeFixedGame(['werewolf', 'guard', 'seer', 'villager', 'villager']);

    // Night 1: Guard saves P3 from Werewolf
    s = resolveWerewolfNight(s, {
      ...emptyNight,
      guardTarget: 3,
      werewolfTarget: 3,
      werewolfKillerIndex: 0,
    });
    expect(s.players[3]!.alive).toBe(true);
    expect(s.lastGuardedIndex).toBe(3);

    // Day 1 skip -> Night 2
    s = resolveWerewolfDayVote(s, null);
    expect(s.cycle).toBe(2);

    // Night 2: Attempting to guard P3 again is blocked by consecutive-guard rule -> P3 dies!
    s = resolveWerewolfNight(s, {
      ...emptyNight,
      guardTarget: 3,
      werewolfTarget: 3,
      werewolfKillerIndex: 0,
    });
    expect(s.players[3]!.alive).toBe(false);
    expect(s.players[3]!.deathCause).toBe('werewolf_attack');
  });

  it('Vigilante counts as Village, has exactly 1 bullet, and wins for Village by shooting the last Werewolf', () => {
    let s = makeFixedGame(['werewolf', 'vigilante', 'seer', 'villager', 'villager']);
    expect(s.vigilanteBullets).toBe(1);

    // Seer inspects Werewolf vs Vigilante
    expect(inspectWithSeer(s.players, 0)).toBe('werewolf');
    expect(inspectWithSeer(s.players, 1)).toBe('not_werewolf');

    // Vigilante shoots Werewolf on Night 1 (Werewolf attacks P4) -> Village wins!
    s = resolveWerewolfNight(s, {
      ...emptyNight,
      werewolfTarget: 4,
      werewolfKillerIndex: 0,
      vigilanteTarget: 0,
    });
    expect(s.vigilanteBullets).toBe(0);
    expect(s.players[0]!.alive).toBe(false);
    expect(s.winner).toBe('village');
    expect(s.finished).toBe(true);
  });

  it('Terrorist explodes their killer when killed at night, and WINS immediately when voted out by Day Vote', () => {
    // Case A: Night kill on Terrorist explodes the attacking Werewolf!
    let s = makeFixedGame(['werewolf', 'terrorist', 'guard', 'seer', 'villager']);
    s = resolveWerewolfNight(s, {
      ...emptyNight,
      werewolfTarget: 1, // Terrorist
      werewolfKillerIndex: 0, // Werewolf
    });
    expect(s.players[1]!.alive).toBe(false);
    expect(s.players[0]!.alive).toBe(false);
    expect(s.players[0]!.deathCause).toBe('terrorist_blast');
    expect(s.winner).toBe('village'); // Last werewolf blew up!

    // Case B: Day Vote on Terrorist -> Terrorist WINS solo!
    let s2 = makeFixedGame(['werewolf', 'terrorist', 'guard', 'seer', 'villager']);
    s2 = resolveWerewolfDayVote(s2, 1);
    expect(s2.players[1]!.alive).toBe(false);
    expect(s2.winner).toBe('terrorist');
    expect(s2.finished).toBe(true);
  });

  it('Sorcerer revives a dead player once, and if Sorcerer dies later, the revived player immediately dies too', () => {
    let s = makeFixedGame(['werewolf', 'sorcerer', 'guard', 'seer', 'villager', 'villager']);

    // Night 1: Werewolf kills P4 (villager)
    s = resolveWerewolfNight(s, {
      ...emptyNight,
      werewolfTarget: 4,
      werewolfKillerIndex: 0,
    });
    expect(s.players[4]!.alive).toBe(false);

    // Day 1: Skip vote -> Night 2
    s = resolveWerewolfDayVote(s, null);

    // Night 2: Sorcerer revives P4 while Guard blocks Werewolf on P3
    s = resolveWerewolfNight(s, {
      ...emptyNight,
      guardTarget: 3,
      werewolfTarget: 3,
      werewolfKillerIndex: 0,
      sorcererReviveTarget: 4,
    });
    expect(s.players[4]!.alive).toBe(true);
    expect(s.sorcererReviveUsed).toBe(true);
    expect(s.sorcererRevivedIndex).toBe(4);

    // Day 2: Village votes out Sorcerer (P1) -> P4 immediately dies via Sorcerer soul-link!
    s = resolveWerewolfDayVote(s, 1);
    expect(s.players[1]!.alive).toBe(false);
    expect(s.players[4]!.alive).toBe(false);
    expect(s.players[4]!.deathCause).toBe('sorcerer_link');
  });

  it('Hunter dying triggers revenge shot that can chain into Sorcerer soul-link', () => {
    let s = makeFixedGame(['werewolf', 'hunter', 'sorcerer', 'seer', 'villager', 'villager']);

    // Night 1: Werewolf kills P5
    s = resolveWerewolfNight(s, { ...emptyNight, werewolfTarget: 5, werewolfKillerIndex: 0 });
    s = resolveWerewolfDayVote(s, null);

    // Night 2: Sorcerer revives P5, Werewolf kills Hunter (P1)!
    s = resolveWerewolfNight(s, {
      ...emptyNight,
      werewolfTarget: 1,
      werewolfKillerIndex: 0,
      sorcererReviveTarget: 5,
    });
    expect(s.players[5]!.alive).toBe(true);
    expect(s.pendingHunterIndices).toEqual([1]);

    // Hunter shoots Sorcerer (P2) -> P2 dies AND revived P5 dies via soul-link!
    s = resolveHunterShot(s, 1, 2);
    expect(s.pendingHunterIndices).toEqual([]);
    expect(s.players[2]!.alive).toBe(false);
    expect(s.players[5]!.alive).toBe(false);
    expect(s.players[5]!.deathCause).toBe('sorcerer_link');
  });
});
