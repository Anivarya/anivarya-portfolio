import { useState } from 'react';
import { T } from '../data/theme';

function StatCard({ number, label }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? '#162033' : T.surface,
        border: `1px solid ${hov ? T.accent : T.border}`,
        borderRadius: '12px', padding: '1.25rem 1.5rem',
        textAlign: 'center', flex: '1 1 140px',
        transition: 'all 0.25s ease',
        transform: hov ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hov ? '0 8px 24px rgba(59,130,246,0.15)' : 'none',
        cursor: 'default',
      }}
    >
      <div style={{
        fontSize: '1.5rem', fontWeight: 700, color: T.accent,
        fontFamily: 'Georgia, serif', marginBottom: '0.25rem',
      }}>
        {number}
      </div>
      <div style={{
        fontSize: '0.8rem', color: T.textSec,
        fontFamily: 'system-ui, sans-serif', letterSpacing: '0.04em',
      }}>
        {label}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: 'clamp(5rem, 10vw, 8rem) clamp(1.5rem, 8vw, 6rem)',
        maxWidth: '1200px', margin: '0 auto',
      }}
    >
      <p style={{
        color: T.accent, fontFamily: 'system-ui, sans-serif',
        fontSize: '0.8rem', letterSpacing: '0.12em', marginBottom: '0.5rem',
      }}>
        01 — ABOUT
      </p>
      <h2 className="section-heading" style={{ color: T.textPri, marginBottom: '3rem' }}>
        Who I Am
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
        gap: '3rem', alignItems: 'center',
      }}>
        {/* Avatar + stats */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{
            width: 'clamp(160px, 30vw, 220px)',
            height: 'clamp(160px, 30vw, 220px)',
            borderRadius: '50%',
            border: `3px solid ${T.accent}`,
            boxShadow: '0 0 40px rgba(59,130,246,0.2), 0 0 80px rgba(59,130,246,0.05)',
            animation: 'floatY 5s ease-in-out infinite',
            position: 'relative',
            backgroundImage: `url(${import.meta.env.BASE_URL}profile.jpeg)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}>
            <div style={{
              position: 'absolute', inset: '-12px', borderRadius: '50%',
              border: '1px solid rgba(59,130,246,0.2)',
            }} />
          </div>

          <div style={{
            display: 'flex', gap: '0.75rem', flexWrap: 'wrap',
            justifyContent: 'center', width: '100%',
          }}>
            <StatCard number="4+" label="Years Experience" />
            <StatCard number="1"  label="Production Platform" />
            <StatCard number="4"  label="Roles at Bluebash" />
          </div>
        </div>

        {/* Bio */}
        <div>
          <p style={{
            color: T.textSec, fontSize: '1.05rem', lineHeight: 1.8,
            fontFamily: 'system-ui, sans-serif', marginBottom: '1.5rem',
          }}>
            Full Stack Developer with 4+ years building production e-commerce platforms and web
            applications. Specialised in{' '}
            <span style={{ color: T.textPri, fontWeight: 600 }}>Ruby on Rails</span>,{' '}
            <span style={{ color: T.textPri, fontWeight: 600 }}>Spree Commerce</span>, and scalable
            backend systems.
          </p>
          <p style={{
            color: T.textSec, fontSize: '1.05rem', lineHeight: 1.8,
            fontFamily: 'system-ui, sans-serif',
          }}>
            Currently leading a platform upgrade to{' '}
            <span style={{ color: T.accent, fontWeight: 600 }}>Hotwire (Turbo + Stimulus)</span> and
            expanding into React — building on a foundation of deep backend expertise with a growing
            frontend presence.
          </p>

          {/* Tech chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '2rem' }}>
            {['Ruby on Rails', 'Spree Commerce', 'React', 'PostgreSQL', 'Hotwire'].map(t => (
              <span key={t} style={{
                padding: '0.3rem 0.8rem', borderRadius: '999px',
                background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.25)',
                color: T.accent, fontSize: '0.8rem', fontFamily: 'system-ui, sans-serif',
              }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
