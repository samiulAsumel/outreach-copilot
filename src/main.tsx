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
    <footer><style>{`.sa-credit{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 16px;box-sizing:border-box;width:100%;margin:12px 0 0;padding:14px 16px;border-top:1px solid rgba(127,127,127,.25);font-size:13px;line-height:1.5}.sa-credit a{color:inherit;font-weight:700;text-decoration:none;border-bottom:2px solid #ffb000}.sa-pill{border:1px solid rgba(127,127,127,.35);border-radius:999px;padding:3px 12px}.sa-center{justify-content:center;text-align:center}@media(max-width:520px){.sa-credit{justify-content:center;text-align:center} }`}</style><div className="sa-credit"><span>© {new Date().getFullYear()} · Designed &amp; developed by <a href="https://github.com/samiulAsumel" target="_blank" rel="noopener noreferrer">samiulAsumel</a></span><span className="sa-pill">Built with Claude Code</span></div></footer>
  </StrictMode>
);
