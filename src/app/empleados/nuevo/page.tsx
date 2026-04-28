import type { JSX } from 'react';

import { NewEmployeeForm } from './NewEmployeeForm';

/**
 * /empleados/nuevo — Form page for creating a new employee.
 *
 * The page shell is a Server Component; the form itself is a Client
 * Component because it needs interactive state (useFormState + pending UI).
 */
export default function NuevoEmpleadoPage(): JSX.Element {
  return (
    <main
      style={{
        maxWidth: '560px',
        margin: '0 auto',
        padding: '2rem',
        fontFamily: 'sans-serif',
      }}
    >
      <h1 style={{ fontSize: '1.85rem', fontWeight: 700, marginBottom: '0.25rem' }}>
        Nuevo empleado
      </h1>
      <p style={{ color: '#888', marginTop: 0, marginBottom: '1.5rem' }}>
        Completá todos los campos para dar de alta al empleado.
      </p>
      <NewEmployeeForm />
    </main>
  );
}
