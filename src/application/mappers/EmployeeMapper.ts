import type { Employee } from '@/domain/entities/Employee';

import type { EmployeeDto } from '@/application/dtos/EmployeeDto';

/**
 * EmployeeMapper — translates between domain entities and DTOs.
 *
 * Lives in application because it bridges domain ↔ interface concerns,
 * but touches no infrastructure.
 */
export class EmployeeMapper {
  static toDto(employee: Employee): EmployeeDto {
    return {
      id: employee.id.value,
      firstName: employee.firstName.value,
      lastName: employee.lastName.value,
      email: employee.email.value,
      jobTitle: employee.jobTitle.value,
      hireDate: employee.hireDate.toISODate(),
      createdAt: employee.createdAt.toISOString(),
      updatedAt: employee.updatedAt.toISOString(),
    };
  }

  static toDtoList(employees: Employee[]): EmployeeDto[] {
    return employees.map((employee) => EmployeeMapper.toDto(employee));
  }
}
