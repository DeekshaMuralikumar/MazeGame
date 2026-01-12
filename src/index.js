import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Safely handle favicon without breaking the build
const setFavicon = async () => {
  try {
    const favicon = await import('./assets/mazefavicon.jpg');
    const link = document.querySelector('link[rel="icon"]');
    if (link) {
      link.href = favicon.default;
    }
  } catch (err) {
    console.warn("Favicon not found in src/assets/mazefavicon.jpg - skipping.");
  }
};

setFavicon();