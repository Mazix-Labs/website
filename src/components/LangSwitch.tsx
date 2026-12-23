import type { Lang } from '../pages';

/* Drawn flags, because Windows shows flag emoji as letters. */
const FLAGS = {
  en: (
    <>
      <path fill="#012169" d="M0 0h60v30H0z" />
      <path stroke="#fff" strokeWidth="6" d="m0 0 60 30m0-30L0 30" />
      <path stroke="#c8102e" strokeWidth="2.4" d="m0 0 60 30m0-30L0 30" />
      <path stroke="#fff" strokeWidth="10" d="M30 0v30M0 15h60" />
      <path stroke="#c8102e" strokeWidth="6" d="M30 0v30M0 15h60" />
    </>
  ),
  fr: (
    <>
      <path fill="#fff" d="M0 0h60v30H0z" />
      <path fill="#002654" d="M15 0h10v30H15z" />
      <path fill="#ce1126" d="M35 0h10v30H35z" />
    </>
  ),
};

/* One flag for each language. The one in use has a ring around it. */
export function LangSwitch({ lang, en, fr }: { lang: Lang; en: string; fr: string }) {
  return (
    <div className="flex items-center" role="group" aria-label="Language / Langue">
      {(['en', 'fr'] as const).map(l => (
        <a
          key={l}
          href={l === 'en' ? en : fr}
          lang={l}
          hrefLang={l}
          aria-label={l === 'en' ? 'English' : 'Français'}
          aria-current={l === lang ? 'true' : undefined}
          className={`flag grid h-10 w-9 place-items-center transition-opacity ${l === lang ? '' : 'opacity-55 hover:opacity-100'}`}
        >
          <svg
            viewBox="15 0 30 30"
            aria-hidden="true"
            className={`h-[22px] w-[22px] rounded-full ${l === lang ? 'ring-2 ring-[#12355b] ring-offset-2 ring-offset-[#f7f6f2]' : ''}`}
          >
            {FLAGS[l]}
          </svg>
        </a>
      ))}
    </div>
  );
}
