// Import React for creating components
import React from 'react';
// Import PropTypes for type-checking props
import PropTypes from 'prop-types';

/**
 * ErrorBoundary component to catch JavaScript errors in its child component tree.
 * It prevents the entire application from crashing due to unexpected errors.
 */
class ErrorBoundary extends React.Component {
  /**
   * Initialize state with hasError set to false.
   * @param {object} props - Component properties.
   */
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  /**
   * Update state when an error is caught.
   * This lifecycle method is invoked after an error has been thrown by a descendant component.
   * @param {Error} error - The error that was thrown.
   * @returns {object} New state with hasError set to true.
   */
  static getDerivedStateFromError() {
    // Update state to display the fallback UI
    return { hasError: true };
  }

  /**
   * Log error information.
   * This lifecycle method is invoked after an error has been thrown by a descendant component.
   * @param {Error} error - The error that was thrown.
   * @param {object} info - Additional information about the error.
   */
  componentDidCatch(error, info) {
    // Log the error and additional info to the console
    console.error('ErrorBoundary caught an error', error, info);
    // Example: You can also log errors to an external service like Sentry here
    // Sentry.captureException(error, { extra: info });
  }

  /**
   * Handler to reload the page.
   * This can be triggered by a button in the fallback UI to allow users to attempt to recover.
   */
  handleReload = () => {
    window.location.reload();
  };

  /**
   * Render the fallback UI if an error has been caught.
   * Otherwise, render the child components normally.
   * @returns {JSX.Element} Fallback UI or child components.
   */
  render() {
    if (this.state.hasError) {
      // Render a user-friendly fallback UI when an error is caught
      return (
        <div className="flex flex-col items-center justify-center h-full text-red-500">
          <h2 className="text-2xl mb-4">Error Info</h2>
          {this.state.error ? this.state.error.toString() : "Something went wrong"}
          <button
            onClick={this.handleReload} // Reload the page when clicked
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Reload Page
          </button>
        </div>
      );
    }
    // If no error, render the child components as usual
    return this.props.children;
  }
}

// Define prop types for the ErrorBoundary component
ErrorBoundary.propTypes = {
  children: PropTypes.node.isRequired, // children prop should be a valid React node and is required
};

// Export the ErrorBoundary component as the default export
export default ErrorBoundary;