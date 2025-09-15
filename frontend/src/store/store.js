import { configureStore } from '@reduxjs/toolkit';
import languageReducer from './slices/languageSlice';
import searchReducer from './slices/searchSlice';
import uiReducer from './slices/uiSlice';
import { strapiApi } from './api/strapiApi';

export const store = configureStore({
  reducer: {
    language: languageReducer,
    search: searchReducer,
    ui: uiReducer,
    [strapiApi.reducerPath]: strapiApi.reducer,
  },
  // Adding the api middleware enables caching, invalidation, polling,
  // and other useful features of `rtk-query`.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(strapiApi.middleware),
});
