import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ExitGameConfirmModal } from '../../src/components/shared/ExitGameConfirmModal';

describe('ExitGameConfirmModal', () => {
  it('portals into document.body with pointer-events-auto and handles Stay / Exit clicks cleanly', () => {
    const onStay = vi.fn();
    const onConfirmExit = vi.fn();

    render(
      <div className="pointer-events-none">
        <ExitGameConfirmModal onStay={onStay} onConfirmExit={onConfirmExit} />
      </div>,
    );

    const dialog = screen.getByRole('dialog');
    expect(dialog.parentElement).toBe(document.body);
    expect(dialog.className).toContain('pointer-events-auto');

    fireEvent.click(screen.getByRole('button', { name: /Lanjut Aja/i }));
    expect(onStay).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /Balik ke Menu/i }));
    expect(onConfirmExit).toHaveBeenCalledTimes(1);
  });
});
