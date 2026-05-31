import type { ReactNode } from 'react';
import { Icon } from '@/components/icon';
import { Label } from '@/components/label';
import { Overlay } from '@/components/overlay';
import { ACCENT_OPTIONS, FOCUS_PRESET_ORDER } from '@/lib/constants';
import { breathing } from '@/lib/content';
import { useCairnStore } from '@/store/cairn-store';

interface SettingsOverlayProps {
  onClose: () => void;
}

/** A small, accessible settings panel for theme, accent, and block length. */
export function SettingsOverlay({ onClose }: SettingsOverlayProps) {
  const settings = useCairnStore((state) => state.settings);
  const setTheme = useCairnStore((state) => state.setTheme);
  const setAccent = useCairnStore((state) => state.setAccent);
  const setFocusPreset = useCairnStore((state) => state.setFocusPreset);
  const setBreathPattern = useCairnStore((state) => state.setBreathPattern);

  return (
    <Overlay ariaLabel="Settings" onClose={onClose}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '18px 20px',
        }}
      >
        <button onClick={onClose} className="c-iconbtn c-tap" aria-label="Close">
          <Icon name="x" size={22} />
        </button>
        <Label>Settings</Label>
        <div style={{ width: 44 }} />
      </div>

      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '8px 22px 40px',
          maxWidth: 460,
          width: '100%',
          margin: '0 auto',
        }}
      >
        <Section label="Theme">
          <PillGroup
            options={[
              { value: 'dark', label: 'Dark' },
              { value: 'light', label: 'Light' },
            ]}
            selected={settings.theme}
            onSelect={(value) => setTheme(value === 'light' ? 'light' : 'dark')}
          />
        </Section>

        <Section label="Accent">
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {ACCENT_OPTIONS.map((option) => {
              const isSelected = settings.accent.toLowerCase() === option.value.toLowerCase();
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setAccent(option.value)}
                  aria-label={option.label}
                  aria-pressed={isSelected}
                  className="c-tap"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: option.value,
                    border: isSelected ? '2px solid var(--text)' : '2px solid transparent',
                    boxShadow: '0 0 0 1px var(--line)',
                    cursor: 'pointer',
                  }}
                />
              );
            })}
          </div>
        </Section>

        <Section label="Focus block length">
          <PillGroup
            options={FOCUS_PRESET_ORDER.map((id) => ({ value: id, label: id }))}
            selected={settings.focusPreset}
            onSelect={(value) => {
              const match = FOCUS_PRESET_ORDER.find((id) => id === value);
              if (match) {
                setFocusPreset(match);
              }
            }}
          />
        </Section>

        <Section label="Default breathing">
          <PillGroup
            options={Object.values(breathing).map((pattern) => ({
              value: pattern.id,
              label: pattern.name,
            }))}
            selected={settings.breathPattern}
            onSelect={(value) => setBreathPattern(value === 'relax' ? 'relax' : 'box')}
          />
        </Section>
      </div>
    </Overlay>
  );
}

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div style={{ marginBottom: 26 }}>
      <Label style={{ marginBottom: 12 }}>{label}</Label>
      {children}
    </div>
  );
}

interface PillOption {
  value: string;
  label: string;
}

function PillGroup({
  options,
  selected,
  onSelect,
}: {
  options: PillOption[];
  selected: string;
  onSelect: (value: string) => void;
}) {
  return (
    <div role="group" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      {options.map((option) => {
        const isSelected = option.value === selected;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onSelect(option.value)}
            aria-pressed={isSelected}
            className="c-tap"
            style={{
              padding: '10px 16px',
              borderRadius: 999,
              cursor: 'pointer',
              fontFamily: 'inherit',
              fontSize: 14,
              fontWeight: 600,
              background: isSelected ? 'var(--accent-soft)' : 'transparent',
              color: isSelected ? 'var(--accent)' : 'var(--text-dim)',
              border: `1px solid ${isSelected ? 'var(--accent-line)' : 'var(--line)'}`,
            }}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
