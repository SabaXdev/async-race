import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Winner } from '../types/winner.types';
import type { Car } from '../types/car.types';
import { SortField } from '../enums/sortField.enum';
import { SortOrder } from '../enums/sortOrder.enum';
import type { RootState } from './store';
import * as winnersApi from '../api/winners.api';
import * as carsApi from '../api/cars.api';
import { PAGE_SIZE_WINNERS } from '../constants/api.constants';

interface WinnersState {
  winners: Winner[];
  carsById: Record<number, Car>;
  totalCount: number;
  currentPage: number;
  sortField: SortField;
  sortOrder: SortOrder;
  isLoading: boolean;
  latestFetchId: string;
}

const initialState: WinnersState = {
  winners: [],
  carsById: {},
  totalCount: 0,
  currentPage: 1,
  sortField: SortField.Time,
  sortOrder: SortOrder.Asc,
  isLoading: false,
  latestFetchId: '',
};

export const fetchWinners = createAsyncThunk('winners/fetchWinners', async (_, { getState }) => {
  const state = getState() as RootState;
  const { currentPage, sortField, sortOrder } = state.winners;
  const result = await winnersApi.fetchWinners(currentPage, sortField, sortOrder);

  const carResults = await Promise.allSettled(result.data.map((w) => carsApi.fetchCar(w.id)));
  const carsById: Record<number, Car> = {};
  carResults.forEach((r, i) => {
    if (r.status === 'fulfilled') {
      const car = r.value;
      carsById[car.id] = car;
    } else {
      const winnerId = result.data[i]?.id;
      if (winnerId != null) {
        carsById[winnerId] = { id: winnerId, name: `Car #${winnerId}`, color: '#888888' };
      }
    }
  });

  return { ...result, carsById };
});

export const upsertWinner = createAsyncThunk(
  'winners/upsertWinner',
  async ({ carId, time }: { carId: number; time: number }, { dispatch }) => {
    const existing = await winnersApi.findWinner(carId);

    if (existing) {
      await winnersApi.updateWinner(carId, {
        wins: existing.wins + 1,
        time: Math.min(existing.time, time),
      });
    } else {
      await winnersApi.createWinner({ id: carId, wins: 1, time });
    }

    void dispatch(fetchWinners());
  },
);

const winnersSlice = createSlice({
  name: 'winners',
  initialState,
  reducers: {
    setWinnersPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload;
    },
    setSortField(state, action: PayloadAction<SortField>) {
      state.sortField = action.payload;
      state.currentPage = 1;
    },
    setSortOrder(state, action: PayloadAction<SortOrder>) {
      state.sortOrder = action.payload;
    },
    toggleSort(state, action: PayloadAction<SortField>) {
      if (state.sortField === action.payload) {
        state.sortOrder = state.sortOrder === SortOrder.Asc ? SortOrder.Desc : SortOrder.Asc;
      } else {
        state.sortField = action.payload;
        state.sortOrder = SortOrder.Asc;
      }
      state.currentPage = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWinners.pending, (state, action) => {
        state.isLoading = true;
        state.latestFetchId = action.meta.requestId;
      })
      .addCase(fetchWinners.fulfilled, (state, action) => {
        if (action.meta.requestId !== state.latestFetchId) return;
        state.isLoading = false;
        state.winners = action.payload.data;
        state.totalCount = action.payload.totalCount;
        state.carsById = action.payload.carsById;
      })
      .addCase(fetchWinners.rejected, (state, action) => {
        if (action.meta.requestId !== state.latestFetchId) return;
        state.isLoading = false;
      });
  },
});

export const { setWinnersPage, setSortField, setSortOrder, toggleSort } = winnersSlice.actions;

export const selectWinners = (state: RootState): Winner[] => state.winners.winners;
export const selectWinnerCarsById = (state: RootState): Record<number, Car> =>
  state.winners.carsById;
export const selectWinnersTotalCount = (state: RootState): number => state.winners.totalCount;
export const selectWinnersCurrentPage = (state: RootState): number => state.winners.currentPage;
export const selectSortField = (state: RootState): SortField => state.winners.sortField;
export const selectSortOrder = (state: RootState): SortOrder => state.winners.sortOrder;
export const selectWinnersIsLoading = (state: RootState): boolean => state.winners.isLoading;
export const selectWinnersTotalPages = (state: RootState): number =>
  Math.max(1, Math.ceil(state.winners.totalCount / PAGE_SIZE_WINNERS));

export default winnersSlice.reducer;
