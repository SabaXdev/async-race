import type { Car } from '../../types/car.types';
import { CarControls } from './CarControls';
import { CarIcon } from '../shared/CarIcon';
import { useCarAnimation } from '../../hooks/useCarAnimation';
import { useAppSelector } from '../../store/store';
import { selectCarStatus, selectCarDuration } from '../../store/race.slice';
import { CarRaceStatus } from '../../enums/carRaceStatus.enum';

interface CarTrackProps {
  car: Car;
}

export function CarTrack({ car }: CarTrackProps) {
  const carStatus = useAppSelector(selectCarStatus(car.id));
  const duration = useAppSelector(selectCarDuration(car.id));
  const animationStyle = useCarAnimation(car.id, duration);
  const isBroken = carStatus === CarRaceStatus.Broken;

  return (
    <div className={`car-track${isBroken ? ' car-track--broken' : ''}`}>
      <CarControls carId={car.id} />
      <div className="car-track__lane">
        <div className="car-track__info">
          <span className="car-track__name">{car.name}</span>
          {isBroken && <span className="car-track__broken">Engine failed</span>}
        </div>
        <div className="car-track__road">
          <div className="car-track__car" style={animationStyle}>
            <CarIcon color={car.color} />
          </div>
          <div className="car-track__finish" aria-hidden="true">
            🏁
          </div>
        </div>
      </div>
    </div>
  );
}
