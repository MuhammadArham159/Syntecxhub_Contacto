import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { ContactProvider } from './context/ContactContext.jsx';
import './index.css';

// ── Unregister any stale service workers (e.g. from WeatherPulse) ──
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    registrations.forEach((sw) => sw.unregister());
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <ContactProvider>
          <App />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '0.9rem',
                borderRadius: '12px',
                boxShadow: '0 8px 32px rgba(0,31,61,0.12)',
                border: '1px solid rgba(0,31,61,0.06)'
              },
              success: { iconTheme: { primary: '#FA8112', secondary: '#fff' } }
            }}
          />
        </ContactProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);