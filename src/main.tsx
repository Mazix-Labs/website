import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource/reenie-beanie/latin-400.css';
import './index.css';
import './components/motion/motion.css';
import App from './App.tsx';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App path={window.location.pathname} />
  </StrictMode>
);
// The build writes the page into index.html, so the browser only attaches to it.
// With reduced motion the markup differs from the built one, so draw it afresh.
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (root.firstElementChild && !still) hydrateRoot(root, app);
else createRoot(root).render(app);
