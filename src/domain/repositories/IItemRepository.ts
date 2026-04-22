import type { Item } from '@/domain/entities/Item';
import type { ItemId } from '@/domain/value-objects/ItemId';

/**
 * IItemRepository — repository interface for the Item aggregate.
 *
 * Defines WHAT persistence operations are needed — not HOW they are
 * fulfilled. The concrete implementation lives in `infrastructure/`.
 *
 * All methods return Promises because any real implementation will be async.
 */
export interface IItemRepository {
  /** Persist a new or updated Item. */
  save(item: Item): Promise<void>;

  /** Find an Item by its unique identifier. Returns null when not found. */
  findById(id: ItemId): Promise<Item | null>;

  /** Return all items, optionally constrained by status. */
  findAll(): Promise<Item[]>;

  /** Remove an Item permanently. */
  delete(id: ItemId): Promise<void>;
}
