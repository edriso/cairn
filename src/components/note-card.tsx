import { useState } from 'react';
import { notes } from '@/lib/content';
import { Card } from './card';
import { Icon } from './icon';

/** A calm, evidence-based note. One is picked at random per visit. */
export function NoteCard() {
  const [index] = useState(() => Math.floor(Math.random() * notes.length));
  return (
    <Card
      pad={18}
      style={{ display: 'flex', gap: 13, alignItems: 'flex-start', background: 'var(--surface-2)' }}
    >
      <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 1 }}>
        <Icon name="leaf" size={19} />
      </span>
      <p
        style={{
          margin: 0,
          fontSize: 13.5,
          lineHeight: 1.55,
          color: 'var(--text-dim)',
          textWrap: 'pretty',
        }}
      >
        {notes[index]}
      </p>
    </Card>
  );
}
