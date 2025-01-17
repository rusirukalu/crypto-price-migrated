/**
 * Currency Slice Configuration
 * Manages the state and actions for cryptocurrency price data
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

/**
 * Initial state configuration for the currency slice
 * @typedef {Object} CurrencyState
 * @property {string} selectedPair - Currently selected trading pair
 * @property {Array} priceData - Historical price data for charting
 * @property {string} startDate - Start date for data fetching
 * @property {string} endDate - End date for data fetching
 * @property {boolean} isLoading - Loading state indicator
 * @property {string|null} error - Error message if any
 */
const initialState = {
  selectedPair: 'BTCUSDT',
  priceData: [],
  startDate: '',
  endDate: '',
  isLoading: false,
  error: null,
};

/**
 * Fetches Kline (candlestick) data from Binance API
 * @param {string} symbol - Trading pair symbol
 * @param {string} interval - Time interval for candlesticks
 * @param {number} startTime - Start timestamp
 * @param {number} endTime - End timestamp
 * @returns {Promise<Array>} Kline data
 */
const fetchKlineData = async (symbol, interval, startTime, endTime) => {
  const params = {
    symbol,
    interval,
    startTime,
    endTime,
    limit: 1000,
  };

  const response = await axios.get('https://api.binance.com/api/v3/klines', { params });
  return response.data;
};

/**
 * Async thunk for fetching price data
 * Transforms raw Binance data into chart-friendly format
 */
export const fetchPriceData = createAsyncThunk(
  'currency/fetchPriceData',
  async ({ selectedPair, startDate, endDate }, { rejectWithValue }) => {
    try {
      const data = await fetchKlineData(
        selectedPair,
        '1d',
        new Date(startDate).getTime(),
        new Date(endDate).getTime()
      );

      return data.map(item => ({
        x: new Date(item[0]).toLocaleDateString(),
        y: parseFloat(item[4]), // Using closing price
      }));
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch price data');
    }
  }
);

/**
 * Currency slice configuration
 * Defines reducers for state updates and handles async action states
 */
const currencySlice = createSlice({
  name: 'currency',
  initialState,
  reducers: {
    // Synchronous reducers for updating state
    setSelectedPair: (state, action) => {
      state.selectedPair = action.payload;
    },
    setStartDate: (state, action) => {
      state.startDate = action.payload;
    },
    setEndDate: (state, action) => {
      state.endDate = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Handle pending state
      .addCase(fetchPriceData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      // Handle successful fetch
      .addCase(fetchPriceData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.priceData = action.payload;
      })
      // Handle fetch error
      .addCase(fetchPriceData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

// Export individual actions
export const {
  setSelectedPair,
  setStartDate,
  setEndDate
} = currencySlice.actions;

// Export the reducer
export default currencySlice.reducer;
