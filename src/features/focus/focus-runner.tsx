import { useState } from 'react';
import { Icon } from '@/components/icon';
import { Label } from '@/components/label';
import { Overlay } from '@/components/overlay';
import { Ring } from '@/components/ring';
import { type FocusConfig, phaseSeconds } from '@/lib/focus-timer';
import { useFocusTimer } from '@/hooks/use-focus-timer';

interface FocusRunnerProps {
  config: FocusConfig;
  intention: string;
  onClose: () => void;
  onBlockDone: () => void;
}

/** The full-screen focus timer: a focus block, then a short rest, on repeat. */
export function FocusRunner({ config, intention, onClose, onBlockDone }: FocusRunnerProps) {
  const { state, running, toggle, reset, startFocusBlock } = useFocusTimer(config, onBlockDone);
  const [note, setNote] = useState(intention);

  const isFocus = state.mode === 'focus';
  const total = phaseSeconds(state.mode, config);
  const progress = 1 - state.secondsLeft / total;
  const mm = String(Math.floor(state.secondsLeft / 60)).padStart(2, '0');
  const ss = String(state.secondsLeft % 60).padStart(2, '0');

  return (
    <Overlay ariaLabel="Focus timer" onClose={onClose}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '18px 20px',
        }}
      >
        <button onClick={onClose} className="c-iconbtn c-tap" aria-label="Close">
          <Icon name="x" size={22} />
        </button>
        <Label>{isFocus ? 'Focus block' : 'Short rest'}</Label>
        <div style={{ width: 44 }} />
      </div>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '10px 26px',
          maxWidth: 520,
          margin: '0 auto',
          width: '100%',
        }}
      >
        <Ring
          value={progress}
          size={300}
          thickness={3}
          color={isFocus ? 'var(--accent)' : 'var(--text-faint)'}
        >
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                fontFamily: 'var(--mono)',
                fontSize: 64,
                fontWeight: 400,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: 'var(--text)',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {mm}:{ss}
            </div>
            <div
              style={{
                fontFamily: 'var(--mono)',
                fontSize: 11.5,
                letterSpacing: '0.16em',
                color: 'var(--text-faint)',
                marginTop: 14,
                textTransform: 'uppercase',
              }}
            >
              {isFocus ? 'single task · phone away' : 'look away · breathe'}
            </div>
          </div>
        </Ring>

        {isFocus && (
          <div style={{ width: '100%', maxWidth: 380, marginTop: 36 }}>
            <input
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="This block is for…"
              aria-label="What this block is for"
              className="c-input"
              style={{ width: '100%', textAlign: 'center' }}
            />
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 30 }}>
          <button
            onClick={toggle}
            className="c-tap"
            aria-label={running ? 'Pause' : 'Start'}
            style={{
              width: 76,
              height: 76,
              borderRadius: '50%',
              background: 'var(--accent)',
              color: 'var(--on-accent)',
              border: 'none',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
              boxShadow: '0 8px 30px color-mix(in oklab, var(--accent) 30%, transparent)',
            }}
          >
            <Icon name={running ? 'pauseSolid' : 'play'} size={32} stroke={1.8} />
          </button>
          <button onClick={reset} className="c-iconbtn c-tap" aria-label="Reset">
            <Icon name="restart" size={20} />
          </button>
        </div>

        {!isFocus && (
          <button
            onClick={startFocusBlock}
            className="c-tap"
            style={{
              marginTop: 22,
              background: 'none',
              border: 'none',
              color: 'var(--text-faint)',
              fontFamily: 'inherit',
              fontSize: 14,
              cursor: 'pointer',
              textDecoration: 'underline',
              textUnderlineOffset: 3,
            }}
          >
            Skip rest, start another block
          </button>
        )}
      </div>
    </Overlay>
  );
}
