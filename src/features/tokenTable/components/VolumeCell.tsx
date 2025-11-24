'use client';

import { formatVolume } from '@/shared/utils/formatters';

interface VolumeCellProps {
  volume: number;
}

export function VolumeCell({ volume }: VolumeCellProps) {
  return (
    <div className="font-medium text-gray-700 dark:text-gray-300">{formatVolume(volume)}</div>
  );
}
