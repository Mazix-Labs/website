import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { Kind } from './shapes';

type Scene = ReturnType<typeof import('./blocksScene').createBlocks>;

/* Holds one block scene. It loads just before it is needed, stops when out of
   view, and shows `fallback` where 3D isn't available. */
export function Blocks({
  kind,
  index = 0,
  dark = false,
  images,
  fallback,
  className = '',
}: {
  kind: Kind;
  index?: number;
  dark?: boolean;
  images?: string[];
  fallback: ReactNode;
  className?: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene | null>(null);
  const want = useRef(index);
  const pics = useRef(images);
  const still = useReducedMotion();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    want.current = index;
    scene.current?.set(index);
    if (still) scene.current?.frame(0.016, true);
  }, [index, still]);

  useEffect(() => {
    const c = canvas.current;
    if (!c || failed) return;
    let stop = false;
    let asked = false;
    let raf = 0;
    let last = 0;
    let visible = false;
    const loop = (now: number) => {
      scene.current?.frame(last ? (now - last) / 1000 : 0.016);
      last = now;
      raf = requestAnimationFrame(loop);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (!scene.current) return;
      if (still) scene.current.frame(0.016, true);
      else if (visible) raf = requestAnimationFrame(loop);
    };
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || asked) return;
        asked = true;
        import('./blocksScene')
          .then(({ createBlocks }) => {
            if (stop) return;
            scene.current = createBlocks(c, kind, dark, pics.current);
            scene.current.set(want.current);
            run();
          })
          .catch(() => setFailed(true));
      },
      { rootMargin: '80% 0px' }
    );
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      run();
    });
    const fit = new ResizeObserver(() => {
      scene.current?.size();
      if (still) scene.current?.frame(0.016, true);
    });
    near.observe(c);
    seen.observe(c);
    fit.observe(c);

    let from: number | null = null;
    const move = (e: PointerEvent) => {
      const b = c.getBoundingClientRect();
      scene.current?.point(
        ((e.clientX - b.left) / b.width) * 2 - 1,
        1 - ((e.clientY - b.top) / b.height) * 2,
        true
      );
      if (from !== null && kind !== 'calendar') {
        scene.current?.drag((e.clientX - from) * 0.006);
        from = e.clientX;
      }
    };
    const down = (e: PointerEvent) => {
      from = e.clientX;
      move(e);
    };
    const up = () => (from = null);
    const leave = () => {
      from = null;
      scene.current?.point(0, 0, false);
    };
    c.addEventListener('pointermove', move);
    c.addEventListener('pointerdown', down);
    c.addEventListener('pointerleave', leave);
    c.addEventListener('pointercancel', leave);
    window.addEventListener('pointerup', up);
    return () => {
      stop = true;
      cancelAnimationFrame(raf);
      near.disconnect();
      seen.disconnect();
      fit.disconnect();
      c.removeEventListener('pointermove', move);
      c.removeEventListener('pointerdown', down);
      c.removeEventListener('pointerleave', leave);
      c.removeEventListener('pointercancel', leave);
      window.removeEventListener('pointerup', up);
      scene.current?.dispose();
      scene.current = null;
    };
  }, [kind, dark, still, failed]);

  if (failed) return <div className={`grid place-items-center ${className}`}>{fallback}</div>;
  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className={`block w-full touch-pan-y select-none ${className}`}
    />
  );
}
