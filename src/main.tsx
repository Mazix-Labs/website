import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource/reenie-beanie/latin-400.css';
import './index.css';
import './components/motion/motion.css';
import App from './App.tsx';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
// The build writes the page into index.html, so the browser only attaches to it.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
