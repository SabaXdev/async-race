import { NavLink } from 'react-router-dom';
import { useAppSelector } from '../../store/store';
import { selectRaceStatus } from '../../store/race.slice';
import { RaceStatus } from '../../enums/raceStatus.enum';

export function Navigation() {
  const raceStatus = useAppSelector(selectRaceStatus);
  const isRacing = raceStatus === RaceStatus.Running;

  return (
    <nav className="nav">
      <span className="nav__logo">Async Race</span>
      <div className="nav__links">
        <NavLink
          to="/garage"
          className={({ isActive }) =>
            `nav__link${isActive ? ' nav__link--active' : ''}${isRacing ? ' nav__link--disabled' : ''}`
          }
          aria-disabled={isRacing}
          onClick={(e) => {
            if (isRacing) e.preventDefault();
          }}
        >
          Garage
        </NavLink>
        <NavLink
          to="/winners"
          className={({ isActive }) =>
            `nav__link${isActive ? ' nav__link--active' : ''}${isRacing ? ' nav__link--disabled' : ''}`
          }
          aria-disabled={isRacing}
          onClick={(e) => {
            if (isRacing) e.preventDefault();
          }}
        >
          Winners
        </NavLink>
      </div>
    </nav>
  );
}
