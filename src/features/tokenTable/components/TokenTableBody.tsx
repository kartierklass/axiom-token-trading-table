'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { useAppSelector } from '@/store/hooks';
import {
  selectSort,
  selectDisplayMode,
  selectSearchQuery,
  selectHideLowVolume,
} from '../store/tokenTableSlice';
import { TokenTableRow } from './TokenTableRow';
import { TableSkeleton } from '@/shared/components/loading/TableSkeleton';
import { ErrorMessage } from '@/shared/components/ErrorMessage';
import { sortTokens } from '../utils/sortTokens';
import { filterTokensBySearch, filterTokensByVolume } from '../utils/filterTokens';
import type { Token } from '../types/token.types';

interface TokenTableBodyProps {
  tokens: Token[] | undefined;
  isLoading: boolean;
  hasError?: boolean;
  errorMessage?: string;
  onShowDetails?: (token: Token) => void;
  selectedTokenId?: string | null;
}

export function TokenTableBody({
  tokens,
  isLoading,
  hasError = false,
  errorMessage,
  onShowDetails,
  selectedTokenId,
}: TokenTableBodyProps) {
  const { sortColumn, sortDirection } = useAppSelector(selectSort);
  const displayMode = useAppSelector(selectDisplayMode);
  const searchQuery = useAppSelector(selectSearchQuery);
  const hideLowVolume = useAppSelector(selectHideLowVolume);

  const [visibleCount, setVisibleCount] = useState<number>(10);
  
  const prevTokenIdsRef = useRef<string>('');

  const filteredTokens = useMemo<Token[]>(() => {
    if (!tokens || tokens.length === 0) {
      return [];
    }
    let result = filterTokensBySearch(tokens, searchQuery);
    result = filterTokensByVolume(result, hideLowVolume);
    return result;
  }, [tokens, searchQuery, hideLowVolume]);

  const sortedTokens = useMemo<Token[]>(() => {
    if (!filteredTokens || filteredTokens.length === 0) {
      return [];
    }
    return sortTokens(filteredTokens, sortColumn, sortDirection);
  }, [filteredTokens, sortColumn, sortDirection]);

  const tokenIdsString = useMemo(() => {
    if (!tokens || tokens.length === 0) {
      return '';
    }
    return tokens.map((t) => t.id).join(',');
  }, [tokens]);

  const sortedTokensLength = sortedTokens.length;

  const sortedTokensLengthRef = useRef<number>(0);
  sortedTokensLengthRef.current = sortedTokensLength;

  useEffect(() => {
    const tokensChanged = prevTokenIdsRef.current !== tokenIdsString;
    
    if (tokensChanged) {
      prevTokenIdsRef.current = tokenIdsString;
    }

    if (tokens && tokens.length > 0) {
      const initialCount = Math.min(10, tokens.length);
      
      if (tokensChanged) {
        setVisibleCount(initialCount);
      }
      
      const interval = setInterval(() => {
        setVisibleCount((prev) => {
          const currentTotal = sortedTokensLengthRef.current;
          if (prev >= currentTotal) {
            return currentTotal;
          }
          return Math.min(prev + 2, currentTotal);
        });
      }, 120);

      return () => {
        clearInterval(interval);
      };
    } else {
      setVisibleCount(10);
      prevTokenIdsRef.current = '';
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tokenIdsString, sortedTokensLength]);

  if (hasError) {
    return (
      <tbody>
        <tr>
          <td colSpan={6} className="px-4 py-8 text-center">
            <ErrorMessage
              message={errorMessage || 'Failed to load tokens. Please try again.'}
            />
          </td>
        </tr>
      </tbody>
    );
  }

  if (isLoading && (!tokens || tokens.length === 0)) {
    return (
      <tbody>
        <TableSkeleton rows={8} />
      </tbody>
    );
  }

  if (!sortedTokens || sortedTokens.length === 0) {
    const hasSearchQuery = searchQuery.trim().length > 0;
    const hasActiveFilters = hasSearchQuery || hideLowVolume;
    
    return (
      <tbody>
        <tr>
          <td colSpan={6} className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">
            {hasActiveFilters
              ? 'No tokens match your current filters.'
              : 'No tokens found'}
          </td>
        </tr>
      </tbody>
    );
  }

  const visibleTokens = sortedTokens.slice(0, visibleCount);

  return (
    <tbody>
      {visibleTokens.map((token) => (
        <TokenTableRow
          key={token.id}
          token={token}
          displayMode={displayMode}
          onShowDetails={onShowDetails}
          isSelected={selectedTokenId === token.id}
        />
      ))}
    </tbody>
  );
}
