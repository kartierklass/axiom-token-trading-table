import type { Token } from '../types/token.types';

export function sortTokens(
  tokens: Token[],
  column: 'price' | 'change24hPercent' | 'volume24h' | null,
  direction: 'asc' | 'desc'
): Token[] {
  if (!tokens || !Array.isArray(tokens)) {
    return [];
  }

  if (!column) {
    return tokens;
  }

  const sorted = [...tokens].sort((a, b) => {
    let aValue: number;
    let bValue: number;

    switch (column) {
      case 'price':
        aValue = typeof a.price === 'number' && isFinite(a.price) ? a.price : 0;
        bValue = typeof b.price === 'number' && isFinite(b.price) ? b.price : 0;
        break;
      case 'change24hPercent':
        aValue = typeof a.change24hPercent === 'number' && isFinite(a.change24hPercent) ? a.change24hPercent : 0;
        bValue = typeof b.change24hPercent === 'number' && isFinite(b.change24hPercent) ? b.change24hPercent : 0;
        break;
      case 'volume24h':
        aValue = typeof a.volume24h === 'number' && isFinite(a.volume24h) ? a.volume24h : 0;
        bValue = typeof b.volume24h === 'number' && isFinite(b.volume24h) ? b.volume24h : 0;
        break;
      default:
        return 0;
    }

    if (aValue < bValue) return -1;
    if (aValue > bValue) return 1;
    return 0;
  });

  return direction === 'asc' ? sorted : sorted.reverse();
}
