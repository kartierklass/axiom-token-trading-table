'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { formatPrice, formatPercent, formatVolume } from '@/shared/utils/formatters';
import type { Token } from '../types/token.types';

interface TokenDetailsModalProps {
  token: Token | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function getCategoryLabel(category: Token['category']): string {
  switch (category) {
    case 'newPairs':
      return 'New Pairs';
    case 'finalStretch':
      return 'Final Stretch';
    case 'migrated':
      return 'Migrated';
    default:
      return 'Unknown';
  }
}

export function TokenDetailsModal({ token, open, onOpenChange }: TokenDetailsModalProps) {
  const [imageError, setImageError] = useState(false);

  if (!token) {
    return null;
  }

  const price = typeof token.price === 'number' && isFinite(token.price) ? token.price : 0;
  const volume = typeof token.volume24h === 'number' && isFinite(token.volume24h) ? token.volume24h : 0;
  const mockMarketCap = token.marketCap || price * volume * 0.1;
  const mockLiquidity = volume * 0.05;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3">
            {token.iconUrl && !imageError ? (
              <div className="relative h-10 w-10 rounded-full ring-1 ring-gray-200 dark:ring-gray-700 overflow-hidden flex-shrink-0">
                <Image
                  src={token.iconUrl}
                  alt={token.name}
                  fill
                  className="rounded-full object-cover"
                  onError={() => setImageError(true)}
                  unoptimized
                  sizes="40px"
                />
              </div>
            ) : (
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                {(token.symbol && token.symbol.charAt(0)) || '?'}
              </div>
            )}
            <div>
              <DialogTitle className="text-xl">{token.name}</DialogTitle>
              <DialogDescription className="text-base">
                {token.symbol} • {getCategoryLabel(token.category)}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Key Statistics
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Current Price</p>
                <p className="text-lg font-semibold">{formatPrice(token.price)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">24h Change</p>
                <p
                  className={`text-lg font-semibold ${
                    token.change24hPercent >= 0 ? 'text-green-500' : 'text-red-500'
                  }`}
                >
                  {formatPercent(token.change24hPercent)}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">24h Volume</p>
                <p className="text-lg font-semibold">{formatVolume(token.volume24h)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Market Cap (mock)</p>
                <p className="text-lg font-semibold">{formatVolume(mockMarketCap)}</p>
              </div>
            </div>
          </div>

          <div className="space-y-3 border-t pt-4">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Additional Information
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500 dark:text-gray-400">Liquidity (mock)</span>
                <span className="text-sm font-medium">{formatVolume(mockLiquidity)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500 dark:text-gray-400">Category</span>
                <span className="text-sm font-medium">{getCategoryLabel(token.category)}</span>
              </div>
            </div>
          </div>

          <div className="space-y-2 border-t pt-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              This is a mock details view for the Axiom Pulse clone. In a real implementation,
              this modal would fetch additional token data such as historical charts, trading pairs,
              contract addresses, and more detailed metrics.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
