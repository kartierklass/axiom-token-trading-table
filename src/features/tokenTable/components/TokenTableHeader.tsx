'use client';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setSort, selectSort } from '../store/tokenTableSlice';
import { ColumnTooltip } from '@/shared/components/ui/column-tooltip';

interface TokenTableHeaderProps {
  hasScrolled?: boolean;
}

export function TokenTableHeader({ hasScrolled = false }: TokenTableHeaderProps) {
  const dispatch = useAppDispatch();
  const { sortColumn, sortDirection } = useAppSelector(selectSort);

  const columns = [
    { id: 'name', label: 'Token', sortable: false },
    { id: 'risk', label: 'Risk', sortable: false },
    {
      id: 'price',
      label: 'Price',
      sortable: true,
      sortKey: 'price' as const,
      tooltip: {
        label: 'Price',
        description: 'Current token price',
      },
    },
    {
      id: 'change',
      label: '24h Change',
      sortable: true,
      sortKey: 'change24hPercent' as const,
      tooltip: {
        label: '24h Change',
        description: 'Percentage price change in the last 24 hours',
      },
    },
    {
      id: 'volume',
      label: '24h Volume',
      sortable: true,
      sortKey: 'volume24h' as const,
      tooltip: {
        label: '24h Volume',
        description: 'Trading volume in the last 24 hours',
      },
    },
    { id: 'actions', label: 'Actions', sortable: false },
  ];

  const handleSort = (sortKey?: 'price' | 'change24hPercent' | 'volume24h') => {
    if (!sortKey) return;
    dispatch(setSort({ column: sortKey }));
  };

  return (
    <thead
      className={`sticky top-0 z-10 bg-gray-50 dark:bg-gray-900 transition-shadow duration-200 ${
        hasScrolled ? 'shadow-sm' : 'shadow-none'
      }`}
    >
      <tr>
        {columns.map((col) => {
          const isNumeric = col.id === 'price' || col.id === 'change' || col.id === 'volume';
          const isCenter = col.id === 'risk';
          const alignment = isNumeric ? 'text-right' : isCenter ? 'text-center' : 'text-left';

          const isActiveSort = col.sortable && sortColumn === col.sortKey;
          
          const ariaSortValue =
            col.sortable && isActiveSort
              ? sortDirection === 'asc'
                ? 'ascending'
                : 'descending'
              : col.sortable
                ? 'none'
                : undefined;

          const headerContent = (
            <div className={`flex items-center gap-1.5 ${isNumeric ? 'justify-end' : isCenter ? 'justify-center' : ''} group/sort`}>
              <span className="text-gray-600 dark:text-gray-400">{col.label}</span>
              {col.sortable && (
                <span
                  className={`text-xs font-bold transition-opacity duration-200 ${
                    isActiveSort
                      ? 'text-blue-600 dark:text-blue-400 opacity-100'
                      : 'text-gray-400 dark:text-gray-500 opacity-0 group-hover/sort:opacity-40'
                  }`}
                  aria-hidden="true"
                >
                  {isActiveSort
                    ? sortDirection === 'asc'
                      ? '↑'
                      : '↓'
                    : '↕'}
                </span>
              )}
            </div>
          );

          return (
            <th
              key={col.id}
              scope="col"
              onClick={() => col.sortable && handleSort(col.sortKey)}
              className={`px-3 sm:px-4 md:px-6 py-3.5 sm:py-4 ${alignment} text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 border-b border-gray-200 dark:border-gray-800 ${
                col.sortable
                  ? 'cursor-pointer hover:bg-gray-100/50 dark:hover:bg-gray-800/30 transition-colors active:bg-gray-100 dark:active:bg-gray-800/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1'
                  : ''
              }`}
              tabIndex={col.sortable ? 0 : undefined}
              role={col.sortable ? 'columnheader button' : 'columnheader'}
              aria-sort={ariaSortValue}
              onKeyDown={
                col.sortable
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSort(col.sortKey);
                      }
                    }
                  : undefined
              }
            >
              {col.tooltip ? (
                <ColumnTooltip label={col.tooltip.label} description={col.tooltip.description}>
                  {headerContent}
                </ColumnTooltip>
              ) : (
                headerContent
              )}
            </th>
          );
        })}
      </tr>
    </thead>
  );
}
