/**
 * ErrorBoundary Component
 * Catches JavaScript errors in child component tree and displays a fallback UI
 * 
 * @component
 * @extends {React.Component}
 */

import React from 'react';
import PropTypes from 'prop-types';
import process from 'node:process';

class ErrorBoundary extends React.Component {
  /**
   * Initialize error boundary state
   */
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  /**
   * Updates state when an error occurs
   * @static
   * @param {Error} error - The error that was thrown
   * @returns {Object} Updated state object
   */
  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error
    };
  }

  /**
   * Logs error information when caught
   * @param {Error} error - The thrown error object
   * @param {React.ErrorInfo} errorInfo - React error information
   */
  componentDidCatch(error, errorInfo) {
    this.setState({
      errorInfo
    });

    // Log error to console in development
    if (process.env.NODE_ENV !== 'production') {
      console.group('Error Boundary Caught Error');
      console.error(error);
      console.error(errorInfo.componentStack);
      console.groupEnd();
    }

    // Example: Log to error reporting service
    // logErrorToService(error, errorInfo);
  }

  /**
   * Handles page reload attempt
   * @private
   */
  handleReload = () => {
    window.location.reload();
  };

  /**
   * Renders either the error UI or the children components
   * @returns {JSX.Element} The rendered component
   */
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-900">
          <div className="max-w-md w-full bg-gray-800 rounded-lg shadow-xl p-6 text-center">
            <h2 className="text-2xl font-bold text-red-500 mb-4">
              Oops! Something went wrong
            </h2>
            
            <div className="text-gray-300 mb-6">
              {this.state.error && (
                <pre className="text-sm bg-gray-900 p-4 rounded overflow-auto">
                  {this.state.error.toString()}
                </pre>
              )}
            </div>

            <button
              onClick={this.handleReload}
              className="px-6 py-2 bg-red-600 text-white rounded-lg
                       hover:bg-red-700 transition-colors duration-200
                       focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

ErrorBoundary.propTypes = {
  children: PropTypes.node.isRequired
};

export default ErrorBoundary;
