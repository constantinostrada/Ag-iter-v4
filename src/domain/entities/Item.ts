import { ItemId } from '@/domain/value-objects/ItemId';
import { ItemName } from '@/domain/value-objects/ItemName';
import { ItemStatus } from '@/domain/value-objects/ItemStatus';
import { DomainError } from '@/domain/errors/DomainError';

/**
 * Item — core domain entity for Ag-Iters-V4.
 *
 * An Item represents a tracked work artifact (e.g. an iteration task).
 * All invariants are enforced in the constructor and mutating methods.
 * This entity has NO knowledge of persistence, HTTP, or any framework.
 */
export class Item {
  private readonly _id: ItemId;
  private _name: ItemName;
  private _description: string;
  private _status: ItemStatus;
  private readonly _createdAt: Date;
  private _updatedAt: Date;

  private constructor(
    id: ItemId,
    name: ItemName,
    description: string,
    status: ItemStatus,
    createdAt: Date,
    updatedAt: Date,
  ) {
    this._id = id;
    this._name = name;
    this._description = description;
    this._status = status;
    this._createdAt = createdAt;
    this._updatedAt = updatedAt;
  }

  // ─── Factory methods ────────────────────────────────────────────────────────

  /**
   * Creates a brand-new Item. Use this when creating from user input.
   */
  static create(params: { id: string; name: string; description?: string }): Item {
    return new Item(
      ItemId.from(params.id),
      ItemName.from(params.name),
      params.description?.trim() ?? '',
      ItemStatus.pending(),
      new Date(),
      new Date(),
    );
  }

  /**
   * Reconstitutes an Item from a persistence record.
   * Skips "creation" semantics — use for hydrating stored data only.
   */
  static reconstitute(params: {
    id: string;
    name: string;
    description: string;
    status: string;
    createdAt: Date;
    updatedAt: Date;
  }): Item {
    return new Item(
      ItemId.from(params.id),
      ItemName.from(params.name),
      params.description,
      ItemStatus.from(params.status),
      params.createdAt,
      params.updatedAt,
    );
  }

  // ─── Getters ─────────────────────────────────────────────────────────────────

  get id(): ItemId {
    return this._id;
  }

  get name(): ItemName {
    return this._name;
  }

  get description(): string {
    return this._description;
  }

  get status(): ItemStatus {
    return this._status;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  // ─── Mutating behaviour ───────────────────────────────────────────────────

  rename(newName: string): void {
    this._name = ItemName.from(newName);
    this._touch();
  }

  updateDescription(description: string): void {
    this._description = description.trim();
    this._touch();
  }

  markInProgress(): void {
    if (!this._status.isPending()) {
      throw new DomainError(
        `Item "${this._name.value}" can only move to IN_PROGRESS from PENDING. Current status: ${this._status.value}`,
      );
    }
    this._status = ItemStatus.inProgress();
    this._touch();
  }

  markDone(): void {
    if (!this._status.isInProgress()) {
      throw new DomainError(
        `Item "${this._name.value}" can only move to DONE from IN_PROGRESS. Current status: ${this._status.value}`,
      );
    }
    this._status = ItemStatus.done();
    this._touch();
  }

  archive(): void {
    if (this._status.isArchived()) {
      throw new DomainError(`Item "${this._name.value}" is already archived.`);
    }
    this._status = ItemStatus.archived();
    this._touch();
  }

  // ─── Private helpers ─────────────────────────────────────────────────────

  private _touch(): void {
    this._updatedAt = new Date();
  }
}
