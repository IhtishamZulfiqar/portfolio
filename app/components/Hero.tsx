'use client';
import { useEffect, useRef } from 'react';

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTimeout(() => ref.current?.classList.add('visible'), 100);
  }, []);

  return (
    <section id="hero" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden',
      background: 'var(--bg)',
      padding: '0 1.5rem',
    }}>
      {/* background grid */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.03,
        backgroundImage: `linear-gradient(var(--text) 1px, transparent 1px), linear-gradient(90deg, var(--text) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }} />
      {/* glow blob */}
      <div style={{
        position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
        width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div ref={ref} className="fade-in" style={{
        maxWidth: 780, textAlign: 'center', position: 'relative', zIndex: 1,
      }}>
        <p style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.9rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1rem' }}>
          Full-Stack Engineer
        </p>
        <h1 style={{
          fontSize: 'clamp(2.4rem, 6vw, 4.2rem)', fontWeight: 800,
          lineHeight: 1.1, letterSpacing: '-1.5px', marginBottom: '1.25rem', color: 'var(--text)',
        }}>
          Hafiz Ihtisham<br />
          <span className="gradient-text">Zulfiqar</span>
        </h1>
        <p style={{
          fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', color: 'var(--text-secondary)',
          maxWidth: 620, margin: '0 auto 2.5rem', lineHeight: 1.7,
        }}>
          I build things that connect: APIs, pipelines, payment systems, and data integrations that actually work in production.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          <a href="#projects" style={{
            background: 'var(--accent)', color: '#fff',
            padding: '0.75rem 1.75rem', borderRadius: 10, textDecoration: 'none',
            fontWeight: 600, fontSize: '0.95rem', transition: 'all 0.2s',
            boxShadow: '0 4px 20px var(--accent-glow)',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 30px var(--accent-glow)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px var(--accent-glow)'; }}
          >View Projects</a>
          <a href="#contact" style={{
            background: 'transparent', color: 'var(--text)',
            padding: '0.75rem 1.75rem', borderRadius: 10, textDecoration: 'none',
            fontWeight: 600, fontSize: '0.95rem', border: '1.5px solid var(--border)',
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text)'; }}
          >Contact Me</a>
          <a href="/Hafiz Ihtisham Zulfiqar.pdf" download style={{
            background: 'transparent', color: 'var(--text-secondary)',
            padding: '0.75rem 1.75rem', borderRadius: 10, textDecoration: 'none',
            fontWeight: 600, fontSize: '0.95rem', border: '1.5px solid var(--border)',
            transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '0.4rem',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
          >↓ Download Resume</a>
        </div>

        <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center' }}>
          {[
            { label: 'LinkedIn', href: 'https://linkedin.com/in/ihtisham-zulfiqar', icon: 'in' },
            { label: 'Email', href: 'mailto:H.IhtishamZulfiqar@gmail.com', icon: '✉' },
          ].map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" style={{
              color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.875rem',
              display: 'flex', alignItems: 'center', gap: '0.4rem',
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              <span style={{
                background: 'var(--bg-secondary)', border: '1px solid var(--border)',
                borderRadius: 8, width: 36, height: 36, display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontWeight: 700, fontSize: '0.75rem',
              }}>{s.icon}</span>
              {s.label}
            </a>
          ))}
        </div>
      </div>

      {/* scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem',
        color: 'var(--text-muted)', fontSize: '0.75rem',
      }}>
        <span>Scroll</span>
        <div style={{
          width: 1.5, height: 40, background: 'linear-gradient(to bottom, var(--accent), transparent)',
          animation: 'scrollPulse 1.5s ease-in-out infinite',
        }} />
      </div>
      <style>{`@keyframes scrollPulse { 0%,100%{opacity:0.3} 50%{opacity:1} }`}</style>
    </section>
  );
}
