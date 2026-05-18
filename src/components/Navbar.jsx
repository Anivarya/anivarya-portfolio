import { useState, useEffect } from 'react';
import { T } from '../data/theme';

// Inner NavLink with hover state
function NavLink({ href, label, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={href}
      onClick={onClick}
      style={{
        color: hov ? T.accent : T.textSec,
        textDecoration: 'none',
        fontSize: '0.875rem',
        letterSpacing: '0.05em',
        fontFamily: 'system-ui, sans-serif',
        transition: 'color 0.2s',
        cursor: 'pointer',
        padding: '0.5rem 0',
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
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    const handleResize = () => {
      if (window.innerWidth > 768) setIsOpen(false);
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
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

        {/* Desktop Nav links */}
        {!isMobile && (
          <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
            <NavLink href="#about"      label="About"      />
            <NavLink href="#skills"     label="Skills"     />
            <NavLink href="#experience" label="Experience" />
            <NavLink href="#contact"    label="Contact"    />
          </div>
        )}

        {/* Mobile Toggle */}
        {isMobile && (
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{
              background: 'none', border: 'none', color: T.textPri,
              cursor: 'pointer', padding: '0.5rem', display: 'flex',
              alignItems: 'center', justifyContent: 'center', zIndex: 1001,
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {isOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        )}
      </nav>

      {/* Mobile Sidebar Overlay */}
      {isMobile && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 999,
            background: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(4px)',
            opacity: isOpen ? 1 : 0,
            pointerEvents: isOpen ? 'auto' : 'none',
            transition: 'opacity 0.3s ease',
          }}
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      {isMobile && (
        <div
          style={{
            position: 'fixed', top: 0, right: 0, bottom: 0,
            width: '250px', background: T.surface1,
            zIndex: 1000, padding: '5rem 2rem 2rem',
            transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
            transition: 'transform 0.3s ease-in-out',
            boxShadow: '-5px 0 25px rgba(0,0,0,0.5)',
            display: 'flex', flexDirection: 'column', gap: '1.5rem',
            borderLeft: `1px solid ${T.border}`,
          }}
        >
          <NavLink href="#about"      label="About"      onClick={() => setIsOpen(false)} />
          <NavLink href="#skills"     label="Skills"     onClick={() => setIsOpen(false)} />
          <NavLink href="#experience" label="Experience" onClick={() => setIsOpen(false)} />
          <NavLink href="#contact"    label="Contact"    onClick={() => setIsOpen(false)} />
        </div>
      )}
    </>
  );
}
