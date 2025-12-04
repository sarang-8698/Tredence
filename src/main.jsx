import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { startMockServer } from './api/mockServer.js';

// Start MSW mock server before rendering app
async function enableMocking() {
  if (import.meta.env.DEV) {
    await startMockServer();
  }
}

enableMocking().then(() => {
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    </StrictMode>
  );
});
