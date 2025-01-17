/**
 * Currency Reducer
 * Manages the state updates for cryptocurrency data in the Redux store
 */

/**
 * Initial state configuration
 * @typedef {Object} CurrencyState
 * @property {string} selectedPair - Trading pair identifier (e.g., 'BTCUSD')
 * @property {Array<Object>} priceData - Historical price data points
 * @property {string} startDate - Start date for data range
 * @property {string} endDate - End date for data range
 * @property {boolean} isLoading - Loading state indicator
 */
const initialState = {
  selectedPair: '',
  priceData: [],
  startDate: '',
  endDate: '',
  isLoading: false,
};

/**
 * Action Types
 * Constants for all possible currency reducer actions
 */
export const ACTION_TYPES = {
  SET_SELECTED_PAIR: 'SET_SELECTED_PAIR',
  SET_PRICE_DATA: 'SET_PRICE_DATA',
  SET_START_DATE: 'SET_START_DATE',
  SET_END_DATE: 'SET_END_DATE',
  SET_LOADING: 'SET_LOADING',
};

/**
 * Currency Reducer
 * Handles state updates based on dispatched actions
 * 
 * @param {CurrencyState} state - Current state
 * @param {Object} action - Action object containing type and payload
 * @returns {CurrencyState} New state
 */
const currencyReducer = (state = initialState, action) => {
  switch (action.type) {
    case ACTION_TYPES.SET_SELECTED_PAIR:
      return {
        ...state,
        selectedPair: action.payload,
      };

    case ACTION_TYPES.SET_PRICE_DATA:
      return {
        ...state,
        priceData: action.payload,
      };

    case ACTION_TYPES.SET_START_DATE:
      return {
        ...state,
        startDate: action.payload,
      };

    case ACTION_TYPES.SET_END_DATE:
      return {
        ...state,
        endDate: action.payload,
      };

    case ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };

    default:
      return state;
  }
};

/**
 * Action Creators
 * Functions that create and return action objects
 */
export const setSelectedPair = (pair) => ({
  type: ACTION_TYPES.SET_SELECTED_PAIR,
  payload: pair,
});

export const setPriceData = (data) => ({
  type: ACTION_TYPES.SET_PRICE_DATA,
  payload: data,
});

export const setStartDate = (date) => ({
  type: ACTION_TYPES.SET_START_DATE,
  payload: date,
});

export const setEndDate = (date) => ({
  type: ACTION_TYPES.SET_END_DATE,
  payload: date,
});

export const setLoading = (isLoading) => ({
  type: ACTION_TYPES.SET_LOADING,
  payload: isLoading,
});

export default currencyReducer;
