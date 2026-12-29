// Shared by every page. Pieces fade in as they reach the screen; on the Work
// page they rise into place from below without fading.
//
// On case pages, the drawing beside each section draws itself in. On the homepage, Mila's four handwritten letters stay
// apart and come together into her M when the page is first scrolled.
(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp01 = (v) => Math.max(0, Math.min(1, v));

  // — entrances —
  const reveal = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-in');
      reveal.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
  document.querySelectorAll('[data-reveal]').forEach((n) => reveal.observe(n));

  // — the top bar: brown at the top of a page, white once it is scrolled —
  const bar = document.querySelector('.topbar');
  if (bar) {
    const paint = () => bar.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', paint, { passive: true });
    paint();
  }

  // — the featured row: the arrows slide it one screenful at a time —
  document.querySelectorAll('[data-slider]').forEach((slider) => {
    const track = slider.querySelector('.slider-track');
    const prev = slider.querySelector('.slider-prev');
    const next = slider.querySelector('.slider-next');
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const focused = document.activeElement;
      prev.hidden = track.scrollLeft < 8;
      next.hidden = track.scrollLeft > max - 8;
      if (focused === prev && prev.hidden) next.focus();
      if (focused === next && next.hidden) prev.focus();
      const cover = track.querySelector('.box');
      slider.style.setProperty('--cover', `${cover.offsetHeight}px`);
    };
    const go = (dir) => {
      const items = track.children;
      const step = items[1].offsetLeft - items[0].offsetLeft;
      const count = Math.max(1, Math.floor((track.clientWidth + 40) / step));
      track.scrollBy({ left: dir * count * step, behavior: reduce ? 'auto' : 'smooth' });
    };
    prev.addEventListener('click', () => go(-1));
    next.addEventListener('click', () => go(1));
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  // — the drawings on case pages draw themselves in when they reach the screen —
  if (!reduce) {
    document.querySelectorAll('.case-illo').forEach((fig) => {
      fig.querySelectorAll('.ink').forEach((line, i) => {
        const len = line.getTotalLength();
        line.style.strokeDasharray = `${len} ${len}`;
        line.style.strokeDashoffset = len;
        line.style.transitionDelay = `${150 + i * 70}ms, 900ms`;
      });
      fig.classList.add('is-drawing');
    });
  }

  // — the M —
  if (!window.Mila) return;

  // Her four letters stay apart and still. The first
  // scroll brings them together into her M, and they stay together, also on
  // the way back from another page of the site. They start apart
  // again only for someone arriving at the site, or reloading the page.
  const heroEl = document.querySelector('[data-mila="hero"]');
  if (!heroEl) return;
  const sign = Mila.create(heroEl, { crop: 'wide', float: 0, tone: 'brown' });
  const MS = 850;
  const KEY = 'mila-joined';
  const seen = () => { try { return sessionStorage.getItem(KEY) === '1'; } catch { return false; } };
  const remember = () => { try { sessionStorage.setItem(KEY, '1'); } catch { /* storage is off: she joins again next time */ } };
  const how = performance.getEntriesByType('navigation')[0]?.type;
  const fromHere = document.referrer.startsWith(location.origin + '/');
  const joined = seen() && (how === 'back_forward' || (how !== 'reload' && fromHere));
  let p = joined ? 1 : 0, target = p, last = 0, frame = 0, visible = true;
  const draw = (now) => sign.set(p, { spread: 1.6, time: reduce ? 0 : now, gesture: 'gather' });
  const tick = (now) => {
    frame = 0;
    const step = last ? Math.min(now - last, 50) / MS : 0;
    last = now;
    p = reduce ? target : clamp01(p + Math.sign(target - p) * Math.min(step, Math.abs(target - p)));
    draw(now);
    // between gestures, or off screen, there is nothing to move
    if (visible && p !== target) frame = requestAnimationFrame(tick);
    else last = 0;
  };
  const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
  const join = () => {
    if (window.scrollY < 4) return;
    target = 1;
    remember();
    window.removeEventListener('scroll', join);
    wake();
  };
  if (!joined) {
    window.addEventListener('scroll', join, { passive: true });
    join();
  }
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    // scrolled past before they finished: have them joined on the way back
    if (!visible && target === 1) { p = 1; draw(0); }
    if (visible) wake();
  }).observe(heroEl);
})();
