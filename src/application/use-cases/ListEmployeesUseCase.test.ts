import { Employee } from '@/domain/entities/Employee';

import { ValidationError } from '@/application/errors/ApplicationError';
import { ListEmployeesUseCase } from '@/application/use-cases/ListEmployeesUseCase';

import { InMemoryEmployeeRepository } from '@/infrastructure/repositories/InMemoryEmployeeRepository';

describe('ListEmployeesUseCase', () => {
  let repository: InMemoryEmployeeRepository;
  let useCase: ListEmployeesUseCase;

  const employees = [
    Employee.create({ id: 'e-1', name: 'Alice Johnson', email: 'alice@example.com' }),
    Employee.create({ id: 'e-2', name: 'Bob Smith', email: 'bob@example.com' }),
    Employee.create({ id: 'e-3', name: 'Charlie Brown', email: 'charlie@example.com' }),
    Employee.create({ id: 'e-4', name: 'Alicia Keys', email: 'alicia@example.com' }),
  ];

  beforeEach(async () => {
    repository = new InMemoryEmployeeRepository();
    await repository.seed(employees);
    useCase = new ListEmployeesUseCase(repository);
  });

  it('returns all employees with default pagination', async () => {
    const result = await useCase.execute();

    expect(result.data).toHaveLength(4);
    expect(result.pagination).toEqual({
      page: 1,
      pageSize: 20,
      total: 4,
      totalPages: 1,
    });
  });

  it('sorts results by name ascending', async () => {
    const result = await useCase.execute();
    const names = result.data.map((e) => e.name);
    expect(names).toEqual(['Alice Johnson', 'Alicia Keys', 'Bob Smith', 'Charlie Brown']);
  });

  it('filters by name (case-insensitive substring)', async () => {
    const result = await useCase.execute({ name: 'ali' });

    expect(result.data).toHaveLength(2);
    expect(result.data.map((e) => e.name)).toEqual(['Alice Johnson', 'Alicia Keys']);
    expect(result.pagination.total).toBe(2);
  });

  it('returns an empty page when no name matches', async () => {
    const result = await useCase.execute({ name: 'no-such-person' });

    expect(result.data).toEqual([]);
    expect(result.pagination.total).toBe(0);
    expect(result.pagination.totalPages).toBe(0);
  });

  it('paginates results', async () => {
    const page1 = await useCase.execute({ page: 1, pageSize: 2 });
    const page2 = await useCase.execute({ page: 2, pageSize: 2 });

    expect(page1.data).toHaveLength(2);
    expect(page2.data).toHaveLength(2);
    expect(page1.pagination).toEqual({ page: 1, pageSize: 2, total: 4, totalPages: 2 });
    expect(page2.pagination).toEqual({ page: 2, pageSize: 2, total: 4, totalPages: 2 });

    // Pages should not overlap
    const ids = new Set([...page1.data, ...page2.data].map((e) => e.id));
    expect(ids.size).toBe(4);
  });

  it('returns an empty slice for a page beyond the total', async () => {
    const result = await useCase.execute({ page: 99, pageSize: 10 });
    expect(result.data).toEqual([]);
    expect(result.pagination.total).toBe(4);
  });

  it('combines name filter with pagination', async () => {
    const result = await useCase.execute({ name: 'ali', page: 1, pageSize: 1 });

    expect(result.data).toHaveLength(1);
    expect(result.data[0].name).toBe('Alice Johnson');
    expect(result.pagination).toEqual({ page: 1, pageSize: 1, total: 2, totalPages: 2 });
  });

  it('rejects non-integer page values', async () => {
    await expect(useCase.execute({ page: 1.5 })).rejects.toThrow(ValidationError);
  });

  it('rejects page values lower than 1', async () => {
    await expect(useCase.execute({ page: 0 })).rejects.toThrow(ValidationError);
  });

  it('rejects pageSize values lower than 1', async () => {
    await expect(useCase.execute({ pageSize: 0 })).rejects.toThrow(ValidationError);
  });

  it('rejects pageSize values above the cap', async () => {
    await expect(useCase.execute({ pageSize: 101 })).rejects.toThrow(ValidationError);
  });

  it('treats an empty-string name as no filter', async () => {
    const result = await useCase.execute({ name: '   ' });
    expect(result.data).toHaveLength(4);
  });
});
