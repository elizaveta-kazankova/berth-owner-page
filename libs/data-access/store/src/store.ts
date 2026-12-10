import { configureStore } from '@reduxjs/toolkit';
import { berthApi, userReviewApi } from '@app/data-access/api';

export const createStore = () =>
  configureStore({
    reducer: {
      [berthApi.reducerPath]: berthApi.reducer,
      [userReviewApi.reducerPath]: userReviewApi.reducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(berthApi.middleware, userReviewApi.middleware)
  });

export type AppStore = ReturnType<typeof createStore>;
