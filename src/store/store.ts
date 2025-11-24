import { configureStore } from '@reduxjs/toolkit';
import tokenTableReducer from '@/features/tokenTable/store/tokenTableSlice';

export const store = configureStore({
  reducer: {
    tokenTable: tokenTableReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
