import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { sfxEngine } from '../../src/audio/sfxEngine';
import { CharadesGame } from '../../src/features/games/charades/CharadesGame';
import { useAppStore } from '../../src/store/useAppStore';

function holdConfirm(button: HTMLElement) {
  fireEvent.pointerDown(button);
  act(() => {
    vi.advanceTimersByTime(650);
  });
  fireEvent.pointerUp(button);
}

describe('Charades Classic Mime UI Flow & Audio Alarm', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.useFakeTimers();
    useAppStore.setState({
      locale: 'id',
      confirmMode: 'hold',
      lowMotion: true,
      sfxEnabled: true,
      players: [
        { id: 'p1', name: 'Ani', romanceStatus: 'taken', familyRole: 'child' },
        { id: 'p2', name: 'Budi', romanceStatus: 'single_no_ex', familyRole: 'child' },
      ],
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    cleanup();
    vi.useRealTimers();
  });

  it('completes setup -> handoff -> active turn -> timer ticks & alarm -> recap -> summary', () => {
    const turnStartSpy = vi.spyOn(sfxEngine, 'playTurnStart').mockImplementation(() => {});
    const tickSpy = vi.spyOn(sfxEngine, 'playTimerTick').mockImplementation(() => {});
    const alarmSpy = vi.spyOn(sfxEngine, 'playTimeUpAlarm').mockImplementation(() => {});
    const scoreSpy = vi.spyOn(sfxEngine, 'playScoreUp').mockImplementation(() => {});
    const skipSpy = vi.spyOn(sfxEngine, 'playSkipCard').mockImplementation(() => {});

    render(<CharadesGame onBack={vi.fn()} onOpenSettings={vi.fn()} />);

    // Step 1: Setup Players -> Next
    holdConfirm(screen.getByRole('button', { name: /Lanjut/i }));

    // Step 2: Setup Rules -> choose 45s & 1x round, test alarm, start game
    fireEvent.click(screen.getByRole('button', { name: '45s' }));
    fireEvent.click(screen.getByRole('button', { name: '1x' }));
    fireEvent.click(screen.getByRole('button', { name: /Tes Alarm/i }));
    expect(alarmSpy).toHaveBeenCalledTimes(1);
    alarmSpy.mockClear();

    holdConfirm(screen.getByRole('button', { name: /Mulai Main/i }));

    // Step 3: Turn 1 Handoff (Team A - Ani)
    expect(screen.getByText('Ani')).toBeTruthy();
    holdConfirm(screen.getByRole('button', { name: /Tahan untuk Mulai Timer/i }));
    expect(turnStartSpy).toHaveBeenCalledTimes(1);

    // Step 4: Turn 1 Active -> mark 1 correct, 1 skip
    expect(screen.getByTestId('charades-prompt')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Benar/i }));
    expect(scoreSpy).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /Lewati/i }));
    expect(skipSpy).toHaveBeenCalledTimes(1);

    // Advance 45 seconds -> ticks on 10..1 and alarm on 0
    for (let i = 0; i < 45; i++) {
      act(() => {
        vi.advanceTimersByTime(1000);
      });
    }

    expect(tickSpy).toHaveBeenCalledTimes(10);
    expect(tickSpy).toHaveBeenCalledWith(false);
    expect(tickSpy).toHaveBeenCalledWith(true);
    expect(alarmSpy).toHaveBeenCalledTimes(1);

    // Step 5: Turn 1 Recap -> Next Turn
    expect(screen.getByText(/Waktu Habis!/i)).toBeTruthy();
    holdConfirm(screen.getByRole('button', { name: /Giliran Berikutnya/i }));

    // Step 6: Turn 2 Handoff (Team B - Budi) -> Start & run timer to 0
    expect(screen.getByText('Budi')).toBeTruthy();
    holdConfirm(screen.getByRole('button', { name: /Tahan untuk Mulai Timer/i }));

    for (let i = 0; i < 45; i++) {
      act(() => {
        vi.advanceTimersByTime(1000);
      });
    }

    expect(alarmSpy).toHaveBeenCalledTimes(2);

    // Step 7: Turn 2 Recap -> Summary
    holdConfirm(screen.getByRole('button', { name: /Lihat Hasil Akhir/i }));
    expect(screen.getByText(/Tim A Menang!/i)).toBeTruthy();
  });
});
