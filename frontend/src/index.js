import React from 'react';
import ReactDOM from 'react-dom/client';
import './style.css';
import App from './App.js';
import { BrowserRouter } from 'react-router-dom';

const rootEl = document.getElementById('root');
const root = ReactDOM.createRoot(rootEl);

function renderApp() {
  try {
    root.render(
      <React.StrictMode>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </React.StrictMode>
    );
  } catch (err) {
    // Render error message to the page so it's visible instead of a white screen
    rootEl.innerHTML = `<div style="padding:20px;font-family:monospace;color:#b91c1c;background:#fff7f7;">` +
      `<h2>Application error</h2><pre>${String(err.stack || err)}</pre></div>`;
    // Also log to console
    console.error(err);
  }
}

// Global error handlers to show runtime errors in DOM
window.addEventListener('error', (event) => {
  const err = event.error || event.message || 'Unknown error';
  rootEl.innerHTML = `<div style="padding:20px;font-family:monospace;color:#b91c1c;background:#fff7f7;"><h2>Uncaught error</h2><pre>${String(err && (err.stack || err))}</pre></div>`;
  console.error('window error', event);
});
window.addEventListener('unhandledrejection', (event) => {
  rootEl.innerHTML = `<div style="padding:20px;font-family:monospace;color:#b91c1c;background:#fff7f7;"><h2>Unhandled Promise Rejection</h2><pre>${String(event.reason && (event.reason.stack || event.reason))}</pre></div>`;
  console.error('unhandledrejection', event);
});

renderApp();