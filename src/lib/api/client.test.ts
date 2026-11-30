import { AxiosError, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios';
import { describe, expect, it } from 'vitest';
import { isRetryable } from './client';

function requestError(
  method: string,
  options: { status?: number; idempotencyKey?: string } = {},
): AxiosError {
  const config = {
    method,
    headers: options.idempotencyKey
      ? { 'Idempotency-Key': options.idempotencyKey }
      : {},
  } as InternalAxiosRequestConfig;
  const error = new AxiosError('request failed', undefined, config);

  if (options.status !== undefined) {
    error.response = { status: options.status } as AxiosResponse;
  }

  return error;
}

describe('API client retry policy', () => {
  it.each(['GET', 'HEAD', 'OPTIONS', 'get', 'Post'])(
    'normalizes request methods, including %s',
    (method) => {
      expect(isRetryable(requestError(method))).toBe(
        ['GET', 'HEAD', 'OPTIONS'].includes(method.toUpperCase()),
      );
    },
  );

  it('retries non-idempotent methods only with an idempotency key', () => {
    expect(isRetryable(requestError('POST'))).toBe(false);
    expect(isRetryable(requestError('POST', { idempotencyKey: 'checkout-123' }))).toBe(true);
    expect(isRetryable(requestError('PATCH', { idempotencyKey: 'checkout-123' }))).toBe(true);
  });

  it.each([400, 401, 403, 404])('does not retry HTTP %i', (status) => {
    expect(isRetryable(requestError('GET', { status }))).toBe(false);
  });

  it.each([429, 503])('retries HTTP %i', (status) => {
    expect(isRetryable(requestError('GET', { status }))).toBe(true);
  });
});
