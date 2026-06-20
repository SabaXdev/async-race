import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/store';
import {
  selectCars,
  selectCurrentPage,
  selectTotalCars,
  selectTotalPages,
  setCurrentPage,
  fetchCars,
} from '../../store/garage.slice';
import { selectRaceStatus } from '../../store/race.slice';
import { RaceStatus } from '../../enums/raceStatus.enum';
import { CarTrack } from './CarTrack';
import { CarForm } from './CarForm';
import { RaceControls } from './RaceControls';
import { WinnerBanner } from './WinnerBanner';
import { Pagination } from '../shared/Pagination';

export function GarageView() {
  const dispatch = useAppDispatch();
  const cars = useAppSelector(selectCars);
  const totalCars = useAppSelector(selectTotalCars);
  const currentPage = useAppSelector(selectCurrentPage);
  const totalPages = useAppSelector(selectTotalPages);
  const raceStatus = useAppSelector(selectRaceStatus);
  const isRacing = raceStatus === RaceStatus.Running;

  useEffect(() => {
    void dispatch(fetchCars(currentPage));
  }, [dispatch, currentPage]);

  const handlePageChange = (page: number) => {
    dispatch(setCurrentPage(page));
  };

  return (
    <main className="view garage-view">
      <h1 className="view__title">Garage ({totalCars})</h1>

      <CarForm />
      <RaceControls />

      <section className="garage-section">
        <p className="garage-section__page">Page #{currentPage}</p>

        {cars.length === 0 ? (
          <p className="garage-section__empty">No cars in the garage yet. Create some!</p>
        ) : (
          <ul className="car-list">
            {cars.map((car) => (
              <li key={car.id} className="car-list__item">
                <CarTrack car={car} />
              </li>
            ))}
          </ul>
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          disabled={isRacing}
        />
      </section>

      <WinnerBanner />
    </main>
  );
}
