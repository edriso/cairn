import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { breathing } from '@/lib/content';
import { PauseInterrupter } from './pause-interrupter';

describe('PauseInterrupter', () => {
  it('shows the landing message and counts a rep when you say you are good', async () => {
    const onClose = vi.fn();
    const onRidden = vi.fn();
    const user = userEvent.setup();
    render(<PauseInterrupter pattern={breathing.box} onClose={onClose} onRidden={onRidden} />);

    expect(screen.getByText('Noticed the pull.')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /good now/i }));
    expect(onRidden).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('closes without counting a rep when dismissed', async () => {
    const onClose = vi.fn();
    const onRidden = vi.fn();
    const user = userEvent.setup();
    render(<PauseInterrupter pattern={breathing.box} onClose={onClose} onRidden={onRidden} />);

    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onRidden).not.toHaveBeenCalled();
  });
});
