import { useState, useMemo } from 'react';
import React from 'react';
import { T } from '../data/theme';
import { SKILLS, CATEGORY_META } from '../data/portfolioData';
import { SKILL_ICONS, GenericIcon } from '../data/skillIcons';

// ── 3D Flip Tile ─────────────────────────────────────────────────
function SkillTile({ name, category, index = 0 }) {
  const meta  = CATEGORY_META[category] || { color: T.accent, icon: '◆', label: category };
  const color = meta.color;
  const icon  = SKILL_ICONS[name];

  const backGradient = `linear-gradient(145deg, ${color}22 0%, ${color}08 60%, #0D1424 100%)`;

  return (
    <div
      className="skill-tile-scene"
      style={{
        '--tile-color': color,
        animation: 'tileEntrance 0.5s ease both',
        animationDelay: `${index * 0.045}s`,
      }}
      title={name}
    >
      <div className="skill-tile-card">
        {/* Front */}
        <div className="skill-tile-face skill-tile-front">
          {/* Corner accent dot */}
          <div style={{
            position: 'absolute', top: 8, right: 8,
            width: 6, height: 6, borderRadius: '50%',
            background: color, opacity: 0.7,
          }} />
          {/* Icon */}
          <div style={{
            width: 36, height: 36,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: `${color}18`, borderRadius: '10px', padding: '4px',
          }}>
            {icon
              ? React.cloneElement(icon, { width: 26, height: 26 })
              : <GenericIcon name={name} color={color} />
            }
          </div>
          <span className="skill-tile-name" style={{ color: '#9CA3AF' }}>{name}</span>
        </div>

        {/* Back */}
        <div className="skill-tile-face skill-tile-back" style={{ background: backGradient }}>
          {/* Glow overlay */}
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '16px',
            background: `radial-gradient(circle at 50% 30%, ${color}28 0%, transparent 70%)`,
            pointerEvents: 'none',
          }} />
          <span style={{ fontSize: '1.6rem', lineHeight: 1, zIndex: 1 }}>{meta.icon}</span>
          <span style={{
            color: '#F9FAFB', fontSize: '0.72rem',
            fontFamily: 'system-ui, sans-serif',
            fontWeight: 700, textAlign: 'center',
            lineHeight: 1.3, padding: '0 8px', zIndex: 1,
          }}>
            {name}
          </span>
          <span style={{
            fontSize: '0.6rem', fontFamily: 'system-ui, sans-serif',
            fontWeight: 600, letterSpacing: '0.08em',
            color, background: `${color}20`,
            border: `1px solid ${color}55`,
            borderRadius: '999px', padding: '1px 7px', zIndex: 1,
          }}>
            {meta.label.toUpperCase()}
          </span>
        </div>
      </div>
    </div>
  );
}

// ── Category filter pill ──────────────────────────────────────────
function FilterTab({ cat, active, onSelect }) {
  const [hov, setHov] = useState(false);
  const meta  = CATEGORY_META[cat];
  const color = meta ? meta.color : T.accent;

  return (
    <button
      onClick={() => onSelect(cat)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: '0.55rem 1.2rem',
        background: active ? color : hov ? `${color}18` : T.surface,
        color: active ? '#fff' : hov ? color : T.textSec,
        border: `1.5px solid ${active ? color : hov ? color : T.border}`,
        borderRadius: '10px',
        cursor: 'pointer',
        fontSize: '0.83rem',
        fontFamily: 'system-ui, sans-serif',
        fontWeight: active ? 600 : 400,
        transition: 'all 0.2s ease',
        display: 'flex', alignItems: 'center', gap: '6px',
        boxShadow: active ? `0 4px 16px ${color}44` : 'none',
        letterSpacing: '0.02em',
        whiteSpace: 'nowrap',
      }}
    >
      {meta && <span style={{ fontSize: '0.9rem' }}>{meta.icon}</span>}
      {cat}
      {cat !== 'All' && (
        <span style={{
          fontSize: '0.68rem', fontWeight: 600,
          background: active ? 'rgba(255,255,255,0.2)' : `${color}22`,
          color: active ? '#fff' : color,
          borderRadius: '999px', padding: '0 5px', lineHeight: '1.6',
        }}>
          {(SKILLS[cat] || []).length}
        </span>
      )}
    </button>
  );
}

// ── Main Skills section ───────────────────────────────────────────
export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('All');
  const categories = ['All', ...Object.keys(SKILLS)];

  const filteredSkills = useMemo(() => {
    if (activeFilter === 'All') {
      return Object.entries(SKILLS).flatMap(([cat, skills]) =>
        skills.map(s => ({ name: s, category: cat }))
      );
    }
    return (SKILLS[activeFilter] || []).map(s => ({ name: s, category: activeFilter }));
  }, [activeFilter]);

  // Build a lookup for global stagger index offset per category
  const categoryOffset = useMemo(() => {
    let offset = 0;
    const map = {};
    Object.keys(SKILLS).forEach(cat => {
      map[cat] = offset;
      offset += SKILLS[cat].length;
    });
    return map;
  }, []);

  return (
    <section
      id="skills"
      style={{
        padding: 'clamp(5rem, 10vw, 8rem) clamp(1.5rem, 8vw, 6rem)',
        background: T.surface2,
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Heading */}
        <p style={{
          color: T.accent, fontFamily: 'system-ui, sans-serif',
          fontSize: '0.8rem', letterSpacing: '0.12em', marginBottom: '0.5rem',
        }}>
          02 — SKILLS
        </p>
        <div style={{
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem',
        }}>
          <h2 className="section-heading" style={{ color: T.textPri }}>Tech Stack</h2>
          <span style={{
            color: T.textSec, fontFamily: 'system-ui, sans-serif',
            fontSize: '0.85rem', paddingBottom: '0.4rem',
          }}>
            <span style={{ color: T.accent, fontWeight: 700 }}>{filteredSkills.length}</span>
            {' '}technologies ·{' '}
            <span style={{ fontSize: '0.78rem', color: T.textSec }}>hover to reveal</span>
          </span>
        </div>

        {/* Filter pills */}
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {categories.map(c => (
            <FilterTab
              key={c}
              cat={c}
              active={activeFilter === c}
              onSelect={setActiveFilter}
            />
          ))}
        </div>

        {/* Tile grid — grouped when All, flat when filtered */}
        {activeFilter === 'All' ? (
          Object.entries(SKILLS).map(([cat, skills]) => {
            const meta   = CATEGORY_META[cat];
            const offset = categoryOffset[cat];
            return (
              <div key={cat} style={{ marginBottom: '3rem' }}>
                {/* Group header */}
                <div style={{
                  display: 'flex', alignItems: 'center',
                  gap: '10px', marginBottom: '1.25rem',
                }}>
                  <div style={{
                    width: 3, height: 22, borderRadius: '2px', background: meta.color,
                  }} />
                  <span style={{
                    color: meta.color, fontFamily: 'system-ui, sans-serif',
                    fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em',
                  }}>
                    {meta.icon} {cat.toUpperCase()}
                  </span>
                  <div style={{
                    flex: 1, height: 1,
                    background: `linear-gradient(to right, ${meta.color}33, transparent)`,
                  }} />
                  <span style={{
                    fontSize: '0.7rem', color: meta.color,
                    fontFamily: 'system-ui, sans-serif',
                    background: `${meta.color}12`,
                    border: `1px solid ${meta.color}33`,
                    borderRadius: '999px', padding: '1px 8px',
                  }}>
                    {skills.length}
                  </span>
                </div>

                {/* 3D tiles */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem' }}>
                  {skills.map((s, i) => (
                    <SkillTile key={s} name={s} category={cat} index={offset + i} />
                  ))}
                </div>
              </div>
            );
          })
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem' }}>
            {filteredSkills.map(({ name, category }, i) => (
              <SkillTile key={name} name={name} category={category} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
