import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IntentionField } from './intention-field';

describe('IntentionField', () => {
  it('keeps Set disabled until there is text, then submits the trimmed value', async () => {
    const onSet = vi.fn();
    const user = userEvent.setup();
    render(<IntentionField onSet={onSet} />);

    const setButton = screen.getByRole('button', { name: 'Set' });
    expect(setButton).toBeDisabled();

    await user.type(screen.getByLabelText("Today's intention"), '  ship the draft  ');
    expect(setButton).toBeEnabled();

    await user.click(setButton);
    expect(onSet).toHaveBeenCalledWith('ship the draft');
  });
});
