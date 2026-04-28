import type { NextRequest } from 'next/server';

import type { ListEmployeesInputDto } from '@/application/dtos/EmployeeDto';
import { ValidationError } from '@/application/errors/ApplicationError';

import { listEmployeesUseCase } from '@/infrastructure/container';

import { apiError, apiSuccess } from '@/interfaces/http/helpers/apiResponse';

/**
 * Parse a numeric query-string parameter. Returns undefined when absent,
 * throws ValidationError (→ 422) when present but non-numeric, so the
 * use case receives either a clean integer or nothing at all.
 */
function parseIntegerParam(raw: string | null, paramName: string): number | undefined {
  if (raw === null || raw === '') return undefined;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || !Number.isInteger(parsed)) {
    throw new ValidationError(`Query parameter "${paramName}" must be an integer.`);
  }
  return parsed;
}

/**
 * GET /api/employees
 *
 * Returns a paginated, optionally filtered list of employees.
 *
 * Query parameters (all optional):
 *   - name:     case-insensitive substring match on the employee name.
 *   - page:     1-based page number (default 1).
 *   - pageSize: records per page (default 20, max 100).
 *
 * Response envelope (on success):
 *   {
 *     "success": true,
 *     "data": {
 *       "data":       [ EmployeeDto, ... ],
 *       "pagination": { page, pageSize, total, totalPages }
 *     }
 *   }
 */
export async function GET(req: NextRequest): Promise<Response> {
  try {
    const { searchParams } = new URL(req.url);

    const input: ListEmployeesInputDto = {
      name: searchParams.get('name') ?? undefined,
      page: parseIntegerParam(searchParams.get('page'), 'page'),
      pageSize: parseIntegerParam(searchParams.get('pageSize'), 'pageSize'),
    };

    const result = await listEmployeesUseCase.execute(input);
    return apiSuccess(result);
  } catch (error) {
    return apiError(error);
  }
}
