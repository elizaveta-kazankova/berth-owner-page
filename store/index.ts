import { configureStore } from '@reduxjs/toolkit';
import { berthApi } from '@/api/berths';
import { userReviewApi } from '@/api/user-reviews';

export const createStore = () =>
  configureStore({
    reducer: {
      [berthApi.reducerPath]: berthApi.reducer,
      [userReviewApi.reducerPath]: userReviewApi.reducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(berthApi.middleware, userReviewApi.middleware)
  });

export type AppStore = ReturnType<typeof createStore>;
