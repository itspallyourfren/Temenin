import { describe, expect, it } from 'vitest';
import { ALL_CHARADES_CARDS, CHARADES_TWISTS } from '../../src/content/decks/charades';
import {
  advanceCharadesTurn,
  createCharadesSession,
  finishCharadesTurn,
  getCharadesStandings,
  markCharadesCorrect,
  markCharadesSkip,
} from '../../src/engine/charades';

describe('Charades Classic Mime Engine', () => {
  it('splits players evenly into Team A & Team B and computes totalTurns', () => {
    const session = createCharadesSession({
      players: ['Ani', 'Budi', 'Citra', 'Deni', 'Eka'],
      mode: 'team',
      durationSec: 60,
      rounds: 2,
      category: 'all',
      skipLimit: 3,
      twistEnabled: false,
      cards: ALL_CHARADES_CARDS,
      twists: CHARADES_TWISTS,
    });

    expect(session.teams).toHaveLength(2);
    expect(session.teams[0]?.playerIndices).toEqual([0, 2, 4]);
    expect(session.teams[1]?.playerIndices).toEqual([1, 3]);
    expect(session.totalTurns).toBe(4);
    expect(session.activeTeamIndex).toBe(0);
    expect(session.activeActorIndex).toBe(0);
    expect(session.skipsRemaining).toBe(3);
    expect(session.currentCard).not.toBeNull();
    expect(session.currentTwist).toBeNull();
  });

  it('tracks correct guesses, skip limits, and timeout in turnLog', () => {
    let session = createCharadesSession({
      players: ['Ani', 'Budi'],
      mode: 'team',
      durationSec: 60,
      rounds: 1,
      category: 'daily',
      skipLimit: 2,
      twistEnabled: false,
      cards: ALL_CHARADES_CARDS,
    });

    const firstCardId = session.currentCard?.id;
    session = markCharadesCorrect(session, ALL_CHARADES_CARDS);
    expect(session.turnScore).toBe(1);
    expect(session.teams[0]?.score).toBe(1);
    expect(session.currentCard?.id).not.toBe(firstCardId);

    session = markCharadesSkip(session, ALL_CHARADES_CARDS);
    expect(session.skipsRemaining).toBe(1);
    expect(session.totalSkipped).toBe(1);

    session = markCharadesSkip(session, ALL_CHARADES_CARDS);
    expect(session.skipsRemaining).toBe(0);

    // 3rd skip should be ignored when skipsRemaining === 0
    const beforeBlockedSkip = session;
    session = markCharadesSkip(session, ALL_CHARADES_CARDS);
    expect(session).toBe(beforeBlockedSkip);

    session = finishCharadesTurn(session);
    expect(session.turnEnded).toBe(true);
    expect(session.turnLog).toHaveLength(4); // 1 correct + 2 skipped + 1 timeout
    expect(session.turnLog[3]?.outcome).toBe('timeout');
    expect(session.bestTurn).toEqual({ actorName: 'Ani', teamId: 'team_a', score: 1 });
  });

  it('rotates teams and actors across turns and finishes after totalTurns', () => {
    let session = createCharadesSession({
      players: ['Ani', 'Budi', 'Citra', 'Deni'],
      mode: 'team',
      durationSec: 60,
      rounds: 2,
      category: 'roles',
      skipLimit: 'unlimited',
      twistEnabled: false,
      cards: ALL_CHARADES_CARDS,
    });

    expect(session.activeTeamIndex).toBe(0);
    expect(session.activeActorIndex).toBe(0); // Ani (Team A)

    session = finishCharadesTurn(session);
    session = advanceCharadesTurn(session, ALL_CHARADES_CARDS);
    expect(session.turnIndex).toBe(1);
    expect(session.activeTeamIndex).toBe(1);
    expect(session.activeActorIndex).toBe(1); // Budi (Team B)

    session = finishCharadesTurn(session);
    session = advanceCharadesTurn(session, ALL_CHARADES_CARDS);
    expect(session.turnIndex).toBe(2);
    expect(session.activeTeamIndex).toBe(0);
    expect(session.activeActorIndex).toBe(2); // Citra (Team A)

    session = finishCharadesTurn(session);
    session = advanceCharadesTurn(session, ALL_CHARADES_CARDS);
    expect(session.turnIndex).toBe(3);
    expect(session.activeTeamIndex).toBe(1);
    expect(session.activeActorIndex).toBe(3); // Deni (Team B)

    session = finishCharadesTurn(session);
    session = advanceCharadesTurn(session, ALL_CHARADES_CARDS);
    expect(session.finished).toBe(true);
  });

  it('supports FFA mode, tie standings, and reshuffling when drawPile empties', () => {
    const miniDeck = ALL_CHARADES_CARDS.slice(0, 3);
    let session = createCharadesSession({
      players: ['Ani', 'Budi', 'Citra'],
      mode: 'ffa',
      durationSec: 45,
      rounds: 1,
      category: 'all',
      skipLimit: 'unlimited',
      twistEnabled: false,
      cards: miniDeck,
    });

    expect(session.totalTurns).toBe(3);
    // Guess 4 cards on a 3-card deck -> triggers reshuffle seamlessly
    for (let i = 0; i < 4; i++) {
      session = markCharadesCorrect(session, miniDeck);
    }
    expect(session.playerScores[0]?.score).toBe(4);
    expect(session.currentCard).not.toBeNull();

    session = finishCharadesTurn(session);
    session = advanceCharadesTurn(session, miniDeck);
    expect(session.activeActorIndex).toBe(1);

    for (let i = 0; i < 4; i++) {
      session = markCharadesCorrect(session, miniDeck);
    }
    const standings = getCharadesStandings(session);
    expect(standings.isTie).toBe(true);
    expect(standings.winnerIds).toEqual(['p-0', 'p-1']);
  });

  it('attaches twists when twistEnabled is true and rng < 0.5', () => {
    const session = createCharadesSession({
      players: ['Ani', 'Budi'],
      mode: 'ffa',
      durationSec: 60,
      rounds: 1,
      category: 'all',
      skipLimit: 'unlimited',
      twistEnabled: true,
      cards: ALL_CHARADES_CARDS,
      twists: CHARADES_TWISTS,
      rng: () => 0.1,
    });

    expect(session.currentTwist).not.toBeNull();
  });
});
