import { NavLink, Outlet } from 'react-router-dom';
import { useApplyTheme } from '@/hooks/use-apply-theme';
import { useCairnStore } from '@/store/cairn-store';
import { useOverlayStore } from '@/store/overlay-store';
import { Icon, type IconName } from './icon';
import { OverlayHost } from './overlay-host';

interface NavItem {
  to: string;
  label: string;
  icon: IconName;
  end?: boolean;
}

const NAV: NavItem[] = [
  { to: '/', label: 'Now', icon: 'now', end: true },
  { to: '/focus', label: 'Focus', icon: 'focus' },
  { to: '/breathe', label: 'Breathe', icon: 'breathe' },
  { to: '/reflect', label: 'Reflect', icon: 'reflect' },
];

/**
 * The shell around every screen: a side rail on desktop, a bottom bar plus a
 * floating Pause button on mobile, the routed screen in the middle, and the
 * full-screen overlays on top.
 */
export function AppLayout() {
  const theme = useCairnStore((state) => state.settings.theme);
  const accent = useCairnStore((state) => state.settings.accent);
  useApplyTheme(theme, accent);

  const openPause = useOverlayStore((state) => state.openPause);
  const openSettings = useOverlayStore((state) => state.openSettings);

  return (
    <div className="c-app">
      {/* Desktop side rail */}
      <nav className="c-rail" aria-label="Main">
        <div className="c-brand">
          <span className="c-logo">
            <Icon name="stones" size={21} />
          </span>
          <span>Cairn</span>
        </div>
        <div className="c-rail-items">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => 'c-navitem c-tap' + (isActive ? ' is-on' : '')}
            >
              <Icon name={item.icon} size={20} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <button onClick={openSettings} className="c-navitem c-tap" type="button">
            <Icon name="sliders" size={20} />
            <span>Settings</span>
          </button>
          <button onClick={openPause} className="c-pausebtn c-tap" type="button">
            <Icon name="pause" size={18} />
            <span>Pause</span>
          </button>
        </div>
      </nav>

      {/* Routed screen */}
      <main className="c-main">
        <div className="c-col">
          <Outlet />
        </div>
      </main>

      {/* Mobile settings control, top right */}
      <div className="c-mobile-top">
        <button
          onClick={openSettings}
          className="c-iconbtn c-tap"
          type="button"
          aria-label="Settings"
        >
          <Icon name="sliders" size={20} />
        </button>
      </div>

      {/* Mobile bottom bar */}
      <nav className="c-bottom" aria-label="Main">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => 'c-tabbtn c-tap' + (isActive ? ' is-on' : '')}
          >
            <Icon name={item.icon} size={22} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Mobile floating Pause button */}
      <button onClick={openPause} className="c-fab c-tap" type="button" aria-label="Pause">
        <Icon name="pause" size={24} />
      </button>

      <OverlayHost />
    </div>
  );
}
