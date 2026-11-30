import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/app.css';
import App from './App.jsx';
import { ThemeColorProvider } from './components/theme/ThemeColorProvider.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeColorProvider>
      <App />
    </ThemeColorProvider>
  </StrictMode>,
);

