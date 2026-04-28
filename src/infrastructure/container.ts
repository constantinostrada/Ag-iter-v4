/**
 * container.ts — Dependency Injection composition root.
 *
 * This is the ONLY place where concrete infrastructure classes are
 * instantiated and wired to application use cases.
 *
 * Rules:
 *  - Only infrastructure/ imports live here.
 *  - Use cases receive interfaces, never concrete classes.
 *  - Swap implementations (e.g. InMemory → Postgres) in one place.
 *
 * For serverless (Next.js API routes), the container is instantiated
 * once per cold start.  For long-lived servers, it is a true singleton.
 */

import { Employee } from '@/domain/entities/Employee';

import { AdvanceItemStatusUseCase } from '@/application/use-cases/AdvanceItemStatusUseCase';
import { CreateItemUseCase } from '@/application/use-cases/CreateItemUseCase';
import { DeleteItemUseCase } from '@/application/use-cases/DeleteItemUseCase';
import { GetEmployeeByIdUseCase } from '@/application/use-cases/GetEmployeeByIdUseCase';
import { GetItemByIdUseCase } from '@/application/use-cases/GetItemByIdUseCase';
import { ListEmployeesUseCase } from '@/application/use-cases/ListEmployeesUseCase';
import { ListItemsUseCase } from '@/application/use-cases/ListItemsUseCase';
import { UpdateItemUseCase } from '@/application/use-cases/UpdateItemUseCase';

import { InMemoryEmployeeRepository } from '@/infrastructure/repositories/InMemoryEmployeeRepository';
import { InMemoryItemRepository } from '@/infrastructure/repositories/InMemoryItemRepository';

// ─── Repository singletons ────────────────────────────────────────────────────

const itemRepository = new InMemoryItemRepository();
const employeeRepository = new InMemoryEmployeeRepository();

// ─── Dev seed data ────────────────────────────────────────────────────────────
// Gives the /employees screen something tangible to render when the app
// boots against the in-memory repository. Replace with real persistence to
// drop this block.
void employeeRepository.seed([
  Employee.reconstitute({
    id: 'emp-001',
    name: 'Ada Lovelace',
    jobTitle: 'Staff Software Engineer',
    email: 'ada.lovelace@example.com',
  }),
  Employee.reconstitute({
    id: 'emp-002',
    name: 'Alan Turing',
    jobTitle: 'Principal Researcher',
    email: 'alan.turing@example.com',
  }),
  Employee.reconstitute({
    id: 'emp-003',
    name: 'Grace Hopper',
    jobTitle: 'Engineering Manager',
    email: 'grace.hopper@example.com',
  }),
  Employee.reconstitute({
    id: 'emp-004',
    name: 'Linus Torvalds',
    jobTitle: 'Kernel Engineer',
    email: 'linus.torvalds@example.com',
  }),
  Employee.reconstitute({
    id: 'emp-005',
    name: 'Margaret Hamilton',
    jobTitle: 'Director of Software Engineering',
    email: 'margaret.hamilton@example.com',
  }),
]);

// ─── Use-case singletons ──────────────────────────────────────────────────────

export const createItemUseCase = new CreateItemUseCase(itemRepository);
export const getItemByIdUseCase = new GetItemByIdUseCase(itemRepository);
export const listItemsUseCase = new ListItemsUseCase(itemRepository);
export const updateItemUseCase = new UpdateItemUseCase(itemRepository);
export const advanceItemStatusUseCase = new AdvanceItemStatusUseCase(itemRepository);
export const deleteItemUseCase = new DeleteItemUseCase(itemRepository);

export const listEmployeesUseCase = new ListEmployeesUseCase(employeeRepository);
export const getEmployeeByIdUseCase = new GetEmployeeByIdUseCase(employeeRepository);
