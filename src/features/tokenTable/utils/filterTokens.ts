import type { Token } from '../types/token.types';

export function filterTokens(
  tokens: Token[],
  filters: { minPrice: number | null; maxPrice: number | null }
): Token[] {
  if (!tokens || !Array.isArray(tokens)) {
    return [];
  }

  return tokens.filter((token) => {
    if (typeof token.price !== 'number' || isNaN(token.price) || !isFinite(token.price)) {
      return false;
    }

    if (filters.minPrice !== null && token.price < filters.minPrice) {
      return false;
    }
    if (filters.maxPrice !== null && token.price > filters.maxPrice) {
      return false;
    }
    return true;
  });
}

export function filterTokensBySearch(tokens: Token[], searchQuery: string): Token[] {
  if (!tokens || !Array.isArray(tokens)) {
    return [];
  }

  const trimmedQuery = searchQuery?.trim().toLowerCase() || '';
  if (!trimmedQuery) {
    return tokens;
  }

  return tokens.filter((token) => {
    const name = token.name?.toLowerCase() || '';
    const symbol = token.symbol?.toLowerCase() || '';
    const id = token.id?.toLowerCase() || '';

    const nameMatch = name.includes(trimmedQuery);
    
    const symbolMatch = symbol.includes(trimmedQuery);
    
    const idMatch = id.includes(trimmedQuery);

    return nameMatch || symbolMatch || idMatch;
  });
}

export function filterTokensByVolume(
  tokens: Token[],
  hideLowVolume: boolean,
  threshold: number = 50_000_000
): Token[] {
  if (!tokens || !Array.isArray(tokens)) {
    return [];
  }

  if (!hideLowVolume) {
    return tokens;
  }

  return tokens.filter((token) => {
    if (typeof token.volume24h !== 'number' || isNaN(token.volume24h) || !isFinite(token.volume24h)) {
      return false;
    }
    return token.volume24h >= threshold;
  });
}
