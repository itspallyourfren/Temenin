import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TabletopShell } from '../../src/components/layout/TabletopShell';
import { useAppStore } from '../../src/store/useAppStore';

describe('Fullscreen Feature & Button in TabletopShell', () => {
  const originalFullscreenEnabled = Object.getOwnPropertyDescriptor(document, 'fullscreenEnabled');
  const originalFullscreenElement = Object.getOwnPropertyDescriptor(document, 'fullscreenElement');
  const originalExitFullscreen = Object.getOwnPropertyDescriptor(document, 'exitFullscreen');
  const originalRequestFullscreen = Object.getOwnPropertyDescriptor(
    document.documentElement,
    'requestFullscreen',
  );

  let fsElement: Element | null = null;

  beforeEach(() => {
    fsElement = null;
    useAppStore.setState({
      locale: 'id',
      lowMotion: false,
      sfxEnabled: false,
    });

    Object.defineProperty(document, 'fullscreenEnabled', {
      configurable: true,
      get: () => true,
    });
    Object.defineProperty(document, 'fullscreenElement', {
      configurable: true,
      get: () => fsElement,
    });
    Object.defineProperty(document, 'exitFullscreen', {
      configurable: true,
      value: vi.fn().mockImplementation(async () => {
        fsElement = null;
        document.dispatchEvent(new Event('fullscreenchange'));
      }),
    });
    Object.defineProperty(document.documentElement, 'requestFullscreen', {
      configurable: true,
      value: vi.fn().mockImplementation(async () => {
        fsElement = document.documentElement;
        document.dispatchEvent(new Event('fullscreenchange'));
      }),
    });
  });

  afterEach(() => {
    cleanup();
    if (originalFullscreenEnabled) {
      Object.defineProperty(document, 'fullscreenEnabled', originalFullscreenEnabled);
    } else {
      Reflect.deleteProperty(document, 'fullscreenEnabled');
    }
    if (originalFullscreenElement) {
      Object.defineProperty(document, 'fullscreenElement', originalFullscreenElement);
    } else {
      Reflect.deleteProperty(document, 'fullscreenElement');
    }
    if (originalExitFullscreen) {
      Object.defineProperty(document, 'exitFullscreen', originalExitFullscreen);
    } else {
      Reflect.deleteProperty(document, 'exitFullscreen');
    }
    if (originalRequestFullscreen) {
      Object.defineProperty(document.documentElement, 'requestFullscreen', originalRequestFullscreen);
    } else {
      Reflect.deleteProperty(document.documentElement, 'requestFullscreen');
    }
  });

  it('toggles fullscreen on click and updates aria-label & aria-pressed on fullscreenchange', async () => {
    render(
      <TabletopShell onOpenSettings={vi.fn()}>
        <div>Stage</div>
      </TabletopShell>,
    );

    const btn = screen.getByRole('button', { name: 'Layar Penuh' });
    expect(btn.getAttribute('aria-pressed')).toBe('false');

    await act(async () => {
      fireEvent.click(btn);
    });

    expect(document.documentElement.requestFullscreen).toHaveBeenCalledTimes(1);
    const exitBtn = screen.getByRole('button', { name: 'Keluar Layar Penuh' });
    expect(exitBtn.getAttribute('aria-pressed')).toBe('true');

    await act(async () => {
      fireEvent.click(exitBtn);
    });

    expect(document.exitFullscreen).toHaveBeenCalledTimes(1);
    const enterBtnAgain = screen.getByRole('button', { name: 'Layar Penuh' });
    expect(enterBtnAgain.getAttribute('aria-pressed')).toBe('false');
  });

  it('uses English labels when locale is en', async () => {
    useAppStore.setState({ locale: 'en' });

    render(
      <TabletopShell onOpenSettings={vi.fn()}>
        <div>Stage</div>
      </TabletopShell>,
    );

    const btn = screen.getByRole('button', { name: 'Fullscreen' });
    await act(async () => {
      fireEvent.click(btn);
    });

    expect(screen.getByRole('button', { name: 'Exit Fullscreen' })).toBeTruthy();
  });

  it('hides the fullscreen button when fullscreen is not supported', () => {
    Object.defineProperty(document, 'fullscreenEnabled', {
      configurable: true,
      get: () => false,
    });

    render(
      <TabletopShell onOpenSettings={vi.fn()}>
        <div>Stage</div>
      </TabletopShell>,
    );

    expect(screen.queryByRole('button', { name: /Layar Penuh/i })).toBeNull();
  });
});
