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
      name: employee.name.value,
      email: employee.email.value,
      position: employee.position,
      createdAt: employee.createdAt.toISOString(),
      updatedAt: employee.updatedAt.toISOString(),
    };
  }

  static toDtoList(employees: Employee[]): EmployeeDto[] {
    return employees.map(EmployeeMapper.toDto);
  }
}
