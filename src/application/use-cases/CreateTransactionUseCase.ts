import { validateTransaction } from '@/domain/entities/Transaction';
import type { Transaction } from '@/domain/entities/Transaction';
import type { ITransactionRepository } from '@/domain/repositories/ITransactionRepository';
import type { CreateTransactionInputDto, TransactionDto } from '@/application/dtos/TransactionDto';

/**
 * CreateTransactionUseCase
 *
 * Orchestrates the creation of a new Transaction:
 *   1. Validates the raw input (domain rules via validateTransaction).
 *   2. Assigns a UUID and createdAt timestamp.
 *   3. Persists the entity through the repository.
 *   4. Returns a TransactionDto to the caller.
 *
 * Throws `ValidationError` (domain) on invalid input — the HTTP layer
 * is responsible for mapping it to a 400 response.
 */
export class CreateTransactionUseCase {
  constructor(private readonly transactionRepository: ITransactionRepository) {}

  async execute(input: CreateTransactionInputDto): Promise<TransactionDto> {
    // Validate — throws ValidationError on failure
    const validated = validateTransaction({
      amount: input.amount,
      currency: input.currency,
      description: input.description,
      date: input.date,
    });

    const transaction: Transaction = {
      id: crypto.randomUUID(),
      amount: validated.amount,
      currency: validated.currency,
      description: validated.description,
      date: validated.date,
      createdAt: new Date().toISOString(),
    };

    await this.transactionRepository.save(transaction);

    return {
      id: transaction.id,
      amount: transaction.amount,
      currency: transaction.currency,
      description: transaction.description,
      date: transaction.date,
      createdAt: transaction.createdAt,
    };
  }
}
