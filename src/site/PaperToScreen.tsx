import { useEffect, useRef, useState } from 'react';
import { SHEETS } from './content';

/* One document, two states. Drag the edge and every handwritten line
   becomes the same line in software, in the same place. */
export function PaperToScreen() {
  const [active, setActive] = useState(0);
  const [split, setSplit] = useState(52);
  const touched = useRef(false);
  const sheet = SHEETS[active];

  // One opening sweep, so people see that the edge moves.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let start = 0;
    const run = (t: number) => {
      if (touched.current) return;
      if (!start) start = t;
      const p = Math.min((t - start) / 1900, 1);
      const e = p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
      setSplit(96 - e * 44);
      if (p < 1) raf = requestAnimationFrame(run);
    };
    const wait = setTimeout(() => (raf = requestAnimationFrame(run)), 350);
    return () => {
      clearTimeout(wait);
      cancelAnimationFrame(raf);
    };
  }, []);

  const move = (v: number) => {
    touched.current = true;
    setSplit(v);
  };

  return (
    <div className="demo">
      <div className="tabs" role="group" aria-label="Choose a type of business">
        {SHEETS.map((s, i) => (
          <button key={s.id} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            {s.tab}
          </button>
        ))}
      </div>

      <div className="stage" style={{ '--split': `${split}%` } as React.CSSProperties}>
        <div className="layer app" aria-label={`${sheet.app}, in software`}>
          <div className="head">
            <strong>{sheet.app}</strong>
            <span className="live">Up to date</span>
          </div>
          {sheet.rows.map(r => (
            <div className="row" key={r.label}>
              <span className="label">{r.label}</span>
              <span className="value">{r.app}</span>
              <span className={`note ${r.tone}`}>{r.note}</span>
            </div>
          ))}
          <div className="foot">
            <span className="result">{sheet.result}</span>
          </div>
        </div>

        <div className="layer paper" aria-label={`${sheet.form}, on paper`}>
          <div className="head">
            <strong>{sheet.form}</strong>
            <span className="number">{sheet.number}</span>
          </div>
          {sheet.rows.map((r, i) => (
            <div className="row" key={r.label}>
              <span className="label">{r.label}</span>
              <span className="value pen" style={{ rotate: `${[-0.8, 0.6, -0.4, 1, -1.2][i]}deg` }}>
                {r.struck && <s>{r.struck}</s>} {r.paper}
              </span>
            </div>
          ))}
          <div className="foot">
            <span className="sticky pen">{sheet.sticky}</span>
          </div>
        </div>

        <div className="edge" aria-hidden="true">
          <span>
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
            </svg>
          </span>
        </div>
        <input
          type="range"
          min={2}
          max={98}
          step={1}
          value={Math.round(split)}
          onChange={e => move(Number(e.target.value))}
          aria-label="Drag to turn the paper form into software"
        />
      </div>
      <p className="hint">
        Drag the edge. This is an example, and yours would be built from your own form.
      </p>
    </div>
  );
}
