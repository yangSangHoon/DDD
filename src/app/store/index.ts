import { configureStore } from '@reduxjs/toolkit';
// import userReducer from './userSlice';

export const store = configureStore({
  reducer: {
    // 나중에 slice reducer 추가
    // user: userReducer,
  },
  middleware: getDefaultMiddleware => getDefaultMiddleware(),
});

// 타입 추출
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
