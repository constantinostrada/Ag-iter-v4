import type { IEmployeeRepository } from '@/domain/repositories/IEmployeeRepository';

import type { EmployeeDto, ListEmployeesInputDto } from '@/application/dtos/EmployeeDto';
import { EmployeeMapper } from '@/application/mappers/EmployeeMapper';

/**
 * ListEmployeesUseCase
 *
 * Retrieves all employees, optionally filtered by a case-insensitive
 * substring match on the employee name, and returns them as a DTO array
 * sorted alphabetically by name.
 */
export class ListEmployeesUseCase {
  constructor(private readonly employeeRepository: IEmployeeRepository) {}

  async execute(dto: ListEmployeesInputDto = {}): Promise<EmployeeDto[]> {
    const employees = await this.employeeRepository.findAll();

    const query = dto.nameQuery?.trim() ?? '';
    const filtered = query ? employees.filter((e) => e.name.matches(query)) : employees;

    const sorted = [...filtered].sort((a, b) =>
      a.name.value.localeCompare(b.name.value, undefined, { sensitivity: 'base' }),
    );

    return EmployeeMapper.toDtoList(sorted);
  }
}
