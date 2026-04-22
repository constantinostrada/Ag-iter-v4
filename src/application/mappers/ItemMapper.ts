import type { Item } from '@/domain/entities/Item';

import type { ItemDto } from '@/application/dtos/ItemDto';

/**
 * ItemMapper — translates between domain entities and DTOs.
 *
 * Lives in application because it bridges domain ↔ interface concerns,
 * but touches no infrastructure.
 */
export class ItemMapper {
  static toDto(item: Item): ItemDto {
    return {
      id: item.id.value,
      name: item.name.value,
      description: item.description,
      status: item.status.value,
      createdAt: item.createdAt.toISOString(),
      updatedAt: item.updatedAt.toISOString(),
    };
  }

  static toDtoList(items: Item[]): ItemDto[] {
    return items.map(ItemMapper.toDto);
  }
}
