'use client';

import type { Token } from '../types/token.types';

interface ActionsCellProps {
  token: Token;
  onShowDetails: (token: Token) => void;
}

export function ActionsCell({ token, onShowDetails }: ActionsCellProps) {
  const handleTradeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Trade clicked for token:', token.id);
  };

  const handleDetailsClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onShowDetails(token);
  };

  return (
    <div className="flex gap-2 sm:gap-2.5">
      <button
        type="button"
        aria-label={`Trade ${token.name} (${token.symbol})`}
        className="px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-md transition-all duration-150 touch-manipulation active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        onClick={handleTradeClick}
      >
        Trade
      </button>
      <button
        type="button"
        aria-label={`View details for ${token.name} (${token.symbol})`}
        className="px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800/30 rounded-md transition-all duration-150 touch-manipulation active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        onClick={handleDetailsClick}
      >
        Details
      </button>
    </div>
  );
}
