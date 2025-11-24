import { useQuery } from '@tanstack/react-query';
import type { TokenTab, Token } from '../types/token.types';
import {
  fetchNewPairsTokens,
  fetchFinalStretchTokens,
  fetchMigratedTokens,
} from '@/shared/utils/mockApi';

export function useTokenData(tab: TokenTab) {
  return useQuery<Token[]>({
    queryKey: ['tokens', tab],
    queryFn: async () => {
      try {
        switch (tab) {
          case 'newPairs':
            return await fetchNewPairsTokens();
          case 'finalStretch':
            return await fetchFinalStretchTokens();
          case 'migrated':
            return await fetchMigratedTokens();
          default:
            return [];
        }
      } catch (error) {
        console.error(`Failed to fetch tokens for tab ${tab}:`, error);
        throw error;
      }
    },
    staleTime: 30 * 1000,
    retry: 1,
  });
}
