import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GunToYourHeadGame } from '../../src/features/games/gun-to-your-head/GunToYourHeadGame';
import { SpillOrThrillGame } from '../../src/features/games/spill-or-thrill/SpillOrThrillGame';
import { TalkativeGame } from '../../src/features/games/talkative/TalkativeGame';
import type { SceneTriggers } from '../../src/scene/sceneTriggers';
import { useAppStore } from '../../src/store/useAppStore';

const noopScene: SceneTriggers = {
  triggerDieRoll: vi.fn(),
  triggerCardSpin: vi.fn(),
  triggerDeckDeal: vi.fn(),
  triggerTalkCardDraw: vi.fn(),
  setRevolverAimed: vi.fn(),
  triggerRevolverShot: vi.fn(),
  setCarouselGlance: vi.fn(),
  setInteractiveProps: vi.fn(),
  setPropClickHandler: vi.fn(),
  setMenuTableClickHandler: vi.fn(),
};

describe('Direct Card Press Confirmation across all active games', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.useFakeTimers();
    useAppStore.setState({
      locale: 'id',
      confirmMode: 'hold',
      lowMotion: true,
      sfxEnabled: false,
      players: [
        { id: 'p1', name: 'Adi', romanceStatus: 'taken', familyRole: 'child' },
        { id: 'p2', name: 'Budi', romanceStatus: 'single_no_ex', familyRole: 'child' },
      ],
    });
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('Spill or Thrill: quick release cancels, holding the prompt card 600ms advances to Player 2', () => {
    render(<SpillOrThrillGame onBack={vi.fn()} onOpenSettings={vi.fn()} scene={noopScene} />);

    fireEvent.click(screen.getByRole('button', { name: /Lanjut/i }));
    fireEvent.click(screen.getByRole('button', { name: /Mulai Main/i }));
    fireEvent.click(screen.getByRole('button', { name: /Lanjut, Gas!/i }));
    fireEvent.click(screen.getByRole('button', { name: /SPILL/i }));

    const card = screen.getByRole('button', { name: /Selesai & Lanjut/i });

    // Quick press-and-release (< 600ms) must NOT accidentally advance
    fireEvent.pointerDown(card);
    act(() => {
      vi.advanceTimersByTime(150);
    });
    fireEvent.pointerUp(card);
    expect(screen.queryByRole('button', { name: /Lanjut, Gas!/i })).toBeNull();

    // Holding the card >= 600ms confirms & advances to Budi's turn
    fireEvent.pointerDown(card);
    act(() => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.getByText('Budi')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Lanjut, Gas!/i })).toBeTruthy();
  });

  it('Talkative: supports both holding the card (hold mode) and 2-tapping the card (double_tap mode)', () => {
    render(<TalkativeGame onBack={vi.fn()} onOpenSettings={vi.fn()} scene={noopScene} />);

    // Pick Default mode -> Group (Barengan, locked 50 cards)
    fireEvent.click(screen.getByRole('button', { name: /Default/i }));
    fireEvent.click(screen.getByRole('button', { name: /Barengan/i }));

    expect(screen.getByText('1/50')).toBeTruthy();
    const card = screen.getByRole('button', { name: /Selesai & Lanjut/i });

    // Single quick click / short press in hold mode must NOT advance the card
    fireEvent.pointerDown(card);
    act(() => {
      vi.advanceTimersByTime(100);
    });
    fireEvent.pointerUp(card);
    fireEvent.click(card);
    expect(screen.getByText('1/50')).toBeTruthy();

    // Hold mode: hold card >= 600ms -> advances to 2/50
    fireEvent.pointerDown(card);
    act(() => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.getByText('2/50')).toBeTruthy();

    // Switch to double_tap mode: 2 taps on card -> advances to 3/50
    act(() => {
      useAppStore.setState({ confirmMode: 'double_tap' });
    });
    const card2 = screen.getByRole('button', { name: /Selesai & Lanjut/i });
    fireEvent.click(card2);
    expect(screen.getByText('2/50')).toBeTruthy(); // armed, not yet advanced

    act(() => {
      vi.advanceTimersByTime(300);
    });
    fireEvent.click(card2);
    expect(screen.getByText('3/50')).toBeTruthy();
  });

  it('Would You Rather: holding Card A confirms directly; in double_tap, switching A->B does not prematurely advance', () => {
    render(<GunToYourHeadGame onBack={vi.fn()} onOpenSettings={vi.fn()} scene={noopScene} />);

    fireEvent.click(screen.getByRole('button', { name: /Lanjut/i }));
    fireEvent.click(screen.getByRole('button', { name: /Mulai Main/i }));
    fireEvent.click(screen.getByRole('button', { name: /Lanjut, Gas!/i }));
    fireEvent.click(screen.getByRole('button', { name: /Buka Kartu A/i }));
    fireEvent.click(screen.getByRole('button', { name: /Buka Kartu B/i }));

    const cardA = screen.getByRole('button', { name: /PILIHAN A/i });

    // Quick press on Card A selects it without advancing
    fireEvent.pointerDown(cardA);
    act(() => {
      vi.advanceTimersByTime(100);
    });
    fireEvent.pointerUp(cardA);
    expect(screen.queryByRole('button', { name: /Lanjut, Gas!/i })).toBeNull();

    // Holding Card A >= 600ms confirms & advances to Budi
    fireEvent.pointerDown(cardA);
    act(() => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.getByText('Budi')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Lanjut, Gas!/i })).toBeTruthy();

    // Next turn in double_tap mode: tap A, switch to B (must not advance), tap B again -> advances
    act(() => {
      useAppStore.setState({ confirmMode: 'double_tap' });
    });
    fireEvent.click(screen.getByRole('button', { name: /Lanjut, Gas!/i }));
    fireEvent.click(screen.getByRole('button', { name: /Buka Kartu A/i }));
    fireEvent.click(screen.getByRole('button', { name: /Buka Kartu B/i }));

    const nextA = screen.getByRole('button', { name: /PILIHAN A/i });
    const nextB = screen.getByRole('button', { name: /PILIHAN B/i });

    fireEvent.click(nextA);
    act(() => {
      vi.advanceTimersByTime(300);
    });
    fireEvent.click(nextB);
    expect(screen.queryByRole('button', { name: /Lanjut, Gas!/i })).toBeNull();

    act(() => {
      vi.advanceTimersByTime(300);
    });
    fireEvent.click(nextB);
    expect(screen.getByText('Putaran 2')).toBeTruthy();
    act(() => {
      vi.advanceTimersByTime(2300);
    });
    expect(screen.getByRole('button', { name: /Lanjut, Gas!/i })).toBeTruthy();
  });
});
