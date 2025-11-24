import { useMemo } from 'react';
import { useAppSelector } from '@/store/hooks';
import { useTokenData } from './useTokenData';
import { sortTokens } from '../utils/sortTokens';
import { filterTokens } from '../utils/filterTokens';
import type { Token } from '../types/token.types';

export function useTokenTable() {
  const { activeTab, sortColumn, sortDirection, filters } = useAppSelector(
    (state) => state.tokenTable
  );

  const { data: tokens = [], isLoading, error } = useTokenData(activeTab);

  const processedTokens = useMemo<Token[]>(() => {
    let result = tokens;
    result = filterTokens(result, filters);
    result = sortTokens(result, sortColumn, sortDirection);
    return result;
  }, [tokens, filters, sortColumn, sortDirection]);

  return {
    tokens: processedTokens,
    isLoading,
    error,
    activeTab,
  };
}
