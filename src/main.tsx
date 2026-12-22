import {createRoot} from 'react-dom/client';
import {applyDesignTheme, getDesignTheme} from './utils/designTheme';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import './index.css';

applyDesignTheme(getDesignTheme());

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);

// Register the service worker (production build only) so the app can be installed and packaged for Google Play.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.error('Service worker registration failed:', err);
    });
  });
}
