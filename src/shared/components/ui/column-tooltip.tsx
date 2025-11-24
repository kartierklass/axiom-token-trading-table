'use client';

import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import type { ReactNode } from 'react';

interface ColumnTooltipProps {
  label: string;
  description?: string;
  children: ReactNode;
}

export function ColumnTooltip({ label, description, children }: ColumnTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="top" className="max-w-xs">
        <div className="space-y-1">
          <p className="font-semibold">{label}</p>
          {description && <p className="text-xs opacity-90">{description}</p>}
        </div>
      </TooltipContent>
    </Tooltip>
  );
}
