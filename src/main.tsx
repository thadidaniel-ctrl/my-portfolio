import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { installClickSound } from './lib/click-sound';

const removeClickSoundListener = installClickSound();

if (import.meta.hot) {
  import.meta.hot.dispose(removeClickSoundListener);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
