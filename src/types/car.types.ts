export interface Car {
  id: number;
  name: string;
  color: string;
}

export interface CreateCarDto {
  name: string;
  color: string;
}

export interface UpdateCarDto {
  name: string;
  color: string;
}
