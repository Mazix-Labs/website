import { useEffect, useRef } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';

/* The site's motif: a line with a knot in it. knot = 1 is tangled, 0 is straight.
   rise lifts the right end, for growth. */
const N = 150;
export function knotPath(knot: number, w: number, h: number, rise = 0) {
  let d = '';
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const env = Math.exp(-(((t - 0.5) / 0.17) ** 2)) * knot;
    const a = t * Math.PI * 2;
    const x = t * w + env * w * 0.13 * (Math.sin(a * 7) + 0.6 * Math.sin(a * 3 + 1));
    const y =
      h / 2 +
      env * h * 0.3 * (Math.cos(a * 5 + 0.6) + 0.55 * Math.sin(a * 8)) -
      rise * h * 0.36 * (2 * t * t * (3 - 2 * t) - 1);
    d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

/* Underline that starts tangled and pulls straight once, on load. */
export function KnotUnderline() {
  const still = useReducedMotion();
  const k = useMotionValue(0);
  const d = useTransform(k, v => knotPath(v, 400, 60));
  useEffect(() => {
    if (still) return;
    k.set(1);
    const c = animate(k, 0, { delay: 0.25, duration: 0.9, ease: [0.6, 0, 0.1, 1] });
    return () => c.stop();
  }, [k, still]);
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 60"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -bottom-[0.32em] -z-10 left-0 h-[0.62em] w-full overflow-visible"
    >
      <motion.path
        d={d}
        fill="none"
        stroke="#7fa3d1"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Scroll pulls the knot out of the line. */
export function ScrollKnot() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.95', 'start 0.3'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 220, damping: 34 });
  const d = useTransform(smooth, v => knotPath(Math.max(0, 1 - v), 1000, 160));
  const glow = useTransform(smooth, [0.75, 1], [0, 1]);
  return (
    <div ref={ref} aria-hidden="true" className="mb-10 h-24 sm:h-36">
      <svg
        viewBox="0 0 1000 160"
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
      >
        <motion.path
          d={d}
          fill="none"
          stroke="#7fa3d1"
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
        />
        <motion.path
          d="M0 80H1000"
          className="flow-dash"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
          style={{ opacity: glow }}
        />
      </svg>
    </div>
  );
}

const STATES = [
  { knot: 1, rise: 0 },
  { knot: 0.8, rise: 0 },
  { knot: 0.38, rise: 0 },
  { knot: 0, rise: 0 },
  { knot: 0, rise: 1 },
];
const NODES = [0.14, 0.38, 0.62, 0.86];
const W = 520;
const H = 200;

function Node({ t, rise, step }: { t: number; rise: MotionValue<number>; step: number }) {
  const y = useTransform(rise, r => H / 2 - r * H * 0.36 * (2 * t * t * (3 - 2 * t) - 1));
  return (
    <motion.g style={{ x: t * W, y }}>
      <motion.rect
        x={-11}
        y={-11}
        width={22}
        height={22}
        rx={6}
        initial={false}
        animate={{ scale: step >= 2 ? 1 : 0, fill: step >= 3 ? '#7fa3d1' : '#0b0d10' }}
        transition={{ duration: 0.45, delay: step === 2 ? t * 0.5 : 0 }}
        stroke="#7fa3d1"
        strokeWidth="2"
      />
    </motion.g>
  );
}

/* One line, five steps: found, measured, drawn, built, running. */
export function ApproachLine({ step }: { step: number }) {
  const still = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const seen = useInView(ref);
  const knot = useMotionValue(1);
  const rise = useMotionValue(0);
  const d = useTransform([knot, rise], ([k, r]: number[]) => knotPath(k, W, H, r));
  useEffect(() => {
    const o = still ? { duration: 0 } : { duration: 0.6, ease: [0.6, 0, 0.15, 1] as const };
    const a = animate(knot, STATES[step].knot, o);
    const b = animate(rise, STATES[step].rise, o);
    return () => {
      a.stop();
      b.stop();
    };
  }, [step, knot, rise, still]);
  return (
    <svg ref={ref} aria-hidden="true" viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible">
      <motion.circle
        cx={W / 2}
        cy={H / 2}
        r={84}
        fill="none"
        stroke="#fff"
        strokeWidth="1.5"
        initial={false}
        animate={{ opacity: step === 0 ? 0.9 : 0, scale: step === 0 ? 1 : 1.25 }}
        transition={{ duration: 0.5 }}
      />
      <motion.g
        initial={false}
        animate={{ opacity: step === 1 ? 1 : 0 }}
        stroke="#fff"
        strokeWidth="1.5"
        fill="none"
      >
        <rect x={W / 2 - 118} y={16} width={236} height={168} strokeDasharray="6 6" />
        <path d={`M${W / 2 - 118} 0V8M${W / 2 + 118} 0V8M${W / 2 - 118} 4H${W / 2 + 118}`} />
      </motion.g>
      <motion.path
        d={d}
        fill="none"
        stroke="#7fa3d1"
        strokeLinejoin="round"
        initial={false}
        animate={{ strokeWidth: step >= 3 ? 5 : 2.5 }}
      />
      {step === 4 && seen && (
        <motion.path d={d} className="flow-dash" fill="none" stroke="#fff" strokeWidth="5" />
      )}
      {NODES.map(t => (
        <Node key={t} t={t} rise={rise} step={step} />
      ))}
    </svg>
  );
}
