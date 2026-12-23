import React, { useState, useEffect, useRef } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  AnimatePresence,
  MotionConfig,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';
import { ArrowUpRight, Menu, X, ArrowRight, Mail, MapPin } from 'lucide-react';
import { ApproachLine, KnotUnderline, ScrollKnot } from '../motion/Knot';
import { DocumentsToPlatform, Odometer, PlanDrawing, VelocityMarquee } from '../motion/Pieces';
import { Blocks } from '../motion/Blocks';
import { Flight } from '../motion/Flight';
import { Team } from '../motion/Team';
import { PaperToScreen } from '../motion/PaperToScreen';
import { ServiceScene } from '../motion/ServiceScene';
import { LangSwitch } from '../LangSwitch';
import { useT } from '../../i18n';
import type { Lang } from '../../pages';
const BASE = import.meta.env.BASE_URL;
const mazixLogo = `${BASE}images/mazix-wordmark.svg`;
const akselImg = `${BASE}images/team/Aksel.webp`;
const oilidImg = `${BASE}images/team/Oilid.webp`;
const miraImg = `${BASE}images/team/Mira.webp`;
const hichamImg = `${BASE}images/team/Hicham.webp`;
const faroukImg = `${BASE}images/team/Farouk.webp`;
const natixisLogo = `${BASE}images/partners/natixis-clean.png`;
const awsLogo = `${BASE}images/partners/aws-clean.png`;
const engieLogo = `${BASE}images/partners/engie-clean.png`;
const uberLogo = `${BASE}images/partners/uber-clean.png`;

/* ============================================================
   MAZIX. Intelligence Engineering.
   Editorial / kinetic studio landing page.
   Palette (loyal to mazix.io):
     paper  #f7f6f2   ink    #0b0d10
     navy   #12355b   steel  #7fa3d1
     taupe  #4a483f / #6e6c64   border #e2e0d8
   ============================================================ */

const CAL = 'https://cal.com/aksel-bouhachmoud-viznln/30min';
const NAV = [
  {
    label: 'Services',
    href: '#services',
  },
  {
    label: 'Use case',
    href: '#use-case',
  },
  {
    label: 'Approach',
    href: '#approach',
  },
  {
    label: 'About',
    href: '#about',
  },
  { label: 'Team', href: '#team' },
  {
    label: 'Contact',
    href: '#contact',
  },
];
const SERVICES = [
  {
    id: '001',
    title: 'Product & Software Engineering',
    blurb:
      'Web software, mobile apps and full-stack products designed and built end to end, from the interface people touch to the infrastructure underneath, including turning proprietary expertise into AI-native products people pay for.',
    tags: ['Full-stack products', 'Web & mobile apps', 'Product & UX'],
    more: { href: '/custom-software/', label: 'More on custom software' },
  },
  {
    id: '002',
    title: 'AI Strategy & Enablement',
    blurb:
      'Finding where AI creates the highest value for your business, sequencing it into a fundable roadmap, and bringing your teams along so the capability actually sticks.',
    tags: ['Opportunity mapping', 'Roadmapping & ROI', 'Team enablement'],
  },
  {
    id: '003',
    title: 'AI Engineering & Agents',
    blurb:
      'Production-grade AI systems, agents and copilots that take real work off people’s plates: grounded, evaluated and integrated with the tools you already run on.',
    tags: ['LLM systems', 'Agents & copilots', 'Evaluation'],
    more: { href: '/ai-agents/', label: 'More on AI agents' },
  },
  {
    id: '004',
    title: 'Intelligent Automation',
    blurb:
      'Automating complex workflows and repetitive processes with dependable systems that people across the organisation actually adopt.',
    tags: ['Workflow automation', 'Ops tooling', 'Human-in-the-loop'],
    more: { href: '/ai-automation/', label: 'More on AI automation' },
  },
  {
    id: '005',
    title: 'Data, Infrastructure & Governance',
    blurb:
      'The pipelines, retrieval and observability foundations intelligence runs on, with privacy, security and data residency built in from day one, not bolted on after.',
    tags: ['Pipelines & RAG', 'MLOps & monitoring', 'Privacy & GDPR'],
  },
];
const USE_CASE = {
  sector: 'Identity World · Personal & organisational development · Sweden',
  title: 'From a coaching method on paper to a complete digital programme.',
  challenge:
    'Identity World had a proprietary coaching method, built from assessments, exercises and coaching sessions, that lived in documents and spreadsheets and was run by hand for every programme.',
  blueprint:
    'Process blueprint, digitization assessment, MVP feasibility study, product specification and a phased roadmap with a fixed quote.',
  build:
    'A multilingual platform covering the full coaching journey, from preparation to coaching day to follow-up, with assessments, interactive exercises and dedicated spaces for participants, coaches and administrators.',
  tags: [
    'Expertise → product',
    'Full-stack platform',
    'Assessments',
    'Swedish · German',
    'EU-hosted · GDPR',
  ],
};
const APPROACH = [
  {
    step: '01',
    title: 'Diagnose',
    body: 'We start with what’s hurting: the bottleneck in your product, your operations or your pipeline. Growth problems are business problems before they are technical ones.',
  },
  {
    step: '02',
    title: 'Define',
    body: 'We define the fix: the scope, the architecture and the measure of success, so everyone knows exactly what we’re building and why it will move the number that matters.',
  },
  {
    step: '03',
    title: 'Design',
    body: 'We design the product around the people who will use it: the interfaces, the workflows and the experience that make a system worth adopting.',
  },
  {
    step: '04',
    title: 'Build',
    body: 'We ship production-grade software that is engineered, observable and maintainable, not experiments that stall after the demo.',
  },
  {
    step: '05',
    title: 'Unlock',
    body: 'We put the system to work, measure its impact, and keep iterating until the bottleneck is gone and the growth it was holding back compounds.',
  },
];
const ENGAGEMENTS = [
  {
    n: '01',
    title: 'Blueprint',
    meta: '2–4 weeks',
    body: 'A fixed-fee diagnostic. We audit your operations, product and data, find what’s actually blocking growth, and hand you an architecture, a roadmap and a firm quote. Yours to keep, whoever builds it.',
  },
  {
    n: '02',
    title: 'Build',
    meta: 'Weeks to months',
    body: 'The Blueprint, delivered end to end for a fixed price and timeline. One accountable team from first commit to production, with optional maintenance after launch.',
  },
];
const PILLARS = [
  {
    n: '01',
    title: 'Senior by default',
    body: 'A small team of experienced engineers. The people you talk to are the people who build.',
  },
  {
    n: '02',
    title: 'Business first',
    body: 'We start from the bottleneck and the number it’s holding back, not from a technology looking for a use.',
  },
  {
    n: '03',
    title: 'Production, not demos',
    body: 'Everything we ship is tested, observable and built to run in your business, not stall after the pilot.',
  },
  {
    n: '04',
    title: 'You stay in control',
    body: 'You own the code, the data and the documentation. Your team can run it without us.',
  },
];
const TEAM = [
  {
    name: 'Aksel',
    role: 'Founder & Principal Architect',
    img: akselImg,
    credential: '',
  },
  {
    name: 'Oilid',
    role: 'AI Solutions',
    img: oilidImg,
    credential: '',
  },
  {
    name: 'Mira',
    role: 'Product Manager',
    img: miraImg,
    credential: '',
  },
  {
    name: 'Hicham',
    role: 'Sales Growth',
    img: hichamImg,
    credential: '',
  },
  {
    name: 'Farouk',
    role: 'Full Stack Engineer',
    img: faroukImg,
    credential: '',
  },
];
const PARTNERS = [
  {
    name: 'Natixis IM',
    img: natixisLogo,
    h: 'h-9 sm:h-10',
  },
  {
    name: 'AWS',
    img: awsLogo,
    h: 'h-10 sm:h-11',
  },
  {
    name: 'ENGIE',
    img: engieLogo,
    h: 'h-9 sm:h-10',
  },
  {
    name: 'Uber',
    img: uberLogo,
    h: 'h-6 sm:h-7',
  },
];
const STATS = [
  {
    value: 12,
    suffix: '+',
    label: 'intelligent systems shipped',
  },
  {
    value: 5,
    suffix: '',
    label: 'industries served',
  },
  {
    value: 98,
    suffix: '%',
    label: 'move from pilot to production',
  },
  {
    value: 12,
    suffix: 'wk',
    label: 'median time to first impact',
  },
];

/* ---- Brand mark ---- */
function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#top" className={`inline-flex items-center ${className}`}>
      <img src={mazixLogo} alt="MAZIX" decoding="async" className="h-5 w-auto" />
    </a>
  );
}

const KEYWORDS = [
  'PRODUCT & UX',
  'SOFTWARE & APPS',
  'AI ENGINEERING',
  'INTELLIGENT AUTOMATION',
  'DATA ARCHITECTURE',
  'INTELLIGENCE ENGINEERING',
];

const HEADLINE = {
  en: {
    before: ['We'],
    accent: ['unlock', 'growth'],
    after: ['for', 'those', 'building', 'what’s', 'next.'],
  },
  fr: {
    before: ['Nous', 'libérons'],
    accent: ['la', 'croissance'],
    after: ['de', 'ceux', 'qui', 'construisent', 'demain.'],
  },
};

/* ---- One headline word, rising on load ---- */
const Rise = ({ i, children }: { i: number; children: React.ReactNode }) => (
  <span className="rise">
    <span style={{ '--i': i } as React.CSSProperties}>{children}</span>
  </span>
);

/* ---- Partner logos (monochrome, slow seamless marquee, pauses on hover) ---- */
function PartnerLogos() {
  const track = [...PARTNERS, ...PARTNERS];
  return (
    <div className="relative mt-10 overflow-hidden">
      <div className="logo-marquee-track flex w-max items-center [animation:logo-marquee_36s_linear_infinite] hover:[animation-play-state:paused]">
        {track.map((p, i) => (
          <div key={i} className="shrink-0 pr-16 sm:pr-24">
            <img
              src={p.img}
              alt={p.name}
              decoding="async"
              loading="lazy"
              className={`${p.h} w-auto max-w-none object-contain opacity-55 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0`}
            />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#f7f6f2] to-transparent sm:w-16" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#f7f6f2] to-transparent sm:w-16" />
    </div>
  );
}

/* ---- Section label ---- */
function SectionTag({
  index,
  children,
  dark = false,
}: {
  index: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] sm:tracking-[0.25em] text-neutral-600">
      <span className={dark ? 'text-[#7fa3d1]' : 'text-[#12355b]'}>/{index}</span>
      <span>{children}</span>
    </div>
  );
}
export const MAZIX = ({ lang }: { lang: Lang }) => {
  const t = useT();
  const head = HEADLINE[lang];
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const move = (e: PointerEvent) =>
      document.querySelectorAll<HTMLElement>('.spot').forEach(el => {
        const b = el.getBoundingClientRect();
        if (b.bottom < -300 || b.top > window.innerHeight + 300) return;
        el.style.setProperty('--mx', `${e.clientX - b.left}px`);
        el.style.setProperty('--my', `${e.clientY - b.top}px`);
      });
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);
  // The bar turns dark while a dark scene is behind it.
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const over = new Set<Element>();
    const io = new IntersectionObserver(
      es => {
        es.forEach(e => (e.isIntersecting ? over.add(e.target) : over.delete(e.target)));
        setDark(over.size > 0);
      },
      { rootMargin: '-34px 0px -90% 0px' }
    );
    document.querySelectorAll('[data-dark]').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  const [activeService, setActiveService] = useState(0);
  const serviceList = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const items = [...(serviceList.current?.children ?? [])];
    const phone = window.innerWidth < 1024;
    const io = new IntersectionObserver(
      es => es.forEach(e => e.isIntersecting && setActiveService(items.indexOf(e.target))),
      { rootMargin: phone ? '-70% 0px -29% 0px' : '-50% 0px -49% 0px' }
    );
    items.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  const [activeStep, setActiveStep] = useState(0);
  // The steps play through while on screen, until someone picks one.
  const [picked, setPicked] = useState(false);
  const approachRef = useRef<HTMLDivElement>(null);
  const approachSeen = useInView(approachRef, { amount: 0.4 });
  const still = useReducedMotion();
  // On large screens the section is pinned and scrolling walks through the steps.
  const approachSection = useRef<HTMLElement>(null);
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(
      '(min-width: 1024px) and (min-height: 840px) and (prefers-reduced-motion: no-preference)'
    );
    const set = () => setPinned(mq.matches);
    set();
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, []);
  const { scrollYProgress: approachProgress } = useScroll({
    target: approachSection,
    offset: ['start start', 'end end'],
  });
  useMotionValueEvent(approachProgress, 'change', v => {
    if (pinned) setActiveStep(Math.min(APPROACH.length - 1, Math.floor(v * APPROACH.length)));
  });
  const pickStep = (i: number, press = false) => {
    if (pinned) {
      const el = approachSection.current;
      if (el && press)
        window.scrollTo({
          top:
            el.offsetTop + ((i + 0.5) / APPROACH.length) * (el.offsetHeight - window.innerHeight),
          behavior: 'smooth',
        });
      return;
    }
    setPicked(true);
    setActiveStep(i);
  };
  useEffect(() => {
    if (pinned || picked || !approachSeen || still || activeStep === APPROACH.length - 1) return;
    const t = setTimeout(() => setActiveStep(s => s + 1), activeStep === 0 ? 1400 : 1900);
    return () => clearTimeout(t);
  }, [pinned, picked, approachSeen, still, activeStep]);
  const fade = {
    initial: {
      y: 16,
    },
    whileInView: {
      y: 0,
    },
    viewport: {
      once: true,
      margin: '-80px',
    },
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  };
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#f7f6f2] font-sans text-[#0b0d10] antialiased selection:bg-[#12355b] selection:text-white">
        {/* ---------- NAV ---------- */}
        <header
          className={`sticky top-0 z-50 border-b md:backdrop-blur-md transition-colors duration-300 ${dark && !menuOpen ? 'on-dark border-white/10 bg-[#0b0d10]/90 md:bg-[#0b0d10]/55' : 'border-neutral-900/10 bg-[#f7f6f2]/95 md:bg-[#f7f6f2]/80'}`}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
            <Logo />
            <nav className="hidden items-center gap-8 md:flex">
              {NAV.map(n => (
                <a
                  key={t(n.label)}
                  href={n.href}
                  className="text-sm text-neutral-600 transition-colors hover:text-[#0b0d10]"
                >
                  {t(n.label)}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <LangSwitch lang={lang} en="/" fr="/fr/" />
              <a
                href={CAL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1.5 rounded-full bg-[#0b0d10] px-4 py-2 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 sm:inline-flex"
              >
                {t('Book a call')} <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                aria-label={t('Toggle menu')}
                onClick={() => setMenuOpen(v => !v)}
                className="grid h-9 w-9 place-items-center rounded-full border border-neutral-900/15 md:hidden"
              >
                {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                initial={{
                  height: 0,
                  opacity: 0,
                }}
                animate={{
                  height: 'auto',
                  opacity: 1,
                }}
                exit={{
                  height: 0,
                  opacity: 0,
                }}
                className="overflow-hidden border-t border-neutral-900/10 md:hidden"
              >
                <div className="flex flex-col gap-1 px-5 py-4">
                  {NAV.map(n => (
                    <a
                      key={t(n.label)}
                      href={n.href}
                      onClick={() => setMenuOpen(false)}
                      className="rounded-lg px-3 py-3 text-base font-medium hover:bg-neutral-900/5"
                    >
                      {t(n.label)}
                    </a>
                  ))}
                  <a
                    href={CAL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0b0d10] px-4 py-3 text-sm font-medium text-white"
                  >
                    {t('Book a call')} <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        {/* ---------- HERO ---------- */}
        <section id="top" className="mx-auto max-w-7xl px-5 pb-16 pt-16 sm:px-8 sm:pt-24">
          <motion.p
            {...fade}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-900/15 bg-white/50 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.12em] sm:tracking-[0.2em] text-neutral-600"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#12355b]" />{' '}
            {t('Intelligence Engineering')}
          </motion.p>
          <motion.h1
            {...fade}
            className="max-w-5xl text-[2.6rem] font-medium leading-[1.1] sm:leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[5.2rem]"
          >
            {head.before.map((w, i) => (
              <React.Fragment key={w}>
                <Rise i={i}>{w}</Rise>{' '}
              </React.Fragment>
            ))}
            <span className="relative isolate inline-block whitespace-nowrap italic text-[#12355b]">
              {head.accent.map((w, i) => (
                <React.Fragment key={w}>
                  {i > 0 && ' '}
                  <Rise i={head.before.length + i}>{w}</Rise>
                </React.Fragment>
              ))}
              <KnotUnderline />
            </span>{' '}
            {head.after.map((w, i) => (
              <React.Fragment key={w}>
                <Rise i={head.before.length + head.accent.length + i}>{w}</Rise>{' '}
              </React.Fragment>
            ))}
          </motion.h1>
          <motion.p
            {...fade}
            transition={{
              ...fade.transition,
              delay: 0.05,
            }}
            className="mt-7 max-w-2xl text-lg text-neutral-600 sm:text-xl"
          >
            {t(
              'MAZIX is a Paris-based AI engineering studio for companies ready for their next level. We find what’s slowing you down, then design and build the software, agents and automation that take you into the AI era.'
            )}
          </motion.p>
          <motion.div
            {...fade}
            transition={{
              ...fade.transition,
              delay: 0.1,
            }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href={CAL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[#0b0d10] px-6 py-3.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
            >
              {t('Book a call')}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-900/20 px-6 py-3.5 text-sm font-medium text-neutral-800 transition-colors hover:bg-white"
            >
              {t('See what we do')}
            </a>
          </motion.div>

          <motion.p
            {...fade}
            transition={{
              ...fade.transition,
              delay: 0.15,
            }}
            className="mt-14 font-mono text-xs uppercase tracking-[0.14em] text-neutral-600 sm:tracking-[0.2em]"
          >
            {t('Based in Paris · Working with teams across Europe')}
          </motion.p>
        </section>

        <Flight book={CAL} />

        <VelocityMarquee items={KEYWORDS.map(t)} />

        <div className="mx-auto max-w-7xl px-5 pt-20 sm:px-8 sm:pt-28">
          <PaperToScreen />
        </div>

        {/* ---------- SERVICES ---------- */}
        <section id="services" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionTag index="01">{t('Our services')}</SectionTag>
          <motion.h2
            {...fade}
            className="max-w-4xl text-3xl font-medium leading-[1.18] sm:leading-[1.05] tracking-[-0.02em] sm:text-5xl"
          >
            {t('Intelligence engineering for zero to one, and one to infinity.')}
          </motion.h2>
          <motion.p
            {...fade}
            transition={{
              ...fade.transition,
              delay: 0.05,
            }}
            className="mt-5 max-w-2xl text-neutral-600"
          >
            {t(
              'One team across product, design, software, AI and data, pointed at whatever is blocking your growth. From first build to company-wide systems.'
            )}
          </motion.p>
          <div className="mt-10 lg:mt-4 lg:grid lg:grid-cols-[1fr_1.25fr] lg:gap-10">
            <div className="sticky top-[4.25rem] z-10 -mx-5 bg-[#f7f6f2] sm:-mx-8 lg:top-0 lg:order-2 lg:mx-0 lg:flex lg:h-screen lg:items-center lg:bg-transparent">
              <Blocks
                kind="services"
                index={activeService}
                className="h-[40svh] cursor-grab active:cursor-grabbing lg:h-[78vh]"
                fallback={<ServiceScene id={SERVICES[activeService].id} />}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-full h-8 bg-gradient-to-b from-[#f7f6f2] to-transparent lg:hidden"
              />
            </div>
            <div ref={serviceList} className="lg:py-[12vh]">
              {SERVICES.map((s, i) => (
                <article
                  key={s.id}
                  className={`flex min-h-[38svh] flex-col justify-center py-10 transition-opacity duration-200 lg:min-h-[46vh] ${activeService === i ? 'opacity-100' : 'opacity-45'}`}
                >
                  <span className="font-mono text-sm text-[#12355b]">//{s.id}</span>
                  <h3 className="mt-3 text-3xl font-medium leading-[1.08] tracking-[-0.02em] sm:text-5xl">
                    {t(s.title)}
                  </h3>
                  <p className="mt-5 max-w-xl text-base text-neutral-700 sm:text-lg">
                    {t(s.blurb)}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {s.tags.map(tag => (
                      <span
                        key={tag}
                        className="rounded-full bg-neutral-950/5 px-3 py-1.5 font-mono text-xs text-neutral-600"
                      >
                        {t(tag)}
                      </span>
                    ))}
                  </div>
                  {s.more && (
                    <a
                      href={t(s.more.href)}
                      className="group mt-7 inline-flex items-center gap-2 self-start font-medium text-[#12355b]"
                    >
                      {t(s.more.label)}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- USE CASE ---------- */}
        <section id="use-case" className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
          <SectionTag index="02">{t('Use case')}</SectionTag>
          <motion.h2
            {...fade}
            className="max-w-4xl text-3xl font-medium leading-[1.18] sm:leading-[1.05] tracking-[-0.02em] sm:text-5xl"
          >
            {t(USE_CASE.title)}
          </motion.h2>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.14em] text-neutral-600 sm:tracking-[0.2em]">
            {t(USE_CASE.sector)}
          </p>
          <DocumentsToPlatform />
          <div className="mt-12 grid gap-px spot overflow-hidden rounded-2xl border border-neutral-900/10 bg-neutral-900/10 md:grid-cols-3">
            {[
              {
                n: '01',
                label: t('The challenge'),
                body: USE_CASE.challenge,
              },
              {
                n: '02',
                label: 'Blueprint',
                body: USE_CASE.blueprint,
              },
              {
                n: '03',
                label: 'Build',
                body: USE_CASE.build,
              },
            ].map(c => (
              <div key={c.n} className="flex flex-col gap-6 bg-[#f7f6f2] p-8">
                <span className="font-mono text-sm text-[#12355b]">{c.n}</span>
                <div>
                  <h3 className="text-xl font-medium tracking-[-0.01em]">{c.label}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">{t(c.body)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {USE_CASE.tags.map(tag => (
              <span
                key={tag}
                className="rounded-full bg-neutral-950/5 px-3 py-1.5 font-mono text-xs text-neutral-600"
              >
                {t(tag)}
              </span>
            ))}
          </div>
        </section>

        {/* ---------- APPROACH ---------- */}
        <section
          ref={approachSection}
          data-dark
          id="approach"
          className="approach-pin border-y border-neutral-900/10 bg-[#0b0d10] text-neutral-100"
        >
          <div className="approach-inner mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] sm:tracking-[0.25em] text-neutral-400">
              <span className="text-[#7fa3d1]">/03</span>
              <span>{t('How we work')}</span>
            </div>
            <motion.h2
              {...fade}
              className="max-w-3xl text-3xl font-medium leading-[1.18] tracking-[-0.02em] sm:leading-[1.05] sm:text-5xl"
            >
              {t('Diagnose. Define. Design. Build. Unlock.')}
            </motion.h2>
            <p className="mt-5 max-w-2xl text-neutral-400">
              {t(
                'We stay pointed at the business problem, not the feature list. Five steps, one accountable team, from first diagnosis to measurable growth.'
              )}
            </p>

            <div ref={approachRef} className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              {/* step selector */}
              <div className="flex flex-col">
                {APPROACH.map((a, i) => (
                  <button
                    key={a.step}
                    aria-pressed={activeStep === i}
                    onMouseEnter={() => pickStep(i)}
                    onFocus={() => pickStep(i)}
                    onClick={() => pickStep(i, true)}
                    className={`flex items-center gap-5 border-t border-white/10 py-5 text-left transition-colors ${activeStep === i ? 'text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
                  >
                    <span className="font-mono text-sm">{a.step}</span>
                    <span className="text-2xl font-medium tracking-[-0.01em] sm:text-3xl">
                      {t(a.title)}
                    </span>
                    {activeStep === i && (
                      <motion.span
                        layoutId="dot"
                        className="ml-auto h-2.5 w-2.5 rounded-full bg-[#7fa3d1]"
                      />
                    )}
                  </button>
                ))}
              </div>
              {/* detail */}
              <div className="order-first lg:order-none relative flex min-h-[430px] flex-col justify-between gap-10 sm:min-h-[480px] rounded-2xl border border-white/10 bg-white/[0.03] p-8 sm:p-12">
                <Blocks
                  kind="approach"
                  index={activeStep}
                  dark
                  className="h-56 cursor-grab active:cursor-grabbing sm:h-72"
                  fallback={<ApproachLine step={activeStep} />}
                />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeStep}
                    initial={{
                      opacity: 0,
                      y: 12,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: -12,
                    }}
                    transition={{
                      duration: 0.35,
                    }}
                  >
                    <h3 className="text-2xl font-medium sm:text-3xl">
                      {t(APPROACH[activeStep].title)}
                    </h3>
                    <p className="mt-4 min-h-[7.5rem] max-w-md text-neutral-400 sm:min-h-[6rem]">
                      {t(APPROACH[activeStep].body)}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- ENGAGEMENT MODELS ---------- */}
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionTag index="04">{t('How we engage')}</SectionTag>
          <motion.h2
            {...fade}
            className="max-w-3xl text-3xl font-medium leading-[1.18] sm:leading-[1.05] tracking-[-0.02em] sm:text-5xl"
          >
            {t('Diagnose first. Then build it properly.')}
          </motion.h2>
          <div className="mt-12 grid gap-px spot overflow-hidden rounded-2xl border border-neutral-900/10 bg-neutral-900/10 md:grid-cols-2">
            {ENGAGEMENTS.map(e => (
              <div key={e.title} className="flex flex-col gap-8 bg-[#f7f6f2] p-8">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-sm text-[#12355b]">{e.n}</span>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] sm:tracking-[0.2em] text-neutral-600">
                    {t(e.meta)}
                  </span>
                </div>
                <PlanDrawing built={e.title === 'Build'} />
                <div>
                  <h3 className="text-xl font-medium tracking-[-0.01em]">{e.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">{t(e.body)}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-lg text-neutral-600">
            {t('Every quote depends on what you need built.')}{' '}
            <a
              href={CAL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#12355b] underline underline-offset-4 hover:text-[#0b0d10]"
            >
              {t('Book a call and ask for yours')}
            </a>
            .
          </p>
        </section>

        {/* ---------- STATS ---------- */}
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {STATS.map(s => (
              <div key={s.label}>
                <div className="text-4xl font-medium tracking-[-0.02em] sm:text-6xl">
                  <Odometer value={s.value} suffix={t(s.suffix)} />
                </div>
                <p className="mt-2 text-sm text-neutral-600">{t(s.label)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- ABOUT US ---------- */}
        <section id="about" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionTag index="05">{t('About us')}</SectionTag>
          <motion.h2
            {...fade}
            className="max-w-4xl text-3xl font-medium leading-[1.18] sm:leading-[1.08] tracking-[-0.02em] sm:text-5xl"
          >
            {t('A small senior team that builds AI systems businesses actually run on.')}
          </motion.h2>
          <motion.p
            {...fade}
            transition={{
              ...fade.transition,
              delay: 0.05,
            }}
            className="mt-6 max-w-3xl text-lg text-neutral-600"
          >
            {t(
              'MAZIX brings product, software, AI and data engineering under one roof, so one accountable team takes you from the first diagnosis to a system in production.'
            )}
          </motion.p>

          {/* pillars */}
          <div className="mt-14 grid gap-px spot overflow-hidden rounded-2xl border border-neutral-900/10 bg-neutral-900/10 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map(p => (
              <div key={p.title} className="flex flex-col gap-6 bg-[#f7f6f2] p-7">
                <span className="font-mono text-sm text-[#12355b]">{p.n}</span>
                <div>
                  <h3 className="text-xl font-medium tracking-[-0.01em]">{t(p.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{t(p.body)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* team — one line, smaller pixelated portraits */}
          <div
            id="team"
            className="mt-20 scroll-mt-24 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] sm:tracking-[0.25em] text-neutral-600"
          >
            <span className="text-[#12355b]">◇</span>
            <span>{t('The MAZIX team')}</span>
          </div>
          <Team people={TEAM.map(p => ({ ...p, role: t(p.role) }))} />

          {/* team experience — moving colour logos */}
          <div className="mt-16 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] sm:tracking-[0.25em] text-neutral-600">
            <span className="text-[#12355b]">◇</span>
            <span>{t('Team experience')}</span>
          </div>
          <p className="mt-4 max-w-2xl text-neutral-600">
            {t(
              'MAZIX is built by engineers and operators with experience scaling systems in complex organisations.'
            )}
          </p>
          <PartnerLogos />
        </section>

        {/* ---------- CTA / CONTACT ---------- */}
        <section id="contact" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
          <div className="rounded-[2rem] bg-[#0b0d10] px-7 py-16 text-white sm:px-16 sm:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
              <div className="lg:order-1">
                <p className="font-mono text-xs uppercase tracking-[0.14em] sm:tracking-[0.25em] text-neutral-400">
                  {t('Let’s unblock your growth')}
                </p>
                <h2 className="mt-6 max-w-4xl text-3xl font-medium leading-[1.18] tracking-[-0.02em] sm:leading-[1.05] sm:text-6xl">
                  {t('Something is slowing you down. Let’s find it, and build the fix.')}
                </h2>
                <p className="mt-6 max-w-2xl text-lg text-neutral-400">
                  {t(
                    'Tell us where things are stuck. In 30 minutes we’ll pinpoint the bottleneck and tell you honestly whether AI, software, or neither is the fix.'
                  )}
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <a
                    href={CAL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#f7f6f2] px-7 py-3.5 text-sm font-semibold text-[#0b0d10] transition-transform hover:-translate-y-0.5"
                  >
                    {t('Book a call')}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                  <a
                    href="mailto:contact@mazix.io"
                    className="inline-flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-[#7fa3d1]" /> contact@mazix.io
                  </a>
                </div>
                <div className="mt-8 inline-flex items-center gap-2 text-sm text-neutral-400">
                  <MapPin className="h-4 w-4 text-[#7fa3d1]" /> 41 Rue de Douai, 75009 Paris, France
                </div>
              </div>
              <a
                href={CAL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('Open the booking calendar')}
                className="block lg:order-2"
              >
                <Blocks
                  kind="calendar"
                  dark
                  className="h-[20rem] cursor-pointer sm:h-[30rem]"
                  fallback={<ScrollKnot />}
                />
              </a>
            </div>
          </div>
        </section>

        {/* ---------- FOOTER ---------- */}
        <footer className="border-t border-neutral-900/10">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-3">
            <div>
              <Logo />
              <p className="mt-4 max-w-xs text-sm text-neutral-500">
                {t('The AI engineering studio that helps ambitious companies unblock growth.')}
              </p>
            </div>
            <div className="text-sm">
              <p className="font-mono text-xs uppercase tracking-[0.14em] sm:tracking-[0.25em] text-neutral-600">
                {t('Contact')}
              </p>
              <a
                href="mailto:contact@mazix.io"
                className="mt-3 block text-neutral-700 transition-colors hover:text-[#0b0d10]"
              >
                contact@mazix.io
              </a>
              <p className="mt-1 text-neutral-500">41 Rue de Douai, 75009 Paris, France</p>
              <a
                href={CAL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 font-medium text-[#12355b] transition-colors hover:text-[#0b0d10]"
              >
                {t('Book a call')} <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="flex flex-col gap-3 text-sm md:items-end">
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {NAV.map(n => (
                  <a
                    key={t(n.label)}
                    href={n.href}
                    className="text-neutral-600 transition-colors hover:text-[#0b0d10]"
                  >
                    {t(n.label)}
                  </a>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 md:mt-auto md:justify-end">
                <a
                  href={`${BASE}mentions-legales.html`}
                  className="text-neutral-600 transition-colors hover:text-[#0b0d10]"
                >
                  Mentions légales &amp; confidentialité
                </a>
                <p className="font-mono text-xs uppercase tracking-[0.12em] sm:tracking-[0.2em] text-neutral-600">
                  © 2026 MAZIX SASU
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
};
export default MAZIX;
