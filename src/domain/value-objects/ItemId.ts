import { DomainError } from '@/domain/errors/DomainError';

/**
 * ItemId — Value Object wrapping a UUID string.
 *
 * Equality is by value, not reference.
 * Guards against empty or malformed IDs at construction time.
 */
export class ItemId {
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
  }

  static from(value: string): ItemId {
    const trimmed = value.trim();
    if (!trimmed) {
      throw new DomainError('ItemId cannot be empty.');
    }
    // Accepts any non-empty string; in production you may enforce a UUID regex here.
    return new ItemId(trimmed);
  }

  get value(): string {
    return this._value;
  }

  equals(other: ItemId): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
