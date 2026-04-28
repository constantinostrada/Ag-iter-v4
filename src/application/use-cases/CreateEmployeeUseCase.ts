import { Employee } from '@/domain/entities/Employee';
import type { IEmployeeRepository } from '@/domain/repositories/IEmployeeRepository';
import { Email } from '@/domain/value-objects/Email';

import type { CreateEmployeeInputDto, EmployeeDto } from '@/application/dtos/EmployeeDto';
import { ConflictError, ValidationError } from '@/application/errors/ApplicationError';
import { EmployeeMapper } from '@/application/mappers/EmployeeMapper';

/**
 * CreateEmployeeUseCase
 *
 * Orchestrates creation of a new Employee:
 *  1. Validates that every required field is present.
 *  2. Ensures no Employee with the same email already exists.
 *  3. Delegates construction + invariant checks to the domain entity.
 *  4. Persists via the repository interface.
 *  5. Returns a DTO (never a raw domain entity).
 */
export class CreateEmployeeUseCase {
  constructor(private readonly employeeRepository: IEmployeeRepository) {}

  async execute(dto: CreateEmployeeInputDto): Promise<EmployeeDto> {
    this._assertRequiredFields(dto);

    const normalisedEmail = Email.from(dto.email);
    const existing = await this.employeeRepository.findByEmail(normalisedEmail);
    if (existing !== null) {
      throw new ConflictError(`An employee with email "${normalisedEmail.value}" already exists.`);
    }

    const employee = Employee.create({
      id: this._generateId(),
      firstName: dto.firstName,
      lastName: dto.lastName,
      email: dto.email,
      jobTitle: dto.jobTitle,
      hireDate: dto.hireDate,
    });

    await this.employeeRepository.save(employee);

    return EmployeeMapper.toDto(employee);
  }

  private _assertRequiredFields(dto: CreateEmployeeInputDto): void {
    const missing: string[] = [];
    if (!dto.firstName || dto.firstName.trim() === '') missing.push('firstName');
    if (!dto.lastName || dto.lastName.trim() === '') missing.push('lastName');
    if (!dto.email || dto.email.trim() === '') missing.push('email');
    if (!dto.jobTitle || dto.jobTitle.trim() === '') missing.push('jobTitle');
    if (!dto.hireDate || String(dto.hireDate).trim() === '') missing.push('hireDate');

    if (missing.length > 0) {
      throw new ValidationError(`Missing required field(s): ${missing.join(', ')}.`);
    }
  }

  private _generateId(): string {
    // Prefer crypto.randomUUID when available (Node 19+, modern browsers).
    const maybeCrypto = (globalThis as { crypto?: { randomUUID?: () => string } }).crypto;
    if (maybeCrypto?.randomUUID) {
      return maybeCrypto.randomUUID();
    }
    // Fallback — still unique enough for in-memory dev storage.
    return `emp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  }
}
