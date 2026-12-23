import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Builder } from './Builder';
import { useT } from '../../i18n';

const LINES = [
  { at: [-1, 0, 0.13, 0.18], text: 'Your company is a storm of ideas, messages, files and tools.' },
  { at: [0.21, 0.26, 0.36, 0.4], text: 'We give every piece a place.' },
  { at: [0.42, 0.47, 0.56, 0.6], text: 'Then we build your next level.' },
  { at: [0.63, 0.67, 0.78, 0.82], text: 'Ready for the AI era.' },
];

function Line({ p, at, text }: { p: MotionValue<number>; at: number[]; text: string }) {
  const opacity = useTransform(p, at, [0, 1, 1, 0]);
  const y = useTransform(p, at, [50, 0, 0, -50]);
  return (
    <motion.p
      style={{ opacity, y }}
      className="absolute inset-x-5 bottom-[11vh] max-w-3xl font-[family-name:var(--font-display)] text-[2.4rem] font-medium leading-[1.04] tracking-[-0.03em] text-white sm:inset-x-10 sm:text-6xl lg:text-7xl"
    >
      {text}
    </motion.p>
  );
}

/* Scroll-driven film: a storm of messages, sheets, charts, code and paper becomes a city that spells MAZIX. */
export function Flight({ book }: { book: string }) {
  const t = useT();
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const { scrollYProgress: enter } = useScroll({
    target: section,
    offset: ['start 0.9', 'start start'],
  });
  const clipPath = useTransform(enter, v => `inset(0 ${(1 - v) * 4.5}% round ${(1 - v) * 2}rem)`);
  const end = useTransform(scrollYProgress, [0.93, 0.985], [0, 1]);
  const endPointer = useTransform(end, v => (v > 0.5 ? 'auto' : 'none'));
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const c = canvas.current;
    if (!c || failed) return;
    let stop = false;
    let clean = () => {};
    import('./flightScene')
      .then(({ createFlight }) => {
        if (stop) return;
        const scene = createFlight(
          c,
          window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768
        );
        let raf = 0;
        let last = 0;
        const loop = (now: number) => {
          const dt = last ? (now - last) / 1000 : 0.016;
          last = now;
          scene.frame(scrollYProgress.get(), dt);
          raf = requestAnimationFrame(loop);
        };
        const seen = new IntersectionObserver(([e]) => {
          cancelAnimationFrame(raf);
          last = 0;
          if (e.isIntersecting && !still) raf = requestAnimationFrame(loop);
        });
        const fit = new ResizeObserver(() => {
          scene.size();
          if (still) scene.frame(1, 0.016, true);
        });
        const move = (e: PointerEvent) => {
          if (e.pointerType === 'mouse')
            scene.pointer(
              (e.clientX / window.innerWidth) * 2 - 1,
              (e.clientY / window.innerHeight) * 2 - 1
            );
        };
        seen.observe(c);
        fit.observe(c);
        window.addEventListener('pointermove', move, { passive: true });
        clean = () => {
          cancelAnimationFrame(raf);
          seen.disconnect();
          fit.disconnect();
          window.removeEventListener('pointermove', move);
          scene.dispose();
        };
      })
      .catch(() => setFailed(true));
    return () => {
      stop = true;
      clean();
    };
  }, [scrollYProgress, still, failed]);

  if (failed)
    return (
      <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
        <Builder />
      </div>
    );
  return (
    <section
      ref={section}
      data-dark
      data-film
      aria-label={t('From scattered work to one running system')}
      className={still ? 'relative h-screen' : 'relative h-[340vh]'}
    >
      <motion.div
        style={still ? undefined : { clipPath }}
        className="sticky top-0 h-screen overflow-hidden bg-[#0b0d10] [height:100svh]"
      >
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#0b0d10] via-[#0b0d10]/60 to-transparent"
        />
        {!still &&
          LINES.map(l => <Line key={l.text} p={scrollYProgress} at={l.at} text={t(l.text)} />)}
        <motion.div
          style={still ? undefined : { opacity: end, pointerEvents: endPointer }}
          className="absolute inset-x-5 bottom-[11vh] flex flex-col items-center gap-7 text-center text-white"
        >
          <p className="max-w-2xl font-[family-name:var(--font-display)] text-3xl font-medium leading-tight tracking-[-0.02em] sm:text-5xl">
            {t('What should we build for you?')}
          </p>
          <a
            href={book}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#f7f6f2] px-7 py-3.5 text-sm font-semibold text-[#0b0d10] transition-transform hover:-translate-y-0.5"
          >
            {t('Book a call')}
          </a>
        </motion.div>
        {!still && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: bar }}
            className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[#7fa3d1]"
          />
        )}
      </motion.div>
    </section>
  );
}
