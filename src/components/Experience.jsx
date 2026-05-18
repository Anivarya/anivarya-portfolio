import { useState, useCallback } from 'react';
import { T } from '../data/theme';
import { EXPERIENCE } from '../data/portfolioData';

function ExperienceCard({ role, index, isExpanded, onToggle }) {
  const [hov, setHov] = useState(false);
  const visibleBullets = isExpanded ? role.bullets : role.bullets.slice(0, 2);

  return (
    <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem', position: 'relative' }}>
      {/* Timeline dot + line */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
        <div style={{
          width: 14, height: 14, borderRadius: '50%',
          background: role.current ? T.accent : T.border,
          border: `2px solid ${role.current ? T.accent : T.borderHi}`,
          boxShadow: role.current ? '0 0 0 4px rgba(59,130,246,0.2)' : 'none',
          animation: role.current ? 'timelineDot 2s ease-out infinite' : 'none',
          zIndex: 1, marginTop: '8px', flexShrink: 0,
        }} />
        {index < EXPERIENCE.length - 1 && (
          <div style={{
            width: 1, flexGrow: 1,
            background: `linear-gradient(to bottom, ${T.border}, transparent)`,
            marginTop: '4px',
          }} />
        )}
      </div>

      {/* Card */}
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          flex: 1,
          background: hov ? '#162033' : T.surface,
          border: `1px solid ${hov ? T.accent : T.border}`,
          borderRadius: '14px', padding: '1.5rem 1.75rem',
          transition: 'all 0.25s ease',
          boxShadow: hov ? '0 8px 32px rgba(59,130,246,0.12)' : 'none',
          marginBottom: '0.25rem',
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex', flexWrap: 'wrap',
          justifyContent: 'space-between', alignItems: 'flex-start',
          gap: '0.5rem', marginBottom: '0.75rem',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <h3 style={{
                color: T.textPri, fontSize: '1.05rem',
                fontFamily: 'Georgia, serif', fontWeight: 700,
              }}>
                {role.title}
              </h3>
              {role.current && (
                <span style={{
                  padding: '0.15rem 0.6rem', borderRadius: '999px',
                  background: 'rgba(59,130,246,0.15)',
                  border: '1px solid rgba(59,130,246,0.3)',
                  color: T.accent, fontSize: '0.7rem',
                  fontFamily: 'system-ui, sans-serif', letterSpacing: '0.05em',
                }}>
                  CURRENT
                </span>
              )}
            </div>
            <p style={{ color: T.accent, fontSize: '0.88rem', fontFamily: 'system-ui, sans-serif', marginTop: '2px' }}>
              {role.company}
            </p>
          </div>

          <span style={{
            color: T.textSec, fontSize: '0.82rem', fontFamily: 'system-ui, sans-serif',
            background: T.surface2, padding: '0.25rem 0.75rem',
            borderRadius: '6px', border: `1px solid ${T.border}`, whiteSpace: 'nowrap',
          }}>
            {role.period}
          </span>
        </div>

        {/* Bullets */}
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {visibleBullets.map((b, i) => (
            <li key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
              <span style={{ color: T.accent, marginTop: '5px', flexShrink: 0, fontSize: '0.6rem' }}>◆</span>
              <span style={{
                color: T.textSec, fontSize: '0.9rem',
                lineHeight: 1.7, fontFamily: 'system-ui, sans-serif',
              }}>
                {b}
              </span>
            </li>
          ))}
        </ul>

        {/* Expand toggle */}
        {role.bullets.length > 2 && (
          <button
            onClick={() => onToggle(role.id)}
            style={{
              marginTop: '1rem', background: 'none', border: 'none',
              color: T.accent, cursor: 'pointer', fontSize: '0.82rem',
              fontFamily: 'system-ui, sans-serif', padding: 0,
              display: 'flex', alignItems: 'center', gap: '4px',
              transition: 'opacity 0.2s',
            }}
          >
            {isExpanded ? '↑ Show less' : `↓ Show ${role.bullets.length - 2} more`}
          </button>
        )}
      </div>
    </div>
  );
}

export default function Experience() {
  const [expandedRoles, setExpandedRoles] = useState({ 1: true });

  const toggleExpand = useCallback((id) => {
    setExpandedRoles(prev => ({ ...prev, [id]: !prev[id] }));
  }, []);

  return (
    <section
      id="experience"
      style={{
        padding: 'clamp(5rem, 10vw, 8rem) clamp(1.5rem, 8vw, 6rem)',
        maxWidth: '1200px', margin: '0 auto',
      }}
    >
      <p style={{
        color: T.accent, fontFamily: 'system-ui, sans-serif',
        fontSize: '0.8rem', letterSpacing: '0.12em', marginBottom: '0.5rem',
      }}>
        03 — EXPERIENCE
      </p>
      <h2 className="section-heading" style={{ color: T.textPri, marginBottom: '0.75rem' }}>
        Career Timeline
      </h2>
      <p style={{
        color: T.textSec, fontFamily: 'system-ui, sans-serif',
        marginBottom: '3rem', fontSize: '1rem',
      }}>
        4 roles · all at Bluebash · growing from intern to senior
      </p>

      <div style={{ maxWidth: '820px' }}>
        {EXPERIENCE.map((role, i) => (
          <ExperienceCard
            key={role.id}
            role={role}
            index={i}
            isExpanded={!!expandedRoles[role.id]}
            onToggle={toggleExpand}
          />
        ))}
      </div>
    </section>
  );
}
