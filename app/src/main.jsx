import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import '@fontsource-variable/anybody/standard.css';
import '@fontsource-variable/instrument-sans';
import 'lenis/dist/lenis.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/pages.css';
import App from './App';
import { StoreProvider } from './store';

createRoot(document.getElementById('root')).render(
  <MotionConfig reducedMotion="user">
    <HashRouter>
      <StoreProvider>
        <App />
      </StoreProvider>
    </HashRouter>
  </MotionConfig>,
);
