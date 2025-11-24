'use client';

import { useState, useEffect, useMemo } from 'react';

interface LiveUpdateIndicatorProps {
  lastUpdatedAt: number | null;
}

function formatTimeAgo(timestamp: number | null): string {
  if (!timestamp) {
    return 'Waiting for live data...';
  }

  const now = Date.now();
  const diffSeconds = Math.floor((now - timestamp) / 1000);

  if (diffSeconds < 1) {
    return 'Just now';
  }
  if (diffSeconds < 60) {
    return `${diffSeconds}s ago`;
  }

  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) {
    return `${diffMinutes}m ago`;
  }

  const diffHours = Math.floor(diffMinutes / 60);
  return `${diffHours}h ago`;
}

export function LiveUpdateIndicator({ lastUpdatedAt }: LiveUpdateIndicatorProps) {
  const initialTimeAgo = useMemo(() => formatTimeAgo(lastUpdatedAt), [lastUpdatedAt]);
  const [timeAgo, setTimeAgo] = useState<string>(initialTimeAgo);

  useEffect(() => {
    if (!lastUpdatedAt) {
      return;
    }

    const updateTimeAgo = () => {
      setTimeAgo(formatTimeAgo(lastUpdatedAt));
    };

    updateTimeAgo();

    const interval = setInterval(updateTimeAgo, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [lastUpdatedAt]);

  useEffect(() => {
    const newTimeAgo = formatTimeAgo(lastUpdatedAt);
    if (newTimeAgo !== timeAgo) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTimeAgo(newTimeAgo);
    }
  }, [lastUpdatedAt, timeAgo]);

  const isActive = lastUpdatedAt !== null;

  return (
    <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
      <div className="relative flex items-center">
        <span
          className={`h-2 w-2 rounded-full ${
            isActive
              ? 'bg-emerald-500 pulse-dot'
              : 'bg-gray-400 dark:bg-gray-500'
          }`}
        />
        {isActive && (
          <span className="absolute h-2 w-2 rounded-full bg-emerald-500/40 pulse-ring" />
        )}
      </div>
      <span className="font-medium">{timeAgo}</span>
    </div>
  );
}
