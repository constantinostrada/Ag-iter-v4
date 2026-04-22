import { NextResponse } from 'next/server';

/**
 * GET /api/health
 *
 * Liveness probe — confirms the app is running and responding.
 * Extend with DB connectivity checks as the infrastructure grows.
 */
export function GET(): NextResponse {
  return NextResponse.json({
    status: 'ok',
    app: 'Ag-Iters-V4',
    timestamp: new Date().toISOString(),
  });
}
