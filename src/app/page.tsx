import type { JSX } from 'react';

/**
 * Home — the application's root page.
 *
 * This is an intentionally minimal landing page.
 * Extend it with your real UI components as the project grows.
 */
export default function Home(): JSX.Element {
  return (
    <main
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        gap: '2rem',
        padding: '2rem',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          Ag-Iters-V4
        </h1>
        <p style={{ color: '#aaa', fontSize: '1.1rem' }}>
          Production-ready Next.js + TypeScript · Clean Architecture
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem',
          width: '100%',
          maxWidth: '800px',
        }}
      >
        <Card
          title="Employees"
          description="Browse and search the employee directory"
          href="/employees"
        />
        <Card
          title="REST API"
          description="Items resource available at /api/items"
          href="/api/items"
        />
        <Card
          title="Health check"
          description="Liveness probe at /api/health"
          href="/api/health"
        />
        <Card
          title="Documentation"
          description="Architecture overview in README.md"
          href="https://github.com"
        />
      </div>
    </main>
  );
}

function Card({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href: string;
}): JSX.Element {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : '_self'}
      rel="noreferrer"
      style={{
        display: 'block',
        border: '1px solid #333',
        borderRadius: '8px',
        padding: '1.25rem',
        transition: 'border-color 0.15s',
        cursor: 'pointer',
      }}
    >
      <h2 style={{ fontSize: '1.15rem', marginBottom: '0.35rem' }}>{title} →</h2>
      <p style={{ color: '#888', fontSize: '0.9rem' }}>{description}</p>
    </a>
  );
}
