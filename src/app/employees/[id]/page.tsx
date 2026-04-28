import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { JSX } from 'react';

import type { EmployeeDto } from '@/application/dtos/EmployeeDto';
import { NotFoundError } from '@/application/errors/ApplicationError';

import { getEmployeeByIdUseCase } from '@/infrastructure/container';

interface PageProps {
  params: { id: string };
}

/**
 * Employee detail page — /employees/:id
 *
 * Server component: fetches the employee directly through the use case.
 * A missing employee triggers the framework's 404 handling.
 */
export default async function EmployeeDetailPage({ params }: PageProps): Promise<JSX.Element> {
  let employee: EmployeeDto;

  try {
    employee = await getEmployeeByIdUseCase.execute({ id: decodeURIComponent(params.id) });
  } catch (error) {
    if (error instanceof NotFoundError) {
      notFound();
    }
    throw error;
  }

  return (
    <main style={styles.main}>
      <Link href="/employees" style={styles.back}>
        ← Back to employees
      </Link>

      <header style={styles.header}>
        <h1 style={styles.name}>{employee.name}</h1>
        <p style={styles.jobTitle}>{employee.jobTitle}</p>
      </header>

      <dl style={styles.details}>
        <div style={styles.row}>
          <dt style={styles.dt}>ID</dt>
          <dd style={styles.dd}>
            <code>{employee.id}</code>
          </dd>
        </div>
        <div style={styles.row}>
          <dt style={styles.dt}>Email</dt>
          <dd style={styles.dd}>
            <a href={`mailto:${employee.email}`} style={styles.emailLink}>
              {employee.email}
            </a>
          </dd>
        </div>
        <div style={styles.row}>
          <dt style={styles.dt}>Job title</dt>
          <dd style={styles.dd}>{employee.jobTitle}</dd>
        </div>
      </dl>
    </main>
  );
}

// ─── Styles ─────────────────────────────────────────────────────────────────

const styles: Record<string, React.CSSProperties> = {
  main: {
    maxWidth: 720,
    margin: '0 auto',
    padding: '2.5rem 1.5rem',
    fontFamily: 'inherit',
  },
  back: {
    display: 'inline-block',
    fontSize: '0.9rem',
    color: '#888',
    marginBottom: '1.5rem',
  },
  header: {
    marginBottom: '2rem',
  },
  name: {
    fontSize: '2rem',
    fontWeight: 700,
    marginBottom: '0.25rem',
  },
  jobTitle: {
    color: '#9aa7c2',
    fontSize: '1.05rem',
  },
  details: {
    border: '1px solid #222',
    borderRadius: 8,
    overflow: 'hidden',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '160px 1fr',
    padding: '0.85rem 1rem',
    borderBottom: '1px solid #1c1c1c',
    gap: '1rem',
  },
  dt: {
    color: '#888',
    fontSize: '0.85rem',
    textTransform: 'uppercase',
    letterSpacing: '0.03em',
  },
  dd: {
    color: '#ededed',
  },
  emailLink: {
    color: '#7aa7ff',
    textDecoration: 'none',
  },
};
