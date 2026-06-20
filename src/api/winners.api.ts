import { request, requestPaginated } from './httpClient';
import type { Winner, CreateWinnerDto, UpdateWinnerDto } from '../types/winner.types';
import type { PaginatedResult } from '../types/api.types';
import { SortField } from '../enums/sortField.enum';
import { SortOrder } from '../enums/sortOrder.enum';
import { PAGE_SIZE_WINNERS } from '../constants/api.constants';

export function fetchWinners(
  page: number,
  sort: SortField,
  order: SortOrder,
): Promise<PaginatedResult<Winner[]>> {
  return requestPaginated<Winner[]>(
    `/winners?_page=${page}&_limit=${PAGE_SIZE_WINNERS}&_sort=${sort}&_order=${order}`,
  );
}

export async function findWinner(id: number): Promise<Winner | null> {
  const winners = await request<Winner[]>(`/winners?id=${id}`);
  return winners[0] ?? null;
}

export function createWinner(dto: CreateWinnerDto): Promise<Winner> {
  return request<Winner>('/winners', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto),
  });
}

export function updateWinner(id: number, dto: UpdateWinnerDto): Promise<Winner> {
  return request<Winner>(`/winners/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto),
  });
}

export function deleteWinner(id: number): Promise<void> {
  return request<void>(`/winners/${id}`, { method: 'DELETE' });
}
