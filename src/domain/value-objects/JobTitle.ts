import { DomainError } from '@/domain/errors/DomainError';

const MIN_LENGTH = 1;
const MAX_LENGTH = 120;

/**
 * JobTitle — Value Object representing an employee's role or position.
 *
 * Enforces non-empty and length constraints, and normalises whitespace.
 */
export class JobTitle {
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
  }

  static from(raw: string): JobTitle {
    const trimmed = raw.trim();

    if (trimmed.length < MIN_LENGTH) {
      throw new DomainError('Job title cannot be empty.');
    }
    if (trimmed.length > MAX_LENGTH) {
      throw new DomainError(
        `Job title cannot exceed ${MAX_LENGTH} characters. Got ${trimmed.length}.`,
      );
    }

    return new JobTitle(trimmed);
  }

  get value(): string {
    return this._value;
  }

  equals(other: JobTitle): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
