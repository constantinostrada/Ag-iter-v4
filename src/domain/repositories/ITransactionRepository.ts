import type { Transaction } from '@/domain/entities/Transaction';

/**
 * ITransactionRepository — repository interface for the Transaction aggregate.
 *
 * Defines WHAT persistence operations are needed — not HOW they are
 * fulfilled. The concrete implementation lives in `infrastructure/`.
 */
export interface ITransactionRepository {
  /** Persist a new or updated Transaction. */
  save(transaction: Transaction): Promise<void>;

  /** Return all transactions. */
  findAll(): Promise<Transaction[]>;
}
