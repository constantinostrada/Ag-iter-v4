import { DomainError } from '@/domain/errors/DomainError';

export type ItemStatusValue = 'PENDING' | 'IN_PROGRESS' | 'DONE' | 'ARCHIVED';

const VALID_STATUSES: ReadonlySet<string> = new Set<ItemStatusValue>([
  'PENDING',
  'IN_PROGRESS',
  'DONE',
  'ARCHIVED',
]);

/**
 * ItemStatus — Value Object representing the lifecycle state of an Item.
 *
 * Uses named factory methods to make intent explicit at the call site.
 */
export class ItemStatus {
  private readonly _value: ItemStatusValue;

  private constructor(value: ItemStatusValue) {
    this._value = value;
  }

  // ─── Named factories ──────────────────────────────────────────────────────

  static pending(): ItemStatus {
    return new ItemStatus('PENDING');
  }

  static inProgress(): ItemStatus {
    return new ItemStatus('IN_PROGRESS');
  }

  static done(): ItemStatus {
    return new ItemStatus('DONE');
  }

  static archived(): ItemStatus {
    return new ItemStatus('ARCHIVED');
  }

  /** Reconstitute from a raw string (e.g. from DB). */
  static from(raw: string): ItemStatus {
    const upper = raw.toUpperCase();
    if (!VALID_STATUSES.has(upper)) {
      throw new DomainError(
        `Invalid ItemStatus "${raw}". Expected one of: ${[...VALID_STATUSES].join(', ')}.`,
      );
    }
    return new ItemStatus(upper as ItemStatusValue);
  }

  // ─── Getters & helpers ────────────────────────────────────────────────────

  get value(): ItemStatusValue {
    return this._value;
  }

  isPending(): boolean {
    return this._value === 'PENDING';
  }

  isInProgress(): boolean {
    return this._value === 'IN_PROGRESS';
  }

  isDone(): boolean {
    return this._value === 'DONE';
  }

  isArchived(): boolean {
    return this._value === 'ARCHIVED';
  }

  equals(other: ItemStatus): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
