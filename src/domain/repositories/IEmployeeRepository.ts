import type { Employee } from '@/domain/entities/Employee';
import type { Email } from '@/domain/value-objects/Email';
import type { EmployeeId } from '@/domain/value-objects/EmployeeId';

/**
 * IEmployeeRepository — repository interface for the Employee aggregate.
 *
 * Defines WHAT persistence operations are needed — not HOW they are
 * fulfilled. The concrete implementation lives in `infrastructure/`.
 */
export interface IEmployeeRepository {
  /** Persist a new or updated Employee. */
  save(employee: Employee): Promise<void>;

  /** Find an Employee by its unique identifier. Returns null when not found. */
  findById(id: EmployeeId): Promise<Employee | null>;

  /** Find an Employee by email. Returns null when not found. */
  findByEmail(email: Email): Promise<Employee | null>;

  /**
   * Return all employees, ordered with the most recently created first.
   * This ordering is part of the contract so the UI can rely on "newest on top".
   */
  findAll(): Promise<Employee[]>;

  /** Remove an Employee permanently. */
  delete(id: EmployeeId): Promise<void>;
}
