import { Landing } from './components/Landing';
import { MAZIX } from './components/generated/MAZIX';
import { LangContext } from './i18n';
import { PAGES } from './pages';

export default function App({ path }: { path: string }) {
  const at = path.replace(/index\.html$/, '').replace(/\/?$/, '/');
  const page = PAGES.find(p => p.path === at);
  if (page) return <Landing page={page} />;
  const lang = at === '/fr/' ? 'fr' : 'en';
  return (
    <LangContext.Provider value={lang}>
      <MAZIX lang={lang} />
    </LangContext.Provider>
  );
}
