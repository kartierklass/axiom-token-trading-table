'use client';

import { Skeleton } from '@/components/ui/skeleton';

interface TableSkeletonProps {
  rows?: number;
}

export function TableSkeleton({ rows = 6 }: TableSkeletonProps) {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <tr key={rowIndex} className="border-b border-gray-100 dark:border-gray-900">
          <td className="px-3 sm:px-4 md:px-6 py-3 sm:py-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <Skeleton className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 rounded-full shimmer-bg" />
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-3 sm:h-4 w-16 sm:w-20 shimmer-bg" />
                <Skeleton className="h-2.5 sm:h-3 w-10 sm:w-12 shimmer-bg" />
              </div>
            </div>
          </td>
          <td className="px-3 sm:px-4 md:px-6 py-3 sm:py-4 text-right">
            <Skeleton className="h-3 sm:h-4 w-20 sm:w-24 ml-auto shimmer-bg" />
          </td>
          <td className="px-3 sm:px-4 md:px-6 py-3 sm:py-4 text-right">
            <Skeleton className="h-3 sm:h-4 w-14 sm:w-16 ml-auto shimmer-bg" />
          </td>
          <td className="px-3 sm:px-4 md:px-6 py-3 sm:py-4 text-right">
            <Skeleton className="h-3 sm:h-4 w-18 sm:w-20 ml-auto shimmer-bg" />
          </td>
          <td className="px-3 sm:px-4 md:px-6 py-3 sm:py-4 text-left">
            <div className="flex gap-1.5 sm:gap-2">
              <Skeleton className="h-6 w-10 sm:w-12 shimmer-bg" />
              <Skeleton className="h-6 w-14 sm:w-16 shimmer-bg" />
            </div>
          </td>
        </tr>
      ))}
    </>
  );
}
