import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { Label } from '@/components/label';
import { NoteCard } from '@/components/note-card';
import { Stat } from '@/components/stat';
import { ritual, reframes } from '@/lib/content';
import { FOCUS_PRESETS } from '@/lib/constants';
import { formatLongDate } from '@/lib/date';
import { computeNextStone, ritualStepStatus } from '@/lib/next-stone';
import { useCairnStore } from '@/store/cairn-store';
import { useOverlayStore } from '@/store/overlay-store';
import { IntentionField } from './intention-field';

function greeting(hour: number): string {
  if (hour < 12) {
    return 'Good morning';
  }
  if (hour < 18) {
    return 'Good afternoon';
  }
  return 'Good evening';
}

export function NowScreen() {
  const navigate = useNavigate();
  const data = useCairnStore((state) => state.data);
  const focusPreset = useCairnStore((state) => state.settings.focusPreset);
  const setIntention = useCairnStore((state) => state.setIntention);
  const openFocus = useOverlayStore((state) => state.openFocus);
  const [reframe] = useState(() => reframes[Math.floor(Math.random() * reframes.length)]);

  const now = new Date();
  const hour = now.getHours();
  const ctx = {
    hasIntention: data.intention.length > 0,
    reflected: data.reflectedToday,
    blocks: data.blocks,
    hour,
  };
  const nextId = computeNextStone(ctx);
  const next = ritual.find((step) => step.id === nextId) ?? ritual[0];
  const focusMinutes = FOCUS_PRESETS[focusPreset].focusMinutes;

  return (
    <div className="c-screen">
      <header style={{ marginBottom: 26 }}>
        <Label style={{ marginBottom: 10 }}>{formatLongDate(now)}</Label>
        <h1
          style={{
            fontFamily: 'var(--display)',
            fontWeight: 500,
            margin: 0,
            fontSize: 34,
            letterSpacing: '-0.02em',
            lineHeight: 1.05,
          }}
        >
          {greeting(hour)}.
        </h1>
        <p
          style={{
            margin: '10px 0 0',
            color: 'var(--text-dim)',
            fontSize: 16,
            lineHeight: 1.5,
            fontStyle: 'italic',
            fontFamily: 'var(--display)',
          }}
        >
          &ldquo;{reframe}&rdquo;
        </p>
      </header>

      {/* The next stone, the single hero call to action */}
      <Card accent pad={0} style={{ marginBottom: 16, overflow: 'hidden' }}>
        <div style={{ padding: '24px 24px 22px' }}>
          <Label style={{ marginBottom: 14, color: 'var(--accent)' }}>The next stone</Label>
          <h2
            style={{
              fontFamily: 'var(--display)',
              fontWeight: 500,
              fontSize: 26,
              letterSpacing: '-0.01em',
              margin: '0 0 8px',
            }}
          >
            {next.verb}
          </h2>
          <p
            style={{
              margin: '0 0 20px',
              color: 'var(--text-dim)',
              fontSize: 15,
              lineHeight: 1.55,
              textWrap: 'pretty',
            }}
          >
            {next.line}
          </p>

          {nextId === 'arrive' && <IntentionField onSet={setIntention} />}

          {nextId === 'focus' && (
            <div>
              {data.intention && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 9,
                    marginBottom: 16,
                    color: 'var(--text-dim)',
                    fontSize: 14,
                  }}
                >
                  <Icon name="flag" size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                  <span>
                    Today: <span style={{ color: 'var(--text)' }}>{data.intention}</span>
                  </span>
                </div>
              )}
              <Button
                onClick={openFocus}
                variant="primary"
                size="lg"
                icon="play"
                style={{ width: '100%' }}
              >
                Start a {focusMinutes}-minute block
              </Button>
            </div>
          )}

          {nextId === 'release' && (
            <Button
              onClick={() => navigate('/reflect')}
              variant="primary"
              size="lg"
              icon="reflect"
              style={{ width: '100%' }}
            >
              Reflect on the day
            </Button>
          )}
        </div>
      </Card>

      {/* Today so far */}
      <Card pad={20} style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Stat
            value={data.blocks}
            label={data.blocks === 1 ? 'focus block' : 'focus blocks'}
            icon="focus"
          />
          <Stat value={data.urges} label="urges ridden out" icon="pause" />
          <Stat value={data.streak} label="day streak" icon="stones" />
        </div>
      </Card>

      {/* The ritual, laid out */}
      <Label style={{ marginBottom: 12 }}>Today&rsquo;s rhythm</Label>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 22 }}>
        {ritual.map((step, index) => {
          const status = ritualStepStatus(step.id, ctx, nextId);
          return (
            <div
              key={step.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '13px 16px',
                borderRadius: 'var(--radius)',
                background: status === 'now' ? 'var(--accent-soft)' : 'var(--surface)',
                border: `1px solid ${status === 'now' ? 'var(--accent-line)' : 'var(--line)'}`,
              }}
            >
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  flexShrink: 0,
                  display: 'grid',
                  placeItems: 'center',
                  background: status === 'done' ? 'var(--accent)' : 'transparent',
                  color: status === 'done' ? 'var(--on-accent)' : 'var(--text-faint)',
                  border: status === 'done' ? 'none' : '1.5px solid var(--line)',
                  fontFamily: 'var(--mono)',
                  fontSize: 13,
                }}
              >
                {status === 'done' ? <Icon name="check" size={17} stroke={2.2} /> : index + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontWeight: 600,
                    letterSpacing: '-0.01em',
                    color: status === 'todo' ? 'var(--text-dim)' : 'var(--text)',
                  }}
                >
                  {step.title}
                </div>
              </div>
              {status === 'now' && <Label style={{ color: 'var(--accent)' }}>now</Label>}
            </div>
          );
        })}
      </div>

      <NoteCard />
    </div>
  );
}
