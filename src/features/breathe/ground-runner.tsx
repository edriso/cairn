import { useState } from 'react';
import { Button } from '@/components/button';
import { Icon, type IconName } from '@/components/icon';
import { Label } from '@/components/label';
import { Overlay } from '@/components/overlay';
import { type GroundingSense, grounding } from '@/lib/content';

const SENSE_ICON: Record<GroundingSense, IconName> = {
  see: 'sense_see',
  feel: 'sense_feel',
  hear: 'sense_hear',
  smell: 'sense_smell',
  good: 'sense_good',
};

interface GroundRunnerProps {
  onClose: (completed?: boolean) => void;
}

/** The 5-4-3-2-1 sensory grounding walk-through. */
export function GroundRunner({ onClose }: GroundRunnerProps) {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);
  const step = grounding.steps[index];

  if (done) {
    return (
      <Overlay ariaLabel="Grounding complete" onClose={() => onClose(true)}>
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 30,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: '50%',
              background: 'var(--accent-soft)',
              color: 'var(--accent)',
              display: 'grid',
              placeItems: 'center',
              marginBottom: 26,
            }}
          >
            <Icon name="leaf" size={46} />
          </div>
          <div
            style={{
              fontFamily: 'var(--display)',
              fontSize: 30,
              letterSpacing: '-0.01em',
              marginBottom: 12,
            }}
          >
            You&apos;re here.
          </div>
          <p
            style={{
              maxWidth: 360,
              color: 'var(--text-dim)',
              fontSize: 16,
              lineHeight: 1.6,
              margin: '0 0 30px',
              textWrap: 'pretty',
            }}
          >
            Back in the room, back in your body. The noise has a little less hold now. That&apos;s
            enough.
          </p>
          <Button onClick={() => onClose(true)} variant="primary" size="lg" icon="check">
            Done
          </Button>
        </div>
      </Overlay>
    );
  }

  return (
    <Overlay ariaLabel="Grounding" onClose={() => onClose(false)}>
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
        <Label>{grounding.name}</Label>
        <div style={{ width: 44 }} />
      </div>

      {/* progress dots */}
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', padding: '4px 0 8px' }}>
        {grounding.steps.map((_, dotIndex) => (
          <div
            key={dotIndex}
            style={{
              width: dotIndex === index ? 26 : 8,
              height: 8,
              borderRadius: 99,
              background: dotIndex <= index ? 'var(--accent)' : 'var(--surface-2)',
              transition: 'all .3s ease',
            }}
          />
        ))}
      </div>

      <div
        key={index}
        className="c-fade"
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '20px 28px',
          maxWidth: 460,
          margin: '0 auto',
        }}
      >
        <div style={{ position: 'relative', marginBottom: 30 }}>
          <div
            style={{
              width: 132,
              height: 132,
              borderRadius: '50%',
              background: 'var(--surface)',
              border: '1px solid var(--accent-line)',
              color: 'var(--accent)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <Icon name={SENSE_ICON[step.sense]} size={56} stroke={1.4} />
          </div>
          <div
            style={{
              position: 'absolute',
              top: -6,
              right: -6,
              width: 46,
              height: 46,
              borderRadius: '50%',
              background: 'var(--accent)',
              color: 'var(--on-accent)',
              display: 'grid',
              placeItems: 'center',
              fontFamily: 'var(--display)',
              fontSize: 24,
              fontWeight: 600,
            }}
          >
            {step.n}
          </div>
        </div>
        <h2
          style={{
            fontFamily: 'var(--display)',
            fontSize: 27,
            letterSpacing: '-0.01em',
            margin: '0 0 12px',
            lineHeight: 1.2,
          }}
        >
          {step.prompt}
        </h2>
        <p
          style={{
            color: 'var(--text-dim)',
            fontSize: 15.5,
            lineHeight: 1.55,
            margin: 0,
            textWrap: 'pretty',
          }}
        >
          {step.hint}
        </p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, padding: '0 24px 40px' }}>
        {index > 0 && (
          <Button onClick={() => setIndex(index - 1)} variant="ghost" size="lg" icon="chevL">
            Back
          </Button>
        )}
        <Button
          onClick={() =>
            index + 1 >= grounding.steps.length ? setDone(true) : setIndex(index + 1)
          }
          variant="primary"
          size="lg"
          iconRight="arrow"
        >
          {index + 1 >= grounding.steps.length ? 'Finish' : 'Next'}
        </Button>
      </div>
    </Overlay>
  );
}
