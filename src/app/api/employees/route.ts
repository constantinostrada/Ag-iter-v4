import type { NextRequest } from 'next/server';

import type { CreateEmployeeInputDto } from '@/application/dtos/EmployeeDto';

import { createEmployeeUseCase, listEmployeesUseCase } from '@/infrastructure/container';

import { apiError, apiSuccess } from '@/interfaces/http/helpers/apiResponse';
import { parseJson } from '@/interfaces/http/helpers/parseJson';

/**
 * GET /api/employees
 * Lists all employees (newest first).
 */
export async function GET(): Promise<Response> {
  try {
    const employees = await listEmployeesUseCase.execute();
    return apiSuccess(employees);
  } catch (error) {
    return apiError(error);
  }
}

/**
 * POST /api/employees
 * Creates a new employee.
 *
 * Body: { firstName, lastName, email, jobTitle, hireDate }
 */
export async function POST(req: NextRequest): Promise<Response> {
  try {
    const body = await parseJson<CreateEmployeeInputDto>(req);
    const employee = await createEmployeeUseCase.execute(body);
    return apiSuccess(employee, 201);
  } catch (error) {
    return apiError(error);
  }
}
