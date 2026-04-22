import type { IItemRepository } from '@/domain/repositories/IItemRepository';

import type { ItemDto } from '@/application/dtos/ItemDto';
import { ItemMapper } from '@/application/mappers/ItemMapper';

/**
 * ListItemsUseCase
 *
 * Retrieves all Items and returns them as a DTO array.
 */
export class ListItemsUseCase {
  constructor(private readonly itemRepository: IItemRepository) {}

  async execute(): Promise<ItemDto[]> {
    const items = await this.itemRepository.findAll();
    return ItemMapper.toDtoList(items);
  }
}
