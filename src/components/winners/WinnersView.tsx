import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/store';
import {
  fetchWinners,
  setWinnersPage,
  selectWinnersTotalCount,
  selectWinnersCurrentPage,
  selectWinnersTotalPages,
  selectSortField,
  selectSortOrder,
} from '../../store/winners.slice';
import { WinnersTable } from './WinnersTable';
import { Pagination } from '../shared/Pagination';

export function WinnersView() {
  const dispatch = useAppDispatch();
  const totalCount = useAppSelector(selectWinnersTotalCount);
  const currentPage = useAppSelector(selectWinnersCurrentPage);
  const totalPages = useAppSelector(selectWinnersTotalPages);
  const sortField = useAppSelector(selectSortField);
  const sortOrder = useAppSelector(selectSortOrder);

  useEffect(() => {
    void dispatch(fetchWinners());
  }, [dispatch, currentPage, sortField, sortOrder]);

  const handlePageChange = (page: number) => {
    dispatch(setWinnersPage(page));
  };

  return (
    <main className="view winners-view">
      <h1 className="view__title">Winners ({totalCount})</h1>

      {totalCount === 0 ? (
        <p className="winners-view__empty">No winners yet. Run a race!</p>
      ) : (
        <WinnersTable />
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </main>
  );
}
