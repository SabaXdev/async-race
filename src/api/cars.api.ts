import { request, requestPaginated } from './httpClient';
import type { Car, CreateCarDto, UpdateCarDto } from '../types/car.types';
import type { PaginatedResult } from '../types/api.types';
import { GARAGE_API_PATH, PAGE_SIZE_GARAGE } from '../constants/api.constants';

export function fetchCars(page: number): Promise<PaginatedResult<Car[]>> {
  return requestPaginated<Car[]>(
    `${GARAGE_API_PATH}?_page=${page}&_limit=${PAGE_SIZE_GARAGE}`,
  );
}

export function fetchCar(id: number): Promise<Car> {
  return request<Car>(`${GARAGE_API_PATH}/${id}`);
}

export function createCar(dto: CreateCarDto): Promise<Car> {
  return request<Car>(GARAGE_API_PATH, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto),
  });
}

export function updateCar(id: number, dto: UpdateCarDto): Promise<Car> {
  return request<Car>(`${GARAGE_API_PATH}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto),
  });
}

export function deleteCar(id: number): Promise<void> {
  return request<void>(`${GARAGE_API_PATH}/${id}`, { method: 'DELETE' });
}
