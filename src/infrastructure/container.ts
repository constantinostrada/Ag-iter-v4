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
import { CreateTransactionUseCase } from '@/application/use-cases/CreateTransactionUseCase';
import { DeleteItemUseCase } from '@/application/use-cases/DeleteItemUseCase';
import { GetItemByIdUseCase } from '@/application/use-cases/GetItemByIdUseCase';
import { ListItemsUseCase } from '@/application/use-cases/ListItemsUseCase';
import { UpdateItemUseCase } from '@/application/use-cases/UpdateItemUseCase';

import { InMemoryItemRepository } from '@/infrastructure/repositories/InMemoryItemRepository';
import { InMemoryTransactionRepository } from '@/infrastructure/repositories/InMemoryTransactionRepository';

// ─── Repository singletons ────────────────────────────────────────────────────

const itemRepository = new InMemoryItemRepository();
const transactionRepository = new InMemoryTransactionRepository();

// ─── Use-case singletons ──────────────────────────────────────────────────────

export const createItemUseCase = new CreateItemUseCase(itemRepository);
export const getItemByIdUseCase = new GetItemByIdUseCase(itemRepository);
export const listItemsUseCase = new ListItemsUseCase(itemRepository);
export const updateItemUseCase = new UpdateItemUseCase(itemRepository);
export const advanceItemStatusUseCase = new AdvanceItemStatusUseCase(itemRepository);
export const deleteItemUseCase = new DeleteItemUseCase(itemRepository);

export const createTransactionUseCase = new CreateTransactionUseCase(transactionRepository);
