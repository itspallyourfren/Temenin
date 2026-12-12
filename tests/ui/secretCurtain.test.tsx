import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SecretRevealCurtain } from '../../src/components/shared/SecretRevealCurtain';
import { UndercoverGame } from '../../src/features/games/undercover/UndercoverGame';
import { WerewolfGame } from '../../src/features/games/werewolf/WerewolfGame';
import { useAppStore } from '../../src/store/useAppStore';

describe('SecretRevealCurtain, Undercover & Werewolf UI', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.useFakeTimers();
    useAppStore.setState({
      locale: 'id',
      confirmMode: 'hold',
      lowMotion: true,
      sfxEnabled: false,
      players: [
        { id: 'p1', name: 'Ayu', romanceStatus: 'taken', familyRole: 'child' },
        { id: 'p2', name: 'Budi', romanceStatus: 'single_no_ex', familyRole: 'child' },
        { id: 'p3', name: 'Citra', romanceStatus: 'taken', familyRole: 'child' },
        { id: 'p4', name: 'Deni', romanceStatus: 'taken', familyRole: 'child' },
        { id: 'p5', name: 'Eka', romanceStatus: 'taken', familyRole: 'child' },
      ],
    });
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('SecretRevealCurtain hides secret text until pointer is held, exposes exit action, and gates confirm until peeked', () => {
    const onNext = vi.fn();
    const onExit = vi.fn();
    render(
      <SecretRevealCurtain
        passKey="k1"
        passLabel="Oper HP ke"
        playerName="Ayu"
        holdToPeekLabel="Tahan untuk Baca"
        releaseToHideHint="Lepas jari"
        peekFirstHint="Intip dulu"
        confirmLabel="Tahan, Oper"
        exitLabel="Kembali"
        onRequestExit={onExit}
        secretContent={<span>KATA_RAHASIA_KOPI</span>}
        onConfirmNext={onNext}
      />,
    );

    // Exit button is always reachable even on the dark curtain
    fireEvent.click(screen.getByRole('button', { name: /Kembali/i }));
    expect(onExit).toHaveBeenCalledTimes(1);

    // Secret must NOT exist in DOM before holding
    expect(screen.queryByText('KATA_RAHASIA_KOPI')).toBeNull();
    const confirmBtn = screen.getByRole('button', { name: /Tahan, Oper/i });
    expect((confirmBtn as HTMLButtonElement).disabled).toBe(true);

    // Hold to peek -> secret appears
    const peekZone = screen.getByRole('button', { name: /Tahan untuk Baca/i });
    fireEvent.pointerDown(peekZone);
    expect(screen.getByText('KATA_RAHASIA_KOPI')).toBeTruthy();

    // Release -> secret IMMEDIATELY disappears from DOM (anti-peek!)
    fireEvent.pointerUp(peekZone);
    expect(screen.queryByText('KATA_RAHASIA_KOPI')).toBeNull();

    // Confirm button is now unlocked and requires hold 600ms
    expect((confirmBtn as HTMLButtonElement).disabled).toBe(false);
    fireEvent.pointerDown(confirmBtn);
    act(() => {
      vi.advanceTimersByTime(700);
    });
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it('UndercoverGame runs reveal curtain -> per-player clue turns with hold-to-peek small card -> Waktunya Voting -> draw loops back to clue turns', () => {
    render(<UndercoverGame onBack={vi.fn()} onOpenSettings={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: /Lanjut/i }));
    fireEvent.click(screen.getByRole('button', { name: /Mulai Main/i }));

    // Exit button must be available INSIDE the dark reveal curtain and trigger confirmation modal
    const revealCurtain = screen.getByTestId('secret-reveal-curtain');
    fireEvent.click(within(revealCurtain).getByRole('button', { name: /Kembali/i }));
    expect(screen.getByText(/Udahan dulu\?/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Lanjut Aja/i }));

    // 5 players peek & pass
    for (let i = 0; i < 5; i++) {
      const peek = screen.getByRole('button', { name: /Tahan untuk Baca/i });
      fireEvent.pointerDown(peek);
      fireEvent.pointerUp(peek);
      const confirm = screen.getByRole('button', { name: /Tahan,/i });
      fireEvent.pointerDown(confirm);
      act(() => {
        vi.advanceTimersByTime(700);
      });
    }

    // Arrives at Clue Turn phase (Putaran Penjelasan)
    expect(screen.getByText(/Giliran Ngasih Clue/i)).toBeTruthy();

    // Small card hides secret word until held and vanishes on release
    const miniPeek = screen.getByRole('button', { name: /Tahan untuk Intip Katamu/i });
    expect(screen.queryByTestId('clue-secret-revealed')).toBeNull();
    fireEvent.pointerDown(miniPeek);
    expect(screen.getByTestId('clue-secret-revealed')).toBeTruthy();
    fireEvent.pointerUp(miniPeek);
    expect(screen.queryByTestId('clue-secret-revealed')).toBeNull();

    // Advance through all 5 speakers using anti-misclick hold button
    for (let i = 0; i < 5; i++) {
      const nextSpeakerBtn = screen.getByRole('button', {
        name: i < 4 ? /Tahan, Giliran Berikutnya/i : /Tahan, Masuk Waktunya Voting/i,
      });
      fireEvent.pointerDown(nextSpeakerBtn);
      act(() => {
        vi.advanceTimersByTime(700);
      });
    }

    // Arrives at clean Waktunya Voting screen (no duplicate clue-order strip)
    expect(screen.getByText(/Waktunya Voting/i)).toBeTruthy();
    expect(screen.queryByText(/Urutan Ngasih Clue/i)).toBeNull();

    // Open per-player voting confirmation popup
    fireEvent.click(screen.getByRole('button', { name: /Voting Per Pemain/i }));
    expect(screen.getByText(/Pindah ke Voting Per Pemain\?/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Mulai Voting Gantian/i }));

    // All 5 players take turns behind dark curtain and choose "Tidak Memilih" -> Draw!
    for (let i = 0; i < 5; i++) {
      const voteCurtain = screen.getByTestId('undercover-secret-vote-curtain');
      expect(within(voteCurtain).getByRole('button', { name: /Kembali/i })).toBeTruthy();
      const openBtn = within(voteCurtain).getByRole('button', { name: /Tahan untuk Buka Voting/i });
      fireEvent.pointerDown(openBtn);
      act(() => {
        vi.advanceTimersByTime(700);
      });

      fireEvent.click(within(voteCurtain).getByRole('button', { name: /Tidak Memilih/i }));
      const lockBtn = within(voteCurtain).getByRole('button', { name: /Tahan, Kunci/i });
      fireEvent.pointerDown(lockBtn);
      act(() => {
        vi.advanceTimersByTime(700);
      });
    }

    // Draw -> Next Round returns to Clue Turn (Putaran 2)!
    expect(screen.getByText(/Hasil Seri/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Lanjut Putaran Berikutnya/i }));
    expect(screen.getByText(/Giliran Ngasih Clue/i)).toBeTruthy();
  });

  it('WerewolfGame auto-decrements Villager when toggling special roles and keeps Werewolf >= 1', () => {
    render(<WerewolfGame onBack={vi.fn()} onOpenSettings={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: /Lanjut/i }));

    expect(screen.getByText('Pakai Moderator')).toBeTruthy();
    expect(screen.getByText('Oper HP (Tanpa Moderator)')).toBeTruthy();

    for (const roleName of [
      'Villager',
      'Hunter',
      'Werewolf',
      'Vigilante',
      'Guard',
      'Seer',
      'Terrorist',
      'Sorcerer',
    ]) {
      expect(screen.getAllByText(roleName).length).toBeGreaterThanOrEqual(1);
    }

    // 5 players default: 1 Werewolf, 1 Guard, 1 Seer, 2 Villagers
    expect(screen.getByTestId('werewolf-count').textContent).toBe('1');
    expect(screen.getByTestId('villager-count').textContent).toBe('2');

    // Toggle Hunter ON -> Villager automatically drops from 2 to 1!
    fireEvent.click(screen.getByRole('button', { name: /Hunter/i }));
    expect(screen.getByTestId('villager-count').textContent).toBe('1');

    // Remaining inactive special roles (e.g., Terrorist) are disabled when Villager === 1
    expect((screen.getByRole('button', { name: /Terrorist/i }) as HTMLButtonElement).disabled).toBe(
      true,
    );

    // Toggle Guard OFF -> Villager automatically increases back to 2
    fireEvent.click(screen.getByRole('button', { name: /Guard/i }));
    expect(screen.getByTestId('villager-count').textContent).toBe('2');
  });
});
