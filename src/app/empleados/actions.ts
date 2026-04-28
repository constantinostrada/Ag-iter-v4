'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import type { CreateEmployeeInputDto } from '@/application/dtos/EmployeeDto';
import { ApplicationError } from '@/application/errors/ApplicationError';

import { createEmployeeUseCase } from '@/infrastructure/container';

export interface CreateEmployeeFormState {
  error: string | null;
  fieldErrors: Partial<Record<keyof CreateEmployeeInputDto, string>>;
  values: CreateEmployeeInputDto;
}

const EMPTY_VALUES: CreateEmployeeInputDto = {
  firstName: '',
  lastName: '',
  email: '',
  jobTitle: '',
  hireDate: '',
};

/**
 * Server Action: create an employee from the "alta" form.
 *
 * Performs presentation-level "required" validation (so the user gets
 * field-level feedback), then delegates to the use case which enforces
 * the real business invariants.
 *
 * On success, revalidates the listing page and redirects the user back
 * to it so the newly-created employee appears at the top of the list.
 */
export async function createEmployeeAction(
  _prevState: CreateEmployeeFormState,
  formData: FormData,
): Promise<CreateEmployeeFormState> {
  const values: CreateEmployeeInputDto = {
    firstName: String(formData.get('firstName') ?? '').trim(),
    lastName: String(formData.get('lastName') ?? '').trim(),
    email: String(formData.get('email') ?? '').trim(),
    jobTitle: String(formData.get('jobTitle') ?? '').trim(),
    hireDate: String(formData.get('hireDate') ?? '').trim(),
  };

  const fieldErrors: CreateEmployeeFormState['fieldErrors'] = {};
  if (!values.firstName) fieldErrors.firstName = 'El nombre es obligatorio.';
  if (!values.lastName) fieldErrors.lastName = 'El apellido es obligatorio.';
  if (!values.email) fieldErrors.email = 'El email es obligatorio.';
  if (!values.jobTitle) fieldErrors.jobTitle = 'El puesto es obligatorio.';
  if (!values.hireDate) fieldErrors.hireDate = 'La fecha de ingreso es obligatoria.';

  if (Object.keys(fieldErrors).length > 0) {
    return {
      error: 'Faltan campos por completar.',
      fieldErrors,
      values,
    };
  }

  try {
    await createEmployeeUseCase.execute(values);
  } catch (error) {
    if (error instanceof ApplicationError) {
      return { error: error.message, fieldErrors: {}, values };
    }
    if (error instanceof Error && error.name === 'DomainError') {
      return { error: error.message, fieldErrors: {}, values };
    }
    return {
      error: 'No pudimos guardar el empleado. Intentá de nuevo.',
      fieldErrors: {},
      values,
    };
  }

  revalidatePath('/empleados');
  redirect('/empleados');
}

export const INITIAL_CREATE_EMPLOYEE_STATE: CreateEmployeeFormState = {
  error: null,
  fieldErrors: {},
  values: EMPTY_VALUES,
};
