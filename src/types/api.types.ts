export interface PaginatedResult<T> {
  data: T;
  totalCount: number;
}

export class ApiError extends Error {
  constructor(public readonly status: number) {
    super(`API error: ${status}`);
    this.name = 'ApiError';
  }
}
