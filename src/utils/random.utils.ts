import { CAR_BRANDS, CAR_MODELS } from '../constants/car.constants';
import type { CreateCarDto } from '../types/car.types';

function randomInt(max: number): number {
  return Math.floor(Math.random() * max);
}

function randomHex(): string {
  return Math.floor(Math.random() * 256)
    .toString(16)
    .padStart(2, '0');
}

export function generateRandomColor(): string {
  return `#${randomHex()}${randomHex()}${randomHex()}`;
}

export function generateRandomCar(): CreateCarDto {
  const brand = CAR_BRANDS[randomInt(CAR_BRANDS.length)] ?? CAR_BRANDS[0];
  const model = CAR_MODELS[randomInt(CAR_MODELS.length)] ?? CAR_MODELS[0];
  return {
    name: `${brand} ${model}`,
    color: generateRandomColor(),
  };
}
