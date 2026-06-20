import { createAsyncThunk } from '@reduxjs/toolkit';
import type { AppDispatch, RootState } from './store';
import {
  setCarStatus,
  setCarDuration,
  setRaceStatus,
  setRaceStartTime,
  markCarFinished,
  markCarBroken,
  clearWinner,
  resetRaceState,
  selectRaceStatus,
  selectRaceStartTime,
  selectCarStatus,
  selectWinnerId,
} from './race.slice';
import { upsertWinner } from './winners.slice';
import * as engineApi from '../api/engine.api';
import type { EngineResponse } from '../types/engine.types';
import type { Car } from '../types/car.types';
import { CarRaceStatus } from '../enums/carRaceStatus.enum';
import { RaceStatus } from '../enums/raceStatus.enum';
import { MS_IN_SECOND } from '../constants/api.constants';

type AppThunk<R = void> = (dispatch: AppDispatch, getState: () => RootState) => R;

export const startCarEngine = createAsyncThunk<EngineResponse, number, { state: RootState }>(
  'race/startCarEngine',
  async (carId, { dispatch, getState }) => {
    dispatch(setCarStatus({ carId, status: CarRaceStatus.Starting }));
    const response = await engineApi.startEngine(carId);
    dispatch(setCarDuration({ carId, duration: response.distance / response.velocity }));
    // Guard: skip if reset cleared this car's status while the request was in flight
    if (selectCarStatus(carId)(getState()) === CarRaceStatus.Starting) {
      dispatch(setCarStatus({ carId, status: CarRaceStatus.Running }));
    }
    return response;
  },
);

export const stopCarEngine = createAsyncThunk<void, number, { state: RootState }>(
  'race/stopCarEngine',
  async (carId, { dispatch }) => {
    engineApi.abortDrive(carId);
    dispatch(setCarStatus({ carId, status: CarRaceStatus.Stopping }));
    try {
      await engineApi.stopEngine(carId);
    } finally {
      dispatch(setCarStatus({ carId, status: CarRaceStatus.Idle }));
    }
  },
);

export function driveMode(carId: number): AppThunk<Promise<void>> {
  return async (dispatch, getState) => {
    try {
      await engineApi.startDrive(carId);
      const raceStartTime = selectRaceStartTime(getState());
      const finishTime = raceStartTime != null ? (Date.now() - raceStartTime) / MS_IN_SECOND : 0;
      dispatch(markCarFinished({ carId, finishTime }));
      if (selectWinnerId(getState()) === carId) {
        void dispatch(upsertWinner({ carId, time: finishTime }));
      }
    } catch (error) {
      if (engineApi.isAbortError(error)) return;
      dispatch(markCarBroken(carId));
    }
  };
}

export function startRace(cars: Car[]): AppThunk<Promise<void>> {
  return async (dispatch, getState) => {
    dispatch(setRaceStatus(RaceStatus.Running));
    dispatch(setRaceStartTime(Date.now()));

    await Promise.allSettled(cars.map((car) => dispatch(startCarEngine(car.id))));

    // Guard: if reset was pressed while engines were starting, abort the drive phase
    if (selectRaceStatus(getState()) !== RaceStatus.Running) return;

    await Promise.allSettled(cars.map((car) => dispatch(driveMode(car.id))));
    dispatch(setRaceStatus(RaceStatus.Finished));
  };
}

export function resetRace(cars: Car[]): AppThunk<Promise<void>> {
  return async (dispatch) => {
    engineApi.abortAllDrives();
    dispatch(resetRaceState());

    await Promise.allSettled(cars.map((car) => dispatch(stopCarEngine(car.id))));
  };
}

export function dismissWinnerBanner(): AppThunk {
  return (dispatch) => {
    engineApi.abortAllDrives();
    dispatch(clearWinner());
  };
}
