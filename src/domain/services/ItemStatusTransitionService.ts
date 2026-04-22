import type { Item } from '@/domain/entities/Item';
import { DomainError } from '@/domain/errors/DomainError';

/**
 * ItemStatusTransitionService — Domain Service for multi-step status changes.
 *
 * Lives here (not on the entity) because the transition logic may involve
 * cross-entity validation in the future (e.g. checking sibling items,
 * iteration capacity, etc.).
 */
export class ItemStatusTransitionService {
  /**
   * Advances an Item to the next logical status in the workflow.
   * PENDING → IN_PROGRESS → DONE
   *
   * Throws DomainError if the item is already DONE or ARCHIVED.
   */
  advance(item: Item): void {
    if (item.status.isPending()) {
      item.markInProgress();
      return;
    }

    if (item.status.isInProgress()) {
      item.markDone();
      return;
    }

    throw new DomainError(
      `Cannot advance item "${item.name.value}" — status is already ${item.status.value}.`,
    );
  }
}
