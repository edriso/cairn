import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/button';

const schema = z.object({
  intention: z.string().trim().min(1, 'Name one thing that matters today'),
});
type IntentionForm = z.infer<typeof schema>;

/** The little form for setting today's intention (the "Arrive" step). */
export function IntentionField({ onSet }: { onSet: (value: string) => void }) {
  const { register, handleSubmit, watch } = useForm<IntentionForm>({
    resolver: zodResolver(schema),
    defaultValues: { intention: '' },
  });
  const value = watch('intention');

  const submit = handleSubmit((data) => onSet(data.intention.trim()));

  return (
    <form onSubmit={submit} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <input
        {...register('intention')}
        placeholder="One thing that matters today…"
        aria-label="Today's intention"
        className="c-input"
        style={{ flex: 1, minWidth: 180 }}
        autoFocus
      />
      <Button type="submit" variant="primary" icon="check" disabled={!value.trim()}>
        Set
      </Button>
    </form>
  );
}
