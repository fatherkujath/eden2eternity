/* From Eden to Eternity: the six scenes after Eden, for world.js.
   Each scene is one painting cut into layers (journey/ink/<scene>) that stand at their real distances. At z = 0 the
   camera sees the painting as it was made. Inside a scene, u runs from 0 to 1; between scenes the picture is covered
   (ink, the sea, cloud, darkness, light) so that only one scene is drawn at a time.
   To change a scene: edit its function below. To add one: write a function, add it to ACTS, then add its words in app.js. */
import { Scene, Vector3, Mesh, BufferGeometry, BufferAttribute, PlaneGeometry } from '../vendor/three.min.js';

export const LEN = .27; // how much of the journey each scene takes
const PW = 1672, PH = 941, F = 1009, HX = 836, EYE = 5;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const line = (pts, x) => { let i = 0; while (i < pts.length - 2 && x > pts[i + 1][0]) i++; const [a, b] = [pts[i], pts[i + 1]]; return mix(a[1], b[1], (x - a[0]) / (b[0] - a[0])); };
const at = (x, y, D, hy) => [(x - HX) / F * D, EYE + (hy - y) / F * D, -D];

const BOX = { // where each layer sits in its painting: left, top, right, bottom
  flood: { dove: [343, 375, 431, 469], ark: [817, 535, 1207, 625], bow: [74, 35, 1607, 551], wave5: [0, 837, 1672, 941], wave4: [0, 761, 1672, 941], wave3: [0, 673, 1672, 941], wave2: [0, 661, 1672, 941], wave1: [0, 622, 1672, 855], wave0: [0, 595, 1672, 779] },
  exodus: { bush: [0, 310, 657, 941], people: [360, 553, 1112, 818], rocks: [1313, 685, 1672, 868], pillar: [954, 0, 1338, 567], wallL: [0, 0, 1012, 686], wallR: [1150, 20, 1672, 717] },
  temple: { ark: [623, 664, 1048, 829], cherubL: [135, 165, 671, 808], cherubR: [992, 165, 1537, 808], wallL: [0, 0, 257, 820], wallR: [1416, 0, 1672, 820], glory: [0, 0, 1672, 806] },
  cross: { nearL: [0, 709, 806, 941], nearR: [1083, 757, 1672, 941], hill: [376, 406, 1336, 901], midL: [0, 652, 345, 760], midR: [1209, 632, 1672, 755], farL: [0, 561, 536, 700], farR: [1163, 529, 1672, 697], dimL: [240, 524, 625, 667], skyL: [0, 0, 958, 684], skyR: [861, 0, 1672, 684] },
  tomb: { nearL: [0, 682, 743, 941], nearR: [1116, 615, 1672, 941], olive: [798, 0, 1672, 351], stone: [1303, 371, 1627, 761], inside: [1031, 359, 1430, 750], rock: [554, 144, 1672, 766], women: [307, 580, 374, 630], tree1: [0, 388, 331, 680], tree2: [658, 414, 928, 549], tree3: [422, 508, 667, 619], hill2: [245, 403, 675, 535], hill1: [0, 286, 456, 471] },
  city: { nearL: [0, 569, 533, 937], nearR: [1125, 589, 1672, 939], people: [530, 572, 1070, 650], treeL: [0, 312, 586, 656], treeR: [1081, 311, 1663, 655], bankL: [155, 592, 765, 768], bankR: [973, 597, 1599, 744], gateL: [443, 267, 766, 615], gateR: [908, 267, 1230, 615], tierL: [16, 142, 612, 426], tierR: [1061, 141, 1615, 426], highL: [321, 22, 769, 308], highR: [904, 18, 1352, 309] }
};

/* GLSL shared by the scenes. SPARK: gold that catches the light. */
const SPARK = `float spark(vec2 p,float k){return pow(vn(p*vec2(130.,90.)*k+vec2(uTime*.22,-uTime*.16)),4.)*step(.45,vn(p*vec2(260.,180.)*k));}
  float goldOf(vec3 c){return smoothstep(.2,.42,c.r-c.b);}`;
/* a tongue of fire: the painted flame bends upward and flickers */
const FIRE = `vec2 fire(vec2 v,float k){return vec2(vn(v*vec2(5.,6.)*k-vec2(0.,uTime*1.05))-.5,vn(v*vec2(6.,5.)*k+vec2(3.,-uTime*1.25))-.5);}`;

export function createActs(kit) {
  const { mat, put, A, load } = kit, num = (v = 0) => ({ value: v }), v3 = (...a) => ({ value: new Vector3(...a) });

  /* ---------- the toolkit ---------- */
  function stage(id, hy) {
    const act = { id, hy, scene: new Scene(), u: { uTone: v3(1, 1, 1), uLit: num(1) }, pics: {}, waits: [], near: [], hero: (hy - PH / 2) / F };
    act.at = (x, y, D) => at(x, y, D, hy); act.base = y => EYE * F / (y - hy); // the distance at which the ground meets row y
    const pic = n => act.pics[n] || (act.pics[n] = load(id + '/' + n, act.waits));
    /* One painted layer. D: its distance, or foot: [[x, y]…] where it meets the ground, or deep: [[x, D]…].
       ext: how far it goes on, mirrored, past its left and right edges; up and down: the same above and below; with reach, the part above that height is drawn out upward instead. vs moves points; warp bends the picture; fs changes colour. */
    act.layer = (n, o) => {
      const [x0, y0, x1, y1] = BOX[id][n], w = x1 - x0, h = y1 - y0, [l, r] = o.ext || [0, 0], down = o.down || 0, up = 1 + (o.up || 0), C = o.cols || (o.foot || o.deep ? 56 : 1), R = o.rows || (down || o.up ? 4 : 1), p = [], uv = [], d = [], I = [];
      for (let j = 0; j <= R; j++) for (let i = 0; i <= C; i++) {
        const x = mix(x0 - l, x1 + r, i / C), v = mix(-down, up, j / R), D = o.D || (o.foot ? act.base(line(o.foot, x)) : Math.max(o.min || 8, line(o.deep, x)));
        p.push(...act.at(x, y1 - v * h, D)); uv.push((x - x0) / w, v); d.push(D); if (i && j) { const k = j * (C + 1) + i; I.push(k - C - 2, k - C - 1, k - 1, k - 1, k - C - 1, k); }
      }
      const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); g.setAttribute('aD', new BufferAttribute(new Float32Array(d), 1)); g.setIndex(I);
      const m = new Mesh(g, mat(`uniform vec4 uBox;attribute float aD;varying vec2 v;varying float vW,vD;varying vec3 vP;${o.def || ''}void main(){v=uv;vD=aD;float D=aD;vec3 p=position;${o.vs || ''}vP=p;vec4 m=modelViewMatrix*vec4(p,1.);vW=-m.z;gl_Position=projectionMatrix*m;}`,
        `uniform sampler2D t;uniform vec3 uTone;uniform vec4 uBox;uniform float uLit,uDay;varying vec2 v;varying float vW,vD;varying vec3 vP;${SPARK}${FIRE}${o.def || ''}
        void main(){vec2 q=v,px=vec2(mix(uBox.x,uBox.z,v.x),mix(uBox.w,uBox.y,v.y));float a=1.;${o.warp || ''}
          ${o.ext ? o.stretch ? 'q.x=q.x>1.?1.-.3*(1.-exp(-(q.x-1.)*2.)):q.x<0.?.3*(1.-exp(q.x*2.)):q.x;' : 'q.x=1.-abs(1.-mod(q.x,2.));' : 'a*=step(0.,q.x)*step(q.x,1.);'}${down ? 'q.y=abs(q.y);' : 'a*=step(0.,q.y);'}${o.reach ? `q.y=q.y>${o.reach.toFixed(2)}?1.-${(1 - o.reach).toFixed(2)}*exp((${o.reach.toFixed(2)}-q.y)*${(1 / (1 - o.reach)).toFixed(2)}):q.y;` : o.up ? 'q.y=1.-abs(1.-q.y);' : 'a*=step(q.y,1.);'}
          vec4 c=texture2D(t,q);a*=c.a*smoothstep(${(o.gone || .1).toFixed(3)},${((o.gone || .1) * 2.6).toFixed(3)},vW/vD);if(a<.003)discard;vec3 tone=uTone;${o.fs || ''}gl_FragColor=vec4(c.rgb*tone,a);}`,
        { t: { value: pic(n) }, uBox: { value: { x: x0, y: y0, z: x1, w: y1, isVector4: true } }, ...act.u, ...o.u }));
      put(act.scene, m, o.order != null ? o.order : -(o.D || act.base(y1 > hy ? y1 : hy + 10))); if (o.near) act.near.push(m); return m;
    };
    /* Everything behind the layers: the sky as painted, and the ground laid flat. rows: which rows of the painting the two pictures hold */
    act.back = o => put(act.scene, new Mesh(new PlaneGeometry(2, 2), mat(`varying vec2 vP;void main(){vP=position.xy;gl_Position=vec4(position.xy,0.,1.);}`,
      `uniform sampler2D tS,tG;uniform vec3 uX,uY,uZ,uTone;uniform float uLit;varying vec2 vP;${SPARK}${o.def || ''}const float HY=${hy.toFixed(1)};
      float brush(vec2 p,float lo){float a=vn(p)*.62+vn(p*vec2(2.3,2.7)+7.)*.38;return smoothstep(lo,lo+.2,a)*(.55+.45*vn(p*vec2(9.,14.)));}
      void main(){vec3 d=normalize(uZ+uX*vP.x+uY*vP.y);vec2 a=d.xy/-d.z,q=vec2(836.+a.x*1009.,HY-a.y*1009.);vec3 c=PAPER,tone=uTone;
        ${o.sky ? `{vec2 w=q;${o.drift ? `w+=(vec2(fbm3(q*.0042+vec2(uTime*.02,0.)),fbm3(q*.0042+vec2(7.,uTime*.017)))-.45)*vec2(${o.drift.toFixed(1)},${(o.drift * .5).toFixed(1)})*smoothstep(HY,HY-260.,q.y);` : ''}
          w.y=w.y<0.?-w.y*.6:w.y;vec2 uv=vec2(1.-abs(1.-mod(w.x/1672.,2.)),1.-min(w.y,${(o.rows[0] - 1).toFixed(1)})/${o.rows[0].toFixed(1)});c=texture2D(tS,uv).rgb;}` : ''}
        ${o.above || ''}
        if(d.y<-.0008){vec3 p=uCam+d*(uCam.y/-d.y);float D=-p.z,y=HY+${(EYE * F).toFixed(1)}/max(D,.001);vec3 g=PAPER;
          ${o.ground ? `{float x=836.+p.x/max(D,.001)*1009.,L=${(PH - o.rows[1]).toFixed(1)},r=D<=0.?L*.5:abs(y-${o.rows[1].toFixed(1)});r=L-abs(mod(r,2.*L)-L);
            vec2 uv=vec2(1.-abs(1.-mod(x/1672.,2.)),1.-clamp(r,1.,L-1.)/L);${o.ripple || ''}g=texture2D(tG,uv).rgb;}` : ''}
          ${o.floor || ''}c=mix(c,g,smoothstep(HY${(o.join || [1, 9]).map(v => (v < 0 ? '' : '+') + v.toFixed(1)).join(',HY')},HY-a.y*1009.));}
        ${o.after || ''}gl_FragColor=vec4(c*tone,1.);}`, { ...(o.sky ? { tS: { value: pic(o.sky) } } : {}), ...(o.ground ? { tG: { value: pic(o.ground) } } : {}), ...A, ...act.u, ...o.u }, { transparent: false })), -9000);
    act.mist = (D, x, h, i, k = .7) => put(act.scene, new Mesh(new PlaneGeometry(1, 1), mat(`uniform vec4 uM;varying vec2 v;varying float vW;void main(){v=uv;vec4 m=viewMatrix*vec4(position.x*uM.x*5.+uM.y,uM.z*.5+position.y*uM.z*2.,-uM.x,1.);vW=-m.z;gl_Position=projectionMatrix*m;}`,
      `uniform vec4 uM;uniform vec3 uTone;uniform float uMist;varying vec2 v;varying float vW;void main(){float f=fbm3(vec2(v.x*11.+uTime*.014*(1.+uM.w*.4)+uM.w*3.,v.y*2.6+uM.w));float a=smoothstep(.3,.78,f)*smoothstep(0.,.3,v.y)*smoothstep(1.,.45,v.y)*smoothstep(0.,.1,v.x)*smoothstep(1.,.9,v.x)*smoothstep(.15,.5,vW/uM.x);gl_FragColor=vec4(mix(PAPER,vec3(1.,.97,.92),.4)*uTone,a*uMist*${k.toFixed(2)});}`, { uM: { value: { x: D, y: x, z: h, w: i, isVector4: true } }, ...act.u })), -D + 1);
    /* something laid over the whole scene: rays of light, rain */
    act.veil = (fs, u = {}, order = 0) => put(act.scene, new Mesh(new PlaneGeometry(2, 2), mat(`varying vec2 vP;void main(){vP=position.xy;gl_Position=vec4(position.xy,0.,1.);}`, `uniform vec3 uX,uY,uZ,uTone,uSun;uniform float uLit,uStorm;varying vec2 vP;void main(){vec3 d=normalize(uZ+uX*vP.x+uY*vP.y);vec2 a=d.xy/-d.z;${fs}}`, { ...A, ...act.u, ...u })), order);
    act.rays = (x, y, D, colour, size, n = 7, u = {}, k = .5, glow = .55) => act.veil(`vec3 o=uSun-uCam;vec2 r=a-o.xy/-o.z;float l=length(r),g=atan(r.x,-r.y);float s=smoothstep(.38,.85,vn(vec2(g*${n.toFixed(1)},uTime*.05))*.65+vn(vec2(g*${(n * 2.7).toFixed(1)}+4.,-uTime*.08))*.35);
      gl_FragColor=vec4(${colour},uLit*(s*${k.toFixed(2)}*smoothstep(.02,.2,l)+${glow.toFixed(2)}*exp(-l*l*${(9 / size).toFixed(2)}))*exp(-l*${(2.1 / size).toFixed(2)}));`, { uSun: v3(...act.at(x, y, D)), ...u }, 2);
    return act;
  }

  /* ---------- the scenes ---------- */
  function flood() {
    const f = stage('flood', 598), a = f.at, uStorm = num(1), uBow = num(), uMove = v3(), uSeen = num();
    Object.assign(f.u, { uStorm });
    f.back({ sky: 'sky', rows: [600, 0], drift: 70, def: 'uniform float uStorm;', above: `c=mix(c,vec3(.36,.33,.30)+(c-.5)*.3,smoothstep(70.,0.,q.y)*.85);float dk=uStorm*(.62+.38*smoothstep(HY,120.,q.y));c=mix(c,vec3(dot(c,vec3(.33)))*vec3(1.,.97,.94),uStorm*.7);c=mix(c,c*c*.62,dk);c*=1.+(1.-uStorm)*.05;
      c=mix(c,vec3(.13,.12,.11),smoothstep(HY-1.,HY+30.,q.y));` });
    f.layer('bow', { D: 1400, order: -1500, u: { uBow }, def: 'uniform float uBow;', fs: `float e=uBow*1.25-.1-v.x+(vn(v*vec2(30.,60.))-.5)*.05;a*=smoothstep(0.,.05,e);c.rgb=mix(c.rgb,vec3(1.,.93,.70),exp(-abs(e-.02)*34.)*step(uBow,.99)*.8);c.rgb+=leaf(.95)*spark(v,1.6)*.4*goldOf(c.rgb);tone=vec3(1.);` });
    const wave = (n, D, heave, order) => f.layer(n, { D, order, ext: [1000, 1000], cols: 90, rows: 6, down: n === 'wave0' ? 0 : 1.6, def: 'uniform float uStorm;',
      vs: `float k=D/1009.*${heave.toFixed(1)}*(1.+uStorm*1.1);p.y+=(sin(uTime*(.5+uStorm*.35)+D*1.7+p.x/D*2.6)+.5*sin(uTime*(.83+uStorm*.5)+D+p.x/D*5.))*k;p.x+=sin(uTime*.31+D*2.)*k*2.;`,
      fs: `c.rgb=mix(c.rgb,vec3(.12,.112,.105)*(.7+.5*vn(v*vec2(46.,9.))),smoothstep(.05,-.5,v.y));float gd=goldOf(c.rgb);vec3 gr=vec3(dot(c.rgb,vec3(.33)))*vec3(1.05,.98,.9);c.rgb=mix(c.rgb,gr,gd*uStorm);c.rgb+=vec3(1.,.8,.4)*gd*(1.-uStorm)*spark(v,1.)*.8;c.rgb=mix(c.rgb,gr*gr*1.1+gr*.12,uStorm*.75);` });
    wave('wave0', 900, 1.1, -900); wave('wave1', 84, 3, -84); wave('wave2', 47, 5, -47); wave('wave3', 26, 7, -26); wave('wave4', 16.5, 8, -16.5); wave('wave5', 12.5, 8, -12.5);
    f.layer('ark', { D: 252, order: -252, def: 'uniform float uStorm;', vs: `float s=uTime*(.42+uStorm*.2),r=sin(s)*(.012+uStorm*.045);vec2 o=p.xy-vec2(44.,-1.);p.xy=vec2(44.,-1.)+mat2(cos(r),sin(r),-sin(r),cos(r))*o+vec2(0.,sin(s*1.3+1.)*(.35+uStorm*1.1));`,
      fs: `float gd=goldOf(c.rgb);vec3 gr=vec3(dot(c.rgb,vec3(.33)))*vec3(1.04,.98,.92);c.rgb=mix(c.rgb,gr*.62,uStorm*.85);c.rgb+=vec3(1.,.8,.4)*gd*(1.-uStorm)*spark(v,.5)*.5;` });
    f.layer('dove', { D: 60, order: -30, rows: 8, u: { uMove, uSeen }, def: 'uniform vec3 uMove;uniform float uSeen;', vs: `float up=max(v.y-.38,0.)/.62,dn=max(.3-v.y,0.)/.3,b=sin(uTime*7.);p.y-=up*up*(.5-.5*b)*1.9;p.y+=dn*b*.15;p+=uMove;p.y+=-b*.10+sin(uTime*.7)*.2;`, fs: 'a*=uSeen;tone=vec3(1.05);' });
    f.veil(`float s=0.;for(int i=0;i<3;i++){float k=float(i);vec2 q=a*(5.+k*4.);q.x+=q.y*.26;q.y=q.y*.16+uTime*(1.7-k*.2);q.x*=9.;vec2 id=floor(vec2(q.x,q.y+h21(vec2(floor(q.x),k))*7.));vec2 fr=fract(vec2(q.x,q.y+h21(vec2(floor(q.x),k))*7.));float h=h21(id+k*31.);s+=step(.62,h)*smoothstep(.16,.0,abs(fr.x-.5))*smoothstep(0.,.3,fr.y)*smoothstep(1.,.55,fr.y)*(.5-k*.1);}
      float sheet=fbm3(vec2(a.x*3.+a.y*.8,a.y*.5)+vec2(uTime*.1,uTime*.5));gl_FragColor=vec4(mix(vec3(.80,.76,.71),vec3(.25,.23,.22),sheet*.7),(s*.34+smoothstep(.45,.9,sheet)*.2)*uStorm);`, {}, 1);
    return Object.assign(f, {
      cover: [0, 1], sway: [.5, .22], paper: () => false, focus: [.5, .42],
      path: [[0, 0, 5.5, .8, 1.5], [.3, 0, 5.2, .2, .4], [.55, 0, 5.2, 0, 0], [1, 0, 5.6, -2.6, -.3]], tallSide: [[0, .13], [.35, .17], [.55, .0], [.66, -.3], [.79, -.36], [.88, .06], [1, .1]],
      move(u, t) {
        uStorm.value = 1 - smooth(.3, .5, u); uBow.value = smooth(.47, .66, u); const d = 1 - smooth(.5, .74, u); uMove.value.set(d * 34, -d * 6 + Math.sin(d * 5) * 2.4, -d * 150); uSeen.value = smooth(.49, .54, u); f.rock = uStorm.value;
      },
      places: { water: { at: a(560, 712, 26), from: .16, to: .42, tall: { at: a(960, 735, 26) } }, ark: { at: a(1010, 560, 252), from: .24, to: .87 }, bow: { at: a(841, 88, 1400), from: .64, to: .87, tall: { at: a(590, 108, 1400), from: .58 } }, dove: { at: a(392, 395, 60), from: .7, to: .87 }, calm: { at: a(1120, 790, 16.5), from: .54, to: .87, tall: { at: a(840, 770, 16.5), from: .48 } } }
    });
  }

  function exodus() {
    const f = stage('exodus', 550), a = f.at, uOpen = num(), uRise = num(); Object.assign(f.u, { uOpen, uRise });
    f.back({ sky: 'sky', ground: 'sand', rows: [550, 546], drift: 50, above: `vec2 h=(q-vec2(1092.,500.))*vec2(1.,.62);c+=vec3(1.,.62,.22)*exp(-dot(h,h)*.0000135)*.30*uLit*(.9+.1*sin(uTime*2.3));`,
      floor: `g=mix(g,vec3(.93,.835,.725)*(1.-.14*brush(vec2(p.x*.5,p.z*1.2),.5)),smoothstep(941.,1050.,y));float gl=exp(-pow(abs(p.x-D*.254)*.05,2.))*smoothstep(20.,400.,D);g+=vec3(.12,.05,-.05)*gl*uLit;` });
    f.layer('pillar', { D: 1500, order: -1600, up: .7, rows: 4, reach: .4, warp: `vec2 fi=fire(v,1.)*vec2(.045,.04)*smoothstep(.02,.4,v.y);q+=fi;`, fs: `c.rgb+=vec3(1.,.82,.4)*pow(fbm3(v*vec2(14.,30.)+vec2(uTime*.3,-uTime*2.)),2.)*.7*smoothstep(.7,1.,a);a*=smoothstep(0.,.05,v.y)*smoothstep(1.32,.88,v.y)*uLit;tone=vec3(1.03);` });
    const wall = (n, side, foot, ext) => f.layer(n, { foot, ext, stretch: 1, cols: 90, rows: 14, order: -400 + side, def: 'uniform float uOpen,uRise;',
      vs: `float up=smoothstep(0.,1.,uRise*1.7-clamp(log(D/30.)*.22,0.,.7));p.x-=${side.toFixed(1)}*(1.-uOpen)*D*.20;p.y=mix(p.y*.5-.4,p.y,up);p.x+=${side.toFixed(1)}*sin(uTime*.7+D*.05+uv.y*3.)*D*.0035*uv.y;p.y+=sin(uTime*.9+D*.11)*D*.003*uv.y;`,
      warp: `vec2 fl=vec2(vn(vec2(v.x*40.,v.y*5.-uTime*.5))-.5,vn(vec2(v.x*30.+4.,v.y*4.-uTime*.6))-.5);q+=fl*vec2(.0045,.016)*smoothstep(0.,.2,v.y);`,
      fs: `float gd=goldOf(c.rgb);c.rgb+=vec3(1.,.8,.4)*gd*(spark(v,1.)*.9+.12*sin(uTime*1.7+v.x*20.))*uLit;float foam=smoothstep(.72,.9,min(c.r,c.b)+.04);c.rgb+=foam*.06*sin(uTime*2.+v.x*50.);a*=smoothstep(1.,.93,v.y+(vn(v*vec2(60.,24.))-.5)*.05);c.rgb*=mix(.72,1.,uLit);` });
    wall('wallL', -1, [[-1500, 812], [0, 690], [400, 668], [620, 642], [800, 606], [1000, 562], [1012, 559]], [1500, 0]); wall('wallR', 1, [[1140, 558], [1200, 606], [1300, 650], [1420, 690], [1672, 712], [3200, 812]], [0, 1500]);
    f.layer('people', { foot: [[360, 795], [600, 806], [760, 765], [860, 715], [960, 662], [1060, 615], [1112, 572]], cols: 70, order: -30, rows: 1,
      vs: `p.y+=abs(sin(uTime*2.4+floor(uv.x*22.)*1.7))*.035*uv.y;`, fs: `c.rgb*=mix(.7,1.,uLit);` });
    f.layer('rocks', { foot: [[1313, 806], [1480, 858], [1672, 866], [2300, 890]], ext: [0, 640], order: -17, gone: .16 });
    f.layer('bush', { D: 13, order: -13, ext: [420, 0], cols: 2, down: .3, near: 1, gone: .2, warp: `float hot=smoothstep(.2,.34,v.y);vec4 c0=texture2D(t,vec2(1.-abs(1.-mod(v.x,2.)),abs(v.y)));float fl=smoothstep(.3,.5,c0.r-c0.b)*step(.32,v.y);q+=fire(v,1.3)*vec2(.05,.045)*fl;`,
      fs: `if(v.y>.3)c=mix(c,c0,smoothstep(.25,.1,c0.r-c0.b)*c0.a);float gd=goldOf(c.rgb);c.rgb+=vec3(1.,.8,.4)*gd*pow(vn(v*vec2(26.,40.)+vec2(uTime*.4,-uTime*1.8)),3.)*.6;` });
    f.mist(500, 60, 60, 1, .5); f.mist(120, 10, 9, 2, .3);
    return Object.assign(f, {
      cover: [1, 2], sway: [.55, .25], paper: () => false, focus: [.62, .5],
      path: [[0, .6, 5.5, 2.6, .5], [.34, .3, 5.2, 1.2, .1], [.6, 0, 5, 0, 0], [.86, .6, 5.6, -6, .2], [1, 2.4, 7, -13, 1.6]], tallSide: [[0, .25], [.3, .25], [.42, -.52], [.56, -.52], [.68, -.12], [.8, .2], [1, .25]],
      move(u) { uOpen.value = smooth(.0, .2, u); uRise.value = smooth(.02, .34, u); f.u.uLit.value = .55 + .45 * smooth(.12, .4, u); },
      places: { bush: { at: a(245, 560, 13), from: .3, to: .7 }, wall: { at: a(520, 330, 47), from: .4, to: .87 }, dry: { at: a(1080, 720, 29), from: .46, to: .87 }, people: { at: a(565, 690, 20), from: .5, to: .84 }, pillar: { at: a(1100, 250, 1500), from: .34, to: .9 }, stones: { at: a(1580, 730, 17), from: .4, to: .72, tall: { at: a(975, 785, 21), from: .7, to: .86 } } }
    });
  }

  function temple() {
    const f = stage('temple', 640), a = f.at;
    const lit = `float gd=goldOf(c.rgb);c.rgb*=mix(.42,1.,uLit);c.rgb+=vec3(1.,.8,.42)*gd*(spark(v,.8)*.9+.05)*uLit;`;
    f.back({ ground: 'floor', rows: [0, 796], join: [0, 4], floor: `float gd=goldOf(g);g*=mix(.42,1.,uLit);g+=vec3(1.,.8,.42)*gd*(pow(vn(vec2(p.x*3.,p.z*2.)+vec2(uTime*.3,-uTime*.5)),3.)*1.2-.02)*uLit;`, above: 'c=vec3(.72,.66,.6);', ripple: 'uv+=(vec2(vn(p.xz*1.3+uTime*.25),vn(p.xz*1.7-uTime*.2))-.5)*vec2(.002,.01);' });
    f.layer('glory', { D: 46, order: -80, ext: [900, 900], up: .6, cols: 2, vs: `p.y=(p.y-(5.-(806.-640.)/1009.*46.))*.86;`, warp: `vec2 w=vec2(fbm3(v*vec2(4.,2.6)+vec2(uTime*.02,-uTime*.03)),fbm3(v*vec2(4.,2.6)+vec2(5.,-uTime*.035)))-.45;q+=w*vec2(.05,.07)*smoothstep(.1,.4,v.y);`,
      fs: `float gd=goldOf(c.rgb);c.rgb=mix(vec3(dot(c.rgb,vec3(.333)))*vec3(1.05,.98,.88),c.rgb,mix(.2,1.,uLit));c.rgb*=mix(.40,1.,uLit);vec2 h=(v-vec2(.5,.62))*vec2(1.5,1.);c.rgb+=vec3(1.,.82,.46)*(exp(-dot(h,h)*7.)*.22*uLit*uLit+gd*spark(v,1.)*.8*uLit);` });
    f.layer('wallL', { deep: [[-900, 21], [0, 27], [257, 35]], ext: [900, 0], up: .5, cols: 12, order: -36, fs: lit }); f.layer('wallR', { deep: [[1416, 35], [1672, 27], [2572, 21]], ext: [0, 900], up: .5, cols: 12, order: -36, fs: lit });
    f.layer('cherubL', { D: 30.7, fs: lit }); f.layer('cherubR', { D: 30.6, fs: lit }); f.layer('ark', { D: 26.8, fs: `float gd=1.;c.rgb*=mix(.5,1.04,uLit);c.rgb+=vec3(1.,.82,.45)*spark(v,.5)*uLit*.9;` });
    f.mist(41, 0, 9, 3, .75); f.mist(29, 6, 4.5, 6, .5); f.mist(20, -4, 2.4, 9, .4); f.rays(836, 250, 46, 'vec3(1.,.90,.68)', 1.5, 5, {}, .22, .28);
    return Object.assign(f, {
      cover: [2, 3], sway: [.45, .2], paper: () => true, focus: [.5, .5],
      path: [[0, 0, 5.5, 5, -.8], [.3, 0, 5.2, 2.6, -.3], [.6, 0, 5, 0, 0], [1, 0, 4.9, -10.5, .6]], tallSide: [[0, 0], [.36, 0], [.44, -.56], [.53, -.56], [.65, .42], [.75, .42], [.85, 0], [1, 0]],
      move(u) { f.u.uLit.value = .25 + .75 * smooth(.1, .5, u); },
      places: { covenant: { at: a(836, 760, 26.8), from: .3, to: .9 }, mercy: { at: a(836, 655, 27), from: .46, to: .9 }, glory: { at: a(836, 200, 44), from: .34, to: .84 }, palms: { at: a(66, 330, 28), from: .28, to: .68, tall: { at: a(135, 420, 30) } }, stones: { at: a(1400, 755, 30.6), from: .34, to: .8 }, wings: { at: a(330, 330, 30.7), from: .3, to: .82 } }
    });
  }

  function cross() {
    const f = stage('cross', 700), a = f.at, uOpen = num(); Object.assign(f.u, { uOpen });
    f.back({ rows: [0, 0], join: [-30, 60], def: 'uniform float uOpen;', above: `float n=fbm3(q*.004);c=mix(vec3(1.,.945,.83),vec3(1.,.975,.90),smoothstep(700.,100.,q.y+n*120.));c=mix(c*vec3(.30,.27,.25),c,uOpen);tone=vec3(1.);`, floor: `g=vec3(.99,.925,.815)*(1.-.10*brush(vec2(p.x*.06,p.z*.16),.5));g=mix(g*vec3(.30,.27,.25),g,uOpen);` });
    const dim = `float gd=goldOf(c.rgb)*step(c.b,.75);c.rgb=mix(c.rgb*c.rgb*.42,c.rgb,uLit);`;
    const half = (n, side, ext) => f.layer(n, { D: 1500, order: -1500 + side, ext, cols: 60, rows: 48, up: .7, def: 'uniform float uOpen;', vs: `float o=smoothstep(0.,1.,uOpen*1.9-(1.-uv.y)*.9);p.x-=${side.toFixed(1)}*(1.-o)*D*.104;`,
      warp: `q+=(vec2(fbm3(v*vec2(5.,3.5)+vec2(uTime*.02,0.)),fbm3(v*vec2(5.,3.5)+vec2(7.,uTime*.02)))-.45)*.018*smoothstep(${side < 0 ? '.98,.6' : '.02,.4'},v.x);float o=smoothstep(0.,1.,uOpen*1.9-(1.-v.y)*.9);`,
      fs: `float g0=goldOf(c.rgb)*smoothstep(.55,.7,c.r);c.rgb=mix(c.rgb,vec3(.16,.14,.13),g0*(1.-smoothstep(0.,.25,o)));c.rgb+=vec3(1.,.8,.4)*g0*(spark(v,1.4)*1.2+.1)*smoothstep(0.,.3,o);vec3 k=c.rgb*c.rgb*.62;c.rgb=mix(k,c.rgb,max(uLit*.9+.1*uLit,g0*o));` });
    half('skyL', -1, [1200, 0]); half('skyR', 1, [0, 1200]);
    f.layer('dimL', { D: 800, fs: dim }); f.layer('farL', { D: 640, ext: [1000, 0], cols: 2, fs: dim }); f.layer('farR', { D: 660, ext: [0, 1000], cols: 2, fs: dim }); f.layer('midL', { D: 340, ext: [700, 0], cols: 2, fs: dim }); f.layer('midR', { D: 330, ext: [0, 900], cols: 2, fs: dim });
    f.layer('hill', { D: 40, fs: `c.rgb=mix(c.rgb*c.rgb*.30,c.rgb,uLit);` });
    f.layer('nearL', { D: 15, ext: [500, 0], cols: 2, down: .5, near: 1, gone: .2, fs: `c.rgb=mix(c.rgb*c.rgb*.32,c.rgb,uLit);` }); f.layer('nearR', { D: 14.5, ext: [0, 700], cols: 2, down: .5, near: 1, gone: .2, fs: `c.rgb=mix(c.rgb*c.rgb*.32,c.rgb,uLit);` });
    f.mist(500, 0, 60, 1, .5); f.mist(230, 0, 22, 4, .5); f.mist(60, 0, 3.6, 7, .55); const uRay = num(); f.rays(960, -60, 1500, 'vec3(1.,.94,.82)', 2.2, 9, { uLit: uRay });
    return Object.assign(f, {
      cover: [3, 4], sway: [.7, .22], paper: () => false, focus: [.5, .55],
      path: [[0, 0, 5, 24, -2.4], [.3, 0, 5, 13, -1.2], [.62, 0, 5, 0, 0], [1, 0, 6.4, -14, 1.4]], tallSide: [[0, 0], [.46, 0], [.54, .24], [.58, .24], [.67, -.38], [.73, -.38], [.82, 0], [1, 0]],
      move(u) { uOpen.value = smooth(.24, .52, u); f.u.uLit.value = .2 + .8 * smooth(.3, .58, u); f.u.uTone.value.setScalar(mix(.35, 1, f.u.uLit.value)); uRay.value = smooth(.3, .6, u) * .9; },
      places: { cross: { at: a(818, 470, 40), from: .4, to: .9 }, torn: { at: a(985, 140, 1500), from: .5, to: .88 }, flowers: { at: a(297, 748, 15), from: .52, to: .82, tall: { at: a(390, 770, 15) } }, hill: { at: a(960, 735, 40), from: .56, to: .9 }, rocks: { at: a(1530, 800, 14.5), from: .52, to: .8, tall: { at: a(1210, 830, 14.5), from: .46 } } }
    });
  }

  function tomb() {
    const f = stage('tomb', 410), a = f.at, uDay = num(), uRoll = num(), uWalk = num(); Object.assign(f.u, { uDay, uRoll, uWalk });
    const day = `c.rgb=mix(c.rgb*c.rgb*vec3(.46,.45,.47),c.rgb,uDay);`;
    f.back({ sky: 'sky', ground: 'path', rows: [440, 410], join: [6, 26], def: 'uniform float uDay;', above: `{vec2 h=(q-vec2(610.,408.))*vec2(.42,1.);float l=length(h);c=mix(c*c*vec3(.34,.33,.35),c,uDay);c+=vec3(1.,.72,.30)*exp(-l*.017)*(.5-.28*uDay)*smoothstep(0.,.3,uDay+.12);}`,
      floor: `float gd=smoothstep(.03,.10,g.g*2.-g.b-g.r);g=mix(g,vec3(.84,.775,.70)*(.82+.2*g.g),gd*(1.-uLit));g+=vec3(1.,.82,.42)*gd*(pow(vn(vec2(p.x*7.,p.z*9.)+vec2(uTime*.4,-uTime*.5)),3.)*.9)*uLit;g=mix(g,vec3(.955,.89,.81)*(1.-.1*brush(p.xz*vec2(1.2,2.),.5)),smoothstep(935.,1010.,y));g=mix(g*g*vec3(.46,.45,.47),g,max(uDay,gd*uLit));` });
    f.layer('hill1', { D: 1200, ext: [900, 0], cols: 2, fs: day }); f.layer('hill2', { D: 600, fs: day }); f.layer('tree2', { D: 34, order: -60, fs: day }); f.layer('tree3', { D: 25.2, fs: day }); f.layer('tree1', { D: 19, ext: [420, 0], cols: 2, fs: day });
    f.layer('women', { D: 23.4, order: -24, vs: `p.x+=(uWalk-.5)*3.;p.z+=uWalk*1.6;p.y+=abs(sin(uTime*2.2+floor(uv.x*3.)*1.9))*.02;`, def: 'uniform float uWalk;', fs: day + 'a*=.95;' });
    f.layer('inside', { D: 17.5, order: -16, fs: `float up=smoothstep(0.,.5,v.y);c.rgb*=mix(.25,1.12,uLit);vec2 h=(v-vec2(.42,.36))*vec2(1.,1.2);c.rgb+=vec3(1.,.78,.36)*exp(-dot(h,h)*5.)*.42*uLit*(.93+.07*sin(uTime*1.3));` });
    f.layer('rock', { D: 14.8, ext: [0, 900], cols: 2, order: -14.8, fs: `float gd=goldOf(c.rgb);float d=max(uDay,gd*uLit);c.rgb=mix(c.rgb,c.rgb*vec3(.75,.72,.72),gd*(1.-uLit));c.rgb=mix(c.rgb*c.rgb*vec3(.46,.45,.47),c.rgb,d);c.rgb+=vec3(1.,.8,.4)*gd*spark(v,1.2)*uLit;` });
    f.layer('stone', { D: 14.6, order: -14.6, vs: `float sh=1.-uRoll;vec2 mid=vec2(9.12,-.2);p.xy=mid+(p.xy-mid)*vec2(1.+.2*sh,1.+.06*sh);p.x-=sh*3.5;`, def: 'uniform float uRoll;', warp: `vec2 e=(px-vec2(1437.,567.))/vec2(125.,190.);float l=length(e),an=(1.-uRoll)*-1.9;e=mat2(cos(an),sin(an),-sin(an),cos(an))*e;vec2 rp=vec2(1437.,567.)+e*vec2(125.,190.);vec3 face=texture2D(t,vec2((rp.x-uBox.x)/(uBox.z-uBox.x),1.-(rp.y-uBox.y)/(uBox.w-uBox.y))).rgb;`,
      fs: `vec4 rim=texture2D(t,vec2(v.x,(px.y-uBox.y)/(uBox.w-uBox.y)));float lw=smoothstep(600.,650.,px.y)*smoothstep(1440.,1490.,px.x)*smoothstep(1.,.8,uRoll);c=mix(c,rim,lw);a=mix(a,rim.a,lw);c.rgb=mix(c.rgb,face,smoothstep(.93,.66,l));float gd=goldOf(c.rgb);c.rgb=mix(c.rgb,c.rgb*vec3(.8,.78,.78),gd*(1.-uLit));c.rgb=mix(c.rgb*c.rgb*vec3(.5,.49,.5),c.rgb,max(uDay,gd*uLit));` });
    f.layer('olive', { D: 13.6, order: -13.6, ext: [0, 800], cols: 24, rows: 4, vs: `p.x+=sin(uTime*.8+p.x)*.03*(1.-uv.x);p.y+=sin(uTime*.6+p.x*.7)*.03*(1.-uv.x);`, fs: day });
    f.layer('nearL', { D: 10.2, ext: [420, 0], cols: 30, rows: 4, down: .16, near: 1, gone: .22, vs: `p.x+=sin(uTime*.9+p.x)*.03*max(uv.y-.3,0.);`, fs: day + 'a*=smoothstep(-.04,.15,v.y);' }); f.layer('nearR', { D: 10, ext: [0, 640], cols: 30, rows: 4, down: .12, near: 1, gone: .22, vs: `p.x+=sin(uTime*.9+p.x)*.03*max(uv.y-.3,0.);`, fs: day + 'a*=smoothstep(-.04,.15,v.y);' });
    f.mist(700, 0, 120, 1, .4); f.mist(60, -12, 5, 4, .4); f.rays(1210, 610, 17, 'vec3(1.,.84,.5)', 1.3, 8);
    return Object.assign(f, {
      cover: [4, 5], sway: [.32, .14], paper: s => s > .3, focus: [.44, .56],
      tallUp: -.16, path: [[0, -.3, 5.4, -.4, .4], [.4, -.1, 5.1, -.1, .1], [.62, 0, 5, 0, 0], [.86, 2.2, 4.4, -3.4, -.4], [1, 5.1, 3.6, -10.6, -1.6]], tallSide: [[0, -.2], [.18, -.2], [.32, .36], [.57, .36], [.65, -.42], [.73, -.42], [.84, .22], [1, 0]],
      move(u) { uDay.value = smooth(.02, .4, u); uRoll.value = smooth(.3, .54, u); uWalk.value = u; f.u.uLit.value = smooth(.34, .56, u); },
      places: { stone: { at: a(1460, 560, 14.6), from: .5, to: .8, tall: { at: a(1390, 560, 14.6), from: .44 } }, linens: { at: a(1140, 650, 17.5), from: .52, to: .9 }, women: { at: a(345, 600, 23.4), from: .3, to: .8 }, road: { at: a(545, 742, 15.4), from: .4, to: .8 }, garden: { at: a(1000, 150, 13.6), from: .5, to: .84 } }
    });
  }

  function city() {
    const f = stage('city', 578), a = f.at, shine = k => `float gd=goldOf(c.rgb);c.rgb+=vec3(1.,.84,.46)*gd*spark(v,${k.toFixed(1)})*uLit*.6;c.rgb=pow(c.rgb,vec3(1.35));c.rgb=mix(vec3(1.,.985,.94),c.rgb,mix(.35,1.,uLit));`;
    f.back({ sky: 'sky', ground: 'river', rows: [600, 590], join: [6, 20], above: `vec2 h=(q-vec2(836.,430.))*vec2(1.,.55);c=mix(vec3(1.,.985,.955),c,smoothstep(-20.,90.,q.y));c=mix(c,vec3(1.,.99,.95),exp(-dot(h,h)*.00004)*.5);`,
      ripple: 'uv+=(vec2(vn(p.xz*vec2(.5,1.1)+uTime*.3),vn(p.xz*vec2(.6,1.4)-uTime*.35))-.5)*vec2(.006,.012);',
      floor: `float gd=goldOf(g);g+=vec3(1.,.84,.46)*gd*(pow(vn(vec2(p.x*1.8,p.z*2.6)+vec2(uTime*.6,-uTime*.8)),3.)*1.1-.06);float r=brush(vec2(p.x*.22+sin(p.z*.05)*1.2,p.z*.55+uTime*.35),.60)*smoothstep(26.,6.,abs(p.x));g=mix(g,vec3(1.,.86,.50),r*.42*smoothstep(28.,70.,D));` });
    f.layer('highL', { D: 1000, order: -1000, fs: shine(1) }); f.layer('highR', { D: 1000, order: -1001, fs: shine(1) }); f.layer('tierL', { D: 480, order: -480, fs: shine(1.3) }); f.layer('tierR', { D: 480, order: -481, fs: shine(1.3) });
    f.layer('gateL', { D: 175, order: -175, fs: shine(1.4) }); f.layer('gateR', { D: 175, order: -176, fs: shine(1.4) });
    f.layer('people', { D: 128, order: -128, cols: 1, vs: `p.y+=abs(sin(uTime*2.+floor(uv.x*30.)*1.7))*.05;`, fs: 'c.rgb*=.8;' });
    f.layer('treeL', { D: 72, cols: 20, rows: 6, vs: `p.x+=sin(uTime*.8+p.x*.5)*.10*uv.y*uv.y;`, fs: shine(1.6) }); f.layer('treeR', { D: 72, cols: 20, rows: 6, order: -71, vs: `p.x+=sin(uTime*.8+p.x*.5)*.10*uv.y*uv.y;`, fs: shine(1.6) });
    f.layer('bankL', { foot: [[156, 745], [420, 738], [620, 705], [765, 664]], order: -48, gone: .3, fs: shine(1) }); f.layer('bankR', { foot: [[973, 664], [1100, 698], [1300, 724], [1599, 738]], order: -49, gone: .3, fs: shine(1) });
    f.layer('nearL', { D: 15, order: -15, cols: 24, rows: 4, down: .1, near: 1, ext: [420, 0], gone: .2, vs: `p.x+=sin(uTime*.9+p.x)*.05*uv.y*uv.y;`, fs: shine(1) }); f.layer('nearR', { D: 14.5, order: -14.5, cols: 24, rows: 4, down: .1, near: 1, ext: [0, 420], gone: .2, vs: `p.x+=sin(uTime*.9+p.x)*.05*uv.y*uv.y;`, fs: shine(1) });
    f.mist(800, 0, 160, 1, .5); f.mist(330, 0, 40, 3, .5); f.mist(150, 0, 8, 6, .35); f.rays(836, 430, 900, 'vec3(1.,.95,.80)', 1.6, 9, {}, .2, .16);
    return Object.assign(f, {
      cover: [5, 5], sway: [1, .3], paper: () => true, focus: [.5, .5],
      path: [[0, 0, 7, 16, 1.4], [.34, 0, 5.6, 4, .3], [.56, 0, 5, 0, 0], [.76, 0, 5.4, -26, -.2], [1, 0, 7.5, -150, -1.4]], tallSide: [[0, 0], [.34, 0], [.43, -.5], [.52, -.5], [.6, .5], [.68, .5], [.78, 0], [1, 0]],
      move(u) { f.u.uLit.value = smooth(.0, .32, u); },
      places: { tree: { at: a(300, 420, 72), from: .3, to: .76 }, fruit: { at: a(1385, 440, 72), from: .4, to: .76 }, light: { at: a(836, 250, 900), from: .3, to: .88 }, gates: { at: a(985, 470, 175), from: .42, to: .9 }, walls: { at: a(1120, 240, 480), from: .3, to: .86 }, people: { at: a(715, 590, 128), from: .46, to: .88 } }
    });
  }

  /* ---------- putting them in order ---------- */
  const ACTS = [flood, exodus, temple, cross, tomb, city].map((make, i) => ({ make, s0: 1 + i * LEN, act: null, state: 0 })), END = 1 + ACTS.length * LEN;
  function call(i) { // bring a scene in, once
    const x = ACTS[i]; if (!x || x.state) return x && x.done; x.state = 1; x.act = x.make(); return x.done = Promise.all(x.act.waits).then(() => kit.warm(x.act)).then(() => { x.state = 2; }).catch(e => { kit.fail(e); throw e; });
  }
  const curve = (P, u, k) => { let i = 0; const n = P.length - 1; while (i < n - 1 && u > P[i + 1][0]) i++; const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(n, i + 2)], h = p2[0] - p1[0], t = clamp((u - p1[0]) / h), t2 = t * t, t3 = t2 * t;
    const m = (a, b, c) => { const p = (b[k] - a[k]) / (b[0] - a[0] || 1), q = (c[k] - b[k]) / (c[0] - b[0] || 1); return a === b ? q * h : b === c ? p * h : p * q <= 0 ? 0 : 2 * p * q / (p + q) * h; };
    return (2 * t3 - 3 * t2 + 1) * p1[k] + (t3 - 2 * t2 + t) * m(p0, p1, p2) + (-2 * t3 + 3 * t2) * p2[k] + (t3 - t2) * m(p1, p2, p3); };
  return {
    END, LEN, ACTS, call,
    /* Set the scene for this moment. Returns the scene, its own time, where the eye is, and how far the picture is covered. */
    at(s, t, half) {
      const i = Math.min(ACTS.length - 1, Math.max(0, Math.floor((s - 1) / LEN + 1e-6))), x = ACTS[i], u = clamp((s - x.s0) / LEN); call(i); if (u > .35) call(i + 1); if (x.state < 2) return { i, u, ready: false };
      ACTS.forEach((y, j) => { if (y.act && Math.abs(j - i) > 1 && y.live) { y.live = 0; Object.values(y.act.pics).forEach(p => p.dispose()); } }); x.live = 1; // give the memory of far scenes back
      const f = x.act; f.move(u, t); const tall = half > .5, side = tall && kit.tall() ? curve(f.tallSide, u, 1) : 0, k = [1, 2, 3, 4].map(n => curve(f.path, u, n)); f.near.forEach(m => { m.position.set(k[2] > 0 ? k[0] * .6 : 0, 0, Math.max(0, k[2])); m.updateMatrixWorld(); });
      if (f.rock) { k[1] += Math.sin(t * .8) * .35 * f.rock; k[0] += Math.sin(t * .53) * .4 * f.rock; }
      const opening = u < .13, cov = opening ? 1 - u / .13 : clamp((u - .885) / .108);
      return { i, u, ready: true, act: f, eye: k, up: f.hero + k[3] * Math.PI / 180 + Math.max(0, half - PH / 2 / F) + (tall ? f.tallUp || 0 : 0), side, cover: { amount: cov, kind: f.cover[opening ? 0 : 1], opening: opening ? 1 : 0 } };
    }
  };
}
