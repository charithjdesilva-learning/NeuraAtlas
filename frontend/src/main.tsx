import React from 'react';
import ReactDOM from 'react-dom/client';
import 'katex/dist/katex.min.css';
import App from './App';
import './index.css';

// Apply persisted eye-comfort theme immediately before first paint (zero flash)
try {
  const raw = localStorage.getItem('neuraatlas_ui_settings_v1');
  if (raw) {
    const parsed = JSON.parse(raw) as { uiTheme?: string; textScale?: string; reduceMotion?: boolean };
    if (parsed.uiTheme) document.documentElement.dataset.theme = parsed.uiTheme;
    if (parsed.reduceMotion) document.documentElement.dataset.reduceMotion = 'true';
    if (parsed.textScale === 'large') document.documentElement.style.fontSize = '114%';
    else if (parsed.textScale === 'comfortable') document.documentElement.style.fontSize = '107%';
  }
} catch {
  // ignore
}

// Register Offline-First Service Worker so NeuraAtlas installs cleanly on Android & works 100% offline
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
      // Ignore registration failures in restricted embedded contexts
    });
  });
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
