import { DomainError } from '@/domain/errors/DomainError';

// Pragmatic RFC-5322-lite regex: local@domain.tld
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LENGTH = 254;

/**
 * Email — Value Object for email addresses.
 *
 * Normalises to lowercase and validates a reasonable email shape.
 * Does NOT attempt full RFC-5322 compliance; production systems that
 * require stricter validation can swap the regex here.
 */
export class Email {
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
  }

  static from(raw: string): Email {
    const trimmed = raw.trim().toLowerCase();

    if (!trimmed) {
      throw new DomainError('Email cannot be empty.');
    }
    if (trimmed.length > MAX_LENGTH) {
      throw new DomainError(`Email cannot exceed ${MAX_LENGTH} characters.`);
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      throw new DomainError(`"${raw}" is not a valid email address.`);
    }

    return new Email(trimmed);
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
