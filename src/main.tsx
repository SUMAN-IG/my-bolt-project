import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import ErrorBoundary from './components/ErrorBoundary.tsx';
import './index.css';

// Suppress console warnings in production
if (import.meta.env.PROD) {
  console.warn = () => {};
  console.error = () => {};
}

// Suppress specific development warnings
const originalWarn = console.warn;
console.warn = (...args) => {
  const message = args.join(' ');
  if (
    message.includes('webkit-user-modify') ||
    message.includes('charset') ||
    message.includes('content-type') ||
    message.includes('div[autocapitalize]') ||
    message.includes('textarea[autocapitalize]') ||
    message.includes('cache-control') ||
    message.includes('border-bottom-style')
  ) {
    return;
  }
  originalWarn.apply(console, args);
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);