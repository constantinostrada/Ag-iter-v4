import { Item } from '@/domain/entities/Item';
import type { IItemRepository } from '@/domain/repositories/IItemRepository';

import type { CreateItemInputDto, ItemDto } from '@/application/dtos/ItemDto';
import { ConflictError } from '@/application/errors/ApplicationError';
import { ItemMapper } from '@/application/mappers/ItemMapper';

/**
 * CreateItemUseCase
 *
 * Orchestrates creation of a new Item:
 *  1. Ensures no Item with the same ID already exists.
 *  2. Delegates construction + invariant checks to the domain entity.
 *  3. Persists via the repository interface.
 *  4. Returns a DTO (never a raw domain entity).
 */
export class CreateItemUseCase {
  constructor(private readonly itemRepository: IItemRepository) {}

  async execute(dto: CreateItemInputDto): Promise<ItemDto> {
    const existingItem = await this.itemRepository.findById(
      // We construct a temporary ItemId just to query — ItemId.from validates the string.
      (await import('@/domain/value-objects/ItemId')).ItemId.from(dto.id),
    );

    if (existingItem !== null) {
      throw new ConflictError(`An item with id "${dto.id}" already exists.`);
    }

    const item = Item.create({
      id: dto.id,
      name: dto.name,
      description: dto.description,
    });

    await this.itemRepository.save(item);

    return ItemMapper.toDto(item);
  }
}
