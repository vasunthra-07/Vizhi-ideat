import { env } from '../config/env';
import type { HealthResponse } from '../types/health';

export async function fetchApiV1Health(signal?: AbortSignal): Promise<HealthResponse> {
  const response = await fetch(`${env.apiBaseUrl}/api/v1/health`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Backend health check failed (${response.status} ${response.statusText})`);
  }

  return (await response.json()) as HealthResponse;
}
