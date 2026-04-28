/**
 * EmployeeDto — Data Transfer Object for outbound Employee data.
 *
 * Basic directory fields that the frontend search/list view needs.
 * Only primitive types — no domain entities or value objects.
 */
export interface EmployeeDto {
  id: string;
  name: string;
  email: string;
  position: string;
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
}

// ─── Input contracts ────────────────────────────────────────────────────────

/**
 * Input for the list-employees use case.
 *
 * All fields are optional on the wire — the use case applies sensible
 * defaults (page 1, pageSize 20) before delegating to the repository.
 */
export interface ListEmployeesInputDto {
  /** Case-insensitive name filter. */
  name?: string;
  /** 1-based page number. Defaults to 1. */
  page?: number;
  /** Records per page. Defaults to 20, capped at 100. */
  pageSize?: number;
}

/**
 * Paginated list output. Shape chosen to match typical REST conventions
 * (data array + pagination metadata envelope) so the frontend can render
 * page controls without further transformation.
 */
export interface ListEmployeesResultDto {
  data: EmployeeDto[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}
