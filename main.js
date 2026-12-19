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

})();

