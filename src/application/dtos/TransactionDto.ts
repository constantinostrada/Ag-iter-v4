/**
 * TransactionDto — plain data object crossing the application boundary.
 *
 * All types are primitives / ISO 8601 strings so the DTO is safe to
 * serialise to JSON without any domain logic leaking out.
 */
export interface TransactionDto {
  id: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  occurred_at: string; // ISO 8601
}

/**
 * TransactionSummaryDto — aggregated monthly summary returned by
 * GetTransactionSummaryUseCase.
 */
export interface TransactionSummaryDto {
  month: string; // YYYY-MM
  income_total: number;
  expense_total: number;
  net: number;
  by_category: Record<string, { count: number; total: number }>;
}
