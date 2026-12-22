/* From Eden to Eternity — app (React 18 + htm, GSAP + ScrollTrigger, Lenis).
   Motion components (SplitText, ShinyText, Dock)
   are adapted from React Bits (reactbits.dev, MIT + Commons Clause) to plain React + GSAP. */
(function () {
  const rootEl = document.getElementById('root');
  if (!window.React || !window.ReactDOM || !window.htm) {
    rootEl.querySelector('.loading') && (rootEl.querySelector('.loading').textContent = 'The study could not load its libraries. Check your connection and reload.');
    return;
  }
  const { useState, useEffect, useRef, useMemo } = React;
  const html = htm.bind(React.createElement);
  const Q = (window.QUESTIONS || []).slice();
  const M = window.MAPDATA;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = window.gsap, ST = window.ScrollTrigger;
  if (G && ST) G.registerPlugin(ST);
  const motion = !!G && !reduce;

  const TOPICS = [
    { id: 'first', name: 'Common questions', blurb: 'Questions many readers ask as they work through the Bible, answered from the Word itself.' },
    { id: 'believe', name: 'Reasons to believe', blurb: 'Honest questions from skeptics and seekers about God, Jesus, the resurrection and the church, answered with evidence and Scripture.' },
    { id: 'history', name: 'Bible history and context', blurb: 'Who wrote it, where it happened, and how the story fits the real world of the ancient Near East.' },
    { id: 'gospels', name: 'The Gospels and Jesus’ life', blurb: 'Follow Jesus from Bethlehem to the empty tomb through the accounts of Matthew, Mark, Luke and John.' },
    { id: 'doctrine', name: 'Doctrine and theology', blurb: 'What Scripture teaches about God, salvation and our life together in Christ.' },
    { id: 'hard', name: 'Hard passages', blurb: 'Read difficult verses in context and see how other passages help us understand them.' },
    { id: 'spirit', name: 'The Holy Spirit and His gifts', blurb: 'Who the Spirit is, what He gives, and how the church walks in His power with order and love.' },
    { id: 'end', name: 'End times and prophecy', blurb: 'What Scripture says about Christ\u2019s return, the rapture, the millennium and Israel, and where faithful believers read it differently.' },
    { id: 'reliable', name: 'Can we trust the Bible?', blurb: 'How we got the Bible, how it was preserved, and what history and archaeology have shown.' }
  ];
  const TNAME = Object.fromEntries(TOPICS.map(t => [t.id, t.name]));
  const BOOKS = (window.BK || []).map(b => b[0]);
  const bookIdx = b => { const i = BOOKS.indexOf(b); return i < 0 ? 999 : i; };
  const plain = s => String(s || '').replace(/<[^>]+>/g, '');
  const DATED = ['history','gospels','hard'];
  const when = q => DATED.includes(q.topic) ? ' · ' + yr(q.year) : '';
  const yr = y => { const r = Math.round(y); return r <= 0 ? `c. ${-r} BC` : r < 1000 ? `c. AD ${r}` : `${r}`; };
  const PL = M ? Object.fromEntries(M.places.map(p => [p.id, p])) : {};
  const qByPlace = {};
  Q.forEach(q => (q.places || []).forEach(p => (qByPlace[p] = qByPlace[p] || []).push(q)));

  /* --------- tiny event bus --------- */
  const bus = new EventTarget();
  const emit = (n, d) => bus.dispatchEvent(new CustomEvent(n, { detail: d }));
  const on = (n, f) => { const h = e => f(e.detail); bus.addEventListener(n, h); return () => bus.removeEventListener(n, h); };

  const scrollToEl = (el, offset = -20, dur) => {
    if (!el) return;
    // The journey is very tall. Cross it in one step rather than rushing the whole world past.
    const end = document.getElementById('ask')?.offsetTop || 0, to = window.scrollY + el.getBoundingClientRect().top + offset;
    if (to > end + 50 && window.scrollY < end - innerHeight) { window.lenisI ? window.lenisI.scrollTo(to, { immediate: true, force: true }) : window.scrollTo({ top: to, behavior: 'instant' }); return; }
    if (window.lenisI) window.lenisI.scrollTo(el, { offset, duration: dur ?? 1.4 });
    else window.scrollTo({top:window.scrollY+el.getBoundingClientRect().top+offset,behavior:reduce?'instant':'smooth'});
  };

  /* The thread of prophecy has its own full screen (prophecy/weave.js), loaded when it is opened with emit('prophecy') or emit('prophecy', promise id). */
  window.PROPHECY = true;
  let weaving = false;
  const leaveWeave = then => { if (weaving) { emit('prophecy', false); setTimeout(() => requestAnimationFrame(then), 60); } else requestAnimationFrame(then); }; // back to the main page first, if the thread lies over it

  /* ================= React Bits adaptations ================= */
  function ShinyText({ children }) { return html`<span className="shiny">${children}</span>`; }

  function SplitText({ text, tag = 'h1', delay = 0.2, className = '' }) {
    const ref = useRef(null);
    useEffect(() => {
      if (!motion || !ref.current) return;
      const chars = ref.current.querySelectorAll('.c');
      const tw = G.from(chars, { opacity: 0, yPercent: 80, rotateX: -80, transformOrigin: '50% 100%', duration: 1.1, ease: 'power3.out', stagger: 0.022, delay });
      return () => tw.kill();
    }, []);
    const words = text.split(' ');
    return React.createElement(tag, { ref, className, 'aria-label': text },
      words.map((w, i) => html`<span className="w" aria-hidden="true" key=${i}>${[...w].map((c, j) => html`<span className="c" key=${j}>${c}</span>`)}</span>${i < words.length - 1 ? ' ' : ''}`));
  }

  /* Every section after the journey opens with one of the paintings, washed into the page. */
  function Opener({ art, kicker, title, children }) {
    return html`<div className="opener"><img src=${asset('assets/ink/' + art + '.webp')} width="1100" height="630" loading="lazy" decoding="async" alt=""/>
      <div className="wrap"><h2><span className="kicker">${kicker}</span>${title}</h2><p>${children}</p></div></div>`;
  }

  /* Section navigation */
  const ICONS = {
    gospel:'M10 2h4v6h6v4h-6v10h-4V12H4V8h6z',
    home: 'M12 2l2.6 6.9L22 9.3l-5.8 4.6 2 7.1L12 17l-6.2 4 2-7.1L2 9.3l7.4-.4z',
    map: 'M9 3L3 5.5v15L9 18l6 2.5 6-2.5v-15L15 5.5zM9 3v15M15 5.5v15',
    time: 'M6 2h12M6 22h12M7 2c0 6 10 6 10 10S7 16 7 22M17 2c0 6-10 6-10 10s10 4 10 10',
    book: 'M4 4.5A2.5 2.5 0 016.5 2H20v17H6.5A2.5 2.5 0 004 21.5zM4 21.5A2.5 2.5 0 016.5 19H20v3H6.5',
    thread: 'M5 21c0-7 14-5 14-11 0-4-5-5-7-2s0 7 4 6M5 21l-1.6-3.4M5 21l3.4-1.6',
    ask: 'M4 4h16v12H10l-5 4v-4H4zM9.6 8.4a2.4 2.4 0 114 1.8c-.9.7-1.6 1-1.6 1.9M12 14v.1',
    search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5',
    play: 'M12 2a10 10 0 100 20 10 10 0 000-20zM10 8l6 4-6 4z'
  };
  function Dock({ active }) {
    const [resume,setResume]=useState(null);
    useEffect(()=>on('resume',setResume),[]);
    const items = [['top','home','Home'],['questions','ask','Questions'],['prophecy','thread','Prophecy'],['bible','book','Bible'],['gospels','gospel','Gospels'],['map','map','Map'],['timeline','time','Timeline'],['sermons','play','Sermons']];
    const go = (e, id) => {
      e.preventDefault();
      if (id === 'prophecy') { emit('prophecy'); return; }
      if (weaving) { leaveWeave(() => go(e, id)); return; }
      if (id === 'search') { const input=document.getElementById('q-search'); input.focus({preventScroll:true}); scrollToEl(input,-180,.5); return; }
      if (id === 'top') { const near = scrollY < innerHeight * 2.5; window.lenisI ? window.lenisI.scrollTo(0, near ? { duration: 1.6 } : { immediate: true, force: true }) : scrollTo({ top: 0, behavior: reduce || !near ? 'instant' : 'smooth' }); return; }
      scrollToEl(document.getElementById(id), id === 'timeline' ? 0 : -10);
    };
    return html`<nav className=${'dock' + (active === 'top' ? ' home' : '')} aria-label="Sections">
      ${resume && ['map','timeline'].includes(active) && html`<button className="resume" onClick=${()=>emit('openCard',resume)}>← Back to answer</button>`}
      ${items.map(([id, ic, label]) => html`
      <a key=${id} href=${'#' + (id === 'search' ? 'top' : id)} className=${active === id ? 'on' : ''} aria-label=${label} onClick=${e => go(e, id)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d=${ICONS[ic]}/></svg>
        <span className="tip">${label}</span></a>`)}</nav>`;
  }

  /* ================= The journey =================
     A scroll-driven walk through one 3D world (journey/world.js). Each glowing place opens a question.
     Creation and Eden are in world.js, the seven scenes after them in journey/acts.js. Each scene's verse, places, "more" questions and sermons (YouTube ids from data/sermons.js) are here.
     `thread` is the promise where the prophecy section opens from that scene, and when its button shows.
     Times run from 0 to END. later(i, u) is the moment u (0 to 1) inside the i-th scene after Eden. */
  const LENS = [.36, .52, .27, .34, .27, .27, .27]; // how long each of those scenes is; journey/acts.js has the same list
  const later = (i, u) => 1 + LENS.slice(0, i).reduce((a, b) => a + b, 0) + u * (LENS[i] || 0), END = later(7, 0);
  const sceneTime = s => { let i = 6; while (i && s < later(i, 0)) i--; return s < 1 ? -1 : i + (s - later(i, 0)) / LENS[i]; }; // 1.5 is halfway through the second one
  const SCENES = [
    { id: 'creation', name: 'Creation', at: .06, from: 0, to: .475, verse: ['And God said, “Let there be light,” and there was light.', 'Genesis 1:3', .03, .2],
      places: { light: ['The first light', 'trinity'], waters: ['The face of the waters', 'spirit-ot'], stars: ['The stars', 'science-bible'], moon: ['The moon', 'two-creation-accounts'], peak: ['The first mountains', 'firstborn-creation'], shore: ['The quiet shore', 'sabbath'] },
      more: ['who-is-holy-spirit'],
      sermons: ['orpI0WQ4epM', 'dhJSjAaCxI8', 'JT_Q_rat4lE', 'RKrWhBc6YxE'] },
    { id: 'eden', name: 'Eden', at: .505, from: .475, to: 1, verse: ['And the LORD God planted a garden in Eden, in the east, and there he put the man whom he had formed.', 'Genesis 2:8', .468, .545], thread: ['gen-3-15', .88, .985],
      places: { river: ['The river', 'eden-geography'], lamb: ['The lamb', 'animal-sacrifices'], serpent: ['The serpent', 'who-is-satan'], couple: ['The man and the woman', 'image-god'], tree: ['The tree of life', 'long-lifespans'], exile: ['East of Eden', 'cains-wife'] },
      more: ['why-jesus-died', 'new-creation'],
      sermons: ['NNlPBqeyXDI', 'hq5s-ZFeGDg'] },
    { id: 'flood', name: 'The Flood', at: later(0, .7), to: later(1, 0), verse: ['“I have set my bow in the cloud, and it shall be a sign of the covenant between me and the earth.”', 'Genesis 9:13', later(0, .6), later(0, .8)],
      places: { water: ['The rising waters', 'nephilim'], ark: ['The ark', 'global-flood'], bow: ['The bow in the cloud', 'saved-before-jesus'], dove: ['The dove', 'jesus-baptism'], calm: ['The calm waters', 'baptism-saved'] },
      more: ['final-judgment'],
      sermons: ['ACfP5nOH9uo', 'NNlPBqeyXDI', '5W86BtGKrQ8'] },
    { id: 'exodus', name: 'The Exodus', at: later(1, .7), to: later(2, 0), verse: ['God said to Moses, “I <span class="sc">am who</span> I <span class="sc">am</span>.”', 'Exodus 3:14', later(1, .16), later(1, .35)],
      places: { bush: ['The burning bush', 'burning-bush'], wall: ['The wall of water', 'pharaohs-heart'], dry: ['The dry ground', 'jordan-stones'], people: ['The people', 'forty-years'], pillar: ['The pillar of fire', 'passover-night'], stones: ['The wilderness', 'manna'] },
      more: ['bronze-serpent', 'law-today'],
      sermons: ['Ajvn8XlgTpM', 'yaSkuMU6vT4', 'j70YCsQUOus'] },
    { id: 'temple', name: 'The Temple', at: later(2, .55), to: later(3, 0), verse: ['“Holy, holy, holy is the <span class="sc">Lord</span> of hosts; the whole earth is full of his glory!”', 'Isaiah 6:3', later(2, .15), later(2, .43)],
      places: { covenant: ['The ark of the covenant', 'uzzah-ark'], mercy: ['The mercy seat', 'day-atonement'], glory: ['The cloud of glory', 'solomon-prayer'], palms: ['The holy place', 'tabernacle'], stones: ['The great stones', 'temple-stones'], wings: ['The cherubim', 'intercession'] },
      more: ['david-covenant', 'boy-temple'],
      sermons: ['Ajvn8XlgTpM', 'MqeploHEWh4'] },
    { id: 'bethlehem', name: 'Bethlehem', at: later(3, .6), to: later(4, 0), verse: ['“For unto you is born this day in the city of David a Savior, who is Christ the Lord.”', 'Luke 2:11', later(3, .45), later(3, .68)], thread: ['mic-5-2', later(3, .69), later(3, .88)],
      places: { star: ['The star', 'prophecy-fulfilled'], manger: ['The manger', 'incarnation'], town: ['The city of David', 'bethlehem-birth'], shepherds: ['The shepherds', 'lord-shepherd'], caravan: ['The travelers from the east', 'magi'] },
      more: ['simeon', 'genealogy-women'],
      sermons: ['-MsiHLhJDGQ', 'qR9dAuAsA9Q', 'vzW7uEoH6EU'] },
    { id: 'cross', name: 'The Cross', at: later(4, .62), to: later(5, 0), verse: ['“Behold, the Lamb of God, who takes away the sin of the world!”', 'John 1:29', later(4, .14), later(4, .4)],
      places: { cross: ['The cross', 'why-jesus-died'], torn: ['The torn sky', 'only-way'], flowers: ['The red flowers', 'john-lamb'], hill: ['The hill', 'forgiveness'], rocks: ['The split rocks', 'justification'] },
      more: ['saved-before-jesus', 'lords-supper'],
      sermons: ['TD-6wHnGZdo', 'xd-IRUkf0no', 'RDuZ6H3FYts', 'XajXpH908Yg', 'SL8mJQ39zjw', 'B6HGjKSt5PM'] },
    { id: 'tomb', name: 'The Empty Tomb', at: later(5, .6), to: later(6, 0), verse: ['He is not here, for he has risen, as he said. Come, see the place where he lay.', 'Matthew 28:6', later(5, .63), later(5, .82)],
      places: { stone: ['The stone rolled away', 'jesus-history'], linens: ['The folded linen', 'resurrection-body'], women: ['The women at dawn', 'resurrection-evidence'], road: ['The road', 'emmaus-road'], garden: ['The garden', 'believer-death'] },
      more: ['thomas'],
      sermons: ['rN4ejWNciWo', 'p-4Ials6gKA', '3clg7nsp7Os'] },
    { id: 'city', name: 'The New Jerusalem', at: later(6, .52), to: END + 1, verse: ['And the city has no need of sun or moon to shine on it, for the glory of God gives it light, and its lamp is the Lamb.', 'Revelation 21:23', later(6, .62), later(6, .87)], thread: ['rev-22', later(6, .3), later(6, .6)],
      places: { tree: ['The tree of life', 'new-creation'], fruit: ['The fruit in its season', 'millennium'], light: ['The light of the city', 'second-coming'], gates: ['The open gates', 'final-judgment'], walls: ['The city', 'reading-revelation'], people: ['The people walking in', 'waiting-well'] },
      more: ['day-hour', 'rapture', 'hell'],
      sermons: ['ra1jWSWzQPc', 'f7witCMZ-O0'] }
  ];
  const deepPlaces = new Set(['creation', 'eden']); // later scenes name their places scene-place, as acts.js does
  const PLACE = Object.assign({}, ...SCENES.map(x => Object.fromEntries(Object.entries(x.places).map(([k, [name, q]]) => [deepPlaces.has(x.id) ? k : x.id + '-' + k, { name, q, scene: x }]))));
  const SceneVerse = ({ v, name }) => html`<span className="kicker">${name}</span><p dangerouslySetInnerHTML=${{ __html: v[0] }}></p><cite>${v[1]} · ESV</cite>`;
  const ThreadDoor = ({ x }) => window.PROPHECY && x.thread ? html`<button className="j-thread" data-from=${x.thread[1]} data-to=${x.thread[2]} onClick=${() => emit('prophecy', x.thread[0])}><i></i>Follow the thread of prophecy</button>` : null;
  /* The still version: pictures taken from the same world. [picture, scene, places as [id, x%, y%] for wide and tall screens] */
  const STILLS = [
    ['light', 'creation', [['light', 49.6, 49.7], ['waters', 67.7, 68.7]], [['light', 48.9, 49.7], ['waters', 57.9, 61.6]]],
    ['heavens', 'creation', [['stars', 29.5, 41.5], ['moon', 75.3, 41.5]], [['stars', 26.5, 32], ['moon', 77.1, 42.9]]],
    ['land', 'creation', [['peak', 12.6, 8.1], ['shore', 64.8, 65.4]], [['peak', 20.3, 22.3], ['shore', 67.3, 63]]],
    ['river', 'eden', [['river', 49.4, 69.8]], [['river', 48.2, 66.7]]],
    ['garden', 'eden', [['lamb', 85.2, 71.3], ['serpent', 25.5, 56.8], ['couple', 38.5, 56]], [['serpent', 41.4, 55.8], ['couple', 78.7, 55.1]]],
    ['tree', 'eden', [['tree', 49.2, 43.3]], [['tree', 47.6, 44.4]]],
    ['exile', 'eden', [['exile', 56.1, 66.2]], [['exile', 45.5, 63.6]]],
    ['flood', 'flood', [['flood-bow', 50.3, 9.1], ['flood-ark', 58.9, 60.1], ['flood-dove', 23.1, 42], ['flood-calm', 68, 87]], [['flood-bow', 56, 25.5]]],
    ['exodus', 'exodus', [['exodus-bush', 11.9, 59.8], ['exodus-people', 32.8, 74.1], ['exodus-pillar', 65.8, 26.6], ['exodus-wall', 30.6, 34.8], ['exodus-dry', 64.7, 77.1], ['exodus-stones', 96.1, 78.7]], [['exodus-bush', 20.6, 66], ['exodus-people', 80.8, 77.9], ['exodus-wall', 73.6, 45.2]]],
    ['temple', 'temple', [['temple-glory', 50, 21.5], ['temple-mercy', 50, 69.5], ['temple-covenant', 50, 80.6], ['temple-wings', 20, 35.3], ['temple-palms', 4.4, 35.3], ['temple-stones', 83.4, 80.1]], [['temple-mercy', 50, 75.1], ['temple-covenant', 50, 87.7]]],
    ['bethlehem', 'bethlehem', [['bethlehem-star', 60.6, 11.5], ['bethlehem-manger', 60.8, 73.3], ['bethlehem-town', 47.8, 58.7], ['bethlehem-shepherds', 21.5, 71.3], ['bethlehem-caravan', 90.8, 49.9]], [['bethlehem-star', 49.8, 25.4], ['bethlehem-manger', 50, 77.4], ['bethlehem-town', 85, 64.7]]],
    ['cross', 'cross', [['cross-cross', 48.9, 49.3], ['cross-torn', 58.9, 15.1], ['cross-hill', 57.7, 78.6], ['cross-flowers', 14.1, 80.5], ['cross-rocks', 96.4, 86.7]], [['cross-cross', 45.9, 55.6], ['cross-torn', 76.8, 29.5], ['cross-hill', 78.5, 86.1]]],
    ['tomb', 'tomb', [['tomb-linens', 68.1, 68.9], ['tomb-stone', 87.2, 59.3], ['tomb-women', 20.5, 63.6], ['tomb-road', 32.4, 78.7], ['tomb-garden', 59.7, 15.6]], [['tomb-linens', 39.9, 59.8], ['tomb-stone', 84.8, 51.8], ['tomb-garden', 15, 15.1]]],
    ['city', 'city', [['city-tree', 18.4, 45], ['city-fruit', 82.3, 47.1], ['city-light', 50, 26.7], ['city-gates', 58.9, 50.1], ['city-walls', 66.9, 25.7], ['city-people', 42.8, 62.8]], [['city-fruit', 75.8, 55], ['city-walls', 27, 37.2]]]
  ];
  const PALE = new Set(['land', 'river', 'garden', 'tree', 'exile', 'temple', 'tomb', 'city']); // dark letters on these
  const asset = p => new URL(p, document.baseURI).href;
  let canPlay = false, noCard = false; // noCard: the browser draws 3D without a graphics card, so the world is drawn smaller
  try {
    const gl = document.createElement('canvas').getContext('webgl2'), info = gl && gl.getExtension('WEBGL_debug_renderer_info');
    canPlay = !!gl; noCard = !!info && /swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)); gl && gl.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {}
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

  /* A small panel over the scene: the short answer, and the way to the full study. */
  function PlacePanel({ open, close, show }) {
    const ref = useRef(null), talk = useRef(null), q = open.place && byId.get(PLACE[open.place].q);
    const talks = open.scene ? open.scene.sermons.map(id => sermons.find(s => s.videoId === id)).filter(Boolean) : [];
    useEffect(() => { const el = ref.current; el.showModal(); return () => el.close(); }, []);
    useEffect(() => { ref.current.scrollTop = 0; }, [open]);
    const study = id => { close(); emit('openCard', id); };
    return html`<dialog className="place" ref=${ref} data-lenis-prevent="true" aria-labelledby="place-title" onCancel=${e => { e.preventDefault(); close(); }} onClick=${e => { if (e.target === ref.current) close(); }}>
      <div className="place-in">
        <button className="x" onClick=${close} aria-label="Close and return to the journey">×</button>
        ${q ? html`<span className="kicker">${PLACE[open.place].name}</span>
          <h2 id="place-title">${q.q}</h2>
          <p className="short" dangerouslySetInnerHTML=${{ __html: q.short }}></p>
          <blockquote>“${q.verses[0].t}”<cite>${q.verses[0].r}</cite></blockquote>
          <div className="place-go"><button className="btn gold" onClick=${() => study(q.id)}>Read the full study</button><button className="btn" onClick=${() => show({ scene: PLACE[open.place].scene })}>more</button></div>`
        : html`<span className="kicker">${open.scene.name}</span><h2 id="place-title">More from this scene</h2>
          ${talks.length > 0 && html`<button className="to-talks" onClick=${() => talk.current.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })}>▶ ${talks.length} sermon${talks.length > 1 ? 's' : ''}</button>`}
          <h3>Questions</h3>
          <div className="place-list">${[...Object.values(open.scene.places).map(p => p[1]), ...open.scene.more].map(id => html`<button className="qlink" key=${id} onClick=${() => study(id)}>${byId.get(id).q}</button>`)}</div>
          ${talks.length > 0 && html`<h3 ref=${talk}>Sermons</h3>${talks.map(s => html`<${Sermon} key=${s.videoId} s=${s}/>`)}`}`}
      </div></dialog>`;
  }

  function SceneMarker({ at, go }) {
    return html`<nav className="scenes" aria-label="Scenes"><ol>${SCENES.map(x => html`<li key=${x.id}><button aria-current=${at === x.id ? 'step' : null} onClick=${() => go(x)}><b>${x.name}</b><i></i></button></li>`)}</ol></nav>`;
  }
  const skip = () => scrollToEl(document.getElementById('questions'), -10);

  function StillJourney({ show, play }) {
    return html`<div className=${'stills' + (play || reduce ? '' : ' drift')}>
      <div className="still dark"><h1>In the beginning</h1></div>
      ${STILLS.map(([pic, sid, wide, tall], i) => { const sc = SCENES.find(x => x.id === sid), first = STILLS.findIndex(x => x[1] === sid) === i; return html`<section className=${'still s-' + sid + (PALE.has(pic) ? ' paper' : '') + (deepPlaces.has(sid) ? '' : ' tale')} key=${pic} id=${first ? 'still-' + sid : null} aria-label=${sc.name}>
        ${[['w', wide], ['t', tall]].map(([k, dots]) => html`<div className=${'frame ' + k} key=${k}><img src=${asset('journey/stills/' + pic + '-' + k + '.webp')} loading=${i ? 'lazy' : 'eager'} decoding="async" alt=""/>
          ${dots.map(([id, x, y]) => html`<button key=${id} className=${'spot on ' + id} tabIndex="-1" aria-hidden="true" style=${{ left: x + '%', top: y + '%' }} onClick=${() => show({ place: id })}><i></i></button>`)}</div>`)}
        <div className="still-text">
          ${first && html`<div className="verse on"><${SceneVerse} v=${sc.verse} name=${sc.name}/></div>`}
          <div className="still-qs">${(deepPlaces.has(sid) ? [...new Set([...wide, ...tall].map(d => d[0]))] : Object.keys(sc.places).map(k => sid + '-' + k)).map(id => html`<button key=${id} onClick=${() => show({ place: id })}>${byId.get(PLACE[id].q).q}</button>`)}
          ${STILLS.map(x => x[1]).lastIndexOf(sid) === i && html`<${ThreadDoor} x=${sc}/><button onClick=${() => show({ scene: sc })}>more</button>`}</div>
        </div></section>`; })}
      <div className="j-tools"><button onClick=${skip}>Skip to the study</button>${play && html`<button onClick=${play}>Play the journey</button>`}</div>
    </div>`;
  }

  function LiveJourney({ show, fail, slow, still }) {
    const sec = useRef(null), cv = useRef(null), stage = useRef(null), spots = useRef({}), world = useRef(null), sound = useRef(null), jump = useRef(0);
    const [scene, setScene] = useState('creation'), [ready, setReady] = useState(false), [noisy, setNoisy] = useState(false);
    const progress = () => { const el = sec.current; if (!el) return 0; const r = el.getBoundingClientRect(); return END * Math.min(1, Math.max(0, -r.top / (r.height - stage.current.clientHeight))); };
    useEffect(() => {
      let dead = false, w = null, tidy = [], last = '', light = false, W = innerWidth;
      const small = matchMedia('(pointer: coarse)').matches || innerWidth < 760 || (navigator.deviceMemory || 8) <= 4 || (navigator.hardwareConcurrency || 8) <= 4;
      const texts = [...stage.current.querySelectorAll('[data-from]')].map(el => ({ el, a: +el.dataset.from, b: +el.dataset.to })), opening = stage.current.querySelector('.opening');
      function onFrame(spotsAt, s, gen, paper) {
        if (dead || !stage.current) return;
        if (paper !== light) { light = paper; stage.current.classList.toggle('paper', paper); } // dark ink on paper, pale letters on the deep
        for (const id in spotsAt) {
          const p = spotsAt[id], el = spots.current[id]; if (!el) continue; const on = p.on > .5 && p.x > 12 && p.x < W - 12 && p.y > 60;
          if (on) { el.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`; el.classList.toggle('flip', p.x > W * .6); }
          if (on !== el.classList.contains('on')) { el.classList.toggle('on', on); el.tabIndex = on ? 0 : -1; }
        }
        opening.style.opacity = Math.max(0, 1 - gen * 9 - s * 30);
        for (const t of texts) { const on = s > t.a && s < t.b && gen > .5; if (on !== t.on) { t.on = on; t.el.classList.toggle('on', on); } }
        const now = SCENES.find(x => s < x.to) || SCENES[SCENES.length - 1]; if (now.id !== last) { last = now.id; setScene(last); }
        sound.current && sound.current.set(s, gen, sceneTime(s));
      }
      ['journey/acts.js', 'vendor/three.min.js'].forEach(p => { const l = document.createElement('link'); l.rel = 'modulepreload'; l.href = asset(p); document.head.append(l); }); // fetched side by side, not one after another
      import(asset('journey/world.js')).then(m => {
        if (dead || !stage.current) return;
        try { w = world.current = m.createWorld(cv.current, { quality: noCard ? 'soft' : small ? 'low' : 'high', onFrame, onSlow: () => { if (!dead && store.get('los.still') !== '0') slow(last); }, onFail: e => { console.warn(e); if (!dead) fail(last); }, paused: () => !!document.querySelector('dialog.reader[open],dialog.bible[open],dialog.place iframe,.weave') }); } catch (e) { console.warn(e); fail(); return; }
        const listen = (t, n, f, o) => { t.addEventListener(n, f, o); tidy.push(() => t.removeEventListener(n, f, o)); };
        const move = () => { const s = progress(); w.scroll(s); w.light(s > .0015); };
        const s0 = progress(); w.scroll(s0, true); w.light(s0 > .0015, s0 > .03);
        listen(window, 'scroll', move, { passive: true });
        listen(window, 'pointermove', e => { if (e.pointerType === 'mouse') w.pointer(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1, 1); }, { passive: true });
        let rest = 0; const touch = e => { const t = e.touches[0]; if (!t) return; clearTimeout(rest); w.pointer(t.clientX / innerWidth * 2 - 1, t.clientY / innerHeight * 2 - 1, 1); }, lift = () => { rest = setTimeout(() => w.pointer(0, 0, 0), 1600); };
        listen(window, 'touchstart', touch, { passive: true }); listen(window, 'touchmove', touch, { passive: true }); listen(window, 'touchend', lift, { passive: true });
        listen(cv.current, 'webglcontextlost', e => { e.preventDefault(); if (!dead) fail(); });
        const size = new ResizeObserver(() => { W = stage.current.clientWidth; w.resize(); }); size.observe(cv.current); tidy.push(() => size.disconnect());
        let seen = true, talking = false; const hush = () => sound.current && sound.current.mute(document.hidden || !seen || talking), go = () => seen && !document.hidden ? w.start() : w.stop();
        const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); hush(); }); io.observe(stage.current); tidy.push(() => io.disconnect());
        listen(document, 'visibilitychange', () => { go(); hush(); });
        tidy.push(on('talk', v => { talking = v; hush(); })); // a sermon is playing: the journey's own sound steps back
        go(); w.loaded.then(() => { if (!dead) setReady(true); return w.all; }).catch(e => { console.warn(e); if (!dead) fail(); });
      }).catch(e => { console.warn(e); if (!dead) fail(); });
      return () => { dead = true; clearTimeout(jump.current); tidy.forEach(f => f()); w && w.dispose(); world.current = null; sound.current && sound.current.stop(); sound.current = null; };
    }, []);
    const go = x => {
      const el = sec.current, w = world.current; if (!w) return; const y = el.offsetTop + x.at / END * (el.offsetHeight - stage.current.clientHeight), L = window.lenisI;
      if (Math.abs(x.at - progress()) < .3) { L ? L.scrollTo(y, { duration: 1.8 }) : scrollTo({ top: y, behavior: 'smooth' }); return; }
      const st = stage.current; st.classList.add('jump'); clearTimeout(jump.current); // too far to walk: the light goes down, and comes up there
      jump.current = setTimeout(() => { if (world.current !== w) return; L ? L.scrollTo(y, { immediate: true, force: true }) : scrollTo({ top: y, behavior: 'instant' }); w.scroll(x.at, true); w.light(true, true);
        w.ready(x.at).catch(() => {}).then(() => { jump.current = setTimeout(() => st.classList.remove('jump'), 120); }); }, 520);
    };
    const hear = () => {
      if (sound.current) { sound.current.stop(); sound.current = null; setNoisy(false); return; }
      const ctx = new (window.AudioContext || window.webkitAudioContext)(); setNoisy(true); // made inside the click, as browsers require
      import(asset('journey/sound.js')).then(m => { sound.current = m.createSound(ctx); }).catch(() => { ctx.close(); setNoisy(false); });
    };
    const now = SCENES.find(x => x.id === scene);
    return html`<div className="journey" ref=${sec}><div className="stage" data-ready=${ready || null} ref=${stage}>
      <canvas ref=${cv} aria-hidden="true"></canvas><div className="j-shade" aria-hidden="true"></div><div className="j-dark" aria-hidden="true"></div>
      <div className="j-over">
        <div className="opening"><h1>In the beginning</h1><div className="scrollhint" aria-hidden="true"><i></i>Scroll</div></div>
        ${SCENES.map(x => html`<div className=${'verse v-' + x.id} key=${x.id} data-from=${x.verse[2]} data-to=${x.verse[3]}><${SceneVerse} v=${x.verse} name=${x.name}/></div>`)}
        ${SCENES.map(x => html`<${ThreadDoor} key=${x.id} x=${x}/>`)}
        <div className="spots">${Object.entries(PLACE).map(([id, p]) => html`<button key=${id} className=${'spot ' + id} tabIndex="-1" ref=${el => { spots.current[id] = el; }} aria-label=${p.name + ': ' + byId.get(p.q).q}
          onClick=${() => show({ place: id })}><i></i><span><small>${p.name}</small>${byId.get(p.q).q}</span></button>`)}</div>
        <p className="j-brand">From Eden to Eternity</p>
        <div className="j-tools"><button aria-pressed=${noisy} onClick=${hear}>${noisy ? 'Sound on' : 'Sound off'}</button><button onClick=${still}>Still view</button><button className="skip" onClick=${skip}>Skip to the study</button></div>
        <${SceneMarker} at=${scene} go=${go}/>
        <button className="j-more" onClick=${() => show({ scene: now })}><small>${now.name}</small>more</button>
      </div></div></div>`;
  }

  function Journey() {
    const [mode, setMode] = useState(() => !canPlay || reduce || store.get('los.still') === '1' ? 'still' : 'live'), [broken, setBroken] = useState(!canPlay), [open, show] = useState(null);
    const swap = m => { store.set('los.still', m === 'still' ? '1' : '0'); setMode(m); window.lenisI ? window.lenisI.scrollTo(0, { immediate: true, force: true }) : scrollTo(0, 0); setTimeout(() => ST && ST.refresh(), 200); };
    const stills = at => { setMode('still'); at && at !== 'creation' && setTimeout(() => { const el = document.getElementById('still-' + at); el && el.scrollIntoView(); }, 60); };
    return html`<header id="top">
      ${mode === 'live' ? html`<${LiveJourney} show=${show} fail=${at => { setBroken(true); stills(at); }} slow=${stills} still=${() => swap('still')}/>`
        : html`<${StillJourney} show=${show} play=${broken ? null : () => swap('live')}/>`}
      <${Invitation} still=${mode === 'still'}/>
      ${open && html`<${PlacePanel} open=${open} show=${show} close=${() => show(null)}/>`}
    </header>`;
  }

  /* Where the journey lands: an open question. */
  function Invitation() {
    return html`<section id="ask" className="invite">
      <div className="invite-in">
        <h2>What do you want to ask?</h2>
        <form className="ask" onSubmit=${e=>{e.preventDefault();emit('search',e.currentTarget.elements.term.value.trim())}}>
          <input type="search" name="term" id="q-search" aria-label="Search all questions" placeholder="What would you like to study?"/>
          <button className="btn gold">Search</button>
        </form>
        <div className="invite-qs">${featured.map(id=>html`<button key=${id} className="qlink" onClick=${()=>emit('openCard',id)}>${byId.get(id).q}</button>`)}</div>
        <div className="shortcuts">${[['questions',Q.length+' questions'],['prophecy','Thread of prophecy'],['bible','Read the Bible'],['gospels','Gospels'],['map','Bible map'],['timeline','Timeline'],['sermons','Sermons']].map(([id,label])=>html`<button key=${id} onClick=${()=>id==='prophecy'?emit('prophecy'):scrollToEl(document.getElementById(id),-10)}>${label} ↗</button>`)}</div>
      </div></section>`;
  }

  /* ================= Map ================= */
  const journeyGroups = {
    Patriarchs:['abraham','jacob','joseph','exodus'],
    'Kings & exile':['david','assyria','babylon','return'],
    Jesus:['galilee','jerusalem','passion'],
    Acts:['philip','peter','spread','paul1','paul2','paul3','rome']
  };
  function paperURL(r, g, b, spots) {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
    const img = x.createImageData(256, 256);
    for (let i = 0; i < img.data.length; i += 4) { const n = (Math.random() - 0.5) * 22; img.data[i] = r + n; img.data[i + 1] = g + n; img.data[i + 2] = b + n * 0.8; img.data[i + 3] = 255; }
    x.putImageData(img, 0, 0);
    for (let i = 0; i < spots; i++) { const gx = Math.random() * 256, gy = Math.random() * 256, rr = 20 + Math.random() * 60; for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { const gr = x.createRadialGradient(gx + ox, gy + oy, 0, gx + ox, gy + oy, rr); gr.addColorStop(0, 'rgba(120,80,30,.08)'); gr.addColorStop(1, 'rgba(120,80,30,0)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256); } }
    try { return c.toDataURL('image/png'); } catch (e) { return ''; }
  }
  const P = (lon, lat) => [(lon - M.bbox[0]) * M.k * M.cx, (M.bbox[3] - lat) * M.k];

  /* How prominent each place is. 1 shows on the whole map; 4 waits until you are close in. */
  const TIER1 = new Set('jerusalem rome babylon nineveh ephesus corinth athens antioch damascus memphis ur mount-sinai'.split(' '));
  const TIER2 = new Set('bethlehem nazareth capernaum jericho hebron samaria tyre sidon caesarea haran susa thessalonica philippi patmos tarsus alexandria ararat rameses sea-of-galilee dead-sea cyprus crete malta thebes'.split(' '));
  const tierOf = p => TIER1.has(p.id) ? 1 : TIER2.has(p.id) ? 2 : p.r === 3 || p.id === 'golgotha' || p.id === 'gethsemane' ? 4 : 3;
  const TIER = { 1: { size: 17, dot: 5.6, min: 0 }, 2: { size: 14.5, dot: 4.6, min: 0.8 }, 3: { size: 13, dot: 3.9, min: 2.4 }, 4: { size: 11.5, dot: 3.2, min: 6 } };

  function MapSection({ init, onState }) {
    const [style, setStyle] = useState(init.mapStyle || 'accurate');
    const [group,setGroup]=useState('Jesus');
    const [routes, setRoutes] = useState(init.routes || []);
    const [sel, setSel] = useState(null);
    const frame = useRef(null), svg = useRef(null), vb = useRef({ x: 0, y: 0, w: M.w, h: M.h });
    const paper = useMemo(() => ({ land: paperURL(236, 222, 186, 26), sea: paperURL(196, 196, 170, 18) }), []);
    useEffect(() => { onState({ mapStyle: style, routes }); }, [style, routes]);

    /* Labels are placed by importance: a name that would overlap a bigger one waits for more zoom. */
    const labels = useRef([]), laidOut = useRef(0), keep = useRef(new Set());
    const measure = () => {
      const s = svg.current; if (!s) return;
      const was = laidOut.current; s.querySelectorAll('[data-lab]').forEach(e => { e.removeAttribute('data-off'); e.removeAttribute('data-nolab'); });
      const sc = Math.min(s.clientWidth / vb.current.w, s.clientHeight / vb.current.h) || 1;
      labels.current = [...s.querySelectorAll('[data-lab]')].map(el => {
        const [rank, min, x, y] = el.dataset.lab.split('|').map(Number), text = el.matches('text') ? el : el.querySelector('text'), pin = el.classList.contains('pin');
        const b = text.getBBox(), f = el.matches('text') ? sc : 1; // free text is drawn in map units, pins in pixels
        const w = b.width * f, h = b.height * f, a = Math.abs((el.getAttribute('transform') || '').match(/rotate\((-?[\d.]+)/)?.[1] || 0) * Math.PI / 180;
        return { el, pin, id: el.dataset.id, rank, min, x, y, w: w * Math.cos(a) + h * Math.sin(a), h: h * Math.cos(a) + w * Math.sin(a), left: pin || el.dataset.start ? 7 : null };
      }).sort((a, b) => a.rank - b.rank);
      laidOut.current = 0; layout(was || sc);
    };
    const layout = sc => {
      if (!sc || Math.abs(sc / laidOut.current - 1) < 0.02) return; laidOut.current = sc;
      const placed = [], put = (el, k, on) => on ? el.setAttribute(k, '') : el.removeAttribute(k);
      const forced = l => l.pin && keep.current.has(l.id);
      for (const l of [...labels.current.filter(forced), ...labels.current.filter(l => !forced(l))]) {
        if (sc < l.min && !forced(l)) { put(l.el, 'data-off', true); continue; }
        const X = l.x * sc, Y = l.y * sc - (l.left == null ? l.h * 0.3 : 0), x0 = l.left != null ? X + l.left : X - l.w / 2, box = [x0 - 2, Y - l.h / 2 - 1, x0 + l.w + 4, Y + l.h / 2 + 1];
        const dot = l.pin && [X - 5, Y - 5, X + 5, Y + 5], hits = q => placed.some(b => q[0] < b[2] && q[2] > b[0] && q[1] < b[3] && q[3] > b[1]);
        const blocked = hits(box);
        if (!l.pin) { put(l.el, 'data-off', blocked); if (!blocked) placed.push(box); continue; }
        const covered = blocked && hits(dot) && !forced(l);
        put(l.el, 'data-off', covered); put(l.el, 'data-nolab', blocked);
        if (!covered) placed.push(dot); if (!blocked) placed.push(box);
      }
    };
    const apply = () => {
      const v = vb.current, s = svg.current; if (!s) return;
      s.setAttribute('viewBox', `${v.x.toFixed(1)} ${v.y.toFixed(1)} ${v.w.toFixed(1)} ${v.h.toFixed(1)}`);
      const k = M.w / v.w; const sc = Math.min(s.clientWidth/v.w,s.clientHeight/v.h); s.style.setProperty('--k', sc.toFixed(4)); layout(sc);
      const z = k < 2.2 ? '1' : k < 4.5 ? '2' : k < 9 ? '3' : '4'; if (s.getAttribute('data-z') !== z) s.setAttribute('data-z', z);
    };
    const clamp = () => { const v = vb.current; v.w = Math.min(M.w, Math.max(M.w / 1300, v.w)); v.h = v.w * M.h / M.w; v.x = Math.min(M.w - v.w * 0.7, Math.max(-v.w * 0.3, v.x)); v.y = Math.min(M.h - v.h * 0.7, Math.max(-v.h * 0.3, v.y)); };
    const toMap = (cx, cy) => { const s = svg.current, pt = s.createSVGPoint(); pt.x = cx; pt.y = cy; const m = s.getScreenCTM(); return m ? pt.matrixTransform(m.inverse()) : { x: 0, y: 0 }; };
    const zoomAt = (f, cx, cy) => { const v = vb.current, p = toMap(cx, cy), nw = Math.min(M.w, Math.max(M.w / 1300, v.w / f)), sc = nw / v.w; v.x = p.x - (p.x - v.x) * sc; v.y = p.y - (p.y - v.y) * sc; v.w = nw; clamp(); apply(); };
    const zoomCenter = f => { const r = frame.current.getBoundingClientRect(); zoomAt(f, r.left + r.width / 2, r.top + r.height / 2); };
    const flyTo = (x0, y0, x1, y1, minimum=M.w/9) => {
      const cxm = (x0 + x1) / 2, cym = (y0 + y1) / 2;
      const w = Math.min(M.w, Math.max((x1 - x0) * 1.8, (y1 - y0) * 1.8 * M.w / M.h, minimum));
      const tgt = { w, x: cxm - w / 2, y: cym - (w * M.h / M.w) / 2 };
      if (!G || reduce) { Object.assign(vb.current, tgt); clamp(); apply(); return; }
      G.to(vb.current, { overwrite:true, ...tgt, duration: 1.6, ease: 'power3.inOut', onUpdate: () => { vb.current.h = vb.current.w * M.h / M.w; apply(); } });
    };
    const reset = () => { const v = vb.current; G && !reduce ? G.to(v, { x: 0, y: 0, w: M.w, duration: 1.2, ease: 'power3.inOut', onUpdate: () => { v.h = v.w * M.h / M.w; apply(); } }) : (Object.assign(v, { x: 0, y: 0, w: M.w, h: M.h }), apply()); };

    useEffect(() => {
      // start on the heart of the Bible lands
      const narrow = innerWidth < 700; const a = narrow ? P(32.6, 34.2) : P(29.6, 35.2), b = narrow ? P(38.2, 28.6) : P(41.6, 28.6); Object.assign(vb.current, { x: a[0], y: a[1], w: b[0] - a[0] }); vb.current.h = vb.current.w * M.h / M.w; clamp(); apply();
      const el = frame.current, pts = new Map(); let moved = 0, pinch0 = 0, w0 = 0, last = null;
      const down = e => { if (e.target.closest('.place-panel,.zoom')) return; pts.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; last = [e.clientX, e.clientY]; if (pts.size === 2) { const [p, q] = [...pts.values()]; pinch0 = Math.hypot(p[0] - q[0], p[1] - q[1]); w0 = vb.current.w; } };
      const move = e => {
        if (!pts.has(e.pointerId)) return; const prev = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
        if (pts.size === 2) { const [p, q] = [...pts.values()], d = Math.hypot(p[0] - q[0], p[1] - q[1]); const f = (w0 / (w0 * pinch0 / d)); const v = vb.current; zoomAt(v.w / (w0 * pinch0 / d), (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); moved = 99; return; }
        const dx = e.clientX - prev[0], dy = e.clientY - prev[1];
        if (e.pointerType === 'touch' && moved < 5 && Math.abs(dy) > Math.abs(dx)) { pts.delete(e.pointerId); return; }
        moved += Math.abs(dx) + Math.abs(dy);
        if (moved > 4) { el.classList.add('drag'); try { el.setPointerCapture(e.pointerId); } catch (_) {} const s = svg.current.getScreenCTM().a; vb.current.x -= dx / s; vb.current.y -= dy / s; clamp(); apply(); }
      };
      const up = e => { pts.delete(e.pointerId); el.classList.remove('drag'); };
      const click = e => { if (moved > 4) { e.stopPropagation(); e.preventDefault(); } };
      const wheel = e => { if (e.ctrlKey || e.metaKey) { e.preventDefault(); zoomAt(Math.exp(-e.deltaY * 0.0045), e.clientX, e.clientY); } };
      const dbl = e => { if (e.target.closest('.pin,.place-panel,.zoom')) return; zoomAt(2, e.clientX, e.clientY); };
      el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
      el.addEventListener('click', click, true); el.addEventListener('wheel', wheel, { passive: false }); el.addEventListener('dblclick', dbl);
      const off = on('mapFocus', ids => {
        const ps = ids.map(i => PL[i]).filter(Boolean); if (!ps.length) return;
        scrollToEl(document.getElementById('map'), -10, 1.2);
        keep.current = new Set(ids); setSel(ps[0].id); laidOut.current = 0;
        const xs = ps.map(p => p.x), ys = ps.map(p => p.y);
        setTimeout(() => flyTo(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)), 700);
      });
      const observer=new ResizeObserver(apply); observer.observe(el);
      return () => { observer.disconnect(); off(); el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); el.removeEventListener('click', click, true); el.removeEventListener('wheel', wheel); el.removeEventListener('dblclick', dbl); };
    }, []);

    useEffect(() => { measure(); let live = true; document.fonts && document.fonts.ready.then(() => live && measure()); return () => { live = false; }; }, [style]);
    useEffect(() => { if (sel) { if (!keep.current.has(sel)) keep.current = new Set([sel]); } else keep.current = new Set(); const sc = laidOut.current; laidOut.current = 0; layout(sc); }, [sel]);

    // draw newly enabled routes
    const prevRoutes = useRef(routes);
    useEffect(() => {
      const added = routes.filter(r => !prevRoutes.current.includes(r)); prevRoutes.current = routes;
      if (added.length) {
        const path=svg.current.querySelector('[data-route="'+added.at(-1)+'"]');
        if(path){
          const {x,y,width,height}=path.getBBox();
          setSel(null);
          flyTo(x,y,x+width,y+height,3);
        }
      }
      if (!motion) return;
      added.forEach(id => { const p = svg.current.querySelector(`[data-route="${id}"]`); if (!p) return; const L = p.getTotalLength(); G.fromTo(p, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut', onComplete: () => { p.style.strokeDasharray = ''; } }); });
    }, [routes]);

    const illus = style === 'illus';
    const lv = (() => { const a = P(33.55, 34.05), b = P(37.25, 28.15); return { x: a[0], y: a[1], w: b[0] - a[0], h: b[1] - a[1] }; })();
    const grat = useMemo(() => { let d = ''; for (let lon = 10; lon <= 52; lon += 5) { const a = P(lon, 44), b = P(lon, 24); d += `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`; } for (let lat = 25; lat <= 44; lat += 5) { const a = P(10, lat), b = P(52, lat); d += `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`; } return d; }, []);
    const rose = P(18.5, 33.0), cart = P(11.6, 26.4);
    const toggleRoute = id => setRoutes(r => r.includes(id) ? r.filter(x => x !== id) : [...r, id]);
    const sp = sel && PL[sel];

    return html`<section className="band" id="map" aria-label="Map of the Bible lands">
      <${Opener} art="road" kicker="The lands of the Bible" title="From Rome to Persia, Eden to Patmos">Select a red pin to read questions about that place. Zoom in and smaller towns appear. Switch between the modern and illustrated maps, or follow a journey through the lands of Scripture.<//>
      <div className="wrap">
        <div className="mapbar">
          <div className="seg" role="group" aria-label="Map style">
            <button aria-pressed=${!illus} onClick=${() => setStyle('accurate')}>Accurate</button>
            <button aria-pressed=${illus} onClick=${() => setStyle('illus')}>Illustrated</button>
          </div>
          <div className="journeys">
            <div className="tabs">${Object.keys(journeyGroups).map(g=>html`<button key=${g} aria-pressed=${g===group} onClick=${()=>setGroup(g)}>${g}</button>`)}</div>
            <div className="chips" aria-label="Journeys">${journeyGroups[group].map(id=>{
              const r=M.routes.find(r=>r.id===id);
              return html`<button key=${id} className="chip" style=${{'--c':r.c}} aria-pressed=${routes.includes(id)} onClick=${()=>toggleRoute(id)}><i></i>${r.n}</button>`;
            })}</div>
            <small>Approximate routes connect selected stops. Separate lines show distinct legs. Joseph’s destination represents Egypt’s delta. Philip met the traveler somewhere on the Gaza road.</small>
            ${routes.length>0&&html`<div className="route-key">${routes.map(id=>M.routes.find(r=>r.id===id)).filter(Boolean).map(r=>html`<button key=${r.id} onClick=${()=>toggleRoute(r.id)} style=${{'--c':r.c}}>${r.n} · ${r.ref} ×</button>`)}<button onClick=${()=>{setRoutes([]);reset()}}>Clear all</button></div>`}
          </div>
        </div>
        <div className=${'mapframe' + (illus ? ' illus' : '')} ref=${frame}>
          <svg ref=${svg} viewBox=${`0 0 ${M.w} ${M.h}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label=${illus ? 'Illustrated antique map of the Bible lands' : 'Map of the Bible lands with modern borders'} data-z="1">
            <defs>
              <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="5" height="5" fill="#e6d3b1"/><line x1="0" y1="0" x2="0" y2="5" stroke="#a8906c" strokeWidth="1.4"/></pattern>
              <pattern id="paper" width="256" height="256" patternUnits="userSpaceOnUse"><image href=${paper.land} width="256" height="256"/></pattern>
              <pattern id="paperSea" width="256" height="256" patternUnits="userSpaceOnUse"><image href=${paper.sea} width="256" height="256"/></pattern>
              <clipPath id="lvclip"><rect x=${lv.x} y=${lv.y} width=${lv.w} height=${lv.h}/></clipPath>
              <clipPath id="landclip"><path d=${M.land}/></clipPath>
              <symbol id="mtn" viewBox="-8 -6 16 10" overflow="visible"><path className="glyph-f" d="M-7 3 L-2 -5 L1 -1 L3 -3 L7 3 Z"/><path className="glyph" d="M-7 3 L-2 -5 L1 -1 L3 -3 L7 3 M-2 -5 L-1 3"/></symbol>
            </defs>
            <rect className="m-sea" x=${-M.w} y=${-M.h} width=${M.w * 3} height=${M.h * 3}/>
            ${!illus && html`<path className="m-grat" d=${grat}/>`}
            ${illus && html`<g opacity=".35">${[...Array(40)].map((_, i) => html`<path key=${i} d=${`M${-200} ${i * 32 + 10} q 40 -6 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0`} fill="none" stroke="#8a8a72" strokeWidth=".7" vectorEffect="non-scaling-stroke"/>`)}</g>`}
            <path className="m-land" d=${M.land}/>
            <g clipPath="url(#lvclip)"><rect className="m-sea" x=${lv.x} y=${lv.y} width=${lv.w} height=${lv.h}/><path className="m-land" d=${M.landHi}/></g>
            ${!illus && html`<g>${M.ranges.map((r, i) => html`<path key=${i} className="m-range2" d=${r.d}/>`)}</g>
              <g opacity=".55">${M.ranges.map((r, i) => html`<path key=${i} className="m-range" d=${r.d}/>`)}</g>`}
            ${illus && html`<g clipPath="url(#landclip)">${M.tribes.map((t, i) => html`<path key=${i} className="m-tribe" d=${t.d} fill=${['#c98f5a', '#9fae6a', '#c4a35a', '#8fa3b8', '#b77f8f', '#a8946b', '#7ea08a', '#c7a07a', '#b0866a', '#9a9fc0', '#c2b070', '#8c9e70', '#b89a80'][i % 13]} fillOpacity=".42"/>`)}</g>
              <g>${M.glyphs.map((g, i) => html`<g key=${i} transform=${`translate(${g[0]} ${g[1]})`}><use href="#mtn" className="gl" x=${g[2] ? -9 : -6} y=${g[2] ? -6 : -4} width=${g[2] ? 18 : 12} height=${g[2] ? 11 : 7.5}/></g>`)}</g>`}
            <path className="m-lake" d=${M.lakes}/>
            <g clipPath="url(#lvclip)"><path className="m-lake" d=${M.lakesHi}/></g>
            <path className="m-river" d=${M.rivers}/>
            ${!illus && html`<path className="m-border" d=${M.borders}/>`}
            ${M.routes.filter(r => routes.includes(r.id)).map(r => html`<path key=${r.id} data-route=${r.id} className="m-route" d=${r.d} style=${{ '--c': r.c }}/>`)}
            ${M.seas.map((s, i) => html`<text key=${i} data-lab=${`20|0|${s.l[0]}|${s.l[1]}`} className="lbl-sea" x=${s.l[0]} y=${s.l[1]} textAnchor="middle">${s.n}</text>`)}
            ${M.lakeLabels.filter((l, i, a) => a.findIndex(b => b.n === l.n) === i && !M.places.some(p => p.n.startsWith(l.n))).map((l, i) => html`<text key=${i} data-lab=${`35|2.2|${l.x}|${l.y}`} className="lbl-river" x=${l.x} y=${l.y} textAnchor="middle">${l.n}</text>`)}
            ${M.riverLabels.map((r, i) => html`<text key=${i} data-lab=${`70|0.8|${r.x}|${r.y - 4}`} className="lbl-river" x=${r.x} y=${r.y} transform=${`rotate(${r.a} ${r.x} ${r.y})`} textAnchor="middle" dy="-4">${r.n}</text>`)}
            ${M.regions.filter(r => r.e === 'a').map((r, i) => html`<text key=${'a' + i} data-lab=${`40|0|${r.x}|${r.y}`} className="lbl-reg" x=${r.x} y=${r.y} textAnchor="middle">${r.n.toUpperCase()}</text>`)}
            ${!illus && M.regions.filter(r => r.e === 'm').map((r, i) => html`<text key=${'m' + i} data-lab=${`80|1.2|${r.x}|${r.y + 14}`} className="lbl-mod" x=${r.x} y=${r.y + 14} textAnchor="middle">${r.n}</text>`)}
            ${!illus && M.ranges.filter(r => r.l).map((r, i) => html`<text key=${'r' + i} data-lab=${`75|1.2|${r.l[0]}|${r.l[1]}`} className="lbl-range" x=${r.l[0]} y=${r.l[1]} textAnchor="middle">${r.n}</text>`)}
            ${M.hills.map((r, i) => html`<text key=${'hl' + i} data-lab=${`76|2.6|${r.l[0]}|${r.l[1]}`} className="lbl-range" x=${r.l[0]} y=${r.l[1]} textAnchor="middle">${r.n}</text>`)}
            ${illus && M.tribes.map((t, i) => html`<text key=${'t' + i} data-lab=${`38|1.6|${t.l[0]}|${t.l[1]}`} className="lbl-tribe" x=${t.l[0]} y=${t.l[1]} textAnchor="middle">${t.n.toUpperCase()}</text>`)}
            ${!illus && M.peaks.map((p, i) => html`<g key=${'p' + i} data-start="1" data-lab=${`85|2.6|${p.x}|${p.y}`} transform=${`translate(${p.x} ${p.y})`}><g style=${{ transform: 'scale(calc(1 / var(--k,1)))' }}><path className="pk" d="M-5 4L0 -5L5 4Z"/><text className="lbl" x="7" y="3" style=${{ fontSize: '10px', strokeWidth: '3px' }}>${p.n} · ${p.e.toLocaleString()} m</text></g></g>`)}
            ${illus && html`<g transform=${`translate(${rose[0]} ${rose[1]})`} opacity=".85"><g fill="none" stroke="#3d2a17" strokeWidth="1.2"><circle r="46"/><circle r="40" strokeDasharray="2 3"/></g><path d="M0 -62L7 -7L0 0L-7 -7Z" fill="#7a2f1d"/><path d="M0 62L7 7L0 0L-7 7Z" fill="#3d2a17"/><path d="M62 0L7 7L0 0L7 -7Z" fill="#3d2a17"/><path d="M-62 0L-7 7L0 0L-7 -7Z" fill="#3d2a17"/><path d="M30 -30L4 -4L0 0L-4 4L-30 30L4 4Z" fill="#a08356" opacity=".8"/><path d="M-30 -30L-4 4L0 0L4 -4L30 30L-4 -4Z" fill="#a08356" opacity=".8"/><text y="-70" textAnchor="middle" style=${{ font: '700 16px Cinzel,serif', fill: '#3d2a17' }}>N</text></g>
              <g transform=${`translate(${cart[0]} ${cart[1]})`}><path d="M0 0 h300 q14 0 14 14 v74 q0 14 -14 14 h-300 q-14 0 -14 -14 v-74 q0 -14 14 -14z" fill="#efe2c0" stroke="#3d2a17" strokeWidth="1.6"/><path d="M6 8 h288 v86 h-288z" fill="none" stroke="#7a2f1d" strokeWidth=".8"/><text x="150" y="40" textAnchor="middle" style=${{ font: '700 22px Cinzel,serif', fill: '#3d2a17' }}>TERRA SANCTA</text><text x="150" y="64" textAnchor="middle" style=${{ font: 'italic 600 15px Cormorant Garamond,serif', fill: '#5a3d1d' }}>The Lands of the Bible</text><text x="150" y="84" textAnchor="middle" style=${{ font: 'italic 500 12px Cormorant Garamond,serif', fill: '#7a2f1d' }}>with the twelve tribes and the journeys of the faithful</text></g>`}
            <g>${[...M.places].sort((a, b) => tierOf(b) - tierOf(a)).map(p => { const hq = !!qByPlace[p.id], n = tierOf(p), T = TIER[n]; return html`<g key=${p.id} data-id=${p.id} data-lab=${`${[0, 10, 30, 50, 60][n] + (hq ? 0 : 5) - Math.min(4, (qByPlace[p.id] || []).length / 3)}|${T.min}|${p.x}|${p.y}`} className=${'pin t' + n + (hq ? ' hasq' : '') + (sel === p.id ? ' sel' : '')} transform=${`translate(${p.x} ${p.y})`} tabIndex="0" role="button" aria-label=${p.n} onClick=${() => setSel(p.id)} onKeyDown=${e => e.key === 'Enter' && setSel(p.id)}>
              <g style=${{ transform: 'scale(calc(1 / var(--k,1)))' }}>${hq && html`<circle className="halo" r=${T.dot + 1.6}/>`}<circle className="dot" r=${T.dot}/><text className=${'lbl' + (n <= 2 ? ' r1' : '')} x="8" y=${T.size / 3} style=${{ fontSize: T.size + 'px', strokeWidth: '3.4px', fontWeight: n === 1 ? 700 : n === 2 ? 600 : 500 }}>${p.n}</text></g></g>`; })}</g>
          </svg>
          <div className="zoom"><button aria-label="Zoom in" onClick=${() => zoomCenter(1.6)}>+</button><button aria-label="Zoom out" onClick=${() => zoomCenter(1 / 1.6)}>−</button><button aria-label="Show the whole map" onClick=${reset} style=${{ fontSize: '14px' }}>⤢</button></div>
          ${sp && html`<aside className="place-panel" data-lenis-prevent="true" aria-live="polite"><button className="x" aria-label="Close" onClick=${() => setSel(null)}>×</button>
            <span className="kicker" style=${{ marginBottom: '0' }}>${sp.t[0].toUpperCase() + sp.t.slice(1)}</span><h3>${sp.n}</h3>
            <p>${Math.abs(sp.lat).toFixed(2)}° ${sp.lat >= 0 ? 'N' : 'S'}, ${sp.lon.toFixed(2)}° E</p>
            ${(qByPlace[sp.id] || []).length ? html`<p>Questions tied to this place:</p>${qByPlace[sp.id].map(q => html`<button key=${q.id} className="qlink" onClick=${() => emit('openCard', q.id)}>${q.q}</button>`)}` : html`<p>No study question is tied to this place yet.</p>`}
            <a className="go" target="_blank" rel="noopener" href=${'https://www.biblegateway.com/quicksearch/?quicksearch=' + encodeURIComponent(sp.n.split(' (')[0]) + '&version=ESV'}>Find "${sp.n.split(' (')[0]}" in the ESV ↗</a></aside>`}
          <div className="maphint">Drag to move · pinch, Ctrl + scroll or + / − to zoom</div>
        </div>
        <p className="mapcredit">Coastlines, rivers, lakes and borders: Natural Earth (public domain). Biblical place locations: OpenBible.info Bible Geocoding Data (CC BY). Routes, tribal territories and highlands are drawn approximately.</p>
      </div>
    </section>`;
  }

  /* ================= Timeline ================= */
  const eras = window.ERAS;
  const categories = { ...window.CATS, books: ['Bible books', '#5f6f45'] };
  const passage = ref => 'https://www.biblegateway.com/passage/?search=' + encodeURIComponent(ref) + '&version=ESV';
  const entries = [
    ...window.EV.map(([year,rank,cat,title,note,ref,gospel]) => ({year,rank,cat,title,note,ref,gospel})),
    ...Q.map(q => ({year:q.year, cat:'q', title:q.q, note:plain(q.short), q})),
    ...window.BK.map(([title,part,start,end,year,author]) => ({
      covers:[start,end], nt:part==='NT', year, cat:'books', title, ref:title+' 1', book:title,
      note:'Written '+yr(year)+'. Covers '+yr(start)+(end-start>=1?' – '+yr(end):'')+'. Traditional author: '+author+'.'
    }))
  ].sort((a,b) => Math.round(a.year)-Math.round(b.year));
  function eraOf(item) {
    // Keep the resurrection and Gospel accounts with the life of Christ.
    if (item.year === 30 && (['Matthew','Mark','Luke','John'].includes(item.q?.book) || item.gospel != null)) return 11;
    return Math.max(0,eras.findLastIndex(([start]) => item.year >= start));
  }
  function GospelStudy() {
    const {harmony,people,places,guides}=window.GOSPELS;
    const groups=['Harmony','People','Places','Guides'];
    const [tab,setTab]=useState(0),[index,setIndex]=useState(0);
    const rows=[harmony,people,places,guides][tab];
    const row=rows[index];
    const title=r=>tab===0?r.title:tab===2?PL[r[0]].n:r[0];
    const pin=tab===0?row.pin:tab===2?row[0]:null;
    const select=(t,i=0)=>{setTab(t);setIndex(i)};
    const links=refs=>refs.map(ref=>html`<a className="go" key=${ref} href=${passage(ref)} target="_blank" rel="noopener">${ref} ↗</a>`);
    useEffect(()=>on('gospel',i=>{select(0,i);scrollToEl(document.getElementById('gospels'),-5,.5)}),[]);
    return html`<section className="band" id="gospels">
      <${Opener} art="tomb" kicker="Gospel study" title="The life of Jesus">Compare the four witnesses to Jesus’ life, death and resurrection. This harmony offers one approximate reading order. The writers sometimes group events by theme.<//>
      <div className="wrap">
      <div className="tabs">${groups.map((g,t)=>html`<button key=${g} aria-pressed=${tab===t} onClick=${()=>select(t)}>${g}</button>`)}</div>
      <div className="g-study"><div className="g-index">
        <label className="kicker" htmlFor="g-choice">${groups[tab]} · ${index+1} of ${rows.length}</label>
        <select id="g-choice" className="book" value=${index} onChange=${e=>setIndex(+e.target.value)}>${rows.map((r,i)=>html`<option value=${i} key=${i}>${i+1}. ${title(r)}</option>`)}</select>
        <div className="g-step"><button className="go" disabled=${!index} onClick=${()=>setIndex(index-1)}>← Previous</button><button className="go" disabled=${index===rows.length-1} onClick=${()=>setIndex(index+1)}>Next →</button></div>
      </div><article aria-live="polite"><span className="kicker">${tab===0?yr(row.year):tab===1&&index<12?'The Twelve':groups[tab]}</span>
        <h3>${title(row)}</h3><p>${tab===0?row.note:row[1]}</p>
        ${tab===3?row[2].map(([name,ref,prompt])=>html`<div className="guide-row" key=${name}><b>${name}</b> ${links([ref])}<p>${prompt}</p></div>`):links(tab===0?row.refs:row.slice(2))}
        ${pin && html`<div>${tab===0&&places.some(p=>p[0]===pin)&&html`<button className="go" onClick=${()=>select(2,places.findIndex(p=>p[0]===pin))}>Study ${PL[pin].n}</button>`}
        <button className="go" onClick=${()=>emit('mapFocus',[pin])}>Locate on map ↗</button></div>`}
        ${tab===2&&harmony.map((r,i)=>r.pin===pin?html`<button className="qlink" key=${i} onClick=${()=>select(0,i)}>${r.title} →</button>`:null)}
      </article></div>
    </div></section>`;
  }

  const isWhole = i => i < 0;
  /* Drawing engine for the zoomable timeline. It never touches page scrolling: drag, swipe sideways,
     use the buttons, or hold Ctrl/⌘ and scroll to zoom. Up-and-down scrolling always moves the page. */
  function timelineCanvas(stage, layer, pan, span, hooks) {
    const START = window.TL_START, END = window.TL_END, MAX = 160;
    let W = stage.clientWidth || 1000, H = stage.clientHeight || 520, e = 0, center = START, raf = 0, tween = null, on = null, sel = null, lastEra = null, live = true;
    const least = () => W / ((END - START) * 1.035), xOf = y => W / 2 + (y - center) * e, half = () => W / 2 / e;
    const bounds = () => { if (e <= least() * 1.02) return [(START + END) / 2, (START + END) / 2]; const h = half(), pad = 40 / e, lo = START + h - pad, hi = END - h + pad; return lo < hi ? [lo, hi] : [(START + END) / 2, (START + END) / 2]; };
    const ask = () => { if (!raf && live) raf = requestAnimationFrame(() => { raf = 0; draw(); }); };
    const place = (c, scale) => { e = Math.min(MAX, Math.max(least(), scale ?? e)); const [lo, hi] = bounds(); center = Math.min(hi, Math.max(lo, c)); ask(); };
    const zoomAt = (f, ax = W / 2) => { tween && tween.kill(); const y = center + (ax - W / 2) / e, n = Math.min(MAX, Math.max(least(), e * f)); place(y - (ax - W / 2) / n, n); };
    const fly = (c, scale = e) => {
      tween && tween.kill(); scale = Math.min(MAX, Math.max(least(), scale));
      if (!motion) return place(c, scale);
      const s = { t: 0 }, c0 = center, l0 = Math.log(e), l1 = Math.log(scale), k = e / scale;
      tween = G.to(s, { t: 1, duration: 1.1, ease: 'power3.inOut', onUpdate: () => { const now = Math.exp(l0 + (l1 - l0) * s.t), u = Math.abs(k - 1) < 0.01 ? s.t : (1 - Math.pow(k, s.t)) / (1 - k); place(c0 + (c - c0) * u, now); } });
    };
    const showEra = i => { if (isWhole(i)) return fly((START + END) / 2, least()); const [a, b] = eras[i]; fly((a + b) / 2, W * 0.86 / (b - a)); };
    const showItem = (item, near) => { const x = xOf(item.year), i = eraOf(item), [a, b] = eras[i], want = Math.max(e, near ? W * 0.86 / (b - a) : 0); if (near || x < 40 || x > W - 200) fly(item.year + (W > 700 ? 0 : 90 / want), want); };
    const esc = s => plain(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    const cx = document.createElement('canvas').getContext('2d'), widths = new Map();
    const wide = (s, f) => { const k = f + s; if (!widths.has(k)) { cx.font = f; widths.set(k, cx.measureText(s).width); } return widths.get(k); };
    function rowsOf(items, max) { const rows = [], fit = [], rest = []; for (const it of items) { let r = 0; for (; r < max; r++) { const row = rows[r] || (rows[r] = []); if (!row.some(([p, q]) => it.a < q + 8 && it.b > p - 8)) { row.push([it.a, it.b]); break; } } if (r < max) { it.row = r; fit.push(it); } else rest.push(it); } return [fit, rest]; }
    function draw() {
      if (!e) return; const held = layer.contains(document.activeElement) && document.activeElement.dataset.k; let h = '';
      eras.forEach(([a, b, n, c], i) => { const l = Math.max(xOf(a), 0), r = Math.min(xOf(b), W); if (r <= 0 || l >= W) return; h += `<button class="tl-era" data-era="${i}" tabindex="-1" title="${n}" style="left:${l}px;width:${r - l}px;background:${c}">${r - l > wide(n, '600 13px Inter') + 14 ? n : ''}</button>`; });
      const step = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].find(s => s * e >= 88) || 1000;
      for (let y = Math.ceil((center - half()) / step) * step; y <= center + half(); y += step) if (y >= START && y <= END) h += `<div class="tl-tick" style="left:${xOf(y)}px"><b>${y < 0 ? -y + ' BC' : y === 0 ? 'BC | AD' : 'AD ' + y}</b></div>`;
      const books = on.has('books'), top = 62, bookH = books ? Math.min(H * 0.4, 218) : 0, evH = H - top - bookH - (books ? 34 : 8), ROW = 34;
      const need = [0, 0, 0.28, 0.5], seen = o => o.b > 0 && o.a < W;
      const items = entries.map((v, k) => ({ v, k })).filter(({ v }) => v.cat !== 'books' && on.has(v.cat) && (v === sel || e >= (v.q ? 0.5 : need[v.rank || 2])))
        .map(o => { const x = xOf(o.v.year), w = Math.min(250, wide(plain(o.v.title), '600 14px Inter') + 36); const flip = xOf(END) <= W + 1 && x - 9 + w > W; return { ...o, x, flip, a: flip ? x + 9 - w : x - 9, b: flip ? x + 9 : x - 9 + w, w }; }).filter(seen)
        .sort((p, q) => (q.v === sel) - (p.v === sel) || (p.v.q ? 4 : p.v.rank || 2) - (q.v.q ? 4 : q.v.rank || 2) || p.x - q.x);
      const all = Math.max(1, Math.floor(evH / ROW)); let [fit, rest] = rowsOf(items, all); if (rest.length && all > 2) [fit, rest] = rowsOf(items, all - 1);
      let ev = '';
      for (const o of fit) { const t = 4 + o.row * ROW; ev += `<i class="tl-stem" style="--c:${categories[o.v.cat][1]};left:${o.x}px;height:${t + 32}px"></i>`; }
      for (const o of fit) ev += `<button class="tl-ev r${o.v.q ? 3 : o.v.rank || 2}${o.v === sel ? ' on' : ''}${o.flip ? ' flip' : ''}" data-k="${o.k}" style="--c:${categories[o.v.cat][1]};left:${o.a}px;top:${4 + o.row * ROW}px;width:${Math.ceil(o.w)}px" title="${esc(yr(o.v.year) + ': ' + o.v.title)}"><i></i><span>${plain(o.v.title)}</span></button>`;
      const piles = []; for (const o of rest.sort((p, q) => p.x - q.x)) { const x = Math.min(W - 60, Math.max(50, o.x)), last = piles.at(-1); if (last && x - last.x0 < 110) { last.n++; last.to = o.v.year; } else piles.push({ x0: x, n: 1, from: o.v.year, to: o.v.year }); }
      for (const p of piles) ev += `<button class="tl-more" data-year="${(p.from + p.to) / 2}" data-from="${p.from}" data-same="${(p.to - p.from) * MAX < 120 ? 1 : ''}" style="left:${p.x0}px;top:${4 + (all - 1) * ROW}px" aria-label="${p.n} more here">+${p.n}</button>`;
      h += `<div class="tl-lane" style="top:${top}px;height:${evH}px">${ev}</div>`;
      if (books) {
        const bk = entries.map((v, k) => ({ v, k })).filter(o => o.v.cat === 'books').map(o => { const l = xOf(o.v.covers[0]), r = Math.max(xOf(o.v.covers[1]), l + 7), w = xOf(o.v.year), nw = wide(o.v.title, '500 13px Inter'), inside = Math.min(r, W) - Math.max(l, 0) > nw + 16 && !(w > Math.max(l, 0) && w < Math.max(l, 0) + nw + 18); const end = Math.max(r, w + 7);
          return { ...o, l, r, w, inside, end, a: Math.min(l, w - 7), b: inside ? end : end + nw + 8 }; }).filter(seen).sort((p, q) => (q.v === sel) - (p.v === sel) || (q.r - q.l) - (p.r - p.l));
        const [ok, left] = rowsOf(bk, Math.max(1, Math.floor(bookH / 24)));
        let b = `<h5>Books of the Bible <small>bar: history covered · diamond: written${left.length ? ' · zoom in for ' + left.length + ' more' : ''}</small></h5>`;
        for (const o of ok) { const x = o.a, dash = o.w > o.r ? [o.r, o.w] : o.w < o.l ? [o.w, o.l] : null;
          b += `<button class="tl-bk${o.v.nt ? ' nt' : ''}${o.v === sel ? ' on' : ''}" data-k="${o.k}" style="left:${x}px;top:${o.row * 24}px;width:${o.b - x}px" aria-label="${o.v.title}"><i class="bar" style="left:${o.l - x}px;width:${o.r - o.l}px"></i>${dash ? `<i class="dash" style="left:${dash[0] - x}px;width:${dash[1] - dash[0]}px"></i>` : ''}<i class="dia" style="left:${o.w - x - 4.5}px"></i><span style="left:${(o.inside ? Math.max(o.l, 0) + 8 : o.end + 6) - x}px">${o.v.title}</span></button>`; }
        h += `<div class="tl-lane" style="top:${top + evH + 30}px;height:${bookH}px">${b}</div>`;
      }
      layer.innerHTML = h;
      if (held) { const f = layer.querySelector(`[data-k="${held}"]`); f && f.focus({ preventScroll: true }); }
      const say = y => { y = Math.round(Math.max(START, Math.min(END, y))); return y < 0 ? -y + ' BC' : 'AD ' + Math.max(1, y); };
      span.textContent = say(center - half()) + ' – ' + say(center + half());
      const [lo, hi] = bounds(); pan.value = hi > lo ? Math.round((center - lo) / (hi - lo) * 1000) : 500; pan.disabled = hi <= lo;
      const now = 2 * half() > (END - START) * 0.45 ? -1 : Math.max(0, eras.findLastIndex(([s]) => center >= s)); if (now !== lastEra) { lastEra = now; hooks.era(now); }
    }
    const pts = new Map(); let moved = 0, gap = 0, e0 = 0, vel = 0, tick = 0;
    const down = ev => { if (ev.button) return; tween && tween.kill(); pts.set(ev.pointerId, [ev.clientX, ev.clientY]); if (pts.size === 1) moved = 0; vel = 0; if (pts.size === 2) { const [a, b] = [...pts.values()]; gap = Math.hypot(a[0] - b[0], a[1] - b[1]); e0 = e; } };
    const move = ev => {
      const p = pts.get(ev.pointerId); if (!p) return; const dx = ev.clientX - p[0]; pts.set(ev.pointerId, [ev.clientX, ev.clientY]);
      if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); moved = 99; zoomAt(e0 * d / gap / e, (a[0] + b[0]) / 2 - stage.getBoundingClientRect().left); return; }
      moved += Math.abs(dx); const t = performance.now(); vel = 0.7 * vel + 0.3 * dx / Math.max(8, t - tick); tick = t;
      if (moved > 5) { stage.classList.add('drag'); if (!stage.hasPointerCapture(ev.pointerId)) try { stage.setPointerCapture(ev.pointerId); } catch {} place(center - dx / e); }
    };
    const up = ev => { if (!pts.delete(ev.pointerId)) return; stage.classList.remove('drag'); if (!pts.size && moved > 5 && moved < 90000 && motion && Math.abs(vel) > 0.25 && performance.now() - tick < 80) { const s = { c: center }; tween = G.to(s, { c: center - vel * 260 / e, duration: 0.8, ease: 'power2.out', onUpdate: () => place(s.c) }); } };
    const click = ev => {
      if (moved > 5 && ev.detail) { ev.preventDefault(); ev.stopPropagation(); moved = 0; return; }
      const k = ev.target.closest('[data-k]'), m = ev.target.closest('[data-year]'), a = ev.target.closest('[data-era]');
      if (k) hooks.pick(entries[+k.dataset.k]); else if (m) { const y = +m.dataset.year; if (m.dataset.same || e > MAX * 0.7) hooks.list(+m.dataset.from); else fly(y, e * 3); } else if (a) showEra(+a.dataset.era);
    };
    const wheel = ev => { if (ev.ctrlKey || ev.metaKey) { ev.preventDefault(); zoomAt(Math.exp(-ev.deltaY * 0.005), ev.clientX - stage.getBoundingClientRect().left); } else { const d = ev.shiftKey && !ev.deltaX ? ev.deltaY : ev.deltaX; if (Math.abs(d) > Math.abs(ev.shiftKey ? 0 : ev.deltaY)) { ev.preventDefault(); ev.stopPropagation(); tween && tween.kill(); place(center + d / e); } } };
    const key = ev => { if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') { ev.preventDefault(); fly(center + (ev.key === 'ArrowLeft' ? -1 : 1) * half() * 0.6); } else if (ev.key === '+' || ev.key === '=') zoomAt(1.5); else if (ev.key === '-') zoomAt(1 / 1.5); };
    const slide = () => { tween && tween.kill(); const [lo, hi] = bounds(); place(lo + pan.value / 1000 * (hi - lo)); };
    stage.addEventListener('pointerdown', down); stage.addEventListener('pointermove', move); stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
    stage.addEventListener('click', click, true); stage.addEventListener('wheel', wheel, { passive: false }); stage.addEventListener('keydown', key); pan.addEventListener('input', slide);
    const ro = new ResizeObserver(() => { const w = stage.clientWidth, was = W; if (!w) return; W = w; H = stage.clientHeight; if (e) place(center, e <= was / ((END - START) * 1.035) * 1.02 ? least() : e); }); ro.observe(stage);
    document.fonts && document.fonts.ready.then(() => { widths.clear(); ask(); });
    return { set(cats, item) { on = cats; sel = item; if (!e) W < 700 ? place(START, 0.2) : place(0, least()); ask(); }, showEra, showItem, zoom: f => { const s = Math.min(MAX, Math.max(least(), e * f)); fly(center, s); },
      stop() { live = false; cancelAnimationFrame(raf); tween && tween.kill(); ro.disconnect(); stage.removeEventListener('wheel', wheel); pan.removeEventListener('input', slide); } };
  }

  function TimelineSection() {
    const [view, setView] = useState('timeline'), [era, setEra] = useState(-1), [off, setOff] = useState([]), [chosen, choose] = useState(entries[0]);
    const root = useRef(), list = useRef(), stage = useRef(), layer = useRef(), pan = useRef(), span = useRef(), canvas = useRef(null), eraWas = useRef(-1);
    eraWas.current = era;
    const shown = useMemo(() => new Set(Object.keys(categories).filter(c => !off.includes(c))), [off]);
    const [start, end, name] = isWhole(era) ? [window.TL_START, window.TL_END, 'The whole story'] : eras[era];
    const period = isWhole(era) ? entries : entries.filter(item => eraOf(item) === era);
    const rows = period.filter(item => shown.has(item.cat));
    const item = view === 'timeline' ? chosen : rows.includes(chosen) ? chosen : rows[0];
    const pick = (target, near) => { choose(target); canvas.current && canvas.current.showItem(target, near); if (!canvas.current) setEra(eraOf(target)); };
    const jump = i => { setEra(i); const first = i >= 0 && entries.find(x => eraOf(x) === i && shown.has(x.cat)); if (first) choose(first); if (canvas.current) canvas.current.showEra(i); };
    const toggle = c => setOff(o => o.includes(c) ? o.filter(x => x !== c) : [...o, c]);

    useEffect(() => {
      if (view !== 'timeline') return;
      const c = canvas.current = timelineCanvas(stage.current, layer.current, pan.current, span.current, {
        era: setEra, pick: v => { choose(v); c.showItem(v); },
        list: y => { choose(entries.find(x => x.year >= y - 0.001) || entries[0]); setEra(Math.max(0, eras.findLastIndex(([s]) => y >= s))); setView('list'); } });
      c.set(shown, chosen); if (eraWas.current >= 0) c.showEra(eraWas.current);
      return () => { c.stop(); canvas.current = null; };
    }, [view]);
    useEffect(() => { canvas.current && canvas.current.set(shown, chosen); if (view === 'timeline') { const d = root.current.querySelector('.event-detail'); if (d) d.scrollTop = 0; } }, [shown, chosen]);
    useEffect(() => on('tlFocus', id => {
      const target = entries.find(x => x.q?.id === id); if (!target) return;
      setOff(o => o.filter(c => c !== 'q')); pick(target, true); scrollToEl(root.current, -16, .65);
    }), []);
    useEffect(() => {
      const el = list.current, row = el && el.querySelector('[aria-pressed=true]');
      if (row) el.scrollTop = row.offsetTop - (el.clientHeight - row.offsetHeight) / 2;
    }, [view, era, off]);

    const order = entries.filter(x => shown.has(x.cat)), at = order.indexOf(item);
    const related = item ? Q.filter(q => item.book ? q.book === item.book : !item.q && q.year === item.year).slice(0, item.book ? 85 : 4) : [];
    const detail = html`<article className="event-detail" aria-live="polite">
      ${item ? html`<div className="about"><div className="kicker">${categories[item.cat][0]}${item.q ? ' · ' + item.q.book : ''}</div>
        <time>${yr(item.year)}</time><h3>${item.title}</h3><p>${item.note}</p>
        ${item.ref && html`<a className="go" href=${passage(item.ref)} target="_blank" rel="noopener">Read ${item.ref}</a>`}
        ${item.gospel != null && html`<button className="go" onClick=${() => emit('gospel', item.gospel)}>Compare Gospel accounts →</button>`}
        ${item.q && html`<button className="go" onClick=${() => emit('openCard', item.q.id)}>Read the answer →</button>`}</div>
        ${related.length > 0 && html`<div className="alongside"><h4>Study questions</h4>${related.map(q => html`<button className="qlink" key=${q.id} onClick=${() => emit('openCard', q.id)}>${q.q}</button>`)}</div>`}
        ${view === 'timeline' && html`<nav className="tl-step" aria-label="Step through the timeline"><button disabled=${at <= 0} onClick=${() => pick(order[at - 1], era >= 0)}>← Previous</button><button disabled=${at < 0 || at >= order.length - 1} onClick=${() => pick(order[at + 1], era >= 0)}>Next →</button></nav>`}`
      : html`<p>Nothing to show here. Turn a category back on.</p>`}</article>`;

    return html`<section id="timeline" className="band">
      <${Opener} art="gate" kicker="Biblical timeline" title="From creation to today">Drag sideways to travel, zoom in for more, or jump straight to an era. Select anything to read about it. Dates are approximate.<//>
      <div className="wrap">
      <div className="chronicle" ref=${root}>
        <div className="era-nav">
          <button aria-label="Previous era" disabled=${era <= 0} onClick=${() => jump(era - 1)}>←</button>
          <div><small>${isWhole(era) ? eras.length + ' ERAS' : 'ERA ' + (era + 1) + ' / ' + eras.length} · ${yr(start)} – ${yr(end)}</small>
          <select aria-label="Choose era" value=${era} onChange=${e => jump(+e.target.value)}><option value="-1">The whole story</option>${eras.map((v, i) => html`<option key=${i} value=${i}>${v[2]}</option>`)}</select></div>
          <button aria-label="Next era" disabled=${era === eras.length - 1} onClick=${() => jump(era + 1)}>→</button>
        </div>
        <div className="era-track">${eras.map((v, i) => html`<button key=${i} title=${v[2]} aria-label=${v[2]} aria-pressed=${i === era} onClick=${() => jump(i)}></button>`)}</div>
        <div className="tl-tools">
          <div className="chips" role="group" aria-label="Show or hide">${Object.entries(categories).map(([id, [label, c]]) => html`<button key=${id} className="chip" style=${{ '--c': c }} aria-pressed=${shown.has(id)} onClick=${() => toggle(id)}><i></i>${label}</button>`)}</div>
          <div className="seg" role="group" aria-label="Timeline view"><button aria-pressed=${view === 'timeline'} onClick=${() => setView('timeline')}>Timeline</button><button aria-pressed=${view === 'list'} onClick=${() => setView('list')}>List</button></div>
        </div>
        ${view === 'timeline' ? html`<div className="tl-view" key="canvas">
          <div className="tl-stage" ref=${stage} tabIndex="0" role="group" aria-label="Timeline. Left and right arrows move, plus and minus zoom."><div ref=${layer}></div></div>
          <div className="tl-foot"><span ref=${span}></span><input ref=${pan} type="range" min="0" max="1000" defaultValue="0" aria-label="Move through time"/>
            <button aria-label="Zoom out" onClick=${() => canvas.current.zoom(1 / 2)}>−</button><button aria-label="Zoom in" onClick=${() => canvas.current.zoom(2)}>+</button></div>
          ${detail}</div>`
        : html`<div className="chron-grid" key="list"><div className="ledger"><div className="events" role="group" ref=${list} data-lenis-prevent="true" aria-label=${name}>
            ${rows.map((row, i) => html`<button key=${i} aria-pressed=${row === item} style=${{ '--dot': categories[row.cat][1] }} onClick=${() => choose(row)}>
              <time>${yr(row.year).replace('c. ', '')}</time><span>${row.title}</span></button>`)}</div></div>${detail}</div>`}
      </div></div>
    </section>`;
  }

  /* Guided paths through existing questions, read in order. */
  const PATHS = [
    { id:'story', name:'From Eden to Eternity', blurb:'The whole story of Scripture in ten stops, from creation to the resurrection.', ids:['two-creation-accounts','global-flood','abram-call','passover-night','david-covenant','judah-exile','bethlehem-birth','why-jesus-died','emmaus-road','resurrection-body'] },
    { id:'jesus', name:'Who is Jesus?', blurb:'God and man, the Lamb of God, the bread of life, the risen Lord who prays for us now.', ids:['incarnation','john-lamb','cana-sign','bread-life','petermessiah','why-jesus-died','thomas','intercession'] },
    { id:'start', name:'New to following Jesus', blurb:'What it means to be born again, forgiven, adopted and made holy.', ids:['only-way','new-birth','repentance','justification','adoption','sanctification','grace-works'] },
    { id:'trust', name:'Can I trust the Bible?', blurb:'Inspiration, manuscripts, the canon and what the ground has turned up.', ids:['inspired-inerrant','manuscripts','canon','archaeology','gospels-differ','apocrypha'] },
    { id:'hard', name:'Reading hard verses well', blurb:'Popular verses read in context, and difficult ones read with care.', ids:['judge-not','jeremiah-plans','philippians-strength','faith-mountains','abraham-isaac','psalm-babylon'] },
    { id:'dark', name:'When life hurts', blurb:'Honest grief, hard questions and the Shepherd who stays with us in the valley.', ids:['lament','job-suffering','habakkuk-evil','fiery-trial','lazarus-tears','lord-shepherd'] },
    { id:'shadows', name:'Jesus in the Old Testament', blurb:'The lamb, the tent, the serpent and the King, all pointing to Him.', ids:['abraham-isaac','passover-night','tabernacle','day-atonement','bronze-serpent','zechariah-king'] },
    { id:'church', name:'One in Christ', blurb:'Questions where believers differ, and what holds us together.', ids:['baptism-saved','sabbath','tongues-today','election','lose-salvation','church-body'] }
  ];
  const featured = ['two-creation-accounts','why-jesus-died','job-suffering','jordan-stones','new-birth','inspired-inerrant'];
  const byId = new Map(Q.map(q=>[q.id,q]));
  const BASE_TITLE = 'From Eden to Eternity — Bible questions answered from Scripture';
  /* Each open answer has its own address: /q/<id>/ on the live site, #<id> elsewhere. */
  const QPAGES = /(^|\.)eden2eternity\.com$/.test(location.hostname);
  const urlFor = id => QPAGES ? '/q/' + id + '/' : location.pathname + location.search + '#' + id;
  const weaveUrl = () => QPAGES ? '/prophecy/' : location.pathname + location.search + '#prophecy';
  const homeUrl = () => weaving ? weaveUrl() : QPAGES ? '/' : location.pathname + location.search;
  const atWeave = () => /^\/prophecy\/?$/.test(location.pathname) || location.hash === '#prophecy';
  const idFromUrl = () => { const m = location.pathname.match(/^\/q\/([^/]+)\/?$/), id = m ? m[1] : decodeURIComponent(location.hash.slice(1)); return byId.has(id) ? id : null; };
  const symbols = {
    first:'M3 4h18v13H9l-5 4V4M9 9a3 3 0 116 0c0 2-3 2-3 4M12 15v.1',
    believe:'M12 3a6 6 0 00-3.5 10.9V17h7v-3.1A6 6 0 0012 3M9 20h6M10.5 22.5h3',
    history:'M2 8l10-6 10 6H2M5 11v7m5-7v7m4-7v7m5-7v7M2 21h20',
    gospels:'M10 2h4v6h6v4h-6v10h-4V12H4V8h6z',
    doctrine:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
    hard:ICONS.search, spirit:'M12 22C-2 18 12 9 10 2q7 4 5 11l4-5q6 12-7 14z',
    end:ICONS.time, reliable:'M12 2l9 4q0 12-9 16Q3 18 3 6zM8 12l3 3 5-6'
  };
  function readList(key) {
    try { return JSON.parse(localStorage.getItem('los.'+key)||'[]').filter(id=>byId.has(id)); }
    catch { return []; }
  }
  let contextLoad = null;
  const loadContext = () => contextLoad || (contextLoad = new Promise((ok, fail) => {
    const s = document.createElement('script'); s.src = '/data/context.js'; s.onload = ok; s.onerror = () => { contextLoad = null; fail(); }; document.head.append(s);
  }));
  function Verse({v}) {
    const [context, setContext] = useState(() => window.KJV_CONTEXT?.[v.r]);
    const want = e => { if (e.currentTarget.open && !context) loadContext().then(() => setContext(window.KJV_CONTEXT?.[v.r])).catch(() => {}); };
    const [start,end=start] = v.r.split(':')[1].split('–').map(Number);
    return html`<blockquote>“${v.t}”
      <details onToggle=${want}><summary>${v.r} · Read in context</summary>
      ${context && html`<small>King James Version (KJV)</small>
        ${context.map(([n,s])=>html`<p key=${n} className=${n>=start&&n<=end?'quoted':''}><sup>${n}</sup> ${s}</p>`)}`}
      <a target="_blank" rel="noopener" href=${passage(v.r.split(':')[0])}>Read the full chapter</a></details>
    </blockquote>`;
  }
  const illustrations=window.STUDY_ART || {};
  const licenses={
    'CC BY 3.0':'https://creativecommons.org/licenses/by/3.0/',
    'CC BY-SA 3.0':'https://creativecommons.org/licenses/by-sa/3.0/',
    'CC BY-SA 4.0':'https://creativecommons.org/licenses/by-sa/4.0/'
  };
  function StudyFigure({art}) {
    const viewer=useRef(), [zoom,setZoom]=useState(false);
    const {image,alt,credit,url,caption,license,label}=art;
    const info=html`<figcaption><span>${label}</span> ${caption}
      <small>${url?html`<a href=${url} target="_blank" rel="noopener">${credit} ↗</a>`:credit}
      ${license && ' · '}${licenses[license]?html`<a target="_blank" rel="noopener" href=${licenses[license]}>${license}</a>`:license}
      ${url?.includes('commons.wikimedia')?' · Resized for display':''}</small></figcaption>`;
    return html`<figure className="study-art">
      <button className="enlarge" aria-label=${'Enlarge image: '+alt} onClick=${()=>viewer.current.showModal()}>
        <img loading="lazy" decoding="async" src=${image} alt=${alt}/><span>Enlarge ↗</span>
      </button>${info}
      <dialog className="art-view" aria-label=${alt} ref=${viewer} data-lenis-prevent="true"
        onCancel=${e=>e.stopPropagation()} onClose=${()=>setZoom(false)} onClick=${e=>{if(e.target===viewer.current)viewer.current.close()}}>
        <div className="readbar"><button onClick=${()=>setZoom(!zoom)}>${zoom?'Fit image':'Zoom in +'}</button>
        <button onClick=${()=>viewer.current.close()}>Close ×</button></div>
        <div className="art-scroll" key=${String(zoom)}><img loading="lazy" className=${zoom?'magnified':''} src=${image} alt=${alt}/></div>
        ${info}
      </dialog>
    </figure>`;
  }

  const sermons = window.SERMONS || [];
  const speakers = [...new Set(sermons.map(s=>s.preacher))].sort();
  function Sermon({s,links=false}) {
    const [playing,play]=useState(false);
    const [blocked,block]=useState(false);
    useEffect(()=>{
      const onBlock=e=>{
        if(e.effectiveDirective==='frame-src'&&e.blockedURI.includes('youtube-nocookie.com'))block(true);
      };
      document.addEventListener('securitypolicyviolation',onBlock);
      return ()=>document.removeEventListener('securitypolicyviolation',onBlock);
    },[]);
    useEffect(()=>{if(playing&&!blocked){emit('talk',true);return ()=>emit('talk',false)}},[playing,blocked]);
    return html`<article className="sermon">
      <span className="kicker">${s.preacher} · ${s.kind||'Sermon'}</span>
      <h4>${s.title}</h4>
      <a href=${passage(s.passage)} target="_blank" rel="noopener">${s.studyReference?'Study passage · ':''}${s.passage}</a>
      <div>${!blocked&&html`<button className="go" onClick=${()=>play(!playing)}>${playing?'Close player':'▶ Play here'}</button>`}
      <a className="go" target="_blank" rel="noopener" href=${'https://www.youtube.com/watch?v='+s.videoId}>Open on YouTube</a></div>
      ${playing&&!blocked&&html`<iframe title=${s.title} src=${'https://www.youtube-nocookie.com/embed/'+s.videoId+'?autoplay=1'} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" onError=${()=>block(true)}></iframe>`}
      ${links&&s.questions.map(id=>html`<button className="qlink" key=${id} onClick=${()=>{play(false);emit('openCard',id)}}>${byId.get(id).q}</button>`)}
    </article>`;
  }
  function SermonLibrary() {
    const topicsOf=s=>new Set(s.questions.map(id=>byId.get(id)?.topic).filter(Boolean));
    const withTalks=TOPICS.map(tp=>({...tp,talks:sermons.filter(s=>topicsOf(s).has(tp.id))})).filter(tp=>tp.talks.length);
    const [by,setBy]=useState('topic'), [topic,setTopic]=useState(withTalks[0]?.id), [speaker,setSpeaker]=useState(speakers[0]), [more,setMore]=useState(false);
    const list=by==='topic'?withTalks.find(tp=>tp.id===topic)?.talks||[]:sermons.filter(s=>s.preacher===speaker);
    const shown=more?list:list.slice(0,6);
    return html`<section id="sermons" className="band">
      <${Opener} art="cross" kicker="Listen and study" title="Sermons">Explore ${sermons.length} messages from ${speakers.length} teachers. Test what you hear against Scripture (Acts 17:11). A study passage is a suggested reading for the topic.<//>
      <div className="wrap">
      <div className="tabs">${[['topic','By topic'],['teacher','By teacher']].map(([k,l])=>html`<button key=${k} aria-pressed=${by===k} onClick=${()=>{setBy(k);setMore(false)}}>${l}</button>`)}</div>
      ${by==='topic'
        ? html`<div className="chips sermon-topics">${withTalks.map(tp=>html`<button key=${tp.id} className="chip" aria-pressed=${tp.id===topic} onClick=${()=>{setTopic(tp.id);setMore(false)}}>${tp.name} · ${tp.talks.length}</button>`)}</div>`
        : html`<label className="kicker" htmlFor="speaker">Choose a teacher</label>
          <select className="book" id="speaker" value=${speaker} onChange=${e=>{setSpeaker(e.target.value);setMore(false)}}>${speakers.map(n=>html`<option key=${n}>${n}</option>`)}</select>`}
      <div className="sermon-grid swipe">${shown.map(s=>html`<${Sermon} key=${s.videoId} s=${s} links=${true}/>`)}</div>
      ${list.length>shown.length && html`<button className="btn more" onClick=${()=>setMore(true)}>Show all ${list.length} messages</button>`}
    </div></section>`;
  }

  function Reader({q,close,saved,toggle,back,path}) {
    const panel=useRef(), [copyLabel,setCopy]=useState('Copy link');
    useEffect(()=>{
      const el=panel.current;
      el.showModal();
      return ()=>el.close();
    },[]);
    useEffect(()=>{panel.current.scrollTop=0;setCopy('Copy link');panel.current.querySelector('.dismiss').focus({preventScroll:true});},[q]);
    const copy=async()=>{
      const url=location.origin+urlFor(q.id);
      try {await navigator.clipboard.writeText(url);setCopy('Link copied');}
      catch { window.prompt('Copy this link',url); }
    };
    function explore(event,detail){ emit('resume',q.id); close(); leaveWeave(()=>emit(event,detail)); }
    const messages=sermons.filter(s=>s.questions.includes(q.id));
    const score=x=> (x.book===q.book?5:0)+(x.topic===q.topic?3:0)+x.tags.filter(t=>q.tags.includes(t)).length*4+x.places.filter(p=>q.places.includes(p)).length;
    const related=Q.filter(x=>x!==q).sort((a,b)=>score(b)-score(a)).slice(0,3);
    return html`<dialog className="reader" ref=${panel} data-lenis-prevent="true" aria-labelledby="reader-heading"
      onCancel=${e=>{e.preventDefault();close()}} onClick=${e=>{if(e.target===panel.current)close()}}>
      <div className="readbar">${back?html`<button onClick=${back}>← Previous answer</button>`:html`<span>${q.book}${when(q)}</span>`}
        <button className="dismiss" onClick=${close}>Close ×</button></div>
      <div className="reading" key=${q.id}>
      ${path && html`<p className="path-bar">Study path · <b>${path.name}</b> · ${path.at+1} of ${path.ids.length}</p>`}
      <span className="kicker">${TNAME[q.topic]} · ${q.book}</span>
      <h2 id="reader-heading">${q.q}</h2>
      <p className="short" dangerouslySetInnerHTML=${{__html:q.short}}></p>
      <div className="actions">
        <button className="go" aria-pressed=${saved} onClick=${toggle}>${saved?'✓ Saved':'Save question'}</button>
        <button className="go" onClick=${copy}>${copyLabel}</button>
        ${q.places.length>0 && html`<button className="go" onClick=${()=>explore('mapFocus',q.places)}>Show on map</button>`}
        <button className="go" onClick=${()=>explore('tlFocus',q.id)}>Show on timeline</button>
      </div>
      <div className="answer">
        <div className="body">
          ${illustrations[q.id]?.map((art,i)=>html`<${StudyFigure} key=${i} art=${art}/>`)}
          ${q.visual ? html`<figure className="vis"><div dangerouslySetInnerHTML=${{ __html: q.visual }}></div><figcaption>${q.cap}</figcaption></figure>` : null}
          <div dangerouslySetInnerHTML=${{ __html: q.body }}></div>
          ${q.differ ? html`<div className="differ"><h5>Where believers differ</h5><div className="views">${q.differ.views.map((v, i) => html`<div className="view" key=${i}><b>${v[0]}</b><span>${v[1]}</span></div>`)}</div>
            <div className="unity"><h6>Unity in Christ</h6><p>${q.differ.unity}</p></div></div>` : null}
          <div className="why"><h5>Why it matters</h5><p>${q.why}</p></div>
        </div>
        <div>
          <h5>Scripture (ESV)</h5>${q.verses.map((v, i) => html`<${Verse} key=${i} v=${v}/>`)}
          <h5>Timeline</h5><ol className="tl">${q.timeline.map((t, i) => html`<li key=${i}><time>${t[0]}</time><span>${t[1]}</span></li>`)}</ol>
          <h5>Sources</h5><ul className="src">${q.sources.map((s, i) => html`<li key=${i}><a href=${s[2]} target="_blank" rel="noopener">${s[0]}<small>${s[1]}</small></a></li>`)}</ul>
        </div>

      </div>
      ${messages.length>0 && html`<h3>Sermons and teaching</h3><div className="sermon-grid">${messages.map(s=>html`<${Sermon} key=${s.videoId} s=${s}/>`)}</div>`}
      ${path && path.at<path.ids.length-1 && html`<button className="btn gold path-next" onClick=${()=>emit('openCard',path.ids[path.at+1])}>Next in “${path.name}”: ${byId.get(path.ids[path.at+1]).q} →</button>`}
      ${path && path.at===path.ids.length-1 && html`<p className="path-bar">You’ve finished “${path.name}”.</p>`}
      <h3>Related questions</h3>
      ${related.map(x=>html`<button key=${x.id} className="qlink" onClick=${()=>emit('openCard',x.id)}>${x.q}</button>`)}
      </div></dialog>`;
  }

  function Questions({init,onState}) {
    const [topic,setTopic]=useState(init.topic||'all'), [book,setBook]=useState(init.book||''), [text,setText]=useState(init.search||'');
    const [mode,setMode]=useState(init.mode||'featured'), [stack,setStack]=useState(init.open||[]);
    const [saved,setSaved]=useState(()=>readList('saved')), [recent,setRecent]=useState(()=>readList('recent'));
    const [volatile,setVolatile]=useState(false), [pathId,setPath]=useState(null);
    const current=byId.get(stack.at(-1));
    const activePath=PATHS.find(x=>x.id===pathId), pathAt=current&&activePath?activePath.ids.indexOf(current.id):-1;
    const results=useRef();
    function browse(mode,topic='all',term='') {
      setTopic(topic); setText(term); setBook(''); setMode(mode);
      requestAnimationFrame(()=>scrollToEl(results.current,-15,.55));
    }
    useEffect(()=>{
      const open=id=>{
        if(!byId.has(id))return;
        setStack(s=>s.at(-1)===id?s:[...s,id]);
        if(idFromUrl()!==id)history.pushState({q:id},'',urlFor(id));
      };
      const first=window.START_Q&&byId.has(window.START_Q)?window.START_Q:idFromUrl();
      if(first)setStack([first]);
      // Back and Forward move between answers; leaving an answer's address closes the reader.
      const pop=()=>{
        const id=idFromUrl();
        if(!id){setStack([]);return;}
        setStack(s=>{const i=s.lastIndexOf(id);return i>=0?s.slice(0,i+1):[...s,id]});
      };
      addEventListener('popstate',pop);
      const off=on('openCard',open), search=on('search',term=>browse('all','all',term));
      const offClose=on('closeCard',()=>close());
      return ()=>{off();search();offClose();removeEventListener('popstate',pop)};
    },[]);
    useEffect(()=>{document.title=current?current.q+' · From Eden to Eternity':BASE_TITLE;},[current]);
    useEffect(()=>{if(current)setRecent(s=>[current.id,...s.filter(id=>id!==current.id)].slice(0,30));},[current]);
    useEffect(()=>{
      try {localStorage.setItem('los.saved',JSON.stringify(saved)); localStorage.setItem('los.recent',JSON.stringify(recent));}
      catch {setVolatile(true)}
    },[saved,recent]);
    const close=()=>{
      document.querySelector("dialog.reader")?.close();
      setStack([]);
      if(idFromUrl())history.pushState(null,'',homeUrl());
      document.title=BASE_TITLE;
    };
    const toggle=id=>setSaved(s=>s.includes(id)?s.filter(x=>x!==id):[id,...s]);
    const t=text.toLowerCase().trim();
    const choices={featured, saved, recent};
    const pool=choices[mode]?choices[mode].map(id=>byId.get(id)):Q;
    const hit=pool.filter(q=> (topic==='all'||topic===q.topic)&&(!book||book===q.book)&&
      (!t||[q.q,plain(q.short),plain(q.body),q.book,TNAME[q.topic],...q.tags,...q.verses.flatMap(v=>[v.r,v.t]),q.differ?.views.flat().join(' '),...q.places.map(p=>PL[p]?.n)].join(' ').toLowerCase().includes(t)));
    useEffect(()=>{
      onState({topic,book,search:text,open:stack,mode});
    },[topic,book,text,mode,saved,recent,stack]);
    return html`<section className="band" id="questions">
      <${Opener} art="eden" kicker="Study library" title="Explore by topic">Every answer starts with Scripture as the inspired, inerrant Word of God. Where believers differ, explore the views side by side and what unites us in Christ.<//>
      <div className="wrap">
        ${recent.length>0 && !current && html`<div className="resume-row"><span className="kicker">Pick up where you left off</span>
          <div>${recent.slice(0,3).map(id=>byId.get(id)).map(x=>html`<button key=${x.id} className="qlink" onClick=${()=>emit('openCard',x.id)}><small>${TNAME[x.topic]}</small>${x.q}</button>`)}</div></div>`}
        <span className="kicker">Study paths</span><div className="paths swipe">${PATHS.map(x=>html`<button key=${x.id} onClick=${()=>{setPath(x.id);emit('openCard',x.ids[0])}}>
          <i><img src=${asset('assets/ink/path-' + x.id + '.webp')} width="600" height="400" loading="lazy" decoding="async" alt=""/></i><b>${x.name}</b><span>${x.blurb}</span><small>${x.ids.length} questions · Start →</small></button>`)}</div>
        <div className="topics">${TOPICS.map(tp=>html`<button key=${tp.id} aria-pressed=${topic===tp.id} onClick=${()=>browse('all',tp.id)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round"><path d=${symbols[tp.id]}/></svg>
          <span>${tp.name}</span><small>${Q.filter(q=>q.topic===tp.id).length} questions →</small></button>`)}</div>
        <div ref=${results} className="library">
          <div className="tabs">${[['featured','Featured'],['all','All '+Q.length],['saved','Saved · '+saved.length],['recent','Recent']].map(([key,label])=>html`<button key=${key} aria-pressed=${mode===key} onClick=${()=>browse(key)}>${label}</button>`)}</div>
          ${volatile && html`<p>Storage unavailable. Saved and recent questions last for this visit only.</p>`}
          <div className="tools">
            <input className="search" type="search" placeholder="Search questions, verses, places…" aria-label="Search library" value=${text} onChange=${e=>{setText(e.target.value);if(mode==='featured')setMode('all')}}/>
            <select className="book" aria-label="Topic" value=${topic} onChange=${e=>{setTopic(e.target.value);if(mode==='featured')setMode('all')}}><option value="all">All topics</option>${TOPICS.map(tp=>html`<option key=${tp.id} value=${tp.id}>${tp.name}</option>`)}</select>
            <select className="book" aria-label="Book" value=${book} onChange=${e=>{setBook(e.target.value);if(mode==='featured')setMode('all')}}><option value="">All books</option>${BOOKS.filter(b=>Q.some(q=>q.book===b)).map(b=>html`<option key=${b}>${b}</option>`)}</select>
          </div>
          <div className="summary" aria-live="polite">${topic==='all'?'':TNAME[topic]+' · '}${hit.length} ${hit.length===1?'question':'questions'}
          ${(text||book||topic!=='all') && html`<button onClick=${()=>browse(mode)}>Clear filters ×</button>`}</div>
          <div id="qlist" className=${"cards"+(mode!=="all"?" swipe":"")}>${hit.map(q=>html`<article key=${q.id} className="card">
            <div className="meta"><span className="bk-tag">${q.book}</span> · ${TNAME[q.topic]}</div>
            <div className="question-title">
            <h4><button onClick=${()=>emit('openCard',q.id)}>${q.q}</button></h4>
            ${illustrations[q.id] && html`<button className="art-thumb" tabIndex="-1" aria-label=${'View illustrated answer: '+q.q} onClick=${()=>emit('openCard',q.id)}><img src=${illustrations[q.id][0].thumb || illustrations[q.id][0].image} loading="lazy" decoding="async" alt=""/></button>`}
            </div>
            <p className="short" dangerouslySetInnerHTML=${{__html:q.short}}></p>
            ${sermons.some(s=>s.questions.includes(q.id))&&html`<small className="has-sermon">▶ Includes teaching</small>`}
            <div className="actions"><button className="go primary" onClick=${()=>emit('openCard',q.id)}>Read answer →</button>
              <button className="go" aria-pressed=${saved.includes(q.id)} onClick=${()=>toggle(q.id)}>${saved.includes(q.id)?'✓ Saved':'Save'}</button></div>
          </article>`)}</div>
          ${!hit.length && html`<p>${!pool.length?(mode==='recent'?'Questions you read will appear here.':'Use Save on a question to find it here.'):'No matches. Try a different word or clear the filters.'}</p>`}
          ${mode!=='all' && html`<button className="btn more" onClick=${()=>browse('all')}>Browse all ${Q.length} questions →</button>`}
        </div>
      </div>
      ${current && html`<${Reader} q=${current} close=${close} saved=${saved.includes(current.id)} toggle=${()=>toggle(current.id)} back=${stack.length>1?()=>history.back():null} path=${pathAt>=0?{...activePath,at:pathAt}:null}/>`}
    </section>`;
  }

  function Footer() {
    return html`<footer><div className="wrap">
      <h3>About this study</h3>
      <p>Unless otherwise noted, Scripture quotations are from the ESV® Bible (The Holy Bible, English Standard Version®), © 2001 by Crossway, a publishing ministry of Good News Publishers. Used by permission. All rights reserved.</p>
      <p>Quotations marked NKJV are from the New King James Version®, © 1982 by Thomas Nelson. Used by permission. All rights reserved. Passages under “Read in context” are from the King James Version (public domain).</p>
      <p>In the Bible reader, each chapter carries its own copyright notice. NKJV, NLT and NIV text is served through API.Bible, which counts chapter views without names or email addresses.</p>
      <p>Timeline dates are approximate. Creation (4004 BC) and the Flood (2348 BC) follow Archbishop Ussher; from Abraham on, dates follow the early-date chronology (Exodus c. 1446 BC, from 1 Kings 6:1). Books' writing dates and authors are the traditional ones.</p>
      <p>Map data: Natural Earth (public domain); biblical place coordinates from OpenBible.info's Bible Geocoding Data (CC BY 4.0). Motion components adapted from React Bits (reactbits.dev). Built with React, GSAP, Lenis and three.js.</p>
      <p className="unity-line">“Eager to maintain the unity of the Spirit in the bond of peace.” <span>Ephesians 4:3</span></p>
    </div><img src=${asset('assets/ink/city.webp')} width="1500" height="844" loading="lazy" decoding="async" alt=""/></footer>`;
  }

  /* ================= Bible reader =================
     Text comes from eden2eternity-api (a Cloudflare Worker that holds the API keys).
     Chapter markup is rebuilt as plain React elements, never inserted as HTML. */
  const BIBLE_API = 'https://eden2eternity-api.zkujath.workers.dev';
  const CODES = 'GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV'.split(' ');
  const CHAPTERS = [50,40,27,36,34,24,21,4,31,24,22,25,29,36,10,13,10,42,150,31,12,8,66,52,5,48,12,14,3,9,1,4,7,3,3,3,2,14,4,28,16,24,21,28,16,16,13,6,6,4,4,5,3,6,4,3,1,13,5,5,3,5,1,1,1,22];
  const BIBLE_BOOKS = 'Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|1 Samuel|2 Samuel|1 Kings|2 Kings|1 Chronicles|2 Chronicles|Ezra|Nehemiah|Esther|Job|Psalms|Proverbs|Ecclesiastes|Song of Solomon|Isaiah|Jeremiah|Lamentations|Ezekiel|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi|Matthew|Mark|Luke|John|Acts|Romans|1 Corinthians|2 Corinthians|Galatians|Ephesians|Philippians|Colossians|1 Thessalonians|2 Thessalonians|1 Timothy|2 Timothy|Titus|Philemon|Hebrews|James|1 Peter|2 Peter|1 John|2 John|3 John|Jude|Revelation'.split('|');
  const bookName = b => b === 18 ? 'Psalm' : BIBLE_BOOKS[b];
  const refName = (b, c, v, v2) => bookName(b) + ' ' + c + (v ? ':' + v + (v2 && v2 !== v ? '–' + v2 : '') : '');
  const BOOK_AT = Object.fromEntries([...BIBLE_BOOKS.map((n, i) => [n.toLowerCase(), i]), ['psalm', 18], ['song of songs', 21]]);
  const REF_RE = new RegExp('(?<![\\w])(' + Object.keys(BOOK_AT).sort((a, b) => b.length - a.length).join('|') + ')\\.?\\s+(\\d+(?:[:\\d]|\\s?[–-]\\s?(?=\\d)|,\\s?(?=\\d+(?![\\w\\s]*[A-Z])))*)', 'gi');
  /* "Luke 7:1–17, 8:3" → [{b,c,v,c2,v2}, …] */
  function parseRefs(text) {
    const out = [];
    for (const m of String(text || '').matchAll(REF_RE)) {
      const b = BOOK_AT[m[1].toLowerCase()], single = CHAPTERS[b] === 1; let chap = single ? 1 : 0, verses = single;
      for (const part of m[2].split(',')) {
        const [from, to] = part.trim().split(/\s?[–-]\s?/); if (!from) continue;
        const read = s => { if (s.includes(':')) { const [c, v] = s.split(':'); verses = true; chap = +c; return [+c, +v]; } return verses ? [chap, +s] : [+s, 0]; };
        const [c, v] = read(from), [c2, v2] = to ? read(to) : [c, v];
        if (c >= 1 && c <= CHAPTERS[b]) out.push({ b, c, v, c2: Math.max(c, Math.min(c2, CHAPTERS[b])), v2 });
      }
    }
    return out;
  }
  const inChapter = (refs, b, c) => refs.some(r => r.b === b && c >= r.c && c <= r.c2);

  let studyIndex = null;
  function studyFor(b, c) {
    studyIndex = studyIndex || {
      cards: Q.map(q => ({ q, key: q.verses.flatMap(v => parseRefs(v.r)), all: parseRefs([q.q, q.short, q.body, q.why].map(plain).join(' ')) })),
      events: window.EV.map(e => ({ e, refs: parseRefs(e[5]) })),
      places: ((window.GOSPELS || {}).places || []).map(p => ({ id: p[0], refs: parseRefs(p.slice(2).join('; ')) })),
      sermons: sermons.map(s => ({ s, refs: parseRefs(s.passage) }))
    };
    const x = studyIndex, key = x.cards.filter(k => inChapter(k.key, b, c)), rest = x.cards.filter(k => !key.includes(k) && inChapter(k.all, b, c));
    const cards = [...key, ...rest].map(k => k.q);
    const places = [...new Set([...key.flatMap(k => k.q.places), ...x.places.filter(p => inChapter(p.refs, b, c)).map(p => p.id)])].filter(id => PL[id]);
    return { cards, places, events: x.events.filter(k => inChapter(k.refs, b, c)).map(k => k.e), sermons: x.sermons.filter(k => inChapter(k.refs, b, c)).map(k => k.s) };
  }

  /* API.Bible and ESV chapter markup → [{kind, parts:[{n}|{t,c,v}|{br}]}] */
  function chapterBlocks(source) {
    const body = new DOMParser().parseFromString(source, 'text/html').body, blocks = []; let verse = 0;
    const BLOCK = 'p,h1,h2,h3,h4,h5,li,tr,blockquote,div,section,table,tbody,ul,ol';
    const kindOf = el => {
      const c = el.classList;
      if (/^H\d$/.test(el.tagName) || [...c].some(k => /^(s\d?|ms\d?|qa|sp|cl)$/.test(k))) return 'head';
      if (c.contains('d') || c.contains('psalm-title')) return 'title';
      if ([...c].some(k => /^(r|mr|sr)$/.test(k))) return 'cross';
      if (c.contains('b')) return 'gap';
      const q = [...c].find(k => /^(q|li|pi|qm)\d?$/.test(k));
      return q ? (/[23]$/.test(q) ? 'line in' : 'line') : c.contains('block-indent') ? 'line' : /^(m|nb|pmo)$/.test(el.className) ? 'flush' : 'para';
    };
    function inline(node, cls, parts) {
      for (const n of node.childNodes) {
        if (n.nodeType === 3) { const t = n.textContent.replace(/\s+/g, ' '); if (t) parts.push({ t, c: cls, v: verse }); continue; }
        if (n.nodeType !== 1 || /^(SCRIPT|STYLE|IFRAME|OBJECT|AUDIO)$/.test(n.tagName)) continue;
        const c = n.classList;
        if (n.tagName === 'BR') { parts.push({ br: true }); continue; }
        if (c.contains('v') || c.contains('verse-num') || c.contains('chapter-num')) {
          const num = parseInt(n.dataset.number || n.textContent.split(':').pop(), 10);
          if (num) { verse = num; parts.push({ n: num, label: (n.dataset.number || String(num)) }); } continue;
        }
        if (c.contains('footnote') || c.contains('f') || c.contains('x')) continue;
        const add = c.contains('wj') || c.contains('woc') ? 'wj' : c.contains('nd') || c.contains('sc') || c.contains('small-caps') ? 'nd' : c.contains('it') || c.contains('tl') || c.contains('add') || n.tagName === 'I' || n.tagName === 'EM' ? 'it' : '';
        inline(n, (cls + ' ' + add).trim(), parts);
        if (n.tagName === 'TD' || n.tagName === 'TH') parts.push({ t: ' ', c: '', v: verse });
      }
    }
    (function walk(el) {
      for (const n of el.children) {
        if (n.querySelector(BLOCK)) { walk(n); continue; }
        if (!n.matches(BLOCK) || /^(mt\d?|ie)$/.test(n.className)) continue; // the page already shows the book title
        const kind = kindOf(n), parts = [];
        if (kind !== 'gap') inline(n, '', parts);
        if (kind === 'gap' || parts.some(p => p.n || (p.t && p.t.trim()))) blocks.push({ kind, parts });
      }
    })(body);
    return blocks;
  }

  const bibleStore = {
    get() { try { return JSON.parse(localStorage.getItem('los.read')) || {}; } catch { return {}; } },
    set(d) { try { localStorage.setItem('los.read', JSON.stringify({ ...this.get(), ...d })); } catch {} }
  };
  const getJSON = async path => {
    const r = await fetch(BIBLE_API + path); const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || 'The Bible text could not load.'); return d;
  };
  let translationsLoad = null;
  const loadTranslations = () => translationsLoad || (translationsLoad = getJSON('/translations').catch(e => { translationsLoad = null; throw e; }));
  const chapterMemory = new Map(); // this visit only; ESV text is never kept
  async function loadChapter(t, at) {
    const key = t + at; if (chapterMemory.has(key)) return chapterMemory.get(key);
    const d = await getJSON('/chapter/' + t + '/' + at); if (t !== 'ESV') chapterMemory.set(key, d); return d;
  }
  /* FUMS: the usage tracker API.Bible's license requires wherever its text is shown. */
  function trackView(token) {
    if (!token) return;
    if (!window.fums) {
      window.fumsData = window.fumsData || []; window.fums = function () { window.fumsData.push(arguments); };
      const s = document.createElement('script'); s.src = 'https://pkg.api.bible/fumsV3.min.js'; s.async = true; document.body.append(s);
    }
    window.fums('trackView', token);
  }
  /* Addresses look like #read/NKJV/JHN.3.16 or #read/JHN.3.16-18 */
  function readFromUrl() {
    const m = location.hash.match(/^#read\/(?:([A-Z]{3,4})\/)?([1-3]?[A-Z]{2,3})\.(\d+)(?:\.(\d+)(?:-(\d+))?)?$/); if (!m) return null;
    const b = CODES.indexOf(m[2]); if (b < 0 || +m[3] < 1 || +m[3] > CHAPTERS[b]) return null;
    return { t: m[1], b, c: +m[3], v: +m[4] || 0, v2: +m[5] || +m[4] || 0 };
  }
  const readUrl = p => homeUrl() + '#read/' + (p.t ? p.t + '/' : '') + CODES[p.b] + '.' + p.c + (p.v ? '.' + p.v + (p.v2 > p.v ? '-' + p.v2 : '') : '');
  const fromRef = text => { const r = parseRefs(text)[0]; return r && { b: r.b, c: r.c, v: r.v, v2: r.c2 === r.c ? r.v2 : 0 }; };

  function ChapterText({ blocks, at, pick }) {
    const lit = v => at.v && v >= at.v && v <= Math.max(at.v, at.v2 || 0);
    return html`<div className="scripture">${blocks.map((bl, i) => {
      if (bl.kind === 'gap') return html`<div key=${i} className="gap"></div>`;
      const Tag = bl.kind === 'head' ? 'h4' : 'p';
      return html`<${Tag} key=${i} className=${bl.kind}>${bl.parts.map((p, j) => p.br ? html`<br key=${j}/>`
        : p.n ? html`<button key=${j} className="vn" data-vn=${p.n} aria-label=${'Verse ' + p.label} aria-pressed=${!!lit(p.n)} onClick=${() => pick(p.n)}>${p.label}</button>`
        : html`<span key=${j} className=${(p.c + (bl.kind !== 'head' && lit(p.v) ? ' lit' : '')).trim()}>${p.t}</span>`)}<//>`;
    })}</div>`;
  }

  function BibleReader() {
    const box = useRef(), pushed = useRef(false), seq = useRef(0), body = useRef();
    const [at, setAt] = useState(null), [list, setList] = useState([]), [data, setData] = useState(null), [error, setError] = useState('');
    const [size, setSize] = useState(() => Math.min(28, Math.max(16, bibleStore.get().size || 20)));
    const [term, setTerm] = useState(''), [found, setFound] = useState(null), [copied, setCopied] = useState('');
    const t = at && ((list.find(x => x.id === at.t) || list.find(x => x.id === bibleStore.get().t) || list[0] || {}).id);

    const go = next => { setFound(null); setCopied(''); setAt(prev => { const p = { ...prev, v: 0, v2: 0, ...next }; history.replaceState(history.state, '', readUrl(p)); return p; }); };
    useEffect(() => {
      const show = p => { if (!p) return; const n = { v: 0, v2: 0, t: bibleStore.get().t, ...p };
        if (!readFromUrl()) { history.pushState({ read: 1 }, '', readUrl(n)); pushed.current = true; } else history.replaceState(history.state, '', readUrl(n));
        setFound(null); setCopied(''); setAt(n); };
      const first = readFromUrl(); if (first) setAt(first);
      const sync = () => { const p = readFromUrl(); if (!p) pushed.current = false; setAt(p); };
      // Links to a passage open here. With a modifier key they still go to Bible Gateway.
      const click = e => {
        const a = e.target.closest && e.target.closest('a[href^="https://www.biblegateway.com/passage/"]');
        if (!a || a.dataset.external || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
        const p = fromRef(new URL(a.href).searchParams.get('search')); if (p) { e.preventDefault(); show(p); }
      };
      addEventListener('popstate', sync); document.addEventListener('click', click); const off = on('read', show);
      return () => { removeEventListener('popstate', sync); document.removeEventListener('click', click); off(); };
    }, []);
    const isOpen = !!at;
    useEffect(() => { if (!isOpen) return; const el = box.current; el.showModal(); return () => el.close(); }, [isOpen]);
    const loadList = () => { setError(''); loadTranslations().then(setList).catch(() => setError('The Bible text could not load. Check your connection and try again.')); };
    useEffect(() => { if (isOpen && !list.length) loadList(); }, [isOpen]);
    const key = at && t ? t + '/' + CODES[at.b] + '.' + at.c : '';
    const load = () => {
      if (!key) return; const id = ++seq.current; setError(''); setData(null);
      loadChapter(t, CODES[at.b] + '.' + at.c).then(d => { if (id !== seq.current) return;
        setData({ ...d, key, blocks: chapterBlocks(d.html) }); trackView(d.fums); bibleStore.set({ t, b: at.b, c: at.c }); emit('readAt'); })
        .catch(e => { if (id === seq.current) setError(e.message); });
    };
    useEffect(load, [key]);
    useEffect(() => { if (at) document.title = refName(at.b, at.c) + ' · From Eden to Eternity'; }, [at && at.b, at && at.c]);
    useEffect(() => {
      if (!data || !box.current) return;
      const mark = at && at.v && box.current.querySelector(`[data-vn="${at.v}"]`);
      if (mark) mark.scrollIntoView({ block: 'center' }); else box.current.scrollTop = 0;
    }, [data]);
    useEffect(() => bibleStore.set({ size }), [size]);
    const study = useMemo(() => at ? studyFor(at.b, at.c) : null, [at && at.b, at && at.c]);
    if (!at) return null;

    const close = () => { const q = byId.get(idFromUrl()); document.title = q ? q.q : BASE_TITLE; if (pushed.current) { pushed.current = false; history.back(); } else { history.replaceState(null, '', homeUrl()); setAt(null); } };
    const leave = then => { pushed.current = false; history.replaceState(null, '', homeUrl()); setAt(null); leaveWeave(then); };
    const step = d => { let { b, c } = at; c += d; if (c < 1) { b -= 1; c = CHAPTERS[b]; } else if (c > CHAPTERS[b]) { b += 1; c = 1; } return b < 0 || b > 65 ? null : { b, c }; };
    const prev = step(-1), next = step(1);
    const pick = v => { setCopied(''); setAt(p => { const n = { ...p, v: p.v === v && !(p.v2 > v) ? 0 : v, v2: v }; if (!n.v) n.v2 = 0; history.replaceState(history.state, '', readUrl({ ...n, t })); return n; }); };
    const copy = async () => { const url = location.origin + readUrl({ ...at, t }); try { await navigator.clipboard.writeText(url); setCopied('Link copied'); } catch { window.prompt('Copy this link', url); } };
    const submit = e => {
      e.preventDefault(); const q = term.trim(); if (!q) return; const p = fromRef(q);
      if (p) { go(p); setTerm(''); return; }
      const st = t && t !== 'ESV' ? t : (list.find(x => x.id !== 'ESV') || {}).id; if (!st) { setFound({ q, note: 'Word search needs the NKJV, NLT or NIV.' }); return; }
      setFound({ q, loading: true }); box.current.scrollTop = 0;
      getJSON('/search/' + st + '?q=' + encodeURIComponent(q)).then(d => { trackView(d.fums); setFound({ q, t: st, ...d }); }).catch(x => setFound({ q, note: x.message }));
    };
    const ready = data && data.key === key;
    return html`<dialog className="bible" ref=${box} data-lenis-prevent="true" aria-label="Bible reader" onCancel=${e => { if (e.target === box.current) { e.preventDefault(); close(); } }} onClick=${e => { if (e.target === box.current) close(); }}>
      <div className="biblebar">
        <select aria-label="Book" value=${at.b} onChange=${e => go({ b: +e.target.value, c: 1 })}>
          <optgroup label="Old Testament">${BIBLE_BOOKS.slice(0, 39).map((n, i) => html`<option key=${i} value=${i}>${n}</option>`)}</optgroup>
          <optgroup label="New Testament">${BIBLE_BOOKS.slice(39).map((n, i) => html`<option key=${i + 39} value=${i + 39}>${n}</option>`)}</optgroup></select>
        <select aria-label="Chapter" value=${at.c} onChange=${e => go({ c: +e.target.value })}>${Array.from({ length: CHAPTERS[at.b] }, (_, i) => html`<option key=${i} value=${i + 1}>${i + 1}</option>`)}</select>
        <select aria-label="Translation" value=${t || ''} disabled=${!list.length} onChange=${e => { bibleStore.set({ t: e.target.value }); go({ t: e.target.value, v: at.v, v2: at.v2 }); }}>${list.length ? list.map(x => html`<option key=${x.id} value=${x.id}>${x.id}</option>`) : html`<option value="">…</option>`}</select>
        <span className="sizes"><button aria-label="Smaller text" disabled=${size <= 16} onClick=${() => setSize(size - 2)}>A−</button><button aria-label="Larger text" disabled=${size >= 28} onClick=${() => setSize(size + 2)}>A+</button></span>
        <form onSubmit=${submit}><input type="search" aria-label="Go to a passage or search for words" placeholder="John 3:16, or a word" value=${term} onChange=${e => setTerm(e.target.value)}/></form>
        <button className="dismiss" onClick=${close}>Close ×</button>
      </div>
      <div className="biblepage">
        <main ref=${body} style=${{ '--read': size + 'px' }}>
          ${found ? html`<div className="found" aria-live="polite"><button className="qlink" onClick=${() => setFound(null)}>← Back to ${refName(at.b, at.c)}</button>
              <h2>“${found.q}”</h2>${found.loading ? html`<p>Searching…</p>` : found.note ? html`<p>${found.note}</p>` : html`<p>${found.total ? found.total + ' verses in the ' + found.t + (found.total > found.verses.length ? '. Showing the ' + found.verses.length + ' closest.' : '.') : 'No verses matched. Try fewer words, or a passage such as John 3:16.'}</p>
              ${found.verses.map(v => { const [bk, c, n] = v.id.split('.'); return html`<button key=${v.id} className="hit" onClick=${() => go({ t: found.t, b: CODES.indexOf(bk), c: +c, v: +n, v2: +n })}><b>${v.reference}</b><span>${plain(v.text)}</span></button>`; })}`}</div>`
          : html`<header><h2>${refName(at.b, at.c)}</h2><p>${(list.find(x => x.id === t) || {}).name || ''}</p></header>
            ${error ? html`<div className="problem" role="alert"><p>${error}</p><button className="btn gold" onClick=${() => list.length ? load() : loadList()}>Try again</button>
              <a className="go" data-external="1" target="_blank" rel="noopener" href=${passage(refName(at.b, at.c))}>Read on Bible Gateway ↗</a></div>`
            : ready ? html`<${React.Fragment}>
              <${ChapterText} blocks=${data.blocks} at=${at} pick=${pick}/>
              ${data.partial && html`<p className="note">Crossway limits how much of a short book can appear on one page. <a href=${data.link} target="_blank" rel="noopener">Read all of ${bookName(at.b)} at ESV.org ↗</a></p>`}
              <p className="rights">${data.copyright} ${t === 'ESV' ? html`<a href="https://www.esv.org" target="_blank" rel="noopener">www.esv.org</a>` : ''}</p><//>`
            : html`<p className="wait" aria-live="polite">Opening ${refName(at.b, at.c)}…</p>`}`}
          <nav className="turn" aria-label="Chapters">${prev ? html`<button onClick=${() => go(prev)}>← ${refName(prev.b, prev.c)}</button>` : html`<span></span>`}${next ? html`<button onClick=${() => go(next)}>${refName(next.b, next.c)} →</button>` : html`<span></span>`}</nav>
        </main>
        <aside aria-label=${'Study ' + refName(at.b, at.c)}>
          <h3>Study this chapter</h3>
          ${!study.cards.length && !study.places.length && !study.events.length && !study.sermons.length && html`<p>No study notes for this chapter yet.</p>`}
          ${study.cards.length > 0 && html`<h5>Questions</h5>${study.cards.slice(0, 7).map(q => html`<button key=${q.id} className="qlink" onClick=${() => leave(() => emit('openCard', q.id))}>${q.q}</button>`)}`}
          ${study.places.length > 0 && html`<h5>Places</h5><div className="chips">${study.places.slice(0, 10).map(id => html`<button key=${id} className="chip" onClick=${() => leave(() => { emit('closeCard'); requestAnimationFrame(() => emit('mapFocus', [id])); })}>${PL[id].n}</button>`)}</div>`}
          ${study.events.length > 0 && html`<h5>Timeline</h5><ol className="tl">${study.events.slice(0, 6).map((e, i) => html`<li key=${i}><time>${yr(e[0])}</time><span><b>${e[3]}.</b> ${e[4]}</span></li>`)}</ol>`}
          ${study.sermons.length > 0 && html`<h5>Sermons</h5>${study.sermons.slice(0, 4).map(s => html`<a key=${s.videoId} className="qlink" target="_blank" rel="noopener" href=${'https://www.youtube.com/watch?v=' + s.videoId}><small>${s.preacher}</small>${s.title} ↗</a>`)}`}
        </aside>
      </div>
      ${at.v > 0 && !found && html`<div className="picked" role="status"><b>${refName(at.b, at.c, at.v, at.v2)}</b><button onClick=${copy}>${copied || 'Copy link'}</button><button aria-label="Clear the selected verse" onClick=${() => go({ v: 0 })}>Clear</button></div>`}
    </dialog>`;
  }

  function BibleSection() {
    const [last, setLast] = useState(() => bibleStore.get()); useEffect(() => on('readAt', () => setLast(bibleStore.get())), []);
    const has = Number.isInteger(last.b) && BIBLE_BOOKS[last.b];
    const starts = [['Genesis 1', 'In the beginning'], ['Psalm 23', 'The LORD is my shepherd'], ['Isaiah 53', 'The suffering Servant'], ['Matthew 5', 'The Sermon on the Mount'], ['John 1', 'The Word became flesh'], ['Romans 8', 'Life in the Spirit']];
    return html`<section id="bible" className="band">
      <${Opener} art="light" kicker="Read the Word" title="Open the Bible">Read any chapter, with the questions, places, events and sermons that go with it alongside.<//>
      <div className="wrap">
      <div className="biblestart">
        <form className="ask" onSubmit=${e => { e.preventDefault(); const i = e.currentTarget.elements.ref, p = fromRef(i.value); if (p) { i.setCustomValidity(''); emit('read', p); } else { i.setCustomValidity('Enter a book and chapter, such as John 3.'); i.reportValidity(); } }}>
          <input name="ref" aria-label="Book and chapter" placeholder="Try John 3:16 or Psalm 23" onInput=${e => e.currentTarget.setCustomValidity('')}/><button className="btn gold">Read</button></form>
        ${has && html`<button className="btn" onClick=${() => emit('read', { b: last.b, c: last.c })}>Continue in ${refName(last.b, last.c)} →</button>`}
      </div>
      <div className="starts">${starts.map(([r, s]) => html`<button key=${r} onClick=${() => emit('read', fromRef(r))}><b>${r}</b><span>${s}</span></button>`)}</div>
    </div></section>`;
  }

  /* ================= The thread of prophecy ================= */
  let weaveLoad = null;
  const loadWeave = () => weaveLoad || (weaveLoad = Promise.all([
    new Promise((ok, no) => { const s = document.createElement('script'); s.src = asset('data/prophecy.js'); s.onload = ok; s.onerror = no; document.head.append(s); }).then(() => import(asset('prophecy/weave.js'))),
    new Promise((ok, no) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = asset('prophecy/weave.css'); l.onload = ok; l.onerror = no; document.head.append(l); })
  ]).then(([m]) => m.createWeave({ React, html, emit, byId, asset, parseRefs, fromRef, CHAPTERS, still: reduce, soft: noCard })).catch(e => { weaveLoad = null; throw e; }));
  function Prophecy({ change }) {
    const [state, set] = useState(null), page = useRef(null); // state: null, or { start }
    useEffect(() => {
      const open = (start, quiet) => { if (weaving) return; weaving = true; if (!quiet && !atWeave()) history.pushState({ weave: 1 }, '', weaveUrl()); set({ start: typeof start === 'string' ? start : '' }); };
      const shut = quiet => { if (!weaving) return; weaving = false; if (!quiet) history.pushState(null, '', homeUrl()); set(null); };
      const off = on('prophecy', start => start === false ? shut() : open(start));
      const pop = () => { if (atWeave()) open('', true); else if (!idFromUrl() && !readFromUrl()) shut(true); };
      addEventListener('popstate', pop); if (atWeave()) open('', true);
      return () => { off(); removeEventListener('popstate', pop); };
    }, []);
    const [Weave, ready] = useState(null), [lost, lose] = useState(false);
    useEffect(() => {
      document.documentElement.classList.toggle('weaving', !!state); change(!!state);
      if (!state) { window.lenisI && window.lenisI.start(); return; }
      window.lenisI && window.lenisI.stop(); lose(false);
      document.title = 'The thread of prophecy · From Eden to Eternity';
      loadWeave().then(W => ready(() => W)).catch(e => { console.warn(e); lose(true); });
      return () => { document.title = BASE_TITLE; };
    }, [state]);
    if (!state) return null;
    return Weave ? html`<${Weave} start=${state.start} close=${() => emit('prophecy', false)}/>`
      : html`<div className="weave wait" role="status">${lost ? html`<p>The thread could not load. <button className="btn gold" onClick=${() => emit('prophecy', false)}>Go back</button></p>` : 'Picking up the thread…'}</div>`;
  }
  function Door() {
    return html`<section id="prophecy" className="door"><img src=${asset('prophecy/art/door.webp')} width="1800" height="800" loading="lazy" decoding="async" alt=""/>
      <div className="wrap"><h2>One thread runs through the whole Bible</h2><p>Follow the promises of God from a ruined garden to a city with open gates, and see where each one is kept.</p>
      <button className="btn" onClick=${() => emit('prophecy')}>Follow the thread of prophecy</button></div></section>`;
  }

  /* ================= App ================= */
  function App({ init }) {
    const state = useRef({ ...init });
    const [active, setActive] = useState('top'), [weave, setWeave] = useState(false);
    const onState = p => { Object.assign(state.current, p); };
    useEffect(() => { const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = weave ? '#15110d' : active === 'top' ? '#000000' : '#fbf0de'; }, [active, weave]);
    useEffect(() => {
      if (motion && window.Lenis) {
        try { const l = new Lenis({ lerp: 0.16 }); window.lenisI = l; l.on('scroll', () => ST && ST.update()); G.ticker.add(t => l.raf(t * 1000)); G.ticker.lagSmoothing(0); } catch (e) {}
      }
      const ids = ['top','questions','prophecy','bible','gospels','map','timeline','sermons'];
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
      ids.forEach(i => { const el = document.getElementById(i); el && io.observe(el); });
      if (ST) { setTimeout(() => ST.refresh(), 300); document.fonts && document.fonts.ready.then(() => ST.refresh()); }
      return () => io.disconnect();
    }, []);
    return html`<${React.Fragment}>
      <${Journey}/>
      <${Questions} init=${init} onState=${onState}/>
      <${Door}/>
      <${BibleSection}/>
      <${GospelStudy}/>
      ${M ? html`<${MapSection} init=${init} onState=${onState}/>` : null}
      <${TimelineSection}/>
      <${SermonLibrary}/>
      <${Footer}/>
      <${Prophecy} change=${setWeave}/>
      <${Dock} active=${weave ? 'prophecy' : active}/>
      <${BibleReader}/>
    <//>`;
  }

  const start = d => { ReactDOM.createRoot(rootEl).render(html`<${App} init=${d || {}}/>`); };
  start({});
})();
