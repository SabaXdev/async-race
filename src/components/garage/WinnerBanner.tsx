import { createPortal } from 'react-dom';
import { useAppDispatch, useAppSelector } from '../../store/store';
import { selectWinnerId, selectWinnerTime } from '../../store/race.slice';
import { selectCars } from '../../store/garage.slice';
import { dismissWinnerBanner } from '../../store/race.thunks';

export function WinnerBanner() {
  const dispatch = useAppDispatch();
  const winnerId = useAppSelector(selectWinnerId);
  const winnerTime = useAppSelector(selectWinnerTime);
  const cars = useAppSelector(selectCars);

  if (winnerId == null) return null;

  const winnerCar = cars.find((c) => c.id === winnerId);
  const winnerName = winnerCar?.name ?? 'Unknown';

  const handleClose = () => {
    dispatch(dismissWinnerBanner());
  };

  return createPortal(
    <div className="winner-banner-overlay" role="dialog" aria-modal="true" aria-label="Race winner">
      <div className="winner-banner">
        <p className="winner-banner__title">Winner!</p>
        <p className="winner-banner__name">{winnerName}</p>
        {winnerTime != null && (
          <p className="winner-banner__time">{winnerTime.toFixed(2)}s</p>
        )}
        <button className="btn btn--primary" onClick={handleClose}>
          Close
        </button>
      </div>
    </div>,
    document.body,
  );
}
