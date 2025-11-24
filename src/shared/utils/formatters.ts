export function formatPrice(price: number): string {
  if (typeof price !== 'number' || isNaN(price) || !isFinite(price)) {
    return '$0.00';
  }
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  }).format(price);
}

export function formatVolume(volume: number): string {
  if (typeof volume !== 'number' || isNaN(volume) || !isFinite(volume)) {
    return '0.00';
  }
  
  const absVolume = Math.abs(volume);
  
  if (absVolume >= 1_000_000_000) {
    return `${(absVolume / 1_000_000_000).toFixed(2)}B`;
  }
  if (absVolume >= 1_000_000) {
    return `${(absVolume / 1_000_000).toFixed(1)}M`;
  }
  if (absVolume >= 1_000) {
    return `${(absVolume / 1_000).toFixed(1)}K`;
  }
  return absVolume.toFixed(2);
}

export function formatPercent(percent: number): string {
  if (typeof percent !== 'number' || isNaN(percent) || !isFinite(percent)) {
    return '+0.00%';
  }
  
  const sign = percent >= 0 ? '+' : '';
  return `${sign}${percent.toFixed(2)}%`;
}
