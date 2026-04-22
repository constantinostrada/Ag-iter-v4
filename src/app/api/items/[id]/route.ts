import type { NextRequest } from 'next/server';

import type { UpdateItemInputDto } from '@/application/dtos/ItemDto';

import {
  advanceItemStatusUseCase,
  deleteItemUseCase,
  getItemByIdUseCase,
  updateItemUseCase,
} from '@/infrastructure/container';

import { apiError, apiSuccess } from '@/interfaces/http/helpers/apiResponse';
import { parseJson } from '@/interfaces/http/helpers/parseJson';

type RouteContext = { params: { id: string } };

/**
 * GET /api/items/:id
 * Returns a single item by ID.
 */
export async function GET(
  _req: NextRequest,
  { params }: RouteContext,
): Promise<Response> {
  try {
    const item = await getItemByIdUseCase.execute({ id: params.id });
    return apiSuccess(item);
  } catch (error) {
    return apiError(error);
  }
}

/**
 * PATCH /api/items/:id
 * Updates an item's name and/or description.
 *
 * Body: { name?: string; description?: string }
 */
export async function PATCH(
  req: NextRequest,
  { params }: RouteContext,
): Promise<Response> {
  try {
    const body = await parseJson<Omit<UpdateItemInputDto, 'id'>>(req);
    const item = await updateItemUseCase.execute({ ...body, id: params.id });
    return apiSuccess(item);
  } catch (error) {
    return apiError(error);
  }
}

/**
 * POST /api/items/:id/  — body: { action: "advance" }
 * Used for status transitions.  Kept on this route for simplicity;
 * extract to /api/items/:id/advance if the project grows.
 */
export async function PUT(
  _req: NextRequest,
  { params }: RouteContext,
): Promise<Response> {
  try {
    const item = await advanceItemStatusUseCase.execute({ id: params.id });
    return apiSuccess(item);
  } catch (error) {
    return apiError(error);
  }
}

/**
 * DELETE /api/items/:id
 * Permanently removes an item.
 */
export async function DELETE(
  _req: NextRequest,
  { params }: RouteContext,
): Promise<Response> {
  try {
    await deleteItemUseCase.execute({ id: params.id });
    return apiSuccess(null, 204);
  } catch (error) {
    return apiError(error);
  }
}
