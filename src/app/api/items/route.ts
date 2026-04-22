import type { NextRequest } from 'next/server';

import type { CreateItemInputDto } from '@/application/dtos/ItemDto';

import { createItemUseCase, listItemsUseCase } from '@/infrastructure/container';

import { apiError, apiSuccess } from '@/interfaces/http/helpers/apiResponse';
import { parseJson } from '@/interfaces/http/helpers/parseJson';

/**
 * GET /api/items
 * Lists all items.
 */
export async function GET(): Promise<Response> {
  try {
    const items = await listItemsUseCase.execute();
    return apiSuccess(items);
  } catch (error) {
    return apiError(error);
  }
}

/**
 * POST /api/items
 * Creates a new item.
 *
 * Body: { id: string; name: string; description?: string }
 */
export async function POST(req: NextRequest): Promise<Response> {
  try {
    const body = await parseJson<CreateItemInputDto>(req);
    const item = await createItemUseCase.execute(body);
    return apiSuccess(item, 201);
  } catch (error) {
    return apiError(error);
  }
}
