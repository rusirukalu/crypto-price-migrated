// src/reducers/currencyReducer.js

// Define the initial state for the currency slice
const initialState = {
  selectedPair: '', // Currently selected trading pair (e.g., 'BTCUSD')
  priceData: [], // Array of price data for charting
  startDate: '', // Start date for fetching price data
  endDate: '', // End date for fetching price data
  isLoading: false, // Indicates if data is being fetched
};

// Define the currencyReducer to handle different action types
const currencyReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_SELECTED_PAIR':
      // Update the selected trading pair in the state
      return {
        ...state,
        selectedPair: action.payload,
      };
    case 'SET_PRICE_DATA':
      // Update the price data in the state
      return {
        ...state,
        priceData: action.payload,
      };
    case 'SET_START_DATE':
      // Update the start date in the state
      return {
        ...state,
        startDate: action.payload,
      };
    case 'SET_END_DATE':
      // Update the end date in the state
      return {
        ...state,
        endDate: action.payload,
      };
    case 'SET_LOADING':
      // Update the loading state
      return {
        ...state,
        isLoading: action.payload,
      };
    default:
      // Return the current state if action type is unrecognized
      return state;
  }
};

// Export the reducer as the default export
export default currencyReducer;