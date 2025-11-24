'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { ColumnTooltip } from '@/shared/components/ui/column-tooltip';
import type { Token } from '../types/token.types';

interface TokenNameCellProps {
  token: Token;
  iconSize: string;
  nameFontSize: string;
  symbolFontSize: string;
}

export function TokenNameCell({
  token,
  iconSize,
  nameFontSize,
  symbolFontSize,
}: TokenNameCellProps) {
  const hasTags = token.tags && token.tags.length > 0;
  const [imageError, setImageError] = useState(false);

  return (
    <div className="flex items-center gap-3 min-w-0">
      {token.iconUrl && !imageError ? (
        <div className={`relative flex-shrink-0 ${iconSize} rounded-full ring-1 ring-gray-200 dark:ring-gray-700 overflow-hidden`}>
          <Image
            src={token.iconUrl}
            alt={token.name}
            fill
            className="rounded-full object-cover"
            onError={() => setImageError(true)}
            unoptimized
            sizes="(max-width: 640px) 20px, 24px"
          />
        </div>
      ) : (
        <div
          className={`${iconSize} rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
        >
          {(token.symbol && token.symbol.charAt(0)) || '?'}
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="min-w-0">
            <div
              className={`font-semibold ${nameFontSize} text-gray-900 dark:text-gray-50 truncate`}
            >
              {token.name}
            </div>
            <div className={`${symbolFontSize} text-gray-500 dark:text-gray-400 font-medium`}>
              {token.symbol}
            </div>
          </div>

          {hasTags && (
            <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
              {token.tags!.slice(0, 3).map((tag, index) => (
                <ColumnTooltip
                  key={`${tag}-${index}`}
                  label={tag}
                  description="Axiom category tag"
                >
                  <Badge
                    variant="secondary"
                    className="text-xs px-2 py-0.5 h-auto font-normal bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  >
                    {tag}
                  </Badge>
                </ColumnTooltip>
              ))}
              {token.tags!.length > 3 && (
                <Badge
                  variant="secondary"
                  className="text-xs px-2 py-0.5 h-auto font-normal bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-500 border border-gray-200 dark:border-gray-700"
                >
                  +{token.tags!.length - 3}
                </Badge>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
