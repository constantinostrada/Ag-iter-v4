import { DomainError } from '@/domain/errors/DomainError';

// Intentionally simple — enough to reject obvious garbage without pretending
// to implement RFC 5322. Real validation belongs at the infrastructure edge.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * EmployeeEmail — Value Object for an employee's contact email.
 *
 * Normalises to lowercase and validates basic shape at construction time.
 */
export class EmployeeEmail {
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
  }

  static from(raw: string): EmployeeEmail {
    const normalised = raw.trim().toLowerCase();

    if (!normalised) {
      throw new DomainError('Employee email cannot be empty.');
    }
    if (!EMAIL_REGEX.test(normalised)) {
      throw new DomainError(`Employee email "${raw}" is not a valid address.`);
    }

    return new EmployeeEmail(normalised);
  }

  get value(): string {
    return this._value;
  }

  equals(other: EmployeeEmail): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
