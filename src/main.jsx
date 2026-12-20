import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Styles globaux EN PREMIER : les CSS des composants (importés ensuite) peuvent ainsi les surcharger.
import './styles/base.css';
import './styles/animations.css';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import AppProviders from './providers/AppProviders.jsx';

// BrowserRouter doit envelopper tout ce qui utilise le routage (Link, useNavigate…).
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AppProviders>
        <App />
      </AppProviders>
    </BrowserRouter>
  </StrictMode>
);
