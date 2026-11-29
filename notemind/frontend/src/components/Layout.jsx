import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';

const NAV = [
  { to: '/', label: 'Dashboard', icon: '🏠' },
  { to: '/lecture', label: 'Live Lecture', icon: '🎓' },
  { to: '/meeting', label: 'Meeting Mode', icon: '👥' },
  { to: '/materials', label: 'Study Materials', icon: '📎' },
  { to: '/notes', label: 'My Notes', icon: '🗒️' },
  { to: '/mindmaps', label: 'Mind Maps', icon: '🧠' },
  { to: '/assistant', label: 'AI Assistant', icon: '💬' },
  { to: '/history', label: 'History', icon: '🕘' },
];

const TITLES = {
  '/': 'Dashboard',
  '/lecture': 'Live Lecture',
  '/meeting': 'Meeting Mode',
  '/materials': 'Upload Study Materials',
  '/notes': 'My Notes',
  '/mindmaps': 'Mind Maps',
  '/assistant': 'AI Assistant',
  '/history': 'Lecture & Meeting History',
};

export default function Layout({ children }) {
  const { status } = useApp();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const title = TITLES[pathname] || 'NoteMind';

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
        <div className="brand">
          <div className="brand-logo">N</div>
          <div>
            <div className="brand-name">NoteMind</div>
            <div className="brand-sub">AI-Powered Live Notes</div>
          </div>
        </div>
        <nav>
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button className="btn ghost sm menu-toggle" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">☰</button>
            <h2>{title}</h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className={`chip ${status.online ? 'on' : 'off'}`}>{status.online ? 'Backend online' : 'Backend offline'}</span>
            <span className={`chip ${status.aiConfigured ? 'on' : 'warn'}`}>{status.aiConfigured ? 'AI ready' : 'AI key not set'}</span>
            {status.demoMode && <span className="chip warn">Demo mode</span>}
          </div>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}
