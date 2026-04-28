import { DomainError } from '@/domain/errors/DomainError';

// Deliberately simple, pragmatic email regex — not RFC-5322 complete.
// It catches obvious garbage ("foo", "foo@", "@bar") without forbidding
// valid real-world addresses.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Email — Value Object for a contact email address.
 *
 * Normalises to lowercase and enforces a pragmatic format check.
 */
export class Email {
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
  }

  static from(raw: string): Email {
    const normalised = raw.trim().toLowerCase();

    if (!normalised) {
      throw new DomainError('Email cannot be empty.');
    }
    if (!EMAIL_REGEX.test(normalised)) {
      throw new DomainError(`Email "${raw}" is not a valid address.`);
    }

    return new Email(normalised);
  }

  get value(): string {
    return this._value;
  }

  equals(other: Email): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
