/**
 * EmployeeDto — Data Transfer Object for outbound Employee data.
 *
 * This is the shape returned by use cases to the interfaces layer.
 * It contains only primitive types — no domain entities or value objects.
 */
export interface EmployeeDto {
  id: string;
  name: string;
  jobTitle: string;
  email: string;
}

// ─── Input contracts ────────────────────────────────────────────────────────

export interface ListEmployeesInputDto {
  /** Optional case-insensitive substring filter applied to the employee name. */
  nameQuery?: string;
}

export interface GetEmployeeByIdInputDto {
  id: string;
}
