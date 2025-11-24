'use client';

import React from 'react';
import { PriceCell } from './PriceCell';
import { ChangePercentCell } from './ChangePercentCell';
import { VolumeCell } from './VolumeCell';
import { ActionsCell } from './ActionsCell';
import { TokenNameCell } from './TokenNameCell';
import { RiskBadge } from './RiskBadge';
import type { Token } from '../types/token.types';

export interface TokenTableRowProps {
  token: Token;
  isHighlighted?: boolean;
  displayMode?: 'compact' | 'expanded';
  onShowDetails?: (token: Token) => void;
  isSelected?: boolean;
}

function TokenTableRowComponent({
  token,
  isHighlighted,
  displayMode = 'expanded',
  onShowDetails,
  isSelected = false,
}: TokenTableRowProps) {
  const isCompact = displayMode === 'compact';
  const cellPadding = isCompact
    ? 'px-3 sm:px-4 md:px-6 py-2 sm:py-2.5'
    : 'px-3 sm:px-4 md:px-6 py-3 sm:py-4';
  const iconSize = isCompact ? 'h-4 w-4 sm:h-5 sm:w-5' : 'h-5 w-5 sm:h-6 sm:w-6';
  const nameFontSize = isCompact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base';
  const symbolFontSize = isCompact ? 'text-xs' : 'text-xs sm:text-sm';

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTableRowElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (onShowDetails) {
        onShowDetails(token);
      }
    }
  };

  const isSelectedStyles = isSelected
    ? 'bg-emerald-50/40 dark:bg-emerald-900/20 ring-1 ring-emerald-300/50 dark:ring-emerald-500/30'
    : '';

  return (
    <tr
      tabIndex={0}
      role="row"
      aria-label={`Token ${token.name} (${token.symbol})`}
      aria-selected={isSelected}
      onKeyDown={handleKeyDown}
      className={`border-b border-gray-100 dark:border-gray-800 transition-colors duration-150 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:z-10 ${isSelectedStyles} ${
        isHighlighted
          ? 'bg-blue-50 dark:bg-blue-950/20'
          : isSelected
            ? ''
            : 'hover:bg-gray-50 dark:hover:bg-gray-800/20'
      }`}
    >
      <td className={`${cellPadding} text-left`}>
        <TokenNameCell
          token={token}
          iconSize={iconSize}
          nameFontSize={nameFontSize}
          symbolFontSize={symbolFontSize}
        />
      </td>
      <td className={`${cellPadding} text-center`}>
        <RiskBadge risk={token.risk} compact={isCompact} />
      </td>
      <td className={`${cellPadding} text-right`}>
        <PriceCell price={token.price} />
      </td>
      <td className={`${cellPadding} text-right`}>
        <ChangePercentCell changePercent={token.change24hPercent} />
      </td>
      <td className={`${cellPadding} text-right`}>
        <VolumeCell volume={token.volume24h} />
      </td>
      <td className={`${cellPadding} text-left`}>
        <ActionsCell token={token} onShowDetails={onShowDetails || (() => {})} />
      </td>
    </tr>
  );
}

export const TokenTableRow = React.memo(TokenTableRowComponent);

TokenTableRow.displayName = 'TokenTableRow';
