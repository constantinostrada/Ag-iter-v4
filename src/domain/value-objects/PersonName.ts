import { DomainError } from '@/domain/errors/DomainError';

const MIN_LENGTH = 1;
const MAX_LENGTH = 80;

/**
 * PersonName — Value Object representing a person's first or last name.
 *
 * Enforces non-empty and length constraints, and normalises whitespace.
 */
export class PersonName {
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
  }

  static from(raw: string): PersonName {
    const trimmed = raw.trim();

    if (trimmed.length < MIN_LENGTH) {
      throw new DomainError('Person name cannot be empty.');
    }
    if (trimmed.length > MAX_LENGTH) {
      throw new DomainError(
        `Person name cannot exceed ${MAX_LENGTH} characters. Got ${trimmed.length}.`,
      );
    }

    return new PersonName(trimmed);
  }

  get value(): string {
    return this._value;
  }

  equals(other: PersonName): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
