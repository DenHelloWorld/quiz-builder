import { ApiError } from './api-error';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type NestErrorBody = {
  message?: string | string[];
};

export async function apiFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  });

  if (!response.ok) {
    const body: NestErrorBody = await response.json().catch(() => ({}));
    const message = Array.isArray(body.message)
      ? body.message.join(', ')
      : (body.message ?? response.statusText);
    throw new ApiError(message, response.status);
  }

  return response.json() as Promise<T>;
}
