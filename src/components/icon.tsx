import type { CSSProperties, ReactElement } from 'react';

export type IconName =
  | 'now'
  | 'focus'
  | 'breathe'
  | 'reflect'
  | 'pause'
  | 'play'
  | 'pauseSolid'
  | 'check'
  | 'arrow'
  | 'chevR'
  | 'chevL'
  | 'x'
  | 'plus'
  | 'restart'
  | 'leaf'
  | 'moon'
  | 'sun'
  | 'flag'
  | 'stones'
  | 'waves'
  | 'sliders'
  | 'sense_see'
  | 'sense_feel'
  | 'sense_hear'
  | 'sense_smell'
  | 'sense_good';

interface IconProps {
  name: IconName;
  size?: number;
  stroke?: number;
  style?: CSSProperties;
}

/**
 * The minimal line-icon set, ported from the design prototype so the look
 * matches exactly. Decorative by default (aria-hidden).
 */
export function Icon({ name, size = 22, stroke = 1.6, style }: IconProps): ReactElement {
  const p = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: stroke,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  const paths: Record<IconName, ReactElement> = {
    now: (
      <>
        <circle {...p} cx="12" cy="12" r="8.5" />
        <path {...p} d="M12 7.5V12l3.2 1.8" />
      </>
    ),
    focus: (
      <>
        <circle {...p} cx="12" cy="12" r="8.5" />
        <circle {...p} cx="12" cy="12" r="3" />
      </>
    ),
    breathe: (
      <>
        <circle {...p} cx="12" cy="12" r="3.4" />
        <path
          {...p}
          d="M12 3v3.4M12 17.6V21M3 12h3.4M17.6 12H21M5.6 5.6l2.4 2.4M16 16l2.4 2.4M18.4 5.6 16 8M8 16l-2.4 2.4"
        />
      </>
    ),
    reflect: (
      <>
        <path {...p} d="M5 5.5A2.5 2.5 0 0 1 7.5 8v10a2 2 0 0 0-2-2H3.5V5.5Z" />
        <path {...p} d="M19 5.5A2.5 2.5 0 0 0 16.5 8v10a2 2 0 0 1 2-2h2V5.5Z" />
        <path {...p} d="M7.5 8H12v8H7.5" />
      </>
    ),
    pause: (
      <>
        <circle {...p} cx="12" cy="12" r="8.5" />
        <path {...p} d="M10 9.5v5M14 9.5v5" />
      </>
    ),
    play: <path {...p} d="M9 6.5 17 12l-8 5.5z" />,
    pauseSolid: <path {...p} d="M9.5 6.5v11M14.5 6.5v11" />,
    check: <path {...p} d="M5 12.5 9.5 17 19 7" />,
    arrow: <path {...p} d="M5 12h13M13 6.5 18.5 12 13 17.5" />,
    chevR: <path {...p} d="M9.5 6l6 6-6 6" />,
    chevL: <path {...p} d="M14.5 6l-6 6 6 6" />,
    x: <path {...p} d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5" />,
    plus: <path {...p} d="M12 5v14M5 12h14" />,
    restart: (
      <>
        <path {...p} d="M5 12a7 7 0 1 0 2-4.9" />
        <path {...p} d="M4.5 4v3.5H8" />
      </>
    ),
    leaf: (
      <>
        <path {...p} d="M6 18C6 9 12 5 19 5c0 9-6 13-13 13Z" />
        <path {...p} d="M9 15c2-3 5-5 8-6" />
      </>
    ),
    moon: <path {...p} d="M19 13.5A7.5 7.5 0 1 1 10.5 5a6 6 0 0 0 8.5 8.5Z" />,
    sun: (
      <>
        <circle {...p} cx="12" cy="12" r="4" />
        <path
          {...p}
          d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19"
        />
      </>
    ),
    flag: <path {...p} d="M6 21V4M6 4h11l-2 3.5L17 11H6" />,
    sliders: (
      <>
        <path {...p} d="M4 7h9M19 7h1M4 12h1M11 12h9M4 17h6M16 17h4" />
        <circle {...p} cx="16" cy="7" r="2.1" />
        <circle {...p} cx="8" cy="12" r="2.1" />
        <circle {...p} cx="13" cy="17" r="2.1" />
      </>
    ),
    stones: (
      <>
        <ellipse {...p} cx="12" cy="18" rx="6.5" ry="2.4" />
        <ellipse {...p} cx="12" cy="12.4" rx="5" ry="2.1" />
        <ellipse {...p} cx="12" cy="7.4" rx="3.4" ry="1.8" />
      </>
    ),
    waves: (
      <>
        <path {...p} d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 1.3 0 1.9-.5 2.5-1" />
        <path
          {...p}
          d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 1.3 0 1.9-.5 2.5-1"
        />
        <path
          {...p}
          d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 1.3 0 1.9-.5 2.5-1"
        />
      </>
    ),
    sense_see: (
      <>
        <path {...p} d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
        <circle {...p} cx="12" cy="12" r="2.6" />
      </>
    ),
    sense_feel: (
      <path
        {...p}
        d="M8 13V6.5a1.5 1.5 0 0 1 3 0V12m0-1.5a1.5 1.5 0 0 1 3 0V12m0-1a1.5 1.5 0 0 1 3 0v4a5 5 0 0 1-5 5h-1.6a4 4 0 0 1-3-1.4L6 16.5a1.6 1.6 0 0 1 2.4-2.1L9.5 16"
      />
    ),
    sense_hear: (
      <>
        <path {...p} d="M8 11a4 4 0 1 1 8 0c0 2-1.5 2.6-1.5 4.5a2.5 2.5 0 0 1-5 0" />
        <path {...p} d="M5.5 6.5A8 8 0 0 1 18.5 6.5" />
      </>
    ),
    sense_smell: (
      <>
        <path
          {...p}
          d="M9 20c-2 0-3.5-1.4-3.5-3.3 0-2.4 2.5-3 2.5-6.2a4 4 0 0 1 8 0c0 3.2 2.5 3.8 2.5 6.2C18.5 18.6 17 20 15 20Z"
        />
        <path {...p} d="M9.5 13a2.5 2.5 0 0 1 5 0" />
      </>
    ),
    sense_good: (
      <path {...p} d="M12 20.5 4.5 13a4.6 4.6 0 0 1 6.5-6.5l1 1 1-1A4.6 4.6 0 0 1 19.5 13Z" />
    ),
  };

  return (
    <svg viewBox="0 0 24 24" width={size} height={size} style={style} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
