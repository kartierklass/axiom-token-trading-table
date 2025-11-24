import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '@/store/store';
import type { TokenTab, TokenTableState } from '../types/token.types';

const initialState: TokenTableState = {
  activeTab: 'newPairs',
  sortColumn: null,
  sortDirection: 'asc',
  filters: {
    minPrice: null,
    maxPrice: null,
    hideLowVolume: false,
  },
  displayMode: 'expanded',
  searchQuery: '',
};

const tokenTableSlice = createSlice({
  name: 'tokenTable',
  initialState,
  reducers: {
    setActiveTab: (state, action: PayloadAction<TokenTab>) => {
      state.activeTab = action.payload;
    },
    setSort: (
      state,
      action: PayloadAction<{ column: 'price' | 'change24hPercent' | 'volume24h' }>
    ) => {
      if (state.sortColumn === action.payload.column) {
        state.sortDirection = state.sortDirection === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortColumn = action.payload.column;
        state.sortDirection = 'asc';
      }
    },
    setFilter: (
      state,
      action: PayloadAction<{ key: 'minPrice' | 'maxPrice'; value: number | null }>
    ) => {
      state.filters[action.payload.key] = action.payload.value;
    },
    resetFilters: (state) => {
      state.filters = {
        minPrice: null,
        maxPrice: null,
        hideLowVolume: false,
      };
    },
    setHideLowVolume: (state, action: PayloadAction<boolean>) => {
      state.filters.hideLowVolume = action.payload;
    },
    setDisplayMode: (state, action: PayloadAction<'compact' | 'expanded'>) => {
      state.displayMode = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload.trim();
    },
  },
});

export const {
  setActiveTab,
  setSort,
  setFilter,
  resetFilters,
  setDisplayMode,
  setSearchQuery,
  setHideLowVolume,
} = tokenTableSlice.actions;

export const selectActiveTab = (state: RootState): TokenTab => state.tokenTable.activeTab;

export const selectSort = (state: RootState): {
  sortColumn: TokenTableState['sortColumn'];
  sortDirection: TokenTableState['sortDirection'];
} => ({
  sortColumn: state.tokenTable.sortColumn,
  sortDirection: state.tokenTable.sortDirection,
});

export const selectDisplayMode = (state: RootState): TokenTableState['displayMode'] =>
  state.tokenTable.displayMode;

export const selectSearchQuery = (state: RootState): string => state.tokenTable.searchQuery;

export const selectHideLowVolume = (state: RootState): boolean =>
  state.tokenTable.filters.hideLowVolume;

export default tokenTableSlice.reducer;
