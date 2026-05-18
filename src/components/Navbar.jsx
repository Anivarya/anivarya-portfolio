import { useState, useEffect } from 'react';
import { T } from '../data/theme';

// Inner NavLink with hover state
function NavLink({ href, label }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={href}
      style={{
        color: hov ? T.accent : T.textSec,
        textDecoration: 'none',
        fontSize: '0.875rem',
        letterSpacing: '0.05em',
        fontFamily: 'system-ui, sans-serif',
        transition: 'color 0.2s',
        cursor: 'pointer',
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {label}
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: '0 clamp(1rem, 5vw, 3rem)',
        height: '68px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        transition: 'all 0.35s ease',
        background: scrolled ? 'rgba(10,15,30,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? `1px solid ${T.border}` : '1px solid transparent',
      }}
    >
      {/* Logo */}
      <a href="#hero" style={{
        fontFamily: 'Georgia, serif',
        fontSize: '1.15rem', fontWeight: 700,
        color: T.textPri, letterSpacing: '0.02em',
        textDecoration: 'none',
        display: 'flex', alignItems: 'center', gap: '8px',
      }}>
        <span style={{
          width: 32, height: 32, borderRadius: '50%',
          background: `linear-gradient(135deg, ${T.accent}, ${T.accentDim})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '0.75rem', fontWeight: 700, color: '#fff',
        }}>AS</span>
        Anivarya Sharma
      </a>

      {/* Nav links */}
      <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
        <NavLink href="#about"      label="About"      />
        <NavLink href="#skills"     label="Skills"     />
        <NavLink href="#experience" label="Experience" />
        <NavLink href="#contact"    label="Contact"    />
      </div>
    </nav>
  );
}
