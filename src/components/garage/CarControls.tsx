import { useAppDispatch, useAppSelector } from '../../store/store';
import { selectCarStatus, selectRaceStatus } from '../../store/race.slice';
import { startCarEngine, stopCarEngine, driveMode } from '../../store/race.thunks';
import { setSelectedCarId, deleteCar } from '../../store/garage.slice';
import { CarRaceStatus } from '../../enums/carRaceStatus.enum';
import { RaceStatus } from '../../enums/raceStatus.enum';

interface CarControlsProps {
  carId: number;
}

const START_DISABLED_STATUSES = [
  CarRaceStatus.Starting,
  CarRaceStatus.Running,
  CarRaceStatus.Stopping,
  CarRaceStatus.Broken,
  CarRaceStatus.Finished,
] as CarRaceStatus[];

const STOP_DISABLED_STATUSES = [CarRaceStatus.Idle, CarRaceStatus.Stopping] as CarRaceStatus[];

export function CarControls({ carId }: CarControlsProps) {
  const dispatch = useAppDispatch();
  const carStatus = useAppSelector(selectCarStatus(carId));
  const raceStatus = useAppSelector(selectRaceStatus);
  const isRacing = raceStatus === RaceStatus.Running;

  const isStartDisabled = START_DISABLED_STATUSES.includes(carStatus);
  const isStopDisabled = STOP_DISABLED_STATUSES.includes(carStatus);

  const handleStart = async () => {
    await dispatch(startCarEngine(carId));
    await dispatch(driveMode(carId));
  };

  const handleStop = () => {
    void dispatch(stopCarEngine(carId));
  };

  const handleSelect = () => {
    dispatch(setSelectedCarId(carId));
  };

  const handleDelete = () => {
    void dispatch(deleteCar(carId));
  };

  return (
    <div className="car-controls">
      <div className="car-controls__engine">
        <button
          className="btn btn--start"
          onClick={() => void handleStart()}
          disabled={isStartDisabled}
          aria-label="Start engine"
        >
          A
        </button>
        <button
          className="btn btn--stop"
          onClick={handleStop}
          disabled={isStopDisabled}
          aria-label="Stop engine"
        >
          B
        </button>
      </div>
      <div className="car-controls__manage">
        <button
          className="btn btn--secondary"
          onClick={handleSelect}
          disabled={isRacing}
          aria-label="Select car"
        >
          Select
        </button>
        <button
          className="btn btn--danger"
          onClick={handleDelete}
          disabled={isRacing}
          aria-label="Remove car"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
