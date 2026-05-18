import { useState } from 'react';
import { T } from '../data/theme';
import Typewriter from './Typewriter';

export default function Hero() {
  const [hovCTA, setHovCTA]           = useState(false);
  const [hovLinkedIn, setHovLinkedIn] = useState(false);

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex', alignItems: 'center',
        padding: 'clamp(4rem, 10vw, 8rem) clamp(1rem, 5vw, 6rem)',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Background dot grid */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `radial-gradient(${T.border} 1px, transparent 1px)`,
        backgroundSize: '32px 32px',
        opacity: 0.5,
        maskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 40%, transparent 100%)',
      }} />

      {/* Floating glow orb */}
      <div style={{
        position: 'absolute', top: '20%', right: '-5%',
        width: 'clamp(300px, 50vw, 600px)',
        height: 'clamp(300px, 50vw, 600px)',
        borderRadius: '50%',
        background: `radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)`,
        zIndex: 0,
        animation: 'floatY 6s ease-in-out infinite',
      }} />

      <div style={{
        display: 'flex', flexWrap: 'wrap', gap: 'clamp(2rem, 5vw, 4rem)',
        alignItems: 'center', width: '100%', maxWidth: '1400px',
        margin: '0 auto', position: 'relative', zIndex: 1,
      }}>
        {/* Left Content */}
        <div style={{
          flex: '1 1 500px', maxWidth: '780px',
          animation: 'fadeInUp 0.8s ease both',
        }}>
          {/* Availability badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.25)',
            padding: '0.35rem 1rem', borderRadius: '999px', marginBottom: '1.5rem',
          }}>
            <span style={{
              width: 7, height: 7, borderRadius: '50%', background: T.accent,
              display: 'inline-block', animation: 'pulse-ring 2s ease-out infinite',
            }} />
            <span style={{
              color: T.accent, fontSize: '0.8rem',
              fontFamily: 'system-ui, sans-serif', letterSpacing: '0.08em',
            }}>
              Available for new opportunities
            </span>
          </div>

          {/* Heading */}
          <h1
            className="hero-heading"
            style={{
              color: T.textPri, marginBottom: '1rem',
              animation: 'fadeInUp 0.8s 0.1s ease both',
              opacity: 0, animationFillMode: 'forwards',
            }}
          >
            Full Stack<br />
            <span style={{
              background: `linear-gradient(135deg, ${T.accent} 0%, #60A5FA 100%)`,
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>
              Developer
            </span>
          </h1>

          {/* Subheading */}
          <p style={{
            color: T.textSec,
            fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
            marginBottom: '1.25rem', lineHeight: 1.6,
            fontFamily: 'system-ui, sans-serif',
            animation: 'fadeInUp 0.8s 0.2s ease both',
            opacity: 0, animationFillMode: 'forwards',
          }}>
            Building scalable Ruby on Rails apps &amp; e-commerce platforms
          </p>

          {/* Typewriter */}
          <div style={{
            fontSize: 'clamp(1.1rem, 3vw, 1.5rem)',
            fontFamily: 'Georgia, serif',
            marginBottom: '2.5rem', minHeight: '2.2rem',
            animation: 'fadeInUp 0.8s 0.3s ease both',
            opacity: 0, animationFillMode: 'forwards',
          }}>
            <Typewriter />
          </div>

          {/* CTA buttons */}
          <div style={{
            display: 'flex', gap: '1rem', flexWrap: 'wrap',
            animation: 'fadeInUp 0.8s 0.4s ease both',
            opacity: 0, animationFillMode: 'forwards',
          }}>
            <button
              style={{
                padding: '0.85rem 2rem',
                background: hovCTA
                  ? `linear-gradient(135deg, ${T.accentDim}, ${T.accent})`
                  : `linear-gradient(135deg, ${T.accent}, ${T.accentDim})`,
                color: '#fff', border: 'none', borderRadius: '8px',
                fontSize: '0.95rem', fontWeight: 600,
                fontFamily: 'system-ui, sans-serif',
                cursor: 'pointer', transition: 'all 0.25s ease',
                transform: hovCTA ? 'translateY(-2px)' : 'translateY(0)',
                boxShadow: hovCTA
                  ? '0 8px 30px rgba(59,130,246,0.4)'
                  : '0 4px 15px rgba(59,130,246,0.2)',
                letterSpacing: '0.02em',
                animation: 'pulse-ring 2.5s ease-out infinite',
              }}
              onMouseEnter={() => setHovCTA(true)}
              onMouseLeave={() => setHovCTA(false)}
              onClick={() =>
                document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              View My Work →
            </button>

            <a
              href="https://www.linkedin.com/in/anivarya-sharma/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '0.85rem 2rem',
                background: 'transparent',
                color: hovLinkedIn ? T.accent : T.textSec,
                border: `1px solid ${hovLinkedIn ? T.accent : T.border}`,
                borderRadius: '8px',
                fontSize: '0.95rem', fontWeight: 500,
                fontFamily: 'system-ui, sans-serif',
                cursor: 'pointer', transition: 'all 0.25s ease',
                textDecoration: 'none',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                transform: hovLinkedIn ? 'translateY(-2px)' : 'translateY(0)',
              }}
              onMouseEnter={() => setHovLinkedIn(true)}
              onMouseLeave={() => setHovLinkedIn(false)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn Profile
            </a>
          </div>
        </div>

        {/* Right Content - Floating Code Window */}
        <div style={{
          flex: '1 1 400px', display: 'flex', justifyContent: 'center',
          animation: 'fadeInUp 0.8s 0.2s ease both',
        }}>
          <div style={{
            width: '100%', maxWidth: '540px',
            background: '#0D1117',
            borderRadius: '12px',
            border: `1px solid ${T.borderHi}`,
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 40px rgba(59, 130, 246, 0.1)',
            overflow: 'hidden',
            animation: 'floatY 6s ease-in-out infinite',
          }}>
            {/* Window Header */}
            <div style={{
              padding: '0.85rem 1rem', background: '#161B22',
              borderBottom: `1px solid ${T.border}`,
              display: 'flex', gap: '0.5rem', alignItems: 'center'
            }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#FF5F56' }} />
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#FFBD2E' }} />
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#27C93F' }} />
              <div style={{ flex: 1, textAlign: 'center', color: '#8B949E', fontSize: '0.8rem', fontFamily: 'monospace', opacity: 0.8 }}>
                developer_api.rb
              </div>
            </div>
            
            {/* Window Body */}
            <div style={{ 
              padding: '1.75rem', color: '#E6EDF3', 
              fontFamily: '"Fira Code", "Consolas", monospace', 
              fontSize: '0.9rem', lineHeight: 1.7 
            }}>
              <div style={{ color: '#FF7B72' }}>require <span style={{ color: '#A5D6FF' }}>'sinatra'</span></div>
              <div style={{ color: '#FF7B72', marginBottom: '1rem' }}>require <span style={{ color: '#A5D6FF' }}>'json'</span></div>
              
              <div><span style={{ color: '#D2A8FF' }}>get</span> <span style={{ color: '#A5D6FF' }}>'/api/developer'</span> <span style={{ color: '#FF7B72' }}>do</span></div>
              <div style={{ paddingLeft: '1.5rem' }}>content_type <span style={{ color: '#79C0FF' }}>:json</span></div>
              <div style={{ paddingLeft: '1.5rem' }}>{`{`}</div>
              <div style={{ paddingLeft: '3rem' }}>name: <span style={{ color: '#A5D6FF' }}>'Anivarya Sharma'</span>,</div>
              <div style={{ paddingLeft: '3rem' }}>role: <span style={{ color: '#A5D6FF' }}>'Full Stack Developer'</span>,</div>
              <div style={{ paddingLeft: '3rem' }}>skills: [<span style={{ color: '#A5D6FF' }}>'Ruby on Rails'</span>, <span style={{ color: '#A5D6FF' }}>'React'</span>],</div>
              <div style={{ paddingLeft: '3rem' }}>status: <span style={{ color: '#A5D6FF' }}>'Building awesome things'</span></div>
              <div style={{ paddingLeft: '1.5rem' }}>{`}.to_json`}</div>
              <div><span style={{ color: '#FF7B72' }}>end</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
