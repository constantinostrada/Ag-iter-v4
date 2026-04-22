import { ItemId } from '@/domain/value-objects/ItemId';
import type { IItemRepository } from '@/domain/repositories/IItemRepository';

import type { GetItemByIdInputDto, ItemDto } from '@/application/dtos/ItemDto';
import { NotFoundError } from '@/application/errors/ApplicationError';
import { ItemMapper } from '@/application/mappers/ItemMapper';

/**
 * GetItemByIdUseCase
 *
 * Fetches a single Item by its identifier.
 * Throws NotFoundError when no matching Item exists, allowing the
 * interfaces layer to return an appropriate 404 response.
 */
export class GetItemByIdUseCase {
  constructor(private readonly itemRepository: IItemRepository) {}

  async execute(dto: GetItemByIdInputDto): Promise<ItemDto> {
    const item = await this.itemRepository.findById(ItemId.from(dto.id));

    if (item === null) {
      throw new NotFoundError(`Item with id "${dto.id}" was not found.`);
    }

    return ItemMapper.toDto(item);
  }
}
