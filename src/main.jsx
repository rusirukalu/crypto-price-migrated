/**
 * Main application entry point
 * This file sets up the React application with Redux and Error Boundary
 */

// Core React and ReactDOM imports
import React from 'react';
import ReactDOM from 'react-dom/client';

// Redux related imports
import { Provider } from 'react-redux';
import store from './store/store';

// Component imports
import App from './App';
import ErrorBoundary from './components/ErrorBoundary';

// Global styles
import './index.css';

/**
 * Initialize and render the React application
 * 
 * The application is wrapped with:
 * - StrictMode: Development tool for highlighting potential problems
 * - Provider: Makes Redux store available throughout the app
 * - ErrorBoundary: Catches and handles runtime errors
 */
ReactDOM
  .createRoot(document.getElementById('root'))
  .render(
    <React.StrictMode>
      <Provider store={store}>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </Provider>
    </React.StrictMode>
  );
