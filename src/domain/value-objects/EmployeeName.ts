import { DomainError } from '@/domain/errors/DomainError';

const MIN_LENGTH = 1;
const MAX_LENGTH = 120;

/**
 * EmployeeName — Value Object for the full display name of an Employee.
 *
 * Enforces non-empty and length constraints, and normalises whitespace.
 */
export class EmployeeName {
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
  }

  static from(raw: string): EmployeeName {
    const trimmed = raw.trim();

    if (trimmed.length < MIN_LENGTH) {
      throw new DomainError('Employee name cannot be empty.');
    }
    if (trimmed.length > MAX_LENGTH) {
      throw new DomainError(
        `Employee name cannot exceed ${MAX_LENGTH} characters. Got ${trimmed.length}.`,
      );
    }

    return new EmployeeName(trimmed);
  }

  get value(): string {
    return this._value;
  }

  equals(other: EmployeeName): boolean {
    return this._value === other._value;
  }

  /**
   * Case-insensitive substring match, used by name-based filters.
   */
  matches(query: string): boolean {
    const needle = query.trim().toLowerCase();
    if (!needle) return true;
    return this._value.toLowerCase().includes(needle);
  }

  toString(): string {
    return this._value;
  }
}
