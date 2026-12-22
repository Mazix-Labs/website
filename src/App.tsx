import { Landing } from './components/Landing';
import { MAZIX } from './components/generated/MAZIX';
import { PAGES } from './pages';

export default function App({ path }: { path: string }) {
  const page = PAGES.find(p => p.path === path.replace(/index\.html$/, '').replace(/\/?$/, '/'));
  return page ? <Landing page={page} /> : <MAZIX />;
}
