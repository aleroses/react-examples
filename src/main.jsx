import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { CounterProvider } from './context/CounterProvider.jsx';

import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CounterProvider>
      <App />
    </CounterProvider>
  </StrictMode>
);
