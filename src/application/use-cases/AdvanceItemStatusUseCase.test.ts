import { NotFoundError } from '@/application/errors/ApplicationError';
import { AdvanceItemStatusUseCase } from '@/application/use-cases/AdvanceItemStatusUseCase';
import { CreateItemUseCase } from '@/application/use-cases/CreateItemUseCase';

import { InMemoryItemRepository } from '@/infrastructure/repositories/InMemoryItemRepository';

describe('AdvanceItemStatusUseCase', () => {
  let repository: InMemoryItemRepository;
  let advanceUseCase: AdvanceItemStatusUseCase;
  let createUseCase: CreateItemUseCase;

  beforeEach(() => {
    repository = new InMemoryItemRepository();
    advanceUseCase = new AdvanceItemStatusUseCase(repository);
    createUseCase = new CreateItemUseCase(repository);
  });

  it('advances PENDING → IN_PROGRESS', async () => {
    await createUseCase.execute({ id: 'item-1', name: 'Task' });
    const dto = await advanceUseCase.execute({ id: 'item-1' });
    expect(dto.status).toBe('IN_PROGRESS');
  });

  it('advances IN_PROGRESS → DONE on the second call', async () => {
    await createUseCase.execute({ id: 'item-2', name: 'Task' });
    await advanceUseCase.execute({ id: 'item-2' });
    const dto = await advanceUseCase.execute({ id: 'item-2' });
    expect(dto.status).toBe('DONE');
  });

  it('throws NotFoundError for unknown IDs', async () => {
    await expect(advanceUseCase.execute({ id: 'ghost' })).rejects.toThrow(NotFoundError);
  });
});
