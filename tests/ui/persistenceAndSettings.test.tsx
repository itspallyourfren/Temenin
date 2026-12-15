import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TabletopShell } from '../../src/components/layout/TabletopShell';
import { GunToYourHeadGame } from '../../src/features/games/gun-to-your-head/GunToYourHeadGame';
import { SpillOrThrillGame } from '../../src/features/games/spill-or-thrill/SpillOrThrillGame';
import { SettingsModal } from '../../src/features/settings/SettingsModal';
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

describe('Session Persistence, Revolver Firing Clear-Screen & Clean Settings', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.useFakeTimers();
    useAppStore.setState({
      activeGame: null,
      locale: 'id',
      theme: 'light',
      colorBlind: false,
      readability: 'standard',
      lowMotion: false,
      graphicsTier: 'lite',
      confirmMode: 'hold',
      sfxEnabled: false,
      randomTurnOrder: false,
      players: [
        { id: 'p1', name: 'Adi', romanceStatus: 'taken', familyRole: 'child' },
        { id: 'p2', name: 'Budi', romanceStatus: 'single_no_ex', familyRole: 'child' },
        { id: 'p3', name: 'Citra', romanceStatus: 'single_with_ex', familyRole: 'child' },
      ],
    });
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('persists live game session across remount (refresh) and keeps Spill setup clean without subtexts', () => {
    const first = render(
      <SpillOrThrillGame onBack={vi.fn()} onOpenSettings={vi.fn()} scene={noopScene} />,
    );

    fireEvent.click(screen.getByRole('button', { name: /Lanjut/i }));

    // Verify clean Spill setup: Pilih Sendiri / Acak only, zero carryover/D20 clutter
    expect(screen.getByRole('button', { name: 'Pilih Sendiri' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Acak' })).toBeTruthy();
    expect(screen.queryByText(/carryover/i)).toBeNull();
    expect(screen.queryByText(/Spin Kartu/i)).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Mulai Main/i }));
    fireEvent.click(screen.getByRole('button', { name: /Lanjut, Gas!/i }));
    fireEvent.click(screen.getByRole('button', { name: /SPILL/i }));

    const activePromptText = screen.getByRole('button', { name: /Selesai & Lanjut/i }).textContent;
    expect(activePromptText).toContain('Adi');

    // Simulate full browser reload by unmounting and remounting fresh
    first.unmount();
    render(<SpillOrThrillGame onBack={vi.fn()} onOpenSettings={vi.fn()} scene={noopScene} />);

    // Exact same active card & player restored immediately without returning to setup!
    const restored = screen.getByRole('button', { name: /Selesai & Lanjut/i }).textContent;
    expect(restored).toBe(activePromptText);
  });

  it('Would You Rather clears all cards immediately during revolver firing animation and omits (Keluar)', () => {
    render(<GunToYourHeadGame onBack={vi.fn()} onOpenSettings={vi.fn()} scene={noopScene} />);

    fireEvent.click(screen.getByRole('button', { name: /Lanjut/i }));
    fireEvent.click(screen.getByRole('button', { name: /Mulai Main/i }));
    fireEvent.click(screen.getByRole('button', { name: /Lanjut, Gas!/i }));
    fireEvent.click(screen.getByRole('button', { name: /Buka Kartu A/i }));
    fireEvent.click(screen.getByRole('button', { name: /Buka Kartu B/i }));

    const triggerBtn = screen.getByRole('button', { name: /^Tarik Pelatuk$/i });
    expect(triggerBtn.textContent).not.toMatch(/Keluar/i);

    fireEvent.click(triggerBtn);
    fireEvent.click(screen.getByRole('button', { name: /Ya, Tarik Pelatuk/i }));

    // During staged tilt->spin->aim->fire phase, cards & bottom confirm button are completely hidden
    expect(screen.queryByText('PILIHAN A')).toBeNull();
    expect(screen.queryByText('PILIHAN B')).toBeNull();
    expect(screen.queryByRole('button', { name: /Tahan untuk Lanjut/i })).toBeNull();

    // After full 1700ms animation completes, eliminated banner appears
    act(() => {
      vi.advanceTimersByTime(1750);
    });
    expect(screen.getByText(/cabut dari meja/i)).toBeTruthy();
  });

  it('Settings omits dark theme, 3D Full, and Insanity toggle, using Low Graphics + casual ID labels', () => {
    render(
      <>
        <TabletopShell title="Would You Rather" onOpenSettings={vi.fn()}>
          <div />
        </TabletopShell>
        <SettingsModal onClose={vi.fn()} />
      </>,
    );

    // Top bar has NO 18+ status badge
    expect(screen.queryByText('18+')).toBeNull();

    // Settings has no dark mode / Suasana Meja, no 3D Penuh, and no Kartu Insanity (moved to game setup)
    expect(screen.queryByText(/Suasana Meja/i)).toBeNull();
    expect(screen.queryByText(/Senja Malam/i)).toBeNull();
    expect(screen.queryByText(/3D Penuh/i)).toBeNull();
    expect(screen.queryByText(/Kartu Insanity/i)).toBeNull();

    // Casual Indonesian labels without "Mode" or English parentheticals
    expect(screen.getByText('Ukuran Teks')).toBeTruthy();
    expect(screen.getByText('Kurangi Gerak')).toBeTruthy();
    expect(screen.getByText('Suara Taktil')).toBeTruthy();
    expect(screen.getByText('Tahan')).toBeTruthy();
    expect(screen.getByText('Klik 2x')).toBeTruthy();

    // Low Graphics toggle switches graphicsTier between lite and 2d
    const lowGraphicsSwitch = screen.getByRole('switch', { name: 'Grafis Ringan' });
    expect(useAppStore.getState().graphicsTier).toBe('lite');
    fireEvent.click(lowGraphicsSwitch);
    expect(useAppStore.getState().graphicsTier).toBe('2d');
  });

  it('shows Insanity warning gate in game setup, hides category labels on active cards, and shows RoundBreakView between rounds', () => {
    render(<SpillOrThrillGame onBack={vi.fn()} onOpenSettings={vi.fn()} scene={noopScene} />);
    fireEvent.click(screen.getByRole('button', { name: /Lanjut/i }));

    // Insanity toggle is in setup_rules and opens a warning gate before enabling
    const insanitySwitch = screen.getByRole('switch', { name: 'Kartu Insanity' });
    fireEvent.click(insanitySwitch);
    expect(screen.getByText(/lebih dewasa, vulgar, ekstrem/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Paham, Nyalakan/i }));
    expect(insanitySwitch.getAttribute('aria-checked')).toBe('true');

    fireEvent.click(screen.getByRole('button', { name: 'Baper / Sparks' }));
    fireEvent.click(screen.getByRole('button', { name: /Mulai Main/i }));

    // Turn 1 (Adi) -> Round 1/7
    fireEvent.click(screen.getByRole('button', { name: /Lanjut, Gas!/i }));
    fireEvent.click(screen.getByRole('button', { name: /SPILL/i }));

    const card = screen.getByRole('button', { name: /Selesai & Lanjut/i });
    expect(card.textContent).toContain('Adi');
    expect(card.textContent).toContain('Putaran 1/7');
    expect(card.textContent).not.toContain('Baper / Sparks');
    expect(card.textContent).not.toMatch(/INSANITY/i);

    // Complete all 3 players in Round 1 using double_tap or hold -> let's use hold button
    for (let i = 0; i < 3; i++) {
      if (i > 0) {
        fireEvent.click(screen.getByRole('button', { name: /Lanjut, Gas!/i }));
        fireEvent.click(screen.getByRole('button', { name: /SPILL/i }));
      }
      const holdBtn = screen.getByRole('button', { name: /Tahan untuk Lanjut/i });
      fireEvent.pointerDown(holdBtn);
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      fireEvent.pointerUp(holdBtn);
      act(() => {
        vi.advanceTimersByTime(200);
      });
    }

    // RoundBreakView appears for Putaran 2
    expect(screen.getByText('Putaran 2')).toBeTruthy();
    act(() => {
      vi.advanceTimersByTime(2300);
    });
    expect(screen.getByRole('button', { name: /Lanjut, Gas!/i })).toBeTruthy();
  });
});
