import type { CSSProperties } from 'react';
import { useT } from '../../i18n';

/* Small looping drawings, one for each service. All CSS, so they stop for
   people who ask for less motion and rest on the finished picture. */
const v = (o: Record<string, string | number>) => o as CSSProperties;
const INK = '#0b0d10';
const NAVY = '#12355b';
const STEEL = '#7fa3d1';

function Product() {
  return (
    <>
      <g fill="none" stroke="#6e6c64" strokeWidth="1.5" strokeDasharray="5 4">
        <rect x="50" y="24" width="260" height="152" rx="8" />
        <path d="M50 54H310M70 80H150M70 98H130M180 74H290V156H180ZM180 74 290 156M290 74 180 156" />
        <rect x="70" y="128" width="74" height="26" rx="6" />
      </g>
      <g className="scene-wipe">
        <rect
          x="49"
          y="23"
          width="262"
          height="154"
          rx="9"
          fill="#fff"
          stroke={NAVY}
          strokeWidth="1.5"
        />
        <path d="M50 54V33a9 9 0 0 1 9-9H301a9 9 0 0 1 9 9V54Z" fill={NAVY} />
        <circle cx="68" cy="39" r="5" fill={STEEL} />
        <rect x="70" y="76" width="82" height="9" rx="4" fill={INK} />
        <rect x="70" y="94" width="60" height="7" rx="3" fill="#c9d3df" />
        <rect x="70" y="128" width="74" height="26" rx="13" fill={INK} />
        {[34, 52, 44, 70].map((h, i) => (
          <rect
            key={h}
            x={186 + i * 27}
            y={156 - h}
            width="19"
            height={h}
            rx="3"
            fill={i === 3 ? NAVY : STEEL}
          />
        ))}
      </g>
      <rect className="scene-wipe-edge" x="48" y="14" width="2.5" height="172" fill={INK} />
    </>
  );
}

const IDEAS = [
  [250, 120, 92, 48, 15],
  [110, 60, 140, 74, 12],
  [200, 40, 188, 96, 11],
  [90, 140, 232, 118, 9],
  [290, 60, 274, 138, 8],
];
function Strategy() {
  const say = useT();
  return (
    <>
      <path d="M50 20V172H326" fill="none" stroke="#6e6c64" strokeWidth="1.5" />
      <path
        className="scene-draw"
        pathLength="1"
        d="M92 48 140 74 188 96 232 118 274 138"
        fill="none"
        stroke={STEEL}
        strokeWidth="2"
      />
      {IDEAS.map(([x, y, tx, ty, r], i) => (
        <circle
          key={i}
          className="scene-sort"
          r={r}
          fill={i ? STEEL : NAVY}
          style={v({
            '--fx': `${x}px`,
            '--fy': `${y}px`,
            '--tx': `${tx}px`,
            '--ty': `${ty}px`,
            animationDelay: `${i * 0.09}s`,
          })}
        />
      ))}
      <g className="scene-late" fontSize="12" fill={NAVY} fontWeight="600">
        <text x="114" y="44">
          {say('Start here')}
        </text>
      </g>
      <text x="58" y="30" fontSize="11" fill="#6e6c64">
        {say('Value')}
      </text>
      <text x="286" y="188" fontSize="11" fill="#6e6c64">
        {say('Effort')}
      </text>
    </>
  );
}

function Agents() {
  const say = useT();
  return (
    <>
      <rect x="40" y="16" width="190" height="34" rx="17" fill={INK} />
      <text x="58" y="38" fontSize="13" fill="#fff">
        {say('Chase the late invoices')}
      </text>
      {['Find what’s overdue', 'Match each one to its order', 'Draft the reminders'].map((t, i) => (
        <g key={t} className="scene-step" style={v({ '--i': i })}>
          <circle cx="58" cy={74 + i * 28} r="9" fill="#dbe6f3" />
          <path
            className="scene-tick"
            pathLength="1"
            d={`m53.5 ${74 + i * 28} 3.2 3.4 6-6.8`}
            fill="none"
            stroke={NAVY}
            strokeWidth="2"
            strokeLinecap="round"
            style={v({ '--i': i })}
          />
          <text x="78" y={78.5 + i * 28} fontSize="13" fill={INK}>
            {say(t)}
          </text>
        </g>
      ))}
      <g className="scene-step" style={v({ '--i': 3.6 })}>
        <rect x="156" y="154" width="164" height="34" rx="17" fill={NAVY} />
        <text x="238" y="176" fontSize="13" fill="#fff" textAnchor="middle">
          {say('Ready for your OK')}
        </text>
      </g>
    </>
  );
}

const LANES = [
  'M84 40C150 40 130 100 180 100H276',
  'M84 100H276',
  'M84 160C150 160 130 100 180 100H276',
];
function Automation() {
  const say = useT();
  return (
    <>
      {LANES.map(d => (
        <path key={d} d={d} fill="none" stroke="#b9c8da" strokeWidth="2" />
      ))}
      {LANES.map((d, i) =>
        [0, 1, 2].map(j => (
          <rect
            key={`${i}${j}`}
            className="scene-travel"
            x="-6"
            y="-6"
            width="12"
            height="12"
            rx="3"
            fill={i === 1 ? NAVY : STEEL}
            style={v({ offsetPath: `path("${d}")`, animationDelay: `${-(j * 1.2 + i * 0.4)}s` })}
          />
        ))
      )}
      {['Form', 'Email', 'Sheet'].map((t, i) => (
        <g key={t}>
          <rect
            x="24"
            y={24 + i * 60}
            width="62"
            height="32"
            rx="8"
            fill="#fff"
            stroke={INK}
            strokeWidth="1.5"
          />
          <text x="55" y={44.5 + i * 60} fontSize="12" textAnchor="middle" fill={INK}>
            {say(t)}
          </text>
        </g>
      ))}
      <circle className="scene-pulse" cx="180" cy="100" r="17" fill={INK} />
      <rect x="274" y="80" width="66" height="40" rx="10" fill={NAVY} />
      <text x="307" y="104.5" fontSize="13" textAnchor="middle" fill="#fff">
        {say('Done')}
      </text>
    </>
  );
}

function Data() {
  return (
    <>
      <rect
        x="92"
        y="32"
        width="176"
        height="136"
        rx="10"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      {Array.from({ length: 24 }, (_, i) => {
        const c = i % 6;
        const r = Math.floor(i / 6);
        return (
          <rect
            key={i}
            className="scene-sort"
            width="18"
            height="18"
            rx="4"
            fill={c === 0 ? NAVY : i % 5 === 2 ? '#b9c8da' : STEEL}
            style={v({
              '--fx': `${(i * 137 + 20) % 340}px`,
              '--fy': `${(i * 71 + 8) % 180}px`,
              '--fr': `${(i * 47) % 90}deg`,
              '--tx': `${105 + c * 26.5}px`,
              '--ty': `${46 + r * 30}px`,
              animationDelay: `${(i % 7) * 0.06}s`,
            })}
          />
        );
      })}
    </>
  );
}

const SCENES = { '001': Product, '002': Strategy, '003': Agents, '004': Automation, '005': Data };
export function ServiceScene({ id }: { id: string }) {
  const Scene = SCENES[id as keyof typeof SCENES];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 200"
      className="scene w-full max-w-md overflow-visible"
    >
      <Scene />
    </svg>
  );
}
