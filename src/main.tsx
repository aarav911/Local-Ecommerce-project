import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initStaticApi } from './lib/staticApi';

// Initialize full-stack database emulation if backend is offline or hosted on GitHub Pages
initStaticApi().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
