import type { Winner } from '../../types/winner.types';
import type { Car } from '../../types/car.types';
import { CarIcon } from '../shared/CarIcon';

interface WinnersTableRowProps {
  winner: Winner;
  car: Car | undefined;
  index: number;
}

export function WinnersTableRow({ winner, car, index }: WinnersTableRowProps) {
  return (
    <tr className="winners-row">
      <td className="winners-row__num">{index}</td>
      <td className="winners-row__icon">
        <CarIcon color={car?.color ?? '#888'} width={48} />
      </td>
      <td className="winners-row__name">{car?.name ?? `Car #${winner.id}`}</td>
      <td className="winners-row__wins">{winner.wins}</td>
      <td className="winners-row__time">{winner.time.toFixed(2)}s</td>
    </tr>
  );
}
