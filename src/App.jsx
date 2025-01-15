// Import React hooks for managing state and side effects
import { useEffect, useRef, useState } from 'react';
// Import hooks for interacting with the Redux store
import {  useSelector, useDispatch } from 'react-redux';
// Import the Line component from react-chartjs-2 for rendering charts
import { Line } from 'react-chartjs-2';
// Import necessary components from Chart.js
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
// Import action creators from currencyActions
// import { setSelectedPair, setStartDate, setEndDate, fetchPriceData } from './actions/currencyActions';

import { fetchPriceData, setSelectedPair, setStartDate, setEndDate } from './reducers/currencySlice';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const App = () => {
  // Initialize the Redux dispatch function
  const dispatch = useDispatch();
  // Select necessary pieces of state from the Redux store

  const selectedPair = useSelector((state) => state.selectedPair);
  const startDate = useSelector((state) => state.startDate);
  const endDate = useSelector((state) => state.endDate);
  const priceData = useSelector((state) => state.priceData);
  const isLoading = useSelector((state) => state.isLoading);

  // Local state to manage the visibility of the trading pair dropdown
  const [isSelectOpen, setIsSelectOpen] = useState(false);

  // Get today's date in 'YYYY-MM-DD' format to set as the maximum date in date pickers
  const today = new Date().toISOString().split("T")[0];

  console.log(selectedPair)
  /**
   * Define supported trading pairs.
   * You can add more pairs as needed.
   */
  const supportedPairs = ['BTCUSDT', 'ETHUSDT', 'LTCUSDT', 'XRPUSDT', 'BCHUSDT'];

  /**
   * Helper function to format the display of trading pairs.
   * E.g., 'BTCUSD' becomes 'BTC / USD'.
   * @param {string} pair - The trading pair symbol.
   * @returns {string} Formatted trading pair string.
   */
  const formatPairDisplay = (pair) => {
    if (!pair) return 'Select Trading Pair';
    return pair.slice(0, 3) + ' / ' + pair.slice(3);
  };

  /**
   * Helper function to format prices as USD currency.
   * @param {number} price - The price to format.
   * @returns {string} Formatted price string.
   */
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(price);
  };

  // Reference to the dropdown element to handle clicks outside of it
  const dropdownRef = useRef(null);

  /**
   * useEffect hook to handle closing the dropdown when clicking outside of it.
   */
  useEffect(() => {
    const handleClickOutside = (event) => {
      // If the click is outside the dropdown, close it
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsSelectOpen(false);
      }
    };

    // Add event listener for mousedown events
    document.addEventListener('mousedown', handleClickOutside);
    // Cleanup the event listener on component unmount
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  /**
   * useEffect hook to fetch price data whenever the selected pair or date range changes.
   */

  useEffect(() => {
    // Only fetch data if a trading pair and both start and end dates are selected
    if (selectedPair && startDate && endDate) {
      dispatch(fetchPriceData({ selectedPair, startDate, endDate }));
    }
  }, [selectedPair, startDate, endDate, dispatch]);
  /**
   * Configuration for the chart data.
   */
  const chartData = {
    labels: priceData.map(item => item.x), // Dates for the x-axis
    datasets: [
      {
        label: `${selectedPair ? formatPairDisplay(selectedPair) : ''} Price History`,
        data: priceData.map(item => item.y), // Prices for the y-axis
        borderColor: 'rgba(59, 130, 246, 1)', // Line color
        backgroundColor: 'rgba(59, 130, 246, 0.1)', // Fill color under the line
        fill: true, // Enable fill under the line
        tension: 0.4, // Smoothness of the line
        pointRadius: 2, // Radius of data points
        pointHoverRadius: 5, // Radius of data points on hover
      }
    ]
  };

  /**
   * Configuration options for the chart.
   */
  const chartOptions = {
    responsive: true, // Make the chart responsive
    maintainAspectRatio: false, // Allow the chart to adjust its height
    plugins: {
      legend: {
        position: 'top', // Position of the legend
        labels: {
          font: {
            family: 'Inter, sans-serif',
            size: 12
          },
          color: 'rgb(156, 163, 175)' // Legend text color
        }
      },
      tooltip: {
        mode: 'index', // Tooltip mode
        intersect: false, // Tooltip behavior on hover
        backgroundColor: 'rgba(17, 24, 39, 0.8)', // Tooltip background color
        titleColor: 'rgb(229, 231, 235)', // Tooltip title color
        bodyColor: 'rgb(229, 231, 235)', // Tooltip body color
        borderColor: 'rgba(75, 85, 99, 0.2)', // Tooltip border color
        borderWidth: 1, // Tooltip border width
      }
    },
    scales: {
      y: {
        grid: {
          color: 'rgba(75, 85, 99, 0.1)', // Y-axis grid line color
        },
        ticks: {
          color: 'rgb(156, 163, 175)', // Y-axis tick color
          callback: (value) => formatPrice(value) // Format y-axis labels as USD
        }
      },
      x: {
        grid: {
          display: false // Hide X-axis grid lines
        },
        ticks: {
          color: 'rgb(156, 163, 175)', // X-axis tick color
          maxRotation: 45, // Maximum rotation angle for X-axis labels
          minRotation: 45 // Minimum rotation angle for X-axis labels
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-6">
      {/* Container for the entire application */}
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            Cryptocurrency Price Visualizer
          </h1>
          <p className="text-gray-400">Track and analyze cryptocurrency price movements</p>
        </div>

        {/* Main Content Section */}
        <div className="bg-gray-800/90 backdrop-blur-xl rounded-2xl p-6 shadow-2xl mb-8 border border-gray-700/30">
          {/* Controls Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {/* Trading Pair Selector */}
            <div className="relative" ref={dropdownRef}>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Trading Pair
              </label>
              <div className="relative">
                <button
                  onClick={() => setIsSelectOpen(!isSelectOpen)} // Toggle dropdown visibility on click
                  className={`w-full bg-gray-700 border-2 ${
                    selectedPair ? 'border-blue-500/50' : 'border-gray-600'
                  } rounded-xl px-4 py-3 text-left focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all duration-200 hover:bg-gray-600/50`}
                >
                  <div className="flex items-center justify-between">
                    {/* Display the selected pair or a placeholder */}
                    <span className={`${selectedPair ? 'text-white' : 'text-gray-400'} font-medium`}>
                      {formatPairDisplay(selectedPair)}
                    </span>
                    {/* Dropdown arrow icon with rotation based on dropdown state */}
                    <svg
                      className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                        isSelectOpen ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                {/* Dropdown Menu */}
                {isSelectOpen && (
                  <div className="absolute z-50 w-full mt-2 bg-gray-800 border border-gray-700 rounded-xl shadow-2xl max-h-[300px] overflow-y-auto custom-scrollbar">
                    <div className="py-2">
                      {/* Iterate over supportedPairs to create dropdown items */}
                      {supportedPairs.map((pair) => (
                        <button
                          key={pair}
                          className={`w-full px-4 py-2 text-left hover:bg-gray-700/50 transition-colors ${
                            selectedPair === pair ? 'bg-blue-500/10 text-blue-400' : 'text-white'
                          }`}
                          onClick={() => {
                            dispatch(setSelectedPair(pair)); // Dispatch action to set the selected pair
                            setIsSelectOpen(false); // Close the dropdown
                          }}
                        >
                          {formatPairDisplay(pair)} {/* Display the formatted pair */}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Start Date Picker */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Start Date
              </label>
              <input
                type="date"
                value={startDate} // Controlled input bound to Redux state
                onChange={(e) => dispatch(setStartDate(e.target.value))} // Dispatch action on change
                max={today} // Prevent selecting a future date
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
            
            {/* End Date Picker */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                End Date
              </label>
              <input
                type="date"
                value={endDate} // Controlled input bound to Redux state
                onChange={(e) => dispatch(setEndDate(e.target.value))} // Dispatch action on change
                max={today} // Prevent selecting a future date
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
          </div>
          
          {/* Chart Section */}
          <div className="relative h-[60vh] w-full">
            {/* Display a loading spinner when data is being fetched */}
            {isLoading ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
              </div>
            ) : priceData.length > 0 ? (
              // Render the Line chart with the fetched price data
              <Line data={chartData} options={chartOptions} />
            ) : (
              // Prompt the user to select a date range if no data is available
              <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                Select a date range to view price history
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Export the App component as the default export
export default App;