import { useAppDispatch, useAppSelector } from '../../store/store';
import {
  selectWinners,
  selectSortField,
  selectSortOrder,
  selectWinnerCarsById,
  selectWinnersCurrentPage,
  toggleSort,
} from '../../store/winners.slice';
import { WinnersTableRow } from './WinnersTableRow';
import { SortField } from '../../enums/sortField.enum';
import { SortOrder } from '../../enums/sortOrder.enum';
import { PAGE_SIZE_WINNERS } from '../../constants/api.constants';

function SortIndicator({
  field,
  activeField,
  order,
}: {
  field: SortField;
  activeField: SortField;
  order: SortOrder;
}) {
  if (field !== activeField)
    return <span className="sort-indicator sort-indicator--inactive">↕</span>;
  return <span className="sort-indicator">{order === SortOrder.Asc ? '↑' : '↓'}</span>;
}

export function WinnersTable() {
  const dispatch = useAppDispatch();
  const winners = useAppSelector(selectWinners);
  const carsById = useAppSelector(selectWinnerCarsById);
  const sortField = useAppSelector(selectSortField);
  const sortOrder = useAppSelector(selectSortOrder);
  const currentPage = useAppSelector(selectWinnersCurrentPage);

  const baseIndex = (currentPage - 1) * PAGE_SIZE_WINNERS + 1;

  return (
    <table className="winners-table">
      <thead>
        <tr>
          <th className="winners-table__th">№</th>
          <th className="winners-table__th">Car</th>
          <th className="winners-table__th">Name</th>
          <th
            className="winners-table__th winners-table__th--sortable"
            onClick={() => dispatch(toggleSort(SortField.Wins))}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter') dispatch(toggleSort(SortField.Wins));
            }}
            aria-sort={
              sortField === SortField.Wins
                ? sortOrder === SortOrder.Asc
                  ? 'ascending'
                  : 'descending'
                : 'none'
            }
          >
            Wins <SortIndicator field={SortField.Wins} activeField={sortField} order={sortOrder} />
          </th>
          <th
            className="winners-table__th winners-table__th--sortable"
            onClick={() => dispatch(toggleSort(SortField.Time))}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter') dispatch(toggleSort(SortField.Time));
            }}
            aria-sort={
              sortField === SortField.Time
                ? sortOrder === SortOrder.Asc
                  ? 'ascending'
                  : 'descending'
                : 'none'
            }
          >
            Best Time{' '}
            <SortIndicator field={SortField.Time} activeField={sortField} order={sortOrder} />
          </th>
        </tr>
      </thead>
      <tbody>
        {winners.map((winner, i) => (
          <WinnersTableRow
            key={winner.id}
            winner={winner}
            car={carsById[winner.id]}
            index={baseIndex + i}
          />
        ))}
      </tbody>
    </table>
  );
}
