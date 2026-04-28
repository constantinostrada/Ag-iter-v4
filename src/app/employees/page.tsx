'use client';

import Link from 'next/link';
import { useEffect, useState, type JSX } from 'react';

import type { EmployeeDto } from '@/application/dtos/EmployeeDto';

interface ApiEnvelope<T> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * Employees list page — /employees
 *
 * Displays every employee in a table (name, job title, email) with a
 * search box at the top that filters by name. Each row links to a
 * detail view at /employees/:id.
 */
export default function EmployeesPage(): JSX.Element {
  const [query, setQuery] = useState('');
  const [employees, setEmployees] = useState<EmployeeDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    // Small debounce so we don't fire a request on every keystroke.
    const handle = window.setTimeout(() => {
      void fetchEmployees(query, controller.signal)
        .then((data) => {
          setEmployees(data);
          setError(null);
        })
        .catch((err: unknown) => {
          if (err instanceof DOMException && err.name === 'AbortError') return;
          setError(err instanceof Error ? err.message : 'Failed to load employees.');
        })
        .finally(() => setLoading(false));
    }, 200);

    return () => {
      controller.abort();
      window.clearTimeout(handle);
    };
  }, [query]);

  return (
    <main style={styles.main}>
      <header style={styles.header}>
        <h1 style={styles.title}>Employees</h1>
        <p style={styles.subtitle}>
          {loading
            ? 'Loading…'
            : `${employees.length} ${employees.length === 1 ? 'result' : 'results'}`}
        </p>
      </header>

      <input
        type="search"
        value={query}
        onChange={(e) => {
          setLoading(true);
          setQuery(e.target.value);
        }}
        placeholder="Search by name…"
        aria-label="Search employees by name"
        style={styles.search}
      />

      {error && <div style={styles.error}>{error}</div>}

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Job title</th>
              <th style={styles.th}>Email</th>
              <th style={{ ...styles.th, width: '1%', textAlign: 'right' }}>&nbsp;</th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 && !loading && (
              <tr>
                <td colSpan={4} style={styles.empty}>
                  No employees match your search.
                </td>
              </tr>
            )}
            {employees.map((employee) => (
              <tr key={employee.id} style={styles.row}>
                <td style={styles.td}>{employee.name}</td>
                <td style={styles.td}>{employee.jobTitle}</td>
                <td style={styles.td}>
                  <a href={`mailto:${employee.email}`} style={styles.emailLink}>
                    {employee.email}
                  </a>
                </td>
                <td style={{ ...styles.td, textAlign: 'right' }}>
                  <Link
                    href={`/employees/${encodeURIComponent(employee.id)}`}
                    style={styles.detailButton}
                    aria-label={`View details for ${employee.name}`}
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}

// ─── Data access ────────────────────────────────────────────────────────────

async function fetchEmployees(query: string, signal: AbortSignal): Promise<EmployeeDto[]> {
  const url = query.trim()
    ? `/api/employees?q=${encodeURIComponent(query.trim())}`
    : '/api/employees';

  const res = await fetch(url, { signal });
  const body = (await res.json()) as ApiEnvelope<EmployeeDto[]>;

  if (!res.ok || !body.success || !body.data) {
    throw new Error(body.error ?? `Request failed with status ${res.status}`);
  }
  return body.data;
}

// ─── Styles ─────────────────────────────────────────────────────────────────

const styles: Record<string, React.CSSProperties> = {
  main: {
    maxWidth: 960,
    margin: '0 auto',
    padding: '2.5rem 1.5rem',
    fontFamily: 'inherit',
  },
  header: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: '1.25rem',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  title: {
    fontSize: '2rem',
    fontWeight: 700,
  },
  subtitle: {
    color: '#888',
    fontSize: '0.9rem',
  },
  search: {
    width: '100%',
    padding: '0.65rem 0.85rem',
    fontSize: '1rem',
    background: '#111',
    border: '1px solid #333',
    borderRadius: 8,
    color: '#ededed',
    marginBottom: '1.25rem',
    outline: 'none',
  },
  error: {
    padding: '0.75rem 1rem',
    borderRadius: 8,
    background: '#3a1a1a',
    border: '1px solid #7a2a2a',
    color: '#f5b5b5',
    marginBottom: '1rem',
    fontSize: '0.9rem',
  },
  tableWrapper: {
    border: '1px solid #222',
    borderRadius: 8,
    overflow: 'hidden',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '0.95rem',
  },
  th: {
    textAlign: 'left',
    padding: '0.75rem 1rem',
    background: '#141414',
    borderBottom: '1px solid #222',
    fontWeight: 600,
    color: '#bbb',
    fontSize: '0.8rem',
    textTransform: 'uppercase',
    letterSpacing: '0.03em',
  },
  row: {
    borderBottom: '1px solid #1c1c1c',
  },
  td: {
    padding: '0.85rem 1rem',
    verticalAlign: 'middle',
  },
  emailLink: {
    color: '#7aa7ff',
    textDecoration: 'none',
  },
  detailButton: {
    display: 'inline-block',
    padding: '0.35rem 0.85rem',
    border: '1px solid #333',
    borderRadius: 6,
    color: '#ededed',
    fontSize: '0.85rem',
    whiteSpace: 'nowrap',
  },
  empty: {
    padding: '2rem 1rem',
    textAlign: 'center',
    color: '#777',
  },
};
