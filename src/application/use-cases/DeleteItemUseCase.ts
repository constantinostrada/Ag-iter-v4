import { ItemId } from '@/domain/value-objects/ItemId';
import type { IItemRepository } from '@/domain/repositories/IItemRepository';

import type { DeleteItemInputDto } from '@/application/dtos/ItemDto';
import { NotFoundError } from '@/application/errors/ApplicationError';

/**
 * DeleteItemUseCase
 *
 * Removes an Item from the system.
 * Throws NotFoundError when no matching Item exists.
 */
export class DeleteItemUseCase {
  constructor(private readonly itemRepository: IItemRepository) {}

  async execute(dto: DeleteItemInputDto): Promise<void> {
    const id = ItemId.from(dto.id);
    const item = await this.itemRepository.findById(id);

    if (item === null) {
      throw new NotFoundError(`Item with id "${dto.id}" was not found.`);
    }

    await this.itemRepository.delete(id);
  }
}
