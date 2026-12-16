import React from 'react';
import ReactDOM from 'react-dom/client';
import { PlatformProvider } from './context/PlatformContext';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PlatformProvider>
      <App />
    </PlatformProvider>
  </React.StrictMode>
);
