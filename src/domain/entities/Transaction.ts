import { ValidationError } from '@/domain/errors/ValidationError';

/**
 * Supported ISO 4217 currency codes.
 * Extend this list as the domain grows.
 */
const VALID_CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF'] as const;
export type Currency = (typeof VALID_CURRENCIES)[number];

/**
 * Transaction — core domain entity representing a financial movement.
 *
 * All field-level invariants are enforced by `validateTransaction`.
 * The entity itself is a plain data structure; construction happens
 * in the use-case layer after validation.
 */
export interface Transaction {
  id: string;
  amount: number;
  currency: Currency;
  description: string;
  date: string; // ISO 8601 date string (YYYY-MM-DD or full ISO timestamp)
  createdAt: string; // ISO 8601 timestamp
}

/**
 * Raw user-supplied input before the id / createdAt are assigned.
 */
export interface TransactionInput {
  amount: unknown;
  currency: unknown;
  description: unknown;
  date: unknown;
}

/**
 * validateTransaction — validates raw input and returns a typed, safe object.
 *
 * Throws `ValidationError` (with an optional `field`) for every rule violation.
 * Callers should invoke this before constructing a Transaction.
 */
export function validateTransaction(input: TransactionInput): {
  amount: number;
  currency: Currency;
  description: string;
  date: string;
} {
  // ── amount ──────────────────────────────────────────────────────────────
  if (input.amount === undefined || input.amount === null) {
    throw new ValidationError('amount is required.', 'amount');
  }
  const amount = Number(input.amount);
  if (Number.isNaN(amount)) {
    throw new ValidationError('amount must be a number.', 'amount');
  }
  if (amount <= 0) {
    throw new ValidationError('amount must be greater than zero.', 'amount');
  }

  // ── currency ─────────────────────────────────────────────────────────────
  if (input.currency === undefined || input.currency === null || input.currency === '') {
    throw new ValidationError('currency is required.', 'currency');
  }
  const currency = String(input.currency).toUpperCase();
  if (!(VALID_CURRENCIES as readonly string[]).includes(currency)) {
    throw new ValidationError(
      `currency must be one of: ${VALID_CURRENCIES.join(', ')}.`,
      'currency',
    );
  }

  // ── description ──────────────────────────────────────────────────────────
  if (input.description === undefined || input.description === null || input.description === '') {
    throw new ValidationError('description is required.', 'description');
  }
  const description = String(input.description).trim();
  if (description.length === 0) {
    throw new ValidationError('description must not be blank.', 'description');
  }

  // ── date ─────────────────────────────────────────────────────────────────
  if (input.date === undefined || input.date === null || input.date === '') {
    throw new ValidationError('date is required.', 'date');
  }
  const date = String(input.date);
  if (Number.isNaN(Date.parse(date))) {
    throw new ValidationError('date must be a valid ISO 8601 date string.', 'date');
  }

  return { amount, currency: currency as Currency, description, date };
}
