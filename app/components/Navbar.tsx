'use client';
import { useTheme } from './ThemeProvider';
import { useState, useEffect } from 'react';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'var(--nav-bg)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : 'none',
      transition: 'all 0.3s ease',
      padding: '0 1.5rem',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        <a href="#hero" style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--accent)', textDecoration: 'none', letterSpacing: '-0.5px' }}>
          HIZ<span style={{ color: 'var(--text)' }}>.</span>
        </a>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: '1.75rem', alignItems: 'center' }} className="desktop-nav">
          {links.map(l => (
            <a key={l.href} href={l.href} style={{
              color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.875rem',
              fontWeight: 500, transition: 'color 0.2s',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
            >{l.label}</a>
          ))}
          <a href="/Hafiz Ihtisham Zulfiqar.pdf" download style={{
            background: 'var(--accent)', color: '#fff', padding: '0.4rem 1rem',
            borderRadius: 8, textDecoration: 'none', fontSize: '0.8rem', fontWeight: 600,
            transition: 'opacity 0.2s',
          }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >Resume</a>
          <button onClick={toggle} aria-label="Toggle theme" style={{
            background: 'var(--bg-secondary)', border: '1px solid var(--border)',
            borderRadius: 8, padding: '0.4rem 0.6rem', cursor: 'pointer',
            color: 'var(--text)', fontSize: '1rem', transition: 'all 0.2s',
          }}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>

        {/* Mobile hamburger */}
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }} className="mobile-nav">
          <button onClick={toggle} aria-label="Toggle theme" style={{
            background: 'var(--bg-secondary)', border: '1px solid var(--border)',
            borderRadius: 8, padding: '0.4rem 0.6rem', cursor: 'pointer', color: 'var(--text)', fontSize: '1rem',
          }}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} style={{
            background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text)', fontSize: '1.4rem',
          }}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: 'var(--bg-card)', borderBottom: '1px solid var(--border)',
          padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem',
        }} className="mobile-menu">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} style={{
              color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500, fontSize: '0.95rem',
            }}>{l.label}</a>
          ))}
          <a href="/Hafiz Ihtisham Zulfiqar.pdf" download style={{
            background: 'var(--accent)', color: '#fff', padding: '0.5rem 1rem',
            borderRadius: 8, textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600,
            display: 'inline-block', width: 'fit-content',
          }}>Download Resume</a>
        </div>
      )}

      <style>{`
        @media (min-width: 769px) { .mobile-nav { display: none !important; } .mobile-menu { display: none !important; } }
        @media (max-width: 768px) { .desktop-nav { display: none !important; } }
      `}</style>
    </nav>
  );
}
