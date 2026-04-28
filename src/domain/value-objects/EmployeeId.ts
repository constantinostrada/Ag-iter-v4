import { DomainError } from '@/domain/errors/DomainError';

/**
 * EmployeeId — Value Object wrapping the unique identifier of an Employee.
 *
 * Equality is by value, not reference.
 * Guards against empty or malformed IDs at construction time.
 */
export class EmployeeId {
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
  }

  static from(value: string): EmployeeId {
    const trimmed = value.trim();
    if (!trimmed) {
      throw new DomainError('EmployeeId cannot be empty.');
    }
    return new EmployeeId(trimmed);
  }

  get value(): string {
    return this._value;
  }

  equals(other: EmployeeId): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
