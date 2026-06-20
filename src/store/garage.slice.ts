import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Car, CreateCarDto, UpdateCarDto } from '../types/car.types';
import type { RootState } from './store';
import * as carsApi from '../api/cars.api';
import * as winnersApi from '../api/winners.api';
import { generateRandomCar, generateRandomColor } from '../utils/random.utils';
import { PAGE_SIZE_GARAGE } from '../constants/api.constants';

const RANDOM_CARS_COUNT = 100;

interface GarageState {
  cars: Car[];
  totalCount: number;
  currentPage: number;
  selectedCarId: number | null;
  isLoading: boolean;
  latestFetchId: string;
  createName: string;
  createColor: string;
  editName: string;
  editColor: string;
}

const initialState: GarageState = {
  cars: [],
  totalCount: 0,
  currentPage: 1,
  selectedCarId: null,
  isLoading: false,
  latestFetchId: '',
  createName: '',
  createColor: generateRandomColor(),
  editName: '',
  editColor: '#ffffff',
};

export const fetchCars = createAsyncThunk('garage/fetchCars', async (page: number) => {
  return carsApi.fetchCars(page);
});

export const createCar = createAsyncThunk(
  'garage/createCar',
  async (dto: CreateCarDto, { getState, dispatch }) => {
    await carsApi.createCar(dto);
    const state = getState() as RootState;
    void dispatch(fetchCars(state.garage.currentPage));
  },
);

export const updateCar = createAsyncThunk(
  'garage/updateCar',
  async ({ id, dto }: { id: number; dto: UpdateCarDto }, { getState, dispatch }) => {
    await carsApi.updateCar(id, dto);
    const state = getState() as RootState;
    void dispatch(fetchCars(state.garage.currentPage));
  },
);

export const deleteCar = createAsyncThunk(
  'garage/deleteCar',
  async (id: number, { getState, dispatch }) => {
    await carsApi.deleteCar(id);
    await winnersApi.deleteWinner(id).catch(() => {
      // Winner record may not exist — ignore 404
    });
    const state = getState() as RootState;
    const { currentPage, cars } = state.garage;
    const nextPage = cars.length === 1 && currentPage > 1 ? currentPage - 1 : currentPage;
    void dispatch(setCurrentPage(nextPage));
    void dispatch(fetchCars(nextPage));
  },
);

export const generateRandomCars = createAsyncThunk(
  'garage/generateRandomCars',
  async (_, { getState, dispatch }) => {
    const newCars = Array.from({ length: RANDOM_CARS_COUNT }, generateRandomCar);
    await Promise.all(newCars.map((car) => carsApi.createCar(car)));
    const state = getState() as RootState;
    void dispatch(fetchCars(state.garage.currentPage));
  },
);

const garageSlice = createSlice({
  name: 'garage',
  initialState,
  reducers: {
    setCurrentPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload;
    },
    setSelectedCarId(state, action: PayloadAction<number | null>) {
      state.selectedCarId = action.payload;
    },
    setCreateName(state, action: PayloadAction<string>) {
      state.createName = action.payload;
    },
    setCreateColor(state, action: PayloadAction<string>) {
      state.createColor = action.payload;
    },
    setEditName(state, action: PayloadAction<string>) {
      state.editName = action.payload;
    },
    setEditColor(state, action: PayloadAction<string>) {
      state.editColor = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCars.pending, (state, action) => {
        state.isLoading = true;
        state.latestFetchId = action.meta.requestId;
      })
      .addCase(fetchCars.fulfilled, (state, action) => {
        if (action.meta.requestId !== state.latestFetchId) return;
        state.isLoading = false;
        state.cars = action.payload.data;
        state.totalCount = action.payload.totalCount;
      })
      .addCase(fetchCars.rejected, (state, action) => {
        if (action.meta.requestId !== state.latestFetchId) return;
        state.isLoading = false;
      });
  },
});

export const {
  setCurrentPage,
  setSelectedCarId,
  setCreateName,
  setCreateColor,
  setEditName,
  setEditColor,
} = garageSlice.actions;

export const selectCreateName = (state: RootState): string => state.garage.createName;
export const selectCreateColor = (state: RootState): string => state.garage.createColor;
export const selectEditName = (state: RootState): string => state.garage.editName;
export const selectEditColor = (state: RootState): string => state.garage.editColor;

export const selectCars = (state: RootState): Car[] => state.garage.cars;
export const selectTotalCars = (state: RootState): number => state.garage.totalCount;
export const selectCurrentPage = (state: RootState): number => state.garage.currentPage;
export const selectSelectedCarId = (state: RootState): number | null => state.garage.selectedCarId;
export const selectGarageIsLoading = (state: RootState): boolean => state.garage.isLoading;
export const selectTotalPages = (state: RootState): number =>
  Math.max(1, Math.ceil(state.garage.totalCount / PAGE_SIZE_GARAGE));

export default garageSlice.reducer;
