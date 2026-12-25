// Scroll between pages: Home → Work → Info → Contact, and back up again.
// Load in <head> with the page's name: <script src="scroll-nav.js" data-page="home"></script>
(() => {
  const PAGES = [
    { name: 'home',    url: 'index.html' },
    { name: 'work',    url: 'work.html' },
    { name: 'info',    url: 'info.html' },
    { name: 'contact', url: 'contact.html' },
  ];
  const KEY       = 'scroll-nav-direction';
  const QUIET_MS  = 180; // a pause this long means a new scroll gesture has started
  const SETTLE_MS = 900; // ignore leftover trackpad momentum after arriving by scroll
  const WHEEL_MIN = 30;  // px of wheel travel needed to change page
  const SWIPE_MIN = 60;  // px of finger travel needed to change page

  const page = document.currentScript.dataset.page;
  const here = PAGES.findIndex(p => p.name === page);
  const root = document.documentElement;

  // 'down' or 'up' if the visitor scrolled here, null if they clicked or typed the URL
  let arrived = null;
  try {
    arrived = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
  } catch (e) { /* storage blocked: scrolling still works, without the slide direction */ }
  if (arrived) root.dataset.scrollNav = arrived;

  // ── Page slide (browsers without cross-page view transitions just load the page) ──
  const slideIn = page !== 'contact'; // Contact has its own overlay entrance
  const style = document.createElement('style');
  style.textContent = `
    html, body, .slider { overscroll-behavior-y: none; }

    /* Arriving by scroll: skip the headline's fade-in so the page slides in complete */
    html[data-scroll-nav] .headline { opacity: 1 !important; }

    @media (prefers-reduced-motion: no-preference) {
      @view-transition { navigation: auto; }
    }

    /* Header and frame stay put while the page moves behind them;
       the white pill glides to the new page's link */
    .header           { view-transition-name: site-header; }
    .nav-link.active  { view-transition-name: nav-pill; }
    .frame            { view-transition-name: site-frame; }

    ${slideIn ? `
    ::view-transition-old(root), ::view-transition-new(root) {
      animation: 0.6s cubic-bezier(0.25, 1, 0.5, 1) both;
      mix-blend-mode: normal;
    }
    html[data-scroll-nav="down"]::view-transition-old(root) { animation-name: page-to-top; }
    html[data-scroll-nav="down"]::view-transition-new(root) { animation-name: page-from-bottom; }
    html[data-scroll-nav="up"]::view-transition-old(root)   { animation-name: page-to-bottom; }
    html[data-scroll-nav="up"]::view-transition-new(root)   { animation-name: page-from-top; }
    @keyframes page-to-top      { to   { transform: translateY(-100%); } }
    @keyframes page-from-bottom { from { transform: translateY(100%); } }
    @keyframes page-to-bottom   { to   { transform: translateY(100%); } }
    @keyframes page-from-top    { from { transform: translateY(-100%); } }
    ` : ''}
  `;
  document.head.append(style);

  // ── Changing page ──
  let leaving = false;

  function go(step) {
    const target = PAGES[here + step];
    if (!target || leaving) return;
    // Don't throw away a half-written message on Contact
    const message = document.querySelector('#contactForm input');
    if (message && message.value.trim()) return;

    leaving = true;
    try { sessionStorage.setItem(KEY, step > 0 ? 'down' : 'up'); } catch (e) {}
    window.location.href = target.url;
  }

  // Clicked links keep their normal, instant navigation
  window.addEventListener('pageswap', e => {
    if (e.viewTransition && !leaving) e.viewTransition.skipTransition();
  });
  // Restored by the browser's back button
  window.addEventListener('pageshow', e => { if (e.persisted) leaving = false; });

  // Is there nothing left to scroll on this page in that direction?
  function atEdge(step) {
    let el = document.getElementById('slider');
    if (!el) {
      if (getComputedStyle(document.body).overflowY === 'hidden') return true;
      el = document.scrollingElement;
    }
    return step > 0
      ? el.scrollHeight - el.clientHeight - el.scrollTop <= 2
      : el.scrollTop <= 2;
  }

  // A gesture only changes page if the page was already at its edge when it began,
  // so one long scroll can't run through several pages.
  const newGesture = () => ({ up: atEdge(-1), down: atEdge(1), travel: 0 });
  const spentGesture = { up: false, down: false, travel: 0 };

  // ── Wheel / trackpad ──
  const armedAt = performance.now() + (arrived ? SETTLE_MS : 0);
  let gesture = null;
  let lastWheel = 0;

  window.addEventListener('wheel', e => {
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // pinch zoom, sideways
    const now = performance.now();
    if (now < armedAt) gesture = spentGesture;
    else if (!gesture || now - lastWheel > QUIET_MS) gesture = newGesture();
    lastWheel = now;
    if (gesture === spentGesture) return;

    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
    gesture.travel += e.deltaY * unit;
    if (gesture.travel >  WHEEL_MIN && gesture.down) go(1);
    if (gesture.travel < -WHEEL_MIN && gesture.up)   go(-1);
  }, { passive: true });

  // ── Touch ──
  let touch = null;

  window.addEventListener('touchstart', e => {
    touch = e.touches.length === 1
      ? { x: e.touches[0].clientX, y: e.touches[0].clientY, ...newGesture() }
      : null;
  }, { passive: true });

  window.addEventListener('touchend', e => {
    if (!touch) return;
    const dx = e.changedTouches[0].clientX - touch.x;
    const dy = e.changedTouches[0].clientY - touch.y;
    if (Math.abs(dy) > SWIPE_MIN && Math.abs(dy) > Math.abs(dx)) {
      if (dy < 0 && touch.down) go(1);
      if (dy > 0 && touch.up)   go(-1);
    }
    touch = null;
  }, { passive: true });

  window.addEventListener('touchcancel', () => { touch = null; }, { passive: true });

  // ── Scrolling up into Work lands on its last slide ──
  document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('slider');
    if (slider && arrived === 'up') {
      slider.scrollTo({ top: slider.scrollHeight, behavior: 'instant' });
      slider.dispatchEvent(new Event('scroll')); // set the header's colors for that slide right away
    }
  });
})();
