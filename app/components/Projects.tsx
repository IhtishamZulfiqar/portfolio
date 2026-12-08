'use client';
import { useScrollFade } from '../hooks/useScrollFade';

const projects = [
  {
    name: 'WeaveData',
    subtitle: 'Multi-Tenant Data Warehouse Platform',
    period: 'Nov 2025 - Present',
    description: 'Architected and implemented a production multi-tenant data warehouse platform with end-to-end Stripe metered billing including capped and flexible budget flows, usage tracking across rows and team members, and tier-based subscription pricing.',
    bullets: [
      'Built OAuth integrations for Salesforce, Shopify, Jira, QuickBooks, and WooCommerce with secure token storage via Azure Key Vault',
      'Programmatically triggered and tracked Azure Data Factory pipelines with long-polling for real-time status',
      'Implemented role-based access control and multi-source DB credential management (MySQL, PostgreSQL, MSSQL, Azure SQL)',
    ],
    tags: ['Django REST Framework', 'Next.js', 'Stripe', 'Azure', 'OAuth', 'Azure Key Vault'],
    highlight: true,
    badge: 'Production',
    url: 'https://weavedata.co.uk/',
  },
  {
    name: 'Cmobiler',
    subtitle: 'Mobile Marketplace - Cybros.Dev Product',
    period: 'Oct 2026 - Present',
    description: 'Mobile phone marketplace where vendors register as sellers and publish their own listings. Redesigned the complete platform and extended it with vendor shops and an AI-ready MCP server.',
    bullets: [
      'Redesigned the complete web platform end to end',
      'Added subdomain-based shops so each vendor gets their own storefront',
      'Built an MCP server (super admin token or OAuth) that lets an AI assistant view vendor details, write content, process orders, update listings, and create up to 50 new listings from a single prompt',
      'Deployed on Dokploy',
    ],
    tags: ['MCP', 'OAuth', 'Subdomain Routing', 'UI Redesign', 'Dokploy'],
    highlight: false,
    badge: 'Production',
    url: 'https://cmobiler.com/',
  },
  {
    name: 'Maritime Vessel Compliance Bot',
    subtitle: 'Slack Automation - Client Project @ Cybros.Dev',
    period: 'May 2026 - Jun 2026',
    description: 'Refactored and optimized a production Slack bot for maritime vessel compliance checking, achieving an 85% reduction in response time (3-5 minutes down to under 15 seconds).',
    bullets: [
      'Eliminated redundant browser launches via persistent BrowserSession class',
      'Parallelized 6 independent API calls using ThreadPoolExecutor',
      'Fixed concurrency data-integrity bug and refactored 1000+ line monolith into focused modules',
      'Externalized business rules to YAML config for maintainability',
    ],
    tags: ['Python', 'Slack API', 'ThreadPoolExecutor', 'Automation', 'YAML'],
    highlight: false,
    badge: '85% Faster',
    url: null,
  },
  {
    name: 'Gradingly',
    subtitle: 'CEFR Assessment Platform - Cybros.Dev',
    period: 'Jul 2025 - Dec 2025',
    description: 'Contributed to a language assessment platform aligned with CEFR levels, implementing frontend improvements and backend API integrations for student and school hierarchies.',
    bullets: [
      'Implemented Next.js frontend components for assessment workflows',
      'Integrated backend APIs for student progress tracking',
      'Supported hierarchical data structures for school and student management',
    ],
    tags: ['React.js', 'Next.js', 'Python', 'Django'],
    highlight: false,
    badge: null,
    url: 'https://www.gradingly.com/',
  },
  {
    name: 'ERPNext POS Customization',
    subtitle: 'Client Project @ Cybros.Dev',
    period: 'Oct 2026 - Nov 2026',
    description: 'Customized the open-source ERPNext POS screen for a restaurant client.',
    bullets: [
      'Customized the POS screen design and added an offline billing approach for receipt generation',
      'Configured it to the client\'s requirements and deployed on Dokploy',
    ],
    tags: ['ERPNext', 'Frappe', 'Dokploy'],
    highlight: false,
    badge: null,
    url: null,
  },
  {
    name: 'School Management System',
    subtitle: '.NET Full-Stack Application',
    period: '2025',
    description: 'Full school administration system built during PITB internship. Covers student management, fee tracking, financial management, and employee administration with a responsive Bootstrap UI.',
    bullets: [
      'CRUD operations for students, teachers, classes, and school activities',
      'Role-based access control for admin, teacher, and student roles',
      'Responsive UI built with Bootstrap',
    ],
    tags: ['ASP.NET Core', 'C#', 'SQL Server', 'Bootstrap', 'MVC'],
    highlight: false,
    badge: null,
    url: null,
  },
];

function Card({ project }: { project: typeof projects[0] }) {
  return (
    <div style={{
      background: 'var(--bg-card)', border: `1px solid ${project.highlight ? 'var(--accent)' : 'var(--border)'}`,
      borderRadius: 16, padding: '1.75rem', display: 'flex', flexDirection: 'column',
      boxShadow: project.highlight ? '0 0 30px var(--accent-glow)' : 'var(--shadow)',
      transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s',
      position: 'relative',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 12px 40px var(--accent-glow)';
        e.currentTarget.style.borderColor = 'var(--accent)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = project.highlight ? '0 0 30px var(--accent-glow)' : 'var(--shadow)';
        e.currentTarget.style.borderColor = project.highlight ? 'var(--accent)' : 'var(--border)';
      }}
    >
      {project.badge && (
        <span style={{
          position: 'absolute', top: '1.25rem', right: '1.25rem',
          background: 'var(--accent-glow)',
          color: 'var(--accent)',
          padding: '0.2rem 0.6rem', borderRadius: 6, fontSize: '0.72rem', fontWeight: 700,
        }}>{project.badge}</span>
      )}

      <div style={{ marginBottom: '0.25rem', paddingRight: project.badge ? '6rem' : 0 }}>
        <h3 style={{ fontWeight: 800, fontSize: '1.15rem', color: 'var(--text)', marginBottom: '0.2rem' }}>{project.name}</h3>
        <p style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.2rem' }}>{project.subtitle}</p>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
          {project.period}
          {project.url && (
            <> · <a href={project.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', fontWeight: 600 }}>Visit ↗</a></>
          )}
        </p>
      </div>

      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.65, margin: '0.85rem 0' }}>{project.description}</p>

      <ul style={{ paddingLeft: '1rem', marginBottom: '1.25rem' }}>
        {project.bullets.map((b, i) => (
          <li key={i} style={{ color: 'var(--text-muted)', fontSize: '0.83rem', marginBottom: '0.3rem', lineHeight: 1.55 }}>{b}</li>
        ))}
      </ul>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: 'auto' }}>
        {project.tags.map(t => (
          <span key={t} style={{
            background: 'var(--bg-secondary)', color: 'var(--text-secondary)',
            padding: '0.2rem 0.6rem', borderRadius: 6, fontSize: '0.73rem', fontWeight: 500,
            border: '1px solid var(--border)',
          }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const ref = useScrollFade();

  return (
    <section id="projects" style={{ padding: '6rem 1.5rem', background: 'var(--bg-secondary)' }}>
      <div ref={ref} className="fade-in" style={{ maxWidth: 1100, margin: '0 auto' }}>
        <p style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Portfolio</p>
        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 800, letterSpacing: '-1px', marginBottom: '3rem', color: 'var(--text)' }}>
          Projects
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {projects.map((p, i) => <Card key={i} project={p} />)}
        </div>
      </div>
    </section>
  );
}
