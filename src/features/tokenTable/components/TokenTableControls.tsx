'use client';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  setDisplayMode,
  selectDisplayMode,
  setHideLowVolume,
  selectHideLowVolume,
} from '../store/tokenTableSlice';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';

export function TokenTableControls() {
  const dispatch = useAppDispatch();
  const displayMode = useAppSelector(selectDisplayMode);
  const hideLowVolume = useAppSelector(selectHideLowVolume);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          View Options
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="space-y-4">
          <div className="space-y-2">
            <h4 className="text-sm font-semibold">Display Mode</h4>
            <div className="flex gap-2">
              <Button
                variant={displayMode === 'compact' ? 'default' : 'outline'}
                size="sm"
                className="flex-1"
                onClick={() => dispatch(setDisplayMode('compact'))}
              >
                Compact
              </Button>
              <Button
                variant={displayMode === 'expanded' ? 'default' : 'outline'}
                size="sm"
                className="flex-1"
                onClick={() => dispatch(setDisplayMode('expanded'))}
              >
                Expanded
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              {displayMode === 'compact'
                ? 'Shows more rows with tighter spacing'
                : 'Shows fewer rows with more comfortable spacing'}
            </p>
          </div>

          <div className="space-y-2 border-t pt-4">
            <h4 className="text-sm font-semibold">Filters</h4>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={hideLowVolume}
                onChange={(e) => dispatch(setHideLowVolume(e.target.checked))}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm">Hide low volume tokens</span>
            </label>
            <p className="text-xs text-muted-foreground">
              Hides tokens with 24h volume below $50M
            </p>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
