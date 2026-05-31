import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Label } from '@/components/label';
import { prompts } from '@/lib/content';
import { formatShortDate } from '@/lib/date';
import { useCairnStore } from '@/store/cairn-store';

const schema = z.object({ text: z.string().trim().min(1) });
type ReflectForm = z.infer<typeof schema>;

export function ReflectScreen() {
  const reflections = useCairnStore((state) => state.data.reflections);
  const addReflection = useCairnStore((state) => state.addReflection);
  const [prompt] = useState(() => prompts[Math.floor(Math.random() * prompts.length)]);
  const [saved, setSaved] = useState(false);

  const { register, handleSubmit, watch, reset } = useForm<ReflectForm>({
    resolver: zodResolver(schema),
    defaultValues: { text: '' },
  });
  const text = watch('text');

  const submit = handleSubmit((data) => {
    addReflection({ prompt, text: data.text.trim(), at: Date.now() });
    reset({ text: '' });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  });

  const earlier = reflections.slice().reverse().slice(0, 8);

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
          Release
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
          A line or two to set the day down. No one reads this but you.
        </p>
      </header>

      <Card pad={22} style={{ marginBottom: 18 }}>
        <form onSubmit={submit}>
          <p
            style={{
              fontFamily: 'var(--display)',
              fontSize: 21,
              fontStyle: 'italic',
              letterSpacing: '-0.01em',
              margin: '0 0 16px',
              color: 'var(--text)',
              lineHeight: 1.35,
              textWrap: 'pretty',
            }}
          >
            {prompt}
          </p>
          <textarea
            {...register('text')}
            placeholder="Write freely…"
            rows={4}
            aria-label="Your reflection"
            className="c-input"
            style={{ width: '100%', resize: 'vertical', lineHeight: 1.55, fontFamily: 'inherit' }}
          />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: 14,
            }}
          >
            <span
              style={{
                fontSize: 13,
                color: 'var(--accent)',
                opacity: saved ? 1 : 0,
                transition: 'opacity .3s',
              }}
            >
              Set down. Rest now.
            </span>
            <Button type="submit" variant="primary" icon="check" disabled={!text.trim()}>
              Set it down
            </Button>
          </div>
        </form>
      </Card>

      {earlier.length > 0 && (
        <>
          <Label style={{ marginBottom: 12 }}>Earlier</Label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {earlier.map((entry) => (
              <Card key={entry.at} pad={16}>
                <div style={{ fontSize: 12, color: 'var(--text-faint)', marginBottom: 7 }}>
                  {formatShortDate(new Date(entry.at))} ·{' '}
                  <span style={{ fontStyle: 'italic' }}>{entry.prompt}</span>
                </div>
                <div
                  style={{
                    fontSize: 15,
                    color: 'var(--text)',
                    lineHeight: 1.5,
                    whiteSpace: 'pre-wrap',
                    textWrap: 'pretty',
                  }}
                >
                  {entry.text}
                </div>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
