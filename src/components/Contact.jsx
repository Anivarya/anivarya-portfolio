import { useState } from 'react';
import { T } from '../data/theme';

export default function Contact() {
  const [hovBtn, setHovBtn] = useState(false);

  return (
    <section
      id="contact"
      style={{
        padding: 'clamp(5rem, 10vw, 8rem) clamp(1.5rem, 8vw, 6rem)',
        background: T.surface2, textAlign: 'center',
      }}
    >
      <p style={{
        color: T.accent, fontFamily: 'system-ui, sans-serif',
        fontSize: '0.8rem', letterSpacing: '0.12em', marginBottom: '0.5rem',
      }}>
        04 — CONTACT
      </p>
      <h2 className="section-heading" style={{ color: T.textPri, marginBottom: '3rem' }}>
        Let&apos;s Connect
      </h2>

      <div style={{
        maxWidth: '620px', margin: '0 auto',
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: '20px',
        padding: 'clamp(2.5rem, 6vw, 4rem)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Glow */}
        <div style={{
          position: 'absolute', top: '-60px', left: '50%',
          transform: 'translateX(-50%)',
          width: '300px', height: '300px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          {/* Icon */}
          <div style={{
            width: 64, height: 64, borderRadius: '50%',
            background: 'rgba(59,130,246,0.1)',
            border: '1px solid rgba(59,130,246,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 1.5rem',
            fontSize: '1.5rem',
          }}>
            👋
          </div>

          <h3 style={{
            color: T.textPri, fontSize: '1.6rem',
            fontFamily: 'Georgia, serif', marginBottom: '1rem',
          }}>
            Open to new roles
          </h3>

          <p style={{
            color: T.textSec, fontSize: '1rem',
            lineHeight: 1.7, fontFamily: 'system-ui, sans-serif',
          }}>
            Open to full stack and Ruby on Rails roles at product-focused companies.<br />
            Let&apos;s build something great together.
          </p>

          <a
            href="https://www.linkedin.com/in/anivarya-sharma/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '0.9rem 2.2rem',
              background: hovBtn
                ? `linear-gradient(135deg, ${T.accentDim}, ${T.accent})`
                : `linear-gradient(135deg, ${T.accent}, ${T.accentDim})`,
              color: '#fff', textDecoration: 'none',
              borderRadius: '10px', fontWeight: 600, fontSize: '0.95rem',
              fontFamily: 'system-ui, sans-serif',
              transition: 'all 0.25s ease',
              transform: hovBtn ? 'translateY(-3px)' : 'translateY(0)',
              boxShadow: hovBtn
                ? '0 12px 35px rgba(59,130,246,0.45)'
                : '0 4px 18px rgba(59,130,246,0.25)',
              marginTop: '2rem',
            }}
            onMouseEnter={() => setHovBtn(true)}
            onMouseLeave={() => setHovBtn(false)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            Connect on LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
