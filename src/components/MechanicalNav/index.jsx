import { useState, useEffect, useCallback } from 'react';

const NAV_ITEMS = [
  { label: 'Home',     href: '#home'    },
  { label: 'About',    href: '#about'   },
  { label: 'Projects', href: '#projects'},
  { label: 'Skills',   href: '#skills'  },
  { label: 'Contact',  href: '#contact' },
];

function ClampIcon({ angle }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ transform: `rotate(${angle}deg)`, transition: 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)' }}>
      <circle cx="14" cy="14" r="10" stroke="var(--silver)" strokeWidth="1.5" fill="none" />
      <circle cx="14" cy="14" r="3" fill="var(--rose)" />
      <line x1="14" y1="4" x2="14" y2="10" stroke="var(--silver)" strokeWidth="2" strokeLinecap="round" />
      <line x1="14" y1="18" x2="14" y2="24" stroke="var(--silver)" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

export default function MechanicalNav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = NAV_ITEMS.map(({ href }) => document.querySelector(href));
      const idx = sections.reduce((acc, el, i) => {
        if (!el) return acc;
        const rect = el.getBoundingClientRect();
        return rect.top <= window.innerHeight * 0.5 ? i : acc;
      }, 0);
      setActive(idx);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const clampAngle = active * (360 / NAV_ITEMS.length);

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        padding: '0 2rem',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled ? 'rgba(26,5,8,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(192,192,192,0.08)' : 'none',
        transition: 'background 0.4s ease, backdrop-filter 0.4s ease, border-bottom 0.4s ease',
      }}
    >
      {/* Logo / clamp indicator */}
      <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
        <ClampIcon angle={clampAngle} />
        <span style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.2rem', color: 'var(--cream)', letterSpacing: '0.05em' }}>
          Portfolio
        </span>
      </a>

      {/* Desktop links */}
      <ul
        style={{
          display: 'flex',
          gap: '2rem',
          listStyle: 'none',
          margin: 0, padding: 0,
        }}
        className="hidden md:flex"
      >
        {NAV_ITEMS.map(({ label, href }, i) => (
          <li key={label}>
            <a
              href={href}
              style={{
                textDecoration: 'none',
                fontSize: '0.8rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: active === i ? 'var(--rose)' : 'rgba(245,240,240,0.6)',
                transition: 'color 0.3s ease',
                position: 'relative',
              }}
              onMouseEnter={(e) => (e.target.style.color = 'var(--cream)')}
              onMouseLeave={(e) => (e.target.style.color = active === i ? 'var(--rose)' : 'rgba(245,240,240,0.6)')}
            >
              {label}
              {active === i && (
                <span
                  style={{
                    position: 'absolute', bottom: '-4px', left: 0, right: 0,
                    height: '1px', background: 'var(--rose)',
                  }}
                />
              )}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen((v) => !v)}
        style={{
          background: 'none', border: 'none', cursor: 'pointer', padding: '4px',
          display: 'none',
        }}
        className="flex md:hidden"
        aria-label="Menu"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <line x1="3" y1={menuOpen ? '12' : '6'} x2="21" y2={menuOpen ? '12' : '6'}
            stroke="var(--cream)" strokeWidth="1.5" strokeLinecap="round"
            style={{ transition: 'all 0.3s ease' }} />
          <line x1="3" y1="12" x2="21" y2="12"
            stroke="var(--cream)" strokeWidth="1.5" strokeLinecap="round"
            style={{ opacity: menuOpen ? 0 : 1, transition: 'opacity 0.2s' }} />
          <line x1="3" y1={menuOpen ? '12' : '18'} x2="21" y2={menuOpen ? '12' : '18'}
            stroke="var(--cream)" strokeWidth="1.5" strokeLinecap="round"
            style={{ transition: 'all 0.3s ease' }} />
        </svg>
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          style={{
            position: 'absolute', top: '64px', left: 0, right: 0,
            background: 'rgba(26,5,8,0.95)',
            borderBottom: '1px solid rgba(192,192,192,0.08)',
            padding: '1rem 2rem',
            display: 'flex', flexDirection: 'column', gap: '1.2rem',
          }}
        >
          {NAV_ITEMS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              style={{
                textDecoration: 'none',
                fontSize: '1rem',
                color: 'var(--cream)',
                fontFamily: '"Cormorant Garamond", serif',
              }}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
