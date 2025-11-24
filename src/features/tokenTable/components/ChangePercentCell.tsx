'use client';

import React, { useState, useEffect, useRef } from 'react';
import { formatPercent } from '@/shared/utils/formatters';

interface ChangePercentCellProps {
  changePercent: number;
}

type Direction = 'up' | 'down' | 'none';

function ChangePercentCellComponent({ changePercent }: ChangePercentCellProps) {
  const [direction, setDirection] = useState<Direction>('none');
  const previousChangePercentRef = useRef<number | null>(null);
  const isInitializedRef = useRef(false);

  useEffect(() => {
    if (!isInitializedRef.current) {
      previousChangePercentRef.current = changePercent;
      isInitializedRef.current = true;
      return;
    }

    const previousChangePercent = previousChangePercentRef.current;
    if (previousChangePercent !== null) {
      if (changePercent > previousChangePercent) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setDirection('up');
      } else if (changePercent < previousChangePercent) {
        setDirection('down');
      }

      previousChangePercentRef.current = changePercent;

      const timer = setTimeout(() => {
        setDirection('none');
      }, 700);

      return () => {
        clearTimeout(timer);
      };
    }
  }, [changePercent]);

  const getColorClass = (): string => {
    const isPositive = changePercent >= 0;

    if (direction === 'up') {
      return 'text-emerald-500 dark:text-emerald-400';
    }
    if (direction === 'down') {
      return 'text-red-500 dark:text-red-400';
    }

    return isPositive
      ? 'text-green-600 dark:text-green-400'
      : 'text-red-600 dark:text-red-400';
  };

  return (
    <div className={`font-medium transition-colors duration-500 ${getColorClass()}`}>
      {formatPercent(changePercent)}
    </div>
  );
}

export const ChangePercentCell = React.memo(ChangePercentCellComponent);
