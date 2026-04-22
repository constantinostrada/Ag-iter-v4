import type { NextRequest } from 'next/server';

import { ValidationError } from '@/application/errors/ApplicationError';

/**
 * parseJson — safely parses a Next.js Request body as JSON.
 *
 * Throws a ValidationError (422) when the body is missing or malformed,
 * keeping controllers thin and free of try/catch boilerplate.
 */
export async function parseJson<T = Record<string, unknown>>(req: NextRequest): Promise<T> {
  try {
    const body = (await req.json()) as T;
    return body;
  } catch {
    throw new ValidationError('Request body must be valid JSON.');
  }
}
