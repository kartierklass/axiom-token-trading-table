'use client';

import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setSearchQuery, selectSearchQuery } from '../store/tokenTableSlice';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface PulseTopBarProps {
  isLive?: boolean;
}

function StatusPill({ isLive }: { isLive: boolean }) {
  return (
    <div
      className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
        isLive
          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
          : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isLive ? 'bg-emerald-500 animate-pulse' : 'bg-gray-400'
        }`}
      />
      {isLive ? 'Live' : 'Disconnected'}
    </div>
  );
}

function ChainPill() {
  return (
    <button
      className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 transition-colors"
      aria-label="Select chain"
    >
      <div className="h-5 w-5 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold">
        S
      </div>
      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">SOL</span>
    </button>
  );
}

export function PulseTopBar({ isLive = true }: PulseTopBarProps) {
  const searchQuery = useAppSelector(selectSearchQuery);
  const dispatch = useAppDispatch();
  
  const [localSearchValue, setLocalSearchValue] = useState(searchQuery);

  useEffect(() => {
    setLocalSearchValue(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      if (localSearchValue !== searchQuery) {
        dispatch(setSearchQuery(localSearchValue));
      }
    }, 300);

    return () => {
      clearTimeout(debounceTimer);
    };
  }, [localSearchValue, searchQuery, dispatch]);

  const handlePasteCA = async () => {
    if (typeof window === 'undefined' || typeof navigator === 'undefined') {
      return;
    }

    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        console.log('Pasted CA:', text);
        setLocalSearchValue(text);
      } else {
        console.warn('Clipboard API not available');
        if (typeof window !== 'undefined') {
          alert('Clipboard access not available in this browser');
        }
      }
    } catch (error) {
      console.error('Failed to read clipboard:', error);
      if (typeof window !== 'undefined') {
        alert('Failed to read from clipboard. Please ensure clipboard permissions are granted.');
      }
    }
  };

  return (
    <div className="w-full mb-6 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-3 sm:p-4">
        <div className="flex-shrink-0">
          <ChainPill />
        </div>

        <div className="flex-1 flex flex-col sm:flex-row gap-2 min-w-0">
          <div className="flex-1 min-w-0">
            <Input
              type="text"
              placeholder="Search by token or CA..."
              value={localSearchValue}
              onChange={(e) => setLocalSearchValue(e.target.value)}
              className="w-full bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-400"
            />
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handlePasteCA}
            className="flex-shrink-0 whitespace-nowrap"
          >
            Paste CA
          </Button>
        </div>

        <div className="flex-shrink-0 flex justify-end sm:justify-start">
          <StatusPill isLive={isLive} />
        </div>
      </div>
    </div>
  );
}
