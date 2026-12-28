import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';

const rootEl = document.getElementById('root');
if (!rootEl) {
  throw new Error('#root element missing from index.html');
}

createRoot(rootEl).render(
  <StrictMode>
    <App />
    <footer style={{ textAlign: 'center', fontSize: 12, opacity: 0.7, padding: 12 }}>© {new Date().getFullYear()} · Designed &amp; developed by samiulAsumel · Built with Claude Code</footer>
  </StrictMode>
);
