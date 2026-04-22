import { Item } from '@/domain/entities/Item';
import type { ItemId } from '@/domain/value-objects/ItemId';
import type { IItemRepository } from '@/domain/repositories/IItemRepository';

/**
 * InMemoryItemRepository
 *
 * A lightweight, zero-dependency implementation of IItemRepository backed
 * by a plain Map. Ideal for:
 *  - Local development / demos
 *  - Unit and integration tests (no DB setup required)
 *
 * Replace with a real persistence adapter (SQL, Mongo, etc.) by
 * implementing the same IItemRepository interface and swapping it
 * in the DI container (src/infrastructure/container.ts).
 *
 * NOTE: State is NOT shared across serverless function invocations.
 *       For serverless, wire in a persistent repository.
 */
export class InMemoryItemRepository implements IItemRepository {
  private readonly store = new Map<string, Item>();

  async save(item: Item): Promise<void> {
    this.store.set(item.id.value, item);
  }

  async findById(id: ItemId): Promise<Item | null> {
    return this.store.get(id.value) ?? null;
  }

  async findAll(): Promise<Item[]> {
    return [...this.store.values()];
  }

  async delete(id: ItemId): Promise<void> {
    this.store.delete(id.value);
  }

  /** Helper for tests: remove all records. */
  clear(): void {
    this.store.clear();
  }

  /** Helper for tests: seed multiple items at once. */
  async seed(items: Item[]): Promise<void> {
    for (const item of items) {
      await this.save(item);
    }
  }
}
