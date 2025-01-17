/**
 * Currency Actions
 * Defines action creators and async operations for cryptocurrency data
 */

import axios from 'axios';

// Action Types
export const ACTION_TYPES = {
  SET_SELECTED_PAIR: 'SET_SELECTED_PAIR',
  SET_PRICE_DATA: 'SET_PRICE_DATA',
  SET_START_DATE: 'SET_START_DATE',
  SET_END_DATE: 'SET_END_DATE',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR'
};

// API Configuration
const API_CONFIG = {
  BASE_URL: 'https://api.binance.com/api/v3',
  ENDPOINTS: {
    KLINES: '/klines'
  },
  DEFAULT_LIMIT: 1000,
  DEFAULT_INTERVAL: '1d'
};

/**
 * Synchronous Action Creators
 */
export const setSelectedPair = (pair) => ({
  type: ACTION_TYPES.SET_SELECTED_PAIR,
  payload: pair
});

export const setPriceData = (data) => ({
  type: ACTION_TYPES.SET_PRICE_DATA,
  payload: data
});

export const setStartDate = (date) => ({
  type: ACTION_TYPES.SET_START_DATE,
  payload: date
});

export const setEndDate = (date) => ({
  type: ACTION_TYPES.SET_END_DATE,
  payload: date
});

export const setLoading = (isLoading) => ({
  type: ACTION_TYPES.SET_LOADING,
  payload: isLoading
});

export const setError = (error) => ({
  type: ACTION_TYPES.SET_ERROR,
  payload: error
});

/**
 * Fetches kline data from Binance API
 * @param {Object} params - Kline request parameters
 * @param {string} params.symbol - Trading pair symbol
 * @param {string} params.interval - Time interval
 * @param {number} params.startTime - Start timestamp
 * @param {number} params.endTime - End timestamp
 * @returns {Promise<Array>} Kline data
 * @throws {Error} API or network errors
 */
const fetchKlineData = async ({ symbol, interval, startTime, endTime }) => {
  try {
    const response = await axios.get(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.KLINES}`, {
      params: {
        symbol,
        interval,
        startTime,
        endTime,
        limit: API_CONFIG.DEFAULT_LIMIT
      }
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(`Binance API Error: ${error.response.data.msg}`);
    }
    if (error.request) {
      throw new Error('Network Error: Unable to reach Binance API');
    }
    throw new Error(`Request Error: ${error.message}`);
  }
};

/**
 * Transforms raw kline data into chart-friendly format
 * @param {Array} data - Raw kline data
 * @returns {Array<Object>} Transformed price data
 */
const transformPriceData = (data) => {
  return data.map(item => ({
    x: new Date(item[0]).toLocaleDateString(),
    y: parseFloat(item[4]) // Closing price
  }));
};

/**
 * Fetches and processes price data
 * @param {Object} params - Request parameters
 * @param {string} params.selectedPair - Trading pair
 * @param {string} params.startDate - Start date
 * @param {string} params.endDate - End date
 */
export const fetchPriceData = ({ selectedPair, startDate, endDate }) => async (dispatch) => {
  dispatch(setLoading(true));
  dispatch(setError(null));

  try {
    const data = await fetchKlineData({
      symbol: selectedPair,
      interval: API_CONFIG.DEFAULT_INTERVAL,
      startTime: new Date(startDate).getTime(),
      endTime: new Date(endDate).getTime()
    });

    const transformedData = transformPriceData(data);
    dispatch(setPriceData(transformedData));
  } catch (error) {
    console.error('Price data fetch failed:', error);
    dispatch(setError(error.message));
  } finally {
    dispatch(setLoading(false));
  }
};
