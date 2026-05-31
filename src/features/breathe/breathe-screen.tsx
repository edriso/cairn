import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { breathing, grounding } from '@/lib/content';
import { useOverlayStore } from '@/store/overlay-store';

export function BreatheScreen() {
  const openBreathe = useOverlayStore((state) => state.openBreathe);
  const openGround = useOverlayStore((state) => state.openGround);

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
          Breathe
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
          When the pressure climbs. Even ten slow breaths measurably steady the mind.
        </p>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {Object.values(breathing).map((pattern) => (
          <Card
            key={pattern.id}
            pad={20}
            onClick={() => openBreathe(pattern.id)}
            ariaLabel={`Start ${pattern.name}`}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: '50%',
                  flexShrink: 0,
                  background:
                    'radial-gradient(circle at 38% 32%, color-mix(in oklab, var(--accent) 80%, white), var(--accent))',
                  boxShadow: '0 0 24px color-mix(in oklab, var(--accent) 35%, transparent)',
                }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                  <h3
                    style={{
                      fontFamily: 'var(--display)',
                      fontWeight: 500,
                      fontSize: 19,
                      margin: 0,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {pattern.name}
                  </h3>
                  <span
                    style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text-faint)' }}
                  >
                    {pattern.ratio}
                  </span>
                </div>
                <p
                  style={{
                    margin: '5px 0 0',
                    fontSize: 13.5,
                    color: 'var(--text-dim)',
                    lineHeight: 1.45,
                    textWrap: 'pretty',
                  }}
                >
                  {pattern.blurb}
                </p>
              </div>
              <span style={{ color: 'var(--text-faint)' }}>
                <Icon name="chevR" size={20} />
              </span>
            </div>
          </Card>
        ))}

        <Card pad={20} onClick={openGround} ariaLabel="Start grounding">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                flexShrink: 0,
                background: 'var(--surface-2)',
                color: 'var(--accent)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Icon name="sense_see" size={24} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <h3
                  style={{
                    fontFamily: 'var(--display)',
                    fontWeight: 500,
                    fontSize: 19,
                    margin: 0,
                    letterSpacing: '-0.01em',
                  }}
                >
                  Grounding
                </h3>
                <span
                  style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text-faint)' }}
                >
                  {grounding.name}
                </span>
              </div>
              <p
                style={{
                  margin: '5px 0 0',
                  fontSize: 13.5,
                  color: 'var(--text-dim)',
                  lineHeight: 1.45,
                  textWrap: 'pretty',
                }}
              >
                {grounding.blurb}
              </p>
            </div>
            <span style={{ color: 'var(--text-faint)' }}>
              <Icon name="chevR" size={20} />
            </span>
          </div>
        </Card>
      </div>
    </div>
  );
}
