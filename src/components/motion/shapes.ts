/* What the blocks turn into. Each shape says where block i belongs at time t. */
export type Spot = {
  x: number;
  y: number;
  z: number;
  sx: number;
  sy: number;
  sz: number;
  rx: number;
  ry: number;
  rz: number;
  c: number;
};
export type Shape = (i: number, t: number, o: Spot, pick: number) => void;
export type Kind = 'services' | 'approach' | 'calendar' | 'team';

// Palette slots, coloured per theme in blocksScene.ts.
export const NAVY = 0,
  STEEL = 1,
  PALE = 2,
  WHITE = 3,
  INK = 4,
  YELLOW = 5;

export const rnd = (n: number) => {
  const s = Math.sin(n * 91.345 + 4.7) * 47453.5453;
  return s - Math.floor(s);
};
const TAU = Math.PI * 2;
const put = (o: Spot, x: number, y: number, z: number, s: number, c: number, sy = s, sz = s) => {
  o.x = x;
  o.y = y;
  o.z = z;
  o.sx = s;
  o.sy = sy;
  o.sz = sz;
  o.c = c;
  o.rx = o.ry = o.rz = 0;
};
const hide = (o: Spot, x = 0, y = 0, z = 0) => put(o, x, y, z, 0, PALE);
const ball = (o: Spot, i: number, n: number, r: number, turn: number) => {
  const y = 1 - (2 * (i + 0.5)) / n;
  const a = i * 2.39996 + turn;
  const q = Math.sqrt(1 - y * y);
  o.x = Math.cos(a) * q * r;
  o.y = y * r;
  o.z = Math.sin(a) * q * r;
};

/* 001: a browser window and a phone. */
const product: Shape = (i, t, o) => {
  if (i < 260) {
    const c = i % 20;
    const r = Math.floor(i / 20);
    let col = WHITE;
    let d = 0.16;
    if (r === 0) col = c < 3 ? STEEL : NAVY;
    else if (c < 4) col = r === 3 && c > 0 && c < 3 ? NAVY : PALE;
    else if (r === 2 && c > 5 && c < 13) col = INK;
    else if (r === 4 && c > 5 && c < 10) {
      col = YELLOW;
      d = 0.42;
    } else if (r > 5 && c > 5 && c < 19 && (c - 6) % 3 < 2) {
      const bar = Math.floor((c - 6) / 3);
      const h = [2.4, 3.8, 3.1, 5.2, 6.4][bar] + Math.sin(t * 1.4 + bar) * 0.8;
      if (12.5 - r < h) {
        col = bar === 4 ? NAVY : STEEL;
        d = 0.75;
      }
    }
    put(o, (c - 9.5) * 0.5 - 1, (6 - r) * 0.5 + 0.35, d / 2, 0.47, col, 0.47, d);
  } else if (i < 351) {
    const j = i - 260;
    const c = j % 7;
    const r = Math.floor(j / 7);
    const edge = c === 0 || c === 6 || r === 0 || r === 12;
    const msg =
      (r === 3 || r === 4) && c < 5
        ? STEEL
        : (r === 6 || r === 7) && c > 2
          ? NAVY
          : r === 10
            ? YELLOW
            : WHITE;
    put(
      o,
      (c - 3) * 0.32 + 4.4,
      (6 - r) * 0.32 - 1.1,
      2.1 + Math.sin(t) * 0.12,
      0.3,
      edge ? INK : msg,
      0.3,
      edge ? 0.3 : 0.2
    );
  } else hide(o, 0, 0, -1);
};

/* 002: a landscape of possibilities, with the best place to start marked. */
const strategy: Shape = (i, t, o) => {
  if (i >= 484) return hide(o, 0, -2, 0);
  const x = (i % 22) - 10.5;
  const z = Math.floor(i / 22) - 10.5;
  const hill = (a: number, b: number, w: number) => Math.exp(-((x - a) ** 2 + (z - b) ** 2) / w);
  const h =
    0.25 +
    4.6 * hill(3, -2, 9) +
    2.6 * hill(-5, 3, 14) +
    1.7 * hill(-4, -6, 10) +
    0.28 * (1 + Math.sin(x * 0.6 + t * 1.3) * Math.cos(z * 0.5 + t));
  const best = Math.abs(x - 2.5) < 0.6 && Math.abs(z + 1.5) < 0.6;
  const y = h + (best ? 0.8 : 0);
  put(
    o,
    x * 0.39,
    y / 2 - 1.7,
    z * 0.39,
    0.355,
    best ? YELLOW : h > 2.9 ? NAVY : h > 1.2 ? STEEL : h > 0.62 ? PALE : WHITE,
    y
  );
};

/* 003: a core with agents bringing it finished work. */
const agents: Shape = (i, t, o) => {
  if (i < 140) {
    ball(o, i, 140, 1.5 + Math.sin(t * 2) * 0.04, t * 0.35);
    const { x, y, z } = o;
    put(o, x, y, z, 0.44, i % 9 === Math.floor(t * 2) % 9 ? YELLOW : NAVY);
    o.ry = -t * 0.35;
    return;
  }
  const at = (k: number): [number, number, number] => {
    const a = (k / 6) * TAU + t * 0.28;
    return [Math.cos(a) * 4.7, Math.sin(a * 2 + k) * 1.5, Math.sin(a) * 3.4];
  };
  if (i < 296) {
    const j = i - 140;
    const k = j % 6;
    const [cx, cy, cz] = at(k);
    ball(o, Math.floor(j / 6), 26, 0.52, -t);
    const { x, y, z } = o;
    put(o, x + cx, y + cy, z + cz, 0.27, k % 2 ? STEEL : INK);
  } else if (i < 536) {
    const j = i - 296;
    const k = j % 6;
    const [cx, cy, cz] = at(k);
    const u = (Math.floor(j / 6) / 40 + t * 0.16) % 1;
    const s = 1 - u * 0.72;
    put(
      o,
      cx * s,
      cy * s + Math.sin(u * Math.PI) * 0.7,
      cz * s,
      0.13 * Math.min(1, u * 8, (1 - u) * 8),
      u > 0.5 ? NAVY : STEEL
    );
  } else {
    const a = ((i - 536) / 104) * TAU - t * 0.12;
    put(o, Math.cos(a) * 5.7, Math.sin(a) * 0.9, Math.sin(a) * 4.5, 0.1, PALE);
  }
};

/* 004: a loop where loose paper goes in and tidy work comes out. */
const loopAt = (a: number): [number, number, number] => [
  4.9 * Math.sin(a),
  1.75 * Math.sin(2 * a),
  1.5 * Math.cos(a),
];
const automation: Shape = (i, t, o) => {
  if (i < 480) {
    const lane = (i % 3) - 1;
    const u = (Math.floor(i / 3) / 160 + t * 0.035) % 1;
    const [x, y, z] = loopAt(u * TAU);
    const [x2, y2] = loopAt(u * TAU + 0.02);
    const n = Math.atan2(y2 - y, x2 - x);
    const mess = Math.max(0, 1 - u * 3.2);
    const r = rnd(i) - 0.5;
    put(
      o,
      x + r * mess * 0.8,
      y + (rnd(i + 9) - 0.5) * mess * 1.1,
      z + lane * 0.36,
      0.17 + mess * 0.07,
      u < 0.31 ? WHITE : u < 0.64 ? STEEL : NAVY,
      0.17 - mess * 0.12,
      0.3
    );
    o.rz = n + r * mess * 3;
    o.rx = r * mess * 4;
  } else if (i < 612) {
    const j = i - 480;
    const g = j % 3;
    const u = [0.02, 0.33, 0.66][g] * TAU;
    const [x, y, z] = loopAt(u);
    const [x2, y2] = loopAt(u + 0.02);
    const n = Math.atan2(y2 - y, x2 - x);
    const a = (Math.floor(j / 3) / 44) * TAU + t * (g % 2 ? 0.5 : -0.5);
    const q = Math.cos(a) * 1.05;
    put(
      o,
      x - Math.sin(n) * q,
      y + Math.cos(n) * q,
      z + Math.sin(a) * 1.05,
      0.16,
      g === 2 ? YELLOW : INK
    );
  } else hide(o);
};

/* 005: ordered layers, always turning, with new records settling in. */
const RINGS = [
  [10, 0.75],
  [18, 1.45],
  [26, 2.15],
  [36, 2.85],
];
const dataStore: Shape = (i, t, o) => {
  if (i < 540) {
    const disc = Math.floor(i / 180);
    const layer = Math.floor((i % 180) / 90);
    let j = i % 90;
    let k = 0;
    while (j >= RINGS[k][0]) j -= RINGS[k++][0];
    const [n, r] = RINGS[k];
    const a = (j / n) * TAU + t * (disc % 2 ? -0.22 : 0.22);
    const lit = k === 3 && (j + Math.floor(t * 6)) % 36 < 4 && layer === 0;
    put(
      o,
      Math.cos(a) * r,
      (1 - disc) * 1.75 + layer * 0.46 - 0.4,
      Math.sin(a) * r,
      0.44,
      lit ? YELLOW : k === 3 ? [STEEL, NAVY, INK][disc] : layer ? PALE : NAVY,
      0.42
    );
    o.ry = -a;
  } else {
    const j = i - 540;
    const u = (j / 100 + t * 0.12) % 1;
    const a = j * 2.4 + u * 3;
    const r = 0.4 + (1 - u) * 2.8;
    put(
      o,
      Math.cos(a) * r,
      2.2 + (1 - u) * 2.7,
      Math.sin(a) * r,
      0.17 * Math.min(1, u * 6, (1 - u) * 9 + 0.2),
      j % 3 ? STEEL : WHITE
    );
    o.rx = o.ry = (1 - u) * 5;
  }
};

/* How we work: one rope with a knot in it. */
const rope = (u: number, knot: number, rise: number, t: number): [number, number, number] => {
  const v = Math.max(0, Math.min(1, (u - 0.2) / 0.6));
  const e = Math.sin(v * Math.PI) ** 0.8 * knot;
  const a = v * TAU * 2;
  const line = (u - 0.5) * 11.5;
  const kx = (2 + Math.cos(1.5 * a)) * Math.cos(a) * 0.95;
  const ky = (2 + Math.cos(1.5 * a)) * Math.sin(a) * 0.95;
  const kz = Math.sin(1.5 * a) * 1.15;
  const b = e * 0.96;
  const s = 2 * u * u * (3 - 2 * u) - 1;
  return [line * (1 - b) + kx * b, ky * b + rise * s * 2.1 + Math.sin(u * 9 + t) * 0.05, kz * b];
};
const NODES = [0.13, 0.38, 0.62, 0.87];
const makeStep =
  (
    knot: number,
    rise: number,
    extra: (j: number, t: number, o: Spot) => void,
    thick: number
  ): Shape =>
  (i, t, o) => {
    if (i < 440) {
      const u = i / 439;
      const [x, y, z] = rope(u, knot, rise, t);
      const pulse = thick > 0.3 && (((u * 5 - t * 0.7) % 1) + 1) % 1 > 0.86;
      put(o, x, y, z, thick, pulse ? WHITE : STEEL);
      o.rx = o.rz = u * 14 * knot;
    } else extra(i - 440, t, o);
  };
const approach: Shape[] = [
  makeStep(
    1,
    0,
    (j, t, o) => {
      const a = (j / 200) * TAU + t * 0.3;
      put(o, Math.cos(a) * 3.35, Math.sin(a) * 3.35, 0.4, 0.09, WHITE);
    },
    0.27
  ),
  makeStep(
    0.9,
    0,
    (j, _t, o) => {
      const e = j % 12;
      const u = (Math.floor(j / 12) / 16) * 2 - 1;
      const p = (e >> 1) & 1 ? 1 : -1;
      const q = e & 1 ? 1 : -1;
      const v = e < 4 ? [u, p, q] : e < 8 ? [p, u, q] : [p, q, u];
      if (j > 191) return hide(o);
      put(o, v[0] * 3.3, v[1] * 2.9, v[2] * 1.7, 0.11, WHITE);
    },
    0.27
  ),
  makeStep(
    0.45,
    0,
    (j, t, o) => {
      const k = j % 4;
      const m = Math.floor(j / 4);
      if (m > 47) return hide(o);
      const e = m % 12;
      const u = ((Math.floor(m / 12) + 0.5) / 4) * 2 - 1;
      const p = (e >> 1) & 1 ? 1 : -1;
      const q = e & 1 ? 1 : -1;
      const v = e < 4 ? [u, p, q] : e < 8 ? [p, u, q] : [p, q, u];
      const [x, y, z] = rope(NODES[k], 0.45, 0, t);
      put(o, x + v[0] * 0.62, y + v[1] * 0.62, z + v[2] * 0.62, 0.1, WHITE);
    },
    0.24
  ),
  makeStep(
    0,
    0,
    (j, t, o) => {
      const k = j % 4;
      const m = Math.floor(j / 4);
      if (m > 26) return hide(o, (NODES[k] - 0.5) * 11.5);
      const [x, y, z] = rope(NODES[k], 0, 0, t);
      put(
        o,
        x + ((m % 3) - 1) * 0.43,
        y + ((Math.floor(m / 3) % 3) - 1) * 0.43,
        z + (Math.floor(m / 9) - 1) * 0.43,
        0.41,
        k === 3 ? YELLOW : NAVY
      );
    },
    0.32
  ),
  makeStep(
    0,
    1,
    (j, t, o) => {
      const c = j % 20;
      const r = Math.floor(j / 20);
      const [x, y] = rope((c + 0.5) / 20, 0, 1, t);
      const floor = -2.9;
      const room = y - 0.45 - floor;
      const n = Math.floor(room / 0.5);
      if (r >= n) return hide(o, x, floor, 0);
      put(o, x, floor + 0.25 + r * 0.5, 0, 0.44, c === 19 ? YELLOW : NAVY);
    },
    0.32
  ),
];

/* Contact: a calendar. The day under the pointer stands up. */
const calendar: Shape = (i, t, o, pick) => {
  if (i >= 315) {
    const j = i - 315;
    return put(o, (j - 2) * 1.9, 4.05, 0, 1.75, STEEL, 0.5, 0.4);
  }
  const d = Math.floor(i / 9);
  const c = d % 7;
  const r = Math.floor(d / 7);
  const m = i % 9;
  const on = d === (pick >= 0 ? pick : 17);
  const near =
    pick >= 0 ? Math.max(0, 1 - Math.hypot(c - (pick % 7), r - Math.floor(pick / 7)) / 2.2) : 0;
  const z = (on ? 1.05 : near * 0.55) + Math.sin(t * 1.2 + c * 0.7 + r) * 0.07;
  put(
    o,
    (c - 3) * 1.38 + ((m % 3) - 1) * 0.41,
    (2 - r) * 1.38 + ((Math.floor(m / 3) % 3) - 1) * 0.41 + 0.2,
    z,
    0.39,
    on ? YELLOW : c > 4 ? NAVY : near > 0.3 ? WHITE : STEEL,
    0.39,
    0.34
  );
};

/* Team: portraits in relief. blocksScene fills FACES from the photos. */
export const FACE_W = 56;
export const FACE_H = 70;
export type Face = { on: Uint8Array; tone: Float32Array; depth: Float32Array };
export const FACES: Face[] = [];
const portrait =
  (k: number): Shape =>
  (i, t, o) => {
    const f = FACES[k];
    const c = i % FACE_W;
    const r = Math.floor(i / FACE_W);
    const x = (c - (FACE_W - 1) / 2) * 0.134;
    const y = ((FACE_H - 1) / 2 - r) * 0.134;
    if (!f || !f.on[i]) return hide(o, x, y, -0.6);
    const z = f.depth[i] + Math.sin(c * 0.17 + r * 0.1 - t * 1.6) * 0.035;
    put(o, x, y, z, 0.128, -1, 0.128, 0.6);
  };

/** Reads a photo into blocks: the cut-out gives the outline, and the outline gives depth. */
export function readFace(img: CanvasImageSource): Face {
  const n = FACE_W * FACE_H;
  const c = document.createElement('canvas');
  c.width = FACE_W;
  c.height = FACE_H;
  const g = c.getContext('2d', { willReadFrequently: true })!;
  g.imageSmoothingQuality = 'high';
  g.drawImage(img, 0, 0, FACE_W, FACE_H);
  const px = g.getImageData(0, 0, FACE_W, FACE_H).data;
  const tone = new Float32Array(n);
  for (let i = 0; i < n; i++)
    tone[i] = (px[i * 4] * 0.3 + px[i * 4 + 1] * 0.59 + px[i * 4 + 2] * 0.11) / 255;
  const on = new Uint8Array(n);
  for (let i = 0; i < n; i++) on[i] = px[i * 4 + 3] > 120 ? 1 : 0;
  const near = (i: number) => {
    const x = i % FACE_W;
    return [x > 0 ? i - 1 : -1, x < FACE_W - 1 ? i + 1 : -1, i - FACE_W, i + FACE_W].filter(
      j => j >= 0 && j < n
    );
  };
  // Depth grows with the distance to the outline, so the bust is rounded.
  const dist = new Float32Array(n).fill(99);
  let ring: number[] = [];
  for (let i = 0; i < n; i++) if (!on[i]) ring.push(i);
  ring.forEach(i => (dist[i] = 0));
  for (let d = 1; ring.length; d++) {
    const next: number[] = [];
    for (const i of ring)
      for (const j of near(i))
        if (dist[j] === 99) {
          dist[j] = d;
          next.push(j);
        }
    ring = next;
  }
  const depth = dist.map((d, i) => Math.sqrt(Math.min(d, 18)) * 0.37 + tone[i] * 0.3 - 0.9);
  return { on, tone, depth };
}

export const SHAPES: Record<
  Kind,
  { count: number; shapes: Shape[]; tilt: [number, number][]; reach: [number, number] }
> = {
  services: {
    count: 640,
    shapes: [product, strategy, agents, automation, dataStore],
    tilt: [
      [0.12, -0.42],
      [0.62, 0.7],
      [0.3, 0.2],
      [0.22, -0.35],
      [0.42, 0.3],
    ],
    reach: [12.6, 9.4],
  },
  approach: {
    count: 640,
    shapes: approach,
    tilt: [
      [0.15, 0.3],
      [0.2, 0.45],
      [0.2, -0.3],
      [0.25, -0.4],
      [0.16, -0.25],
    ],
    reach: [12.8, 7.6],
  },
  team: {
    count: FACE_W * FACE_H,
    shapes: [0, 1, 2, 3, 4].map(portrait),
    tilt: [
      [0.04, -0.38],
      [0.04, 0.38],
      [0.04, -0.34],
      [0.04, 0.36],
      [0.04, -0.36],
    ],
    reach: [8.4, 9.9],
  },
  calendar: { count: 320, shapes: [calendar], tilt: [[-0.38, -0.42]], reach: [11.4, 10.4] },
};
