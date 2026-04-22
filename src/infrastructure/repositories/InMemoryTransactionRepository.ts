import type { ITransactionRepository } from '@/domain/repositories/ITransactionRepository';
import type { Transaction } from '@/domain/entities/Transaction';

/**
 * InMemoryTransactionRepository — volatile, in-process implementation of
 * ITransactionRepository.  Suitable for development, demos, and unit tests.
 *
 * Data is NOT persisted across process restarts; seed the store via `save()`
 * or by extending the constructor with initial data.
 */
export class InMemoryTransactionRepository implements ITransactionRepository {
  private store: Map<string, Transaction> = new Map();

  async save(transaction: Transaction): Promise<void> {
    this.store.set(transaction.id, transaction);
  }

  async findAll(): Promise<Transaction[]> {
    return Array.from(this.store.values());
  }
}
