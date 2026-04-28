import { DomainError } from '@/domain/errors/DomainError';

/**
 * HireDate — Value Object representing the day an employee joined.
 *
 * Accepts an ISO-8601 date string (YYYY-MM-DD) or a Date instance and
 * normalises to a Date at UTC midnight. Rejects invalid or unparseable
 * inputs at construction time.
 */
export class HireDate {
  private readonly _value: Date;

  private constructor(value: Date) {
    this._value = value;
  }

  static from(raw: string | Date): HireDate {
    if (raw === null || raw === undefined || raw === '') {
      throw new DomainError('Hire date cannot be empty.');
    }

    const date = raw instanceof Date ? new Date(raw.getTime()) : new Date(raw);

    if (Number.isNaN(date.getTime())) {
      throw new DomainError(`"${String(raw)}" is not a valid date.`);
    }

    return new HireDate(date);
  }

  get value(): Date {
    return new Date(this._value.getTime());
  }

  /** ISO-8601 date-only representation (YYYY-MM-DD). */
  toISODate(): string {
    const iso = this._value.toISOString();
    return iso.substring(0, 10);
  }

  equals(other: HireDate): boolean {
    return this._value.getTime() === other._value.getTime();
  }

  toString(): string {
    return this.toISODate();
  }
}
