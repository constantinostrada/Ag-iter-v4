import type { ITransactionRepository } from '@/domain/repositories/ITransactionRepository';
import { ValidationError } from '@/application/errors/ApplicationError';
import type { TransactionSummaryDto } from '@/application/dtos/TransactionDto';

const MONTH_REGEX = /^\d{4}-(0[1-9]|1[0-2])$/;

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

/**
 * GetTransactionSummaryUseCase
 *
 * Accepts a `month` string in the format YYYY-MM, then filters the in-memory
 * transaction list to that calendar month and computes:
 *  - income_total   — sum of amounts for 'income' transactions
 *  - expense_total  — sum of amounts for 'expense' transactions
 *  - net            — income_total − expense_total
 *  - by_category    — per-category count and total (all types combined)
 *
 * All numeric results are rounded to 2 decimal places.
 */
export class GetTransactionSummaryUseCase {
  constructor(private readonly repo: ITransactionRepository) {}

  async execute(month: string): Promise<TransactionSummaryDto> {
    if (!month || !MONTH_REGEX.test(month)) {
      throw new ValidationError(
        'Query param "month" is required and must be in YYYY-MM format.',
      );
    }

    const [yearStr, monthStr] = month.split('-');
    const year = parseInt(yearStr, 10);
    const monthIndex = parseInt(monthStr, 10) - 1; // 0-based for Date

    const all = await this.repo.findAll();

    const inMonth = all.filter((t) => {
      const d = t.occurred_at;
      return d.getFullYear() === year && d.getMonth() === monthIndex;
    });

    let incomeTotal = 0;
    let expenseTotal = 0;
    const byCategory: Record<string, { count: number; total: number }> = {};

    for (const t of inMonth) {
      if (t.type === 'income') {
        incomeTotal += t.amount;
      } else {
        expenseTotal += t.amount;
      }

      if (!byCategory[t.category]) {
        byCategory[t.category] = { count: 0, total: 0 };
      }
      byCategory[t.category].count += 1;
      byCategory[t.category].total += t.amount;
    }

    // Round all numeric outputs to 2 decimal places
    for (const cat of Object.keys(byCategory)) {
      byCategory[cat].total = round2(byCategory[cat].total);
    }

    return {
      month,
      income_total: round2(incomeTotal),
      expense_total: round2(expenseTotal),
      net: round2(incomeTotal - expenseTotal),
      by_category: byCategory,
    };
  }
}
