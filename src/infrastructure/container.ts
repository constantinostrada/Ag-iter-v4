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

import { AdvanceItemStatusUseCase } from '@/application/use-cases/AdvanceItemStatusUseCase';
import { CreateItemUseCase } from '@/application/use-cases/CreateItemUseCase';
import { DeleteItemUseCase } from '@/application/use-cases/DeleteItemUseCase';
import { GetItemByIdUseCase } from '@/application/use-cases/GetItemByIdUseCase';
import { ListEmployeesUseCase } from '@/application/use-cases/ListEmployeesUseCase';
import { ListItemsUseCase } from '@/application/use-cases/ListItemsUseCase';
import { UpdateItemUseCase } from '@/application/use-cases/UpdateItemUseCase';

import {
  InMemoryEmployeeRepository,
  buildDemoEmployees,
} from '@/infrastructure/repositories/InMemoryEmployeeRepository';
import { InMemoryItemRepository } from '@/infrastructure/repositories/InMemoryItemRepository';

// ─── Repository singletons ────────────────────────────────────────────────────

const itemRepository = new InMemoryItemRepository();

const employeeRepository = new InMemoryEmployeeRepository();
// Seed demo employees on cold start so the list endpoint is useful
// out-of-the-box. Swap to a real persistence adapter to remove this.
void employeeRepository.seed(buildDemoEmployees());

// ─── Use-case singletons ──────────────────────────────────────────────────────

export const createItemUseCase = new CreateItemUseCase(itemRepository);
export const getItemByIdUseCase = new GetItemByIdUseCase(itemRepository);
export const listItemsUseCase = new ListItemsUseCase(itemRepository);
export const updateItemUseCase = new UpdateItemUseCase(itemRepository);
export const advanceItemStatusUseCase = new AdvanceItemStatusUseCase(itemRepository);
export const deleteItemUseCase = new DeleteItemUseCase(itemRepository);

export const listEmployeesUseCase = new ListEmployeesUseCase(employeeRepository);
