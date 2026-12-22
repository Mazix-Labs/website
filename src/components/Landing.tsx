import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CAL, PAGES, type Page } from '../pages';
import { Blocks } from './motion/Blocks';
import { ServiceScene } from './motion/ServiceScene';

const WORDS = {
  en: {
    home: '/',
    book: 'Book a call',
    swap: 'FR',
    swapLabel: 'Voir cette page en français',
    faq: 'Questions people ask us',
    more: 'More of what we build',
    end: 'Something is slowing you down. Let’s find it, and build the fix.',
    endSub: 'Thirty minutes, and a straight answer on whether AI, software or neither is the fix.',
    legal: 'Legal notice',
  },
  fr: {
    home: '/fr/',
    book: 'Réserver un appel',
    swap: 'EN',
    swapLabel: 'Read this page in English',
    faq: 'Les questions qu’on nous pose',
    more: 'Ce que nous construisons aussi',
    end: 'Quelque chose vous ralentit. Trouvons-le, et construisons la solution.',
    endSub: 'Trente minutes, et une réponse franche : l’IA, un logiciel, ou ni l’un ni l’autre.',
    legal: 'Mentions légales',
  },
};

export function Landing({ page }: { page: Page }) {
  const t = WORDS[page.lang];
  const pages = PAGES.filter(p => p.lang === page.lang && p.path !== '/fr/');
  const h2 =
    'font-[family-name:var(--font-display)] text-3xl font-medium leading-[1.1] tracking-[-0.02em] sm:text-4xl';
  const book = (cls: string) => (
    <a
      href={CAL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-transform hover:-translate-y-0.5 ${cls}`}
    >
      {t.book} <ArrowUpRight className="h-4 w-4" />
    </a>
  );
  return (
    <div className="min-h-screen w-full bg-[#f7f6f2] font-sans text-[#0b0d10] antialiased selection:bg-[#12355b] selection:text-white">
      <header className="sticky top-0 z-50 border-b border-neutral-900/10 bg-[#f7f6f2]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href={t.home} aria-label="MAZIX">
            <img
              src="/images/mazix-wordmark.svg"
              alt="MAZIX"
              width="117"
              height="20"
              className="h-5 w-auto"
            />
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {pages.map(p => (
              <a
                key={p.path}
                href={p.path}
                aria-current={p === page ? 'page' : undefined}
                className="text-sm text-neutral-600 transition-colors hover:text-[#0b0d10] aria-[current]:font-medium aria-[current]:text-[#12355b]"
              >
                {p.menu}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href={page.other}
              aria-label={t.swapLabel}
              className="px-2 py-2 text-sm font-medium text-neutral-600 hover:text-[#0b0d10]"
            >
              {t.swap}
            </a>
            {book('bg-[#0b0d10] px-4 py-2 text-white')}
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-6 px-5 pb-10 pt-12 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pt-6">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-[2.4rem] font-medium leading-[1.06] tracking-[-0.03em] sm:text-6xl">
              {page.h1}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-neutral-600">{page.intro}</p>
            <div className="mt-8">{book('bg-[#0b0d10] px-6 py-3.5 text-white')}</div>
          </div>
          <Blocks
            kind="services"
            index={page.scene}
            className="h-[42svh] cursor-grab active:cursor-grabbing lg:h-[74vh]"
            fallback={<ServiceScene id={`00${page.scene + 1}`} />}
          />
        </section>

        {page.sections.map(s => (
          <section key={s.h} className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-6 border-t border-neutral-900/15 py-14 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:py-20">
              <h2 className={h2}>{s.h}</h2>
              <div>
                {s.p?.map(x => (
                  <p key={x} className="mb-5 max-w-2xl text-lg leading-relaxed text-neutral-700">
                    {x}
                  </p>
                ))}
                {s.list && (
                  <dl className="divide-y divide-neutral-900/10">
                    {s.list.map(([k, v]) => (
                      <div key={k} className="grid gap-1 py-5 sm:grid-cols-[1fr_1.7fr] sm:gap-8">
                        <dt className="font-medium">{k}</dt>
                        <dd className="text-neutral-600">{v}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </div>
          </section>
        ))}

        <section className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 border-t border-neutral-900/15 py-14 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:py-20">
            <h2 className={h2}>{t.faq}</h2>
            <div className="space-y-9">
              {page.faq.map(([q, a]) => (
                <div key={q}>
                  <h3 className="text-xl font-medium">{q}</h3>
                  <p className="mt-2 max-w-2xl text-neutral-600">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
          <div className="border-t border-neutral-900/15 pt-14">
            <h2 className={h2}>{page.path === '/fr/' ? 'Voir en détail' : t.more}</h2>
            <ul className="mt-6">
              {pages
                .filter(p => p !== page)
                .map(p => (
                  <li key={p.path} className="border-b border-neutral-900/10">
                    <a
                      href={p.path}
                      className="group flex items-center justify-between gap-6 py-5 text-xl"
                    >
                      {p.menu}
                      <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
          <div className="rounded-[2rem] bg-[#0b0d10] px-6 py-16 text-white sm:px-16 sm:py-24">
            <h2 className={`${h2} max-w-3xl sm:text-5xl`}>{t.end}</h2>
            <p className="mb-9 mt-6 max-w-xl text-lg text-white/70">{t.endSub}</p>
            {book('bg-[#f7f6f2] px-6 py-3.5 text-[#0b0d10]')}
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-900/10">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-x-10 gap-y-3 px-5 py-10 text-sm text-neutral-600 sm:px-8">
          <p>MAZIX SASU, 41 Rue de Douai, 75009 Paris, France</p>
          <a href="mailto:contact@mazix.io" className="hover:text-[#0b0d10]">
            contact@mazix.io
          </a>
          <a href="/mentions-legales.html" className="hover:text-[#0b0d10]">
            {t.legal}
          </a>
        </div>
      </footer>
    </div>
  );
}
