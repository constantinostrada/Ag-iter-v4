/**
 * ItemDto — Data Transfer Object for outbound Item data.
 *
 * This is the shape returned by use cases to the interfaces layer.
 * It contains only primitive types — no domain entities or value objects.
 */
export interface ItemDto {
  id: string;
  name: string;
  description: string;
  status: string;
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
}

// ─── Input contracts ────────────────────────────────────────────────────────

export interface CreateItemInputDto {
  id: string;
  name: string;
  description?: string;
}

export interface UpdateItemInputDto {
  id: string;
  name?: string;
  description?: string;
}

export interface AdvanceItemStatusInputDto {
  id: string;
}

export interface GetItemByIdInputDto {
  id: string;
}

export interface DeleteItemInputDto {
  id: string;
}
