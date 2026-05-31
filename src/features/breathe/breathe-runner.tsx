import { useEffect } from 'react';
import { Button } from '@/components/button';
import { Icon } from '@/components/icon';
import { Label } from '@/components/label';
import { Overlay } from '@/components/overlay';
import type { BreathingPattern } from '@/lib/content';
import { useBreathing } from '@/hooks/use-breathing';

interface BreatheRunnerProps {
  pattern: BreathingPattern;
  onClose: (completed?: boolean) => void;
  // When set, the runner closes itself after this many full cycles.
  autoCloseCycles?: number;
}

/** The full-screen breathing orb that scales between phases. */
export function BreatheRunner({ pattern, onClose, autoCloseCycles }: BreatheRunnerProps) {
  const { state, running, toggle } = useBreathing(pattern.phases);
  const phase = pattern.phases[state.phaseIndex];

  // Used by the Pause interrupter: close automatically after a couple of cycles.
  useEffect(() => {
    if (autoCloseCycles && state.cycles >= autoCloseCycles) {
      onClose(true);
    }
  }, [state.cycles, autoCloseCycles, onClose]);

  return (
    <Overlay ariaLabel={`${pattern.name} breathing`} onClose={() => onClose(false)}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '18px 20px',
        }}
      >
        <button onClick={() => onClose(false)} className="c-iconbtn c-tap" aria-label="Close">
          <Icon name="x" size={22} />
        </button>
        <Label>{pattern.name}</Label>
        <div style={{ width: 44 }} />
      </div>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
        }}
      >
        {/* The breathing orb, with faint halo rings. */}
        <div
          style={{
            position: 'relative',
            width: 280,
            height: 280,
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <div
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              border: '1px solid var(--line)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              width: '70%',
              height: '70%',
              borderRadius: '50%',
              border: '1px solid var(--line)',
            }}
          />
          <div
            style={{
              width: 180,
              height: 180,
              borderRadius: '50%',
              background:
                'radial-gradient(circle at 38% 32%, color-mix(in oklab, var(--accent) 85%, white) 0%, var(--accent) 45%, color-mix(in oklab, var(--accent) 60%, var(--bg)) 100%)',
              boxShadow: '0 0 70px color-mix(in oklab, var(--accent) 40%, transparent)',
              transform: `scale(${running ? phase.scale : 0.7})`,
              transition: `transform ${running ? phase.secs : 0.6}s cubic-bezier(.42,0,.58,1)`,
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <div style={{ textAlign: 'center', color: 'var(--on-accent)' }}>
              <div
                style={{ fontFamily: 'var(--mono)', fontSize: 34, fontWeight: 500, lineHeight: 1 }}
              >
                {state.secondsLeft}
              </div>
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: 38 }}>
          <div
            style={{
              fontFamily: 'var(--display)',
              fontSize: 30,
              letterSpacing: '-0.01em',
              color: 'var(--text)',
            }}
          >
            {phase.label}
          </div>
          <div
            style={{
              fontFamily: 'var(--mono)',
              fontSize: 12,
              color: 'var(--text-faint)',
              marginTop: 10,
              letterSpacing: '0.1em',
            }}
          >
            CYCLE {state.cycles + 1}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, padding: '0 24px 40px' }}>
        <Button onClick={toggle} variant="ghost" size="lg" icon={running ? 'pauseSolid' : 'play'}>
          {running ? 'Pause' : 'Resume'}
        </Button>
        <Button onClick={() => onClose(true)} variant="primary" size="lg" icon="check">
          I&apos;m calmer
        </Button>
      </div>
    </Overlay>
  );
}
