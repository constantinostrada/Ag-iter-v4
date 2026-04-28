/**
 * EmployeeDto — Data Transfer Object for outbound Employee data.
 *
 * This is the shape returned by use cases to the interfaces layer.
 * It contains only primitive types — no domain entities or value objects.
 */
export interface EmployeeDto {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  jobTitle: string;
  hireDate: string; // ISO 8601 date (YYYY-MM-DD)
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
}

// ─── Input contracts ────────────────────────────────────────────────────────

export interface CreateEmployeeInputDto {
  firstName: string;
  lastName: string;
  email: string;
  jobTitle: string;
  hireDate: string;
}
