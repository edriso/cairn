import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { Label } from '@/components/label';
import { FOCUS_PRESETS } from '@/lib/constants';
import { useCairnStore } from '@/store/cairn-store';
import { useOverlayStore } from '@/store/overlay-store';

export function FocusScreen() {
  const intention = useCairnStore((state) => state.data.intention);
  const focusPreset = useCairnStore((state) => state.settings.focusPreset);
  const openFocus = useOverlayStore((state) => state.openFocus);
  const preset = FOCUS_PRESETS[focusPreset];

  return (
    <div className="c-screen">
      <header style={{ marginBottom: 24 }}>
        <h1
          style={{
            fontFamily: 'var(--display)',
            fontWeight: 500,
            margin: 0,
            fontSize: 32,
            letterSpacing: '-0.02em',
          }}
        >
          Focus
        </h1>
        <p
          style={{
            margin: '8px 0 0',
            color: 'var(--text-dim)',
            fontSize: 15.5,
            lineHeight: 1.5,
            textWrap: 'pretty',
          }}
        >
          One task, one short block. Put the phone in another room, even face-down on the desk, it
          pulls at you.
        </p>
      </header>

      <Card accent pad={26} style={{ marginBottom: 16, textAlign: 'center' }}>
        <Label style={{ marginBottom: 18 }}>{focusPreset} · minutes</Label>
        <div
          style={{
            fontFamily: 'var(--mono)',
            fontSize: 58,
            fontWeight: 400,
            letterSpacing: '-0.02em',
            lineHeight: 1,
            color: 'var(--text)',
          }}
        >
          {String(preset.focusMinutes).padStart(2, '0')}:00
        </div>
        {intention && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              marginTop: 20,
              color: 'var(--text-dim)',
              fontSize: 14,
            }}
          >
            <Icon name="flag" size={15} style={{ color: 'var(--accent)' }} /> {intention}
          </div>
        )}
        <div style={{ marginTop: 24 }}>
          <Button onClick={openFocus} variant="primary" size="lg" icon="play">
            Begin block
          </Button>
        </div>
      </Card>

      <Card
        pad={20}
        style={{
          display: 'flex',
          gap: 13,
          alignItems: 'flex-start',
          background: 'var(--surface-2)',
        }}
      >
        <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 1 }}>
          <Icon name="focus" size={19} />
        </span>
        <div>
          <div style={{ fontWeight: 600, marginBottom: 4 }}>Why short blocks?</div>
          <p
            style={{
              margin: 0,
              fontSize: 13.5,
              lineHeight: 1.55,
              color: 'var(--text-dim)',
              textWrap: 'pretty',
            }}
          >
            A short attention span isn&apos;t a flaw to fight, it&apos;s a starting point to train.
            Finish a small block, feel the win, and the next one gets easier. Length grows in
            settings when you&apos;re ready.
          </p>
        </div>
      </Card>
    </div>
  );
}
