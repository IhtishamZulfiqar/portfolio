'use client';
export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)',
      padding: '2rem 1.5rem', textAlign: 'center',
    }}>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
        © {new Date().getFullYear()} Hafiz Ihtisham Zulfiqar · Built with Next.js
      </p>
      <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', marginTop: '0.75rem' }}>
        <a href="https://linkedin.com/in/ihtisham-zulfiqar" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.82rem', transition: 'color 0.2s' }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
        >LinkedIn</a>
        <a href="mailto:H.IhtishamZulfiqar@gmail.com" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.82rem', transition: 'color 0.2s' }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
        >Email</a>
        <a href="tel:+923000071801" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.82rem', transition: 'color 0.2s' }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
        >Phone</a>
      </div>
    </footer>
  );
}
