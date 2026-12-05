import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import './styles/fonts.css';
import './styles/tokens.css';
import './styles/global.css';
import './styles/components.css';
import App from './App';
import { portfolio } from './data/portfolio';
import { applyThemeToDocument } from './theme/themes';

applyThemeToDocument(portfolio.site.activeTheme);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
