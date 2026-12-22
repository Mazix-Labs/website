import {
  Color,
  DirectionalLight,
  Euler,
  Group,
  HemisphereLight,
  InstancedMesh,
  Matrix4,
  MeshStandardMaterial,
  PCFSoftShadowMap,
  PerspectiveCamera,
  Plane,
  Quaternion,
  Raycaster,
  Scene,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { FACES, readFace, rnd, SHAPES, type Kind, type Spot } from './shapes';

const LIGHT = ['#12355b', '#7fa3d1', '#cbd9ea', '#ffffff', '#0b0d10', '#f4dc6e'];
const DARK = ['#2c5f96', '#7fa3d1', '#3d5470', '#f4f8fd', '#9fb4cc', '#f4dc6e'];

/* One set of blocks that keeps its pieces and changes what it is. */
export function createBlocks(
  canvas: HTMLCanvasElement,
  kind: Kind,
  dark: boolean,
  images: string[] = []
) {
  const { count, shapes, tilt, reach } = SHAPES[kind];
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.shadowMap.enabled = !dark;
  renderer.shadowMap.type = PCFSoftShadowMap;
  const scene = new Scene();
  const camera = new PerspectiveCamera(26, 1, 1, 120);
  scene.add(new HemisphereLight('#ffffff', dark ? '#1a3048' : '#c3cedb', dark ? 1.5 : 2.1));
  const sun = new DirectionalLight('#ffffff', dark ? 2.8 : 2.4);
  sun.position.set(6, 11, 10);
  if (!dark) {
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 });
    sun.shadow.radius = 5;
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.03;
  }
  scene.add(sun);
  const rim = new DirectionalLight('#7fb0ff', dark ? 2.4 : 0.5);
  rim.position.set(-8, 2, -7);
  scene.add(rim);

  const world = new Group();
  scene.add(world);
  const geo = new RoundedBoxGeometry(1, 1, 1, kind === 'team' ? 1 : 2, 0.09);
  const mat = new MeshStandardMaterial({ roughness: 0.42, metalness: 0.06 });
  const mesh = new InstancedMesh(geo, mat, count);
  mesh.castShadow = mesh.receiveShadow = !dark;
  mesh.frustumCulled = false;
  world.add(mesh);

  const palette = (dark ? DARK : LIGHT).map(h => new Color(h));
  const S = 9; // x y z sx sy sz r g b
  const now = new Float32Array(count * S);
  const turn = Array.from({ length: count }, () => new Quaternion());
  const seed = Float32Array.from({ length: count }, (_, i) => rnd(i + 1));
  const drift = Float32Array.from({ length: count * 3 }, (_, i) => rnd(i + 50) - 0.5);
  const spot: Spot = { x: 0, y: 0, z: 0, sx: 0, sy: 0, sz: 0, rx: 0, ry: 0, rz: 0, c: 0 };
  const m = new Matrix4();
  const q = new Quaternion();
  const e = new Euler();
  const p = new Vector3();
  const s = new Vector3();
  const col = new Color();
  const ray = new Raycaster();
  const face = new Plane();
  const hit = new Vector3();
  const mouse = new Vector2(9, 9);
  let inside = false;
  let shape = 0;
  let age = 9;
  let time = 0;
  let pick = -1;
  let drag = 0;
  let spinV = 0;
  let rx = tilt[0][0];
  let ry = tilt[0][1];
  let ratio = Math.min(window.devicePixelRatio || 1, 1.75);
  let slow = 0;

  images.forEach((src, k) => {
    const img = new Image();
    img.onload = () => {
      FACES[k] = readFace(img);
      if (k === shape) age = 0;
    };
    img.src = src;
  });
  // Photo tones run from ink through navy and steel to white.
  const ramp = ['#0b1626', '#12355b', '#5d86b8', '#c4d6ea', '#ffffff'].map(h => new Color(h));
  const tint = new Color();
  const toned = (v: number) => {
    const x = Math.max(0, Math.min(3.999, Math.pow(v, 0.95) * 4.3));
    const n = Math.floor(x);
    return tint.copy(ramp[n]).lerp(ramp[n + 1], x - n);
  };

  // Start as a loose cloud.
  for (let i = 0; i < count; i++) {
    now.set(
      [
        drift[i * 3] * 22,
        drift[i * 3 + 1] * 14,
        drift[i * 3 + 2] * 10,
        0.1,
        0.1,
        0.1,
        0.5,
        0.64,
        0.82,
      ],
      i * S
    );
    mesh.setColorAt(i, col);
  }

  const size = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    const d = Math.max(reach[1] / (2 * tan), reach[0] / (2 * tan * camera.aspect));
    camera.position.set(0, 0, d + 2);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
  };
  size();

  return {
    size,
    set(i: number) {
      if (i === shape) return;
      shape = i;
      age = 0;
    },
    point(x: number, y: number, on: boolean) {
      mouse.set(x, y);
      inside = on;
      if (!on) pick = -1;
    },
    drag(dx: number) {
      drag += dx;
      spinV = dx * 60;
    },
    frame(dt: number, jump = false) {
      dt = Math.min(dt, 0.05);
      time += dt;
      age += dt * 1.8; // how fast one shape turns into the next
      if (Math.abs(spinV) > 0.001) {
        drag += spinV * dt * 0.6;
        spinV *= Math.exp(-dt * 3);
      }
      const ease = jump ? 1 : 1 - Math.exp(-dt * 5);
      const hx = inside ? mouse.x : 0;
      const hy = inside ? mouse.y : 0;
      rx += (tilt[shape][0] - hy * 0.12 - rx) * ease;
      ry += (tilt[shape][1] + hx * 0.22 + Math.sin(time * 0.35) * 0.1 - ry) * ease;
      world.rotation.set(rx, ry + drag, 0);
      world.updateMatrixWorld();

      let px = 99;
      let py = 99;
      let pz = 0;
      if (inside) {
        ray.setFromCamera(mouse, camera);
        face.setFromNormalAndCoplanarPoint(
          kind === 'calendar'
            ? p.set(0, 0, 1).applyQuaternion(world.quaternion)
            : camera.getWorldDirection(p),
          hit.set(0, 0, 0)
        );
        if (ray.ray.intersectPlane(face, hit)) {
          world.worldToLocal(hit);
          px = hit.x;
          py = hit.y;
          pz = hit.z;
          if (kind === 'calendar') {
            const c = Math.round(px / 1.38 + 3);
            const r = Math.round(2 - (py - 0.2) / 1.38);
            pick = c >= 0 && c < 7 && r >= 0 && r < 5 ? r * 7 + c : -1;
          }
        }
      }

      // Blocks leave one shape in a burst, then settle and follow the next.
      const burst = jump
        ? 0
        : Math.sin(Math.min(1, age / 1.25) * Math.PI) * (kind === 'team' ? 1.7 : 1.15);
      const follow = age < 1.7 ? 4 + age * 6 : 18;
      for (let i = 0; i < count; i++) {
        shapes[shape](i, time, spot, pick);
        const k = jump ? 1 : 1 - Math.exp(-dt * follow * (0.65 + seed[i] * 0.8));
        const o = i * S;
        let tx = spot.x + drift[i * 3] * burst * 3.2;
        let ty = spot.y + drift[i * 3 + 1] * burst * 3.2;
        let tz = spot.z + (drift[i * 3 + 2] + 0.35) * burst * 3.6;
        if (inside && kind !== 'calendar') {
          const dx = tx - px,
            dy = ty - py,
            dz = tz - pz;
          const d2 = dx * dx + dy * dy + dz * dz * 0.25;
          if (d2 < 3.2 && kind !== 'team') {
            const f = (1 - d2 / 3.2) ** 2 * 0.9;
            const len = Math.sqrt(d2) + 0.2;
            tx += (dx / len) * f;
            ty += (dy / len) * f;
            tz += (0.6 + seed[i]) * f;
          }
        }
        // Moving streams restart at the other end: jump there instead of flying back.
        const far =
          age > 1.8 &&
          Math.abs(now[o] - tx) + Math.abs(now[o + 1] - ty) + Math.abs(now[o + 2] - tz) > 2.4;
        const kk = far ? 1 : k;
        now[o] += (tx - now[o]) * kk;
        now[o + 1] += (ty - now[o + 1]) * kk;
        now[o + 2] += (tz - now[o + 2]) * kk;
        now[o + 3] += (spot.sx - now[o + 3]) * k;
        now[o + 4] += (spot.sy - now[o + 4]) * k;
        now[o + 5] += (spot.sz - now[o + 5]) * k;
        const c = spot.c < 0 ? toned(FACES[shape].tone[i]) : palette[spot.c];
        now[o + 6] += (c.r - now[o + 6]) * k;
        now[o + 7] += (c.g - now[o + 7]) * k;
        now[o + 8] += (c.b - now[o + 8]) * k;
        turn[i].slerp(
          q.setFromEuler(
            e.set(
              spot.rx + burst * drift[i * 3] * 4,
              spot.ry,
              spot.rz + burst * drift[i * 3 + 1] * 4
            )
          ),
          k
        );
        m.compose(
          p.set(now[o], now[o + 1], now[o + 2]),
          turn[i],
          s.set(Math.max(now[o + 3], 1e-4), Math.max(now[o + 4], 1e-4), Math.max(now[o + 5], 1e-4))
        );
        mesh.setMatrixAt(i, m);
        mesh.setColorAt(i, col.setRGB(now[o + 6], now[o + 7], now[o + 8]));
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      renderer.render(scene, camera);
      slow = dt > 0.03 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 40 && ratio > 0.8) {
        ratio = Math.max(0.8, ratio * 0.75);
        renderer.shadowMap.enabled = false;
        slow = 0;
        size();
      }
    },
    dispose() {
      for (const d of [geo, mat]) d.dispose();
      mesh.dispose();
      renderer.dispose();
    },
  };
}
