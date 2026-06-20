import { useCallback } from 'react';
import { Navigate, Route, Routes, useBeforeUnload } from 'react-router-dom';
import { useAppSelector } from './store/store';
import { selectRaceStatus } from './store/race.slice';
import { RaceStatus } from './enums/raceStatus.enum';
import { Navigation } from './components/shared/Navigation';
import { GarageView } from './components/garage/GarageView';
import { WinnersView } from './components/winners/WinnersView';

export function App() {
  const raceStatus = useAppSelector(selectRaceStatus);

  useBeforeUnload(
    useCallback(
      (e) => {
        if (raceStatus === RaceStatus.Running) {
          e.preventDefault();
        }
      },
      [raceStatus],
    ),
  );

  return (
    <div className="app">
      <Navigation />
      <Routes>
        <Route path="/" element={<Navigate to="/garage" replace />} />
        <Route path="/garage" element={<GarageView />} />
        <Route path="/winners" element={<WinnersView />} />
      </Routes>
    </div>
  );
}
