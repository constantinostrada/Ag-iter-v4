import { DomainError } from '@/domain/errors/DomainError';
import { Item } from '@/domain/entities/Item';

function makeItem(overrides: Partial<{ id: string; name: string; description: string }> = {}): Item {
  return Item.create({
    id: overrides.id ?? 'item-1',
    name: overrides.name ?? 'Test Item',
    description: overrides.description,
  });
}

describe('Item entity', () => {
  it('creates an item with PENDING status', () => {
    const item = makeItem();
    expect(item.status.isPending()).toBe(true);
  });

  it('assigns given id and name', () => {
    const item = makeItem({ id: 'abc', name: 'My Task' });
    expect(item.id.value).toBe('abc');
    expect(item.name.value).toBe('My Task');
  });

  describe('markInProgress', () => {
    it('transitions from PENDING to IN_PROGRESS', () => {
      const item = makeItem();
      item.markInProgress();
      expect(item.status.isInProgress()).toBe(true);
    });

    it('throws DomainError when not in PENDING', () => {
      const item = makeItem();
      item.markInProgress();
      expect(() => item.markInProgress()).toThrow(DomainError);
    });
  });

  describe('markDone', () => {
    it('transitions from IN_PROGRESS to DONE', () => {
      const item = makeItem();
      item.markInProgress();
      item.markDone();
      expect(item.status.isDone()).toBe(true);
    });

    it('throws DomainError when not in IN_PROGRESS', () => {
      const item = makeItem();
      expect(() => item.markDone()).toThrow(DomainError);
    });
  });

  describe('archive', () => {
    it('archives an item from any non-archived status', () => {
      const item = makeItem();
      item.archive();
      expect(item.status.isArchived()).toBe(true);
    });

    it('throws DomainError when already archived', () => {
      const item = makeItem();
      item.archive();
      expect(() => item.archive()).toThrow(DomainError);
    });
  });

  it('updates the name via rename()', () => {
    const item = makeItem();
    item.rename('Renamed Item');
    expect(item.name.value).toBe('Renamed Item');
  });

  it('updates updatedAt when mutated', () => {
    const item = makeItem();
    const before = item.updatedAt;
    // Ensure a tick passes in test environments
    jest.useFakeTimers();
    jest.advanceTimersByTime(10);
    item.rename('New Name');
    expect(item.updatedAt.getTime()).toBeGreaterThanOrEqual(before.getTime());
    jest.useRealTimers();
  });
});
