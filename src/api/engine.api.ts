import { request } from './httpClient';
import type { EngineResponse, DriveResponse } from '../types/engine.types';
import { EngineStatus } from '../enums/engineStatus.enum';

const driveControllers = new Map<number, AbortController>();

export function startEngine(id: number): Promise<EngineResponse> {
  return request<EngineResponse>(`/engine?id=${id}&status=${EngineStatus.Started}`, {
    method: 'PATCH',
  });
}

export async function startDrive(id: number): Promise<DriveResponse> {
  const controller = new AbortController();
  driveControllers.set(id, controller);
  try {
    return await request<DriveResponse>(`/engine?id=${id}&status=${EngineStatus.Drive}`, {
      method: 'PATCH',
      signal: controller.signal,
    });
  } finally {
    driveControllers.delete(id);
  }
}

export function stopEngine(id: number): Promise<void> {
  return request<void>(`/engine?id=${id}&status=${EngineStatus.Stopped}`, {
    method: 'PATCH',
  });
}

export function abortDrive(id: number): void {
  driveControllers.get(id)?.abort();
  driveControllers.delete(id);
}

export function abortAllDrives(): void {
  driveControllers.forEach((controller) => controller.abort());
  driveControllers.clear();
}

export function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}
