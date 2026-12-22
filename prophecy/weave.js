/* From Eden to Eternity: the thread of prophecy.
   One long page inside its own scroller. Every promise in data/prophecy.js has a knot where it is spoken and another where it is kept,
   and a strand runs down the page between the two. The strands are drawn once, on canvases that sit in the page and scroll with it,
   so scrolling itself costs nothing: only the few pixels the thread has just grown by are drawn each frame. */

const W = window.WEAVE, BY = new Map(W.items.map(p => [p.id, p]));
const TAG = { begun: 'Begun', ahead: 'Still ahead', debated: 'Read in different ways' };
const INK = { // each strand on paper, and in the dark: [line, light along the middle]
  m: [['#b57b1d', '#efca74'], ['#dfa942', '#fff0bd']], i: [['#40586f'], ['#8fb0cf']], n: [['#7a6242'], ['#c4a87c']], l: [['#a83226'], ['#e2705f']]
};
const ease = t => t * t * (3 - 2 * t), clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- the thread down the page ---------- */
function createThread(scroller, doc, tip, { soft, still, onHead }) {
  const TH = 700, DPR = soft ? 1 : Math.min(2, Math.max(1, window.devicePixelRatio || 1));
  let width = 0, height = 0, vh = 0, points = [], zones = [], strands = [], knots = [], head = 0, lit = 0, hot = null, raf = 0, dead = false;
  const tiles = new Map(), spare = [];

  const middle = y => { // where the cord runs at this height, and how loosely it is wound
    let i = 1; while (i < points.length - 1 && points[i].y < y) i++;
    const a = points[i - 1], b = points[i], t = ease(clamp((y - a.y) / Math.max(1, b.y - a.y), 0, 1));
    return [a.x + (b.x - a.x) * t, a.a + (b.a - a.a) * t];
  };
  const at = (s, y) => {
    const [x, a] = middle(y); let v = x + Math.sin(y / s.turn + s.phase) * a * s.reach;
    const lead = Math.min(s.lead, (s.y2 - s.y1) / 2);
    if (y < s.y1 + lead) { const t = (y - s.y1) / lead; v = s.x1 + (v - s.x1) * (1 - (1 - t) * (1 - t)); }
    else if (y > s.y2 - lead) { const t = (s.y2 - y) / lead; v = s.x2 + (v - s.x2) * (1 - (1 - t) * (1 - t)); }
    return v;
  };

  function settle() { // on wide screens the two columns overlap in height, so the walk stays close-knit
    const wide = doc.clientWidth > 760;
    doc.querySelectorAll('.w-scene').forEach(sec => {
      const list = [...sec.querySelectorAll(':scope>.blk')], hs = list.map(el => el.offsetHeight), low = { L: 0, R: 0 }; let y = 0, end = 0;
      list.forEach((el, i) => {
        const side = el.matches('.C') ? '' : el.matches('.L') ? 'L' : 'R'; if (!wide || !i) { el.style.marginTop = ''; if (!i) { low[side || 'L'] = end = hs[0]; } return; }
        const top = side ? Math.max(low[side] + 70, y + Math.min(hs[i - 1] * .62, 330) + 30) : Math.max(low.L, low.R) + 200;
        el.style.marginTop = Math.round(top - end) + 'px'; y = top; end = top + hs[i]; if (side) low[side] = end; else low.L = low.R = end;
      });
      sec.style.setProperty('--over', wide ? Math.max(0, Math.round(Math.max(low.L, low.R) - end)) + 'px' : '0px'); // the other column may hang lower than the last block
    });
  }
  function measure() {
    settle();
    const o = doc.getBoundingClientRect(), box = el => { const r = el.getBoundingClientRect(); return { l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top, h: r.height }; };
    width = doc.clientWidth; height = doc.offsetHeight; vh = scroller.clientHeight;
    const phone = width <= 760, hero = box(doc.querySelector('.w-hero')), loom = box(doc.querySelector('.loom'));
    zones = [[0, hero.b + 170]];
    doc.querySelectorAll('.w-scene.dark').forEach(el => { const b = box(el), c = el.classList; zones.push([b.t + (c.contains('on') ? 0 : 140), b.b - (c.contains('to') ? 0 : 140)]); });
    zones.push([loom.t + 160, height]);
    const found = {};
    knots = [...doc.querySelectorAll('[data-knot]')].map(el => { const [id, end] = el.dataset.knot.split(':'), b = box(el); (found[id] = found[id] || {})[end] = { x: (b.l + b.r) / 2, y: (b.t + b.b) / 2 }; return { y: (b.t + b.b) / 2, el: el.closest('[data-row]'), id, end }; }).sort((a, b) => a.y - b.y);
    strands = W.items.filter(p => found[p.id] && found[p.id].from && found[p.id].to).map((p, i) => {
      const { from: a, to: b } = found[p.id], g = (i * .618034) % 1;
      return { id: p.id, s: p.s, x1: a.x, y1: a.y, x2: b.x, y2: b.y, phase: g * 6.283, turn: (phone ? 120 : 190) + g * 90, reach: .35 + .65 * ((i * .7548777) % 1), lead: phone ? 130 : 300, w: p.s === 'm' ? 1.7 : 1.25 };
    });
    const mid = width / 2, raw = [{ y: hero.b - (phone ? 74 : 96), x: mid }];
    doc.querySelectorAll('.w-art,.blk').forEach(el => {
      const b = box(el);
      if (el.matches('.w-art')) raw.push({ y: b.t + b.h * .6, x: phone ? 25 : width * +el.dataset.x, art: 1 });
      else if (el.matches('.C')) raw.push({ y: b.t - 70, x: mid, tight: 1 }, { y: b.b + 20, x: mid, tight: 1 });
      else { const x = phone ? 25 : el.matches('.L') ? b.r + 78 : b.l - 78, y = b.t + Math.min(70, b.h / 2); raw.push({ y, x }); }
    });
    raw.push({ y: loom.t + 250, x: mid, tight: 1 });
    points = raw.sort((a, b) => a.y - b.y).map(p => { const n = strands.filter(s => s.y1 < p.y && s.y2 > p.y).length; return { ...p, a: p.tight ? 2 : p.art && !phone ? 5 + 2.4 * Math.sqrt(n) : phone ? Math.min(15, 3 + 1.7 * Math.sqrt(n)) : Math.min(46, 6 + 5.2 * Math.sqrt(n)) }; });
    strands.unshift({ id: '', s: 'm', main: 1, x1: mid, y1: points[0].y, x2: mid, y2: loom.t + 250, phase: 0, turn: 260, reach: .22, lead: 200, w: phone ? 2.6 : 3.4 });
  }

  const darkAt = y => zones.some(z => y >= z[0] && y < z[1]), TURN = 80;
  function runs(y0, y1) { // split where the page turns from paper to night; the ink turns with it, over a short stretch
    const edges = zones.flat().filter(z => darkAt(z - 1) !== darkAt(z + 1)), cuts = [y0, ...edges.flatMap(z => [z - TURN, z + TURN]).filter(z => z > y0 && z < y1).sort((a, b) => a - b), y1];
    return cuts.slice(1).map((b, i) => { const m = (cuts[i] + b) / 2, turn = edges.find(z => Math.abs(z - m) < TURN); return [cuts[i], b, darkAt(m) ? 1 : 0, turn]; });
  }
  function draw(tile, y0, y1) { // the strands between two heights of the page
    y0 = Math.max(Math.floor(y0), tile.y); y1 = Math.min(Math.ceil(y1), tile.y + TH); if (y1 <= y0) return;
    const c = tile.c;
    for (const [a, b, dark, turn] of runs(y0, y1)) {
      const tint = (set, k) => { if (turn === undefined) return set[dark][k]; const g = c.createLinearGradient(0, turn - TURN, 0, turn + TURN), up = darkAt(turn - 1) ? 1 : 0; g.addColorStop(0, set[up][k]); g.addColorStop(1, set[1 - up][k]); return g; };
      c.save(); c.setTransform(DPR, 0, 0, DPR, -tile.x * DPR, -tile.y * DPR); c.beginPath(); c.rect(tile.x, a, tile.w, b - a); c.clip(); c.lineJoin = 'round';
      const stroke = s => {
        if (s.y1 >= b || s.y2 <= a) return;
        const from = Math.max(s.y1, a - 12), to = Math.min(s.y2, b + 12), line = tint(INK[s.s], 0), light = INK[s.s][dark][1] && tint(INK[s.s], 1), on = hot === s.id, step = 9;
        const path = new Path2D(); path.moveTo(at(s, from), from); for (let y = Math.ceil(from / step) * step; y < to; y += step) if (y > from) path.lineTo(at(s, y), y); path.lineTo(at(s, to), to);
        const pen = (w, col, al) => { c.lineWidth = w; c.strokeStyle = col; c.globalAlpha = al; c.stroke(path); }, dim = hot && !on ? .22 : 1;
        if (s.main || on) pen(on ? 11 : 10, line, .13 * dim);
        pen(on ? 3.4 : s.w, line, dim * (s.s === 'm' ? 1 : .9)); if (light) pen(on ? 1.3 : s.w * .4, light, dim * .95);
      };
      strands.slice(1).forEach(stroke); stroke(strands[0]); const h = hot && strands.find(s => s.id === hot); if (h) stroke(h);
      c.restore();
    }
  }
  function lay(i) { // put a canvas at this height, just wide enough for the threads that cross it
    const el = spare.pop() || Object.assign(document.createElement('canvas'), { className: 'w-tile', ariaHidden: 'true' }), y = i * TH; let l = width / 2, r = l;
    for (let h = y; h <= y + TH; h += 50) { const [x, a] = middle(h); l = Math.min(l, x - a); r = Math.max(r, x + a); }
    for (const k of strands) for (const [x, h] of [[k.x1, k.y1], [k.x2, k.y2]]) if (h > y - 320 && h < y + TH + 320) { l = Math.min(l, x); r = Math.max(r, x); }
    l = Math.max(0, Math.floor(l - 14)); r = Math.min(width, Math.ceil(r + 14));
    const w = r - l, h = Math.min(TH, height - y); el.width = w * DPR; el.height = h * DPR; el.style.cssText = `left:${l}px;top:${y}px;width:${w}px;height:${h}px`;
    const tile = { el, c: el.getContext('2d'), x: l, y, w }; doc.append(el); tiles.set(i, tile); draw(tile, y, Math.min(y + TH, head));
  }
  function show(fresh) {
    if (fresh) { for (const t of tiles.values()) { t.el.remove(); spare.push(t.el); } tiles.clear(); }
    const y = scroller.scrollTop, a = Math.max(0, Math.floor((y - 260) / TH)), b = Math.min(Math.ceil(height / TH) - 1, Math.floor((y + vh + 260) / TH));
    for (const [i, t] of tiles) if (i < a || i > b) { t.el.remove(); spare.push(t.el); tiles.delete(i); }
    for (let i = a; i <= b; i++) if (!tiles.has(i)) lay(i);
  }
  const goal = () => { const y = scroller.scrollTop; return y + vh >= height - 4 ? height : Math.floor(Math.min(height, y + vh * (y < vh * .4 ? .55 + .2 * y / (vh * .4) : .75))); };
  function light() {
    let n = 0; while (lit < knots.length && knots[lit].y <= head) { knots[lit].el.classList.add('lit'); lit++; n++; }
    if (n) onHead(knots.slice(0, lit));
  }
  function grow() {
    raf = 0; if (dead) return;
    const to = goal();
    if (to > head) {
      const was = head, gap = to - head; head = still || gap > 9000 || gap < 2 ? to : head + Math.ceil(gap * .16);
      for (const t of tiles.values()) draw(t, was, head);
      light(); if (head < to) raf = requestAnimationFrame(grow);
    }
    const end = strands[0].y2, y = clamp(head, strands[0].y1, end); tip.style.transform = `translate(${at(strands[0], y).toFixed(1)}px,${y.toFixed(1)}px)`;
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(grow); };
  const scrolled = () => { show(); wake(); };
  function layout() { if (dead) return; measure(); show(true); lit = 0; light(); wake(); }
  scroller.addEventListener('scroll', scrolled, { passive: true });
  let wait = 0; const ro = new ResizeObserver(() => { clearTimeout(wait); wait = setTimeout(() => { if (doc.clientWidth !== width || doc.offsetHeight !== height || scroller.clientHeight !== vh) layout(); }, 90); }); ro.observe(doc); ro.observe(scroller);
  layout();
  return {
    hold(id) { if (id === hot) return; hot = id; show(true); },
    knot: (id, end) => knots.find(k => k.id === id && k.end === end),
    stop() { dead = true; cancelAnimationFrame(raf); clearTimeout(wait); ro.disconnect(); scroller.removeEventListener('scroll', scrolled); }
  };
}

/* ---------- the whole Bible, chapter by chapter, with an arc from each promise to where it is kept ---------- */
function placeOn(ctx) {
  const start = []; let n = 0; ctx.CHAPTERS.forEach((c, i) => { start[i] = n; n += c; });
  const x = ref => { const r = ctx.parseRefs(ref)[0]; return (start[r.b] + r.c - .5) / n; };
  return { total: n, start: start.map(v => v / n), gap: start[39] / n, arcs: W.items.map(p => { // history outside the Bible sits between the Testaments, or just after Acts for words Jesus spoke
    const a = x(p.from[0]); return { p, a, b: p.to ? x(p.to[0]) : p.past ? start[a * n < start[39] ? 39 : 44] / n : 1, open: !p.to }; }) };
}
function createArcs(canvas, map, { still, soft, onDone, foot = 26, top = 16 }) {
  const c = canvas.getContext('2d'); let w = 0, h = 0, raf = 0, begun = 0, dead = false, seen = [], dim = null;
  const DPR = () => soft ? 1 : Math.min(2, window.devicePixelRatio || 1);
  const pad = () => Math.max(14, w * .03), X = f => pad() + f * (w - 2 * pad());
  const spot = (g, t) => { const a = X(g.a), b = X(g.b), r = (b - a) / 2, th = Math.PI * (1 - t), high = Math.min(h - foot - top, (h - foot - top) * Math.pow(Math.abs(b - a) / (w - 2 * pad()), .62)); return [a + r + Math.cos(th) * r, h - foot - Math.sin(th) * high]; };
  function arc(g, t0, t1, bold, faint) {
    const [line, light] = INK[g.p.s][1], n = Math.max(2, Math.ceil((t1 - t0) * 64)), path = new Path2D(); for (let i = 0; i <= n; i++) path[i ? 'lineTo' : 'moveTo'](...spot(g, t0 + (t1 - t0) * i / n));
    const pen = (lw, col, al) => { c.lineWidth = lw; c.strokeStyle = col; c.globalAlpha = al; c.stroke(path); }; c.setLineDash(g.open ? [3, 5] : []);
    if (bold) { pen(9, line, .22); pen(3, line, 1); if (light) pen(1.2, light, 1); } else { pen(g.p.id === 'gen-3-15' ? 2.4 : 1.25, line, faint ? .1 : g.p.s === 'm' ? .85 : .62); }
    c.setLineDash([]);
  }
  function base() {
    c.setTransform(DPR(), 0, 0, DPR(), 0, 0); c.clearRect(0, 0, w, h); c.globalAlpha = 1; c.fillStyle = '#e8b955'; c.fillRect(X(0), h - foot, X(1) - X(0), 2);
    c.fillStyle = '#f3e7cc'; map.start.forEach((s, i) => { c.globalAlpha = i === 39 ? 1 : .42; c.fillRect(X(s), h - foot + 2, 1, i === 39 ? 16 : 8); });
  }
  const live = () => map.arcs.filter(g => !dim || dim(g.p));
  function all(id) { base(); map.arcs.forEach(g => arc(g, 0, 1, false, (dim && !dim(g.p)) || !!id)); const g = id && map.arcs.find(v => v.p.id === id); if (g) { arc(g, 0, 1, true); for (const t of [0, 1]) { const [x, y] = spot(g, t); c.globalAlpha = 1; c.fillStyle = INK[g.p.s][1][0]; c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); } } }
  function size() { const r = canvas.getBoundingClientRect(); w = r.width; h = r.height; canvas.width = w * DPR(); canvas.height = h * DPR(); }
  function step(now) {
    if (dead) return; begun = begun || now; let busy = false;
    map.arcs.forEach((g, i) => { const t = ease(clamp((now - begun - i * 34) / 1500, 0, 1)), was = seen[i] || 0; if (t > was) { arc(g, was, t); seen[i] = t; } if (t < 1) busy = true; });
    if (busy) raf = requestAnimationFrame(step); else { raf = 0; all(); onDone && onDone(); }
  }
  return {
    X, play() { size(); if (still) { all(); onDone && onDone(); return; } base(); seen = []; begun = 0; raf = requestAnimationFrame(step); },
    show(id, f) { cancelAnimationFrame(raf); raf = 0; dim = f || null; if (!w) size(); all(id); }, resize(id) { cancelAnimationFrame(raf); raf = 0; size(); all(id); },
    close(px, py, reach = 22) { // the arcs within reach, nearest first, measured to the line itself and not only to points along it
      const found = []; if (!w || py > h - foot + reach) return found;
      for (const g of live()) {
        let [ax, ay] = spot(g, 0), d = reach;
        for (let i = 1; i <= 40; i++) { const [bx, by] = spot(g, i / 40), dx = bx - ax, dy = by - ay, k = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1); d = Math.min(d, Math.hypot(ax + k * dx - px, ay + k * dy - py)); ax = bx; ay = by; }
        if (d < reach) found.push([d, g.p]);
      }
      return found.sort((m, n) => m[0] - n[0]);
    },
    near(px, py, reach) { const g = this.close(px, py, reach)[0]; return g ? g[1] : null; },
    stop() { dead = true; cancelAnimationFrame(raf); }
  };
}

/* ---------- the page ---------- */
export function createWeave(ctx) {
  const { React, html, emit, byId, asset, still, soft } = ctx, { useState, useEffect, useRef, useMemo } = React;
  const map = placeOn(ctx), ART_X = { road: .592, oaks: .5, exodus: .655, temple: .5, peaks: .5, waters: .5, homeward: .55, bethlehem: .606, galilee: .51, cross: .555, tomb: .5, horizon: .5, city: .5 };
  const kept = p => p.to ? p.to[0] : null;
  const seat = p => p.at === 'eden' ? 0 : W.scenes.findIndex(s => s.id === p.at);
  const say = t => { // the outer quotation marks are ours, so the ones inside step down a level
    if (t[0] === '“') return t; if (!t.includes('“')) return '“' + t + '”';
    const open = []; return '“' + [...t].map((ch, i) => ch === '“' ? (open.push(2), '‘') : ch === '‘' ? (open.push(1), '“') : ch === '”' ? (open.pop(), '’') : ch === '’' && open[open.length - 1] === 1 && !/[a-z]/i.test(t[i + 1] || ' ') ? (open.pop(), '”') : ch).join('') + '”';
  };
  const Quote = ({ v }) => html`<blockquote>${say(v[1])}<cite>${v[0]}</cite></blockquote>`;

  function Big({ p, side, open, follow, hold }) {
    return html`<article className=${'blk ' + side + ' big k-' + p.s} data-row="" id=${'w-' + p.id} onPointerEnter=${e => e.pointerType === 'mouse' && hold(p.id)} onPointerLeave=${() => hold(null)}>
      <i className="knot" data-knot=${p.id + ':from'}></i><span className="kicker">${W.strands[p.s][0]}</span><h3>${p.name}</h3><${Quote} v=${p.from}/><p>${p.say}</p>
      <div className="w-go"><button className="gold" onClick=${() => follow(p.id)}>${p.st === 'ahead' ? 'Follow it to ' : p.st === 'begun' ? 'Follow it to where it begins: ' : 'Follow it to where it’s kept: '}${kept(p)}</button><button onClick=${() => open(p.id)}>Read both</button></div></article>`;
  }
  function Told({ list, side, label, open, hold }) { // promises spoken here, in short
    return html`<div className=${'blk ' + side}><h3 className="w-label">${label}</h3>${list.map(p => html`<div className=${'w-row k-' + p.s} key=${p.id} data-row="" id=${'w-' + p.id}><i className="knot" data-knot=${p.id + ':from'}></i>
      <button onClick=${() => open(p.id)} onPointerEnter=${e => e.pointerType === 'mouse' && hold(p.id)} onPointerLeave=${() => hold(null)}><b>${p.name}</b><small>${p.from[0]}${p.how === 'shown' ? ' · A picture that points ahead' : ''}${TAG[p.st] ? html`<span className="tag">${TAG[p.st]}</span>` : null}</small></button></div>`)}</div>`;
  }
  function Kept({ list, side, open, hold }) { // threads tied off here
    return html`<div className=${'blk ' + side}>${list.map(p => html`<div className=${'w-row k-' + p.s} key=${p.id} data-row="" id=${'k-' + p.id}><i className="knot" data-knot=${p.id + ':to'}></i>
      <button onClick=${() => open(p.id)} onPointerEnter=${e => e.pointerType === 'mouse' && hold(p.id)} onPointerLeave=${() => hold(null)}><b>${p.name}</b>
        ${p.past ? html`<q>${p.past[0]}</q><small>Kept in history</small>` : html`<q>${say(p.to[1])}</q><small>${p.to[0]}</small>`}
        <small>Promised in ${p.from[0]}${TAG[p.st] ? html`<span className="tag">${TAG[p.st]}</span>` : null}</small></button></div>`)}</div>`;
  }
  function Debated({ p, side, open, hold }) {
    return html`<article className=${'blk ' + side + ' big k-' + p.s} data-row="" id=${'k-' + p.id}><i className="knot" data-knot=${p.id + ':to'}></i>
      <span className="kicker">${W.strands[p.s][0]}</span><h3>${p.name}</h3><${Quote} v=${p.from}/><p>${p.say}</p>
      <details open=${true}><summary>${['', '', 'Two', 'Three'][p.views.length]} ways Christians read this</summary><div className="views">${p.views.map(v => html`<div className="view" key=${v[0]}><b>${v[0]}</b><span>${v[1]}</span></div>`)}</div></details>
      <div className="unity"><h6>What we share</h6><p>${p.unity}</p></div>
      ${p.q && html`<div className="w-go"><button onClick=${() => emit('openCard', p.q)}>${byId.get(p.q).q}</button></div>`}</article>`;
  }

  /* Blocks step from side to side down the page, and the cord swings across between them. */
  function sceneBlocks(s, tools) {
    let right = true; const side = () => { right = !right; return right ? 'R' : 'L'; }, out = [], put = (T, props, key) => out.push(html`<${T} key=${key} side=${side()} ...${tools} ...${props}/>`);
    const chunk = (a, n) => { const parts = Math.ceil(a.length / n), size = Math.ceil(a.length / Math.max(1, parts)); return Array.from({ length: parts }, (_, i) => a.slice(i * size, i * size + size)); };
    const first = side();
    out.push(html`<div className=${'blk w-head ' + first} key="head"><span className="kicker">${s.name} · ${s.when}</span><h2>${s.title}</h2><p>${s.lead}</p></div>`);
    let ends = W.items.filter(p => p.end === s.id); if (s.id === 'cross') ends = [...ends.filter(p => p.id !== 'gen-3-15'), BY.get('gen-3-15')];
    if (s.id === 'waiting') { ends.forEach(p => put(Debated, { p }, 'd' + p.id)); return out; }
    chunk(ends, 3).forEach((list, i) => put(Kept, { list }, 'k' + i));
    W.items.filter(p => p.at === s.id && p.big).forEach(p => put(Big, { p }, 'b' + p.id));
    const small = W.items.filter(p => p.at === s.id && !p.big), few = small.length < 6;
    for (const [label, test] of few ? [['Also spoken here', () => true]] : [['Also about the Messiah', p => p.s === 'm'], ['To Israel', p => p.s === 'i'], ['To the nations', p => p.s === 'n'], ['About the last days', p => p.s === 'l']]) chunk(small.filter(test), 5).forEach((list, i) => put(Told, { list, label: i ? label + ', continued' : label }, label + i));
    return out;
  }

  function Panel({ p, beside, open, close, follow }) {
    const ref = useRef(); useEffect(() => { const d = ref.current; d.showModal(); d.focus(); d.scrollTop = 0; return () => d.close(); }, [p]);
    const read = ref => { emit('read', ctx.fromRef(ref)); };
    return html`<dialog className=${'place w-panel k-' + p.s} ref=${ref} tabIndex="-1" data-lenis-prevent="true" aria-labelledby="w-title" onCancel=${e => { e.preventDefault(); close(); }} onClick=${e => { if (e.target === ref.current) close(); }}><div className="place-in">
      <button className="x" onClick=${close} aria-label="Close">×</button><span className="kicker">${W.strands[p.s][0]} · ${p.how === 'shown' ? 'A picture that points ahead' : p.how === 'debated' ? 'Read in different ways' : 'Foretold'}</span><h2 id="w-title">${p.name}</h2>
      <div className="w-span" aria-hidden="true"><svg viewBox="0 0 100 40" preserveAspectRatio="none"><path className=${p.to && p.st !== 'ahead' || p.past ? '' : 'open'} d="M1 40A49 38 0 0 1 99 40"/></svg><i></i><i className=${p.st === 'kept' ? '' : 'open'}></i></div>
      <div className="w-both"><div className="pair"><h3>${p.how === 'shown' ? 'The picture' : 'The prophecy'}</h3><${Quote} v=${p.from}/></div>
      <div className="pair">${p.to ? html`<h3>${{ kept: 'The fulfillment', begun: 'Fulfillment begun, and still growing', ahead: 'Not fulfilled yet. Where it leads' }[p.st]}</h3><${Quote} v=${p.to}/>`
        : p.past ? html`<h3>Fulfilled in history</h3><p className="say">${p.past[0]} <a href=${p.past[2]} target="_blank" rel="noopener">${p.past[1]}</a></p>`
        : html`<h3>How Christians read the fulfillment</h3><div className="views">${p.views.map(v => html`<div className="view" key=${v[0]}><b>${v[0]}</b><span>${v[1]}</span></div>`)}</div>`}</div></div>
      <p className="say">${p.say}</p>
      ${p.views && html`<div className="unity"><h6>What we share</h6><p>${p.unity}</p></div>`}
      ${!p.views && html`<p className="facts">From promise to answer: ${p.gap}.</p>`}
      <div className="place-go" style=${{ marginTop: 20 }}><button className="btn gold" onClick=${() => follow(p.id)}>Follow this thread</button><button className="btn" onClick=${() => read(p.from[0])}>Read ${p.from[0].split(':')[0]}</button>${p.to && html`<button className="btn" onClick=${() => read(p.to[0])}>Read ${p.to[0].split(':')[0]}</button>`}</div>
      ${p.q && html`<div className="place-list"><button className="qlink" onClick=${() => emit('openCard', p.q)}>${byId.get(p.q).q}</button></div>`}
      ${beside.length > 0 && html`<div className="w-beside"><h3>Arcs right beside this one</h3>${beside.map(b => html`<button key=${b.id} onClick=${() => open(b.id, [p, ...beside.filter(x => x !== b)])}>${b.name}<small>${b.from[0]}</small></button>`)}</div>`}
    </div></dialog>`;
  }

  function Loom({ open }) {
    const cv = useRef(), box = useRef(), arcs = useRef(), [off, setOff] = useState([]), [pick, setPick] = useState(null), now = useRef({}); now.current = { off, pick };
    const paint = (id = now.current.pick) => arcs.current.show(id, now.current.off.length ? p => !now.current.off.includes(p.s) : null);
    useEffect(() => {
      const a = arcs.current = createArcs(cv.current, map, { still, soft }); let played = false;
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !played) { played = true; a.play(); io.disconnect(); } }, { threshold: .35 }); io.observe(cv.current);
      let W0 = cv.current.clientWidth; const ro = new ResizeObserver(() => { if (cv.current && cv.current.clientWidth !== W0) { W0 = cv.current.clientWidth; if (played) a.resize(now.current.pick); } }); ro.observe(cv.current);
      return () => { io.disconnect(); ro.disconnect(); a.stop(); };
    }, []);
    const first = useRef(true); useEffect(() => { if (first.current) { first.current = false; return; } paint(pick); }, [pick, off]);
    const hit = e => { const r = cv.current.getBoundingClientRect(); return arcs.current.near(e.clientX - r.left, e.clientY - r.top); }, p = pick && BY.get(pick);
    const names = [['Genesis', 0], ['Psalms', 18], ['Isaiah', 22], ['Matthew', 39], ['Revelation', 65]];
    return html`<section className="loom" id="w-loom"><div className="wrap"><span className="kicker">The whole thread</span><h2>Now step back and see the whole Bible</h2>
      <p className="lead">The gold line along the bottom is all 1,189 chapters, from Genesis to Revelation. Every arc runs from a promise to its answer. Dashed arcs are kept in history outside the Bible, or still open.</p>
      <div className="chips" role="group" aria-label="Show or hide strands">${Object.entries(W.strands).map(([k, [name, what]]) => html`<button key=${k} className=${'chip k-' + k} title=${what} aria-pressed=${!off.includes(k)} onClick=${() => { setPick(null); setOff(o => o.includes(k) ? o.filter(x => x !== k) : [...o, k]); }}><i></i>${name}</button>`)}</div></div>
      <div className="w-in" ref=${box}><div className="w-weft"><canvas ref=${cv} role="img" aria-label=${W.items.length + ' arcs across the Bible, each from a promise to where it is kept. The same list is below.'} onPointerMove=${e => { if (e.pointerType === 'mouse') { const g = hit(e); if (g && g.id !== pick) setPick(g.id); } }} onClick=${e => { const g = hit(e); if (g) { setPick(g.id); if (e.nativeEvent.pointerType === 'mouse') open(g.id); } }}></canvas></div>
        <div className="w-books" aria-hidden="true">${names.map(([n, b]) => html`<span key=${n} style=${{ left: (3 + (b === 65 ? 1 : map.start[b]) * 94) + '%' }}>${n}</span>`)}</div></div>
      <div className="wrap" style=${{ paddingTop: 0 }}><div className="w-told" aria-live="polite">${p ? html`<div><b>${p.name}</b><span>${p.from[0]} → ${p.to ? p.to[0] : p.past ? 'kept in history' : 'read in different ways'} · ${p.gap}</span></div><button className="btn" onClick=${() => open(p.id)}>Read both</button>` : html`<span>Touch any arc to see the promise it carries.</span>`}</div>
      <details><summary>All ${W.items.length} threads, in Bible order</summary><div className="w-all">${[...map.arcs].sort((a, b) => a.a - b.a).map(({ p }) => html`<button key=${p.id} className=${'k-' + p.s} onClick=${() => { setPick(p.id); open(p.id); }}><i></i>${p.name}<small>${p.from[0]}</small></button>`)}</div></details>
      <p className="w-note">Scripture is taken from the New King James Version®, © 1982 by Thomas Nelson. The full notice is under “About this study.” Dates and gaps are approximate.</p></div></section>`;
  }

  function Hero({ open }) { // the first view of the whole Bible: every arc can be chosen
    const cv = useRef(), tag = useRef(), arcs = useRef(), ready = useRef(false), lit = useRef(null), [near, setNear] = useState(null);
    useEffect(() => {
      const el = cv.current, a = arcs.current = createArcs(el, map, { still, soft, foot: Math.round(el.clientHeight * .53), top: 70, onDone: () => { ready.current = true; } }); a.play();
      let hw = innerWidth; const size = () => { if (innerWidth !== hw) { hw = innerWidth; ready.current = true; a.resize(lit.current); } }; addEventListener('resize', size);
      return () => { a.stop(); removeEventListener('resize', size); };
    }, []);
    const at = e => { const r = cv.current.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top, r.width]; };
    const light = p => { const id = p ? p.id : null; if (id === lit.current) return; lit.current = id; setNear(p); arcs.current.show(id); };
    const move = e => {
      if (e.pointerType !== 'mouse' || !ready.current) return; const [x, y, w] = at(e); light(arcs.current.near(x, y));
      tag.current.style.transform = `translate(${clamp(x, 150, w - 150)}px,${y}px) translate(-50%,${y < 150 ? '26px' : 'calc(-100% - 18px)'})`;
    };
    const choose = e => { const [x, y] = at(e), mouse = e.nativeEvent.pointerType === 'mouse', found = arcs.current.close(x, y, mouse ? 22 : 30); if (!found.length) return;
      const [d, p] = found[0]; ready.current = true; light(p); open(p.id, found.slice(1).filter(f => f[0] < d + (mouse ? 6 : 14)).slice(0, 4).map(f => f[1])); };
    return html`<header className="w-hero" id="w-hero"><canvas ref=${cv} className=${near ? 'on' : ''} aria-hidden="true" onPointerMove=${move} onPointerLeave=${e => { if (e.pointerType === 'mouse' && ready.current) light(null); }} onClick=${choose}></canvas>
      <div className=${'w-tag' + (near ? ' on' : '')} ref=${tag} aria-hidden="true">${near && html`<b>${near.name}</b><span>${near.from[0]} → ${near.to ? near.to[0] : near.past ? 'kept in history' : 'read in different ways'}</span>`}</div>
      <div className="w-in"><h1>One thread runs through the whole Bible</h1><p>It starts with a promise in a ruined garden and ends in a city with open gates. Choose any arc to see a prophecy beside its fulfillment, or scroll to follow the thread from the beginning.</p></div></header>`;
  }

  return function Weave({ start, close }) {
    const scroller = useRef(), doc = useRef(), tip = useRef(), thread = useRef(), glide = useRef(0), held = useRef(null);
    const [[openId, beside], setOpen] = useState([null, []]), open = useRef((id, near = []) => setOpen([id, near])).current, [from, setFrom] = useState(null), [count, setCount] = useState([0, 0]), [scene, setScene] = useState('');
    const stop = () => { cancelAnimationFrame(glide.current); glide.current = 0; };
    const glideTo = (y, then) => {
      const el = scroller.current, a = el.scrollTop, d = Math.round(clamp(y, 0, el.scrollHeight - el.clientHeight)) - a; stop();
      if (still || Math.abs(d) < 4) { el.scrollTop = a + d; then && then(); return; }
      const ms = clamp(700 + Math.abs(d) * .16, 900, 3600); let t0 = 0;
      const go = t => { t0 = t0 || t; const k = clamp((t - t0) / ms, 0, 1), e = k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2; el.scrollTop = a + d * e; if (k < 1) glide.current = requestAnimationFrame(go); else { glide.current = 0; then && then(); } };
      glide.current = requestAnimationFrame(go);
    };
    const topOf = el => el.getBoundingClientRect().top - scroller.current.getBoundingClientRect().top + scroller.current.scrollTop;
    const aim = (el, then) => { const h = el.offsetHeight, vh = scroller.current.clientHeight; glideTo(topOf(el) - Math.max(90, (vh - h) * .42), () => { el.classList.remove('found'); void el.offsetWidth; el.classList.add('found'); then && then(); }); };
    const tools = useMemo(() => {
      const hold = id => { if (!glide.current && !held.current) thread.current && thread.current.hold(id); };
      const follow = id => { open(null); const el = document.getElementById('k-' + id); if (!el) return; held.current = id; thread.current.hold(id); setFrom(id); aim(el, () => setTimeout(() => { if (held.current === id) { held.current = null; thread.current && thread.current.hold(null); } }, 2600)); };
      return { open, hold, follow };
    }, []);
    const goBack = () => { const id = from; setFrom(null); held.current = null; thread.current.hold(null); aim(document.getElementById('w-' + id)); };

    useEffect(() => {
      const el = scroller.current, t = thread.current = createThread(el, doc.current, tip.current, { soft, still, onHead: past => { const heard = past.filter(k => k.end === 'from').length, done = past.filter(k => k.end === 'to' && BY.get(k.id).st === 'kept').length; setCount([heard, done]); } });
      const hand = () => { stop(); if (held.current) { held.current = null; t.hold(null); } }; ['wheel', 'touchstart', 'keydown'].forEach(n => el.addEventListener(n, hand, { passive: true }));
      const secs = [...el.querySelectorAll('.w-scene,.w-hero,.loom')], io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setScene(e.target.id); }), { root: el, rootMargin: '-8% 0px -88% 0px' }); secs.forEach(s => io.observe(s));
      el.focus({ preventScroll: true });
      if (start && BY.has(start)) { const row = document.getElementById('w-' + start); if (row) requestAnimationFrame(() => { el.scrollTop = topOf(row) - el.clientHeight * .3; }); }
      else if (start === 'rev-22') requestAnimationFrame(() => { el.scrollTop = topOf(document.getElementById('w-city')); });
      const key = e => { if (e.key === 'Escape' && !document.querySelector('dialog[open]')) close(); }; addEventListener('keydown', key);
      return () => { stop(); t.stop(); io.disconnect(); removeEventListener('keydown', key); };
    }, []);
    const body = useMemo(() => W.scenes.map((s, i) => { const on = i && W.scenes[i - 1].dark, to = W.scenes[i + 1] && W.scenes[i + 1].dark;
      return html`<section key=${s.id} id=${'w-' + s.id} className=${'w-scene s-' + s.id + (s.dark ? ' dark' + (on ? ' on' : '') + (to ? ' to' : '') : '') + (i ? '' : ' first')} aria-label=${s.name}><div className="w-bg"></div>
        ${s.art && html`<img className="w-art" data-x=${ART_X[s.art]} style=${{ objectPosition: (ART_X[s.art] * 100) + '% 50%' }} src=${asset('prophecy/art/' + s.art + '.webp')} width="1500" height="844" loading=${i < 2 ? 'eager' : 'lazy'} decoding="async" alt=""/>`}
        ${sceneBlocks(s, tools)}
        ${s.id === 'waiting' && html`<div className="blk C w-common"><h2>${W.common.title}</h2><ul>${W.common.lines.map(l => html`<li key=${l}>${l}</li>`)}</ul><blockquote>“${W.common.close[0]}”<cite>${W.common.close[1]}</cite></blockquote><blockquote>“${W.common.verse[0]}”<cite>${W.common.verse[1]}</cite></blockquote></div>`}
        ${s.id === 'city' && html`<div className="blk C w-last"><blockquote>“${W.last.from[0]}”<cite>${W.last.from[1]}</cite></blockquote><p>${W.last.reply}</p></div>`}</section>`; }), []);
    const s = W.scenes.find(x => 'w-' + x.id === scene), night = !s || s.dark;
    return html`<div className="weave" role="region" aria-label="The thread of prophecy">
      <div className="w-scroll" ref=${scroller} tabIndex="0" data-lenis-prevent="true"><div className="w-doc" ref=${doc}><div className="w-tip" ref=${tip} aria-hidden="true"></div>
        <${Hero} open=${open}/>
        ${body}<${Loom} open=${open}/></div></div>
      <div className=${'w-chrome' + (night ? '' : ' paper')}><div className="w-bar"><strong>${scene === 'w-hero' ? 'Prophecy' : ''}</strong><span className="w-count">${count[0]} heard · ${count[1]} kept</span><button className=${scene === 'w-hero' ? '' : 'later'} onClick=${() => aim(document.getElementById('w-loom'))}>See it whole</button><button onClick=${close}>Close ×</button></div>
        <nav className="scenes" aria-label="Scenes"><ol>${W.scenes.map(x => html`<li key=${x.id}><button aria-current=${scene === 'w-' + x.id ? 'step' : null} onClick=${() => glideTo(topOf(document.getElementById('w-' + x.id)) + (x.dark ? 120 : 0))}><b>${x.name}</b><i></i></button></li>`)}</ol></nav>
        ${from && html`<button className="w-back" onClick=${goBack}>← Back to ${BY.get(from).from[0]}</button>`}</div>
      ${openId && html`<${Panel} key=${openId} p=${BY.get(openId)} beside=${beside} open=${open} close=${() => open(null)} follow=${tools.follow}/>`}
    </div>`;
  };
}
