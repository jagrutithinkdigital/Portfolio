import { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'works', label: 'Works' },
  { id: 'contact', label: 'Contact' },
];

const MENU_SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jagruti-jadhav-462a83255' },
  { label: 'Email', href: 'mailto:jagrutijadhav3170@gmail.com' },
  { label: 'Call', href: 'tel:+919145528661' },
];

export default function Header({
  activeSection = 'hero',
  scrollProgress = 0,
  onNavigate,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id) => {
    setMenuOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="site-header" data-intro-header>
        <nav className="header-nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>

        <button
          type="button"
          className={`menu-toggle-btn ${menuOpen ? 'is-open' : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle fullscreen menu"
        >
          <span className="menu-bars" aria-hidden="true">
            <span className="menu-bar" data-menu-icon-bar />
            <span className="menu-bar" data-menu-icon-bar />
          </span>
          <span className="menu-btn-label">{menuOpen ? 'Close' : 'Menu'}</span>
        </button>

        <div className="header-progress-track" data-header-scroll-progress aria-hidden="true">
          <div
            className="header-progress-fill"
            style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
          />
        </div>
      </header>

      {/* FULLSCREEN EDITORIAL MENU OVERLAY */}
      <div
        className={`fullscreen-menu ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="fullscreen-menu-inner">
          <div className="fullscreen-menu-top">
            <span className="chapter-tag">Navigation · Jagruti Jadhav</span>
            <button
              type="button"
              className="menu-close-pill"
              onClick={() => setMenuOpen(false)}
              data-menu-close
            >
              Close ✕
            </button>
          </div>

          <ul className="fullscreen-nav-list">
            {NAV_ITEMS.map((item, idx) => (
              <li
                key={item.id}
                className="fullscreen-nav-item"
                style={{ '--menu-delay': `${0.08 + idx * 0.07}s` }}
              >
                <button
                  type="button"
                  className={`fullscreen-nav-btn ${
                    activeSection === item.id ? 'is-active' : ''
                  }`}
                  onClick={() => handleNavClick(item.id)}
                >
                  <span className="fullscreen-nav-label">{item.label}</span>
                  <span className="fullscreen-nav-arrow">↗</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="fullscreen-menu-bottom">
            <div className="fullscreen-socials">
              {MENU_SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="fullscreen-social-link"
                >
                  {social.label} ↗
                </a>
              ))}
            </div>
            <span className="fullscreen-copy">© 2026 — Jagruti Jadhav</span>
          </div>
        </div>
      </div>
    </>
  );
}
