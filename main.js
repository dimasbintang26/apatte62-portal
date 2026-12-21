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
    if (loader) loader.classList.add('hide');
    document.body.classList.remove('is-loading');
    if (loader) setTimeout(function () { loader.remove(); }, 800);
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
    if (nav) nav.classList.remove('is-open');
    if (burger) burger.setAttribute('aria-expanded', 'false');
    var inCar = s.tab === 'about' && s.sub === 'car';
    if (inCar && !setCarActive && ourCar && typeof createOurCar === 'function') setCarActive = createOurCar(ourCar);
    if (setCarActive) setCarActive(inCar);
    if (location.hash === '#home/testimonials') {
      var saySection = document.querySelector('.say');
      if (saySection) saySection.scrollIntoView({ behavior: 'instant' });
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
  if (burger && nav) burger.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  render();

  /* ---------- Hasil kompetisi ---------- */
  var filters = document.querySelectorAll('.race-filter button');
  var races = document.querySelectorAll('.race-log article');
  var raceCount = document.querySelector('.race-count');
  function updateRaceCount() {
    if (!raceCount) return;
    var n = 0;
    races.forEach(function (race) { if (!race.hidden) n++; });
    raceCount.textContent = n + (n === 1 ? ' result' : ' results');
  }
  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      var series = button.dataset.series;
      filters.forEach(function (option) {
        option.setAttribute('aria-pressed', option === button);
      });
      races.forEach(function (race) {
        race.hidden = series !== 'all' && race.dataset.series !== series;
      });
      updateRaceCount();
    });
  });
  updateRaceCount();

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
  /* ---------- 3f. Testimoni mobile: panah, dot, tap/hold, auto-slide ---------- */
  (function () {
    var row = document.getElementById('say');
    if (!row) return;
    var sec = row.closest('.say');
    var items = [].slice.call(row.querySelectorAll('.say__card'));
    var dots = [].slice.call(sec.querySelectorAll('.say__dot'));
    var mq = window.matchMedia('(max-width:768px)');
    var reduce = window.matchMedia('(prefers-reduced-motion:reduce)');
    var INTERVAL = 2800, IDLE = 2500, HOLD = 350;
    var timer = null, idleT = null, holdT = null;
    var holding = false, held = false, current = 0, x = 0, y = 0;

    function index() {
      var w = row.clientWidth;
      return w ? Math.round(row.scrollLeft / w) : current;
    }
    function close() {
      items.forEach(function (c) { c.classList.remove('is-locked', 'is-revealed'); });
    }
    function mark(i) {
      dots.forEach(function (d, k) {
        if (k === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      });
    }
    function sync() {
      var i = index();
      if (i === current) return;
      current = i;
      if (mq.matches) close();
      mark(i);
    }
    function go(i) {
      var n = items.length;
      close();
      row.scrollTo({ left: ((i + n) % n) * row.clientWidth, behavior: reduce.matches ? 'auto' : 'smooth' });
    }
    function stop() { clearInterval(timer); timer = null; }
    function start() {
      stop();
      if (holding || !mq.matches || reduce.matches) return;
      timer = setInterval(function () {
        if (row.clientWidth) go(index() + 1);       // lewati bila panel tersembunyi
      }, INTERVAL);
    }
    function pause() { stop(); clearTimeout(idleT); }
    function resumeLater() { clearTimeout(idleT); idleT = setTimeout(start, IDLE); }
    function manual(i) { pause(); go(i); resumeLater(); }
    function down() { holding = true; pause(); }
    function up() { holding = false; clearTimeout(holdT); resumeLater(); }

    sec.querySelector('.say__arrow--prev').addEventListener('click', function () { manual(index() - 1); });
    sec.querySelector('.say__arrow--next').addEventListener('click', function () { manual(index() + 1); });
    dots.forEach(function (d, k) { d.addEventListener('click', function () { manual(k); }); });

    row.addEventListener('touchstart', function (e) {
      down();
      held = false;
      x = e.touches[0].clientX; y = e.touches[0].clientY;
      var card = e.target.closest('.say__card');
      clearTimeout(holdT);
      if (!mq.matches || !card || card.classList.contains('is-locked')) return;
      holdT = setTimeout(function () {
        held = true;
        close();
        card.classList.add('is-locked');
      }, HOLD);
    }, { passive: true });
    row.addEventListener('touchmove', function (e) {
      if (Math.abs(e.touches[0].clientX - x) > 10 || Math.abs(e.touches[0].clientY - y) > 10) clearTimeout(holdT);
    }, { passive: true });
    ['touchend', 'touchcancel'].forEach(function (ev) { row.addEventListener(ev, up, { passive: true }); });
    // mouse / pen; sentuhan sudah ditangani event touch di atas
    row.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'touch') down(); });
    ['pointerup', 'pointercancel'].forEach(function (ev) {
      row.addEventListener(ev, function (e) { if (e.pointerType !== 'touch') up(); });
    });
    // setelah hold, klik susulan tidak boleh langsung menutup teks
    row.addEventListener('click', function (e) {
      if (held) { held = false; e.stopPropagation(); }
    }, true);
    row.addEventListener('contextmenu', function (e) { if (mq.matches) e.preventDefault(); });
    ['wheel', 'keydown'].forEach(function (ev) {
      row.addEventListener(ev, function () { pause(); resumeLater(); }, { passive: true });
    });
    row.addEventListener('scroll', function () {
      sync();
      if (!timer && !holding) resumeLater();
    }, { passive: true });
    if (mq.addEventListener) mq.addEventListener('change', function () { pause(); close(); start(); });
    mark(0);
    start();
  })();
})();

/* ---------- Activities / External & Internal: scroll-arrow + reveal (scope .xi, tidak mengganggu kode di atas) ---------- */
(function () {
  'use strict';
  var root = document.querySelector('.xi');
  if (!root) return;
  var body = root.querySelector('#xi-body');
  var btn = root.querySelector('.xi-scroll');
  var cards = root.querySelectorAll('.xi-card');
  var reduce = window.matchMedia('(prefers-reduced-motion:reduce)');

  if (btn && body) {
    btn.addEventListener('click', function () {
      body.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
    });
  }

  if (!('IntersectionObserver' in window)) return;     // tanpa IO: konten tetap tampil
  root.classList.add('xi-js');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
  cards.forEach(function (el) { io.observe(el); });
})();

/* ---------- Competition: panah scroll ke Race Results ---------- */
(function () {
  'use strict';
  var btn = document.querySelector('.rc-scroll');
  var flow = document.querySelector('.rc-flow');
  if (!btn || !flow) return;
  btn.addEventListener('click', function () {
    var reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    flow.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });
})();

/* ---------- Partner: responsive percentage hotspots ---------- */
(function () {
  'use strict';

  // Koordinat memakai persentase terhadap gambar asli; ubah nilai di sini saat kalibrasi.
  var PARTNER_LINKS = {
    sponsors: [
      { key: 'hunting-energy-asia-indonesia', label: 'Hunting Energy Asia Indonesia', url: 'https://www.huntingplc.com', x: 37.5, y: 27.0, w: 25.5, h: 12.5 },
      { key: 'pln-nusantara-power', label: 'PLN Nusantara Power', url: 'https://plnnusantarapower.co.id', x: 16.5, y: 43.0, w: 22.0, h: 4.5 },
      { key: 'pln-mobile-pln', label: 'PLN & PLN Mobile', url: 'https://web.pln.co.id', x: 41.0, y: 42.5, w: 20.5, h: 5.0 },
      { key: 'pln-puslitbang', label: 'PLN Puslitbang', url: 'https://litbang.pln.co.id', x: 66.5, y: 43.0, w: 17.5, h: 4.5 },
      { key: 'aprobi', label: 'APROBI', url: 'https://aprobi.or.id', x: 10.0, y: 48.5, w: 7.0, h: 5.0 },
      { key: 'haston', label: 'HASTON', url: 'https://haston.co.id', x: 24.5, y: 49.5, w: 11.5, h: 3.5 },
      { key: 'timah', label: 'Timah', url: 'https://www.timah.com', x: 40.0, y: 49.5, w: 14.0, h: 3.5 },
      { key: 'herona-express', label: 'Herona Express', url: 'https://www.heronaexpress.co.id', x: 59.0, y: 48.5, w: 15.0, h: 5.0 },
      { key: 'rsv', label: 'RSV', url: '#TODO-rsv', x: 79.0, y: 49.5, w: 11.0, h: 3.5 },
      { key: 'sunlu', label: 'SUNLU', url: 'https://www.sunlu.com', x: 7.5, y: 56.0, w: 11.0, h: 3.0 },
      { key: 'pertamina-gas-negara-pgn', label: 'Pertamina Gas Negara (PGN)', url: 'https://www.pgn.co.id', x: 28.0, y: 55.5, w: 14.0, h: 4.0 },
      { key: 'pertamina-hulu-energi-phe', label: 'Pertamina Hulu Energi (PHE)', url: 'https://phe.pertamina.com', x: 49.0, y: 55.5, w: 14.0, h: 4.0 },
      { key: 'pgn-saka', label: 'PGN Saka', url: 'https://www.pgnsaka.com', x: 75.0, y: 55.5, w: 17.0, h: 4.0 },
      { key: 'pama', label: 'PAMA', url: 'https://www.pamapersada.com', x: 9.0, y: 60.5, w: 6.0, h: 5.0 },
      { key: 'jm-coal-mining', label: 'JM Coal Mining', url: '#TODO-jm-coal-mining', x: 22.5, y: 60.5, w: 7.0, h: 5.0 },
      { key: 'skk-migas', label: 'SKK Migas', url: 'https://www.skkmigas.go.id', x: 36.0, y: 60.5, w: 7.0, h: 5.0 },
      { key: 'jasa-marga', label: 'Jasa Marga', url: 'https://www.jasamarga.com', x: 50.5, y: 60.5, w: 9.0, h: 5.0 },
      { key: 'waskita', label: 'Waskita', url: 'https://www.waskita.co.id', x: 68.0, y: 60.5, w: 8.0, h: 5.0 },
      { key: 'dirgantara-indonesia-iae', label: 'PT Dirgantara Indonesia (Indonesian Aerospace / IAe)', url: 'https://www.indonesian-aerospace.com', x: 83.0, y: 60.5, w: 8.0, h: 5.0 },
      { key: 'belkote', label: 'Belkote', url: 'https://belkote.com', x: 8.0, y: 67.5, w: 13.0, h: 3.5 },
      { key: 'astra-honda-motor-ahm', label: 'PT Astra Honda Motor (AHM)', url: 'https://www.astra-honda.com', x: 30.0, y: 67.5, w: 14.0, h: 3.5 },
      { key: 'altair', label: 'Altair', url: 'https://altair.com', x: 52.0, y: 67.5, w: 16.0, h: 3.5 },
      { key: 'kian-santang-muliatama', label: 'PT Kian Santang Muliatama Tbk', url: 'https://kianmulia.com/', x: 77.0, y: 67.5, w: 14.0, h: 3.5 },
      { key: 'badak-lng', label: 'Badak LNG', url: 'https://www.badaklng.co.id', x: 8.5, y: 73.0, w: 7.0, h: 5.0 },
      { key: 'sarana-jaya', label: 'Sarana Jaya', url: 'https://sarana-jaya.co.id', x: 22.0, y: 73.0, w: 13.0, h: 5.0 },
      { key: 'united-tractors', label: 'United Tractors', url: 'https://www.unitedtractors.com', x: 40.0, y: 73.0, w: 10.0, h: 5.0 },
      { key: 'petrokimia-gresik', label: 'Petrokimia Gresik', url: 'https://www.petrokimia-gresik.com', x: 58.0, y: 73.0, w: 14.0, h: 5.0 },
      { key: 'kalmar-indotraktor', label: 'Kalmar / Indotraktor', url: 'https://www.kalmarglobal.com', x: 80.0, y: 73.0, w: 12.0, h: 5.0 },
      { key: 'pustek-et', label: 'PUSTEK E&T', url: 'https://pustek.com/', x: 16.0, y: 81.0, w: 15.0, h: 4.0 },
      { key: 'inka', label: 'INKA', url: 'https://www.inka.co.id', x: 44.0, y: 81.0, w: 10.0, h: 4.0 },
      { key: 'rapid-harness', label: 'Rapid Harness', url: '#TODO-rapid-harness', x: 59.0, y: 81.0, w: 25.0, h: 4.0 },
      { key: 'catur-elang-energi', label: 'Catur Elang Energi', url: 'https://cee.co.id/', x: 19.0, y: 87.0, w: 17.0, h: 4.0 },
      { key: 'insight', label: 'Insight', url: '#TODO-insight', x: 46.0, y: 87.0, w: 10.0, h: 4.0 },
      { key: 'yayasan-inspirasi-indonesia-membangun-yiim', label: 'Yayasan Inspirasi Indonesia Membangun (YIIM)', url: 'https://yiim.or.id', x: 69.0, y: 87.0, w: 15.0, h: 4.0 }
    ],
    media: [
      { key: 'good-news-from-indonesia-gnfi', label: 'Good News From Indonesia (GNFI)', url: 'https://www.goodnewsfromindonesia.id', x: 31.0, y: 30.0, w: 38.0, h: 9.0 },
      { key: 'trans7', label: 'TRANS7', url: 'https://www.trans7.co.id', x: 16.0, y: 44.0, w: 25.0, h: 6.0 },
      { key: 'tvri-world', label: 'TVRI World', url: 'https://tvri.go.id', x: 49.0, y: 44.0, w: 34.0, h: 6.0 },
      { key: 'veedfox', label: 'VeedFOX', url: '#TODO-veedfox', x: 15.0, y: 56.0, w: 22.0, h: 4.0 },
      { key: 'ubtv', label: 'UBTV', url: 'https://ubtv.ub.ac.id', x: 45.0, y: 55.0, w: 20.0, h: 5.0 },
      { key: 'kanal-24', label: 'Kanal 24', url: 'https://kanal24.co.id', x: 70.0, y: 54.0, w: 12.0, h: 7.0 },
      { key: 'urbanfeed', label: 'UrbanFeed', url: 'https://urbanfeed.news/', x: 15.0, y: 65.0, w: 12.0, h: 6.0 },
      { key: 'seru-co-id', label: 'SERU.co.id', url: 'https://seru.co.id', x: 34.0, y: 65.0, w: 27.0, h: 4.5 },
      { key: 'indozone', label: 'INDOZONE', url: 'https://www.indozone.id', x: 66.0, y: 65.0, w: 17.0, h: 5.5 },
      { key: 'suara-com', label: 'Suara.com', url: 'https://www.suara.com', x: 17.0, y: 75.0, w: 34.0, h: 4.0 },
      { key: 'rri', label: 'RRI', url: 'https://rri.co.id', x: 60.0, y: 74.0, w: 25.0, h: 5.0 },
      { key: 'times-indonesia', label: 'TIMES Indonesia', url: 'https://timesindonesia.co.id', x: 27.0, y: 82.0, w: 44.0, h: 6.5 }
    ]
  };

  Object.keys(PARTNER_LINKS).forEach(function (group) {
    var layer = document.querySelector('[data-partner-hotspots="' + group + '"]');
    if (!layer) return;
    PARTNER_LINKS[group].forEach(function (item) {
      var link = document.createElement('a');
      var todo = !item.url || item.url.indexOf('#TODO') === 0;

      link.className = 'partner-hotspot';
      link.setAttribute('aria-label', item.label + (todo ? ' — link belum diverifikasi' : ' — buka situs eksternal'));
      link.dataset.partnerKey = item.key;

      if (todo) {
        // Placeholder links must never navigate or open a new tab.
        link.href = '#';
        link.dataset.todo = 'true';
        link.setAttribute('aria-disabled', 'true');
        link.setAttribute('tabindex', '-1');
        link.title = 'Link belum diverifikasi';
        link.addEventListener('click', function (event) {
          event.preventDefault();
          event.stopPropagation();
        });
      } else {
        link.href = item.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }

      link.style.left = item.x + '%';
      link.style.top = item.y + '%';
      link.style.width = item.w + '%';
      link.style.height = item.h + '%';
      layer.appendChild(link);
    });
  });

  // Kedua artwork selalu ditampilkan berurutan; tidak ada toggle/crossfade.
  // Setiap hotspot dibuat di layer milik gambar yang bersangkutan.

  /* ---------- Home: tombol panah turun (hero -> Welcome, Welcome -> Main Research) ---------- */
  (function () {
    var rm = window.matchMedia('(prefers-reduced-motion: reduce)');
    document.querySelectorAll('[data-scroll-to]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = document.getElementById(btn.getAttribute('data-scroll-to'));
        if (target) target.scrollIntoView({ behavior: rm.matches ? 'auto' : 'smooth', block: 'start' });
      });
    });
  })();

  /* ---------- Home: lebarkan teks APATTE62 otomatis (apa pun font-nya) ----------
     Desktop/tablet: ujung angka "2" berhenti di balik helm driver kiri (tetap terlihat lewat visor).
     Mobile: teks selebar kolom. */
  (function () {
    var section = document.querySelector('.home-opening');
    var brand = section && section.querySelector('.home-opening__brand');
    var visual = section && section.querySelector('.home-opening__visual');
    if (!brand || !visual) return;
    function fit() {
      brand.style.setProperty('--brand-x', '1');
      var r = brand.getBoundingClientRect();
      if (!r.width) return;                       // tab Home sedang tersembunyi
      var target;
      if (window.innerWidth <= 760) {
        target = brand.parentElement.getBoundingClientRect().width * 0.97;
      } else {
        var v = visual.getBoundingClientRect();
        target = v.left + v.width * 0.17 - r.left;
      }
      var k = Math.max(0.5, Math.min(1.5, target / r.width));
      brand.style.setProperty('--brand-x', k.toFixed(3));
    }
    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('load', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    if (window.ResizeObserver) new ResizeObserver(fit).observe(section);
  })();

  /* ---------- Season 2026 Highlights (carousel, scoped) ---------- */
  (function () {
    var root = document.getElementById('season-2026');
    if (!root) return;
    var stage = root.querySelector('.s26__stage');
    var cards = [].slice.call(root.querySelectorAll('.s26__card'));
    var dots = [].slice.call(root.querySelectorAll('.s26__dot'));
    var prevBtn = root.querySelector('.s26__arrow--prev');
    var nextBtn = root.querySelector('.s26__arrow--next');
    var n = cards.length;
    if (!stage || !n) return;
    var mobile = window.matchMedia('(max-width:900px)');
    var active = 0;
    cards.forEach(function (c, i) { if (c.dataset.slide === '1') active = i; });   // kartu 1 (Shell) di tengah saat dibuka

    function render() {
      cards.forEach(function (c, i) {
        var d = (i - active + n) % n;
        var pos = d === 0 ? 'active' : (d === 1 ? 'next' : (d === n - 1 ? 'prev' : 'hidden'));
        var isActive = pos === 'active';
        c.setAttribute('data-pos', pos);
        if (isActive) { c.setAttribute('aria-current', 'true'); c.removeAttribute('role'); c.removeAttribute('aria-pressed'); c.removeAttribute('tabindex'); }
        else {
          c.removeAttribute('aria-current');
          c.setAttribute('role', 'button');
          c.setAttribute('aria-pressed', 'false');
          c.setAttribute('tabindex', (mobile.matches || pos === 'hidden') ? '-1' : '0');
        }
        if (mobile.matches && !isActive) c.setAttribute('aria-hidden', 'true'); else c.removeAttribute('aria-hidden');
      });
      var slide = cards[active].dataset.slide;
      dots.forEach(function (dt) {
        var on = dt.dataset.slide === slide;
        dt.setAttribute('aria-pressed', on ? 'true' : 'false');
        if (on) dt.setAttribute('aria-current', 'true'); else dt.removeAttribute('aria-current');
      });
    }
    function goTo(i) { active = ((i % n) + n) % n; render(); }
    function step(k) { goTo(active + k); }

    if (prevBtn) prevBtn.addEventListener('click', function () { step(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { step(1); });
    dots.forEach(function (dt) {
      dt.addEventListener('click', function () {
        cards.forEach(function (c, i) { if (c.dataset.slide === dt.dataset.slide) goTo(i); });
      });
    });

    var moved = false;
    cards.forEach(function (c, i) {
      c.addEventListener('click', function () {
        if (moved) return;
        var pos = c.getAttribute('data-pos');
        if (pos === 'prev') step(-1); else if (pos === 'next') step(1);
      });
      c.addEventListener('keydown', function (e) {
        if ((e.key === 'Enter' || e.key === ' ') && c.getAttribute('data-pos') !== 'active') { e.preventDefault(); goTo(i); }
      });
    });
    root.addEventListener('keydown', function (e) {
      if (!e.target.closest || !e.target.closest('.s26__stage')) return;
      if (e.key === 'ArrowLeft') { step(-1); } else if (e.key === 'ArrowRight') { step(1); }
    });

    /* swipe / drag */
    var sx = 0, sy = 0, tracking = false;
    stage.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.s26__arrow')) return;
      tracking = true; moved = false; sx = e.clientX; sy = e.clientY;
    });
    function endSwipe(e) {
      if (!tracking) return;
      tracking = false;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        moved = true;
        step(dx < 0 ? 1 : -1);
        setTimeout(function () { moved = false; }, 60);
      }
    }
    stage.addEventListener('pointerup', endSwipe);
    stage.addEventListener('pointercancel', function () { tracking = false; });

    if (mobile.addEventListener) mobile.addEventListener('change', render);
    else if (mobile.addListener) mobile.addListener(render);
    render();
  })();

})();
