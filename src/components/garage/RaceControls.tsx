import { useAppDispatch, useAppSelector } from '../../store/store';
import { selectCars, generateRandomCars } from '../../store/garage.slice';
import { selectIsAnyCarActive, selectRaceStatus } from '../../store/race.slice';
import { startRace, resetRace } from '../../store/race.thunks';
import { RaceStatus } from '../../enums/raceStatus.enum';

export function RaceControls() {
  const dispatch = useAppDispatch();
  const cars = useAppSelector(selectCars);
  const isAnyCarActive = useAppSelector(selectIsAnyCarActive);
  const raceStatus = useAppSelector(selectRaceStatus);

  const isRaceDisabled = isAnyCarActive || cars.length === 0;
  const isResetDisabled = raceStatus === RaceStatus.Idle;

  const handleRace = () => {
    void dispatch(startRace(cars));
  };

  const handleReset = () => {
    void dispatch(resetRace(cars));
  };

  const handleGenerate = () => {
    void dispatch(generateRandomCars());
  };

  return (
    <div className="race-controls">
      <button className="btn btn--primary" onClick={handleRace} disabled={isRaceDisabled}>
        Race
      </button>
      <button className="btn btn--secondary" onClick={handleReset} disabled={isResetDisabled}>
        Reset
      </button>
      <button className="btn btn--ghost" onClick={handleGenerate}>
        Generate 100
      </button>
    </div>
  );
}
