import type { IEmployeeRepository } from '@/domain/repositories/IEmployeeRepository';

import type { EmployeeDto } from '@/application/dtos/EmployeeDto';
import { EmployeeMapper } from '@/application/mappers/EmployeeMapper';

/**
 * ListEmployeesUseCase
 *
 * Retrieves all Employees and returns them as a DTO array.
 * The repository contract already guarantees newest-first ordering.
 */
export class ListEmployeesUseCase {
  constructor(private readonly employeeRepository: IEmployeeRepository) {}

  async execute(): Promise<EmployeeDto[]> {
    const employees = await this.employeeRepository.findAll();
    return EmployeeMapper.toDtoList(employees);
  }
}
