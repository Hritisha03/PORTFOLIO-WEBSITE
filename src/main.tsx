import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Defensive guard against fetch overwriting
if (typeof window !== 'undefined') {
  const originalFetch = window.fetch;
  try {
    Object.defineProperty(window, 'fetch', {
      configurable: false,
      enumerable: true,
      get: () => originalFetch,
      set: () => {
        console.warn('Attempt to overwrite window.fetch blocked.');
      }
    });
  } catch (e) {
    // If it's already a getter-only property, this might fail, but that's what we want anyway.
    console.debug('window.fetch is already protected or non-configurable.');
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
