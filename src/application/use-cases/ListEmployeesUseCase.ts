import type { IEmployeeRepository } from '@/domain/repositories/IEmployeeRepository';

import type {
  ListEmployeesInputDto,
  ListEmployeesResultDto,
} from '@/application/dtos/EmployeeDto';
import { ValidationError } from '@/application/errors/ApplicationError';
import { EmployeeMapper } from '@/application/mappers/EmployeeMapper';

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 100;

/**
 * ListEmployeesUseCase
 *
 * Retrieves a paginated, optionally filtered list of employees.
 *
 * Responsibilities:
 *  - Normalise/validate pagination inputs (page ≥ 1, pageSize 1..100).
 *  - Delegate actual filtering + paging to the repository, so the
 *    storage layer can optimise (SQL LIMIT/OFFSET, indexes, etc.).
 *  - Map domain entities to DTOs and attach pagination metadata.
 */
export class ListEmployeesUseCase {
  constructor(private readonly employeeRepository: IEmployeeRepository) {}

  async execute(input: ListEmployeesInputDto = {}): Promise<ListEmployeesResultDto> {
    const page = this._normalisePage(input.page);
    const pageSize = this._normalisePageSize(input.pageSize);
    const name = input.name?.trim() || undefined;

    const result = await this.employeeRepository.findMany({ name, page, pageSize });

    const totalPages = result.total === 0 ? 0 : Math.ceil(result.total / result.pageSize);

    return {
      data: EmployeeMapper.toDtoList(result.items),
      pagination: {
        page: result.page,
        pageSize: result.pageSize,
        total: result.total,
        totalPages,
      },
    };
  }

  private _normalisePage(raw: number | undefined): number {
    if (raw === undefined) return DEFAULT_PAGE;
    if (!Number.isFinite(raw) || !Number.isInteger(raw) || raw < 1) {
      throw new ValidationError('Query parameter "page" must be an integer greater than or equal to 1.');
    }
    return raw;
  }

  private _normalisePageSize(raw: number | undefined): number {
    if (raw === undefined) return DEFAULT_PAGE_SIZE;
    if (!Number.isFinite(raw) || !Number.isInteger(raw) || raw < 1) {
      throw new ValidationError('Query parameter "pageSize" must be an integer greater than or equal to 1.');
    }
    if (raw > MAX_PAGE_SIZE) {
      throw new ValidationError(`Query parameter "pageSize" cannot exceed ${MAX_PAGE_SIZE}.`);
    }
    return raw;
  }
}
