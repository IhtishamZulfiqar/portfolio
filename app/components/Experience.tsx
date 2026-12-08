'use client';
import { useScrollFade } from '../hooks/useScrollFade';

const jobs = [
  {
    title: 'Full Stack Engineer',
    company: 'Cybros.Dev',
    period: 'Jan 2026 - Present',
    type: 'Full-time · On-site',
    location: 'Lahore, Pakistan',
    points: [
      'Architected Stripe metered billing for WeaveData with capped and flexible budget flows, tier-based pricing, and usage tracking across rows and team members.',
      'Built OAuth integrations (Salesforce, Shopify, Jira, QuickBooks, WooCommerce) with Azure Key Vault and orchestrated Azure Data Factory pipelines.',
      'Optimized a production maritime vessel compliance Slack bot, cutting response time by 85% (3-5 minutes to under 15 seconds).',
      'Redesigned Cmobiler, a mobile marketplace, added subdomain-based vendor shops, and built an MCP server that lets an AI assistant manage vendors, orders, content, and bulk listings.',
      'Customized ERPNext POS for a restaurant client (offline billing, receipt configuration).',
      'Deployed projects on Dokploy.',
    ],
    tags: ['Django REST Framework', 'Next.js', 'Python', 'Stripe', 'Azure', 'MCP', 'Dokploy'],
  },
  {
    title: 'Associate Software Engineer',
    company: 'Cybros.Dev',
    period: 'Jul 2025 - Dec 2025',
    type: 'Full-time · On-site',
    location: 'Lahore, Pakistan',
    points: [
      'Built frontend improvements in Next.js and backend API integrations for Gradingly, a CEFR-aligned assessment platform.',
      'Started on WeaveData (Nov 2025), implementing role-based access control, team management, and credential verification for multi-source DB connections (MySQL, PostgreSQL, MSSQL, Azure SQL).',
    ],
    tags: ['Next.js', 'React', 'Django REST Framework', 'TypeScript'],
  },
  {
    title: 'Internship Trainee',
    company: 'Cybros.Dev',
    period: 'Apr 2025 - Jun 2025',
    type: '3 months',
    location: 'Lahore, Pakistan',
    points: [
      'Developed full-stack features using JavaScript, React, Node.js with Express.js and TypeORM.',
      'Built backend APIs using Python Django REST Framework.',
      'Contributed to API integration and UI development workflows.',
    ],
    tags: ['JavaScript', 'React', 'Node.js', 'Express.js', 'Django', 'TypeORM'],
  },
  {
    title: 'Intern - .NET Developer',
    company: 'Punjab Information Technology Board (PITB)',
    period: 'Jan 2025 - Mar 2025',
    type: 'Full-time · On-site',
    location: 'Lahore, Pakistan',
    points: [
      'Built a School Management System with ASP.NET Core MVC and MS SQL Server, covering student, teacher, class, and activity management.',
      'Implemented role-based authentication for admin, teacher, and student user types.',
      'Applied best practices in .NET Core for scalable, maintainable architecture.',
    ],
    tags: ['C#', 'ASP.NET Core', 'SQL Server', 'Bootstrap', 'MVC'],
  },
];

export default function Experience() {
  const ref = useScrollFade();

  return (
    <section id="experience" style={{ padding: '6rem 1.5rem', background: 'var(--bg)' }}>
      <div ref={ref} className="fade-in" style={{ maxWidth: 900, margin: '0 auto' }}>
        <p style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Career</p>
        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 800, letterSpacing: '-1px', marginBottom: '3rem', color: 'var(--text)' }}>
          Work Experience
        </h2>

        <div style={{ position: 'relative' }}>
          {/* timeline line */}
          <div style={{
            position: 'absolute', left: 17, top: 0, bottom: 0, width: 2,
            background: 'linear-gradient(to bottom, var(--accent), transparent)',
          }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {jobs.map((job, i) => (
              <div key={i} style={{ display: 'flex', gap: '1.75rem', paddingLeft: '0.25rem' }}>
                {/* dot */}
                <div style={{ flexShrink: 0, marginTop: 4 }}>
                  <div style={{
                    width: 34, height: 34, borderRadius: '50%',
                    background: i === 0 ? 'var(--accent)' : 'var(--bg-card)',
                    border: `2px solid ${i === 0 ? 'var(--accent)' : 'var(--border)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.7rem', color: i === 0 ? '#fff' : 'var(--text-muted)',
                    fontWeight: 700, zIndex: 1, position: 'relative',
                  }}>
                    {i === 0 ? '●' : `${i + 1}`}
                  </div>
                </div>

                <div style={{
                  background: 'var(--bg-card)', border: '1px solid var(--border)',
                  borderRadius: 14, padding: '1.5rem', flex: 1,
                  boxShadow: 'var(--shadow)', transition: 'border-color 0.2s',
                }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--accent)')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <div>
                      <h3 style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text)', marginBottom: '0.15rem' }}>{job.title}</h3>
                      <p style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.9rem' }}>{job.company}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', fontWeight: 500 }}>{job.period}</p>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{job.type}</p>
                    </div>
                  </div>

                  <ul style={{ paddingLeft: '1.1rem', marginBottom: '1rem', marginTop: '0.75rem' }}>
                    {job.points.map((p, j) => (
                      <li key={j} style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.4rem', lineHeight: 1.6 }}>{p}</li>
                    ))}
                  </ul>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {job.tags.map(t => (
                      <span key={t} style={{
                        background: 'var(--accent-glow)', color: 'var(--accent)',
                        padding: '0.2rem 0.65rem', borderRadius: 6, fontSize: '0.75rem', fontWeight: 600,
                        border: '1px solid rgba(56,189,248,0.2)',
                      }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
