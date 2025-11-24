'use client';

import type { TokenRisk } from '../types/token.types';

interface RiskBadgeProps {
  risk?: TokenRisk | null;
  compact?: boolean;
}

export function RiskBadge({ risk, compact = false }: RiskBadgeProps) {
  const normalizedRisk: TokenRisk = risk || 'medium';

  const riskConfig: Record<
    TokenRisk,
    {
      gradient: string;
      text: string;
      border: string;
      shadow: string;
      icon: string;
    }
  > = {
    low: {
      gradient:
        'bg-gradient-to-br from-emerald-50 via-emerald-100/80 to-emerald-50 dark:from-emerald-950/40 dark:via-emerald-900/30 dark:to-emerald-950/40',
      text: 'text-emerald-700 dark:text-emerald-300',
      border: 'border border-emerald-300/60 dark:border-emerald-700/50',
      shadow: 'shadow-sm shadow-emerald-200/50 dark:shadow-emerald-900/30',
      icon: '✓',
    },
    medium: {
      gradient:
        'bg-gradient-to-br from-amber-50 via-amber-100/80 to-amber-50 dark:from-amber-950/40 dark:via-amber-900/30 dark:to-amber-950/40',
      text: 'text-amber-700 dark:text-amber-300',
      border: 'border border-amber-300/60 dark:border-amber-700/50',
      shadow: 'shadow-sm shadow-amber-200/50 dark:shadow-amber-900/30',
      icon: '⚠',
    },
    high: {
      gradient:
        'bg-gradient-to-br from-red-50 via-red-100/80 to-red-50 dark:from-red-950/40 dark:via-red-900/30 dark:to-red-950/40',
      text: 'text-red-700 dark:text-red-300',
      border: 'border border-red-300/60 dark:border-red-700/50',
      shadow: 'shadow-sm shadow-red-200/50 dark:shadow-red-900/30',
      icon: '▲',
    },
  };

  const config = riskConfig[normalizedRisk];
  const sizeClasses = compact
    ? 'px-2 py-0.5 text-[10px] gap-0.5'
    : 'px-2.5 py-1 text-xs gap-1';

  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg font-semibold tracking-tight backdrop-blur-sm transition-all duration-200 hover:scale-105 ${config.gradient} ${config.text} ${config.border} ${config.shadow} ${sizeClasses}`}
      aria-label={`Risk level: ${normalizedRisk}`}
      title={`${normalizedRisk.charAt(0).toUpperCase() + normalizedRisk.slice(1)} risk`}
    >
      <span className="text-[0.7em] leading-none opacity-80">{config.icon}</span>
      <span className="font-bold">
        {normalizedRisk.charAt(0).toUpperCase() + normalizedRisk.slice(1)}
      </span>
    </span>
  );
}
