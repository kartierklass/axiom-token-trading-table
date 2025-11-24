export type TokenTab = 'newPairs' | 'finalStretch' | 'migrated';

export type TokenRisk = 'low' | 'medium' | 'high';

export interface Token {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24hPercent: number;
  volume24h: number;
  category: TokenTab;
  risk?: TokenRisk;
  marketCap?: number;
  iconUrl?: string;
  tags?: string[];
}

export interface TokenTableState {
  activeTab: TokenTab;
  sortColumn: 'price' | 'change24hPercent' | 'volume24h' | null;
  sortDirection: 'asc' | 'desc';
  filters: {
    minPrice: number | null;
    maxPrice: number | null;
    hideLowVolume: boolean;
  };
  displayMode: 'compact' | 'expanded';
  searchQuery: string;
}
