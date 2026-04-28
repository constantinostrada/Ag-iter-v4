import type { Employee } from '@/domain/entities/Employee';

import type { EmployeeDto } from '@/application/dtos/EmployeeDto';

/**
 * EmployeeMapper — translates between Employee domain entities and DTOs.
 *
 * Lives in application because it bridges domain ↔ interface concerns,
 * but touches no infrastructure.
 */
export class EmployeeMapper {
  static toDto(employee: Employee): EmployeeDto {
    return {
      id: employee.id.value,
      name: employee.name.value,
      jobTitle: employee.jobTitle.value,
      email: employee.email.value,
    };
  }

  static toDtoList(employees: Employee[]): EmployeeDto[] {
    return employees.map(EmployeeMapper.toDto);
  }
}
