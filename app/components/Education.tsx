'use client';
import { useScrollFade } from '../hooks/useScrollFade';


export default function Education() {
  const ref = useScrollFade();

  return (
    <section id="education" style={{ padding: '6rem 1.5rem', background: 'var(--bg-secondary)' }}>
      <div ref={ref} className="fade-in" style={{ maxWidth: 900, margin: '0 auto' }}>
        <p style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Academic</p>
        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 800, letterSpacing: '-1px', marginBottom: '3rem', color: 'var(--text)' }}>
          Education
        </h2>

        <div style={{
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: 16, padding: '2rem', display: 'flex', gap: '1.5rem',
          alignItems: 'flex-start', boxShadow: 'var(--shadow)',
          transition: 'border-color 0.2s',
        }}
          onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--accent)')}
          onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
        >
          <div style={{
            width: 56, height: 56, borderRadius: 12, flexShrink: 0,
            background: 'linear-gradient(135deg, #1e40af, #3b82f6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 800, fontSize: '1rem', color: '#fff',
          }}>VU</div>

          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <div>
                <h3 style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--text)', marginBottom: '0.2rem' }}>
                  Bachelor of Computer Science
                </h3>
                <p style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.9rem' }}>Virtual University of Pakistan</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 500 }}>Nov 2021 - Sep 2025</p>
                <div style={{
                  background: 'var(--accent-glow)', color: 'var(--accent)',
                  padding: '0.2rem 0.7rem', borderRadius: 6, fontSize: '0.8rem', fontWeight: 700,
                  display: 'inline-block', marginTop: '0.25rem', border: '1px solid rgba(56,189,248,0.2)',
                }}>GPA: 3.49</div>
              </div>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.65, marginTop: '0.75rem' }}>
              Focused on core computer science fundamentals including data structures, algorithms, software engineering, database systems, and web development. Applied academic knowledge directly in professional roles throughout the degree.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '1rem' }}>
              {['ASP.NET Core', 'SQL', 'Data Structures', 'Algorithms', 'Software Engineering'].map(s => (
                <span key={s} style={{
                  background: 'var(--bg-secondary)', color: 'var(--text-secondary)',
                  padding: '0.2rem 0.6rem', borderRadius: 6, fontSize: '0.75rem', fontWeight: 500,
                  border: '1px solid var(--border)',
                }}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
