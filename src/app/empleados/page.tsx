import Link from 'next/link';
import type { JSX } from 'react';

import { listEmployeesUseCase } from '@/infrastructure/container';

export const dynamic = 'force-dynamic';

/**
 * /empleados — Lists all employees, newest first.
 *
 * Pure Server Component: calls the use case directly, so it stays
 * in sync with data created via the server action on the same runtime.
 */
export default async function EmpleadosPage(): Promise<JSX.Element> {
  const employees = await listEmployeesUseCase.execute();

  return (
    <main
      style={{
        maxWidth: '960px',
        margin: '0 auto',
        padding: '2rem',
        fontFamily: 'sans-serif',
      }}
    >
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1.5rem',
        }}
      >
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: 0 }}>Empleados</h1>
          <p style={{ color: '#888', marginTop: '0.25rem' }}>
            {employees.length === 0
              ? 'Todavía no hay empleados cargados.'
              : `${employees.length} empleado${employees.length === 1 ? '' : 's'} registrado${
                  employees.length === 1 ? '' : 's'
                }.`}
          </p>
        </div>
        <Link
          href="/empleados/nuevo"
          style={{
            display: 'inline-block',
            padding: '0.65rem 1.1rem',
            background: '#2563eb',
            color: 'white',
            borderRadius: '6px',
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          + Nuevo empleado
        </Link>
      </header>

      {employees.length === 0 ? (
        <div
          style={{
            border: '1px dashed #333',
            borderRadius: '8px',
            padding: '2.5rem',
            textAlign: 'center',
            color: '#888',
          }}
        >
          <p style={{ margin: 0 }}>
            Empezá dando de alta tu primer empleado desde el botón &quot;Nuevo empleado&quot;.
          </p>
        </div>
      ) : (
        <div
          style={{
            border: '1px solid #333',
            borderRadius: '8px',
            overflow: 'hidden',
          }}
        >
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#111' }}>
              <tr>
                <Th>Nombre</Th>
                <Th>Apellido</Th>
                <Th>Email</Th>
                <Th>Puesto</Th>
                <Th>Fecha de ingreso</Th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id} style={{ borderTop: '1px solid #222' }}>
                  <Td>{employee.firstName}</Td>
                  <Td>{employee.lastName}</Td>
                  <Td>{employee.email}</Td>
                  <Td>{employee.jobTitle}</Td>
                  <Td>{employee.hireDate}</Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

function Th({ children }: { children: React.ReactNode }): JSX.Element {
  return (
    <th
      style={{
        textAlign: 'left',
        padding: '0.75rem 1rem',
        fontSize: '0.85rem',
        textTransform: 'uppercase',
        letterSpacing: '0.04em',
        color: '#aaa',
      }}
    >
      {children}
    </th>
  );
}

function Td({ children }: { children: React.ReactNode }): JSX.Element {
  return <td style={{ padding: '0.75rem 1rem', fontSize: '0.95rem' }}>{children}</td>;
}
