import { ConflictError } from '@/application/errors/ApplicationError';
import { CreateItemUseCase } from '@/application/use-cases/CreateItemUseCase';

import { InMemoryItemRepository } from '@/infrastructure/repositories/InMemoryItemRepository';

describe('CreateItemUseCase', () => {
  let repository: InMemoryItemRepository;
  let useCase: CreateItemUseCase;

  beforeEach(() => {
    repository = new InMemoryItemRepository();
    useCase = new CreateItemUseCase(repository);
  });

  it('creates an item and returns a DTO', async () => {
    const dto = await useCase.execute({ id: 'item-1', name: 'First Item' });

    expect(dto.id).toBe('item-1');
    expect(dto.name).toBe('First Item');
    expect(dto.status).toBe('PENDING');
    expect(dto.createdAt).toBeDefined();
  });

  it('persists the item in the repository', async () => {
    await useCase.execute({ id: 'item-2', name: 'Persisted' });
    const all = await repository.findAll();
    expect(all).toHaveLength(1);
  });

  it('throws ConflictError when the ID already exists', async () => {
    await useCase.execute({ id: 'dup', name: 'Original' });
    await expect(useCase.execute({ id: 'dup', name: 'Duplicate' })).rejects.toThrow(ConflictError);
  });
});
