'use client';
import { useScrollFade } from '../hooks/useScrollFade';

const groups = [
  { category: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'C#'] },
  { category: 'Frameworks', items: ['Django REST Framework', 'ASP.NET Core', 'React.js', 'Next.js', 'Node.js', 'Express.js'] },
  { category: 'Databases', items: ['MySQL', 'PostgreSQL', 'MSSQL', 'Azure SQL'] },
  { category: 'Cloud & DevOps', items: ['Microsoft Azure', 'Azure Data Factory', 'Azure Key Vault'] },
  { category: 'Billing & Payments', items: ['Stripe Metered Billing', 'Stripe Subscriptions', 'Tier-Based Pricing'] },
  { category: 'Integrations', items: ['Salesforce', 'Shopify', 'Jira', 'QuickBooks', 'WooCommerce', 'Slack API'] },
  { category: 'Principles', items: ['OOP', 'SOLID', 'REST API Design', 'Role-Based Access Control'] },
  { category: 'Tools', items: ['Git', 'Postman', 'TypeORM', 'Bootstrap'] },
];

export default function Skills() {
  const ref = useScrollFade();

  return (
    <section id="skills" style={{ padding: '6rem 1.5rem', background: 'var(--bg)' }}>
      <div ref={ref} className="fade-in" style={{ maxWidth: 1100, margin: '0 auto' }}>
        <p style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Expertise</p>
        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 800, letterSpacing: '-1px', marginBottom: '3rem', color: 'var(--text)' }}>
          Technical Skills
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.25rem' }}>
          {groups.map(g => (
            <div key={g.category} style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: 14, padding: '1.4rem',
              boxShadow: 'var(--shadow)', transition: 'border-color 0.2s',
            }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--accent)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
            >
              <h3 style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.85rem' }}>{g.category}</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {g.items.map(item => (
                  <span key={item} style={{
                    background: 'var(--bg-secondary)', color: 'var(--text-secondary)',
                    padding: '0.3rem 0.7rem', borderRadius: 7, fontSize: '0.8rem', fontWeight: 500,
                    border: '1px solid var(--border)',
                  }}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
