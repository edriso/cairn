import { useState } from 'react';
import { Button } from '@/components/button';
import { Icon } from '@/components/icon';
import { Label } from '@/components/label';
import { Overlay } from '@/components/overlay';
import type { BreathingPattern } from '@/lib/content';
import { reframes } from '@/lib/content';
import { BreatheRunner } from '@/features/breathe/breathe-runner';

type Phase = 'land' | 'breath' | 'done';

interface PauseInterrupterProps {
  pattern: BreathingPattern;
  onClose: () => void;
  onRidden: () => void;
}

/**
 * The always-available distraction interrupter: noticed the pull, one breath,
 * it passed. Finishing counts an "urge ridden out", a rep for the attention
 * muscle. Shows one screen at a time, never nested.
 */
export function PauseInterrupter({ pattern, onClose, onRidden }: PauseInterrupterProps) {
  const [phase, setPhase] = useState<Phase>('land');
  const [reframe] = useState(() => reframes[Math.floor(Math.random() * reframes.length)]);

  const finish = () => {
    onRidden();
    onClose();
  };

  if (phase === 'breath') {
    return <BreatheRunner pattern={pattern} autoCloseCycles={2} onClose={() => setPhase('done')} />;
  }

  if (phase === 'done') {
    return (
      <Overlay ariaLabel="Urge passed" onClose={onClose} zIndex={80}>
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 32,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: 92,
              height: 92,
              borderRadius: '50%',
              background: 'var(--accent-soft)',
              color: 'var(--accent)',
              display: 'grid',
              placeItems: 'center',
              marginBottom: 24,
            }}
          >
            <Icon name="check" size={44} stroke={2} />
          </div>
          <div
            style={{
              fontFamily: 'var(--display)',
              fontSize: 28,
              letterSpacing: '-0.01em',
              marginBottom: 12,
            }}
          >
            It passed.
          </div>
          <p
            style={{
              maxWidth: 340,
              color: 'var(--text-dim)',
              fontSize: 16,
              lineHeight: 1.6,
              margin: '0 0 30px',
              textWrap: 'pretty',
            }}
          >
            You felt the pull and didn&apos;t follow it. That&apos;s a rep for your attention, they
            add up.
          </p>
          <Button onClick={finish} variant="primary" size="lg" icon="check">
            Back to it
          </Button>
        </div>
      </Overlay>
    );
  }

  // land
  return (
    <Overlay ariaLabel="Pause" onClose={onClose} zIndex={80}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '18px 20px' }}>
        <button onClick={onClose} className="c-iconbtn c-tap" aria-label="Close">
          <Icon name="x" size={22} />
        </button>
      </div>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '20px 30px',
          maxWidth: 440,
          margin: '0 auto',
        }}
      >
        <Label style={{ marginBottom: 20 }}>You hit pause</Label>
        <h1
          style={{
            fontFamily: 'var(--display)',
            fontWeight: 500,
            fontSize: 32,
            letterSpacing: '-0.02em',
            margin: '0 0 16px',
            lineHeight: 1.15,
          }}
        >
          Noticed the pull.
        </h1>
        <p
          style={{
            color: 'var(--text-dim)',
            fontSize: 16.5,
            lineHeight: 1.6,
            margin: '0 0 8px',
            textWrap: 'pretty',
          }}
        >
          That itch to check something? It crests and fades, usually inside ninety seconds.
          Don&apos;t fight it, just breathe through it once.
        </p>
        <p
          style={{
            fontFamily: 'var(--display)',
            fontStyle: 'italic',
            fontSize: 17,
            color: 'var(--accent)',
            margin: '16px 0 36px',
            textWrap: 'pretty',
          }}
        >
          &ldquo;{reframe}&rdquo;
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button onClick={() => setPhase('breath')} variant="primary" size="lg" icon="breathe">
            Take one breath
          </Button>
          <Button onClick={finish} variant="ghost" size="lg">
            I&apos;m good now
          </Button>
        </div>
      </div>
    </Overlay>
  );
}
