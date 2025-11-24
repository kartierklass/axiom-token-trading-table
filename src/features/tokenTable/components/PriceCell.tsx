'use client';

import React, { useState, useEffect, useRef } from 'react';
import { formatPrice } from '@/shared/utils/formatters';

interface PriceCellProps {
  price: number;
}

type Direction = 'up' | 'down' | 'none';

function PriceCellComponent({ price }: PriceCellProps) {
  const [direction, setDirection] = useState<Direction>('none');
  const previousPriceRef = useRef<number | null>(null);
  const isInitializedRef = useRef(false);

  useEffect(() => {
    if (!isInitializedRef.current) {
      previousPriceRef.current = price;
      isInitializedRef.current = true;
      return;
    }

    const previousPrice = previousPriceRef.current;
    if (previousPrice !== null) {
      if (price > previousPrice) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setDirection('up');
      } else if (price < previousPrice) {
        setDirection('down');
      }

      previousPriceRef.current = price;

      const timer = setTimeout(() => {
        setDirection('none');
      }, 700);

      return () => {
        clearTimeout(timer);
      };
    }
  }, [price]);

  const getColorClass = (): string => {
    switch (direction) {
      case 'up':
        return 'text-emerald-500 dark:text-emerald-400';
      case 'down':
        return 'text-red-500 dark:text-red-400';
      case 'none':
      default:
        return 'text-gray-900 dark:text-gray-100';
    }
  };

  return (
    <div className={`font-medium transition-colors duration-500 ${getColorClass()}`}>
      {formatPrice(price)}
    </div>
  );
}

export const PriceCell = React.memo(PriceCellComponent);
