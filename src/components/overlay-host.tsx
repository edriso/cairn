import { FOCUS_PRESETS } from '@/lib/constants';
import { breathing } from '@/lib/content';
import { useCairnStore } from '@/store/cairn-store';
import { useOverlayStore } from '@/store/overlay-store';
import { FocusRunner } from '@/features/focus/focus-runner';
import { BreatheRunner } from '@/features/breathe/breathe-runner';
import { GroundRunner } from '@/features/breathe/ground-runner';
import { PauseInterrupter } from '@/features/pause/pause-interrupter';
import { SettingsOverlay } from '@/features/settings/settings-overlay';

/**
 * Renders whichever full-screen overlay is currently open, wired to the store.
 * Only ever one overlay is mounted at a time.
 */
export function OverlayHost() {
  const overlay = useOverlayStore((state) => state.overlay);
  const close = useOverlayStore((state) => state.close);

  const focusPreset = useCairnStore((state) => state.settings.focusPreset);
  const breathPattern = useCairnStore((state) => state.settings.breathPattern);
  const intention = useCairnStore((state) => state.data.intention);
  const addBlock = useCairnStore((state) => state.addBlock);
  const addUrgeRidden = useCairnStore((state) => state.addUrgeRidden);

  if (!overlay) {
    return null;
  }

  switch (overlay.type) {
    case 'focus':
      return (
        <FocusRunner
          config={FOCUS_PRESETS[focusPreset]}
          intention={intention}
          onClose={close}
          onBlockDone={addBlock}
        />
      );
    case 'breathe':
      return <BreatheRunner pattern={breathing[overlay.patternId]} onClose={() => close()} />;
    case 'ground':
      return <GroundRunner onClose={() => close()} />;
    case 'pause':
      return (
        <PauseInterrupter
          pattern={breathing[breathPattern]}
          onClose={close}
          onRidden={addUrgeRidden}
        />
      );
    case 'settings':
      return <SettingsOverlay onClose={close} />;
  }
}
