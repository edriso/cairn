import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { FocusRunner } from './focus-runner';

describe('FocusRunner', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('counts down one second after you start it', () => {
    render(
      <FocusRunner
        config={{ focusMinutes: 15, restMinutes: 3 }}
        intention=""
        onClose={() => {}}
        onBlockDone={() => {}}
      />,
    );

    expect(screen.getByText('15:00')).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText('Start'));
    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByText('14:59')).toBeInTheDocument();
  });
});
