import { DomainError } from '@/domain/errors/DomainError';

export type TransactionType = 'income' | 'expense';

export interface TransactionProps {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  occurred_at: Date;
}

/**
 * Transaction — domain entity representing a financial transaction.
 *
 * Enforces invariants:
 *  - id must be non-empty
 *  - amount must be a finite positive number
 *  - type must be 'income' or 'expense'
 *  - category must be non-empty
 *  - occurred_at must be a valid Date
 */
export class Transaction {
  readonly id: string;
  readonly amount: number;
  readonly type: TransactionType;
  readonly category: string;
  readonly occurred_at: Date;

  private constructor(props: TransactionProps) {
    this.id = props.id;
    this.amount = props.amount;
    this.type = props.type;
    this.category = props.category;
    this.occurred_at = props.occurred_at;
  }

  static create(props: TransactionProps): Transaction {
    if (!props.id || props.id.trim() === '') {
      throw new DomainError('Transaction id must be non-empty.');
    }
    if (!Number.isFinite(props.amount) || props.amount <= 0) {
      throw new DomainError('Transaction amount must be a finite positive number.');
    }
    if (props.type !== 'income' && props.type !== 'expense') {
      throw new DomainError('Transaction type must be "income" or "expense".');
    }
    if (!props.category || props.category.trim() === '') {
      throw new DomainError('Transaction category must be non-empty.');
    }
    if (!(props.occurred_at instanceof Date) || isNaN(props.occurred_at.getTime())) {
      throw new DomainError('Transaction occurred_at must be a valid Date.');
    }
    return new Transaction(props);
  }
}
