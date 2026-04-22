/**
 * TransactionDto — the public, serialisable representation of a Transaction.
 *
 * All fields are primitive strings / numbers so the object can be safely
 * serialised to JSON without exposing domain internals.
 */
export interface TransactionDto {
  id: string;
  amount: number;
  currency: string;
  description: string;
  date: string;
  createdAt: string;
}

/**
 * CreateTransactionInputDto — payload accepted by CreateTransactionUseCase.
 */
export interface CreateTransactionInputDto {
  amount: unknown;
  currency: unknown;
  description: unknown;
  date: unknown;
}
