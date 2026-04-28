import type { Employee } from '@/domain/entities/Employee';
import type { IEmployeeRepository } from '@/domain/repositories/IEmployeeRepository';
import type { Email } from '@/domain/value-objects/Email';
import type { EmployeeId } from '@/domain/value-objects/EmployeeId';

/**
 * InMemoryEmployeeRepository
 *
 * A lightweight, zero-dependency implementation of IEmployeeRepository
 * backed by a plain Map. Ideal for local development and tests.
 *
 * NOTE: State is NOT shared across serverless function invocations.
 *       For serverless/production, wire in a persistent repository.
 */
export class InMemoryEmployeeRepository implements IEmployeeRepository {
  private readonly store = new Map<string, Employee>();

  async save(employee: Employee): Promise<void> {
    this.store.set(employee.id.value, employee);
  }

  async findById(id: EmployeeId): Promise<Employee | null> {
    return this.store.get(id.value) ?? null;
  }

  async findByEmail(email: Email): Promise<Employee | null> {
    for (const employee of this.store.values()) {
      if (employee.email.equals(email)) {
        return employee;
      }
    }
    return null;
  }

  async findAll(): Promise<Employee[]> {
    // Contract: newest first.
    return [...this.store.values()].sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    );
  }

  async delete(id: EmployeeId): Promise<void> {
    this.store.delete(id.value);
  }

  /** Helper for tests: remove all records. */
  clear(): void {
    this.store.clear();
  }
}
