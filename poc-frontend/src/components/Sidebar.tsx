import type { ReactElement } from 'react';

export type Ansicht = 'dashboard' | 'faelle' | 'audit' | 'einstellungen';

const ICONS: Record<Ansicht, ReactElement> = {
  dashboard: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="2.5" y="2.5" width="6" height="6" rx="1" />
      <rect x="11.5" y="2.5" width="6" height="6" rx="1" />
      <rect x="2.5" y="11.5" width="6" height="6" rx="1" />
      <rect x="11.5" y="11.5" width="6" height="6" rx="1" />
    </svg>
  ),
  faelle: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="7.5" cy="6" r="2.5" />
      <path d="M2.5 16c0-2.5 2.2-4 5-4s5 1.5 5 4" strokeLinecap="round" />
      <circle cx="14.5" cy="6.5" r="1.8" />
      <path d="M12.8 9.5c2 .3 3.7 1.6 3.7 3.8" strokeLinecap="round" />
    </svg>
  ),
  audit: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="10" cy="10" r="7.2" />
      <path d="M10 6v4l3 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  einstellungen: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="10" cy="10" r="2.6" />
      <path d="M10 3v2.2M10 14.8V17M3 10h2.2M14.8 10H17M5.1 5.1l1.6 1.6M13.3 13.3l1.6 1.6M14.9 5.1l-1.6 1.6M6.7 13.3l-1.6 1.6" strokeLinecap="round" />
    </svg>
  ),
};

const LABELS: Record<Ansicht, string> = {
  dashboard: 'Dashboard',
  faelle: 'Fälle',
  audit: 'Audit-Log',
  einstellungen: 'Einstellungen',
};

export function Sidebar({ aktiv, onWechseln }: { aktiv: Ansicht; onWechseln: (a: Ansicht) => void }) {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <span className="sidebar__brand-name">CareConnect</span>
        <span className="sidebar__brand-sub">PoC</span>
      </div>
      <nav className="sidebar__nav">
        {(Object.keys(LABELS) as Ansicht[]).map((key) => (
          <button
            key={key}
            type="button"
            className={aktiv === key ? 'sidebar__item sidebar__item--aktiv' : 'sidebar__item'}
            onClick={() => onWechseln(key)}
          >
            <span className="sidebar__icon">{ICONS[key]}</span>
            {LABELS[key]}
          </button>
        ))}
      </nav>
    </aside>
  );
}
