import { Icon, type IconName } from './icon';

interface StatProps {
  value: number | string;
  label: string;
  icon: IconName;
}

/** A small stat chip used in the "today so far" row on the Now screen. */
export function Stat({ value, label, icon }: StatProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: 11,
          background: 'var(--surface-2)',
          color: 'var(--accent)',
          display: 'grid',
          placeItems: 'center',
          flexShrink: 0,
        }}
      >
        <Icon name={icon} size={19} />
      </div>
      <div>
        <div
          style={{
            fontFamily: 'var(--mono)',
            fontSize: 19,
            fontWeight: 500,
            lineHeight: 1,
            color: 'var(--text)',
          }}
        >
          {value}
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 3 }}>{label}</div>
      </div>
    </div>
  );
}
