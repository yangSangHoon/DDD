import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ThemeMode = 'light' | 'dark' | 'system';

interface AppState {
  isInitialized: boolean;
  isOnline: boolean;
  themeMode: ThemeMode;
  language: string;
  isFirstLaunch: boolean;
  lastSyncTimestamp: number | null;
}

const initialState: AppState = {
  isInitialized: false,
  isOnline: true,
  themeMode: 'system',
  language: 'ko',
  isFirstLaunch: true,
  lastSyncTimestamp: null,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setInitialized: (state, action: PayloadAction<boolean>) => {
      state.isInitialized = action.payload;
    },
    setOnlineStatus: (state, action: PayloadAction<boolean>) => {
      state.isOnline = action.payload;
    },
    setThemeMode: (state, action: PayloadAction<ThemeMode>) => {
      state.themeMode = action.payload;
    },
    setLanguage: (state, action: PayloadAction<string>) => {
      state.language = action.payload;
    },
    setFirstLaunch: (state, action: PayloadAction<boolean>) => {
      state.isFirstLaunch = action.payload;
    },
    setLastSyncTimestamp: (state, action: PayloadAction<number>) => {
      state.lastSyncTimestamp = action.payload;
    },
    resetAppState: () => initialState,
  },
});

export const {
  setInitialized,
  setOnlineStatus,
  setThemeMode,
  setLanguage,
  setFirstLaunch,
  setLastSyncTimestamp,
  resetAppState,
} = appSlice.actions;

export default appSlice.reducer;
