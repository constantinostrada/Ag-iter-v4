import { DomainError } from '@/domain/errors/DomainError';

const MIN_LENGTH = 1;
const MAX_LENGTH = 120;

/**
 * ItemName — Value Object for the display name of an Item.
 *
 * Enforces non-empty and length constraints, and normalises whitespace.
 */
export class ItemName {
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
  }

  static from(raw: string): ItemName {
    const trimmed = raw.trim();

    if (trimmed.length < MIN_LENGTH) {
      throw new DomainError('Item name cannot be empty.');
    }
    if (trimmed.length > MAX_LENGTH) {
      throw new DomainError(
        `Item name cannot exceed ${MAX_LENGTH} characters. Got ${trimmed.length}.`,
      );
    }

    return new ItemName(trimmed);
  }

  get value(): string {
    return this._value;
  }

  equals(other: ItemName): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
