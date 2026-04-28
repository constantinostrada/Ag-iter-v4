import type { Employee } from '@/domain/entities/Employee';
import type { EmployeeId } from '@/domain/value-objects/EmployeeId';

/**
 * Query options for listing employees with pagination and optional filters.
 *
 * Defined in the domain so any repository implementation (in-memory, SQL,
 * REST, …) exposes a consistent contract. Keep this shape small and
 * primitive — no framework types allowed here.
 */
export interface EmployeeQuery {
  /** Case-insensitive substring match against the employee name. */
  name?: string;
  /** 1-based page number. */
  page: number;
  /** Number of records per page. */
  pageSize: number;
}

/**
 * Paginated list result. Generic enough to reuse if more list endpoints
 * appear later, but kept in the employee repository file for now to
 * avoid speculative abstractions.
 */
export interface PaginatedEmployees {
  items: Employee[];
  total: number;
  page: number;
  pageSize: number;
}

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

  /**
   * Return a paginated, optionally filtered list of employees.
   * Results are ordered by name (ascending) to give the UI a stable order.
   */
  findMany(query: EmployeeQuery): Promise<PaginatedEmployees>;

  /** Remove an Employee permanently. */
  delete(id: EmployeeId): Promise<void>;
}
