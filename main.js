(function () {
  'use strict';

  /* ---------- Gambar belum ada -> sembunyikan ikon rusak ---------- */
  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () { img.classList.add('missing'); });
    if (img.complete && img.naturalWidth === 0) img.classList.add('missing');
  });

  /* ---------- 1. Loader ---------- */
  var loader = document.getElementById('loader');
  var video = document.getElementById('loader-video');
  var done = false;
  function hideLoader() {
    if (done) return;
    done = true;
    loader.classList.add('hide');
    document.body.classList.remove('is-loading');
    setTimeout(function () { loader.remove(); }, 800);
  }
  setTimeout(hideLoader, 4500);                       // fallback anti-nyangkut
  if (video) {
    video.addEventListener('ended', hideLoader);
    video.addEventListener('error', function () { setTimeout(hideLoader, 800); });
    var src = video.querySelector('source');
    if (src) src.addEventListener('error', function () { setTimeout(hideLoader, 800); });
    var p = video.play && video.play();
    if (p && p.catch) p.catch(function () { setTimeout(hideLoader, 800); });
  }

  /* ---------- 2. Router tab + sub-tab (hash: #tab atau #tab/sub) + dropdown ---------- */
  var TABS = {
    home: [], about: ['team', 'car'], activities: ['competition', 'external'],
    partner: [], oprec: [], contact: []
  };
  var navLinks = document.querySelectorAll('.mainnav [data-tab]');
  var panels = document.querySelectorAll('[data-panel]');
  var subPanels = document.querySelectorAll('[data-subpanel]');
  var subLinks = document.querySelectorAll('.dropdown [data-sub]');
  var items = document.querySelectorAll('.nav-item');
  var nav = document.getElementById('mainnav');
  var burger = document.getElementById('burger');

  var ourCar = document.getElementById('our-car');
  var setCarActive;

  function setOpen(item, open) {
    item.classList.toggle('is-open', open);
    var t = item.querySelector('.nav-trigger');
    if (t) t.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function closeDropdowns(except) {
    items.forEach(function (i) { if (i !== except) setOpen(i, false); });
  }

  function parse() {
    var parts = location.hash.replace(/^#\/?/, '').split('/');
    var tab = parts[0], sub = parts[1];
    if (!TABS.hasOwnProperty(tab)) tab = 'home';
    if (TABS[tab].length && TABS[tab].indexOf(sub) < 0) sub = TABS[tab][0];
    if (!TABS[tab].length) sub = '';
    return { tab: tab, sub: sub };
  }

  function render() {
    var s = parse();
    panels.forEach(function (el) { el.classList.toggle('is-active', el.dataset.panel === s.tab); });
    navLinks.forEach(function (a) { a.classList.toggle('is-active', a.dataset.tab === s.tab); });
    subPanels.forEach(function (el) {
      el.classList.toggle('is-active', el.dataset.parent === s.tab && el.dataset.subpanel === s.sub);
    });
    subLinks.forEach(function (a) {
      a.classList.toggle('is-active', a.dataset.parent === s.tab && a.dataset.sub === s.sub);
    });
    closeDropdowns();
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    var inCar = s.tab === 'about' && s.sub === 'car';
    if (inCar && !setCarActive) setCarActive = createOurCar(ourCar);
    if (setCarActive) setCarActive(inCar);
    if (location.hash === '#home/testimonials') {
      document.querySelector('.say').scrollIntoView({ behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function go(path) {
    var target = '#' + path;
    if (location.hash === target) render(); else location.hash = target;
  }

  // Tab ber-dropdown: klik hanya membuka/menutup popover sub-tab (tidak pindah halaman).
  // Navigasi baru terjadi saat salah satu sub-tab dipilih.
  items.forEach(function (item) {
    var t = item.querySelector('.nav-trigger');
    t.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var willOpen = !item.classList.contains('is-open');
      closeDropdowns(item);
      setOpen(item, willOpen);
    });
  });

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-go]');
    if (el) { e.preventDefault(); go(el.dataset.go); }
    if (!e.target.closest('.nav-item')) closeDropdowns();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDropdowns(); });
  window.addEventListener('hashchange', render);
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  render();

  /* ---------- Hasil kompetisi ---------- */
  var filters = document.querySelectorAll('.race-filter button');
  var races = document.querySelectorAll('.race-log article');
  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      var series = button.dataset.series;
      filters.forEach(function (option) {
        option.setAttribute('aria-pressed', option === button);
      });
      races.forEach(function (race) {
        race.hidden = series !== 'all' && race.dataset.series !== series;
      });
    });
  });

  /* ---------- 3c. Main Research: klik/tap pilih unit, klik lagi = reset ---------- */
  var garage = document.getElementById('garage');
  var cars = garage.querySelectorAll('.car');
  var tags = garage.querySelectorAll('.tag');
  var machines = garage.querySelectorAll('.machine');

  function selectUnit(unit) {
    cars.forEach(function (c) {
      var on = c.dataset.unit === unit;
      c.classList.toggle('is-active', on);
      c.classList.toggle('is-dim', !on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    tags.forEach(function (t) { t.classList.toggle('is-dim', t.dataset.unit !== unit); });
    machines.forEach(function (m) { m.hidden = m.dataset.for !== unit; });
  }
  function resetUnits() {
    cars.forEach(function (c) {
      c.classList.remove('is-active', 'is-dim');
      c.setAttribute('aria-pressed', 'false');
    });
    tags.forEach(function (t) { t.classList.remove('is-dim'); });
    machines.forEach(function (m) { m.hidden = true; });
  }
  function toggleUnit(c) {
    if (c.classList.contains('is-active')) resetUnits(); else selectUnit(c.dataset.unit);
  }
  cars.forEach(function (c) {
    c.addEventListener('click', function (e) { e.stopPropagation(); toggleUnit(c); });
    c.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleUnit(c); }
    });
  });
  garage.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', resetUnits); });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.car, .machine')) resetUnits();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') resetUnits(); });
  window.addEventListener('hashchange', resetUnits);

  /* ---------- 3e. Testimoni: hover (CSS) + klik untuk kunci / buka kunci ---------- */
  var cards = document.querySelectorAll('.say__card');
  function toggleLock(card) {
    var was = card.classList.contains('is-locked');
    cards.forEach(function (c) { c.classList.remove('is-locked'); });
    if (!was) card.classList.add('is-locked');
  }
  cards.forEach(function (c) {
    c.addEventListener('click', function () { toggleLock(c); });
    c.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleLock(c); }
    });
  });
  /* ---------- 3f. Testimoni mobile: auto-scroll ke samping, pause saat disentuh, lanjut setelah idle ---------- */
  (function () {
    var row = document.getElementById('say');
    if (!row) return;
    var mq = window.matchMedia('(max-width:768px)');
    var reduce = window.matchMedia('(prefers-reduced-motion:reduce)');
    var INTERVAL = 4500, IDLE = 5000;
    var timer = null, idleT = null;

    function step() {
      var w = row.clientWidth, n = row.children.length;
      if (!w || !n) return;                       // panel home sedang tersembunyi
      var i = Math.round(row.scrollLeft / w);
      row.scrollTo({ left: ((i + 1) % n) * w, behavior: 'smooth' });
    }
    function stop() { clearInterval(timer); timer = null; }
    function start() {
      stop();
      if (!mq.matches || reduce.matches) return;
      timer = setInterval(step, INTERVAL);
    }
    function pause() { stop(); clearTimeout(idleT); }
    function resumeLater() { clearTimeout(idleT); idleT = setTimeout(start, IDLE); }

    ['touchstart', 'pointerdown', 'wheel', 'keydown'].forEach(function (ev) {
      row.addEventListener(ev, pause, { passive: true });
    });
    ['touchend', 'pointerup', 'pointercancel', 'touchcancel'].forEach(function (ev) {
      row.addEventListener(ev, resumeLater, { passive: true });
    });
    // scroll manual / momentum swipe saat auto-scroll mati -> jadwalkan lanjut setelah idle
    row.addEventListener('scroll', function () { if (!timer) resumeLater(); }, { passive: true });
    if (mq.addEventListener) mq.addEventListener('change', function () { pause(); start(); });
    start();
  })();
})();
