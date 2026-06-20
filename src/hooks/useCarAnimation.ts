import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { CarRaceStatus } from '../enums/carRaceStatus.enum';
import { selectCarStatus } from '../store/race.slice';
import { useAppSelector } from '../store/store';

export function useCarAnimation(carId: number, duration: number | null): CSSProperties {
  const status = useAppSelector(selectCarStatus(carId));
  const [animationStyle, setAnimationStyle] = useState<CSSProperties>({});

  useEffect(() => {
    switch (status) {
      case CarRaceStatus.Running:
        setAnimationStyle({
          animationName: 'drive',
          animationDuration: duration != null ? `${duration}ms` : '0ms',
          animationTimingFunction: 'linear',
          animationFillMode: 'forwards',
          animationPlayState: 'running',
          animationIterationCount: 1,
        });
        break;

      case CarRaceStatus.Broken:
      case CarRaceStatus.Stopping:
      case CarRaceStatus.Finished:
        setAnimationStyle((prev) => ({
          ...prev,
          animationPlayState: 'paused',
        }));
        break;

      case CarRaceStatus.Idle:
        setAnimationStyle({});
        break;

      default:
        break;
    }
  }, [status, duration]);

  return animationStyle;
}
