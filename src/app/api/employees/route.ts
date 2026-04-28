import type { NextRequest } from 'next/server';

import { listEmployeesUseCase } from '@/infrastructure/container';

import { apiError, apiSuccess } from '@/interfaces/http/helpers/apiResponse';

/**
 * GET /api/employees
 *
 * Lists all employees, optionally filtered by a case-insensitive
 * substring match on the employee name.
 *
 * Query params:
 *   - q: substring to filter by employee name
 */
export async function GET(req: NextRequest): Promise<Response> {
  try {
    const nameQuery = req.nextUrl.searchParams.get('q') ?? undefined;
    const employees = await listEmployeesUseCase.execute({ nameQuery });
    return apiSuccess(employees);
  } catch (error) {
    return apiError(error);
  }
}
