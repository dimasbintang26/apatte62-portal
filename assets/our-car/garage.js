function createOurCar(root) {
  'use strict';

  // Keep the garage usable when a host does not serve the optional gallery assets.
  const moments = typeof createRaceGallery === 'function' ? createRaceGallery(root, finishTravel) : null;
  const photos = [
    'assets/our-car/images/marsela-ev.webp',
    'assets/our-car/images/gesits-g1.webp',
    'assets/our-car/images/hydropulse.webp',
    'assets/our-car/images/marsela-ice-gasoline.webp',
    'assets/our-car/images/nogososro.webp',
    'assets/our-car/images/anagata-fcv.webp',
    'assets/our-car/images/marsela-ice-ethanol.webp',
    'assets/our-car/images/prototipe-listrik.webp',
    'assets/our-car/images/hydropulse-motorcycle.webp',
  ];
  // Each callout stores a label, value, normalized photo coordinates and
  // separate desktop and phone positions. Different views can share a photo.
  const fleet = [
    {
      id: 'marsela-ev',
      name: 'Marsela EV',
      type: 'Urban Electric',
      img: 0,
      angle: 7,
      best: '257.69',
      unit: 'km/kWh',
      perKm: 'Wh',
      story: 'Marsela EV combines a 48 V lithium-ion battery with a brushless motor and a Kevlar body.',
      specs: [
        ['Battery', 'Lithium-ion 48 V', 0.31, 0.28, 'leftTop', 'topCenter'],
        ['Body material', 'Aramid Kevlar', 0.1, 0.42, 'leftMid', 'topLeft'],
        ['Chassis', 'Hollow aluminium', 0.26, 0.64, 'leftLow', 'lowLeft'],
        ['Electric motor', 'BLDC 48 V', 0.88, 0.41, 'rightTop', 'topRight'],
        ['Brakes', 'Hydraulic disc', 0.53, 0.88, 'rightLow', 'lowRight'],
      ],
    },
    {
      id: 'marsela-ice-gasoline',
      name: 'Marsela ICE',
      label: 'ICE · Gasoline',
      type: 'Urban Gasoline',
      img: 3,
      angle: -4,
      best: '321',
      unit: 'km/L',
      perKm: 'mL',
      story:
        'The gasoline version pairs a Scoopy FI engine with a Kevlar body and a hollow aluminium chassis.',
      specs: [
        ['Battery', 'Lithium-ion 12 V', 0.65, 0.17, 'leftTop', 'topCenter'],
        ['Body material', 'Aramid Kevlar', 0.135, 0.405, 'leftMid', 'topLeft'],
        ['Brakes', 'Hydraulic disc', 0.438, 0.883, 'leftLow', 'lowLeft'],
        ['Engine', 'Scoopy FI', 0.78, 0.4, 'rightTop', 'topRight'],
        ['Chassis', 'Hollow aluminium', 0.54, 0.8, 'rightLow', 'lowRight'],
      ],
    },
    {
      id: 'marsela-ice-ethanol',
      name: 'Marsela ICE',
      label: 'ICE · Ethanol',
      type: 'Urban Ethanol',
      img: 6,
      angle: -3,
      best: '272',
      unit: 'km/L',
      perKm: 'mL',
      story:
        'This Marsela runs on ethanol. Its carbon-fibre body covers an aluminium chassis and a Scoopy FI engine.',
      specs: [
        ['Body material', 'Carbon fibre', 0.14, 0.51, 'leftMid', 'topLeft'],
        ['Engine', 'Scoopy FI', 0.795, 0.405, 'centerHigh', 'topCenter'],
        ['Battery', 'Lithium-ion 12 V', 0.85, 0.51, 'rightTop', 'topRight'],
        ['Brakes', 'Hydraulic disc', 0.145, 0.89, 'leftLow', 'lowLeft'],
        ['Chassis', 'Hollow aluminium', 0.34, 0.82, 'rightLow', 'lowRight'],
      ],
    },
    {
      id: 'nogososro',
      name: 'Nogososro',
      type: 'Prototype Diesel',
      img: 4,
      angle: -4,
      best: '652.91',
      unit: 'km/L',
      perKm: 'mL',
      story:
        'Nogososro carries its Yanmar L48 diesel engine at the rear of a low, narrow carbon–Kevlar body.',
      specs: [
        ['Battery', 'Lithium polymer', 0.295, 0.22, 'leftMid', 'topLeft'],
        ['Body material', 'Carbon–Kevlar', 0.74, 0.14, 'centerHigh', 'topCenter'],
        ['Chassis', 'Hollow aluminium', 0.8, 0.603, 'leftLow', 'lowLeft'],
        ['Engine', 'Yanmar L48', 0.908, 0.35, 'rightTop', 'topRight'],
        ['Brakes', 'Hydraulic disc', 0.85, 0.735, 'rightLow', 'lowRight'],
      ],
    },
    {
      id: 'anagata-fcv',
      name: 'Anagata FCV',
      type: 'Prototype Hydrogen',
      img: 5,
      angle: 6,
      best: '538.4',
      unit: 'km/m³ H₂',
      perKm: 'L H₂',
      story: 'A Horizon H-1000 XP fuel cell converts hydrogen into electricity for the 48 V motor.',
      specs: [
        ['Body material', 'Carbon–Kevlar', 0.098, 0.175, 'leftTop', 'topLeft'],
        ['Chassis', 'Hollow aluminium', 0.14, 0.525, 'leftLow', 'lowLeft'],
        ['Fuel cell', 'Horizon H-1000 XP', 0.68, 0.15, 'centerHigh', 'topCenter'],
        ['Electric motor', 'BLDC 48 V', 0.852, 0.46, 'rightTop', 'topRight'],
        ['Brakes', 'Shimano disc', 0.66, 0.892, 'rightLow', 'lowRight'],
      ],
    },
    {
      id: 'prototipe-listrik',
      name: 'Prototipe Listrik',
      type: 'Prototype Electric',
      img: 7,
      angle: 0,
      soon: true,
    },
    {
      id: 'gesits-g1',
      name: 'Gesits G1',
      type: 'Drag EV Standard',
      img: 1,
      angle: -8,
      best: '11.06',
      unit: 's / 201 m',
      distance: 201,
      story: 'The G1 pairs a 72 V battery with a mid-drive motor for the 201-metre Drag EV Standard sprint.',
      specs: [
        ['Motor controller', 'EM-100 · 10.08 kW', 0.635, 0.305, 'leftTop', 'topLeft'],
        ['Battery', 'NCM lithium-ion 72 V', 0.475, 0.7, 'leftLow', 'lowLeft'],
        ['Motor', 'Mid-drive PMSM', 0.775, 0.29, 'rightTop', 'topRight'],
        ['Peak torque', '35.81 N·m', 0.745, 0.595, 'rightLow', 'lowRight'],
      ],
    },
    {
      id: 'hydropulse',
      name: 'Hydropulse',
      type: 'Fuel Cell Electric',
      img: 2,
      angle: 0,
      partner: 'PLN PUSLITBANG',
      story:
        'Apatte62 and PLN PUSLITBANG collaborated on the installation of a closed-cathode fuel cell in Hydropulse.',
      specs: [
        ['Electric motor', 'PMSM', 0.137, 0.53, 'leftTop', 'topLeft', 'Permanent magnet synchronous motor'],
        ['Battery', 'LFP · 50.6 kWh', 0.48, 0.795, 'leftLow', 'lowLeft', 'Lithium iron phosphate'],
        ['Fuel cell', 'Closed cathode', 0.808, 0.464, 'rightTop', 'topRight'],
      ],
    },
    {
      id: 'hydropulse-motorcycle',
      name: 'Hydropulse Motorcycle',
      type: 'Hydrogen Motorcycle',
      img: 8,
      angle: 0,
      partner: 'PLN PUSLITBANG',
      // Centre x/y (%) and scale in Overview, Specifications and Achievements.
      framing: {
        desktop: [[50, 50, 1], [56, 47, 1.05], [28.5, 44.5, 1.16]],
        mobile: [[50, 45, 1], [50, 46.5, 0.83], [50, 23, 0.72]],
      },
      highlights: [
        ['Power', '2.57 → 2.78 HP'],
        ['Range (+13%)', '36.76 → 41.60 km'],
        ['Battery use', '2.72 → 2.50 %/km'],
        ['Hydrogen use', '3.32 bar/km'],
      ],
      specs: [
        ['Fuel cell', 'Open cathode', 0.16, 0.398, 'leftTop', 'topLeft', 'Supplementary power'],
        ['Battery', 'Lithium-ion', 0.335, 0.656, 'leftLow', 'lowLeft', '48 V · 30.6 Ah'],
        ['Power management', 'Current booster', 0.31, 0.515, 'rightTop', 'topRight', 'Power switching'],
        ['Self-charging', 'While idle', 0.43, 0.705, 'rightLow', 'lowRight'],
      ],
    },
  ];
  const award =
    '<div class="eyebrow"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 3h12v6a6 6 0 0 1-12 0zM6 5H2c0 5 2 7 5 7M18 5h4c0 5-2 7-5 7M12 15v3q0 3 5 3H7q5 0 5-3"/></svg>Best result</div>';
  const arrow = '<svg aria-hidden="true" viewBox="0 0 26 20"><path d="M2 10H24M17 3l7 7-7 7"/></svg>';
  const collaboration =
    '<div class="eyebrow"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.1 0l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7M14 11a5 5 0 0 0-7.1 0l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"/></svg>In collaboration with</div>';
  function result(v) {
    if (v.soon) return award + '<div class="value pending">Soon</div>';
    if (v.partner) return collaboration + '<div class="value partner">' + v.partner + '</div>';
    const caption = v.distance ? 'Best time' : 'Best efficiency';
    return (
      award.replace('Best result', caption) +
      '<div class="value">' +
      v.best +
      '<small>' +
      v.unit +
      '</small></div>'
    );
  }
  function performanceNote(v) {
    if (v.soon) return '';
    if (v.highlights) {
      const rows = v.highlights.map(([key, value]) => '<dt>' + key + '</dt><dd>' + value + '</dd>');
      return '<div class="eyebrow">Research highlight</div><dl class="findings">' + rows.join('') + '</dl>';
    }
    if (v.partner) return '<p>' + v.story + '</p>';
    // Derived from the displayed record, not an independent measurement.
    const label = v.distance ? 'Average speed over 201 m' : 'Consumption per km';
    const figure = v.distance ? (v.distance * 3.6) / Number(v.best) : 1000 / Number(v.best);
    return (
      '<p>' +
      v.story +
      '</p><div class="equivalent"><span>' +
      label +
      '</span><strong>≈ ' +
      figure.toFixed(2) +
      ' ' +
      (v.distance ? 'km/h' : v.perKm) +
      '</strong></div>'
    );
  }
  const $ = (selector) => root.querySelector(selector);
  const main = $('.car-scene'),
    tabs = [...root.querySelectorAll('.car-tabs button')],
    total = fleet.length;
  const picker = $('.car-picker'),
    stage = $('.car-stage'),
    counter = $('.car-count b');
  counter.after(' / ' + String(total).padStart(2, '0'));
  const small = matchMedia('(max-width:740px) and (min-height:511px),(max-aspect-ratio:4/5)'),
    reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const wrap = (n, len = total) => ((n % len) + len) % len;
  const offset = (n, len = total) => wrap(n + len / 2, len) - len / 2;
  const clamp = (n) => Math.max(0, Math.min(1, n));
  const mix = (a, b, t) => a + (b - a) * t;
  function ease(a, b, n) {
    const t = clamp((n - a) / (b - a));
    return t * t * (3 - 2 * t);
  }
  let current = -1,
    page = -1,
    drag = null;
  const horizontal = { pos: 0, target: 0, frame: 0 },
    vertical = { pos: 0, target: 0, frame: 0 };
  const go = $('.go'),
    glow = $('.glow');
  function specifications(v) {
    const labels = v.specs
      .map(
        ([key, value, x, y, part, slot, detail]) =>
          '<div class="spec ' +
          part +
          ' ' +
          slot +
          '"><span class="eyebrow">' +
          key +
          '</span><strong>' +
          value +
          '</strong>' +
          (detail ? '<span class="detail">' + detail + '</span>' : '') +
          '</div>'
      )
      .join('');
    const links = v.specs
      .map(
        () =>
          '<g><path class="rim" pathLength="1"/><path pathLength="1"/><g><circle class="halo" r="5.8"/><circle class="point" r="2.25"/></g></g>'
      )
      .join('');
    return (
      '<div class="diagram"><svg class="leaders" aria-hidden="true">' + links + '</svg>' + labels + '</div>'
    );
  }
  // The anchor coordinates are relative to the original, uncropped photo.
  // Use its actual rendered bounds so the pins follow the image during zoom and drag.
  function drawDiagram(slide, progress, phone) {
    const { diagram, anchors, pic } = slide;
    if (!diagram) return;
    diagram.style.visibility = progress > 0 ? 'visible' : 'hidden';
    if (!progress) return;
    const box = diagram.getBoundingClientRect(),
      image = pic.getBoundingClientRect();
    if (!image.width || !image.height) return;
    const bounds = anchors.map((a) => a.label.getBoundingClientRect());
    anchors.forEach(({ label, paths, pin, x, y, part, slot }, i) => {
      const b = bounds[i],
        px = image.left - box.left + x * image.width,
        py = image.top - box.top + y * image.height;
      const stagger = i * 0.061,
        phase = clamp((progress - stagger) / 0.75);
      const length = ease(0.02, 0.84, phase),
        size = ease(0, 0.4, phase) * (phone ? 0.82 : 1);
      let ax, ay, elbow;
      if (phone || part === 'centerHigh') {
        const lower = slot.startsWith('low');
        ax = b.left - box.left + b.width * 0.5;
        ay = (lower ? b.top - 8 : b.bottom + 8) - box.top;
        const bend = ay + (py - ay) * 0.46;
        elbow = ' L' + ax + ' ' + bend;
      } else {
        const right = part.startsWith('right');
        ax = (right ? b.left - 15 : b.right + 15) - box.left;
        ay = b.top - box.top + b.height * 0.5;
        const bend = ax + (px - ax) * 0.57;
        elbow = ' L' + bend + ' ' + ay;
      }
      const line = 'M' + px + ' ' + py + elbow + ' L' + ax + ' ' + ay;
      paths.forEach((path) => {
        path.setAttribute('d', line);
        path.setAttribute('stroke-dasharray', length + ' 1');
        path.style.opacity = phase > 0 ? 1 : 0;
      });
      pin.setAttribute('transform', 'translate(' + px + ' ' + py + ') scale(' + size + ')');
      label.style.opacity = ease(0.48, 1, phase);
    });
  }
  // One photo per vehicle, shared by all three views.
  const slides = fleet.map((v) => {
    const btn = document.createElement('button');
    btn.textContent = v.label || v.name;
    btn.setAttribute('aria-label', v.name + ' · ' + v.type);
    btn.type = 'button';
    picker.append(btn);
    const el = document.createElement('section');
    const variant = v.label ? ' · ' + v.type.split(' ')[1] : '';
    el.className = 'slide';
    if (v.framing) el.classList.add('motorcycle');
    if (v.soon) el.classList.add('prototype-ev');
    el.dataset.vehicle = v.id;
    el.style.setProperty('--angle', v.angle + 'deg');
    el.style.setProperty('--size', Math.min(21, 180 / v.name.length) + 'vw');
    const machine =
      '<div class="visual"><div class="car-image"><div class="shadow"></div><img class="photo" draggable="false" alt="' +
      v.name +
      ' · ' +
      v.type +
      '"></div></div>';
    const title =
      '<div class="heading"><div class="category">' +
      v.type +
      '</div><h1>' +
      v.name.toUpperCase().replace(/ (\S+)$/, ' <em>$1</em>') +
      '</h1></div>';
    const tech =
      '<div class="info tech' + (v.specs ? ' annotated' : '') + '"><div class="category">Specifications' +
      variant +
      '</div><h2>' +
      v.name +
      '</h2>' +
      (v.soon ? '<p>Soon</p>' : '') +
      '</div>' +
      (v.specs ? specifications(v) : '');
    const record =
      '<div class="info record"><div class="category">Achievements' +
      variant +
      '</div><h2>' +
      v.name +
      '</h2>' +
      result(v) +
      performanceNote(v) +
      '</div>';
    el.innerHTML = title + machine + '<div class="result">' + result(v) + '</div>' + tech + record;
    const find = (s) => el.querySelector(s);
    find('.photo').src = photos[v.img];
    stage.append(el);
    const pic = find('.photo'),
      diagram = find('.diagram');
    const anchors = (v.specs || []).map(([key, value, x, y, part, slot], index) => {
      const group = diagram.querySelector('.leaders').children[index];
      return {
        label: find('.spec.' + part),
        paths: group.querySelectorAll('path'),
        pin: group.querySelector('g'),
        x,
        y,
        part,
        slot,
      };
    });
    return {
      btn,
      el,
      pic,
      diagram,
      anchors,
      visual: find('.visual'),
      name: find('.heading'),
      score: find('.result'),
      tech: find('.tech'),
      record: find('.record'),
    };
  });
  const desktop = [
    [50, 52.5, 1],
    [68, 50, 1.02],
    [31, 50, 0.97],
  ];
  const mobile = [
    [50, 46, 1],
    [58, 26, 0.79],
    [42, 26, 0.84],
  ];
  function show(el, amount, x = 0, y = 0) {
    el.style.opacity = amount;
    el.style.visibility = amount < 0.001 ? 'hidden' : 'inherit';
    el.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
  }
  // Progress between camera positions. The stage, header and footer stay fixed.
  function render() {
    if (!controller) return;
    const pos = horizontal.pos,
      active = wrap(Math.round(pos)),
      p = wrap(vertical.pos, 3),
      nextPage = Math.round(p) % 3;
    if (current !== active) {
      current = active;
      moments?.vehicle(fleet[active].id);
      counter.textContent = String(current + 1).padStart(2, '0');
      slides.forEach(({ btn, el }, i) => {
        btn.setAttribute('aria-pressed', i === active);
        el.setAttribute('aria-hidden', i !== active);
      });
    }
    if (page !== nextPage) {
      page = nextPage;
      main.dataset.page = page;
      tabs.forEach((b, i) => b.setAttribute('aria-pressed', i === page));
      go.classList.remove('mo-cue');
      go.innerHTML = ['Specifications', 'Achievements', moments ? 'Race Moments' : 'Overview'][page] + arrow;
      if (page === 2) moments?.cue();
    }
    const phone = small.matches,
      poses = phone ? mobile : desktop,
      k = Math.floor(p),
      f = p - k;
    const start = poses[k],
      end = poses[(k + 1) % 3],
      arc = Math.sin(Math.PI * f) ** 2;
    const annotated = fleet[active].specs ? 1 - ease(0, 0.5, Math.abs(offset(active - pos))) : 0;
    const mapWeight = (k === 0 ? f : k === 1 ? 1 - f : 0) * annotated;
    const lift = arc * (phone ? 1 : 1.6);
    const zoomArc = arc * (phone ? 0.07 : k === 1 ? 0.035 : 0.105);
    const x = mix(start[0], end[0], f) - mapWeight * (phone ? 5 : 9),
      y = mix(start[1], end[1], f) + mapWeight * (phone ? 21 : 0) - lift;
    const zoom = mix(start[2], end[2], f) + mapWeight * (phone ? 0.14 : -0.11) + zoomArc;
    const overview = Math.abs(offset(p, 3)),
      technical = Math.abs(offset(p - 1, 3)),
      achieved = Math.abs(offset(p - 2, 3));
    const shift = ease(0, 0.72, overview);
    glow.style.transform = 'translate3d(' + (x - 50) * 0.72 + '%,' + (y - 52.5) * 0.7 + '%,0)';
    main.style.setProperty('--shade', shift);
    go.style.opacity = 1 - ease(0.18, 0.5, Math.min(f, 1 - f));
    slides.forEach(({ el, visual, name, score, tech, record }, i) => {
      const d = offset(i - pos),
        u = Math.abs(d),
        hide = u >= 1;
      if (el.hidden !== hide) el.hidden = hide;
      if (hide) return;
      const visible = 1 - ease(0.02, 0.4, u);
      const step = phone ? 78 : 63;
      let cx = x, cy = y, scale = zoom;
      const framing = fleet[i].framing;
      if (framing) {
        const views = phone ? framing.mobile : framing.desktop;
        const from = views[k], to = views[(k + 1) % 3];
        cx = mix(from[0], to[0], f);
        cy = mix(from[1], to[1], f) - lift;
        scale = mix(from[2], to[2], f) + zoomArc;
      }
      visual.style.transform =
        'translate3d(' +
        (cx - 50 + d * step) +
        '%,' +
        (cy - 50) +
        '%,0) scale(' +
        scale * (1 - u * u * 0.28) +
        ')';
      visual.style.opacity = 1 - ease(0.26, 0.97, u);
      const hero = 1 - ease(0.02, 0.48, overview);
      show(name, hero * visible, d * 95, -42 * (1 - hero));
      name.style.scale = 1 + 0.06 * (1 - hero);
      show(score, (1 - ease(0, 0.35, overview)) * visible, -32 * (1 - hero));
      const s = 1 - ease(0.09, 0.46, technical),
        r = 1 - ease(0.08, 0.46, achieved);
      show(tech, s * visible, -(phone ? 24 : 64) * (1 - s) + d * 80);
      show(record, r * visible, (phone ? 24 : 64) * (1 - r) + d * 80);
      drawDiagram(slides[i], (1 - ease(0, 0.36, technical)) * (1 - ease(0, 0.22, u)), phone);
    });
  }
  function pause(axis) {
    cancelAnimationFrame(axis.frame);
    axis.frame = 0;
  }
  function finishTravel() {
    if (drag && main.hasPointerCapture(drag.id)) main.releasePointerCapture(drag.id);
    drag = null;
    for (const axis of [horizontal, vertical]) {
      pause(axis);
      axis.pos = axis.target;
    }
    render();
  }
  function travel(axis, n, directTab = false) {
    if (moments?.visible) return;
    if (moments && !directTab && axis === vertical && wrap(axis.target, 3) === 2 && n > axis.target) {
      if (axis.frame) return;
      if (page === 2) return moments.open();
    }
    pause(axis);
    axis.target = n;
    const origin = axis.pos,
      dist = n - origin;
    if (reduced.matches || Math.abs(dist) < 0.001) {
      axis.pos = n;
      render();
      return;
    }
    const start = performance.now(),
      duration =
        axis === vertical
          ? Math.min(950, 240 + 680 * Math.abs(dist))
          : Math.min(960, 380 + 320 * Math.abs(dist));
    function tick(time) {
      const f = clamp((time - start) / duration);
      const progress = axis === vertical ? f * f * (3 - 2 * f) : 1 - Math.pow(1 - f, 3) * (1 + 1.7 * f);
      axis.pos = f === 1 ? n : origin + dist * progress;
      render();
      axis.frame = f < 1 ? requestAnimationFrame(tick) : 0;
    }
    axis.frame = requestAnimationFrame(tick);
  }
  const prev = $('.prev'),
    next = $('.next');
  prev.innerHTML = next.innerHTML = arrow;

  function startDrag(e) {
    if (!root.classList.contains('at-top') || e.target.closest('button') || !e.isPrimary || e.button !== 0)
      return;
    root.focus({ preventScroll: true });
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, axis: null, start: performance.now() };
    main.setPointerCapture(e.pointerId);
  }
  function moveDrag(e) {
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (!drag.axis) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) <= 6) return;
      drag.axis = Math.abs(dx) > Math.abs(dy) ? horizontal : vertical;
      pause(drag.axis);
      drag.origin = drag.axis.pos;
      drag.span =
        drag.axis === vertical ? main.clientHeight * 0.55 : main.clientWidth * (small.matches ? 0.78 : 0.63);
    }
    // Keep the photo cue anchored until the upward gesture is committed.
    if (moments && drag.axis === vertical && wrap(vertical.target, 3) === 2 && dy < 0) {
      vertical.pos = vertical.target;
      render();
      return;
    }
    const a = drag.axis,
      delta = a === vertical ? dy : dx;
    a.pos = drag.origin - Math.max(-1, Math.min(1, delta / drag.span));
    if (!reduced.matches) render();
  }
  function release(e, cancelled = false) {
    if (!drag || e.pointerId !== drag.id) return;
    const g = drag;
    drag = null;
    const axis = g.axis;
    if (!axis) return;
    const delta = axis === vertical ? e.clientY - g.y : e.clientX - g.x;
    const threshold = axis === vertical ? 40 : Math.min(95, main.clientWidth * 0.15);
    const flick = performance.now() - g.start < 340 && Math.abs(delta) > 26;
    const change = !cancelled && (Math.abs(delta) > threshold || flick);
    let destination = Math.round(axis.pos);
    if (change) {
      const dir = -Math.sign(delta);
      destination = dir > 0 ? Math.floor(g.origin + 0.04) + 1 : Math.ceil(g.origin - 0.04) - 1;
    }
    travel(axis, destination);
  }
  let lastWheel = -Infinity,
    wheelSum = 0,
    wheelAxis = null,
    locked = false;
  function onWheel(e) {
    if (e.ctrlKey || drag || !root.classList.contains('at-top')) return;
    const axis = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? horizontal : vertical;
    const delta = axis === horizontal ? e.deltaX : e.deltaY;
    if (!delta) return;
    e.preventDefault();
    const now = performance.now();
    if (now - lastWheel > 170) {
      locked = false;
      wheelSum = 0;
      wheelAxis = null;
    }
    lastWheel = now;
    if (locked) return;
    if (!wheelAxis) wheelAxis = axis;
    if (wheelAxis !== axis) return;
    wheelSum += delta * (e.deltaMode ? 36 : 1);
    if (Math.abs(wheelSum) >= 26) {
      locked = true;
      if (!axis.frame || Math.sign(wheelSum) !== Math.sign(axis.target - axis.pos))
        travel(axis, axis.target + Math.sign(wheelSum));
    }
  }
  function onKey(e) {
    if (moments?.visible || !root.classList.contains('at-top') || e.altKey || e.ctrlKey || e.metaKey || drag) return;
    const horizontalKey = ['ArrowLeft', 'ArrowRight'].includes(e.key);
    if (!horizontalKey && !['ArrowUp', 'ArrowDown', 'PageDown', 'PageUp'].includes(e.key)) return;
    e.preventDefault();
    const axis = horizontalKey ? horizontal : vertical;
    if (!e.repeat || !axis.frame)
      travel(axis, axis.target + (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key) ? -1 : 1));
  }
  // Only the scene owns swipes. The tabs and picker remain native scroll areas
  // for reaching the competition link and the site footer.
  function updateScroll() {
    root.classList.toggle('at-top', window.scrollY <= 1);
  }
  let controller;
  const observer = new ResizeObserver(render);
  return function setActive(active) {
    if (!active) {
      moments?.reset();
      if (!controller) return;
      controller.abort();
      controller = null;
      observer.disconnect();
      finishTravel();
      return;
    }
    root.focus({ preventScroll: true });
    updateScroll();
    if (controller) return;
    controller = new AbortController();
    const { signal } = controller;
    lastWheel = -Infinity;
    tabs.forEach((b, i) =>
      b.addEventListener('click', () => travel(vertical, vertical.target + offset(i - vertical.target, 3), true), {
        signal,
      })
    );
    slides.forEach(({ btn, pic }, i) => {
      btn.addEventListener(
        'click',
        () => travel(horizontal, horizontal.target + offset(i - horizontal.target)),
        { signal }
      );
      pic.addEventListener('load', render, { signal });
    });
    go.addEventListener('click', () => travel(vertical, vertical.target + 1), { signal });
    prev.addEventListener('click', () => travel(horizontal, horizontal.target - 1), { signal });
    next.addEventListener('click', () => travel(horizontal, horizontal.target + 1), { signal });
    main.addEventListener('pointerdown', startDrag, { signal });
    main.addEventListener('pointermove', moveDrag, { signal });
    main.addEventListener('pointerup', (e) => release(e), { signal });
    for (const type of ['pointercancel', 'lostpointercapture'])
      main.addEventListener(type, (e) => release(e, true), { signal });
    main.addEventListener('wheel', onWheel, { passive: false, signal });
    root.addEventListener('keydown', onKey, { signal });
    window.addEventListener('scroll', updateScroll, { passive: true, signal });
    small.addEventListener('change', render, { signal });
    observer.observe(main);
    document.fonts.ready.then(render);
    document.fonts.addEventListener('loadingdone', render, { signal });
    render();
  };
}
