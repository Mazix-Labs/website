import { useEffect, useRef, useState } from 'react';
import { useT } from '../../i18n';

/* A system that plans, builds and then runs itself. Drawn on a plain 2D canvas
   with a small projection of its own, so it needs no 3D library. */
const G = 9; // plots per side
const GAP = 1.42; // plot spacing; a tower is 1 wide
const LAYER = 0.62;
const PHASES = ['Planning', 'Building', 'Running'] as const;

type Tower = {
  x: number;
  z: number;
  target: number;
  built: number;
  delay: number;
  seed: number;
  ring: number;
};
type P = [number, number, number];

function rand(n: number) {
  const s = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return s - Math.floor(s);
}

function makeTowers(): Tower[] {
  const out: Tower[] = [];
  for (let i = 0; i < G; i++)
    for (let j = 0; j < G; j++) {
      const x = i - (G - 1) / 2;
      const z = j - (G - 1) / 2;
      const far = Math.hypot(x, z);
      const seed = rand(i * G + j + 1);
      const tall = Math.max(0.6, 13 - far * 3.1) * (0.35 + rand(i * 31 + j * 17) * 0.8);
      out.push({
        x: x * GAP,
        z: z * GAP,
        target:
          seed < 0.24 + (far > 3.4 ? 0.2 : 0) || far > 4.9 ? 0 : Math.max(1, Math.round(tall)),
        built: 0,
        delay: 1.5 + far * 0.55 + seed * 0.9,
        seed,
        ring: -1,
      });
    }
  return out;
}

const clamp = (n: number) => Math.max(0, Math.min(1, n));

export function Builder() {
  const t = useT();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const c = canvas.current;
    const g = c?.getContext('2d');
    if (!c || !g) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const towers = makeTowers();
    const agents = [0, 1, 2, 3].map(i => ({ x: 0, z: 0, y: 7, i }));
    const pulses = Array.from({ length: 16 }, (_, i) => ({
      line: Math.floor(rand(i + 50) * (G + 1)),
      along: i % 2,
      at: rand(i + 90),
      speed: 0.1 + rand(i + 130) * 0.13,
    }));
    let w = 0;
    let h = 0;
    let scale = 1;
    let yaw = Math.PI / 4;
    let lean = 0;
    let wantLean = 0;
    let time = still ? 99 : 0;
    let last = 0;
    let raf = 0;
    let shown = -1;
    if (still) towers.forEach(t => (t.built = t.target));

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      scale = Math.min(w / 16.5, h / 13.4);
    };
    const project = ([x, y, z]: P): [number, number] => {
      const cos = Math.cos(yaw);
      const sin = Math.sin(yaw);
      return [
        w / 2 + (x * cos - z * sin) * scale,
        h * 0.7 + (x * sin + z * cos) * scale * 0.5 - y * scale * 0.86,
      ];
    };
    const depth = (x: number, z: number) => x * Math.sin(yaw) + z * Math.cos(yaw);
    const line = (a: P, b: P) => {
      const p = project(a);
      const q = project(b);
      g.beginPath();
      g.moveTo(p[0], p[1]);
      g.lineTo(q[0], q[1]);
      g.stroke();
    };
    const face = (pts: P[], fill: string | null, stroke: string | null) => {
      g.beginPath();
      pts.forEach((p, i) => {
        const [a, b] = project(p);
        if (i) g.lineTo(a, b);
        else g.moveTo(a, b);
      });
      g.closePath();
      if (fill) {
        g.fillStyle = fill;
        g.fill();
      }
      if (stroke) {
        g.strokeStyle = stroke;
        g.stroke();
      }
    };
    // The two walls that face the viewer, each as [corner, corner, brightness].
    const walls = (x: number, z: number, r: number) => {
      const sx = Math.sin(yaw) > 0 ? 1 : -1;
      const sz = Math.cos(yaw) > 0 ? 1 : -1;
      return [
        [[x + r * sx, z - r], [x + r * sx, z + r], 0.62],
        [[x - r, z + r * sz], [x + r, z + r * sz], 1],
      ] as [[number, number], [number, number], number][];
    };
    const block = (
      x: number,
      z: number,
      y0: number,
      y1: number,
      r: number,
      glow: number,
      lit: number,
      top: boolean
    ) => {
      for (const [a, b, l] of walls(x, z, r)) {
        const k = l * (0.75 + glow * 1.2);
        face(
          [
            [a[0], y0, a[1]],
            [b[0], y0, b[1]],
            [b[0], y1, b[1]],
            [a[0], y1, a[1]],
          ],
          `rgb(${18 * k + glow * 60},${58 * k + glow * 80},${98 * k + glow * 70})`,
          'rgba(127,163,209,.38)'
        );
        // One lit strip of windows on each floor.
        const from = 0.16;
        const to = from + 0.68 * (0.25 + lit * 0.75);
        const ym = (y0 + y1) / 2;
        g.strokeStyle = `rgba(214,231,250,${(0.25 + lit * 0.6) * l})`;
        g.lineWidth = Math.max(1, scale * 0.07);
        line(
          [a[0] + (b[0] - a[0]) * from, ym, a[1] + (b[1] - a[1]) * from],
          [a[0] + (b[0] - a[0]) * to, ym, a[1] + (b[1] - a[1]) * to]
        );
        g.lineWidth = 1;
      }
      if (top)
        face(
          [
            [x - r, y1, z - r],
            [x + r, y1, z - r],
            [x + r, y1, z + r],
            [x - r, y1, z + r],
          ],
          glow > 0.05 ? `rgba(214,231,250,${0.45 + glow * 0.5})` : '#2f5d8c',
          'rgba(190,214,242,.8)'
        );
    };

    const draw = (dt: number) => {
      g.clearRect(0, 0, w, h);
      g.lineWidth = 1;
      const edge = (G / 2) * GAP;

      // Ground: the grid spreads out from the centre.
      const open = clamp(0.35 + time / 1.4);
      for (let i = 0; i <= G; i++) {
        const p = -edge + i * GAP;
        g.strokeStyle = 'rgba(127,163,209,.2)';
        line([p, 0, -edge * open], [p, 0, edge * open]);
        line([-edge * open, 0, p], [edge * open, 0, p]);
      }
      // Data moving along the streets.
      if (time > 3)
        for (const p of pulses) {
          p.at = (p.at + p.speed * dt) % 1;
          const fixed = -edge + p.line * GAP;
          for (let k = 0; k < 7; k++) {
            const a = -edge + clamp(p.at - k * 0.012) * edge * 2;
            const b = -edge + clamp(p.at - (k + 1) * 0.012) * edge * 2;
            g.strokeStyle = `rgba(214,231,250,${0.9 * (1 - k / 7)})`;
            g.lineWidth = 2;
            if (p.along) line([fixed, 0, a], [fixed, 0, b]);
            else line([a, 0, fixed], [b, 0, fixed]);
          }
          g.lineWidth = 1;
        }

      const order = [...towers].sort((a, b) => depth(a.x, a.z) - depth(b.x, b.z));
      let busy: Tower[] = [];
      for (const t of order) {
        const r = 0.5;
        const height = t.target * LAYER;
        if (time > t.delay) t.built = Math.min(t.target, t.built + dt * 2.6);
        const full = Math.floor(t.built);
        const part = t.built - full;
        if (t.built < t.target && time > t.delay - 0.4) busy.push(t);
        // Plan: an outline of what is coming.
        const plan = clamp((time - 0.7 - t.delay * 0.28) * 1.4);
        if (plan > 0 && t.built < t.target) {
          g.setLineDash([3, 4]);
          const ph = height * plan;
          const col = 'rgba(127,163,209,.6)';
          for (const [a, b] of walls(t.x, t.z, r))
            face(
              [
                [a[0], 0, a[1]],
                [b[0], 0, b[1]],
                [b[0], ph, b[1]],
                [a[0], ph, a[1]],
              ],
              null,
              col
            );
          face(
            [
              [t.x - r, ph, t.z - r],
              [t.x + r, ph, t.z - r],
              [t.x + r, ph, t.z + r],
              [t.x - r, ph, t.z + r],
            ],
            null,
            col
          );
          g.setLineDash([]);
        }
        const wave =
          time > 9
            ? Math.max(0, 1 - Math.abs(((time * 2.6) % 22) - 4 - Math.hypot(t.x, t.z)) / 1.1) * 0.4
            : 0;
        for (let l = 0; l < full; l++) {
          const lit = rand(t.seed * 90 + l + Math.floor(time * 0.35 + t.seed * 9));
          block(
            t.x,
            t.z,
            l * LAYER,
            (l + 1) * LAYER - 0.05,
            r,
            wave + (l === full - 1 && t.built < t.target ? 0.35 * (1 - part) : 0),
            lit,
            l === full - 1
          );
        }
        // The next floor drops into place.
        if (t.built < t.target && part > 0) {
          const fall = (1 - part) ** 3 * 4.5;
          g.globalAlpha = clamp(part * 3);
          block(t.x, t.z, full * LAYER + fall, (full + 1) * LAYER - 0.05 + fall, r, 0.7, 1, true);
          g.globalAlpha = 1;
        }
        if (t.ring >= 0) {
          t.ring += dt;
          const q = 0.5 + t.ring * 3;
          face(
            [
              [t.x - q, 0, t.z - q],
              [t.x + q, 0, t.z - q],
              [t.x + q, 0, t.z + q],
              [t.x - q, 0, t.z + q],
            ],
            null,
            `rgba(214,231,250,${clamp(1 - t.ring)})`
          );
          if (t.ring > 1) t.ring = -1;
        }
      }

      // Agents: they hover over whatever is being built, then patrol.
      busy = busy.sort((a, b) => a.delay - b.delay);
      if (time > 0.9 && !still)
        for (const a of agents) {
          const job = busy[a.i];
          const ang = time * 0.35 + (a.i * Math.PI) / 2;
          const tx = job ? job.x : Math.cos(ang) * 4.6;
          const tz = job ? job.z : Math.sin(ang) * 4.6;
          const ty = job ? job.target * LAYER + 2.1 : 3.6 + Math.sin(time * 1.3 + a.i) * 0.35;
          const k = 1 - Math.exp(-dt * 4.5);
          a.x += (tx - a.x) * k;
          a.z += (tz - a.z) * k;
          a.y += (ty - a.y) * k;
          const [px, py] = project([a.x, a.y, a.z]);
          if (job) {
            const floor = job.built * LAYER;
            const [b1, c1] = project([job.x - 0.5, floor, job.z + 0.5]);
            const [b2, c2] = project([job.x + 0.5, floor, job.z - 0.5]);
            const beam = g.createLinearGradient(px, py, px, (c1 + c2) / 2);
            beam.addColorStop(0, 'rgba(214,231,250,.5)');
            beam.addColorStop(1, 'rgba(127,163,209,.04)');
            g.fillStyle = beam;
            g.beginPath();
            g.moveTo(px, py);
            g.lineTo(b1, c1);
            g.lineTo(b2, c2);
            g.closePath();
            g.fill();
          }
          const s = Math.max(4, scale * 0.17);
          const halo = g.createRadialGradient(px, py, 0, px, py, s * 4);
          halo.addColorStop(0, 'rgba(170,205,245,.55)');
          halo.addColorStop(1, 'rgba(127,163,209,0)');
          g.fillStyle = halo;
          g.fillRect(px - s * 4, py - s * 4, s * 8, s * 8);
          g.fillStyle = '#fff';
          g.beginPath();
          g.moveTo(px, py - s * 1.25);
          g.lineTo(px + s, py);
          g.lineTo(px, py + s * 1.25);
          g.lineTo(px - s, py);
          g.closePath();
          g.fill();
        }

      const next = busy.length === 0 && time > 3 ? 2 : time > 1.6 ? 1 : 0;
      if (next !== shown) setPhase((shown = next));
    };

    const frame = (now: number) => {
      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      time += dt;
      lean += (wantLean - lean) * (1 - Math.exp(-dt * 3));
      yaw = Math.PI / 4 + Math.sin(time * 0.11) * 0.3 + lean;
      draw(dt);
      raf = requestAnimationFrame(frame);
    };
    const seen = new IntersectionObserver(
      ([e]) => {
        cancelAnimationFrame(raf);
        last = 0;
        if (e.isIntersecting && !still && (time > 0 || e.intersectionRatio > 0.3))
          raf = requestAnimationFrame(frame);
      },
      { threshold: [0, 0.35] }
    );
    const fit = new ResizeObserver(() => {
      size();
      draw(0);
    });
    const at = (e: PointerEvent) => {
      const b = c.getBoundingClientRect();
      return [e.clientX - b.left, e.clientY - b.top];
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') wantLean = (at(e)[0] / w - 0.5) * 0.7;
    };
    const tap = (e: MouseEvent) => {
      const [mx, my] = at(e as PointerEvent);
      let best = towers[0];
      let d = Infinity;
      for (const t of towers) {
        const [px, py] = project([t.x, (t.built * LAYER) / 2, t.z]);
        const q = Math.hypot(px - mx, (py - my) * 1.2);
        if (q < d) {
          d = q;
          best = t;
        }
      }
      best.target = Math.min(14, Math.max(best.target, Math.floor(best.built)) + 2);
      best.delay = Math.min(best.delay, time);
      best.ring = 0;
      if (still) {
        best.built = best.target;
        best.ring = -1;
        draw(0);
      }
    };
    size();
    draw(0);
    seen.observe(c);
    fit.observe(c);
    c.addEventListener('pointermove', move);
    c.addEventListener('click', tap);
    return () => {
      cancelAnimationFrame(raf);
      seen.disconnect();
      fit.disconnect();
      c.removeEventListener('pointermove', move);
      c.removeEventListener('click', tap);
    };
  }, []);

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-[#0b0d10] text-white">
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="block h-[26rem] w-full cursor-crosshair sm:h-[38rem]"
      />
      <ol
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-6 flex gap-5 text-sm sm:left-10 sm:top-9 sm:text-base"
      >
        {PHASES.map((p, i) => (
          <li
            key={p}
            className={`border-t-2 pt-2 transition-colors duration-500 ${i <= phase ? 'border-[#7fa3d1]' : 'border-white/15'} ${i === phase ? 'text-white' : 'text-neutral-400'}`}
          >
            {t(p)}
          </li>
        ))}
      </ol>
      <p className="pointer-events-none absolute inset-x-6 bottom-6 text-sm text-neutral-400 sm:inset-x-10 sm:bottom-9">
        {t('Tap anywhere to build more.')}
      </p>
    </div>
  );
}
