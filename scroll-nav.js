// Moves between pages without a reload: the background colors fade into each other,
// a distortion wave carries the center content across, and the header stays put.
// Order: Home → Info → Work's slides → Contact, same as the nav. Scrolling, links, dots and Back all use it.
//
// Every page is a normal HTML file. This script fetches the others in the background and
// adds their views (.view), header text (.lead) and styles to the page you are on.
// Without it (or when opened as a file), links simply load the next page.
(() => {
  const PAGES = [
    { url: 'index.html',   views: ['home'] },
    { url: 'info.html',    views: ['info'] },
    { url: 'work.html',    views: ['shopify', 'tripadvisor', 'jibo', 'raizlabs', 'findform'] },
    { url: 'contact.html', views: ['contact'] },
  ];
  const ORDER  = PAGES.flatMap(p => p.views);
  const pageOf = name => PAGES.find(p => p.views.includes(name));

  // The wave. Lengths are in points and grow with the window; times are in seconds.
  // Every setting: https://libraries.dev/waves (Options → waveStyle)
  const WAVE = {
    anticipation: 0.12, // gathers at the edge before it leaves
    travel: 1.9,        // crossing time; the new content is in place about halfway through
    linger: -0.35,
    rimFade: 1.5,       // color clearing from the panel's edges
    hairlineLinger: 0,
    hairlineFade: 1.3,
    particleLife: 1.4,
  };
  const PALETTE = 'colorful'; // or 'green', 'ocean', 'sunset', 'mono'

  const QUIET_MS   = 180;  // a pause this long means a new scroll gesture has started
  const WHEEL_MIN  = 30;   // px of wheel travel needed to change page
  const SWIPE_MIN  = 60;   // px of finger travel needed to change page
  const PICTURE_MS = 1500; // if a picture takes longer than this, crossfade instead

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const wait  = ms => new Promise(resolve => setTimeout(resolve, ms));
  const idle  = window.requestIdleCallback || (fn => setTimeout(fn, 200));

  let panel, header, nav, pill;
  let current;          // name of the view showing
  let busy = false;     // a change of view is under way
  let queued = null;    // a link or Back pressed meanwhile
  const views  = {};    // name → .view element
  const titles = {};    // url → document title

  // ── Loading the other pages ──
  const loads = {};
  const loadPage = page => loads[page.url] ??= (async () => {
    const res = await fetch(page.url);
    if (!res.ok) throw new Error(`${page.url}: ${res.status}`);
    const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
    titles[page.url] = doc.title;
    doc.querySelectorAll('head style:not([data-shared])').forEach(el => document.head.append(document.adoptNode(el)));
    doc.querySelectorAll('.lead').forEach(el => {
      if (!header.querySelector(`.lead[data-for="${el.dataset.for}"]`)) {
        el.classList.remove('current');
        header.querySelector('.leads').append(document.adoptNode(el));
      }
    });
    doc.querySelectorAll('.view').forEach(el => {
      el.classList.remove('current');
      views[el.dataset.view] = document.adoptNode(el);
      panel.append(el);
    });
    doc.querySelectorAll('.dots').forEach(el => { el.classList.remove('on'); document.body.append(document.adoptNode(el)); });
    // Scripts only run when they are made afresh
    doc.querySelectorAll('script:not([src*="scroll-nav"])').forEach(old => {
      const script = document.createElement('script');
      if (old.src) script.src = old.getAttribute('src');
      else script.textContent = old.textContent;
      document.body.append(script);
    });
  })().catch(e => { delete loads[page.url]; throw e; });

  let engine;
  const loadEngine = () => engine ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'waves.js';
    script.onload = () => resolve(window.DistortionWaves);
    script.onerror = reject;
    document.head.append(script);
  });

  // ── Pictures of the views, for the wave to bend ──
  const pictures = {}; // name → { key, promise }
  const pictureScale = () => {
    const area = panel.clientWidth * panel.clientHeight;
    return Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(4e6 / area));
  };

  function picture(name) {
    const view = views[name];
    const width = panel.clientWidth, height = panel.clientHeight, scale = pictureScale();
    const key = [width, height, scale, view.scrollTop, view.querySelector('input')?.value].join();
    if (pictures[name]?.key === key) return pictures[name].promise;
    const promise = (async () => {
      const waves = await loadEngine();
      await Promise.all([...view.querySelectorAll('img')].map(img => img.decode().catch(() => {})));
      const headline = view.querySelector('.headline');
      if (headline) await document.fonts.load(`300 100px ${getComputedStyle(headline).fontFamily}`).catch(() => {});
      view.classList.add('posing'); // laid out and readable, but not seen
      try {
        const shot = await waves.snapshot(view, {
          width, height, scale,
          background: getComputedStyle(view).backgroundColor,
          skip: el => el.classList.contains('metal-fx-canvas'),
          force: el => el === view || el === headline ? { opacity: '1' } : undefined,
        });
        return shot.canvas;
      } finally {
        view.classList.remove('posing');
      }
    })();
    pictures[name] = { key, promise };
    promise.catch(() => { delete pictures[name]; });
    return promise;
  }

  // The picture as the wave needs it: with the metal as it looks right now,
  // and upside down when the wave runs from the top
  async function screen(name, flip) {
    const base = await picture(name);
    const out = document.createElement('canvas');
    out.width = base.width;
    out.height = base.height;
    const ctx = out.getContext('2d', { alpha: false });
    if (flip) ctx.setTransform(1, 0, 0, -1, 0, out.height);
    ctx.drawImage(base, 0, 0);
    const metal = views[name].querySelector('.metal-fx-canvas');
    if (metal?.width) {
      const box = panel.getBoundingClientRect(), r = metal.getBoundingClientRect();
      const s = out.width / box.width;
      ctx.globalAlpha = +getComputedStyle(metal).opacity;
      ctx.drawImage(metal, (r.left - box.left) * s, (r.top - box.top) * s, r.width * s, r.height * s);
    }
    return out;
  }

  // Get the neighbours ready while nothing is happening, and let the rest go
  let warmTimer;
  function warm() {
    clearTimeout(warmTimer);
    warmTimer = setTimeout(() => idle(async () => {
      try {
        await Promise.all(PAGES.map(loadPage));
        if (still.matches) return;
        const i = ORDER.indexOf(current);
        const near = [ORDER[i], ORDER[i + 1], ORDER[i - 1]].filter(Boolean);
        for (const name of Object.keys(pictures)) if (!near.includes(name)) delete pictures[name];
        await document.fonts.ready;
        for (const name of near) {
          if (busy) return;
          await picture(name);
        }
      } catch (e) { /* offline or opened as a file: links load pages the normal way */ }
    }), 300);
  }

  // ── The wave itself ──
  let canvas, renderer, stopWave = null;

  // Resolves once the new content is in place; the color on the edges clears after that
  async function wave(from, to, start) {
    const waves = await loadEngine();
    const [before, after] = await Promise.all([screen(from, start.top), screen(to, start.top)]);
    if (!renderer || renderer.lost) {
      canvas?.remove();
      canvas = document.createElement('canvas');
      canvas.className = 'wave';
      canvas.setAttribute('aria-hidden', 'true');
      renderer = new waves.WaveRenderer(canvas, { alpha: true });
      if (!renderer.ok) throw new Error('no WebGL2');
    }
    const w = panel.clientWidth, h = panel.clientHeight;
    const unit = Math.min(2.2, Math.max(0.6, Math.sqrt(w * h / (393 * 852)))); // px per point
    const W = w / unit, H = h / unit;
    const style = { ...waves.defaultStyle('vertical'), ...WAVE, palette: waves.PALETTES[PALETTE], cornerRadius: 24 / unit };
    style.hairlineWidth /= Math.sqrt(unit);
    style.particleSize /= Math.sqrt(unit);
    const total = waves.duration(style);
    const particles = waves.makeParticles(style);
    const dots = { data: new Float32Array(particles.length * 3), count: 0 };
    const x = Math.min(Math.max(start.x ?? w / 2, 0), w) / unit;
    const source = { x: x - W * 0.15, y: H, w: W * 0.3, h: 0 };
    const front = waves.newFront(), spot = { x: 0, y: 0, a: 0 };

    canvas.width = before.width;
    canvas.height = before.height;
    canvas.style.transform = start.top ? 'scaleY(-1)' : '';
    renderer.setSize(W, H);
    renderer.setBlur(style.blur);
    renderer.setScreen(before, W, H, style.blur, 'content');
    renderer.setScreen(after, W, H, style.blur, 'revealed');

    return new Promise(resolve => {
      let began = null, clearedAt = null, frame = 0;
      const end = () => {
        cancelAnimationFrame(frame);
        canvas.remove();
        stopWave = null;
        resolve();
      };
      const draw = now => {
        began ??= now;
        const time = (now - began) / 1000;
        if (time >= total) return end();
        waves.waveFront(time / total, source, W, H, style, null, front);
        if (front.hasCleared && clearedAt === null) { clearedAt = time; resolve(); }
        // Once the wave has passed, hand over from the picture to the live page beneath
        const floor = clearedAt === null ? 1 : Math.max(0, 1 - (time - clearedAt) / 0.3);
        dots.count = 0;
        for (const p of particles) {
          waves.particleAt(p, front, source, style, spot);
          if (spot.a <= 0.002) continue;
          dots.data.set([spot.x, spot.y, Math.floor(p.size * 10) + Math.min(spot.a, 0.999)], dots.count++ * 3);
        }
        renderer.render(front, style, waves.rimLumps(time, W, H, style.cornerRadius, style.rimPulse), dots, { floor, gain: 1, round: true });
        frame = requestAnimationFrame(draw);
      };
      stopWave = end;
      draw(performance.now()); // first frame matches the old view exactly
      panel.append(canvas);
      reveal(to);
    });
  }

  // ── Changing view ──
  function reveal(name) {
    for (const [key, el] of Object.entries(views)) el.classList.toggle('current', key === name);
    window.dispatchEvent(new Event('viewchange')); // the metal rests while Home is away
  }

  // Everything around the panel: background, header text and colors, pill, dots, title
  function dress(name) {
    const view = views[name], url = pageOf(name).url;
    document.body.style.backgroundColor = view.dataset.bg;
    document.body.classList.toggle('dark', view.dataset.theme === 'dark');
    document.body.dataset.view = name;
    header.querySelectorAll('.lead').forEach(el => el.classList.toggle('current', el.dataset.for.split(' ').includes(name)));
    nav.querySelectorAll('.nav-link').forEach(link => {
      const on = link.getAttribute('href') === url;
      link.classList.toggle('active', on);
      if (on) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
    document.querySelectorAll('.dots button').forEach(dot => {
      if (dot.dataset.go === name) dot.setAttribute('aria-current', 'true'); else dot.removeAttribute('aria-current');
    });
    document.querySelector('.dots')?.classList.toggle('on', pageOf(name).views.length > 1);
    document.title = titles[url] ?? document.title;
    placePill();
  }

  function placePill() {
    const link = nav.querySelector('.nav-link.active');
    if (!link) return;
    pill.style.width = `${link.offsetWidth}px`;
    pill.style.height = `${link.offsetHeight}px`;
    pill.style.transform = `translate(${link.offsetLeft}px, ${link.offsetTop}px)`;
  }

  // start: { top: true } runs the wave down from the top edge; x is where along it, in window px
  async function show(name, { top = false, x, history: how = 'push' } = {}) {
    if (busy) { queued = [name, { top, x, history: how }]; return; }
    if (name === current) return;
    busy = true;
    const page = pageOf(name), from = current;
    try {
      await loadPage(page);
    } catch (e) {
      location.href = page.views[0] === name ? page.url : `${page.url}#${name}`;
      return;
    }
    stopWave?.();
    if (how === 'push') {
      const method = page === pageOf(from) ? 'replaceState' : 'pushState'; // slides share one entry
      try { history[method]({ view: name }, '', page.url); } catch (e) {}
    }
    views[name].scrollTop = 0;
    current = name;
    dress(name);

    const start = { top, x: x === undefined ? undefined : x - panel.getBoundingClientRect().left };
    try {
      if (still.matches) throw null;
      const late = wait(PICTURE_MS).then(() => { throw new Error('picture took too long'); });
      await Promise.race([Promise.all([picture(from), picture(name)]), late]);
      await wave(from, name, start);
    } catch (e) {
      if (e) console.warn('Wave is off for this change:', e);
      canvas?.remove();
      panel.classList.add('crossfade');
      reveal(name);
      await wait(350);
      panel.classList.remove('crossfade');
    }
    busy = false;
    warm();
    if (queued) { const next = queued; queued = null; show(...next); }
  }

  function step(by) {
    const name = ORDER[ORDER.indexOf(current) + by];
    if (!name || busy) return;
    // Don't scroll away from a half-written message on Contact
    if (views[current].querySelector('input')?.value.trim()) return;
    show(name, { top: by < 0 });
  }

  // ── Links, dots, Back and Forward ──
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const dot = e.target.closest('.dots button');
    if (dot) return show(dot.dataset.go, { top: ORDER.indexOf(dot.dataset.go) < ORDER.indexOf(current) });
    const link = e.target.closest('a[href]');
    const page = link && PAGES.find(p => p.url === link.getAttribute('href'));
    if (!page || !current) return;
    e.preventDefault();
    if (page.views.includes(busy && queued ? queued[0] : current)) {
      if (page.views.length < 2) return;
    }
    // The wave leaves from the link that was pressed
    const r = link.getBoundingClientRect();
    show(page.views[0], { top: true, x: r.left + r.width / 2 });
  });

  window.addEventListener('popstate', e => {
    const file = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
    const page = PAGES.find(p => p.url === `${file}.html`);
    const name = e.state?.view ?? page?.views[0];
    if (name) show(name, { top: ORDER.indexOf(name) < ORDER.indexOf(current), history: 'none' });
  });

  // ── Scrolling ──
  // Is there nothing left to scroll in this view in that direction?
  function atEdge(by) {
    const el = views[current];
    if (!el || getComputedStyle(el).overflowY === 'hidden') return true;
    return by > 0 ? el.scrollHeight - el.clientHeight - el.scrollTop <= 2 : el.scrollTop <= 2;
  }

  // A gesture only changes page if the view was already at its edge when it began,
  // so one long scroll (or its leftover momentum) can't run through several pages.
  const newGesture = () => ({ up: atEdge(-1), down: atEdge(1), travel: 0 });
  const spent = { up: false, down: false, travel: 0 };
  let gesture = null, lastWheel = 0;

  window.addEventListener('wheel', e => {
    if (!current || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // pinch zoom, sideways
    const now = performance.now();
    if (busy) gesture = spent;
    else if (!gesture || now - lastWheel > QUIET_MS) gesture = newGesture();
    lastWheel = now;
    if (gesture === spent) return;
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
    gesture.travel += e.deltaY * unit;
    const by = gesture.travel > WHEEL_MIN && gesture.down ? 1 : gesture.travel < -WHEEL_MIN && gesture.up ? -1 : 0;
    if (by) { gesture = spent; step(by); }
  }, { passive: true });

  let touch = null;
  window.addEventListener('touchstart', e => {
    touch = current && e.touches.length === 1
      ? { x: e.touches[0].clientX, y: e.touches[0].clientY, ...newGesture() }
      : null;
  }, { passive: true });
  window.addEventListener('touchend', e => {
    if (!touch) return;
    const dx = e.changedTouches[0].clientX - touch.x;
    const dy = e.changedTouches[0].clientY - touch.y;
    if (Math.abs(dy) > SWIPE_MIN && Math.abs(dy) > Math.abs(dx)) {
      if (dy < 0 && touch.down) step(1);
      if (dy > 0 && touch.up)   step(-1);
    }
    touch = null;
  }, { passive: true });
  window.addEventListener('touchcancel', () => { touch = null; }, { passive: true });

  window.addEventListener('keydown', e => {
    if (!current || e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.target.closest('input, textarea')) return;
    const by = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[e.key];
    if (!by) return;
    if (atEdge(by)) step(by);
    else views[current].scrollBy({ top: by * panel.clientHeight * (e.key.startsWith('Page') ? 0.8 : 0.2), behavior: 'smooth' });
  });

  // ── Start ──
  document.addEventListener('DOMContentLoaded', () => {
    panel  = document.querySelector('.panel');
    header = document.querySelector('.header');
    nav    = document.querySelector('.nav');
    panel.querySelectorAll('.view').forEach(el => { views[el.dataset.view] = el; });
    const names = Object.keys(views), here = pageOf(names[0]);
    titles[here.url] = document.title;
    loads[here.url] = Promise.resolve();

    // One white pill glides between the links
    pill = document.createElement('span');
    pill.className = 'nav-pill';
    nav.prepend(pill);

    const asked = [history.state?.view, location.hash.slice(1)].find(name => names.includes(name));
    current = asked ?? names[0];
    try { history.replaceState({ view: current }, '', location.pathname + location.search); } catch (e) {}
    reveal(current);
    dress(current);
    document.documentElement.classList.add('nav-ready');
    requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('nav-live')));

    new ResizeObserver(() => { placePill(); stopWave?.(); warm(); }).observe(nav);
    window.addEventListener('resize', () => { stopWave?.(); warm(); });
    document.fonts.ready.then(placePill);
    warm();
  });
})();
