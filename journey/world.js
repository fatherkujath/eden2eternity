/* From Eden to Eternity: the 3D world behind the homepage journey.
   One continuous landscape. The camera follows a path through it as the visitor scrolls:
   dark water → first light → mountains rise → the garden → leaving the garden.
   app.js owns the page around it (verses, buttons, panels) and talks to this file through createWorld().
   God is never drawn as a figure here, only as light. People are small, faceless silhouettes. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, OrthographicCamera, Vector2, Vector3, Color, Mesh, Points,
  BufferGeometry, BufferAttribute, InstancedBufferGeometry, InstancedBufferAttribute, PlaneGeometry, SphereGeometry,
  ShaderMaterial, WebGLRenderTarget, DepthTexture, CanvasTexture, CatmullRomCurve3, TubeGeometry,
  HalfFloatType, UnsignedIntType, LinearFilter, NearestFilter, LinearMipmapLinearFilter,
  AdditiveBlending, NoBlending, DoubleSide, BackSide, LinearSRGBColorSpace, NoToneMapping
} from '../vendor/three.min.js';

/* ---------- small maths ---------- */
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
function seeded(seed) { let a = seed; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const hash2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return mix(mix(hash2(i, j), hash2(i + 1, j), a), mix(hash2(i, j + 1), hash2(i + 1, j + 1), a), b);
}
function fbm(x, y, n = 4) { let s = 0, a = 0.5; for (let i = 0; i < n; i++) { s += a * noise(x, y); x = x * 2.03 + 11.3; y = y * 2.03 + 7.7; a *= 0.5; } return s; }
function ridge(x, y) { let s = 0, a = 0.55; for (let i = 0; i < 5; i++) { const n = 1 - Math.abs(noise(x, y) * 2 - 1); s += a * n * n; x = x * 2.07 + 3.1; y = y * 2.07 + 9.2; a *= 0.48; } return s; }

/* ---------- the land ---------- */
const riverX = z => 20 * Math.sin(z * 0.0135) * smooth(-120, -260, z);
const TREE = new Vector3(riverX(-540), 0, -548);   // the tree of life
const KNOW = new Vector3(riverX(-505) - 27, 0, -508); // the tree of the knowledge of good and evil
function land(x, z) {
  const d = Math.abs(x - riverX(z)), eden = smooth(-330, -430, z) * (1 - smooth(-600, -665, z));
  let floor = mix(-13, 1.7, smooth(-150, -225, z - fbm(x * 0.02, 3) * 40));
  floor += (fbm(x * 0.035, z * 0.035) - 0.45) * 2.6 * smooth(9, 26, d) * smooth(-200, -260, z);
  const bed = smooth(-548, -520, z); // the river rises at the foot of the tree
  floor -= 5.4 * Math.exp(-Math.pow(d / (4.6 + 4.4 * noise(z * .037, 2.5) + 2.2 * (noise(x * .11, z * .13) - .5)), 2)) * bed * smooth(-180, -230, z);
  const inner = mix(34, 78, eden), outer = mix(150, 230, eden);
  const m = smooth(inner, outer, d + (fbm(x * 0.02, z * 0.02) - 0.5) * 34);
  const height = 34 + 128 * ridge(x * 0.0085 + 5, z * 0.0085);
  const band = smooth(-165, -300, z) * (1 - 0.35 * eden);
  const wall = smooth(-690, -900, z);
  const mound = 2.2 * Math.exp(-(Math.pow(x - TREE.x, 2) + Math.pow(z - TREE.z, 2)) / 260);
  return floor + m * height * band + wall * (40 + 90 * ridge(x * 0.01, z * 0.01)) * (0.35 + 0.65 * smooth(8, 90, d)) + mound;
}
TREE.y = land(TREE.x, TREE.z) - 0.4; KNOW.y = land(KNOW.x, KNOW.z) - 0.3;

/* ---------- shared shader code ---------- */
const COMMON = /* glsl */`
precision highp float;
uniform float uTime,uSunI,uFog,uGreen,uRise,uStars,uCloud,uLit,uTreeI,uCurI;
uniform vec3 uTop,uMid,uHor,uSun,uSunCol,uTree,uCursor,uCam;
float h21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec2(11.3,7.7);a*=.5;}return s;}
float fbm3(vec2 p){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*vn(p);p=p*2.03+vec2(11.3,7.7);a*=.5;}return s;}
vec3 skyBase(vec3 d){
  float y=max(d.y,0.);
  vec3 c=mix(uHor,uMid,smoothstep(0.,.24,y)); c=mix(c,uTop,smoothstep(.14,.72,y));
  float s=max(dot(d,uSun),0.);
  c+=uSunCol*uSunI*(pow(s,5.)*.07+pow(s,32.)*.17+pow(s,300.)*.8);
  return c*uLit;
}
vec3 glowAt(vec3 p){ // light carried by the tree of life and by the visitor's own hand
  vec3 a=p-uTree; float t=1./(1.+dot(a,a)*.0045);
  vec3 b=p-uCursor; float k=1./(1.+dot(b,b)*.03);
  return vec3(1.,.66,.26)*t*uTreeI+vec3(1.,.72,.4)*k*k*uCurI;
}
vec3 air(vec3 col,vec3 p){
  vec3 v=p-uCam; float d=length(v); v/=d;
  float f=1.-exp(-pow(d*uFog,1.25)); f*=mix(1.,.62,smoothstep(0.,70.,p.y));
  return mix(col,skyBase(normalize(vec3(v.x,max(v.y*.5,.015),v.z))),clamp(f,0.,1.));
}`;

/* Palettes along the journey. s is overall scroll, 0 to 1. */
const KEYS = [
  { s: 0,    top: '#04050d', mid: '#15183a', hor: '#d98a4c', sun: '#ffce8e', e: 0.035, I: 1.7, fog: .0016, stars: 1,   cloud: .15, rise: 0,  green: 0, tree: 0,  exp: 1.0 },
  { s: .13,  top: '#060a20', mid: '#222c66', hor: '#d9825a', sun: '#ffd09a', e: 0.05,  I: 1.5, fog: .0017, stars: 1,   cloud: .7,  rise: 0,  green: 0, tree: 0,  exp: 1.0 },
  { s: .24,  top: '#0b1440', mid: '#37468f', hor: '#e08d6a', sun: '#ffc890', e: 0.075, I: 1.3, fog: .0018, stars: .95, cloud: .9,  rise: .05,green: 0, tree: 0,  exp: 1.0 },
  { s: .37,  top: '#1f3a80', mid: '#7f78b0', hor: '#f0ac7c', sun: '#ffc78c', e: 0.15,  I: 1.25,fog: .0011, stars: .35, cloud: .9,  rise: 1,  green: .03,tree: 0,  exp: 1.0 },
  { s: .48,  top: '#1f5aa6', mid: '#6fa3cc', hor: '#f2c48c', sun: '#ffdda8', e: 0.28,  I: 1.15, fog: .0013, stars: 0,   cloud: .8,  rise: 1,  green: 1, tree: .6, exp: .95 },
  { s: .62,  top: '#2268a4', mid: '#78b2bd', hor: '#eecb88', sun: '#ffe2a6', e: 0.36,  I: 1.15,fog: .0017, stars: 0,   cloud: .7,  rise: 1,  green: 1, tree: 1.2,exp: .92 },
  { s: .76,  top: '#2c5f86', mid: '#a9a476', hor: '#efb863', sun: '#ffd68a', e: 0.30,  I: 1.15,fog: .0020, stars: 0,   cloud: .6,  rise: 1,  green: 1, tree: 1.9,exp: .92 },
  { s: .86,  top: '#1b1b3c', mid: '#573a58', hor: '#a4553c', sun: '#ff9a5c', e: 0.10,  I: .7,  fog: .0028, stars: .2,  cloud: .8,  rise: 1,  green: 1, tree: 2.6,exp: .95 },
  { s: .95,  top: '#090a18', mid: '#1c1730', hor: '#6e3226', sun: '#c8603c', e: 0.03,  I: .32,  fog: .0044, stars: .6,  cloud: .8,  rise: 1,  green: 1, tree: 2.7,exp: .95 },
  { s: 1,    top: '#040409', mid: '#0c0a14', hor: '#1d1212', sun: '#803c28', e: 0.02,  I: .12, fog: .0058, stars: .7,  cloud: .6,  rise: 1,  green: 1, tree: 2.2,exp: .8 }
].map(k => ({ ...k, top: new Color(k.top), mid: new Color(k.mid), hor: new Color(k.hor), sun: new Color(k.sun) }));

const rx = (z, o = 0) => riverX(z) + o;
const PATH = [ // [s, position, look-at]
  [0,    [0, 4.2, 74],            [0, 13, -200]],
  [.13,  [0, 5, 40],              [0, 17, -200]],
  [.24,  [-5, 9, -8],             [6, 44, -220]],
  [.36,  [0, 19, -78],            [2, 34, -290]],
  [.46,  [rx(-190), 17, -188],    [rx(-300), 13, -320]],
  [.55,  [rx(-316, 1), 8.5, -316],[rx(-420, 2), 6, -424]],
  [.64,  [rx(-402, 3), 5.2, -402],[rx(-520), 9, -540]],
  [.735, [rx(-482, 5), 5.4, -482],[TREE.x - 1, 15, TREE.z]],
  [.79,  [TREE.x + 25, 6.2, -526],[TREE.x + 1, 13, TREE.z]],
  [.845, [TREE.x + 27, 6.5, -582],[TREE.x + 2, 13, TREE.z]],
  [.90,  [rx(-640, 12), 5, -634],[TREE.x + 2, 11, TREE.z]],
  [1,    [rx(-690, 6), 4.6, -694],[TREE.x + 3, 11, TREE.z]]
];
function along(col, s, out) { // smooth curve through uneven keys
  let i = 0; while (i < PATH.length - 2 && s > PATH[i + 1][0]) i++;
  const p0 = PATH[Math.max(0, i - 1)], p1 = PATH[i], p2 = PATH[i + 1], p3 = PATH[Math.min(PATH.length - 1, i + 2)];
  const h = p2[0] - p1[0], t = clamp((s - p1[0]) / h), a = [];
  for (let k = 0; k < 3; k++) {
    const m1 = (p2[col][k] - p0[col][k]) / (p2[0] - p0[0] || 1) * h, m2 = (p3[col][k] - p1[col][k]) / (p3[0] - p1[0] || 1) * h, t2 = t * t, t3 = t2 * t;
    a.push((2 * t3 - 3 * t2 + 1) * p1[col][k] + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * p2[col][k] + (t3 - t2) * m2);
  }
  return out.set(a[0], a[1], a[2]);
}

/* ---------- painted textures, drawn in code ---------- */
function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new CanvasTexture(c); t.minFilter = LinearMipmapLinearFilter; t.anisotropy = 4; return t; }
const leafTexture = () => canvas(512, 512, g => { // 2×2 sheet of leaf dabs
  const r = seeded(5); g.fillStyle = '#fff';
  for (let q = 0; q < 4; q++) for (let i = 0; i < 26 + q * 7; i++) {
    const a = r() * 6.28, d = Math.pow(r(), .7) * 88, x = (q % 2) * 256 + 128 + Math.cos(a) * d, y = (q >> 1) * 256 + 128 + Math.sin(a) * d, l = 13 + r() * 17, v = 150 + r() * 105 | 0;
    g.save(); g.translate(x, y); g.rotate(a + (r() - .5) * 1.7); g.fillStyle = `rgb(${v},${v},${v})`;
    g.beginPath(); g.ellipse(0, 0, l, l * (.34 + r() * .22), 0, 0, 7); g.fill(); g.restore();
  }
});
const grassTexture = () => canvas(256, 256, g => {
  const r = seeded(9); g.lineCap = 'round';
  for (let i = 0; i < 30; i++) { const x = 40 + r() * 176, h = 90 + r() * 150, b = (x - 128) * .35 + (r() - .5) * 60, v = 130 + r() * 125 | 0; g.strokeStyle = g.fillStyle = `rgb(${v},${v},${v})`;
    g.beginPath(); g.moveTo(x - 5, 256); g.quadraticCurveTo(x - 2, 256 - h * .6, x + b, 256 - h); g.quadraticCurveTo(x + 5, 256 - h * .5, x + 6, 256); g.fill(); }
});
/* Two small people, side by side, holding hands. No faces, no detail. robed = after the garden. */
const peopleTexture = robed => canvas(512, 512, g => {
  g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = g.lineJoin = 'round';
  const limb = (w, ...p) => { g.lineWidth = w; g.beginPath(); g.moveTo(p[0], p[1]); p.length > 4 ? g.quadraticCurveTo(p[2], p[3], p[4], p[5]) : g.lineTo(p[2], p[3]); g.stroke(); };
  const shape = d => g.fill(new Path2D(d));
  if (!robed) { // seen from behind, looking toward the tree
    g.beginPath(); g.ellipse(186, 112, 23, 28, 0, 0, 7); g.fill(); limb(19, 186, 132, 186, 160);
    shape('M186 146C214 150 238 158 242 178C240 214 230 246 226 282C230 310 228 330 224 340L150 340C146 330 144 310 148 282C142 246 132 214 130 178C134 158 158 150 186 146Z');
    limb(36, 168, 330, 164, 420, 166, 504); limb(36, 206, 330, 212, 420, 208, 504); limb(19, 138, 180, 118, 246, 126, 312); limb(18, 234, 180, 250, 240, 262, 300);
    g.beginPath(); g.ellipse(326, 142, 21, 26, 0, 0, 7); g.fill(); shape('M326 114C352 114 356 146 354 178C354 206 350 226 340 238L312 238C300 226 298 204 298 178C296 146 302 114 326 114Z');
    shape('M326 172C348 176 366 184 368 200C366 226 352 250 350 272C362 294 366 316 362 348L290 348C286 316 290 294 302 272C300 250 286 226 284 200C286 184 304 176 326 172Z');
    limb(34, 309, 340, 308, 430, 312, 504); limb(34, 343, 340, 346, 430, 340, 504); limb(16, 290, 202, 276, 250, 264, 300); limb(16, 362, 202, 378, 260, 372, 318);
  } else { // walking away with heads bowed
    g.beginPath(); g.ellipse(196, 118, 23, 27, .35, 0, 7); g.fill(); limb(20, 192, 136, 186, 160);
    shape('M190 148C222 154 240 170 242 196C240 236 236 262 240 300C248 370 258 430 262 486L122 490C130 430 138 370 142 300C136 262 130 230 134 194C138 168 160 152 190 148Z');
    limb(24, 232, 192, 262, 250, 268, 306); limb(16, 156, 484, 150, 506); limb(16, 226, 484, 236, 506); limb(9, 112, 236, 104, 508); limb(22, 142, 196, 118, 226, 112, 262);
    g.beginPath(); g.ellipse(322, 156, 24, 29, -.4, 0, 7); g.fill(); shape('M318 128C352 130 356 166 362 206L300 208C292 176 292 134 318 128Z');
    shape('M330 176C358 184 374 200 374 224C370 262 372 290 380 326C390 390 396 440 398 490L270 488C276 430 286 380 292 322C292 286 286 256 286 224C290 196 306 180 330 176Z');
    limb(21, 292, 226, 276, 268, 269, 306); limb(15, 306, 484, 302, 506); limb(15, 362, 484, 368, 506);
  }
});

/* ---------- trees ---------- */
function growTree(r, o) { // returns wood segments and leaf positions
  const wood = [], tips = [], up = new Vector3(0, 1, 0);
  (function branch(p, dir, len, rad, n) {
    const pts = [p.clone()], d = dir.clone(); let q = p.clone();
    for (let i = 0; i < 4; i++) { d.x += (r() - .5) * o.twist; d.z += (r() - .5) * o.twist; d.addScaledVector(up, o.lift).normalize(); q = q.clone().addScaledVector(d, len / 4); pts.push(q); if (n <= 1) tips.push(q); }
    wood.push({ pts, r0: rad, r1: rad * (n ? .62 : .25) });
    if (!n) return;
    const kids = o.kids + (r() < .4 ? 1 : 0), spin = r() * 6.28;
    for (let k = 0; k < kids; k++) { const a = spin + k / kids * 6.28 + (r() - .5) * .7, s = o.spread * (.7 + r() * .6), v = new Vector3(Math.cos(a) * s, 1, Math.sin(a) * s).normalize().lerp(d, .3).normalize(); branch(pts[4 - (k % 2)], v, len * (.62 + r() * .2), rad * .58, n - 1); }
  })(new Vector3(), new Vector3(0, 1, 0), o.len, o.rad, o.depth);
  return { wood, tips };
}
class Wood { // all trunks and branches in one mesh
  constructor() { this.p = []; this.n = []; this.i = []; }
  tube(pts, r0, r1, sides = 6, flare = 0) {
    const base = this.p.length / 3, t = new Vector3(), a = new Vector3(), b = new Vector3(), ref = new Vector3(.3, .1, 1).normalize();
    pts.forEach((p, i) => {
      t.subVectors(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)]).normalize(); a.crossVectors(t, ref).normalize(); b.crossVectors(t, a);
      const f = i / (pts.length - 1), rad = mix(r0, r1, f) * (1 + flare * Math.pow(1 - f, 6));
      for (let k = 0; k < sides; k++) { const g = k / sides * 6.283, c = Math.cos(g), s = Math.sin(g), lump = 1 + flare * .3 * Math.pow(1 - f, 4) * Math.sin(k * 2.6); const x = a.x * c + b.x * s, y = a.y * c + b.y * s, z = a.z * c + b.z * s; this.p.push(p.x + x * rad * lump, p.y + y * rad, p.z + z * rad * lump); this.n.push(x, y, z); }
      if (i) for (let k = 0; k < sides; k++) { const k2 = (k + 1) % sides, u = base + (i - 1) * sides, v = base + i * sides; this.i.push(u + k, v + k, u + k2, u + k2, v + k, v + k2); }
    });
  }
  geometry() { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(this.p), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(this.n), 3)); g.setIndex(this.i); return g; }
}
class Dabs { // brush dabs: leaves, flowers, fleece, fruit
  constructor() { this.o = []; this.n = []; this.c = []; this.s = []; }
  add(x, y, z, nx, ny, nz, col, size, r, glow = 0, sway = 1) { this.o.push(x, y, z); this.n.push(nx, ny, nz); this.c.push(col.r, col.g, col.b, glow); this.s.push(size, r, sway, 0); }
  get count() { return this.o.length / 3; }
  geometry(quad) {
    const g = new InstancedBufferGeometry(); g.index = quad.index; g.setAttribute('position', quad.attributes.position); g.setAttribute('uv', quad.attributes.uv);
    [['aO', this.o, 3], ['aN', this.n, 3], ['aC', this.c, 4], ['aS', this.s, 4]].forEach(([k, a, n]) => g.setAttribute(k, new InstancedBufferAttribute(new Float32Array(a), n)));
    g.instanceCount = this.count; return g;
  }
}

/* Places in the world that open a question. app.js draws the buttons. dir = fixed in the sky. */
const SKY = v => new Vector3(...v).normalize();
const PLEIADES = SKY([-.36, .43, -1]), MOON = SKY([.36, .37, -1]), TALL_PLEIADES = SKY([-.13, .5, -1]), TALL_MOON = SKY([.15, .36, -1]); // tall = phone held upright
const COUPLE = new Vector3(TREE.x - 13, 0, TREE.z + 17); COUPLE.y = land(COUPLE.x, COUPLE.z);
const LAMB = new Vector3(rx(-462, 15), 0, -462); LAMB.y = land(LAMB.x, LAMB.z);
const homeward = (z, o) => mix(rx(-690, 6), TREE.x + 3, (z + 694) / (TREE.z + 694)) + o; // the line from the last view back to the tree
const EXILE = new Vector3(homeward(-643, .6), 0, -643); EXILE.y = land(EXILE.x, EXILE.z);
const FLAME = new Vector3(homeward(-612, -11), 0, -612); FLAME.y = land(FLAME.x, FLAME.z);
function highest(half) { // the tallest summit that stays inside the frame when the mountains have risen
  const from = along(1, .37, new Vector3()), best = new Vector3(0, -99, 0); let top = -1;
  for (let x = 14; x < 170; x += 4) for (let z = -800; z < -250; z += 5) { const y = land(x, z), d = from.z - z; if ((x - from.x) / d > half * .72) continue; const up = (y - from.y) / d; if (up > top) { top = up; best.set(x, y - 5, z); } }
  return best;
}
const PLACES = {
  light:  { dir: 'sun', from: .035, to: .2, size: 1 },
  waters: { at: [-13, .6, -18], from: .045, to: .165, size: .9 },
  stars:  { dir: PLEIADES, from: .15, to: .33, size: 1 },
  moon:   { dir: MOON, from: .15, to: .33, size: 1 },
  peak:   { at: [0, 0, 0], from: .31, to: .42, size: 1.6 },
  shore:  { at: [rx(-232, -22), 1.5, -232], from: .33, to: .47, size: 1 },
  river:  { at: [rx(-398, -1), .6, -398], from: .55, to: .612, size: 1 },
  lamb:   { at: [LAMB.x, LAMB.y + 1.6, LAMB.z], from: .575, to: .71, size: .8 },
  serpent:{ at: [KNOW.x + 1, KNOW.y + 5.4, KNOW.z + 1], from: .595, to: .755, size: .9 },
  couple: { at: [COUPLE.x, COUPLE.y + 5.4, COUPLE.z], from: .625, to: .785, size: .9 },
  tree:   { at: [TREE.x, TREE.y + 17, TREE.z], from: .67, to: .85, size: 1.8 },
  exile:  { at: [EXILE.x, EXILE.y + 5.1, EXILE.z], from: .925, to: .992, size: .9 }
};

export function createWorld(cv, opts = {}) {
  const low = opts.quality === 'low';
  const renderer = new WebGLRenderer({ canvas: cv, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false, depth: false, preserveDrawingBuffer: !!opts.keep });
  renderer.outputColorSpace = LinearSRGBColorSpace; renderer.toneMapping = NoToneMapping; renderer.autoClear = false; renderer.setClearColor(0, 1);
  const scene = new Scene(), bright = new Scene(), cam = new PerspectiveCamera(50, 1, .3, 2600);
  const v3 = () => ({ value: new Vector3() }), col = () => ({ value: new Color() }), num = (v = 0) => ({ value: v });
  const U = { uTime: num(), uSunI: num(), uFog: num(), uGreen: num(), uRise: num(), uStars: num(), uCloud: num(), uLit: num(), uTreeI: num(), uCurI: num(), uTop: col(), uMid: col(), uHor: col(), uSunCol: col(), uSun: v3(), uTree: { value: new Vector3(TREE.x, TREE.y + 14, TREE.z) }, uCursor: v3(), uCam: v3() };
  const mat = (vs, fs, o = {}, u = {}) => new ShaderMaterial({ vertexShader: COMMON + vs, fragmentShader: COMMON + fs, uniforms: { ...U, ...u }, ...o });
  const quad = new PlaneGeometry(1, 1), r = seeded(77);
  const still = m => { m.frustumCulled = false; scene.add(m); return m; };

  /* sky */
  const sky = still(new Mesh(new SphereGeometry(1500, 40, 24), mat(`varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, `
    varying vec3 vD; uniform vec3 uMoon; 
    void main(){
      vec3 d=normalize(vD),c=skyBase(d); float up=max(d.y,0.); float s=max(dot(d,uSun),0.);
      vec2 q=d.xz/(up+.16);
      // slow, painted clouds: noise bent by more noise, lit from the side the light is on
      vec2 w=q*.8+vec2(uTime*.006,0.); vec2 b=vec2(fbm3(w*1.1),fbm3(w*1.1+4.7)); float n=fbm(w+b*1.7), n2=fbm(w+b*1.7+uSun.xz*.09);
      float cl=smoothstep(.5,.86,n+.06)*uCloud*smoothstep(.0,.13,up)*(1.-smoothstep(.55,1.,up)*.5);
      vec3 lit=mix(uMid*.55,uHor*1.15+uSunCol*uSunI*.18*pow(s,2.),clamp((n-n2)*7.+.42+s*.25,0.,1.));
      c=mix(c,lit*uLit,cl*.72);
      // stars and the milky band
      float band=exp(-pow(dot(d,normalize(vec3(.55,.5,.35)))*3.2,2.)); float neb=fbm(q*1.7+9.);
      c+=(vec3(.24,.2,.5)*neb*neb*band*.9+vec3(.5,.2,.32)*pow(fbm(q*2.3+2.),3.)*band*1.3)*uStars*uLit*smoothstep(.05,.4,up)*(1.-cl);
      // the moon
      vec3 mr=normalize(cross(uMoon,vec3(0,1,0))),mu=cross(mr,uMoon); vec2 m=vec2(dot(d,mr),dot(d,mu))/.034; float md=length(m), mv=step(0.,dot(d,uMoon));
      float vis=mv*smoothstep(.12,.5,uStars)*uLit; float disc=smoothstep(1.,.93,md);
      float z=sqrt(max(1.-md*md,0.)); float sh=smoothstep(-.25,.75,dot(vec3(m,z),normalize(vec3(-.65,-.2,.62))));
      vec3 moon=vec3(1.,.93,.8)*(sh*(.72+.5*fbm(m*2.1+3.))+.05)*1.25;
      c=mix(c,moon,disc*vis); c+=vec3(.75,.8,1.)*.09*vis*exp(-md*.42)*(1.-disc);
      gl_FragColor=vec4(c,1.);
    }`, { side: BackSide, depthWrite: false, depthTest: false }, { uMoon: { value: MOON } })));
  sky.renderOrder = -10;

  /* water: the deep at the start, the river later */
  const water = still(new Mesh(new PlaneGeometry(2800, 2800, 1, 1).rotateX(-Math.PI / 2), mat(`varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`, `
    varying vec3 vP;
    float wave(vec2 p){float t=uTime*.35;return fbm3(p*.16+vec2(t*.3,t*.2))*1.25+fbm3(p*.62-vec2(t*.5,-t*.7))*.42+vn(p*2.1+t*2.)*.1;}
    void main(){
      vec3 v=vP-uCam; float d=length(v); v/=d; float e=.12+d*.004; vec2 p=vP.xz*vec2(1.,1.7);
      float h=wave(p),k=(1.-uGreen*.55)/(1.+d*.011); vec3 n=normalize(vec3((h-wave(p+vec2(e,0)))/e*.62*k,1.,(h-wave(p+vec2(0,e)))/e*.62*k));
      vec3 rf=reflect(v,n); rf.y=abs(rf.y)+.004; float fr=.05+.95*pow(1.-max(dot(-v,n),0.),4.);
      vec3 deep=mix(uTop*.35+uMid*.14,vec3(.03,.09,.075)*(.3+uSunI),uGreen*.75);vec3 sk=skyBase(rf);
      float bank=uGreen*smoothstep(.34,.12,rf.y+vn(vec2(atan(rf.x,-rf.z)*9.,1.))*.13)*smoothstep(.05,.3,abs(rf.x)+.12);sk=mix(sk,(vec3(.05,.10,.03)+uHor*.05)*(uSunI*.9+.1)*uLit,bank*.85);
      vec3 c=mix(deep*uLit,sk,mix(fr,max(fr,.42),uGreen));vec3 tt=normalize(uTree-vP);c+=vec3(1.,.62,.2)*uTreeI*pow(max(dot(rf,tt),0.),26.)*.55;
      c+=uSunCol*uSunI*uLit*pow(max(dot(rf,uSun),0.),240.)*2.6;                    // the road of light
      float tw=h21(floor(vP.xz*3.)); c+=uSunCol*uLit*smoothstep(.985,1.,tw)*pow(max(dot(rf,uSun),0.),14.)*(.5+.5*sin(uTime*3.+tw*900.))*1.6;
      vec3 g=glowAt(vP); c+=g*(.05+.5*pow(max(n.z*.5+n.x*.5+.4,0.),3.))*(.35+fr);
      gl_FragColor=vec4(air(c,vP),1.);
    }`)));

  /* land */
  (() => {
    const nx = low ? 130 : 210, nz = low ? 200 : 300, g = new BufferGeometry(), P = new Float32Array((nx + 1) * (nz + 1) * 3), N = new Float32Array(P.length), I = [];
    for (let j = 0, k = 0; j <= nz; j++) for (let i = 0; i <= nx; i++, k += 3) {
      const u = i / nx * 2 - 1, z = mix(-120, -1000, j / nz), x = riverX(z) + Math.sign(u) * (Math.abs(u) * 40 + Math.pow(Math.abs(u), 2.6) * 420), y = land(x, z), e = 1 + Math.abs(u) * 2;
      P.set([x, y, z], k); const a = land(x - e, z) - land(x + e, z), b = land(x, z - e) - land(x, z + e), l = Math.hypot(a, 2 * e, b); N.set([a / l, 2 * e / l, b / l], k);
      if (i < nx && j < nz) { const q = j * (nx + 1) + i; I.push(q, q + 1, q + nx + 1, q + 1, q + nx + 2, q + nx + 1); }
    }
    g.setAttribute('position', new BufferAttribute(P, 3)); g.setAttribute('normal', new BufferAttribute(N, 3)); g.setIndex(I);
    still(new Mesh(g, mat(`varying vec3 vP,vN;varying float vH;void main(){vec3 p=position;vH=p.y;float n=vn(p.xz*.02)*.45;float k=smoothstep(n,n+.55,uRise);p.y=mix(-16.,p.y,k);vP=p;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`, `
      varying vec3 vP,vN;varying float vH;
      void main(){
        float a=fbm(vP.xz*.11+vP.y*.05),b=fbm3(vP.xz*.7+vP.y*.4),c1=fbm3(vec2(vP.x*.05+vP.z*.03,vP.y*.22));
        vec3 n=normalize(vN+vec3(a-.5,0.,b-.5)*.55); float slope=1.-vN.y;
        vec3 rock=mix(vec3(.05,.045,.11),vec3(.33,.2,.2),clamp(c1*1.5-.2+(b-.5)*.5,0.,1.)); rock=mix(rock,vec3(.62,.5,.46),smoothstep(70.,125.,vH+a*40.)*.75);
        vec3 grass=mix(vec3(.035,.10,.03),vec3(.17,.26,.045),clamp(a*1.6-.25,0.,1.)); grass=mix(grass,vec3(.42,.38,.12),smoothstep(.55,.8,b)*.35);
        float gr=uGreen*(1.-smoothstep(.3,.62,slope+(a-.5)*.35))*(1.-smoothstep(38.,78.,vH+a*20.));
        vec3 sand=vec3(.42,.31,.2); vec3 base=mix(mix(rock,sand,smoothstep(3.2,.4,vH)*(1.-slope)),grass,gr*smoothstep(.15,1.3,vH+b));
        float l=max(dot(n,uSun)*.9+.1,0.),rim=pow(max(dot(normalize(vP-uCam),uSun),0.),3.)*pow(1.-abs(dot(n,normalize(uCam-vP))),2.);
        vec3 col=base*uLit*(uSunCol*uSunI*l*1.5+uMid*.42+uTop*.4*n.y+uHor*.1)+uSunCol*uSunI*uLit*rim*.35+base*glowAt(vP)*1.7*(.5+.5*n.y);
        gl_FragColor=vec4(air(col,vP),1.);
      }`)));
  })();

  /* everything that grows */
  const wood = new Wood(), dabs = new Dabs(), grass = new Dabs(), C = h => new Color(h), tmp = new Vector3(), shade = new Color();
  function plant(t, at, scale, turn, look) {
    const c = Math.cos(turn), s = Math.sin(turn), P = p => new Vector3(at.x + (p.x * c - p.z * s) * scale, at.y + p.y * scale, at.z + (p.x * s + p.z * c) * scale);
    t.wood.forEach((w, i) => { if (w.r0 * scale > .035) wood.tube(w.pts.map(P), w.r0 * scale, w.r1 * scale, i ? 5 : 9, i ? 0 : look.flare ?? .5); });
    let mid = tmp.set(0, 0, 0).clone(); t.tips.forEach(p => mid.add(p)); mid.multiplyScalar(1 / t.tips.length); mid = P(mid); mid.y -= 2 * scale;
    for (let i = 0; i < look.leaves; i++) {
      const p = P(t.tips[r() * t.tips.length | 0]), j = look.fluff * scale; p.x += (r() + r() - 1) * j; p.y += (r() + r() - 1) * j * .75; p.z += (r() + r() - 1) * j;
      const n = p.clone().sub(mid).normalize(); shade.copy(look.cols[r() * look.cols.length | 0]).multiplyScalar(.8 + r() * .4);
      dabs.add(p.x, p.y, p.z, n.x, n.y, n.z, shade, look.size * scale * (.7 + r() * .7), r(), look.glow || 0, 1);
    }
  }
  const nearPath = (x, z) => { for (let s = .44; s <= 1; s += .01) { along(1, s, tmp); if (Math.hypot(tmp.x - x, tmp.z - z) < 11) return true; } return false; };
  const sight = [[KNOW, .64, .74], [COUPLE, .66, .78], [LAMB, .58, .69]]; // keep trees out of the way of what a visitor should see
  const hides = (x, z) => sight.some(([o, a, b]) => { for (let s = a; s <= b; s += .02) { along(1, s, tmp); const dx = o.x - tmp.x, dz = o.z - tmp.z, t = clamp(((x - tmp.x) * dx + (z - tmp.z) * dz) / (dx * dx + dz * dz)); if (Math.hypot(tmp.x + dx * t - x, tmp.z + dz * t - z) < 6.5) return true; } return false; });
  const clearOf = (x, z) => !hides(x, z) && !(z < -562 && Math.abs(x - homeward(z, 0)) < 9) && Math.hypot(x - TREE.x, z - TREE.z) > 27 && Math.hypot(x - KNOW.x, z - KNOW.z) > 13 && Math.hypot(x - LAMB.x, z - LAMB.z) > 9 && Math.hypot(x - COUPLE.x, z - COUPLE.z) > 11 && !nearPath(x, z);
  const forms = [0, 1, 2, 3].map(i => growTree(seeded(20 + i), { len: 4.2, rad: .42, depth: 3, kids: 3, spread: .85 + i * .12, twist: .3, lift: .05 }));
  const cone = (() => { const q = seeded(3), tips = []; for (let i = 0; i < 200; i++) { const h = Math.pow(q(), .8), a = q() * 6.28, d = (1 - h) * 1.5 * Math.sqrt(q()) + .1; tips.push(new Vector3(Math.cos(a) * d, 1.2 + h * 12.5, Math.sin(a) * d)); } return { wood: [{ pts: [0, 1, 2, 3].map(i => new Vector3(0, i * 1.3, 0)), r0: .3, r1: .2 }], tips }; })();
  const LOOKS = [
    { cols: ['#2c5a26', '#4d7a2a', '#6d8f34', '#23491f'], w: 5 }, { cols: ['#3e6b3a', '#86a14a', '#b3b04e', '#4c7a3a'], w: 3 },
    { cols: ['#f1b6bd', '#e58fa3', '#f8dcd6', '#d47791'], w: 2 }, { cols: ['#f4ead2', '#fff6e4', '#e2cfa0', '#cfe0a8'], w: 1.4 }
  ].map(l => ({ ...l, cols: l.cols.map(C) }));
  const pick = () => { let n = r() * LOOKS.reduce((a, l) => a + l.w, 0); return LOOKS.find(l => (n -= l.w) < 0) || LOOKS[0]; };
  for (let i = 0, n = 0; i < 900 && n < (low ? 58 : 96); i++) {
    const z = mix(-262, -672, r()), side = r() < .5 ? -1 : 1, x = riverX(z) + side * (13 + Math.pow(r(), 1.5) * 74), y = land(x, z);
    if (y < .9 || y > 34 || !clearOf(x, z)) continue; n++;
    const cy = r() < .2, near = Math.abs(x - riverX(z)) < 40, look = cy ? LOOKS[0] : pick();
    plant(cy ? cone : forms[r() * 4 | 0], { x, y: y - .3, z }, (cy ? .75 : .8) + r() * .55, r() * 6.28, { cols: look.cols, leaves: (near ? 520 : 260) * (low ? .5 : 1), fluff: cy ? .5 : 1.7, size: (cy ? 1.15 : 1.75) * (near ? 1 : 1.35) * (low ? 1.3 : 1) });
  }
  // far slopes: soft woodland, leaves only
  for (let i = 0; i < (low ? 1500 : 4200); i++) { const z = mix(-250, -760, r()), x = riverX(z) + (r() < .5 ? -1 : 1) * (52 + r() * 120), y = land(x, z); if (y > 62 || y < 1) continue; const l = LOOKS[r() < .86 ? 0 : 1].cols; dabs.add(x, y + 1.6 + r() * 2.4, z, (r() - .5) * .8, .8, (r() - .5) * .8, shade.copy(l[r() * 4 | 0]).multiplyScalar(.7 + r() * .4), 5 + r() * 3.6, r(), 0, .3); }

  // the tree of life, lit from within
  const life = growTree(seeded(412), { len: 7.6, rad: 1.9, depth: 4, kids: 3, spread: 1.55, twist: .5, lift: .02 });
  plant(life, TREE, 1, 0, { cols: ['#ffae38', '#ffe0a0', '#e07a1e', '#ffc658', '#b86a18', '#b99a34'].map(C), leaves: low ? 3400 : 8200, fluff: 2.6, size: low ? 2.1 : 1.6, glow: .55, flare: 1.3 });
  for (let k = 0; k < 9; k++) { const a = k / 9 * 6.28 + r() * .4, pts = [0, 1, 2, 3, 4].map(i => { const d = 1 + i * (1.5 + r() * .5), x = TREE.x + Math.cos(a + i * .1) * d, z = TREE.z + Math.sin(a + i * .1) * d; return new Vector3(x, Math.max(land(x, z) + .5 - i * .16, TREE.y + 1.6 - i * .75), z); }); wood.tube(pts, .7, .12, 6); }
  // the tree of the knowledge of good and evil, with its fruit and the serpent
  const know = growTree(seeded(88), { len: 5.6, rad: .8, depth: 3, kids: 3, spread: 1.15, twist: .75, lift: .02 });
  plant(know, KNOW, 1, 1, { cols: ['#1f3d2a', '#2c5236', '#3b5a30', '#46305a'].map(C), leaves: low ? 620 : 1300, fluff: 2, size: 1.7, flare: .9 });
  for (let i = 0; i < 46; i++) { const p = know.tips[r() * know.tips.length | 0]; dabs.add(KNOW.x + (p.x * .54 - p.z * .84) + (r() - .5) * 2, KNOW.y + p.y - .6 - r(), KNOW.z + (p.x * .84 + p.z * .54) + (r() - .5) * 2, 0, .4, 1, C('#d8213a'), .55, r(), .5, .4); }
  // the lamb
  for (let i = 0; i < 230; i++) { const u = r() * 6.28, v = Math.acos(2 * r() - 1), x = Math.sin(v) * Math.cos(u), y = Math.cos(v), z = Math.sin(v) * Math.sin(u), head = i > 188; dabs.add(LAMB.x + (head ? -1.12 + x * .27 : x * .92), LAMB.y + (head ? 1.72 + y * .27 : 1.12 + y * .52), LAMB.z + (head ? .1 + z * .23 : z * .46), x, y, z, C(head ? '#efe3cf' : '#fffaf0'), head ? .3 : .52, r(), .22, 0); }
  [[-.55, .22], [-.45, -.2], [.55, .22], [.5, -.2]].forEach(([x, z]) => wood.tube([0, 1, 2].map(i => new Vector3(LAMB.x + x, LAMB.y + .8 - i * .42, LAMB.z + z)), .1, .07, 5));
  [-1, 1].forEach(k => wood.tube([0, 1, 2].map(i => new Vector3(LAMB.x - 1.05 + i * .05, LAMB.y + 1.86 - i * .07, LAMB.z + .1 + k * (.2 + i * .12))), .06, .03, 5));

  // grass and flowers beside the river
  const FLOWERS = ['#ffffff', '#ffe08a', '#f48fb1', '#c9a2ff', '#ff8f6b', '#8fc7ff'].map(C), GRASS = ['#3d6b26', '#6f9a35', '#a3ad45', '#2d5520'].map(C);
  const nGrass = low ? 9000 : 34000;
  for (let i = 0; i < nGrass; i++) {
    const z = mix(-212, -690, r()), side = r() < .5 ? -1 : 1, x = riverX(z) + side * (3.8 + Math.pow(r(), 1.7) * 48) * (z < -545 && r() < .5 ? r() : 1), y = land(x, z); if (y < .25 || y > 16) continue;
    grass.add(x, y - .1, z, (r() - .5) * .5, 1, (r() - .5) * .5, shade.copy(GRASS[r() * 4 | 0]).multiplyScalar(.75 + r() * .6), .7 + r() * r() * 1.35, r());
    if (r() < .34 && noise(x * .09, z * .09) > .42) for (let k = 0; k < 2; k++) { const f = FLOWERS[(noise(x * .05 + 40, z * .05) * 9 + r() * 1.6 | 0) % 6], fx = x + (r() - .5) * 2, fz = z + (r() - .5) * 2; dabs.add(fx, land(fx, fz) + .55 + r() * .75, fz, 0, .8, .5, f, .2 + r() * .22, r(), .12, .6); }
  }
  const LEAF = { value: leafTexture() }, BLADE = { value: grassTexture() };
  const dabMat = blade => mat(`
    attribute vec3 aO,aN;attribute vec4 aC,aS;varying vec2 vU;varying vec3 vP,vN;varying vec4 vC;
    void main(){
      vec3 o=aO; float g=smoothstep(.1+aS.y*.4,.5+aS.y*.4,uGreen),sw=sin(uTime*1.1+o.x*.21+o.z*.17)*.6+sin(uTime*2.3+aS.y*30.)*.4;
      vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),T=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
      vec2 q=position.xy;
      ${blade ? `R=normalize(vec3(R.x,0.,R.z)); vec3 p=o+(R*q.x*1.5+vec3(0,1,0)*(q.y+.5))*aS.x*g; p.xz+=(q.y+.5)*sw*.16*aS.x; vU=uv;`
        : `float a=aS.y*6.283+sw*.09*aS.z,c=cos(a),s=sin(a); q=mat2(c,s,-s,c)*q; vec3 p=o+(R*q.x+T*q.y)*aS.x*1.45*g; p.xz+=sw*.09*aS.z; vU=uv*.5+.5*vec2(step(.5,fract(aS.y*7.)),step(.5,fract(aS.y*13.)));`}
      vP=p;vN=aN;vC=aC;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`, `
    uniform sampler2D tMap;varying vec2 vU;varying vec3 vP,vN;varying vec4 vC;
    void main(){
      vec4 t=texture2D(tMap,vU); if(t.a<.42)discard; float v=t.r;
      vec3 n=normalize(vN),e=normalize(vP-uCam); float l=dot(n,uSun)*.5+.5; l*=l; float back=pow(max(dot(e,uSun),0.),4.)*${blade ? 'vU.y*.9' : '.8'};
      vec3 col=${blade ? 'mix(vec3(.085,.15,.03),vC.rgb*(.5+v*.8),smoothstep(.02,.75,vU.y))' : 'vC.rgb*(.36+v*.85)'};
      vec3 c=col*uLit*(uSunCol*uSunI*(l*1.35+back)+uMid*.42+uTop*.3*max(n.y,0.)+uHor*.14)+col*glowAt(vP)*(1.1+${blade ? '.3' : '.5*n.y'});
      c+=vC.rgb*vC.a*(uLit*min(uSunI,1.)*.4+uTreeI*.26*step(.5,vC.a))*(.15+1.*v*v)*(.7+.4*n.y);
      gl_FragColor=vec4(air(c,vP),1.);
    }`, { side: DoubleSide }, { tMap: blade ? BLADE : LEAF });
  const plants = [still(new Mesh(dabs.geometry(quad), dabMat(false))), still(new Mesh(grass.geometry(quad), dabMat(true)))];
  const solid = (geo, color, sheen) => still(new Mesh(geo, mat(`varying vec3 vP,vN;void main(){vP=position*vec3(1.,1.,1.);vN=normal;vec3 p=position;p.y-=(1.-smoothstep(.04,.3,uGreen))*46.;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`, `
    uniform vec3 uC;uniform float uS;varying vec3 vP,vN;
    void main(){vec3 n=normalize(vN),e=normalize(vP-uCam);float g=fbm3(vec2(vP.x*2.+vP.z*2.,vP.y*.7));float l=dot(n,uSun)*.5+.5;
      vec3 b=uC*(.5+g*1.1);vec3 c=b*uLit*(uSunCol*uSunI*l*l*1.3+uMid*.5+uHor*.15)+b*glowAt(vP)*1.5;
      float rim=pow(1.-abs(dot(n,e)),3.);c+=rim*uS*(uSunCol*uSunI*uLit*.5+glowAt(vP)*.5);gl_FragColor=vec4(air(c,vP),1.);}`, {}, { uC: { value: C(color) }, uS: num(sheen) })));
  plants.push(solid(wood.geometry(), '#6a4a36', .35));
  const coil = new CatmullRomCurve3(Array.from({ length: 34 }, (_, i) => { const f = i / 33, a = f * 13 + .6, d = 1.22 - f * .42 + (f > .9 ? (f - .9) * 9 : 0); return new Vector3(KNOW.x + Math.cos(a) * d, KNOW.y + .7 + f * 5, KNOW.z + Math.sin(a) * d); }));
  solid(new TubeGeometry(coil, 170, .17, 7, false), '#3f8f5a', 1.6);

  /* people */
  const people = (tex, at, h, seen) => { const m = still(new Mesh(quad, mat(`uniform vec3 uAt;uniform float uH;varying vec2 vU;varying vec3 vP;void main(){vU=uv;vec3 R=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));vP=uAt+R*position.x*uH+vec3(0,1,0)*(position.y+.5)*uH;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`, `
    uniform sampler2D tMap;varying vec2 vU;varying vec3 vP;void main(){float a=texture2D(tMap,vU).a;if(a<.5)discard;float in1=texture2D(tMap,vU+vec2(.012,-.008)).a*texture2D(tMap,vU+vec2(-.012,-.008)).a;
      vec3 c=vec3(.022,.014,.018)+(1.-in1)*(uSunCol*uSunI*uLit*.55+glowAt(vP)*.6);gl_FragColor=vec4(air(c,vP),1.);}`, { side: DoubleSide }, { tMap: { value: peopleTexture(seen) }, uAt: { value: at }, uH: num(h) }))); return m; };
  const pair = people(0, COUPLE, 4.6, false), leaving = people(0, EXILE, 4.4, true);

  /* birds over the mountains and the valley */
  (() => {
    const n = low ? 26 : 54, g = new InstancedBufferGeometry(), a = new Float32Array(n * 4); g.setAttribute('position', new BufferAttribute(new Float32Array([-1, 0, -.12, 0, 0, .3, 0, 0, -.3, 1, 0, -.12, 0, 0, -.3, 0, 0, .3]), 3));
    for (let i = 0; i < n; i++) a.set([r(), r(), r(), r()], i * 4); g.setAttribute('aR', new InstancedBufferAttribute(a, 4)); g.instanceCount = n;
    still(new Mesh(g, mat(`attribute vec4 aR;varying vec3 vP;void main(){float t=uTime*(.02+aR.x*.006)+floor(aR.w*4.)*.25+aR.x*.045;float f=fract(t);vec3 c=vec3((f-.5)*330.,34.+aR.y*17.+floor(aR.w*4.)*7.+sin(t*30.)*3.,-250.-floor(aR.w*4.)*74.-aR.z*34.);
      vec3 p=position*(1.1+aR.z*.7);float flap=sin(uTime*(5.+aR.x*3.)+aR.y*40.);p.y+=abs(position.x)*flap*.75;p=vec3(-p.z,p.y,p.x);vP=c+p;if(uRise<.6)vP.y-=900.;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`, `varying vec3 vP;void main(){gl_FragColor=vec4(air(mix(uTop*.2,uHor*.4,.3)*uLit,vP),1.);}`, { side: DoubleSide })));
  })();

  /* ---------- light: everything here is added on top of the painting ---------- */
  const G = { uGen: num(), uFlash: num(), uPx: num(1), tDepth: { value: null }, uRes: { value: new Vector2() }, uNear: num(cam.near), uFar: num(cam.far) };
  const SOFT = `uniform sampler2D tDepth;uniform vec2 uRes;uniform float uNear,uFar;float behind(float w){float z=texture2D(tDepth,gl_FragCoord.xy/uRes).x*2.-1.;float d=2.*uNear*uFar/(uFar+uNear-z*(uFar-uNear));return smoothstep(-.3,1.2,d-w);}`;
  const add = { transparent: true, blending: AdditiveBlending, depthTest: false, depthWrite: false };
  const glow = m => { m.frustumCulled = false; bright.add(m); return m; };
  const cloud = (n, fn) => { const g = new BufferGeometry(), a = new Float32Array(n * 4), p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const q = fn(i); p.set(q, i * 3); a.set([r(), r(), r(), r()], i * 4); } g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('aR', new BufferAttribute(a, 4)); return g; };
  const DOT = `float dotp(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;return pow(1.-d,2.2);}`;

  // stars, set in the sky dome
  const pl = [[0, 0, 1], [.02, .008, .8], [-.017, .013, .85], [.009, -.017, .75], [-.027, -.006, .7], [.033, -.011, .65], [-.006, .026, .6]];
  const starGeo = cloud(low ? 1700 : 4200, i => { if (i < 7) { const R = new Vector3(1, 0, .36).normalize(), T = new Vector3(0, 1, .4).normalize(); const p = PLEIADES.clone().addScaledVector(R, pl[i][0] * 1.7).addScaledVector(T, pl[i][1] * 1.7).normalize(); return [p.x, p.y, p.z]; } const u = r() * 6.28, y = Math.pow(r(), .9), q = Math.sqrt(1 - y * y); return [Math.cos(u) * q, y + .015, Math.sin(u) * q]; });
  { const a = starGeo.attributes.aR; for (let i = 0; i < 7; i++) a.setXYZW(i, 9, .5, r(), .2); }
  const stars = glow(new Points(starGeo, mat(`attribute vec4 aR;uniform float uGen,uPx;uniform vec3 uShift;varying float vA;varying vec3 vC;void main(){
      float big=step(5.,aR.x);vec3 d=normalize(position+uShift*big);float e=smoothstep(.12,.75+aR.y*.2,uGen);
      vec3 dir=normalize(mix(uSun,d,1.-pow(1.-e,3.)));gl_Position=projectionMatrix*viewMatrix*vec4(uCam+dir*900.,1.);gl_Position.z=gl_Position.w*.999;
      float tw=.62+.38*sin(uTime*(1.+aR.z*2.5)+aR.w*40.);gl_PointSize=uPx*(big>.5?7.5:1.5+pow(aR.x,9.)*6.)*(1.+(1.-e)*1.2);
      vA=(big>.5?1.5:(.22+pow(aR.x,4.)*.9))*tw*uStars*smoothstep(.0,.16,d.y)*smoothstep(.1,.16,uGen);vC=mix(vec3(1.,.8,.55),vec3(.72,.82,1.),aR.z);if(e<.98)vC=mix(vec3(1.,.75,.4),vC,e);}`,
    `${DOT}varying float vA;varying vec3 vC;void main(){gl_FragColor=vec4(vC*dotp()*vA*1.7,1.);}`, add, { ...G, uShift: v3() })));

  // the burst: sparks thrown outward from the first light
  glow(new Points(cloud(low ? 5000 : 16000, () => [0, 0, 0]), mat(`attribute vec4 aR;uniform float uGen,uPx;varying float vA;varying vec3 vC;void main(){
      float t=clamp((uGen-.13-aR.w*.07)/.75,0.,1.),e=1.-pow(1.-t,3.2);float a=aR.x*6.283+e*(aR.z-.5)*2.4,b=acos(2.*aR.y-1.);
      vec3 d=vec3(sin(b)*cos(a),cos(b)*.62,sin(b)*sin(a));float R=(18.+pow(aR.z,1.6)*250.)*e;vec3 p=vec3(0.,15.,-150.)+d*R;p.y=abs(p.y-.4)+.4;p.y+=sin(uTime*.6+aR.x*50.)*.8;
      vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*(1.+aR.w*aR.w*3.4)*150./-m.z,1.,26.*uPx);
      vA=smoothstep(0.,.03,t)*pow(1.-t,1.15)*(.35+aR.w);vC=mix(vec3(1.,.93,.78),mix(vec3(1.,.55,.2),vec3(.6,.62,1.),aR.y),clamp(t*1.3,0.,1.));}`,
    `${DOT}varying float vA;varying vec3 vC;void main(){gl_FragColor=vec4(vC*dotp()*vA*1.5,1.);}`, add, G)));

  // dust, spray, pollen and fireflies that travel with the camera
  glow(new Points(cloud(low ? 700 : 2600, () => [r() * 90, r() * 36, r() * 90]), mat(`attribute vec4 aR;uniform float uPx;varying float vA,vW;varying vec3 vC;void main(){
      vec3 b=vec3(90.,36.,90.),q=position+vec3(sin(uTime*.23+aR.x*30.)*2.4,uTime*(.12+aR.y*.3)+sin(uTime*.5+aR.z*20.),cos(uTime*.19+aR.y*30.)*2.4);
      vec3 p=mod(q-uCam+b*.5,b)-b*.5+uCam;p.y=max(p.y,.3+aR.x);vec4 m=viewMatrix*vec4(p,1.);vW=-m.z;gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*(.8+aR.w*aR.w*2.4)*26./max(-m.z,1.),.8,15.*uPx);
      float tw=pow(.5+.5*sin(uTime*(.8+aR.x*1.8)+aR.z*60.),2.);vec3 k=p-uCursor;float near=exp(-dot(k,k)*.012)*uCurI;
      float edge=smoothstep(44.,24.,length(p-uCam))*smoothstep(1.,5.,-m.z);vA=(uLit*(.1+.5*uGreen)*tw+near*(1.1+tw))*edge*(.35+aR.w);vC=mix(vec3(1.,.72,.36),vec3(1.,.95,.75),aR.y);}`,
    `${DOT}${SOFT}varying float vA,vW;varying vec3 vC;void main(){gl_FragColor=vec4(vC*dotp()*vA*behind(vW)*1.25,1.);}`, add, G)));

  // sparks that rise out of the tree of life
  glow(new Points(cloud(low ? 420 : 1500, () => { const a = r() * 6.28, d = Math.sqrt(r()) * 17; return [TREE.x + Math.cos(a) * d, r() * 40, TREE.z + Math.sin(a) * d]; }), mat(`attribute vec4 aR;uniform float uPx;varying float vA,vW;void main(){vec3 p=position;float h=mod(p.y+uTime*(.5+aR.x*1.1),40.);p.y=2.+h;p.x+=sin(uTime*.4+aR.y*40.+h*.2)*1.6;p.z+=cos(uTime*.33+aR.z*40.+h*.2)*1.6;
      vec4 m=viewMatrix*vec4(p,1.);vW=-m.z;gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*(1.+aR.w*aR.w*3.)*42./-m.z,.8,12.*uPx);vA=uTreeI*.42*smoothstep(0.,5.,h)*smoothstep(40.,22.,h)*(.4+.6*sin(uTime*2.*aR.x+aR.y*50.));}`,
    `${DOT}${SOFT}varying float vA,vW;void main(){gl_FragColor=vec4(vec3(1.,.74,.3)*dotp()*max(vA,0.)*behind(vW)*1.5,1.);}`, add, G)));

  // the flaming sword that turned every way: only fire, no hand holding it
  const fire = glow(new Points(cloud(low ? 700 : 2000, () => [r(), r(), r()]), mat(`attribute vec4 aR;uniform float uPx,uFire;uniform vec3 uAt;varying float vA,vW,vK;void main(){
      float h=fract(position.x+uTime*(.16+aR.x*.18)),w=pow(1.-h,.6)*.8*smoothstep(-.05,.12,h)+.03,a=uTime*1.7+aR.y*.7+h*2.2;float s=(aR.z*2.-1.)*w*2.;
      vec3 p=uAt+vec3(cos(a)*s,.6+h*10.5,sin(a)*s);float hilt=step(.93,aR.w);p=mix(p,uAt+vec3(cos(a)*(aR.z*2.-1.)*1.7,2.2+sin(uTime*7.+aR.x*40.)*.14,sin(a)*(aR.z*2.-1.)*1.7),hilt);
      p.x+=sin(uTime*5.+h*9.+aR.x*6.)*.13*h;vK=h;vec4 m=viewMatrix*vec4(p,1.);vW=-m.z;gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*(2.5+aR.w*3.5)*34./-m.z,1.,24.*uPx);vA=uFire*(1.-h*.75);}`,
    `${DOT}${SOFT}varying float vA,vW,vK;void main(){gl_FragColor=vec4(mix(vec3(1.,.66,.26),vec3(1.,.2,.04),vK)*dotp()*vA*behind(vW)*.75,1.);}`, add, { ...G, uFire: num(), uAt: { value: FLAME } })));

  // soft halos: the first light, the visitor's light, the tree, the fire, and one for each question
  const halos = [], haloMat = (fs, u) => mat(`uniform vec3 uAt;uniform float uS;varying vec2 vU;varying float vW;void main(){vU=position.xy*2.;vec4 m=viewMatrix*vec4(uAt,1.);vW=-m.z;m.xy+=position.xy*uS;gl_Position=projectionMatrix*m;gl_Position.z=min(gl_Position.z,gl_Position.w*.999);}`,
    `${SOFT}uniform float uA,uGen,uHot,uS;uniform vec3 uC;varying vec2 vU;varying float vW;void main(){float d=length(vU);if(d>1.)discard;float f=(1.-d);${fs}}`, add, { ...G, uAt: v3(), uS: num(1), uA: num(0), uHot: num(0), uC: { value: C('#ffd08a') }, ...u });
  const halo = (fs, u) => { const m = glow(new Mesh(quad, haloMat(fs, u))); halos.push(m); return m.material.uniforms; };
  const spark = halo(`float a=atan(vU.y,vU.x);float ray=pow(vn(vec2(a*5.+uTime*.12,uTime*.2)),2.)*.8+pow(vn(vec2(a*13.-uTime*.1,3.)),3.);
    float ring=exp(-pow((d-uHot)*26.,2.))*(1.-uHot);vec3 c=vec3(1.,.97,.9)*exp(-d*30.)*7.+uC*(exp(-d*7.)*.9+f*f*ray*.5*exp(-d*2.2))+vec3(.7,.75,1.)*ring*.4;gl_FragColor=vec4(c*uA*f,1.);`);
  const hand = halo(`gl_FragColor=vec4(uC*(exp(-d*5.)*.6+exp(-d*26.)*.8)*f*uA,1.);`);
  const heart = halo(`gl_FragColor=vec4(vec3(1.,.68,.28)*pow(f,2.6)*uA*mix(.35,1.,behind(vW)),1.);`);
  const blaze = halo(`gl_FragColor=vec4(vec3(1.,.36,.1)*pow(f,3.)*uA,1.);`);
  const marks = Object.fromEntries(Object.entries(PLACES).map(([id, p]) => [id, halo(`
    float t=uTime*.8+uGen*0.;vec2 q=vU;float st=exp(-abs(q.x)*26.-abs(q.y)*5.)+exp(-abs(q.y)*26.-abs(q.x)*5.);float br=.65+.35*sin(t*2.1+uS);
    float ring=exp(-pow((d-.34-.05*sin(t))*22.,2.))*(.12+uHot*.8);gl_FragColor=vec4(mix(uC,vec3(1.,.96,.86),.4)*(st*(.5+uHot)*br+exp(-d*7.)*(.34*br+uHot*.8)+ring)*uA*f,1.);`)]));

  /* ---------- finishing: brushwork, bloom, shafts of light, film ---------- */
  const flat = new OrthographicCamera(-1, 1, 1, -1, 0, 1), sheet = new Mesh(new PlaneGeometry(2, 2)), post = new Scene(); sheet.frustumCulled = false; post.add(sheet);
  const pass = (fs, u) => new ShaderMaterial({ vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`, fragmentShader: `precision highp float;varying vec2 v;${fs}`, uniforms: u, depthTest: false, depthWrite: false, blending: NoBlending });
  const target = (depth) => { const t = new WebGLRenderTarget(4, 4, { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: !!depth, generateMipmaps: false }); if (depth) { t.depthTexture = new DepthTexture(4, 4, UnsignedIntType); t.depthTexture.minFilter = t.depthTexture.magFilter = NearestFilter; } return t; };
  const raw = target(true), painted = target(false), LV = low ? 4 : 5, down = Array.from({ length: LV }, () => target(false)), up = Array.from({ length: LV - 1 }, () => target(false)), rays = target(false);
  const tx = () => ({ value: null }), px = () => ({ value: new Vector2() });
  const paint = pass(`uniform sampler2D t;uniform vec2 px;uniform float uD;
    float h(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    vec4 stroke(vec2 p,vec2 shift,float size,float seed){p+=shift; // one layer of overlapping brush marks
      vec2 g=floor(p/(84.*uD)+(n(p*.05/uD+seed)-.5)*.7+seed*.37);float a=(n(g*.31+seed)-.5)*3.+.3,c=cos(a),s=sin(a);mat2 m=mat2(c,-s,s,c);vec2 q=m*(p-g*84.*uD)/(size*vec2(3.1,1.))+g*17.;q+=(n(p*.09/uD+seed)-.5)*.55;
      float row=floor(q.y);q.x+=h(vec2(row,seed))*7.;vec2 id=vec2(floor(q.x),row),f=fract(q);vec2 o=(f-.5)*size*vec2(3.1,1.);vec2 k=p-transpose(m)*o;
      float br=n(vec2(q.x*2.4,q.y*8.)+seed*9.);float w=smoothstep(.0,.2,f.x)*smoothstep(1.,.72,f.x)*smoothstep(.0,.25,f.y)*smoothstep(1.,.75,f.y);
      return vec4(texture2D(t,(k-shift)*px).rgb*(.94+.12*h(id+seed))*(.95+br*.1),w*(.55+.45*br)*step(.12,h(id+seed+3.)));}
    void main(){vec2 p=v/px;vec3 b=texture2D(t,v).rgb,c=b;
      vec4 s=stroke(p,vec2(0.),8.*uD,1.);float k=length(s.rgb-b)/(length(b)+.06);c=mix(c,s.rgb,s.a*(1.-smoothstep(.35,1.1,k))*.92);
      s=stroke(p,vec2(37.),4.2*uD,5.);k=length(s.rgb-b)/(length(b)+.06);c=mix(c,s.rgb,s.a*(1.-smoothstep(.5,1.4,k))*.7);gl_FragColor=vec4(c,1.);}`, { t: tx(), px: px(), uD: num(1) });
  const first = pass(`uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i&1)*2.-1.,float(i/2)*2.-1.);vec3 s=min(texture2D(t,v+o*px).rgb,vec3(9.));c+=s/(1.+max(s.r,max(s.g,s.b))*.4);}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.55,1.25,l),1.);}`, { t: tx(), px: px() });
  const shrink = pass(`uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(c/8.,1.);}`, { t: tx(), px: px() });
  const grow = pass(`uniform sampler2D t,b;uniform vec2 px;void main(){vec3 c=texture2D(t,v+vec2(px.x*2.,0)).rgb+texture2D(t,v-vec2(px.x*2.,0)).rgb+texture2D(t,v+vec2(0,px.y*2.)).rgb+texture2D(t,v-vec2(0,px.y*2.)).rgb+2.*(texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb);gl_FragColor=vec4(c/12.*.85+texture2D(b,v).rgb,1.);}`, { t: tx(), b: tx(), px: px() });
  const shaft = pass(`uniform sampler2D t,z;uniform vec2 c;uniform float k;void main(){vec2 d=(c-v)/${low ? '20.' : '32.'};vec2 u=v+d*fract(sin(dot(v,vec2(12.9,78.2)))*43758.5);vec3 s=vec3(0.);float w=1.;for(int i=0;i<${low ? 20 : 32};i++){vec2 q=clamp(u,.001,.999);s+=min(texture2D(t,q).rgb,vec3(2.))*step(.9995,texture2D(z,q).x)*w;w*=.955;u+=d;}gl_FragColor=vec4(s*k/${low ? '14.' : '19.'},1.);}`, { t: tx(), z: tx(), c: px(), k: num() });
  const film = pass(`uniform sampler2D t,b,r;uniform float uE,uT,uF,uK;uniform vec2 uA,uO;
    vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
    void main(){vec3 c=texture2D(t,v).rgb+texture2D(b,v).rgb*.34+texture2D(r,v).rgb;{vec2 e=(v-uO)*uA;float d=length(e);c+=(vec3(1.,.78,.46)*exp(-d*4.6)*3.2+vec3(1.,.34,.07)*exp(-d*2.)*.6)*uF;}vec2 q=(v-.5)*uA;c*=mix(1.,smoothstep(1.05,.25,length(q)),.62);
      c=aces(c*uE*.92);c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.1);c+=(fract(sin(dot(v+fract(uT),vec2(12.9898,78.233)))*43758.5453)-.5)*.022;gl_FragColor=vec4(c*uK,1.);}`, { t: tx(), b: tx(), r: tx(), uE: num(1), uT: num(), uF: num(), uK: num(1), uO: px(), uA: { value: new Vector2(1, 1) } });
  const run = (m, to) => { sheet.material = m; renderer.setRenderTarget(to); renderer.render(post, flat); };

  /* ---------- running it ---------- */
  let W = 0, H = 0, dpr = 1, scale = 1, tall = false;
  function resize() {
    W = cv.clientWidth || innerWidth; H = cv.clientHeight || innerHeight; dpr = Math.min(devicePixelRatio || 1, opts.maxRatio || (low ? 1.35 : 1.6)) * scale; tall = W < H;
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); const w = Math.max(2, W * dpr | 0), h = Math.max(2, H * dpr | 0);
    raw.setSize(w, h); painted.setSize(w, h); down.forEach((t, i) => t.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1)))); up.forEach((t, i) => t.setSize(down[i].width, down[i].height)); rays.setSize(Math.max(2, w >> 2), Math.max(2, h >> 2));
    cam.aspect = W / H; cam.fov = tall ? 66 : W / H < 1.3 ? 57 : 50; cam.updateProjectionMatrix();
    PLACES.stars.dir = tall ? TALL_PLEIADES : PLEIADES; PLACES.moon.dir = tall ? TALL_MOON : MOON; sky.material.uniforms.uMoon.value = PLACES.moon.dir; stars.material.uniforms.uShift.value.subVectors(PLACES.stars.dir, PLEIADES);
    const p = highest(Math.tan(cam.fov * Math.PI / 360) * cam.aspect); PLACES.peak.at = [p.x, p.y, p.z]; G.uRes.value.set(w, h); G.uPx.value = h / 900 * 1.25; film.uniforms.uA.value.set(Math.min(1.15, W / H), 1);
  }
  const S = { goal: 0, s: 0, gen: 0, genGoal: 0, mx: 0, my: 0, tx: 0, ty: 0, cur: 0, hot: null, heat: {}, t: 0 };
  const look = new Vector3(), side = new Vector3(), ray = new Vector3(), A = new Color();
  function pose(dt) {
    const s = S.s, g = S.gen; let i = 0; while (i < KEYS.length - 2 && s > KEYS[i + 1].s) i++;
    const a = KEYS[i], b = KEYS[i + 1], f = clamp((s - a.s) / (b.s - a.s)), f2 = f * f * (3 - 2 * f), L = k => mix(a[k], b[k], f2);
    U.uTop.value.lerpColors(a.top, b.top, f2); U.uMid.value.lerpColors(a.mid, b.mid, f2); U.uHor.value.lerpColors(a.hor, b.hor, f2); U.uSunCol.value.lerpColors(a.sun, b.sun, f2);
    U.uSunI.value = L('I'); U.uFog.value = L('fog'); U.uStars.value = L('stars'); U.uCloud.value = L('cloud'); U.uRise.value = L('rise'); U.uGreen.value = L('green'); U.uTreeI.value = L('tree');
    U.uLit.value = smooth(.16, .62, g) ; U.uSun.value.set(Math.sin(s * 1.2) * .1, L('e'), -1).normalize(); U.uTime.value = S.t;
    along(1, s, cam.position); along(2, s, look);
    cam.position.y += Math.sin(S.t * .5) * .16; cam.position.y = Math.max(cam.position.y, (U.uRise.value > .9 ? land(cam.position.x, cam.position.z) : 0) + 2.2); if (tall) look.y += (s < .4 ? 3 : 1.5);
    cam.lookAt(look); cam.updateMatrixWorld(); side.setFromMatrixColumn(cam.matrixWorld, 0);
    cam.position.addScaledVector(side, S.mx * 1.5); cam.position.y += -S.my * .6 + .1; cam.lookAt(look); cam.updateMatrixWorld(); U.uCam.value.copy(cam.position); sky.position.copy(cam.position); water.position.set(0, 0, cam.position.z);
    // the visitor's light, a little way into the scene
    ray.set(S.mx, -S.my, .5).unproject(cam).sub(cam.position).normalize(); const reach = Math.min(24, ray.y < -.02 ? (cam.position.y - .7) / -ray.y : 24);
    U.uCursor.value.copy(cam.position).addScaledVector(ray, reach); U.uCurI.value = S.cur * mix(1.5, .75, U.uLit.value);
    // halos
    const far = v => v.copy(cam.position).addScaledVector(U.uSun.value, 850), pop = smooth(0, .1, g) * .22 + smooth(.1, .19, g) * 1.5 * (1 - smooth(.22, .75, g) * .72);
    far(spark.uAt.value); spark.uS.value = 850 * mix(.22, 1.7, smooth(.08, .3, g)); spark.uHot.value = smooth(.13, .62, g); spark.uA.value = pop * (1 - smooth(.1, .4, s) * .86) * (1 - smooth(.78, .86, s)); spark.uC.value.copy(U.uSunCol.value);
    G.uGen.value = g; G.uFlash.value = 0; film.uniforms.uF.value = smooth(.13, .19, g) * (1 - smooth(.19, .42, g)) * .55;
    hand.uAt.value.copy(U.uCursor.value); hand.uS.value = 11; hand.uA.value = S.cur * mix(.5, .16, U.uLit.value);
    heart.uAt.value.copy(U.uTree.value); heart.uS.value = 84; heart.uA.value = U.uTreeI.value * .1 * smooth(.5, .7, s);
    const fl = smooth(.845, .9, s); fire.material.uniforms.uFire.value = fl; fire.visible = fl > 0; blaze.uAt.value.set(FLAME.x, FLAME.y + 3.6, FLAME.z); blaze.uS.value = 26; blaze.uA.value = fl * (.3 + .05 * Math.sin(S.t * 9) + .04 * Math.sin(S.t * 23));
    plants.forEach(p => { p.visible = U.uGreen.value > .02; }); pair.visible = s > .5 && s < .84; leaving.visible = s > .83; stars.visible = U.uStars.value > .01;
    film.uniforms.uE.value = L('exp'); film.uniforms.uT.value = S.t % 10; film.uniforms.uK.value = 1 - smooth(.975, 1, s);
    // question marks: where they are on screen, for the buttons in app.js
    const out = {};
    for (const id in PLACES) {
      const p = PLACES[id], m = marks[id], v = m.uAt.value; if (p.dir) v.copy(cam.position).addScaledVector(p.dir === 'sun' ? U.uSun.value : p.dir, 820); else v.set(...p.at);
      const on = smooth(p.from, p.from + .018, s) * (1 - smooth(p.to - .018, p.to, s)) * smooth(.6, .85, g); S.heat[id] = mix(S.heat[id] || 0, S.hot === id ? 1 : 0, dt ? 1 - Math.exp(-dt * 7) : 1);
      const dist = v.distanceTo(cam.position); m.uS.value = dist * .115 * (1 + S.heat[id] * .5); m.uA.value = on * (id === 'light' ? .35 + S.heat[id] : .85); m.uHot.value = S.heat[id];
      ray.copy(v).project(cam); out[id] = { x: (ray.x * .5 + .5) * W, y: (-ray.y * .5 + .5) * H, on: ray.z < 1 ? on : 0 };
    }
    return out;
  }
  function draw() {
    renderer.setRenderTarget(raw); renderer.clear(); renderer.render(scene, cam);
    paint.uniforms.t.value = raw.texture; paint.uniforms.px.value.set(1 / raw.width, 1 / raw.height); paint.uniforms.uD.value = raw.height / 900; run(paint, painted);
    G.tDepth.value = raw.depthTexture; renderer.setRenderTarget(painted); renderer.render(bright, cam);
    first.uniforms.t.value = painted.texture; first.uniforms.px.value.set(1 / painted.width, 1 / painted.height); run(first, down[0]);
    for (let i = 1; i < LV; i++) { shrink.uniforms.t.value = down[i - 1].texture; shrink.uniforms.px.value.set(1 / down[i - 1].width, 1 / down[i - 1].height); run(shrink, down[i]); }
    for (let i = LV - 2, src = down[LV - 1]; i >= 0; i--) { grow.uniforms.t.value = src.texture; grow.uniforms.b.value = down[i].texture; grow.uniforms.px.value.set(1 / src.width, 1 / src.height); run(grow, up[i]); src = up[i]; }
    ray.copy(cam.position).addScaledVector(U.uSun.value, 850).project(cam); film.uniforms.uO.value.set(ray.x * .5 + .5, ray.y * .5 + .5); const seen = ray.z < 1 && Math.abs(ray.x) < 1.6 && Math.abs(ray.y) < 1.6; shaft.uniforms.c.value.set(ray.x * .5 + .5, ray.y * .5 + .5); shaft.uniforms.k.value = seen ? .34 * U.uLit.value * smooth(1.6, .8, Math.abs(ray.x)) * smooth(0, .4, U.uSunI.value) * smooth(.26, .4, S.s) : 0;
    shaft.uniforms.t.value = raw.texture; shaft.uniforms.z.value = raw.depthTexture; run(shaft, rays);
    film.uniforms.t.value = painted.texture; film.uniforms.b.value = up[0].texture; film.uniforms.r.value = rays.texture; run(film, null);
  }
  let id = 0, last = 0, going = false, slow = 0, count = 0;
  function tick(now) {
    if (!going) return; id = requestAnimationFrame(tick); const ms = now - last; last = now; if (opts.paused && opts.paused()) return; const dt = Math.min(.05, ms / 1000); S.t += dt;
    S.s += (S.goal - S.s) * (1 - Math.exp(-dt * 5)); S.gen += clamp(S.genGoal - S.gen, -dt * .8, dt * (S.s > .12 ? 1 : .23)); S.mx += (S.tx - S.mx) * (1 - Math.exp(-dt * 5)); S.my += (S.ty - S.my) * (1 - Math.exp(-dt * 5));
    opts.onFrame && opts.onFrame(pose(dt), S.s, S.gen); draw();
    if (ms < 200) { slow = mix(slow || ms, ms, .04); if (++count > 70 && slow > 24 && scale > .55) { scale *= .84; count = 0; resize(); } } // keep it smooth on slower machines
  }
  resize();
  return {
    PLACES,
    start() { if (going) return; going = true; last = performance.now(); id = requestAnimationFrame(tick); },
    stop() { going = false; cancelAnimationFrame(id); },
    resize, scroll(s, now) { S.goal = clamp(s); if (now) S.s = S.goal; },
    light(on, now) { S.genGoal = on ? 1 : 0; if (now) S.gen = S.genGoal; },
    pointer(x, y, on = 1) { S.tx = x; S.ty = y; S.cur = on; }, highlight(v) { S.hot = v; },
    frame(s, gen, t, mx = 0, my = 0, cur = 0) { S.cur = cur; S.s = S.goal = s; S.gen = S.genGoal = gen; S.t = t; S.mx = S.tx = mx; S.my = S.ty = my; const m = pose(0); draw(); return m; }, // one still picture
    dispose() { this.stop(); renderer.dispose(); renderer.forceContextLoss(); }
  };
}
