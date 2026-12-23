import { createContext, useCallback, useContext } from 'react';
import { FR } from './fr';
import type { Lang } from './pages';

export const LangContext = createContext<Lang>('en');

/** Lines with no French version. The build stops if there are any. */
export const missing = new Set<string>();

/** Returns a function that gives a line in the language of the page. The
    English line is the key, so the pages stay readable in the code. */
export function useT() {
  const lang = useContext(LangContext);
  return useCallback(
    (s: string) => {
      if (lang === 'en' || !s) return s;
      const fr = FR[s];
      if (fr === undefined) {
        missing.add(s);
        return s;
      }
      // French puts a space before these marks, and it must not break the line.
      return fr.replace(/ (?=[:;?!»])/g, '\u00a0');
    },
    [lang]
  );
}
