import {
  AdditiveBlending,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  HalfFloatType,
  InstancedBufferAttribute,
  InstancedMesh,
  LinearSRGBColorSpace,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
  WebGLRenderTarget,
} from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

/* Every sheet is also a building: one box that starts as a page, a chat, a
   spreadsheet, a chart or a block of code in a storm, lands as a tile on the plan, then rises. Seen from above, the city
   spells MAZIX. All movement is worked out on the graphics card. */

const WORDMARK =
  'M0 0H2.9L2.9 40H0ZM0 0H8.58L25.12 40H16.54ZM43.6 0H46.96L25.12 40H21.76ZM39.56 0H46.96L46.96 40H39.56ZM81.64 0H84.91L68.23 40H64.96ZM81.64 0H89.98L106.66 40H98.32ZM71.81 27.5H97.28V30.4H71.81ZM119.62 0H152.58V2.9H119.62ZM119.62 37.1H152.58V40.0H119.62ZM143.8 0H152.58L128.4 40H119.62ZM170.58 0H178.5L178.5 40H170.58ZM196.5 0H207.21L220.07 20L207.21 40H196.5L209.36 20ZM229.84 0H232.94L221.41 17.5H218.31ZM229.84 40H232.94L221.41 22.5H218.31Z';
const COLS = 90;
const ROWS = 16;

const vert = /* glsl */ `
attribute vec3 aStart; attribute vec3 aAxis; attribute vec2 aCell; attribute vec4 aData; // height, seed, kind, spin
uniform float uTime, uGather, uRise, uGlow; uniform vec2 uMouse;
varying vec3 vN, vW, vL; varying vec2 vU; varying float vG, vR, vH; flat varying vec2 vData;
mat3 rot(vec3 a, float t){ float c=cos(t), s=sin(t), o=1.-c; return mat3(o*a.x*a.x+c,o*a.x*a.y+a.z*s,o*a.z*a.x-a.y*s, o*a.x*a.y-a.z*s,o*a.y*a.y+c,o*a.y*a.z+a.x*s, o*a.z*a.x+a.y*s,o*a.y*a.z-a.x*s,o*a.z*a.z+c); }
void main(){
  float seed=aData.y;
  float g=clamp(uGather*1.7-seed*.7,0.,1.); g=g*g*(3.-2.*g);
  float r=clamp(uRise*1.8-(length(aCell)*.012+seed*.3),0.,1.); r=1.-pow(1.-r,3.);
  float h=mix(.05,aData.x,r); h=mix(h,min(h,.7),uGlow); float wide=mix(.84,aData.z>.5?.97:.84,uGlow);
  vec3 size=mix(vec3(1.5,.02,2.1),vec3(wide,h,wide),smoothstep(.45,1.,g));
  vec3 p=position; vec3 bend=p; p*=size;
  p.y+=(1.-g)*sin(bend.x*3.+uTime*2.+seed*20.)*.1;
  float spin=(aData.w+uTime*(.25+seed*.5))*(1.-g);
  mat3 R=rot(normalize(aAxis),spin);
  float a=uTime*(.05+seed*.05);
  vec3 s=aStart; s.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*s.xz;
  s.y+=sin(uTime*.6+seed*30.)*1.2; s.xy+=uMouse*vec2(3.,-2.)*(.3+seed);
  vec3 at=mix(s,vec3(aCell.x,0.,aCell.y),g); at.y+=sin(g*3.14159)*(3.+seed*7.);
  p*=mix(smoothstep(5.,11.,distance(at,cameraPosition)),1.,g);
  vec4 w=modelMatrix*vec4(R*p+at,1.);
  vN=R*normal; vW=w.xyz; vL=vec3(bend.x+.5,bend.y,bend.z+.5); vU=uv; vG=g; vR=r; vH=h; vData=aData.yz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;

const frag = /* glsl */ `
uniform float uTime, uGlow; uniform vec2 uFog; uniform vec3 uInk;
varying vec3 vN, vW, vL; varying vec2 vU; varying float vG, vR, vH; flat varying vec2 vData;
float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
void main(){
  float seed=floor(vData.x*997.)/997., kind=vData.y; vec3 n=normalize(vN);
  float light=.42+.58*max(dot(n,normalize(vec3(.45,.8,.55))),0.);
  bool cap=abs(n.y)>.5&&vG>.98||(vL.y>.98||vL.y<.02);
  // Paper, with ruled lines and handwriting.
  vec3 paper=vec3(.97,.955,.89);
  float row=floor(vL.z*13.), inRow=fract(vL.z*13.);
  paper=mix(paper,vec3(.62,.72,.86),smoothstep(.93,.97,inRow)*.7);
  float wob=sin(vL.x*60.+row*9.+seed*50.)*.13;
  float ink=step(abs(inRow-.55+wob),.13)*step(.1,vL.x)*step(vL.x,.15+.7*hash(vec2(row,seed*91.)))*step(.8,row)*step(.16,fract(vL.x*7.+hash(vec2(row,seed))));
  paper=mix(paper,vec3(.15,.27,.65),ink*.85)*(light*.6+.2);
  // The other things a company runs on: spreadsheet, chat, dashboard, code.
  float sort=floor(hash(vec2(seed*37.,4.))*5.); vec2 q=vec2(vL.x,vL.z);
  if(sort>.5){
    vec3 s;
    if(sort<1.5){
      vec2 cell=q*vec2(4.,11.), k=floor(cell), i=fract(cell);
      s=mix(vec3(.93,.96,.95),vec3(.1,.45,.32),step(k.y,.5));
      s=mix(s,vec3(.55,.83,.68),step(.8,hash(k+seed*53.))*step(.5,k.y));
      s=mix(s,vec3(.2,.26,.3),step(abs(i.y-.5),.13)*step(.15,i.x)*step(i.x,.3+.5*hash(k+seed*17.))*step(.5,k.y)*.75);
      s=mix(s,vec3(.66,.74,.72),max(step(.95,i.x),step(.92,i.y)));
    } else if(sort<2.5){
      float k=floor(q.y*7.), y=fract(q.y*7.), mine=step(.5,hash(vec2(k,seed*61.))), wide=.35+.4*hash(vec2(k,seed*29.));
      float x=mix(q.x-.07,.93-q.x,mine);
      vec2 d=abs(vec2(x-wide*.5,(y-.5)*.3))-vec2(wide*.5-.05,.06);
      float bubble=1.-smoothstep(.045,.06,length(max(d,0.)));
      s=mix(vec3(.88,.91,.96),mix(vec3(1.),vec3(.16,.42,.92),mine),bubble);
      s=mix(s,mix(vec3(.45,.5,.58),vec3(.85,.92,1.),mine),bubble*step(abs(y-.5),.07)*step(.06,x)*step(x,wide-.08));
    } else if(sort<3.5){
      s=vec3(.07,.12,.2);
      float k=floor(q.x*7.), i=fract(q.x*7.), high=.12+.36*hash(vec2(k,seed*43.));
      s=mix(s,vec3(.35,.6,.95),step(.22,i)*step(i,.78)*step(.9-high,q.y)*step(q.y,.9)*step(.5,k)*step(k,5.5));
      float line=.3-.1*q.x+.05*sin(q.x*9.+seed*40.);
      s=mix(s,vec3(1.,.72,.3),(1.-smoothstep(.008,.018,abs(q.y-line)))*step(.1,q.x)*step(q.x,.9));
      s=mix(s,vec3(.8,.87,.96),step(.07,q.y)*step(q.y,.11)*step(.1,q.x)*step(q.x,.5));
    } else {
      s=vec3(.09,.1,.14);
      float k=floor(q.y*15.), y=fract(q.y*15.), in0=.1+.1*floor(hash(vec2(k,seed*13.))*3.), len=.2+.5*hash(vec2(k,seed*71.));
      float part=floor((q.x-in0)*6.);
      vec3 hue=.5+.45*cos(vec3(0.,2.1,4.2)+hash(vec2(part,k+seed*19.))*6.28);
      s=mix(s,mix(hue,vec3(.75,.85,1.),.35),step(abs(y-.5),.2)*step(in0,q.x)*step(q.x,min(in0+len,.92))*step(.12,fract((q.x-in0)*6.))*step(.5,k)*step(k,13.5));
    }
    // Dark sheets need a lit edge to stand out from the night.
    if(sort>2.5) s=mix(s*1.35,vec3(.42,.6,.86),step(min(min(q.x,1.-q.x)*1.5,min(q.y,1.-q.y)*2.1),.035));
    paper=s*(light*.45+.42);
  }
  // Building.
  float dx=min(vL.x,1.-vL.x), dz=min(vL.z,1.-vL.z), side=abs(n.x)>abs(n.z)?dz:dx, along=abs(n.x)>abs(n.z)?vL.z:vL.x;
  vec3 steel=vec3(.5,.64,.82), pale=vec3(.84,.91,1.);
  vec3 tone=kind<.5?vec3(.05,.09,.14):vec3(.055,.19,.36);
  vec3 b=tone*(light*1.25)*(.45+.75*vL.y);
  if(cap&&vL.y>.5){
    float e=1.-smoothstep(.0,.07,min(dx,dz));
    vec3 lit=kind>1.5?vec3(.33,.62,1.15):vec3(1.05,1.1,1.18);
    vec3 roof=mix(tone*1.7,lit,(kind<.5?0.:1.)*uGlow);
    b=mix(roof,steel*(kind<.5?.35:1.),e*(1.-uGlow*.8)*.9);
  } else {
    float y=vL.y*vH, floors=.62, f=floor(y/floors), fy=fract(y/floors), col=floor(along*3.), fx=fract(along*3.);
    float on=step(.52,hash(vec2(f+floor(uTime*.12+seed*9.),col+floor(seed*70.)+step(.5,abs(n.x))*31.)));
    float win=step(.3,fy)*step(fy,.66)*step(.18,fx)*step(fx,.82)*step(.3,y)*vR;
    b+=win*mix(steel*.16,pale*(.75+seed*.6),on)*(kind<.5?.35:1.);
    b+=steel*(1.-smoothstep(.0,.05,side))*.55*(kind<.5?.4:1.);
  }
  // While it is only a tile, it glows like a line on a plan.
  float tile=(1.-vR)*smoothstep(.9,1.,vG);
  b=mix(b,vec3(.05,.13,.24)+steel*(1.-smoothstep(.02,.12,min(dx,dz)))*1.5,tile*(kind<.5?.45:1.));
  vec3 c=mix(paper,b,smoothstep(.55,.95,vG));
  c=mix(c,uInk,smoothstep(uFog.x,uFog.y,distance(cameraPosition,vW)));
  gl_FragColor=vec4(c,1.);
}`;

const groundFrag = /* glsl */ `
uniform float uTime, uPlan, uFlow; uniform vec2 uFog; uniform vec3 uInk; varying vec3 vW;
float hash(float n){ return fract(sin(n*91.7)*43758.5453); }
void main(){
  vec2 g=abs(fract(vW.xz)-.5), w=fwidth(vW.xz);
  float l=max(1.-smoothstep(0.,w.x*1.5,abs(.5-g.x)),1.-smoothstep(0.,w.y*1.5,abs(.5-g.y)));
  float reach=smoothstep(uPlan*75.,uPlan*75.-14.,length(vW.xz));
  vec3 c=uInk+vec3(.5,.64,.82)*l*.2*reach;
  // Light running down the streets.
  float lane=floor(vW.z+.5), d=abs(fract(vW.z+.5)-.5);
  float dir=hash(lane)>.5?1.:-1., head=fract(vW.x*.018*dir-uTime*(.1+hash(lane+3.)*.16)+hash(lane+9.));
  float street=1.-smoothstep(.0,.07,abs(fract(vW.z)-.5));
  c+=vec3(.7,.84,1.)*street*pow(head,14.)*step(.35,hash(lane+21.))*uFlow*2.8;
  float lane2=floor(vW.x), street2=1.-smoothstep(.0,.07,abs(fract(vW.x)-.5));
  float head2=fract(vW.z*.04-uTime*(.12+hash(lane2)*.2)+hash(lane2+5.));
  c+=vec3(.45,.65,1.)*street2*pow(head2,12.)*step(.72,hash(lane2+2.))*uFlow*1.3;
  c=mix(c,uInk,smoothstep(uFog.x,uFog.y,distance(cameraPosition,vW)));
  gl_FragColor=vec4(c,1.);
}`;

const rnd = (n: number) => {
  const s = Math.sin(n * 78.233 + 3.1) * 43758.5453;
  return s - Math.floor(s);
};
const step = (a: number, b: number, v: number) => {
  const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function plots() {
  const c = document.createElement('canvas');
  const k = 8;
  c.width = COLS * k;
  c.height = ROWS * k;
  const g = c.getContext('2d', { willReadFrequently: true })!;
  g.scale((COLS * k) / 232.94, (ROWS * k) / 40);
  g.fill(new Path2D(WORDMARK));
  const px = g.getImageData(0, 0, c.width, c.height).data;
  const out: { x: number; z: number; kind: number }[] = [];
  for (let j = 0; j < ROWS; j++)
    for (let i = 0; i < COLS; i++) {
      let hit = 0;
      for (let y = 0; y < k; y++)
        for (let x = 0; x < k; x++)
          if (px[((j * k + y) * c.width + i * k + x) * 4 + 3] > 100) hit++;
      if (hit / (k * k) > 0.4)
        out.push({ x: i - COLS / 2 + 0.5, z: j - ROWS / 2 + 0.5, kind: i / COLS > 0.7 ? 2 : 1 });
    }
  // A quiet neighbourhood around the letters.
  for (let n = 0; n < 420; n++) {
    const x = Math.round((rnd(n + 1) - 0.5) * 130) + 0.5;
    const z = (rnd(n + 700) > 0.45 ? 1 : -1) * (Math.round(rnd(n + 300) * 26) + 12.5);
    out.push({ x, z, kind: 0 });
  }
  return out;
}

export function createFlight(canvas: HTMLCanvasElement, light: boolean) {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: light,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = LinearSRGBColorSpace;
  const ink = new Color().setRGB(11 / 255, 13 / 255, 16 / 255, LinearSRGBColorSpace);
  renderer.setClearColor(ink);
  const scene = new Scene();
  const camera = new PerspectiveCamera(48, 1, 0.1, 700);
  const u = {
    uTime: { value: 0 },
    uGather: { value: 0 },
    uRise: { value: 0 },
    uGlow: { value: 0 },
    uPlan: { value: 0 },
    uFlow: { value: 0 },
    uFog: { value: new Vector2(30, 90) },
    uInk: { value: ink },
    uMouse: { value: new Vector2() },
    uSize: { value: 1 },
  };

  const list = plots();
  const geo = new BoxGeometry(1, 1, 1, 6, 1, 1).translate(0, 0.5, 0);
  const start = new Float32Array(list.length * 3);
  const axis = new Float32Array(list.length * 3);
  const cell = new Float32Array(list.length * 2);
  const data = new Float32Array(list.length * 4);
  list.forEach((p, i) => {
    const a = rnd(i) * Math.PI * 2;
    const r = 5 + Math.sqrt(rnd(i + 0.3)) * 34;
    start.set([Math.cos(a) * r, 1 + rnd(i + 0.6) * 24, Math.sin(a) * r], i * 3);
    axis.set([rnd(i + 0.1) - 0.5, rnd(i + 0.2) - 0.5, rnd(i + 0.4) - 0.5 + 0.01], i * 3);
    cell.set([p.x, p.z], i * 2);
    const h = p.kind ? 2.2 + rnd(i + 0.7) ** 2.2 * 7.5 : 0.35 + rnd(i + 0.7) ** 3 * 3;
    data.set([h, rnd(i + 0.8), p.kind, rnd(i + 0.9) * 6.28], i * 4);
  });
  geo.setAttribute('aStart', new InstancedBufferAttribute(start, 3));
  geo.setAttribute('aAxis', new InstancedBufferAttribute(axis, 3));
  geo.setAttribute('aCell', new InstancedBufferAttribute(cell, 2));
  geo.setAttribute('aData', new InstancedBufferAttribute(data, 4));
  const mat = new ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms: u });
  const city = new InstancedMesh(geo, mat, list.length);
  city.frustumCulled = false;
  scene.add(city);

  const groundGeo = new PlaneGeometry(400, 400).rotateX(-Math.PI / 2);
  const groundMat = new ShaderMaterial({
    vertexShader:
      'varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: groundFrag,
    uniforms: u,
  });
  const ground = new Mesh(groundGeo, groundMat);
  ground.position.y = -0.03;
  scene.add(ground);

  // Sparks that rise out of the streets.
  const dust = new BufferGeometry();
  const N = 500;
  const pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++)
    pos.set([(rnd(i + 5.1) - 0.5) * 110, rnd(i + 5.2) * 26, (rnd(i + 5.3) - 0.5) * 60], i * 3);
  dust.setAttribute('position', new BufferAttribute(pos, 3));
  const dustMat = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: u,
    vertexShader:
      'uniform float uTime,uSize; varying float vA; void main(){ vec3 p=position; p.y=mod(p.y+uTime*(.5+fract(p.x)*.9),26.); vec4 m=viewMatrix*vec4(p,1.); vA=smoothstep(60.,10.,-m.z)*smoothstep(26.,16.,p.y); gl_PointSize=uSize*(1.+fract(p.z)*2.)*14./max(-m.z,1.); gl_Position=projectionMatrix*m; }',
    fragmentShader:
      'uniform float uFlow; varying float vA; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(.65,.82,1.,smoothstep(.5,0.,d)*vA*(.15+.75*uFlow)); }',
  });
  const sparks = new Points(dust, dustMat);
  sparks.frustumCulled = false;
  scene.add(sparks);

  let composer: EffectComposer | null = null;
  let bloom: UnrealBloomPass | null = null;
  if (!light) {
    composer = new EffectComposer(
      renderer,
      new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: 4 })
    );
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new Vector2(4, 4), 0.5, 0.6, 0.86);
    composer.addPass(bloom);
  }

  const T = [0, 0.18, 0.38, 0.55, 0.66, 0.8, 0.89, 1];
  let eye: CatmullRomCurve3;
  let look: CatmullRomCurve3;
  let ratio = Math.min(window.devicePixelRatio || 1, light ? 1.75 : 1.6);
  let top = 100;
  const size = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    composer?.setPixelRatio(ratio);
    composer?.setSize(w, h);
    u.uSize.value = ratio * 2.4;
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    top = Math.min(330, Math.max(74, (COLS * 1.13) / (2 * tan * camera.aspect)));
    const back = camera.aspect < 0.8 ? 1.35 : 1;
    const v = (a: number[][]) => a.map(([x, y, z]) => new Vector3(x, y, z));
    eye = new CatmullRomCurve3(
      v([
        [0, 9, 34 * back],
        [12, 15, 33 * back],
        [-26, 25 * back, 34 * back],
        [-50, 13, 24],
        [-39, 4.6, 11.8],
        [24, 4.4, 11.6],
        [44, 34, 34],
        [0, top, top * 0.03],
      ]),
      false,
      'centripetal'
    );
    look = new CatmullRomCurve3(
      v([
        [0, 10, 0],
        [0, 6, 0],
        [-4, 0, 0],
        [-14, 2, 0],
        [-14, 4.2, 5],
        [52, 6, 6],
        [8, 0, 0],
        [0, 0, 0],
      ]),
      false,
      'centripetal'
    );
  };
  size();

  const a = new Vector3();
  const mouse = new Vector2();
  let time = 0;
  let at = 0;
  let slow = 0;
  return {
    size,
    pointer: (x: number, y: number) => mouse.set(x, y),
    /** Draws one frame. `to` is how far down the section the reader is. */
    frame(to: number, dt: number, jump = false) {
      time += Math.min(dt, 0.05);
      at = jump ? to : at + (to - at) * (1 - Math.exp(-Math.min(dt, 0.1) * 5.5));
      let k = 0;
      while (k < T.length - 2 && at > T[k + 1]) k++;
      const s =
        (k +
          step(0, 1, (at - T[k]) / (T[k + 1] - T[k])) * 0.35 +
          Math.max(0, Math.min(1, (at - T[k]) / (T[k + 1] - T[k]))) * 0.65) /
        (T.length - 1);
      camera.position.copy(eye.getPoint(s));
      u.uMouse.value.lerp(mouse, 0.05);
      const free = 1 - step(0.86, 1, at);
      camera.position.y = Math.max(camera.position.y, 3.6);
      camera.position.x += u.uMouse.value.x * 2.2 * free;
      camera.position.y += u.uMouse.value.y * -0.9 * free;
      camera.lookAt(look.getPoint(s, a));
      camera.rotateZ(Math.sin(step(0.62, 0.86, at) * Math.PI) * -0.13);
      const fov = 48 + Math.sin(step(0.6, 0.84, at) * Math.PI) * 24;
      if (Math.abs(fov - camera.fov) > 0.01) {
        camera.fov = fov;
        camera.updateProjectionMatrix();
      }
      u.uTime.value = time;
      u.uPlan.value = step(0.12, 0.4, at);
      u.uGather.value = Math.max(0, Math.min(1, (at - 0.14) / 0.24));
      u.uRise.value = Math.max(0, Math.min(1, (at - 0.4) / 0.2));
      u.uFlow.value = step(0.5, 0.62, at) * (1 - 0.65 * step(0.9, 1, at));
      u.uGlow.value = step(0.88, 0.98, at);
      const far = step(0.8, 0.92, at);
      u.uFog.value.set(26 + far * top * 1.2, 84 + far * top * 2.4);
      if (bloom) bloom.strength = 0.42 + u.uFlow.value * 0.2;
      if (composer) composer.render();
      else renderer.render(scene, camera);
      // Step the resolution down on machines that can't keep up.
      slow = dt > 0.03 && dt < 0.4 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 40 && ratio > 0.8) {
        ratio = Math.max(0.8, ratio * 0.75);
        slow = 0;
        size();
      }
    },
    dispose() {
      composer?.dispose();
      for (const d of [geo, mat, groundGeo, groundMat, dust, dustMat]) d.dispose();
      city.dispose();
      renderer.dispose();
    },
  };
}
