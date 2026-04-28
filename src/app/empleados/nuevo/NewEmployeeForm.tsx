'use client';

import Link from 'next/link';
import type { JSX } from 'react';
import { useFormState, useFormStatus } from 'react-dom';

import {
  createEmployeeAction,
  INITIAL_CREATE_EMPLOYEE_STATE,
  type CreateEmployeeFormState,
} from '../actions';

/**
 * NewEmployeeForm — Client Component for the "alta" form.
 *
 * Uses React's `useFormState` so the server action can return
 * field-level validation messages without needing an extra API round-trip.
 * Native `required` attributes give instant feedback in the browser;
 * the server action re-validates to cover JS-disabled / programmatic cases.
 */
export function NewEmployeeForm(): JSX.Element {
  const [state, formAction] = useFormState<CreateEmployeeFormState, FormData>(
    createEmployeeAction,
    INITIAL_CREATE_EMPLOYEE_STATE,
  );

  return (
    <form action={formAction} noValidate={false} style={{ display: 'grid', gap: '1rem' }}>
      {state.error !== null && (
        <div
          role="alert"
          style={{
            background: '#3a0d0d',
            border: '1px solid #a33',
            color: '#ffb3b3',
            padding: '0.75rem 1rem',
            borderRadius: '6px',
            fontSize: '0.9rem',
          }}
        >
          {state.error}
        </div>
      )}

      <Field
        label="Nombre"
        name="firstName"
        type="text"
        defaultValue={state.values.firstName}
        error={state.fieldErrors.firstName}
        autoComplete="given-name"
      />
      <Field
        label="Apellido"
        name="lastName"
        type="text"
        defaultValue={state.values.lastName}
        error={state.fieldErrors.lastName}
        autoComplete="family-name"
      />
      <Field
        label="Email"
        name="email"
        type="email"
        defaultValue={state.values.email}
        error={state.fieldErrors.email}
        autoComplete="email"
      />
      <Field
        label="Puesto"
        name="jobTitle"
        type="text"
        defaultValue={state.values.jobTitle}
        error={state.fieldErrors.jobTitle}
        autoComplete="organization-title"
      />
      <Field
        label="Fecha de ingreso"
        name="hireDate"
        type="date"
        defaultValue={state.values.hireDate}
        error={state.fieldErrors.hireDate}
      />

      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
        <SubmitButton />
        <Link
          href="/empleados"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '0.65rem 1.1rem',
            border: '1px solid #444',
            borderRadius: '6px',
            color: '#ddd',
            textDecoration: 'none',
            fontWeight: 500,
          }}
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}

// ─── Internal presentation pieces ────────────────────────────────────────────

function Field({
  label,
  name,
  type,
  defaultValue,
  error,
  autoComplete,
}: {
  label: string;
  name: string;
  type: 'text' | 'email' | 'date';
  defaultValue: string;
  error?: string;
  autoComplete?: string;
}): JSX.Element {
  const id = `field-${name}`;
  return (
    <div style={{ display: 'grid', gap: '0.35rem' }}>
      <label htmlFor={id} style={{ fontSize: '0.9rem', fontWeight: 600 }}>
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        defaultValue={defaultValue}
        autoComplete={autoComplete}
        required
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        style={{
          padding: '0.6rem 0.75rem',
          borderRadius: '6px',
          border: `1px solid ${error ? '#a33' : '#333'}`,
          background: '#0b0b0b',
          color: '#eee',
          fontSize: '0.95rem',
        }}
      />
      {error && (
        <span id={`${id}-error`} style={{ color: '#ffb3b3', fontSize: '0.8rem' }}>
          {error}
        </span>
      )}
    </div>
  );
}

function SubmitButton(): JSX.Element {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        padding: '0.65rem 1.25rem',
        background: pending ? '#1e3a8a' : '#2563eb',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        fontWeight: 600,
        cursor: pending ? 'progress' : 'pointer',
      }}
    >
      {pending ? 'Guardando…' : 'Guardar'}
    </button>
  );
}
