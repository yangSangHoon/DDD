import AsyncStorage from '@react-native-async-storage/async-storage';
import { PersistConfig } from 'redux-persist';
import type { RootState } from './index';

// Auth state persistence config
export const authPersistConfig: PersistConfig<RootState['auth']> = {
  key: 'auth',
  storage: AsyncStorage,
  whitelist: ['accessToken', 'refreshToken', 'user', 'isAuthenticated'],
};

// App state persistence config
export const appPersistConfig: PersistConfig<RootState['app']> = {
  key: 'app',
  storage: AsyncStorage,
  whitelist: ['themeMode', 'language', 'isFirstLaunch'],
};
