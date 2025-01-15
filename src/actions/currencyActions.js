// src/actions/currencyActions.js

// Import axios for making HTTP requests
import axios from 'axios';

/**
 * Action creator to set the selected trading pair.
 * @param {string} pair - The trading pair selected by the user (e.g., 'BTCUSD').
 * @returns {object} Action with type 'SET_SELECTED_PAIR' and payload of the selected pair.
 */
export const setSelectedPair = (pair) => ({
  type: 'SET_SELECTED_PAIR',
  payload: pair,
});

/**
 * Action creator to set the fetched price data.
 * @param {Array} data - Array of price data objects.
 * @returns {object} Action with type 'SET_PRICE_DATA' and payload of the price data.
 */
export const setPriceData = (data) => ({
  type: 'SET_PRICE_DATA',
  payload: data,
});

/**
 * Action creator to set the start date for fetching price data.
 * @param {string} date - The start date in 'YYYY-MM-DD' format.
 * @returns {object} Action with type 'SET_START_DATE' and payload of the start date.
 */
export const setStartDate = (date) => ({
  type: 'SET_START_DATE',
  payload: date,
});

/**
 * Action creator to set the end date for fetching price data.
 * @param {string} date - The end date in 'YYYY-MM-DD' format.
 * @returns {object} Action with type 'SET_END_DATE' and payload of the end date.
 */
export const setEndDate = (date) => ({
  type: 'SET_END_DATE',
  payload: date,
});

/**
 * Action creator to set the loading state.
 * @param {boolean} isLoading - Indicates whether data is being loaded.
 * @returns {object} Action with type 'SET_LOADING' and payload of the loading state.
 */
export const setLoading = (isLoading) => ({
  type: 'SET_LOADING',
  payload: isLoading,
});

/**
 * Helper function to fetch kline (price) data from Binance API.
 * @param {string} symbol - The trading pair symbol (e.g., 'BTCUSD').
 * @param {string} interval - The interval for kline data (e.g., '1d' for daily).
 * @param {number} startTime - Start time in milliseconds since Unix epoch.
 * @param {number} endTime - End time in milliseconds since Unix epoch.
 * @returns {Promise<Array>} Promise resolving to the fetched kline data.
 */
const fetchKlineData = async (symbol, interval, startTime, endTime) => {
  const params = {
    symbol,
    interval,
    startTime,
    endTime,
    limit: 1000, // Binance's maximum limit for klines
  };

  try {
    // Make a GET request to Binance's kline endpoint with query parameters
    const response = await axios.get('https://api.binance.com/api/v3/klines', {
      params,
    });
    return response.data; // Return the raw kline data
  } catch (error) {
    if (error.response) {
      // The server responded with a status code outside of 2xx
      throw new Error(`Binance API Error: ${error.response.data.msg}`);
    } else if (error.request) {
      // The request was made but no response was received
      throw new Error(
        'No response from Binance API. Please check your network connection.'
      );
    } else {
      // Something else happened while setting up the request
      throw new Error(`Error: ${error.message}`);
    }
  }
};

/**
 * Thunk action creator to fetch price data based on selected pair and date range.
 * Dispatches actions to update the Redux store based on the fetch status.
 * @param {string} selectedPair - The trading pair selected by the user.
 * @param {string} startDate - The start date in 'YYYY-MM-DD' format.
 * @param {string} endDate - The end date in 'YYYY-MM-DD' format.
 * @returns {Function} A thunk function that performs the asynchronous fetch.
 */
export const fetchPriceData = (selectedPair, startDate, endDate) => async (dispatch) => {
  // Dispatch action to indicate loading has started
  dispatch(setLoading(true));
  try {
    // Convert dates to Unix timestamp in milliseconds and fetch kline data
    const data = await fetchKlineData(
      selectedPair,
      '1d', // Daily interval
      new Date(startDate).getTime(),
      new Date(endDate).getTime()
    );
    // Transform the raw data into a format suitable for charting
    const prices = data.map(item => ({
      x: new Date(item[0]).toLocaleDateString(), // Date string
      y: parseFloat(item[4]) // Closing price as a float
    }));
    // Dispatch action to set the fetched price data
    dispatch(setPriceData(prices));
  } catch (error) {
    // Log any errors encountered during the fetch
    console.error('Error fetching price data:', error);
    // Optionally, you can dispatch an error action here to handle it in the UI
  } finally {
    // Dispatch action to indicate loading has finished
    dispatch(setLoading(false));
  }
};