import { configureStore } from '@reduxjs/toolkit';

import currencyReducer from '../reducers/currencySlice';

const currencyStore = configureStore({
  reducer: currencyReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: true,
      serializableCheck: false,
    }),
});

export default currencyStore;
