import type { Transaction } from '@/domain/entities/Transaction';
import type { ITransactionRepository } from '@/domain/repositories/ITransactionRepository';

/**
 * InMemoryTransactionRepository
 *
 * Simple in-memory implementation of ITransactionRepository.
 * Intended for development and tests — no persistence between process restarts.
 */
export class InMemoryTransactionRepository implements ITransactionRepository {
  private readonly store: Transaction[] = [];

  async save(transaction: Transaction): Promise<void> {
    this.store.push(transaction);
  }

  async findAll(): Promise<Transaction[]> {
    return [...this.store];
  }
}
