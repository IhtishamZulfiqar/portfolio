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
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = links.map(l => l.href.slice(1));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach(o => o.disconnect());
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
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', height: 64 }}>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: '1.75rem', alignItems: 'center' }} className="desktop-nav">
          {links.map(l => {
            const isActive = activeSection === l.href.slice(1);
            return (
              <a key={l.href} href={l.href} style={{
                color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                textDecoration: 'none', fontSize: '0.875rem',
                fontWeight: isActive ? 600 : 500, transition: 'color 0.2s, font-weight 0.2s',
              }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                onMouseLeave={e => (e.currentTarget.style.color = isActive ? 'var(--accent)' : 'var(--text-secondary)')}
              >{l.label}</a>
            );
          })}
          <a href="/Hafiz Ihtisham Zulfiqar.pdf" download style={{
            background: 'transparent', color: 'var(--text-secondary)',
            padding: '0.4rem 1rem', borderRadius: 8, textDecoration: 'none',
            fontSize: '0.8rem', fontWeight: 600, border: '1.5px solid var(--border)',
            transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '0.35rem',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
          >↓ Resume</a>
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
          {links.map(l => {
            const isActive = activeSection === l.href.slice(1);
            return (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} style={{
                color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                textDecoration: 'none', fontWeight: isActive ? 600 : 500, fontSize: '0.95rem',
                transition: 'color 0.2s',
              }}>{l.label}</a>
            );
          })}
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
