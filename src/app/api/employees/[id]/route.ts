import type { NextRequest } from 'next/server';

import { getEmployeeByIdUseCase } from '@/infrastructure/container';

import { apiError, apiSuccess } from '@/interfaces/http/helpers/apiResponse';

type RouteContext = { params: { id: string } };

/**
 * GET /api/employees/:id
 * Returns a single employee by ID.
 */
export async function GET(_req: NextRequest, { params }: RouteContext): Promise<Response> {
  try {
    const employee = await getEmployeeByIdUseCase.execute({ id: params.id });
    return apiSuccess(employee);
  } catch (error) {
    return apiError(error);
  }
}
