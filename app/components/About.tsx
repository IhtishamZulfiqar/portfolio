'use client';
import { useScrollFade } from '../hooks/useScrollFade';

export default function About() {
  const ref = useScrollFade();

  const stats = [
    { value: '1.5+ yrs', label: 'Professional Experience' },
    { value: '$0→Prod', label: 'Stripe Metered Billing Architected from Scratch' },
    { value: '85%', label: 'Response Time Reduction' },
    { value: '3.49', label: 'GPA, BS Computer Science' },
  ];

  return (
    <section id="about" style={{ padding: '6rem 1.5rem', background: 'var(--bg-secondary)' }}>
      <div ref={ref} className="fade-in" style={{ maxWidth: 1100, margin: '0 auto' }}>
        <p style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>About Me</p>
        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 800, letterSpacing: '-1px', marginBottom: '3rem', color: 'var(--text)' }}>
          Building Production-Ready Systems
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', alignItems: 'start' }}>
          <div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85, marginBottom: '1.25rem', fontSize: '1.02rem' }}>
              I&apos;m a Full-Stack Engineer based in Lahore, Pakistan, currently working at Cybros.Dev where I architect production-grade systems.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85, fontSize: '1.02rem' }}>
              Over the past year I have gone from implementing basic backends to architecting a multi-tenant data warehouse platform from scratch, including Stripe metered billing with capped and flexible budget flows, OAuth integrations, and Azure-based pipelines - all running in production.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {stats.map(s => (
              <div key={s.label} style={{
                background: 'var(--bg-card)', border: '1px solid var(--border)',
                borderRadius: 12, padding: '1.25rem', textAlign: 'center',
                boxShadow: 'var(--shadow)',
              }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent)', marginBottom: '0.25rem' }}>{s.value}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
