import { Employee } from '@/domain/entities/Employee';
import type { IEmployeeRepository } from '@/domain/repositories/IEmployeeRepository';
import type { EmployeeId } from '@/domain/value-objects/EmployeeId';

/**
 * InMemoryEmployeeRepository
 *
 * A lightweight, zero-dependency implementation of IEmployeeRepository
 * backed by a plain Map. Suitable for local development, demos and tests.
 *
 * Replace with a real persistence adapter (SQL, Mongo, etc.) by
 * implementing the same IEmployeeRepository interface and swapping it
 * in the DI container (src/infrastructure/container.ts).
 *
 * NOTE: State is NOT shared across serverless function invocations.
 */
export class InMemoryEmployeeRepository implements IEmployeeRepository {
  private readonly store = new Map<string, Employee>();

  async save(employee: Employee): Promise<void> {
    this.store.set(employee.id.value, employee);
  }

  async findById(id: EmployeeId): Promise<Employee | null> {
    return this.store.get(id.value) ?? null;
  }

  async findAll(): Promise<Employee[]> {
    return [...this.store.values()];
  }

  async delete(id: EmployeeId): Promise<void> {
    this.store.delete(id.value);
  }

  /** Helper: remove all records (tests / resets). */
  clear(): void {
    this.store.clear();
  }

  /** Helper: seed multiple employees at once. */
  async seed(employees: Employee[]): Promise<void> {
    for (const employee of employees) {
      await this.save(employee);
    }
  }
}
