import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import App from './App';
import { ProfileProvider } from './ProfileContext';
import { AdminProvider } from './AdminContext';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <ProfileProvider>
          <AdminProvider>
            <App />
          </AdminProvider>
        </ProfileProvider>
      </MotionConfig>
    </BrowserRouter>
  </React.StrictMode>
);
