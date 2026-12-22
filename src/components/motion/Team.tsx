import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Blocks } from './Blocks';
import { PixelPortrait } from './Pieces';

type Person = { name: string; role: string; img: string };

/* The team, built from the same blocks as everything else on the page. */
export function Team({ people }: { people: Person[] }) {
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { amount: 0.35 });
  const still = useReducedMotion();
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState(false);
  useEffect(() => {
    if (!seen || picked || still) return;
    const t = setTimeout(() => setAt(i => (i + 1) % people.length), 4200);
    return () => clearTimeout(t);
  }, [seen, picked, still, at, people.length]);
  const pick = (i: number) => {
    setPicked(true);
    setAt(i);
  };
  return (
    <div ref={box} className="mt-8 grid items-center gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <Blocks
        kind="team"
        index={at}
        images={people.map(p => p.img.replace('/team/', '/team/cut/'))}
        className="h-[58svh] max-h-[44rem] cursor-grab active:cursor-grabbing lg:h-[80vh]"
        fallback={
          <div className="w-full max-w-sm">
            <PixelPortrait key={at} src={people[at].img} alt="" />
          </div>
        }
      />
      <ul className="border-b border-neutral-900/15">
        {people.map((p, i) => (
          <li key={p.name} className="border-t border-neutral-900/15">
            <button
              type="button"
              aria-pressed={i === at}
              onPointerEnter={e => e.pointerType === 'mouse' && pick(i)}
              onFocus={() => pick(i)}
              onClick={() => pick(i)}
              className="flex w-full items-center gap-4 py-3 text-left sm:gap-6 sm:py-4"
            >
              <img
                src={p.img}
                alt=""
                width="800"
                height="1000"
                loading="lazy"
                decoding="async"
                className={`h-16 w-[3.2rem] shrink-0 rounded-md object-cover transition duration-500 sm:h-20 sm:w-16 ${i === at ? '' : 'opacity-60 grayscale'}`}
              />
              <span className="min-w-0">
                <span
                  className={`block font-[family-name:var(--font-display)] text-3xl font-medium tracking-[-0.03em] transition-colors duration-500 sm:text-5xl ${i === at ? 'text-[#12355b]' : 'text-neutral-500'}`}
                >
                  {p.name}
                </span>
                <span className="mt-1 block text-sm text-neutral-600 sm:text-base">{p.role}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
