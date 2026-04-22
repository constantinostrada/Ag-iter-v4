import { validateTransaction } from '@/domain/entities/Transaction';
import { ValidationError } from '@/domain/errors/ValidationError';

// ─── Fixture ─────────────────────────────────────────────────────────────────

/** A fully valid transaction payload — mutate per test. */
function valid(overrides: Record<string, unknown> = {}): unknown {
  return {
    id: 'txn-001',
    amount: 42.5,
    currency: 'USD',
    category: 'Groceries',
    occurred_at: '2024-06-15T10:30:00.000Z',
    type: 'expense',
    ...overrides,
  };
}

// ─── Helper ──────────────────────────────────────────────────────────────────

function expectField(input: unknown, field: string): void {
  expect(() => validateTransaction(input)).toThrow(ValidationError);
  try {
    validateTransaction(input);
  } catch (err) {
    expect(err).toBeInstanceOf(ValidationError);
    expect((err as ValidationError).field).toBe(field);
  }
}

// ─── Tests ───────────────────────────────────────────────────────────────────

describe('validateTransaction', () => {
  // ── Valid input ────────────────────────────────────────────────────────────

  describe('valid input', () => {
    it('returns a Transaction for a minimal valid object', () => {
      const result = validateTransaction(valid());
      expect(result.id).toBe('txn-001');
      expect(result.amount).toBe(42.5);
      expect(result.currency).toBe('USD');
      expect(result.category).toBe('Groceries');
      expect(result.occurred_at).toBe('2024-06-15T10:30:00.000Z');
      expect(result.type).toBe('expense');
      expect(result.description).toBeUndefined();
    });

    it('returns a Transaction that includes an optional description', () => {
      const result = validateTransaction(
        valid({ description: 'Weekly shop' }),
      );
      expect(result.description).toBe('Weekly shop');
    });

    it('accepts type "income"', () => {
      const result = validateTransaction(valid({ type: 'income' }));
      expect(result.type).toBe('income');
    });

    it('accepts a negative amount (expense with sign)', () => {
      const result = validateTransaction(valid({ amount: -10.99 }));
      expect(result.amount).toBe(-10.99);
    });

    it('accepts an integer amount (0 decimals)', () => {
      const result = validateTransaction(valid({ amount: 100 }));
      expect(result.amount).toBe(100);
    });

    it('accepts a 1-decimal amount', () => {
      const result = validateTransaction(valid({ amount: 9.9 }));
      expect(result.amount).toBe(9.9);
    });

    it('accepts exactly 50-character category', () => {
      const cat = 'a'.repeat(50);
      const result = validateTransaction(valid({ category: cat }));
      expect(result.category).toBe(cat);
    });

    it('accepts various valid ISO datetime formats', () => {
      const dates = [
        '2024-01-01T00:00:00Z',
        '2024-01-01T00:00:00.000Z',
        '2024-01-01T12:00:00+05:30',
        '2024-01-01',
      ];
      for (const occurred_at of dates) {
        expect(() => validateTransaction(valid({ occurred_at }))).not.toThrow();
      }
    });

    it('does not attach description key when description is absent', () => {
      const result = validateTransaction(valid());
      expect('description' in result).toBe(false);
    });
  });

  // ── Non-object inputs ──────────────────────────────────────────────────────

  describe('non-object inputs', () => {
    it.each([
      ['null', null],
      ['undefined', undefined],
      ['number', 42],
      ['string', 'transaction'],
      ['boolean', true],
      ['array', [{ id: 'x' }]],
    ])('throws ValidationError for %s', (_label, input) => {
      expect(() => validateTransaction(input)).toThrow(ValidationError);
    });
  });

  // ── id field ──────────────────────────────────────────────────────────────

  describe('id', () => {
    it('throws when id is missing', () => {
      const { id: _omit, ...rest } = valid() as Record<string, unknown>;
      expectField(rest, 'id');
    });

    it('throws when id is null', () => {
      expectField(valid({ id: null }), 'id');
    });

    it('throws when id is not a string', () => {
      expectField(valid({ id: 123 }), 'id');
    });

    it('throws when id is an empty string', () => {
      expectField(valid({ id: '' }), 'id');
    });

    it('throws when id is a whitespace-only string', () => {
      expectField(valid({ id: '   ' }), 'id');
    });
  });

  // ── amount field ──────────────────────────────────────────────────────────

  describe('amount', () => {
    it('throws when amount is missing', () => {
      const { amount: _omit, ...rest } = valid() as Record<string, unknown>;
      expectField(rest, 'amount');
    });

    it('throws when amount is null', () => {
      expectField(valid({ amount: null }), 'amount');
    });

    it('throws when amount is not a number', () => {
      expectField(valid({ amount: '42' }), 'amount');
    });

    it('throws when amount is NaN', () => {
      expectField(valid({ amount: NaN }), 'amount');
    });

    it('throws when amount is Infinity', () => {
      expectField(valid({ amount: Infinity }), 'amount');
    });

    it('throws when amount is -Infinity', () => {
      expectField(valid({ amount: -Infinity }), 'amount');
    });

    it('throws when amount is 0', () => {
      expectField(valid({ amount: 0 }), 'amount');
    });

    it('throws when amount has more than 2 decimal places', () => {
      expectField(valid({ amount: 1.999 }), 'amount');
    });

    it('throws when amount has 3 significant fractional digits', () => {
      expectField(valid({ amount: 10.001 }), 'amount');
    });
  });

  // ── currency field ────────────────────────────────────────────────────────

  describe('currency', () => {
    it('throws when currency is missing', () => {
      const { currency: _omit, ...rest } = valid() as Record<string, unknown>;
      expectField(rest, 'currency');
    });

    it('throws when currency is null', () => {
      expectField(valid({ currency: null }), 'currency');
    });

    it('throws when currency is not a string', () => {
      expectField(valid({ currency: 840 }), 'currency');
    });

    it('throws when currency is lowercase "usd"', () => {
      expectField(valid({ currency: 'usd' }), 'currency');
    });

    it('throws when currency is mixed-case "Us"', () => {
      expectField(valid({ currency: 'Us' }), 'currency');
    });

    it('throws when currency is only 2 letters "US"', () => {
      expectField(valid({ currency: 'US' }), 'currency');
    });

    it('throws when currency is 4 letters "USDD"', () => {
      expectField(valid({ currency: 'USDD' }), 'currency');
    });

    it('throws when currency contains digits "U5D"', () => {
      expectField(valid({ currency: 'U5D' }), 'currency');
    });

    it('throws when currency is an empty string', () => {
      expectField(valid({ currency: '' }), 'currency');
    });

    it('accepts "EUR"', () => {
      expect(() => validateTransaction(valid({ currency: 'EUR' }))).not.toThrow();
    });

    it('accepts "GBP"', () => {
      expect(() => validateTransaction(valid({ currency: 'GBP' }))).not.toThrow();
    });
  });

  // ── category field ────────────────────────────────────────────────────────

  describe('category', () => {
    it('throws when category is missing', () => {
      const { category: _omit, ...rest } = valid() as Record<string, unknown>;
      expectField(rest, 'category');
    });

    it('throws when category is null', () => {
      expectField(valid({ category: null }), 'category');
    });

    it('throws when category is not a string', () => {
      expectField(valid({ category: 7 }), 'category');
    });

    it('throws when category is empty string', () => {
      expectField(valid({ category: '' }), 'category');
    });

    it('throws when category is whitespace-only', () => {
      expectField(valid({ category: '   ' }), 'category');
    });

    it('throws when category exceeds 50 characters', () => {
      expectField(valid({ category: 'a'.repeat(51) }), 'category');
    });
  });

  // ── description field (optional) ─────────────────────────────────────────

  describe('description (optional)', () => {
    it('does not throw when description is omitted', () => {
      expect(() => validateTransaction(valid())).not.toThrow();
    });

    it('does not throw when description is undefined', () => {
      expect(() => validateTransaction(valid({ description: undefined }))).not.toThrow();
    });

    it('throws when description is present but not a string', () => {
      expectField(valid({ description: 99 }), 'description');
    });

    it('accepts an empty string as description', () => {
      // Empty description is allowed — it is optional, not validated for length
      expect(() => validateTransaction(valid({ description: '' }))).not.toThrow();
    });
  });

  // ── occurred_at field ─────────────────────────────────────────────────────

  describe('occurred_at', () => {
    it('throws when occurred_at is missing', () => {
      const { occurred_at: _omit, ...rest } = valid() as Record<string, unknown>;
      expectField(rest, 'occurred_at');
    });

    it('throws when occurred_at is null', () => {
      expectField(valid({ occurred_at: null }), 'occurred_at');
    });

    it('throws when occurred_at is not a string', () => {
      expectField(valid({ occurred_at: 1718444400000 }), 'occurred_at');
    });

    it('throws when occurred_at is an empty string', () => {
      expectField(valid({ occurred_at: '' }), 'occurred_at');
    });

    it('throws when occurred_at is an invalid date string "not-a-date"', () => {
      expectField(valid({ occurred_at: 'not-a-date' }), 'occurred_at');
    });

    it('throws when occurred_at is a partial string "2024-13-45"', () => {
      // Month 13 is invalid in ISO 8601
      expectField(valid({ occurred_at: '2024-13-45' }), 'occurred_at');
    });
  });

  // ── type field ────────────────────────────────────────────────────────────

  describe('type', () => {
    it('throws when type is missing', () => {
      const { type: _omit, ...rest } = valid() as Record<string, unknown>;
      expectField(rest, 'type');
    });

    it('throws when type is null', () => {
      expectField(valid({ type: null }), 'type');
    });

    it('throws when type is an invalid string "transfer"', () => {
      expectField(valid({ type: 'transfer' }), 'type');
    });

    it('throws when type is a boolean', () => {
      expectField(valid({ type: true }), 'type');
    });

    it('throws when type is uppercase "INCOME"', () => {
      expectField(valid({ type: 'INCOME' }), 'type');
    });

    it('accepts "income"', () => {
      expect(() => validateTransaction(valid({ type: 'income' }))).not.toThrow();
    });

    it('accepts "expense"', () => {
      expect(() => validateTransaction(valid({ type: 'expense' }))).not.toThrow();
    });
  });

  // ── ValidationError contract ──────────────────────────────────────────────

  describe('ValidationError contract', () => {
    it('is an instance of Error', () => {
      try {
        validateTransaction(null);
      } catch (err) {
        expect(err).toBeInstanceOf(Error);
      }
    });

    it('is an instance of ValidationError', () => {
      try {
        validateTransaction(null);
      } catch (err) {
        expect(err).toBeInstanceOf(ValidationError);
      }
    });

    it('has a non-empty message', () => {
      try {
        validateTransaction(valid({ id: '' }));
      } catch (err) {
        expect((err as ValidationError).message.length).toBeGreaterThan(0);
      }
    });

    it('exposes the failing field name', () => {
      try {
        validateTransaction(valid({ amount: 0 }));
      } catch (err) {
        expect((err as ValidationError).field).toBe('amount');
      }
    });

    it('has name "ValidationError"', () => {
      try {
        validateTransaction(valid({ currency: 'us' }));
      } catch (err) {
        expect((err as ValidationError).name).toBe('ValidationError');
      }
    });
  });
});
