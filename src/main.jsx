// src/main.jsx

// Import React for creating components
import React from 'react';
// Import ReactDOM's createRoot for rendering the application
import ReactDOM from 'react-dom/client';
// Import the main App component
import App from './App';
// Import global CSS styles
import './index.css';
// Import the ErrorBoundary component for catching errors in the component tree
import ErrorBoundary from './components/ErrorBoundary';
// Import the Redux store
import store from './store/store';
// Import the Provider component to make the Redux store available to the app
import { Provider } from 'react-redux';

// Use ReactDOM's createRoot to attach the React app to the DOM element with id 'root'
ReactDOM.createRoot(document.getElementById('root')).render(
  // React.StrictMode helps identify potential problems in the application
  <React.StrictMode>
    {/* Provider makes the Redux store available to all nested components */}
    <Provider store={store}>
      {/* ErrorBoundary catches JavaScript errors anywhere in the child component tree */}
      <ErrorBoundary>
        {/* Render the main App component */}
        <App />
      </ErrorBoundary>
    </Provider>
  </React.StrictMode>
);