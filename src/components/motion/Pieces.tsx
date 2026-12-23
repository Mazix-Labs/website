import { useT } from '../../i18n';
import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from 'framer-motion';

/* Keyword band that picks up speed with the scroll. */
export function VelocityMarquee({ items }: { items: string[] }) {
  const still = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);
  const { scrollY } = useScroll();
  const speed = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const skew = useTransform(speed, [-2500, 0, 2500], [8, 0, -8], { clamp: true });
  const base = useMotionValue(0);
  const x = useTransform(base, n => `${n}%`);
  useAnimationFrame((_, dt) => {
    if (still || !seen) return;
    const push = Math.max(-14, Math.min(14, speed.get() / 160));
    let n = base.get() - (2.2 + push) * (Math.min(dt, 50) / 1000);
    n = (((n % 50) + 50) % 50) - 50;
    base.set(n);
  });
  return (
    <div
      ref={ref}
      className="relative flex overflow-hidden border-y border-neutral-900/10 bg-[#0b0d10] py-5"
    >
      <motion.div
        className="flex shrink-0 items-center whitespace-nowrap"
        style={{ x, skewX: skew }}
      >
        {[...items, ...items, ...items, ...items].map((it, i) => (
          <span
            key={i}
            aria-hidden={i >= items.length}
            className="flex items-center gap-8 pr-8 text-sm font-medium tracking-[0.12em] text-neutral-400 sm:tracking-[0.2em]"
          >
            {it}
            <span className="text-[#7fa3d1]">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* Digits roll into place like a mechanical counter. */
export function Odometer({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: '-60px' });
  const still = useReducedMotion();
  return (
    <span ref={ref} className="inline-flex">
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      {String(value)
        .split('')
        .map((c, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="inline-block h-[1.15em] overflow-hidden leading-[1.15]"
          >
            <motion.span
              className="block"
              initial={false}
              animate={{
                y:
                  seen && !still
                    ? ['0em', `${-1.15 * (10 + Number(c))}em`]
                    : `${-1.15 * (10 + Number(c))}em`,
              }}
              transition={{ duration: seen ? 0.8 + i * 0.15 : 0, ease: [0.16, 1, 0.3, 1] }}
            >
              {Array.from({ length: 20 }, (_, n) => (
                <span key={n} className="block tabular-nums">
                  {n % 10}
                </span>
              ))}
            </motion.span>
          </span>
        ))}
      <span aria-hidden="true" className="leading-[1.15]">
        {suffix}
      </span>
    </span>
  );
}

/* Portraits resolve from coarse blocks to a sharp photo. */
export function PixelPortrait({ src, alt }: { src: string; alt: string }) {
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const timer = useRef(0);
  const seen = useInView(box, { once: true, margin: '-80px' });
  const still = useReducedMotion();
  const play = (steps: number[]) => {
    const im = img.current;
    const c = canvas.current;
    if (!im || !c || still) return;
    clearTimeout(timer.current);
    const next = (i: number) => {
      if (i === steps.length) {
        c.style.visibility = 'hidden';
        return;
      }
      c.width = steps[i];
      c.height = Math.round(steps[i] * 1.25);
      c.getContext('2d')?.drawImage(im, 0, 0, c.width, c.height);
      c.style.visibility = 'visible';
      timer.current = window.setTimeout(() => next(i + 1), 70);
    };
    if (im.complete && im.naturalWidth) next(0);
    else im.addEventListener('load', () => next(0), { once: true });
  };
  useEffect(() => {
    if (seen) play([4, 6, 9, 14, 22, 36, 60]);
    return () => clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen]);
  return (
    <div
      ref={box}
      onPointerEnter={() => play([9, 16, 28, 50])}
      className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-neutral-200"
    >
      <img
        ref={img}
        src={src}
        alt={alt}
        width="800"
        height="1000"
        decoding="async"
        className="h-full w-full object-cover object-center grayscale"
      />
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full grayscale [image-rendering:pixelated]"
        style={{ visibility: 'hidden' }}
      />
      <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-black/10" />
    </div>
  );
}

/* Loose documents gather into one platform as the page scrolls. */
const SPACES = [
  ['Participants', ['Assessments', 'Exercises', 'Preparation']],
  ['Coaches', ['Coaching day', 'Session notes', 'Follow-up']],
  ['Administrators', ['Programmes', 'People', 'Schedule']],
] as const;
const LOOSE = [
  [3, 8, -14],
  [62, 60, 9],
  [30, 4, 7],
  [70, 2, 12],
  [8, 62, 10],
  [40, 66, -8],
  [50, 30, -11],
  [20, 36, 15],
  [74, 34, -6],
];
function Doc({ p, i, label }: { p: MotionValue<number>; i: number; label: string }) {
  const c = Math.floor(i / 3);
  const r = i % 3;
  const [lx, ly, rot] = LOOSE[i];
  const s = i * 0.035;
  const q = useTransform(p, [s, 0.68 + s], [0, 1], { clamp: true });
  const left = useTransform(q, t => `${lx + (3 + c * 32.4 - lx) * t}%`);
  const top = useTransform(q, t => `${ly + (24 + r * 24 - ly) * t}%`);
  const rotate = useTransform(q, [0, 1], [rot, 0]);
  const backgroundColor = useTransform(q, [0.6, 1], ['#fffdf3', '#e4ecf5']);
  const borderRadius = useTransform(q, [0.6, 1], [1, 9]);
  return (
    <motion.div
      style={{ left, top, rotate, backgroundColor, borderRadius }}
      className="absolute flex h-[19%] w-[29%] items-center border border-neutral-900/15 px-2 text-[11px] font-medium leading-tight sm:px-4 sm:text-sm"
    >
      {label}
    </motion.div>
  );
}
export function DocumentsToPlatform() {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.65'] });
  const spring = useSpring(scrollYProgress, { stiffness: 240, damping: 36 });
  const done = useMotionValue(1);
  const p = still ? done : spring;
  const frame = useTransform(p, [0.55, 0.95], [0, 1]);
  return (
    <div ref={ref} aria-hidden="true" className="relative mt-12 h-72 sm:h-96">
      <motion.div
        style={{ opacity: frame }}
        className="absolute inset-0 overflow-hidden rounded-2xl border border-neutral-900/15 bg-white"
      >
        <div className="flex h-[17%] items-center bg-[#12355b] pl-[3%] text-[11px] font-medium text-white sm:text-sm">
          {SPACES.map(([who]) => (
            <span key={who} className="w-[32.4%]">
              {t(who)}
            </span>
          ))}
        </div>
      </motion.div>
      {SPACES.flatMap(([, d]) => d).map((label, i) => (
        <Doc key={label} p={p} i={i} label={t(label)} />
      ))}
    </div>
  );
}

/* The same system twice: drawn as a plan, then built. */
const BOXES = [
  [14, 62, 74, 40, 'Request'],
  [130, 14, 84, 40, 'Rules'],
  [130, 110, 84, 40, 'Records'],
  [256, 62, 78, 40, 'Result'],
] as const;
const WIRES = [
  'M88 82H108V34H130',
  'M88 82H108V130H130',
  'M214 34H236V82H256',
  'M214 130H236V82H256',
];
export function PlanDrawing({ built }: { built: boolean }) {
  const say = useT();
  const ref = useRef<SVGSVGElement>(null);
  const seen = useInView(ref, { once: true, margin: '-90px' });
  const live = useInView(ref);
  const still = useReducedMotion();
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (seen) setOn(true);
  }, [seen]);
  const t = (delay: number, duration = 0.7) => ({
    duration: still ? 0 : duration * 0.6,
    delay: still ? 0 : delay * 0.5,
  });
  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 348 164"
      className="w-full max-w-md overflow-visible"
    >
      {WIRES.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="#12355b"
          strokeWidth={built ? 2.5 : 1.5}
          initial={false}
          animate={{ pathLength: on ? 1 : 0 }}
          transition={t(0.5 + i * 0.15)}
        />
      ))}
      {built &&
        on &&
        live &&
        WIRES.map(d => (
          <path
            key={d}
            d={d}
            className="flow-dash"
            fill="none"
            stroke="#7fa3d1"
            strokeWidth="2.5"
          />
        ))}
      {BOXES.map(([x, y, w, h, label], i) => (
        <g key={label}>
          <motion.rect
            x={x}
            y={y}
            width={w}
            height={h}
            rx={built ? 10 : 0}
            stroke="#12355b"
            strokeWidth="1.5"
            initial={false}
            animate={{
              pathLength: on ? 1 : 0,
              fill: built && on ? (i === 3 ? '#12355b' : '#dbe6f3') : 'rgba(247,246,242,1)',
            }}
            transition={t(i * 0.18)}
          />
          {!built && (
            <motion.path
              d={`M${x} ${y - 7}H${x + w}M${x} ${y - 10}V${y - 4}M${x + w} ${y - 10}V${y - 4}`}
              stroke="#7fa3d1"
              fill="none"
              initial={false}
              animate={{ opacity: on ? 1 : 0 }}
              transition={t(1.1 + i * 0.1)}
            />
          )}
          <motion.text
            x={x + w / 2}
            y={y + h / 2 + 4.5}
            textAnchor="middle"
            fontSize="13"
            initial={false}
            animate={{ opacity: on ? 1 : 0 }}
            transition={t(0.4 + i * 0.18)}
            fill={built && i === 3 ? '#fff' : '#0b0d10'}
          >
            {say(label)}
          </motion.text>
        </g>
      ))}
    </svg>
  );
}
