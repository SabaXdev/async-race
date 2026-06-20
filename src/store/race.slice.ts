import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { CarRaceStatus } from '../enums/carRaceStatus.enum';
import { RaceStatus } from '../enums/raceStatus.enum';
import type { RootState } from './store';

interface RaceState {
  status: RaceStatus;
  raceStartTime: number | null;
  carStatuses: Record<number, CarRaceStatus>;
  carDurations: Record<number, number>;
  winnerId: number | null;
  winnerTime: number | null;
}

const initialState: RaceState = {
  status: RaceStatus.Idle,
  raceStartTime: null,
  carStatuses: {},
  carDurations: {},
  winnerId: null,
  winnerTime: null,
};

const ACTIVE_STATUSES = new Set<CarRaceStatus>([
  CarRaceStatus.Starting,
  CarRaceStatus.Running,
  CarRaceStatus.Stopping,
]);

const raceSlice = createSlice({
  name: 'race',
  initialState,
  reducers: {
    setRaceStatus(state, action: PayloadAction<RaceStatus>) {
      state.status = action.payload;
    },
    setRaceStartTime(state, action: PayloadAction<number | null>) {
      state.raceStartTime = action.payload;
    },
    setCarStatus(state, action: PayloadAction<{ carId: number; status: CarRaceStatus }>) {
      state.carStatuses[action.payload.carId] = action.payload.status;
    },
    setCarDuration(state, action: PayloadAction<{ carId: number; duration: number }>) {
      state.carDurations[action.payload.carId] = action.payload.duration;
    },
    markCarFinished(state, action: PayloadAction<{ carId: number; finishTime: number }>) {
      const { carId, finishTime } = action.payload;
      state.carStatuses[carId] = CarRaceStatus.Finished;
      if (state.winnerId === null) {
        state.winnerId = carId;
        state.winnerTime = finishTime;
      }
    },
    markCarBroken(state, action: PayloadAction<number>) {
      state.carStatuses[action.payload] = CarRaceStatus.Broken;
    },
    clearWinner(state) {
      state.winnerId = null;
      state.winnerTime = null;
    },
    resetRaceState(state) {
      state.status = RaceStatus.Idle;
      state.raceStartTime = null;
      state.winnerId = null;
      state.winnerTime = null;
      state.carStatuses = {};
      state.carDurations = {};
    },
  },
});

export const {
  setRaceStatus,
  setRaceStartTime,
  setCarStatus,
  setCarDuration,
  markCarFinished,
  markCarBroken,
  clearWinner,
  resetRaceState,
} = raceSlice.actions;

export const selectRaceStatus = (state: RootState): RaceStatus => state.race.status;
export const selectCarStatus =
  (carId: number) =>
  (state: RootState): CarRaceStatus =>
    state.race.carStatuses[carId] ?? CarRaceStatus.Idle;
export const selectCarDuration =
  (carId: number) =>
  (state: RootState): number | null =>
    state.race.carDurations[carId] ?? null;
export const selectWinnerId = (state: RootState): number | null => state.race.winnerId;
export const selectWinnerTime = (state: RootState): number | null => state.race.winnerTime;
export const selectRaceStartTime = (state: RootState): number | null => state.race.raceStartTime;
export const selectIsAnyCarActive = (state: RootState): boolean =>
  Object.values(state.race.carStatuses).some((s) => ACTIVE_STATUSES.has(s));

export default raceSlice.reducer;
