import type { PaginatedResult } from '../types/api.types';
import { ApiError } from '../types/api.types';
import { BASE_URL } from '../constants/api.constants';

export async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, options);
  if (!response.ok) {
    throw new ApiError(response.status);
  }
  return response.json() as Promise<T>;
}

export async function requestPaginated<T>(
  path: string,
  options?: RequestInit,
): Promise<PaginatedResult<T>> {
  const response = await fetch(`${BASE_URL}${path}`, options);
  if (!response.ok) {
    throw new ApiError(response.status);
  }
  const data = (await response.json()) as T;
  const totalCount = Number(response.headers.get('X-Total-Count') ?? 0);
  return { data, totalCount };
}
