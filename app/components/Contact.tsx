'use client';
import { useScrollFade } from '../hooks/useScrollFade';

export default function Contact() {
  const ref = useScrollFade();

  const contacts = [
    { icon: '✉', label: 'Email', value: 'H.IhtishamZulfiqar@gmail.com', href: 'mailto:H.IhtishamZulfiqar@gmail.com' },
    { icon: '📱', label: 'Phone', value: '+92 300 0071801', href: 'tel:+923000071801' },
    { icon: 'in', label: 'LinkedIn', value: 'linkedin.com/in/ihtisham-zulfiqar', href: 'https://linkedin.com/in/ihtisham-zulfiqar' },
    { icon: '📍', label: 'Location', value: 'Lahore, Punjab, Pakistan', href: null },
  ];

  return (
    <section id="contact" style={{ padding: '6rem 1.5rem', background: 'var(--bg)' }}>
      <div ref={ref} className="fade-in" style={{ maxWidth: 700, margin: '0 auto' }}>

        {/* Header */}
        <p style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Get In Touch</p>
        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 800, letterSpacing: '-1px', marginBottom: '0.75rem', color: 'var(--text)' }}>
          Let&apos;s Work Together
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1rem', maxWidth: 480 }}>
          Open to new opportunities, collaborations, and interesting projects.
        </p>

        {/* Contact cards — 2 column grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
          {contacts.map(c => (
            <div key={c.label} style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: 14, padding: '1.25rem 1.25rem',
              display: 'flex', alignItems: 'flex-start', gap: '1rem',
              transition: 'border-color 0.2s, box-shadow 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.boxShadow = '0 0 18px var(--accent-glow)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{
                width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                background: 'var(--accent-glow)', border: '1px solid rgba(56,189,248,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--accent)', fontWeight: 700, fontSize: '0.85rem',
              }}>{c.icon}</div>
              <div style={{ minWidth: 0 }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.25rem' }}>{c.label}</p>
                {c.href ? (
                  <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" style={{
                    color: 'var(--text)', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 500,
                    transition: 'color 0.2s', wordBreak: 'break-all',
                  }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--text)')}
                  >{c.value}</a>
                ) : (
                  <p style={{ color: 'var(--text)', fontSize: '0.85rem', fontWeight: 500 }}>{c.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Download button — consistent with hero style */}
        <a href="/Hafiz Ihtisham Zulfiqar.pdf" download style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
          background: 'transparent', color: 'var(--text-secondary)',
          padding: '0.75rem 1.75rem', borderRadius: 10, textDecoration: 'none',
          fontWeight: 600, fontSize: '0.95rem', border: '1.5px solid var(--border)',
          transition: 'all 0.2s',
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
        >↓ Download Resume</a>
      </div>

      <style>{`
        @media (max-width: 600px) {
          #contact .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
