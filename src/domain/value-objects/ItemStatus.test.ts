import { DomainError } from '@/domain/errors/DomainError';
import { ItemStatus } from '@/domain/value-objects/ItemStatus';

describe('ItemStatus', () => {
  it('creates each named status correctly', () => {
    expect(ItemStatus.pending().value).toBe('PENDING');
    expect(ItemStatus.inProgress().value).toBe('IN_PROGRESS');
    expect(ItemStatus.done().value).toBe('DONE');
    expect(ItemStatus.archived().value).toBe('ARCHIVED');
  });

  it('reconstitutes from a raw string (case-insensitive)', () => {
    expect(ItemStatus.from('pending').value).toBe('PENDING');
    expect(ItemStatus.from('IN_PROGRESS').value).toBe('IN_PROGRESS');
  });

  it('throws DomainError for an unknown status string', () => {
    expect(() => ItemStatus.from('UNKNOWN')).toThrow(DomainError);
  });

  it('reports the correct boolean for each state', () => {
    expect(ItemStatus.pending().isPending()).toBe(true);
    expect(ItemStatus.inProgress().isInProgress()).toBe(true);
    expect(ItemStatus.done().isDone()).toBe(true);
    expect(ItemStatus.archived().isArchived()).toBe(true);
  });
});
