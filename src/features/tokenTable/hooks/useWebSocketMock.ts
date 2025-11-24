import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import type { TokenTab, Token } from '../types/token.types';

const MIN_PRICE = 0.0001;

export function useWebSocketMock(
  tab: TokenTab,
  onTick?: (timestamp: number) => void
): void {
  const queryClient = useQueryClient();

  useEffect(() => {
    const getRandomInterval = () => 1000 + Math.random() * 1000;

    const updatePrices = () => {
      queryClient.setQueryData<Token[]>(['tokens', tab], (oldData) => {
        if (!oldData || oldData.length === 0) {
          return oldData;
        }

        const updatedData = oldData.map((token) => {
          if (typeof token.price !== 'number' || isNaN(token.price) || !isFinite(token.price)) {
            return token;
          }

          const changePercent = (Math.random() - 0.5) * 0.1;
          const newPrice = token.price * (1 + changePercent);

          const clampedPrice = Math.max(newPrice, MIN_PRICE);

          return {
            ...token,
            price: clampedPrice,
          };
        });

        if (onTick) {
          onTick(Date.now());
        }

        return updatedData;
      });
    };

    const intervalId = setInterval(updatePrices, getRandomInterval());

    return () => {
      clearInterval(intervalId);
    };
  }, [queryClient, tab, onTick]);
}
