import { useCallback } from 'react';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './index';
import { logout } from './slices/authSlice';

// Typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Auth selectors
export const useAuth = () => useAppSelector(state => state.auth);
export const useIsAuthenticated = () =>
  useAppSelector(state => state.auth.isAuthenticated);
export const useCurrentUser = () => useAppSelector(state => state.auth.user);
export const useAccessToken = () =>
  useAppSelector(state => state.auth.accessToken);

// App selectors
export const useApp = () => useAppSelector(state => state.app);
export const useThemeMode = () => useAppSelector(state => state.app.themeMode);
export const useLanguage = () => useAppSelector(state => state.app.language);
export const useIsOnline = () => useAppSelector(state => state.app.isOnline);
export const useIsInitialized = () =>
  useAppSelector(state => state.app.isInitialized);

// Action hooks - 분리형: 명시적으로 action import
export const useLogout = () => {
  const dispatch = useAppDispatch();
  return useCallback(() => {
    dispatch(logout());
  }, [dispatch]);
};
