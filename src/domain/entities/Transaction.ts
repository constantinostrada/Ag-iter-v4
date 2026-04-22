import { ValidationError } from '@/domain/errors/ValidationError';

// ─── Entity interface ────────────────────────────────────────────────────────

/**
 * Transaction — domain entity representing a financial movement.
 *
 * All fields use primitive types so the entity can be serialised /
 * deserialised without loss by any infrastructure adapter.
 */
export interface Transaction {
  /** Unique identifier (non-empty string). */
  id: string;
  /**
   * Monetary amount.
   * - Must be a finite number.
   * - Must not be zero.
   * - Must have at most 2 decimal places.
   */
  amount: number;
  /** ISO 4217 currency code — exactly 3 uppercase letters (e.g. "USD"). */
  currency: string;
  /** Descriptive category label — non-empty, max 50 characters. */
  category: string;
  /** Optional human-readable description. */
  description?: string;
  /** Date/time the transaction occurred — valid ISO 8601 datetime string. */
  occurred_at: string;
  /** Whether money came in ("income") or went out ("expense"). */
  type: 'income' | 'expense';
}

// ─── Internal helpers ────────────────────────────────────────────────────────

/** Matches strings that are exactly 3 uppercase ASCII letters. */
const CURRENCY_RE = /^[A-Z]{3}$/;

/**
 * Returns true when `value` is a valid ISO 8601 datetime string that
 * `Date.parse` can unambiguously resolve to a real point in time.
 *
 * We rely on the fact that `Date.parse` returns `NaN` for strings that
 * are not recognisable as dates, and that it accepts the full range of
 * ISO 8601 representations (date-only, datetime with/without timezone, etc.).
 */
function isValidIsoDatetime(value: string): boolean {
  if (value.trim() === '') return false;
  const ms = Date.parse(value);
  return !isNaN(ms);
}

/**
 * Returns true when `n` has at most 2 decimal places.
 * Works by converting to a fixed-precision string and re-parsing.
 */
function hasAtMostTwoDecimals(n: number): boolean {
  // parseFloat(n.toFixed(2)) === n is sufficient for all finite IEEE-754
  // values representable in JavaScript that do not already carry more than
  // 2 significant fractional digits.
  return parseFloat(n.toFixed(2)) === n;
}

// ─── Public API ──────────────────────────────────────────────────────────────

/**
 * validateTransaction — parses and validates an unknown value as a Transaction.
 *
 * @param t - The raw, untyped value to validate (e.g. parsed JSON body).
 * @returns   A typed `Transaction` when all invariants pass.
 * @throws    `ValidationError` with a field-specific message on the first
 *            invariant that fails.
 */
export function validateTransaction(t: unknown): Transaction {
  // ── 1. Must be a plain object ───────────────────────────────────────────
  if (t === null || typeof t !== 'object' || Array.isArray(t)) {
    throw new ValidationError('transaction', 'Transaction must be a plain object.');
  }

  // Cast to a record for property access; individual field types are
  // validated explicitly below.
  const raw = t as Record<string, unknown>;

  // ── 2. id ───────────────────────────────────────────────────────────────
  if (raw['id'] === undefined || raw['id'] === null) {
    throw new ValidationError('id', 'id is required.');
  }
  if (typeof raw['id'] !== 'string' || raw['id'].trim() === '') {
    throw new ValidationError('id', 'id must be a non-empty string.');
  }

  // ── 3. amount ───────────────────────────────────────────────────────────
  if (raw['amount'] === undefined || raw['amount'] === null) {
    throw new ValidationError('amount', 'amount is required.');
  }
  if (typeof raw['amount'] !== 'number') {
    throw new ValidationError('amount', 'amount must be a number.');
  }
  if (!isFinite(raw['amount'])) {
    throw new ValidationError('amount', 'amount must be a finite number.');
  }
  if (raw['amount'] === 0) {
    throw new ValidationError('amount', 'amount must not be zero.');
  }
  if (!hasAtMostTwoDecimals(raw['amount'])) {
    throw new ValidationError('amount', 'amount must have at most 2 decimal places.');
  }

  // ── 4. currency ─────────────────────────────────────────────────────────
  if (raw['currency'] === undefined || raw['currency'] === null) {
    throw new ValidationError('currency', 'currency is required.');
  }
  if (typeof raw['currency'] !== 'string') {
    throw new ValidationError('currency', 'currency must be a string.');
  }
  if (!CURRENCY_RE.test(raw['currency'])) {
    throw new ValidationError(
      'currency',
      'currency must be a 3-letter uppercase ISO 4217 code (e.g. "USD").',
    );
  }

  // ── 5. category ─────────────────────────────────────────────────────────
  if (raw['category'] === undefined || raw['category'] === null) {
    throw new ValidationError('category', 'category is required.');
  }
  if (typeof raw['category'] !== 'string') {
    throw new ValidationError('category', 'category must be a string.');
  }
  if (raw['category'].trim() === '') {
    throw new ValidationError('category', 'category must be a non-empty string.');
  }
  if (raw['category'].length > 50) {
    throw new ValidationError('category', 'category must not exceed 50 characters.');
  }

  // ── 6. description (optional) ───────────────────────────────────────────
  if (raw['description'] !== undefined && raw['description'] !== null) {
    if (typeof raw['description'] !== 'string') {
      throw new ValidationError('description', 'description must be a string when provided.');
    }
  }

  // ── 7. occurred_at ──────────────────────────────────────────────────────
  if (raw['occurred_at'] === undefined || raw['occurred_at'] === null) {
    throw new ValidationError('occurred_at', 'occurred_at is required.');
  }
  if (typeof raw['occurred_at'] !== 'string') {
    throw new ValidationError('occurred_at', 'occurred_at must be a string.');
  }
  if (!isValidIsoDatetime(raw['occurred_at'])) {
    throw new ValidationError(
      'occurred_at',
      'occurred_at must be a valid ISO 8601 datetime string.',
    );
  }

  // ── 8. type ─────────────────────────────────────────────────────────────
  if (raw['type'] === undefined || raw['type'] === null) {
    throw new ValidationError('type', 'type is required.');
  }
  if (raw['type'] !== 'income' && raw['type'] !== 'expense') {
    throw new ValidationError('type', 'type must be "income" or "expense".');
  }

  // ── All invariants passed — return the typed entity ─────────────────────
  const transaction: Transaction = {
    id: raw['id'] as string,
    amount: raw['amount'] as number,
    currency: raw['currency'] as string,
    category: raw['category'] as string,
    occurred_at: raw['occurred_at'] as string,
    type: raw['type'] as 'income' | 'expense',
  };

  // Only include description when present so the optional key is absent
  // rather than set to undefined, which keeps serialised output clean.
  if (raw['description'] !== undefined && raw['description'] !== null) {
    transaction.description = raw['description'] as string;
  }

  return transaction;
}
