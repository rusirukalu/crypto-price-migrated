/**
 * Redux Store Configuration
 * This file sets up the Redux store with the currency reducer and middleware
 */

// Import Redux Toolkit's store configuration utility
import { configureStore } from '@reduxjs/toolkit';

// Import the currency reducer that handles all currency-related state
import currencyReducer from '../reducers/currencySlice';

/**
 * Configure and create the Redux store
 * 
 * Configuration includes:
 * - Currency reducer for managing cryptocurrency data
 * - Custom middleware configuration:
 *   - Enables Redux Thunk for handling async actions
 *   - Disables serializable check for complex data structures
 */
const currencyStore = configureStore({
  // Root reducer for the application
  reducer: currencyReducer,
  
  // Middleware configuration
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // Enable Redux Thunk for handling asynchronous actions
      thunk: true,
      
      // Disable serializable check for handling non-serializable data
      // This is useful when dealing with Date objects or complex API responses
      serializableCheck: false,
    }),
});

// Export the configured store for use in the application
export default currencyStore;
