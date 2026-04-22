import { NextResponse } from 'next/server';

import { ApplicationError, NotFoundError, ConflictError, ValidationError } from '@/application/errors/ApplicationError';

/**
 * apiSuccess — wraps a successful payload in a consistent JSON envelope.
 */
export function apiSuccess<T>(data: T, status = 200): NextResponse {
  return NextResponse.json({ success: true, data }, { status });
}

/**
 * apiError — produces a JSON error response with the appropriate HTTP status.
 *
 * Maps known application/domain errors to semantic HTTP codes.
 * Unknown errors become 500 Internal Server Error.
 */
export function apiError(error: unknown): NextResponse {
  if (error instanceof NotFoundError) {
    return NextResponse.json({ success: false, error: error.message }, { status: 404 });
  }
  if (error instanceof ConflictError) {
    return NextResponse.json({ success: false, error: error.message }, { status: 409 });
  }
  if (error instanceof ValidationError) {
    return NextResponse.json({ success: false, error: error.message }, { status: 422 });
  }
  if (error instanceof ApplicationError) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }

  // DomainError (invariant violation) — 422 Unprocessable Entity
  if (error instanceof Error && error.name === 'DomainError') {
    return NextResponse.json({ success: false, error: error.message }, { status: 422 });
  }

  console.error('[Unhandled error]', error);
  return NextResponse.json({ success: false, error: 'Internal server error.' }, { status: 500 });
}
