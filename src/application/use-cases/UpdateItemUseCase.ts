import { ItemId } from '@/domain/value-objects/ItemId';
import type { IItemRepository } from '@/domain/repositories/IItemRepository';

import type { UpdateItemInputDto, ItemDto } from '@/application/dtos/ItemDto';
import { NotFoundError } from '@/application/errors/ApplicationError';
import { ItemMapper } from '@/application/mappers/ItemMapper';

/**
 * UpdateItemUseCase
 *
 * Applies partial updates (name and/or description) to an existing Item.
 */
export class UpdateItemUseCase {
  constructor(private readonly itemRepository: IItemRepository) {}

  async execute(dto: UpdateItemInputDto): Promise<ItemDto> {
    const item = await this.itemRepository.findById(ItemId.from(dto.id));

    if (item === null) {
      throw new NotFoundError(`Item with id "${dto.id}" was not found.`);
    }

    if (dto.name !== undefined) {
      item.rename(dto.name);
    }

    if (dto.description !== undefined) {
      item.updateDescription(dto.description);
    }

    await this.itemRepository.save(item);

    return ItemMapper.toDto(item);
  }
}
