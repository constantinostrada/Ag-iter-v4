import { ItemId } from '@/domain/value-objects/ItemId';
import type { IItemRepository } from '@/domain/repositories/IItemRepository';
import { ItemStatusTransitionService } from '@/domain/services/ItemStatusTransitionService';

import type { AdvanceItemStatusInputDto, ItemDto } from '@/application/dtos/ItemDto';
import { NotFoundError } from '@/application/errors/ApplicationError';
import { ItemMapper } from '@/application/mappers/ItemMapper';

/**
 * AdvanceItemStatusUseCase
 *
 * Delegates the status-transition logic to the domain service, then
 * persists the updated entity.
 */
export class AdvanceItemStatusUseCase {
  private readonly transitionService = new ItemStatusTransitionService();

  constructor(private readonly itemRepository: IItemRepository) {}

  async execute(dto: AdvanceItemStatusInputDto): Promise<ItemDto> {
    const item = await this.itemRepository.findById(ItemId.from(dto.id));

    if (item === null) {
      throw new NotFoundError(`Item with id "${dto.id}" was not found.`);
    }

    this.transitionService.advance(item);

    await this.itemRepository.save(item);

    return ItemMapper.toDto(item);
  }
}
