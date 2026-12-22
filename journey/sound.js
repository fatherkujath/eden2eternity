/* Optional ambient sound for the journey, made in the browser: no audio files. Starts only when the visitor asks. */
export function createSound(ctx) {
  const out = ctx.createGain(), room = ctx.createConvolver(), wet = ctx.createGain(), t = () => ctx.currentTime;
  out.gain.value = 0; out.connect(ctx.destination); out.gain.setTargetAtTime(.5, t(), 1.2);
  const noise = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate), d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const hall = ctx.createBuffer(2, ctx.sampleRate * 3.5, ctx.sampleRate); for (let c = 0; c < 2; c++) { const h = hall.getChannelData(c); for (let i = 0; i < h.length; i++) h[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / h.length, 2.6); }
  room.buffer = hall; wet.gain.value = .55; room.connect(wet); wet.connect(out);
  const node = (level, ...chain) => { const g = ctx.createGain(); g.gain.value = 0; chain.reduce((a, b) => (a.connect(b), b)).connect(g); g.connect(out); g.connect(room); return { g: g.gain, to(v, k = .8) { g.gain.setTargetAtTime(v * level, t(), k); } }; };
  const filter = (type, f, q = .7) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
  const hiss = (level, ...f) => { const s = ctx.createBufferSource(); s.buffer = noise; s.loop = true; s.start(0, Math.random() * 3); return node(level, s, ...f); };
  const chord = (level, notes, cut) => { const lp = filter('lowpass', cut), sum = ctx.createGain(); sum.gain.value = 1 / notes.length; notes.forEach((f, i) => [-3, 4].forEach(c => { const o = ctx.createOscillator(); o.type = i % 2 ? 'sine' : 'triangle'; o.frequency.value = f; o.detune.value = c + i; const l = ctx.createOscillator(), a = ctx.createGain(), v = ctx.createGain(); l.frequency.value = .05 + Math.random() * .09; a.gain.value = .3; v.gain.value = .6; l.connect(a); a.connect(v.gain); o.connect(v); v.connect(sum); o.start(); l.start(); })); return node(level, sum, lp); };
  const deep = chord(.5, [55, 82.4], 180), light = chord(.34, [146.8, 220, 293.7, 440, 587.3], 1500), garden = chord(.26, [196, 246.9, 293.7, 392, 493.9], 1700), loss = chord(.34, [110, 130.8, 164.8, 220], 620);
  const sea = hiss(.16, filter('lowpass', 520)), stream = hiss(.05, filter('bandpass', 1700, .6)), wind = hiss(.1, filter('bandpass', 330, 1.4));
  let s = 0, k = -1, gen = 0, off = false; // k: which later scene, and how far through it
  const bump = (a, b, x) => Math.max(0, Math.min(1, (x - a) / .06, (b - x) / .06));
  const birds = setInterval(() => {
    if (off || !(s > .43 && s < .8 || k > 5.3 && k < 5.96) || gen < .9 || Math.random() < .45) return;
    let at = t() + Math.random() * .5; const base = 2100 + Math.random() * 1700, g = ctx.createGain(); g.gain.value = 0; g.connect(room); const o = ctx.createOscillator(); o.connect(g); o.start(at);
    for (let i = 0, n = 2 + Math.random() * 4 | 0; i < n; i++) { o.frequency.setValueAtTime(base * (1 + Math.random() * .2), at); o.frequency.exponentialRampToValueAtTime(base * (.8 + Math.random() * .5), at + .09); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.035, at + .02); g.gain.linearRampToValueAtTime(0, at + .1); at += .13 + Math.random() * .08; }
    o.stop(at + .1);
  }, 900);
  /* The scenes after Eden, by scene number: 0 Flood, 1 Exodus, 2 Temple, 3 Bethlehem, 4 Cross, 5 Empty Tomb, 6 New Jerusalem */
  function later() {
    const on = (a, b) => bump(a, b, k), peace = on(.5, 1.05);
    deep.to(Math.max(.4, on(2.95, 3.4) * .7, on(3.9, 4.6)));
    light.to(Math.max(peace * .6, on(1.3, 1.95) * .6, on(2.15, 3), Math.max(0, Math.min(1, (k - 3.12) / .35, (3.98 - k) / .1)) * .85, on(4.45, 5.05) * .7, on(5.35, 8)));
    garden.to(Math.max(on(5.1, 5.95) * .7, on(6, 8)));
    loss.to(Math.max(on(-1, .45), on(1, 1.35) * .5, on(3.95, 4.5)));
    sea.to(Math.max(on(-1, 1.95) * .8, on(1.2, 1.62) * 1.5) * (k < .45 ? 1.8 : 1)); stream.to(on(6.05, 8)); wind.to(Math.max(on(-1, .5) * 1.4, on(.9, 1.6) * 1.1, on(1.5, 1.9) * .7, on(2.95, 3.5) * .5, on(3.9, 4.6)));
  }
  return {
    set(a, b, c) { if (Math.abs(a - s) + Math.abs(b - gen) < .002) return; s = a; gen = b; k = c; const lit = Math.min(1, gen * 2);
      if (s > 1) { later(); return; }
      deep.to(1 - lit * .6); light.to(lit * Math.max(0, 1 - Math.max(0, s - .34) / .14)); garden.to(bump(.42, .86, s)); loss.to(Math.max(0, Math.min(1, (s - .8) / .08))); sea.to(Math.max(.25, lit) * Math.max(0, 1 - Math.max(0, s - .3) / .14)); stream.to(bump(.4, .78, s)); wind.to(bump(.24, .46, s) * .7 + Math.max(0, (s - .82) / .18)); },
    mute(v) { off = v; out.gain.setTargetAtTime(v ? 0 : .5, t(), .4); },
    stop() { clearInterval(birds); out.gain.setTargetAtTime(0, t(), .25); setTimeout(() => ctx.close(), 1200); }
  };
}
