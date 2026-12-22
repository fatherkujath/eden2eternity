/* From Eden to Eternity: the 3D world behind the homepage journey, in ink and gold.
   Creation, Eden and the way out of Eden are here; the six scenes after them are in acts.js. They are three paintings, each cut into layers (journey/ink) that stand at
   different depths, so the camera can travel into them. The waves, mist, stars, light and moving ink are added in code.
   Gold is kept for God's light and the tree of life. God is never drawn as a figure. People are small, faceless silhouettes.
   app.js owns the page around it (verses, buttons, panels) and talks to this file through createWorld(). */
import {
  WebGLRenderer, Scene, PerspectiveCamera, OrthographicCamera, Vector2, Vector3, Mesh, Points,
  BufferGeometry, BufferAttribute, PlaneGeometry, ShaderMaterial, WebGLRenderTarget, CanvasTexture,
  LinearFilter, LinearMipmapLinearFilter, NoBlending, DoubleSide, LinearSRGBColorSpace, NoToneMapping
} from '../vendor/three.min.js';
import { createActs } from './acts.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
function seeded(seed) { let a = seed; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ---------- the paintings ----------
   Each is seen from EYE height at z = 0. A pixel of a painting at depth D stands at at(x, y, D, its horizon line). */
const PW = 1672, PH = 941, F = 1009, HX = 836, EYE = 5, HY = 540, DEEP_HY = 487, GATE_HY = 688;
const at = (x, y, D, hy = HY) => [(x - HX) / F * D, EYE + (hy - y) / F * D, -D];
const BOX = { // where each layer sits in the painting: left, top, right, bottom
  lamb: [1332, 614, 1488, 708], couple: [625, 548, 665, 600], bankL: [0, 532, 839, 876], bankR: [1073, 577, 1672, 927], bankM: [883, 577, 1506, 709], know: [233, 339, 601, 611], tree: [580, 317, 1005, 600],
  grove2: [0, 290, 221, 594], grove1: [48, 315, 387, 593], small1: [454, 476, 667, 585], small2: [1080, 478, 1281, 592], oak: [1373, 402, 1623, 593], grove4: [1245, 448, 1415, 590], grove5: [1438, 276, 1672, 586], grove3: [1292, 377, 1478, 573],
  sun: [1098, 257, 1253, 412], m4: [0, 150, 432, 462], m3: [204, 174, 807, 452], r2: [1269, 148, 1672, 456], r1: [1064, 27, 1672, 514], m2b: [470, 112, 852, 369], m2c: [748, 183, 1143, 439], m1: [0, 6, 417, 325], m2a: [250, 83, 640, 253],
  sea0: [0, 484, 1672, 679], sea1: [0, 517, 1672, 772], sea2: [0, 551, 1672, 892], sea3: [0, 587, 1672, 941], sea4: [0, 727, 1672, 941], sea5: [0, 812, 1672, 941],
  exiles: [909, 643, 966, 716], sword: [880, 23, 1070, 472], far3: [958, 519, 1057, 588], thornL: [0, 684, 319, 910], thornR: [1389, 732, 1672, 902], low1: [192, 544, 759, 691], low2: [1104, 520, 1672, 687], gate4: [0, 303, 897, 656], gate5: [1076, 297, 1472, 652], gate7: [1388, 255, 1672, 552], gate6: [0, 253, 252, 424], gate3: [493, 150, 825, 492], gate8: [1294, 96, 1672, 376], gate1: [35, 0, 922, 637], gate2: [1020, 12, 1509, 652], far1: [0, 0, 515, 194], far2: [1313, 0, 1672, 135]
};
const DEEP = { m2a: 760, m1: 700, m2b: 640, m2c: 560, r1: 480, m3: 420, r2: 345, m4: 330, grove3: 240, small1: 190, grove5: 178, grove1: 166, grove4: 160, oak: 141, small2: 135, grove2: 130, tree: 123, know: 100, couple: 95, lamb: 33 };
const SEA = [[0, 900, 1.2], [1, 84, 3], [2, 47, 5], [3, 26, 7], [4, 16.5, 9], [5, 12.5, 10]]; // rows of waves: [layer, depth, how far it heaves]
const GATE = { far1: 1500, far2: 1450, far3: 1150, gate1: 800, gate2: 780, gate8: 660, gate3: 560, gate6: 540, gate7: 500, gate5: 430, gate4: 420, low2: 340, low1: 330, sword: 325, exiles: 262, thornR: 27, thornL: 25.5 };
const SHORE = { // the water's edge, so that each bank stands along it: [x, y] in the painting
  bankM: [[880, 664], [1100, 688], [1340, 702], [1510, 706]],
  bankL: [[0, 792], [150, 772], [300, 750], [400, 725], [480, 695], [560, 672], [640, 658], [720, 641], [840, 627]],
  bankR: [[1070, 782], [1240, 802], [1400, 850], [1500, 888], [1672, 900]]
};
/* More of the same hills and trees beyond the painting's edges */
const WINGS = [['m1', 0], ['r1', PW], ['m4', 0], ['r2', PW]]; // hills, mirrored about this line
const EXTRA = [ // trees: [layer, left edge, size, depth, mirrored]
  ['oak', -255, 1.45, 127, 0], ['grove1', -520, 1.15, 150, 1], ['grove2', -590, 1.05, 170, 1], ['grove2', 1588, 1, 150, 1], ['oak', 1720, 1.35, 139, 1], ['grove1', 1890, 1.1, 165, 0]
];

const PATH = [ // [s, x, y, z, look up (degrees), look aside (degrees)]: over the deep, through the garden, and out of it
  [0, 0, 5, .8, 1, 0], [.12, 0, 5, -1.2, .94, 0], [.2, 0, 5.2, -3, 12.5, 0], [.285, 0, 5.4, -4.5, 12, 0], [.37, 0, 6, -6, 4.6, 0],
  [.44, 1.2, 5.8, 52, 4, 0], [.55, .8, 5.3, 26, 4, 0], [.65, 0, 5, 0, 3.94, 0], [.72, -.5, 5, -10, 4.2, -.6], [.8, -1.4, 5, -30, 5.4, -1.4], [.856, -1.4, 5, -34, 5.8, -1.4],
  [.857, 0, 5, -30, 11.5, 3.4], [.9, 0, 5, -15, 12.1, 1.6], [.945, 0, 5, -2, 12.16, 0], [1, 0, 5, 5, 12.16, 0]
];
const START = 68; // the garden is first seen from this far away
const PARTS = [[0, 4], [4, 10], [11, 14]]; // which keys belong to the deep, the garden and the gate
function along(s, k, part) { // smooth curve through uneven keys, kept inside one part of the journey
  const [lo, hi] = part ? PARTS[part - 1] : [0, PATH.length - 1]; let i = lo; while (i < hi - 1 && s > PATH[i + 1][0]) i++;
  const p0 = PATH[Math.max(lo, i - 1)], p1 = PATH[i], p2 = PATH[i + 1], p3 = PATH[Math.min(hi, i + 2)], h = p2[0] - p1[0], t = clamp((s - p1[0]) / h), t2 = t * t, t3 = t2 * t;
  const slope = (a, b, c) => { const u = (b[k] - a[k]) / (b[0] - a[0] || 1), v = (c[k] - b[k]) / (c[0] - b[0] || 1); return a === b || b === c || u * v <= 0 ? 0 : 2 * u * v / (u + v) * h; }; // never overshoots
  return (2 * t3 - 3 * t2 + 1) * p1[k] + (t3 - 2 * t2 + t) * slope(p0, p1, p2) + (-2 * t3 + 3 * t2) * p2[k] + (t3 - t2) * slope(p1, p2, p3);
}

const COMMON = /* glsl */`
precision highp float;
#ifdef SOFT
const int FINE=3,ROUGH=2;const float FULL=1.1,FULLER=1.28;
#else
const int FINE=5,ROUGH=3;const float FULL=1.,FULLER=1.1;
#endif
uniform float uTime,uPeak,uGrow,uGold,uCur,uGen,uStars;uniform vec2 uRes,uHand;uniform vec3 uCam;
const vec3 PAPER=vec3(.988,.937,.867),INK=vec3(.085,.075,.07);
float h21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
vec2 h22(vec2 p){return vec2(h21(p),h21(p+17.71));}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<FINE;i++){s+=a*vn(p);p=mat2(.8,-.6,.6,.8)*p*2.03+vec2(11.3,7.7);a*=.5;}return s*FULL;}
float fbm3(vec2 p){float s=0.,a=.5;for(int i=0;i<ROUGH;i++){s+=a*vn(p);p=mat2(.8,-.6,.6,.8)*p*2.03+vec2(11.3,7.7);a*=.5;}return s*FULLER;}
vec3 leaf(float v){return mix(mix(vec3(.55,.33,.07),vec3(.90,.65,.20),smoothstep(0.,.5,v)),vec3(1.,.92,.62),smoothstep(.5,1.,v));} // gold leaf, dark to bright
// Let there be light: q is a place in the Creation painting. Its gold breaks out from the horizon first, and then the ink greys.
vec3 dawn(vec3 c,vec2 q){vec2 e=(q-vec2(830.,487.))*vec2(1.,1.3)/1000.;float r=length(e),n=fbm3(q*.011+3.),front=uGen*1.75-.13;
  float au=max(smoothstep(.12,.30,c.r-c.b),smoothstep(.72,.9,c.r)*smoothstep(.35,.15,r)),lit=smoothstep(0.,.34,front-r-n*.34),lead=smoothstep(0.,.14,front*1.3-r-n*.22);
  vec3 dark=vec3(.019,.017,.016)+c*c*.03;float tw=au>0.?fbm3(q*vec2(.03,.06)+vec2(uTime*.35,-uTime*.2)):0.;
  vec3 g=c*mix(.80+tw*.45,1.,smoothstep(.62,.9,c.g));float wave=exp(-pow((front*1.3-r-n*.2-.06)*7.,2.))*(1.-smoothstep(.75,1.,uGen));
  vec3 o=mix(mix(dark,c,lit),mix(dark,g,lead),au);o+=vec3(1.,.72,.3)*wave*(.07+.6*au)*smoothstep(-.02,.1,front);
  o+=vec3(1.,.8,.42)*(exp(-r*230.)*.9)*smoothstep(.1,0.,uGen)*(.7+.3*sin(uTime*1.3));
  return o*(1.-.22*uStars*(1.-au))*mix(vec3(1.),vec3(1.03,.985,.93),smoothstep(.7,1.,o.g));}
`;

/* ---------- questions in the world ---------- */
const PLEIADES = [-.34, .3, -1], MOON = [.42, .3, -1], TALL_PLEIADES = [-.13, .42, -1], TALL_MOON = [.15, .3, -1]; // tall = phone held upright
const PLACES = {
  light:   { dir: [-.006, .02, -1], from: .035, to: .19, size: 1 },
  waters:  { set: 'deep', at: at(1130, 646, 26, DEEP_HY), from: .045, to: .165, size: .9 },
  stars:   { dir: PLEIADES, from: .16, to: .31, size: 1 },
  moon:    { dir: MOON, from: .16, to: .31, size: 1 },
  peak:    { at: at(166, 40, DEEP.m1), from: .385, to: .5, size: 1 },
  shore:   { at: at(1200, 640, 120), from: .4, to: .462, size: 1 },
  river:   { at: at(836, 700, 31), from: .56, to: .635, size: 1 },
  lamb:    { at: at(1408, 668, DEEP.lamb), from: .6, to: .725, size: .8 },
  serpent: { at: at(430, 535, DEEP.know), from: .61, to: .755, size: .9 },
  couple:  { at: at(645, 527, DEEP.couple), from: .63, to: .8, size: .9 },
  tree:    { at: at(796, 420, DEEP.tree), from: .69, to: .835, size: 1.8 },
  exile:   { set: 'gate', at: at(937, 624, GATE.exiles, GATE_HY), from: .905, to: .972, size: .9 }
};

export function createWorld(cv, opts = {}) {
  const soft = opts.quality === 'soft', low = soft || opts.quality === 'low'; // soft: no graphics card, the processor does the drawing
  const defines = soft ? { SOFT: 1 } : {}; // and with fewer layers of grain
  const renderer = new WebGLRenderer({ canvas: cv, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false, depth: false, preserveDrawingBuffer: !!opts.keep });
  renderer.outputColorSpace = LinearSRGBColorSpace; renderer.toneMapping = NoToneMapping; renderer.autoClear = false; renderer.setClearColor(0, 1);
  const deep = new Scene(), paper = new Scene(), gate = new Scene(), gold = new Scene(), cam = new PerspectiveCamera(50, 1, .5, 4000), num = (v = 0) => ({ value: v }), v2 = () => ({ value: new Vector2() }), v3 = () => ({ value: new Vector3() });
  const U = { uTime: num(), uPeak: num(), uGrow: num(), uGold: num(), uGen: num(), uStars: num(), uCur: num(), uRes: v2(), uHand: v2(), uCam: v3() }, A = { uX: v3(), uY: v3(), uZ: v3() }; // A: the directions seen at the middle and edges of the screen
  const mat = (vs, fs, u = {}, o = {}) => new ShaderMaterial({ vertexShader: COMMON + vs, fragmentShader: COMMON + fs, defines, uniforms: { ...U, ...u }, transparent: true, depthTest: false, depthWrite: false, side: DoubleSide, ...o });
  const put = (scene, m, order) => { m.frustumCulled = false; m.renderOrder = order; scene.add(m); return m; };

  /* the painted layers */
  const pictures = {}, breath = () => new Promise(ok => setTimeout(ok));
  const load = (n, waits, later) => {
    const img = new Image(), t = new CanvasTexture(img); t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.anisotropy = 8; t.needsUpdate = false; t.version = 0;
    waits.push(new Promise((ok, no) => { img.onload = () => (img.decode ? img.decode().catch(() => {}) : Promise.resolve()).then(() => { t.needsUpdate = true; ok(); }); img.onerror = () => no(new Error('journey/ink/' + n)); })); t.fetch = () => { img.src = new URL('./ink/' + n + '.webp', import.meta.url).href; }; later || t.fetch(); return t;
  }, picture = n => { if (!pictures[n]) { const w = []; pictures[n] = load(n, w, true); pictures[n].here = w[0]; } return pictures[n]; };
  /* Hand pictures to the graphics card one at a time, and prepare its programs in the background, so the page never freezes. */
  const upload = async list => { for (const t of list) { renderer.initTexture(t); await breath(); } }, prepare = (scene, camera) => renderer.compileAsync(scene, camera).catch(() => {});
  const card = (scene, n, points, o) => { // points: rows of [bottom xyz, top xyz, u]
    const g = new BufferGeometry(), p = [], uv = [], I = [];
    points.forEach(([a, b, u], i) => { p.push(...a, ...b); uv.push(u, 0, u, 1); if (i) { const k = i * 2; I.push(k - 2, k, k - 1, k - 1, k, k + 1); } });
    g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); g.setIndex(I);
    return put(scene, new Mesh(g, mat(`uniform float uKind,uRise,uD;varying vec2 v;varying float vW;varying vec3 vP;void main(){v=uv;vec3 p=position;
        if(uKind<.5)p.y-=(1.-smoothstep(uRise,uRise+.55,uPeak))*step(-1.,uRise)*uD*.16; // hills come up out of the mist
        if(uKind>2.5)p.x+=(sin(uTime*.9+p.z*.4+p.x*.3)*.6+sin(uTime*1.7+p.x)*.4)*.012*abs(p.z)*.18*uv.y*uv.y; // reeds lean in the wind
        if(uKind>4.5&&uKind<5.5){float k=uD/1009.*uRise;p.y+=(sin(uTime*.5+uD*1.7+p.x/uD*2.6)+.5*sin(uTime*.83+uD+p.x/uD*5.))*k;p.x+=sin(uTime*.31+uD*2.)*k*2.;} // the deep heaves
        vP=p;vec4 m=viewMatrix*vec4(p,1.);vW=-m.z;gl_Position=projectionMatrix*m;}`, `
      uniform sampler2D t;uniform vec4 uBox;uniform vec2 uSoft;uniform float uKind,uRise,uD,uInk,uA;varying vec2 v;varying float vW;varying vec3 vP;
      void main(){vec2 q=v;if(uKind>.5&&uKind<2.5)q+=(vec2(vn(v*9.+uTime*.35),vn(v*9.+4.-uTime*.3))-.5)*.0032*smoothstep(.2,.6,v.y);
        if(uKind>4.5){
          if(uKind<5.5){q=vec2(1.-abs(1.-mod(v.x,2.)),max(v.y,.03));vec4 c=texture2D(t,q);if(c.a<.004)discard;vec2 w=vec2(mix(uBox.x,uBox.z,q.x),mix(uBox.w,uBox.y,v.y));c.rgb=mix(c.rgb,vec3(.105,.097,.09)*(.7+.5*vn(v*vec2(46.,9.))),smoothstep(.2,-.12,v.y));
            gl_FragColor=vec4(dawn(c.rgb,w),c.a*smoothstep(1.5,5.,vW));return;} // waves
          float fx=step(.012,abs(v.x-.505))*smoothstep(.0,.05,abs(v.x-.505)-.05);q+=vec2(vn(v*vec2(5.,7.)-vec2(0.,uTime*.9))-.5,vn(v*vec2(6.,5.)+vec2(3.,-uTime*1.1))-.5)*vec2(.035,.03)*fx*smoothstep(.15,.3,v.y);
          vec4 c=texture2D(t,q);float f=pow(vn(v*vec2(38.,80.)+vec2(uTime*.4,-uTime*1.5)),3.);c.rgb+=vec3(1.,.82,.4)*f*.55;vec2 h=(v-vec2(.505,.52))*vec2(1.,1.25);float glow=exp(-dot(h,h)*13.)*.34*(.85+.15*sin(uTime*1.7))*smoothstep(.5,.3,abs(v.x-.5))*smoothstep(.5,.36,abs(v.y-.5));
          c.rgb=mix(vec3(1.,.83,.5),c.rgb,c.a);gl_FragColor=vec4(c.rgb,max(c.a,glow)*uA);return;} // the flaming sword that turns every way, held by no one
        vec4 c=texture2D(t,q);float grow=1.;
        if(uRise<-1.)grow=1.;else if(uKind<.5)grow=smoothstep(uRise,uRise+.45,uPeak);
        else{float f=fbm3(v*5.+uD)*.45+v.y*.3;grow=smoothstep(f-.05,f+.4,(uGrow*1.75-uRise)*1.1);} // ink soaks upward into the paper
        float a=c.a*grow*uA*smoothstep(0.,uSoft.x,v.x)*smoothstep(0.,uSoft.y,1.-v.x)*smoothstep(2.5,9.,vW);if(a<.004)discard;
        c.rgb=pow(max(c.rgb,0.),vec3(uInk));
        if(uKind>1.5&&uKind<2.5){float l=dot(c.rgb,vec3(.3,.6,.1));float g=vn(v*vec2(260.,180.));float s=pow(vn(v*vec2(130.,90.)+vec2(uTime*.22,-uTime*.16)),4.)*step(.45,g);c.rgb*=mix(.9,1.06,uGold);c.rgb+=vec3(1.,.86,.5)*s*uGold*(.2+l*.35);
          vec2 h=(gl_FragCoord.xy-uHand)/uRes.y;c.rgb+=vec3(1.,.8,.4)*exp(-dot(h,h)*26.)*uCur*.28*(.4+g);}
        float far=1.-exp(-max(vW-uD*.92,0.)*.0021);c.rgb=mix(c.rgb,PAPER,uKind>1.5&&uKind<2.5?far*.25:far*.8);
        gl_FragColor=vec4(c.rgb,a);}`, { t: { value: picture(n) }, uKind: num(o.kind), uRise: num(o.rise), uD: num(o.D), uInk: num(o.ink || 1), uA: num(1), uSoft: { value: new Vector2(n === 'grove2' ? .2 : n === 'grove4' ? .14 : 1e-5, n === 'grove5' ? .16 : 1e-5) }, uBox: { value: { x: BOX[n][0], y: BOX[n][1], z: BOX[n][2], w: BOX[n][3], isVector4: true } } })), -o.D);
  };
  const flat4 = (n, D, line, hy = HY) => { // a layer facing the painter; line = mirror it about that x
    const [x0, y0, x1, y1] = BOX[n], a = line == null ? x0 : 2 * line - x1, b = line == null ? x1 : 2 * line - x0, u0 = line == null ? 0 : 1, u1 = 1 - u0, top = y0, bot = y1; return [[at(a, bot, D, hy), at(a, top, D, hy), u0], [at(b, bot, D, hy), at(b, top, D, hy), u1]];
  };
  const kindOf = n => /^[mr]\d/.test(n) ? 0 : n === 'tree' ? 2 : n === 'lamb' || n === 'couple' ? 4 : 1, r = seeded(12);
  for (const n in DEEP) {
    const k = kindOf(n), D = DEEP[n], o = { kind: k === 4 ? 1.01 : k, rise: k ? n === 'tree' ? .5 : k === 4 ? .62 : .05 + r() * .4 : mix(.42, 0, D / 760), D };
    card(paper, n, flat4(n, D), o); WINGS.forEach(w => { if (w[0] === n) card(paper, n, flat4(n, D, w[1]), o); });
  }
  EXTRA.forEach(([n, left, size, D, flip]) => { const [x0, y0, x1, y1] = BOX[n], w = (x1 - x0) * size, top = y1 - (y1 - y0) * size; card(paper, n, [[at(left, y1, D), at(left, top, D), flip], [at(left + w, y1, D), at(left + w, top, D), 1 - flip]], { kind: 1, rise: .05 + r() * .3, D }); });
  for (const n in SHORE) {
    const S = SHORE[n], [x0, y0, x1, y1] = BOX[n], pts = []; let k = 0;
    for (let i = 0; i <= 48; i++) { const x = mix(x0, x1, i / 48); while (k < S.length - 2 && x > S[k + 1][0]) k++; const y = mix(S[k][1], S[k + 1][1], clamp((x - S[k][0]) / (S[k + 1][0] - S[k][0]))), D = EYE * F / (y - HY); pts.push([at(x, y1, D), at(x, y0, D), i / 48]); }
    const m = card(paper, n, pts, { kind: 3, rise: .3, D: 30 }); m.renderOrder = n === 'bankM' ? -40 : -20;
    if (n !== 'bankM') [1, 2].forEach(k => { const dx = (n === 'bankL' ? -1 : 1) * [0, 330, 745][k]; card(paper, n, pts.map(([a, b, u]) => { const D = -a[2] * (1 + .05 * k), x = (a[0] / -a[2]) * F + HX + dx; return [at(x, y1, D), at(x, y0, D), u]; }), { kind: 3, rise: .3, D: 30 }).renderOrder = -21 - k; });
  }

  SEA.forEach(([i, D, heave]) => { const n = 'sea' + i, [, y0, , y1] = BOX[n], h = y1 - y0, pts = []; for (let k = 0; k <= 60; k++) { const u = k / 20 - 1; pts.push([at(u * PW, y1 + h * 2.5, D, DEEP_HY), at(u * PW, y0, D, DEEP_HY), u]); }
    const m = card(deep, n, pts, { kind: 5, rise: heave, D }), uv = m.geometry.attributes.uv; for (let k = 0; k < uv.count; k += 2) uv.setY(k, -2.5); });
  for (const n in GATE) card(gate, n, flat4(n, GATE[n], null, GATE_HY), { kind: n === 'sword' ? 6 : 1, rise: -3, D: GATE[n] + 900 }).renderOrder = -GATE[n];
  [['gate7', PW, 470], ['gate8', PW, 640], ['low2', PW, 350], ['far2', PW, 1450], ['gate6', 0, 540], ['gate4', 0, 430], ['far1', 0, 1500], ['thornL', 0, 60], ['thornR', PW, 60]].forEach(([n, line, D]) => { card(gate, n, flat4(n, D, line, GATE_HY), { kind: 1, rise: -3, D: D + 900 }).renderOrder = -D; });

  /* the sky over the deep: the painted storm, with the stars and the moon behind it */
  put(deep, new Mesh(new PlaneGeometry(2, 2), mat(`varying vec2 vP;void main(){vP=position.xy;gl_Position=vec4(position.xy,0.,1.);}`, `
    uniform sampler2D t;uniform vec3 uX,uY,uZ,uMoon,uSeven;varying vec2 vP;
    float splat(vec2 q,float den,float seed){vec2 i=floor(q),f=fract(q)-.5;vec2 o=(h22(i+seed)-.5)*.7;float h=h21(i+seed*3.);if(h<1.-den)return 0.;float z=mix(.018,.085,pow(h21(i+seed+9.),6.)),l=length(f-o);if(l*.75>z)return 0.;return smoothstep(z,z*.55,l*(1.+.5*(vn(q*24.)-.5)));}
    void main(){vec3 d=normalize(uZ+uX*vP.x+uY*vP.y);vec2 a=vec2(d.x,d.y)/-d.z,q=vec2(836.,487.)+vec2(a.x,-a.y)*1009.;float high=smoothstep(90.,-170.,q.y);
      vec2 w=q+(vec2(fbm3(q*.0042+vec2(uTime*.018,0.)),fbm3(q*.0042+vec2(7.,uTime*.015)))-.45)*vec2(60.,30.)*smoothstep(487.,300.,q.y);w.x+=(uCam.x)*3.*(1.-w.y/487.);
      float over=max(-w.y,0.);w.y=w.y<0.?over*.45:w.y;w.x+=over*.9;vec2 uv=vec2(1.-abs(1.-mod(w.x/1672.,2.)),1.-w.y/487.);vec3 c=texture2D(t,uv).rgb;c*=mix(1.,.42,high);c=dawn(c,q);
      if(uStars>0.){float open=uStars*smoothstep(.26,.07,dot(c,vec3(.33)))*smoothstep(.10,.24,a.y)*(.35+.65*smoothstep(.34,.6,fbm3(a*4.2+1.)+high*.3));
      float s=splat(a*17.,.5,1.)*.6+splat(a*9.,.42,4.)+splat(a*38.,.4,7.)*.38;s*=.72+.28*sin(uTime*(1.+h21(floor(a*17.))*2.)+h21(floor(a*9.))*40.);s*=open;
      vec2 e=a-uSeven.xy/-uSeven.z;c*=1.-.45*uStars*exp(-dot(e,e)*160.);
      if(dot(e,e)<.02)for(int i=0;i<7;i++){float k=float(i);vec2 o=vec2(k<1.?0.:k<2.?.030:k<3.?-.026:k<4.?.012:k<5.?-.038:k<6.?-.010:.046,k<1.?0.:k<2.?.012:k<3.?.018:k<4.?-.022:k<5.?-.008:k<6.?.034:-.016);float l=length(e-o);s+=(smoothstep(.0056,.003,l*(1.+.3*vn(a*300.)))*1.1+exp(-l*200.)*.4)*uStars;}
      c+=vec3(.98,.93,.85)*s;
      vec2 m=(a-uMoon.xy/-uMoon.z)/.056;float l=length(m)+(vn(m*3.)-.5)*.03;vec3 mo=l>1.?PAPER:PAPER*(1.-.34*smoothstep(.42,.72,fbm(m*1.5+2.))-.42*smoothstep(-.1,1.2,dot(m,vec2(.72,-.5))));
      if(l<7.)c+=vec3(.20,.185,.17)*exp(-max(l-1.,0.)*1.2)*(.5+fbm3(m*1.1))*uStars*smoothstep(7.,1.,l);c=mix(c,mo,smoothstep(1.,.95,l)*uStars);}
      gl_FragColor=vec4(c,1.);}`, { t: { value: picture('sky') }, ...A, uMoon: v3(), uSeven: v3() }, { transparent: false })), -9000);
  const sky = deep.children[deep.children.length - 1].material.uniforms;

  /* the sun of the garden */
  const sun = card(paper, 'sun', flat4('sun', 2000), { kind: 2, rise: -1, D: 2000 });

  /* the ground: the painted river and meadow laid flat, with open water around it */
  put(paper, new Mesh(new PlaneGeometry(2, 2), mat(`varying vec3 vP;uniform mat4 uInv;void main(){vP=vec3(position.xy,0.);gl_Position=vec4(position.xy,0.,1.);}`, `
    uniform sampler2D t;uniform vec3 uX,uY,uZ;varying vec3 vP;
    float strokes(vec2 p,float lo){float a=vn(p)*.62+vn(p*vec2(2.3,2.7)+7.)*.38;return smoothstep(lo,lo+.2,a)*(.55+.45*vn(p*vec2(9.,14.)));}
    void main(){vec3 d=normalize(uZ+uX*vP.x+uY*vP.y);vec3 c=PAPER;
      float haze=smoothstep(.16,-.02,abs(d.y));c=mix(c,vec3(.955,.893,.812),haze*.42*(.55+.6*fbm3(vec2(atan(d.x,-d.z)*3.+uTime*.006,d.y*9.))));
      if(d.y<-.0015){float k=uCam.y/-d.y;vec3 p=uCam+d*k;float D=-p.z,near=exp(-k*.0042);
        float w=strokes(vec2(p.x*.028+uTime*.03,p.z*.17+uTime*.05),.56)*.15+strokes(vec2(p.x*.09-uTime*.05,p.z*.55),.62)*.11;
        vec3 water=mix(PAPER,vec3(.945,.875,.79),.5)*(1.-w*near);
        vec3 g=water;
        if(D>11.5){vec2 q=vec2(836.+p.x/D*1009.,540.+5045./D);float over=max(-q.x,q.x-1672.);float u=q.x<0.?-q.x:q.x>1672.?3344.-q.x:q.x;
          vec2 uv=vec2(u/1672.,1.-(q.y-560.)/381.);float riv=texture2D(t,uv).a;float wob=(vn(vec2(p.x*.5,p.z*1.3-uTime*.5))-.5)*riv;vec4 m=texture2D(t,uv+vec2(wob*.006,wob*.012));vec3 mc=m.rgb;float dryland=(1.-m.a)*exp(-k*.02);mc*=1.-dryland*(.30*strokes(vec2(p.x*2.6+vn(p.xz)*2.,p.z*.8),.5)+.18*strokes(vec2(p.x*.6,p.z*.5),.5)-.04);
          float gd=smoothstep(.2,.42,mc.r-mc.b)*m.a;float tw=pow(vn(vec2(p.x*2.2,p.z*3.1)+vec2(uTime*.7,-uTime*.9)),3.);mc+=vec3(1.,.82,.42)*gd*(tw*1.1-.12)*uGold;mc=mix(mc,mix(water,vec3(.9,.83,.74),.3),gd*(1.-uGold));
          float a=smoothstep(938.,880.,q.y)*smoothstep(584.,594.,q.y)*(1.-smoothstep(80.,560.,over))*smoothstep(0.,.75,uGrow*1.3-.25*vn(p.xz*.08));
          float mead=smoothstep(600.,584.,q.y)*smoothstep(545.,566.,q.y)*(1.-smoothstep(80.,560.,over))*uGrow;g=mix(g,vec3(.93,.865,.785)*(1.-.12*strokes(vec2(p.x*.12,p.z*.3),.5)),mead);
          g=mix(g,mc,a);
          vec2 e=(p.xz-vec2(-4.9,-123.))*vec2(1.,.62);float gl=exp(-dot(e,e)*.0011)*uGold*smoothstep(612.,592.,q.y);g=mix(g,mix(vec3(.98,.84,.52),vec3(1.,.95,.74),strokes(vec2(p.x*.3,p.z*.7),.35)),gl*.85);}
        c=mix(g,c,smoothstep(-.03,-.002,d.y));}
      gl_FragColor=vec4(c,1.);}`, { t: { value: picture('ground') }, ...A }, { transparent: false })), -9000);
  /* the dry ground outside the garden */
  put(gate, new Mesh(new PlaneGeometry(2, 2), mat(`varying vec2 vP;void main(){vP=position.xy;gl_Position=vec4(position.xy,0.,1.);}`, `
    uniform sampler2D t;uniform vec3 uX,uY,uZ;varying vec2 vP;void main(){vec3 d=normalize(uZ+uX*vP.x+uY*vP.y);vec3 c=mix(PAPER,vec3(.905,.835,.75),smoothstep(.62,-.02,d.y)*.8+.2*(fbm3(vec2(d.x*4.+uTime*.006,d.y*9.))-.4));
      if(d.y<-.001){vec3 p=uCam+d*(uCam.y/-d.y);float D=-p.z;if(D>1.){vec2 q=vec2(836.+p.x/D*1009.,688.+5045./D);vec2 uv=vec2(q.x/1672.,(q.y-640.)/301.);uv.x=1.-abs(1.-mod(uv.x,2.));uv.y=1.-abs(1.-mod(uv.y,2.));vec3 g=texture2D(t,vec2(uv.x,1.-uv.y)).rgb;g=mix(g,vec3(.86,.785,.70)*(.9+.2*fbm3(p.xz*.8)),smoothstep(941.,1150.,q.y)*.75);c=mix(c,g,smoothstep(690.,702.,q.y));}
        else c=vec3(.86,.785,.70)*(.9+.2*fbm3(p.xz*.8));}
      gl_FragColor=vec4(c,1.);}`, { t: { value: picture('earth') }, ...A }, { transparent: false })), -9000);

  /* mist between the layers */
  const mist = (scene, D, x, h, i) => put(scene, new Mesh(new PlaneGeometry(1, 1), MIST(D, x, h, i)), -D + 1);
  const MIST = (D, x, h, i) => mat(`uniform vec4 uM;varying vec2 v;varying float vW;void main(){v=uv;vec4 m=viewMatrix*vec4(position.x*uM.x*5.+uM.y,uM.z*.5+position.y*uM.z*2.,-uM.x,1.);vW=-m.z;gl_Position=projectionMatrix*m;}`, `
    uniform vec4 uM;uniform float uA;varying vec2 v;varying float vW;void main(){float f=fbm3(vec2(v.x*11.+uTime*.012*(1.+uM.w*.4)+uM.w*3.,v.y*2.6+uM.w));float a=smoothstep(.3,.78,f)*smoothstep(0.,.3,v.y)*smoothstep(1.,.45,v.y)*smoothstep(0.,.1,v.x)*smoothstep(1.,.9,v.x)*smoothstep(6.,30.,vW);gl_FragColor=vec4(mix(PAPER,vec3(1.,.97,.92),.4),a*.72*uA);}`, { uM: { value: { x: D, y: x, z: h, w: i, isVector4: true } }, uA: num(1) });
  const mists = [[620, -20, 110], [400, 0, 70], [250, 0, 34], [152, 0, 15], [112, 0, 7]].map(([D, x, h], i) => mist(paper, D, x, h, i));
  [[700, 0, 170], [480, 0, 110], [345, 0, 46], [300, 0, 16]].forEach(([D, x, h], i) => mist(gate, D, x, h, i + 5));

  /* ---------- gold, laid over everything, even the dark ---------- */
  const flakes = (n, seed, place, o) => { const q = seeded(seed), g = new BufferGeometry(), p = new Float32Array(n * 3), a = new Float32Array(n * 4); for (let i = 0; i < n; i++) { p.set(place(q), i * 3); a.set([q(), q(), q(), q()], i * 4); } g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('aR', new BufferAttribute(a, 4)); return put(gold, new Points(g, mat(`attribute vec4 aR;uniform float uAmt;varying float vA,vR,vS;void main(){vec3 p=position;${o}
      vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uRes.y*size/-m.z,1.5,uRes.y*.013);vR=aR.z*6.28+uTime*(aR.x-.5)*2.;vS=abs(cos(uTime*(.6+aR.y)+aR.w*40.));vA=al*smoothstep(1.,5.,-m.z);}`, `uniform float uAmt;varying float vA,vR,vS;void main(){vec2 q=gl_PointCoord-.5;q=mat2(cos(vR),-sin(vR),sin(vR),cos(vR))*q;q.y/=.35+.6*vS;float e=max(abs(q.x)*1.1+abs(q.y)*.5,abs(q.y)*1.1);float a=smoothstep(.46,.34,e)*vA*uAmt;gl_FragColor=vec4(leaf(.45+vS*.6),a);}`, { uAmt: num() })), 5); };
  const burst = flakes(low ? 900 : 2600, 4, () => [0, 0, 0], `float t=clamp((uGen-.1-aR.w*.1)/.85,0.,1.),e=1.-pow(1.-t,3.);float a=aR.x*6.283;vec3 d=vec3(cos(a)*1.5,abs(sin(a))*.62*aR.y,0.);p=vec3(0.,5.,uCam.z-190.)+d*(6.+aR.z*aR.z*150.)*e+vec3(0.,0.,aR.y*140.*e);p.y=max(p.y+sin(uTime*.5+aR.x*50.)*.6,.2);float size=.5+aR.w*aR.w*1.5;float al=smoothstep(0.,.04,t)*(1.-smoothstep(.35,1.,t));`);
  const motes = flakes(low ? 90 : 260, 8, q => [q() * 70, q() * 26, q() * 70], `vec3 b=vec3(70.,26.,70.);p+=vec3(sin(uTime*.2+aR.x*30.)*2.+uTime*.25,uTime*(.1+aR.y*.22),cos(uTime*.17+aR.y*30.)*2.);p=mod(p-uCam+b*.5,b)-b*.5+uCam;p.y=max(p.y,.3);float size=.05+aR.w*aR.w*.13;float al=(.35+.5*aR.x)*smoothstep(35.,20.,length(p-uCam));`);
  const rising = flakes(low ? 160 : 420, 9, q => { const a = q() * 6.28, d = Math.sqrt(q()) * 23; return [at(796, 0, DEEP.tree)[0] + Math.cos(a) * d, q() * 36, -DEEP.tree + 6 + Math.sin(a) * 5]; }, `float h=mod(p.y+uTime*(.4+aR.x*.9),36.);p.y=1.+h;p.x+=sin(uTime*.4+aR.y*40.+h*.2)*1.5;float size=.16+aR.w*aR.w*.42;float al=smoothstep(0.,4.,h)*smoothstep(36.,20.,h)*.9;`);

  /* ---------- the ink: it draws back from the deep to bare paper, and floods in again when Eden is lost ---------- */
  const flat = new OrthographicCamera(-1, 1, 1, -1, 0, 1), post = new Scene(), sheet = () => new WebGLRenderTarget(4, 4, { minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false, generateMipmaps: false }), day = sheet(), dark = sheet();
  const film = new ShaderMaterial({ defines, depthTest: false, depthWrite: false, blending: NoBlending, uniforms: { ...U, t: { value: day.texture }, n: { value: dark.texture }, uDry: num(), uDusk: num(), uVeil: num(), uFocus: v2(), uCover: v3(), uPoint: v2(), uSea: { value: null } },
    vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: COMMON + `varying vec2 v;uniform sampler2D t,n;uniform vec2 uFocus;uniform float uDry,uDusk,uVeil;uniform vec3 uCover;uniform vec2 uPoint;uniform sampler2D uSea;
    /* What covers the picture between scenes. uCover: how much, which kind, and whether it is opening. b > 0 is covered. */
    vec3 cover(vec3 c,vec2 q,vec2 as,float ns,float fine){float a=uCover.x,k=uCover.y,b,m;bool open=uCover.z>.5;if(a<=0.)return c;vec2 fo=(v-uPoint)*as;vec3 ink=INK*(.34+.5*smoothstep(.4,.75,ns))*.4,o=ink;
      if(k<.5||(k>3.5&&k<4.5&&!open)){b=length(fo*vec2(.75,1.))*.8+ns*.5-((1.-a)*1.8-.25);m=smoothstep(-.012,.07,b);c*=1.-.45*smoothstep(-.4,0.,b);} // ink, from the edges in
      else if(k<1.5){float r=(ns-.5)*.12,s=open?v.y*1.1+step(0.,fo.x)*.37:q.x*.62+.3;b=open?abs(fo.x+r)-(pow(1.-a,1.6)*1.5-.13)+.02*sin(v.y*13.+uTime):a*1.5-.24+.055*sin(q.x*4.5+uTime*.8)+.03*sin(q.x*11.-uTime)+r-v.y; // the sea climbs over everything, and then it parts
        float d=b*1.3+.12;d=d>.92?.62+abs(mod(d-.92,.6)-.3):d;vec2 fl=(vec2(vn(vec2(s*22.,d*9.-uTime*.8)),vn(vec2(s*30.+5.,d*7.-uTime)))-.5)*vec2(.006,.02);vec4 w=texture2D(uSea,vec2(s*1.4,1.-clamp(d,.005,.99))+fl);
        m=b<-.098?0.:w.a;o=mix(w.rgb*w.rgb*.9+.01,w.rgb,exp(-max(b,0.)*6.));o=mix(o,vec3(.075,.068,.062)*(.6+.9*ns),smoothstep(.25,1.15,b)*.8);c*=1.-.4*smoothstep(-.3,0.,b);}
      else if(k<2.5){b=a*1.75-.12-ns*.75-length(q)*.28-fine*.05;m=smoothstep(0.,.45,b);o=mix(vec3(1.,.972,.91),vec3(.93,.875,.80),ns*.6);} // the cloud fills the house
      else if(k<3.5){if(!open){b=a*1.45-.1+ns*.3-.18-(1.-v.y);m=smoothstep(0.,.22,b);c=mix(c,vec3(dot(c,vec3(.333)))*vec3(1.05,.98,.88),smoothstep(-.5,-.05,b)*.85);c*=1.-.5*smoothstep(-.4,0.,b);} // darkness over the land
        else{float jag=(vn(vec2(v.y*9.,3.))-.5)*.16+(vn(vec2(v.y*34.,8.))-.5)*.05+(vn(vec2(v.y*110.,2.))-.5)*.014,w=pow(clamp((1.-a)*2.-(1.-v.y)*.85,0.,1.2),2.2)*1.35;b=abs(q.x+jag*(1.+w))-w;m=w<=0.?1.:smoothstep(-.002,.002,b);
          if(w>0.)o+=leaf(.25+.75*vn(q*120.))*(smoothstep(.012+.008*fine,.004,b)*1.1+exp(-max(b,0.)*16.)*.16);}} // the curtain is torn in two, from top to bottom
      else if(k<4.5){b=abs(v.y-uPoint.y)*1.25+ns*.55+abs(q.x)*.12-((1.-a)*2.-.3);m=smoothstep(-.03,.10,b);o+=leaf(.6)*exp(-max(b,0.)*7.)*.35*smoothstep(1.,.93,a);c=mix(c,vec3(1.,.86,.6),smoothstep(-.35,0.,b)*.22);} // the third day dawns
      else{b=open?a*1.25-ns*.3-.02:a*2.1-.12-length(fo)*.95-ns*.3;m=smoothstep(0.,open?.8:.65,b);o=vec3(1.,.975,.905);c=mix(c,vec3(1.,.95,.80),smoothstep(-.6,.1,b)*(open?.2:.75));} // light
      return mix(c,o,m);}
    void main(){vec2 as=vec2(uRes.x/uRes.y,1.),q=(v-.5)*as,h=(gl_FragCoord.xy-uHand)/uRes.y;float hand=exp(-dot(h,h)*20.)*uCur;
      float ns=fbm(q*3.1+vec2(2.,uTime*.006)),fine=vn(q*42.)*.5+vn(q*95.)*.5;vec2 fo=(v-uFocus)*as;
      float edge=ns*.62*smoothstep(-.05,.5,length(fo))+.12+length(fo*vec2(.62,1.15))*.62+fine*.03;float in1=uDry>=1.?0.:uDry<=0.?1.:1.-smoothstep(edge-.07,edge+.012,uDry*1.75-.28); // the ink draws back from the horizon
      float ed2=1.32-length(fo*vec2(.72,1.))*.95-ns*.55+fine*.03;float in2=uDusk<=0.?0.:smoothstep(ed2-.012,ed2+.07,uDusk*1.75-.15); // and closes in again from the edges
      float fib=vn(vec2(q.x*70.+vn(q*22.)*5.,q.y*210.))-.5+(vn(q*320.)-.5)*.7;vec3 c=vec3(0.);
      if(in1<.999&&in2<.999){c=texture2D(t,v).rgb;float wet=0.;if(uDry>0.&&uDry<1.){float b=uDry*1.75-.28-edge;wet=smoothstep(.34,0.,b)*step(-.02,b)*.3;}if(uDusk>0.){float b=ed2-(uDusk*1.75-.15);wet+=smoothstep(.36,0.,b)*.5;}else wet*=smoothstep(.08,.5,uDry);c*=mix(vec3(1.),vec3(.45,.42,.41),clamp(wet,0.,1.)*(.55+.45*ns*1.5));
        c=mix(c,vec3(1.,.955,.83),.85*smoothstep(.75,.2,uDry)*(1.-uDusk));
        float ve=smoothstep(ns*.55+fine*.05,ns*.55+.42,uVeil*1.5-.1);c=mix(c,mix(PAPER,vec3(.93,.862,.775),ns*.55),ve);
        c+=vec3(.05,.022,-.05)*hand*(.5+fine);c*=1.+fib*.042;c*=1.-.15*smoothstep(.45,1.05,length(q*vec2(.8,1.)));}
      if(in1>.001){vec3 k=texture2D(n,v).rgb;k+=k*hand*vec3(1.1,.85,.5)*smoothstep(.2,.6,uGen)+vec3(.05,.037,.02)*hand*(.4+fine);k*=1.+fib*.10;k*=1.-.35*smoothstep(.5,1.05,length(q*vec2(.8,1.)));if(uDry>0.){float b=edge-(uDry*1.75-.28);k+=leaf(.3+.6*fine)*(smoothstep(.10,0.,b)*.55+smoothstep(.022,0.,b)*.5);}c=mix(c,k,in1);}
      if(in2>.001)c=mix(c,INK*(.34+.5*smoothstep(.4,.75,ns))*(1.-.6*uDusk),in2);
      c=cover(c,q,as,ns,fine);
      gl_FragColor=vec4(c+(h21(gl_FragCoord.xy+fract(uTime))-.5)*.012,1.);}` });
  const screen = new Mesh(new PlaneGeometry(2, 2), film); screen.frustumCulled = false; post.add(screen);

  /* ---------- the scenes after Eden ---------- */
  const acts = createActs({ mat, put, A, load, fail: e => setTimeout(() => opts.onFail && opts.onFail(e)), tall: () => tall, warm: act => Promise.all([upload(Object.values(act.pics)), prepare(act.scene, cam)]) }), END = acts.END;

  /* ---------- running it ---------- */
  let W = 0, H = 0, dpr = 1, scale = 1, tall = false, ready = false, whole = false, half = 0;
  function resize() {
    W = cv.clientWidth || innerWidth; H = cv.clientHeight || innerHeight; dpr = Math.min(devicePixelRatio || 1, opts.maxRatio || (low ? 1.5 : 1.75), opts.maxRatio || Math.sqrt((soft ? 5e5 : low ? 1.2e6 : 2.3e6) / (W * H))) * scale; /* the paintings hold no more detail than this */ tall = W < H;
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); const w = Math.max(2, W * dpr | 0), h = Math.max(2, H * dpr | 0); day.setSize(w, h); dark.setSize(w, h); U.uRes.value.set(w, h);
    cam.aspect = W / H; cam.fov = tall ? 58 : W / H < 1.5 ? 54 : Math.min(50, 2 * Math.atan(.829 * H / W) * 180 / Math.PI); /* never wider than the paintings */ cam.updateProjectionMatrix(); half = Math.tan(cam.fov * Math.PI / 360);
    PLACES.stars.dir = tall ? TALL_PLEIADES : PLEIADES; PLACES.moon.dir = tall ? TALL_MOON : MOON; sky.uSeven.value.set(...PLACES.stars.dir).normalize(); sky.uMoon.value.set(...PLACES.moon.dir).normalize();
    PLACES.peak.at = tall ? at(658, 128, DEEP.m2b) : at(166, 40, DEEP.m1);
    PLACES.waters.at = tall ? at(880, 600, 47, DEEP_HY) : at(1130, 646, 26, DEEP_HY); PLACES.shore.at = tall ? at(985, 640, 120) : at(1200, 640, 120);
  }
  const S = { goal: 0, s: 0, gen: 0, genGoal: 0, mx: 0, my: 0, tx: 0, ty: 0, cur: 0, curNow: 0, t: 0 }, f = film.uniforms;
  const eyes = { deep: {}, paper: {}, gate: {}, act: {} }; let now = [], act = null;
  function eye(name, x, y, z, up, side) { // the lens slides instead of tilting, so the paintings keep their shape
    const e = eyes[name]; e.x = x + S.mx * (name === 'deep' ? .55 : name === 'gate' ? 2.2 : 1.5); e.y = y + Math.sin(S.t * .5) * .08 - S.my * (name === 'deep' ? .25 : .5); e.z = z; e.up = Math.tan(up); e.side = Math.tan(side);
  }
  const look = (name, p) => { const e = eyes[name], w = e.z - p[2]; return { x: (((p[0] - e.x) / w - e.side) / (half * cam.aspect) * .5 + .5) * W, y: (.5 - ((p[1] - e.y) / w - e.up) / half * .5) * H, ahead: w > 0 }; };
  function stand(name) {
    const e = eyes[name], m = cam.projectionMatrix.elements; cam.position.set(e.x, e.y, e.z); cam.updateMatrixWorld(); m[8] = e.side / (half * cam.aspect); m[9] = e.up / half;
    U.uCam.value.copy(cam.position); A.uX.value.set(half * cam.aspect, 0, 0); A.uY.value.set(0, half, 0); A.uZ.value.set(e.side, e.up, -1);
  }
  const sea = () => { if (!f.uSea.value) { f.uSea.value = load('flood/surge', []); f.uSea.value.wrapS = 1000; } /* it repeats */ };
  const ACT_PLACES = {}; // questions in the later scenes, once each scene has been brought in
  function later() { // the six scenes after Eden
    sea(); const m = acts.at(S.s, S.t, half), out = {}; act = m.ready ? m : null; U.uTime.value = S.t; U.uHand.value.set((S.mx * .5 + .5) * U.uRes.value.x, (.5 - S.my * .5) * U.uRes.value.y); U.uCur.value = S.curNow; U.uGen.value = 1; U.uStars.value = 0; U.uGold.value = 1;
    f.uDry.value = 1; f.uDusk.value = f.uVeil.value = 0; burst.visible = rising.visible = false; now = [m.ready && 'act'];
    for (const id in PLACES) out[id] = { x: 0, y: 0, on: 0 }; for (const id in ACT_PLACES) out[id] = { x: 0, y: 0, on: 0 };
    if (!m.ready) { f.uCover.value.x = 1; motes.material.uniforms.uAmt.value = 0; return out; } // still on its way: stay covered
    const a = m.act, [x, y, z] = m.eye, e = eyes.act; e.x = x + S.mx * a.sway[0]; e.y = y + Math.sin(S.t * .5) * .03 - S.my * a.sway[1]; e.z = z; e.up = m.up; e.side = m.side;
    f.uCover.value.set(m.cover.amount, m.cover.kind, m.cover.opening); motes.material.uniforms.uAmt.value = .5 * (1 - m.cover.amount) * a.u.uLit.value * (a.id === 'flood' ? 1 - a.rock : 1);
    let p = a.focus; if (m.cover.kind === 5 && !m.cover.opening) { const l = look('act', a.id === 'tomb' ? a.at(1210, 600, 17) : a.at(836, 480, 600)); p = [l.x / W, 1 - l.y / H]; } else if (m.cover.kind === 4 && m.cover.opening) p = [.5, 1 - look('act', [0, EYE, -9000]).y / H]; f.uPoint.value.set(...p);
    for (const id in a.places) { const q = tall && a.places[id].tall ? { ...a.places[id], ...a.places[id].tall } : a.places[id], key = a.id + '-' + id, on = smooth(q.from, q.from + .05, m.u) * (1 - smooth(q.to - .05, q.to, m.u)); ACT_PLACES[key] = 1; const l = on > 0 ? look('act', q.at) : { x: 0, y: 0 }; out[key] = { x: l.x, y: l.y, on: l.ahead ? on : 0 }; }
    return out;
  }
  function pose() {
    if (S.s >= 1) return later(); if (S.s > .72) sea(), acts.call(0); f.uCover.value.x = 0; act = null;
    const s = S.s, g = S.gen, part = s < .857 ? 2 : 3, D = Math.PI / 180, up = along(s, 4, s < .37 ? 1 : part) * D; let side = along(s, 5, s < .37 ? 1 : part) * D;
    if (tall) side += (-.36 * smooth(.6, .635, s) * (1 - smooth(.645, .675, s)) + .56 * smooth(.645, .68, s) * (1 - smooth(.695, .73, s))) * .92 + (part > 2 ? .125 : 0); // a phone sees less at once, so it looks left and then right
    if (s < .41) eye('deep', along(s, 1, 1), along(s, 2, 1), along(s, 3, 1), up, side);
    if (part > 2) eye('gate', along(s, 1, 3), along(s, 2, 3), along(s, 3, 3), up, side); else eye('paper', s < .37 ? 1.2 : along(s, 1, 2), s < .44 ? 5.8 : along(s, 2, 2), s < .44 ? mix(START, 52, smooth(.27, .47, s) / smooth(.27, .47, .44)) : along(s, 3, 2), up, side);
    U.uTime.value = S.t; U.uHand.value.set((S.mx * .5 + .5) * U.uRes.value.x, (.5 - S.my * .5) * U.uRes.value.y); U.uCur.value = S.curNow; U.uGen.value = g;
    U.uPeak.value = smooth(.31, .46, s); U.uGrow.value = clamp((s - .42) / .14); U.uGold.value = part > 2 ? .6 : smooth(.54, .66, s); U.uStars.value = smooth(.12, .19, s) * smooth(.4, .8, g);
    f.uDry.value = clamp((s - .285) / .12); f.uDusk.value = clamp((s - .95) / .045); f.uVeil.value = smooth(.83, .854, s) * (1 - smooth(.86, .888, s));
    const hz = look(part > 2 ? 'gate' : 'paper', [0, EYE, -9000]); f.uFocus.value.set(.5, 1 - hz.y / H);
    mists.forEach(m => { m.material.uniforms.uA.value = U.uPeak.value; }); sun.material.uniforms.uA.value = smooth(.4, .5, s);
    burst.visible = g > .09 && s < .34; burst.material.uniforms.uAmt.value = 1 - smooth(.16, .3, s);
    motes.material.uniforms.uAmt.value = Math.max(0, smooth(.5, .8, g) * .45 + smooth(.55, .7, s) * .4 - smooth(.93, .97, s)); rising.visible = s > .5 && part < 3; rising.material.uniforms.uAmt.value = U.uGold.value * (1 - f.uVeil.value);
    now = [f.uDry.value < 1 && 'deep', f.uDry.value > 0 && f.uDusk.value < 1 && (part > 2 ? 'gate' : 'paper')];
    const out = {}; // where each question is on screen, for the buttons in app.js
    for (const id in PLACES) {
      const p = PLACES[id], on = smooth(p.from, p.from + .018, s) * (1 - smooth(p.to - .018, p.to, s)) * smooth(.6, .85, g);
      if (on <= 0) { out[id] = { x: 0, y: 0, on: 0 }; continue; }
      const m = p.dir ? look('deep', [p.dir[0] * 9000 + eyes.deep.x, p.dir[1] * 9000 + eyes.deep.y, eyes.deep.z - 9000]) : look(p.set || 'paper', p.at); out[id] = { x: m.x, y: m.y, on: m.ahead ? on : 0 };
    }
    return out;
  }
  const worlds = { deep: [deep, dark], paper: [paper, day], gate: [gate, day] };
  function draw() {
    if (act) worlds.act = [act.act.scene, day];
    now.forEach(n => { if (n && ready) { stand(n); renderer.setRenderTarget(worlds[n][1]); renderer.render(worlds[n][0], cam); } });
    renderer.setRenderTarget(null); renderer.render(post, flat); if (S.s < .34) stand('deep'); renderer.render(gold, cam);
  }
  const onPaper = () => S.s < 1 ? S.s > .355 && S.s < .965 : !!act && act.act.paper(act.u);
  let id = 0, last = 0, going = false, slow = 0, count = 0;
  let before = 0, limit = soft ? 42 : 24;
  function pace() { // keep it smooth on slower machines: draw fewer dots, but only where that helps
    if (before && slow > before * .93) { scale /= .7; limit = slow * 1.3; before = 0; } // half the dots and no faster: the browser itself is holding the pace (battery saving, a 30 Hz screen), so stay sharp
    else if (slow > limit && scale > (soft ? .75 : .5)) { before = slow; scale *= .7; }
    else { before = 0; if (soft && slow > 130 && opts.onSlow) opts.onSlow(); return; }
    count = slow = 0; resize();
  }
  function tick(now) {
    if (!going) return; id = requestAnimationFrame(tick); const ms = now - last; last = now; if (opts.paused && opts.paused()) return; const dt = Math.min(soft ? .1 : .05, ms / 1000); S.t += dt;
    S.s += ((ready ? whole || S.s > .28 ? S.goal : Math.min(S.goal, .27) : 0) - S.s) * (1 - Math.exp(-dt * 9)); S.gen += clamp((ready ? S.genGoal : 0) - S.gen, -dt * .8, dt * (S.s > .12 ? 1.2 : .4)); S.mx += (S.tx - S.mx) * (1 - Math.exp(-dt * 5)); S.my += (S.ty - S.my) * (1 - Math.exp(-dt * 5)); S.curNow += (S.cur - S.curNow) * (1 - Math.exp(-dt * 4));
    const marks = pose(); opts.onFrame && opts.onFrame(marks, S.s, S.gen, onPaper()); if (!ready || !whole && S.s > .28 && S.s < 1) return; draw();
    if (ms < (soft ? 600 : 200)) { slow = mix(slow || ms, ms, .04); if (++count > 70) pace(); }
  }
  resize();
  /* first the dark waters, so that the journey can begin; then the garden and the way out of it */
  const first = [...new Set(deep.children.map(m => m.material.uniforms.t && m.material.uniforms.t.value).filter(Boolean))], rest = Object.values(pictures).filter(t => !first.includes(t));
  const bring = list => { list.forEach(t => t.fetch()); return Promise.all(list.map(t => t.here)).then(() => upload(list)); };
  const loaded = Promise.all([bring(first), prepare(deep, cam), prepare(post, flat), prepare(gold, cam)]).then(() => { ready = true; });
  const all = loaded.then(() => Promise.all([bring(rest), prepare(paper, cam), prepare(gate, cam)])).then(() => { whole = true; });
  return {
    PLACES, loaded, all,
    start() { if (going) return; going = true; last = performance.now(); id = requestAnimationFrame(tick); },
    stop() { going = false; cancelAnimationFrame(id); },
    resize, END, ready: s => s < .27 ? loaded : s < 1 ? all : loaded.then(() => acts.call(Math.min(5, Math.max(0, Math.floor((s - 1) / acts.LEN + 1e-6))))), scroll(s, now) { S.goal = clamp(s, 0, END); if (now) S.s = S.goal; },
    light(on, now) { S.genGoal = on ? 1 : 0; if (now) S.gen = S.genGoal; },
    pointer(x, y, on = 1) { S.tx = x; S.ty = y; S.cur = on; },
    frame(s, gen, t, mx = 0, my = 0, cur = 0) { S.cur = S.curNow = cur; S.s = S.goal = s; S.gen = S.genGoal = gen; S.t = t; S.mx = S.tx = mx; S.my = S.ty = my; const m = pose(); draw(); return m; }, // one still picture
    dispose() { this.stop(); renderer.dispose(); renderer.forceContextLoss(); }
  };
}
