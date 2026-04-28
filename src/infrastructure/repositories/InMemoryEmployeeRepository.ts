import { Employee } from '@/domain/entities/Employee';
import type {
  EmployeeQuery,
  IEmployeeRepository,
  PaginatedEmployees,
} from '@/domain/repositories/IEmployeeRepository';
import type { EmployeeId } from '@/domain/value-objects/EmployeeId';

/**
 * InMemoryEmployeeRepository
 *
 * A lightweight, zero-dependency implementation of IEmployeeRepository
 * backed by a plain Map. Ideal for:
 *  - Local development / demos
 *  - Unit and integration tests (no DB setup required)
 *
 * Replace with a real persistence adapter (SQL, Mongo, etc.) by
 * implementing the same IEmployeeRepository interface and swapping it
 * in the DI container (src/infrastructure/container.ts).
 *
 * NOTE: State is NOT shared across serverless function invocations.
 *       For serverless, wire in a persistent repository.
 */
export class InMemoryEmployeeRepository implements IEmployeeRepository {
  private readonly store = new Map<string, Employee>();

  async save(employee: Employee): Promise<void> {
    this.store.set(employee.id.value, employee);
  }

  async findById(id: EmployeeId): Promise<Employee | null> {
    return this.store.get(id.value) ?? null;
  }

  async findMany(query: EmployeeQuery): Promise<PaginatedEmployees> {
    const { name, page, pageSize } = query;

    // 1. Filter by name (case-insensitive substring match).
    const nameFragment = name?.trim().toLowerCase();
    const filtered = [...this.store.values()].filter((employee) =>
      nameFragment ? employee.name.contains(nameFragment) : true,
    );

    // 2. Stable ordering by name, then by id as a tiebreaker — keeps
    //    paginated responses deterministic for the frontend.
    filtered.sort((a, b) => {
      const byName = a.name.value.localeCompare(b.name.value, undefined, { sensitivity: 'base' });
      return byName !== 0 ? byName : a.id.value.localeCompare(b.id.value);
    });

    // 3. Slice for the requested page.
    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const items = filtered.slice(start, start + pageSize);

    return { items, total, page, pageSize };
  }

  async delete(id: EmployeeId): Promise<void> {
    this.store.delete(id.value);
  }

  /** Helper for tests: remove all records. */
  clear(): void {
    this.store.clear();
  }

  /** Helper for tests: seed multiple employees at once. */
  async seed(employees: Employee[]): Promise<void> {
    for (const employee of employees) {
      await this.save(employee);
    }
  }
}

/**
 * Demo seed data so the endpoint returns something meaningful out of
 * the box during local development. Keep this list short and obviously
 * fake — real data belongs in a real database.
 */
export function buildDemoEmployees(): Employee[] {
  return [
    Employee.create({ id: 'emp-001', name: 'Ada Lovelace', email: 'ada.lovelace@example.com', position: 'Software Engineer' }),
    Employee.create({ id: 'emp-002', name: 'Alan Turing', email: 'alan.turing@example.com', position: 'Research Lead' }),
    Employee.create({ id: 'emp-003', name: 'Grace Hopper', email: 'grace.hopper@example.com', position: 'Compiler Architect' }),
    Employee.create({ id: 'emp-004', name: 'Linus Torvalds', email: 'linus.torvalds@example.com', position: 'Kernel Maintainer' }),
    Employee.create({ id: 'emp-005', name: 'Margaret Hamilton', email: 'margaret.hamilton@example.com', position: 'Flight Software Lead' }),
    Employee.create({ id: 'emp-006', name: 'Dennis Ritchie', email: 'dennis.ritchie@example.com', position: 'Systems Engineer' }),
    Employee.create({ id: 'emp-007', name: 'Barbara Liskov', email: 'barbara.liskov@example.com', position: 'Principal Engineer' }),
    Employee.create({ id: 'emp-008', name: 'Donald Knuth', email: 'donald.knuth@example.com', position: 'Algorithms Specialist' }),
  ];
}
