import type { IEmployeeRepository } from '@/domain/repositories/IEmployeeRepository';
import { EmployeeId } from '@/domain/value-objects/EmployeeId';

import type { EmployeeDto, GetEmployeeByIdInputDto } from '@/application/dtos/EmployeeDto';
import { NotFoundError } from '@/application/errors/ApplicationError';
import { EmployeeMapper } from '@/application/mappers/EmployeeMapper';

/**
 * GetEmployeeByIdUseCase
 *
 * Fetches a single Employee by its identifier.
 * Throws NotFoundError when no matching Employee exists, allowing the
 * interfaces layer to return an appropriate 404 response.
 */
export class GetEmployeeByIdUseCase {
  constructor(private readonly employeeRepository: IEmployeeRepository) {}

  async execute(dto: GetEmployeeByIdInputDto): Promise<EmployeeDto> {
    const employee = await this.employeeRepository.findById(EmployeeId.from(dto.id));

    if (employee === null) {
      throw new NotFoundError(`Employee with id "${dto.id}" was not found.`);
    }

    return EmployeeMapper.toDto(employee);
  }
}
