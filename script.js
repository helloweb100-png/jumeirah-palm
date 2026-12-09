/* ==========================================================
   JUMEIRAH PALM · script.js
   JavaScript vanilla. Un solo motor rAF para el scroll.
   Todo el contenido es visible sin JS; aquí solo se mejora.
   ========================================================== */
(function () {
  'use strict';
  window.__jpOk = true;

  /* ---------- Única constante de WhatsApp ---------- */
  const WHATSAPP_NUMERO = "7778278627";

  const MSG = {
    header: "Hola, quiero reservar mi lugar para el viaje a Dubái y Abu Dabi (16–23 de marzo de 2027). ¿Me pueden dar más información?",
    hero: "Hola, quiero mi lugar en el viaje a Dubái y Abu Dabi del 16 al 23 de marzo de 2027. ¿Cómo lo aparto?",
    manifiesto: "Hola, estoy listo para conocer Dubái. ¿Me cuentan más del viaje de marzo de 2027?",
    mezquita: "Hola, quiero ver la Gran Mezquita Sheikh Zayed en Abu Dabi. ¿Me comparten los detalles del viaje de marzo de 2027?",
    momentos: "Hola, quiero vivir todo esto en el viaje a Dubái y Abu Dabi. ¿Me dan informes?",
    postales: "Hola, quiero estar en Dubái. ¿Me dan informes del viaje del 16 al 23 de marzo de 2027?",
    reel: "Hola, quiero vivir Dubái en persona. ¿Cómo aparto mi lugar para la salida del 16 de marzo de 2027?",
    incluye: "Hola, ya vi todo lo que incluye el viaje y quiero mi lugar. ¿Cómo procedo?",
    precio: "Hola, quiero apartar mi lugar para Dubái y Abu Dabi (16–23 de marzo de 2027). ¿Cómo hago el apartado de $5,500 MXN por persona?",
    camino: "Hola, quiero dar mi primer paso para viajar a Dubái. ¿Qué sigue?",
    faq: "Hola, tengo una duda sobre el viaje a Dubái y Abu Dabi de marzo de 2027.",
    flotante: "Hola, me gustaría información del viaje a Dubái y Abu Dabi (16–23 de marzo de 2027)."
  };

  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const easeOutExpo = t => t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
  const NS = 'http://www.w3.org/2000/svg';
  const svgEl = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };

  let vw = root.clientWidth, vh = window.innerHeight, sy = window.scrollY;

  /* ==========================================================
     WhatsApp
     ========================================================== */
  const waUrl = text => `https://wa.me/52${WHATSAPP_NUMERO}?text=${encodeURIComponent(text)}`;
  function initWhatsApp() {
    if (!WHATSAPP_NUMERO) { root.classList.add('no-wa'); return; }
    $$('[data-wa]').forEach(a => {
      const k = a.dataset.wa;
      if (k === 'precio') return; // se arma con la calculadora
      a.href = waUrl(MSG[k] || MSG.flotante);
      a.target = '_blank';
      a.rel = 'noopener';
    });
    const fl = $('#waFloat');
    if (fl) {
      setTimeout(() => { fl.classList.add('open'); setTimeout(() => fl.classList.remove('open'), 5000); }, 6000);
    }
  }

  /* ==========================================================
     Cargador
     ========================================================== */
  function initLoader() {
    const L = $('#loader'), num = $('#ld-num');
    let finished = false;
    const finish = () => {
      if (finished) return; finished = true;
      if (L) L.classList.add('open');
      setTimeout(() => root.classList.add('is-ready'), 120);
      setTimeout(() => { if (L) L.classList.add('done'); }, 560);
    };
    if (!L || !num) { finish(); return; }
    const dur = reduce ? 350 : 1800, t0 = performance.now();
    const step = t => {
      const p = clamp((t - t0) / dur, 0, 1);
      num.textContent = String(Math.round(easeOutExpo(p) * 100)).padStart(3, '0');
      if (p < 1) requestAnimationFrame(step); else finish();
    };
    requestAnimationFrame(step);
    setTimeout(finish, 2150); // respaldo si rAF se pausa
  }

  /* ==========================================================
     Generadores SVG (palma, marcas, ventanas)
     ========================================================== */
  function buildPalm(svg) {
    if (svg.dataset.palm === 'dark') svg.classList.add('dark');
    svg.classList.add('palm');
    const cx = 100, cy = 112, n = 16;
    const paths = [];
    paths.push('M100 190 L100 112');
    paths.push('M14 124 A88 88 0 0 1 186 124');
    paths.push('M28 128 A74 74 0 0 1 172 128');
    for (let i = 0; i < n; i++) {
      const a = (-168 + i * (156 / (n - 1))) * Math.PI / 180;
      const L = 58 + (i % 2 ? 4 : 0);
      const ex = cx + Math.cos(a) * L, ey = cy + Math.sin(a) * L;
      let d = `M${cx} ${cy} L${ex.toFixed(1)} ${ey.toFixed(1)}`;
      [.5, .75].forEach(t => {
        const bx = cx + Math.cos(a) * L * t, by = cy + Math.sin(a) * L * t;
        [-.55, .55].forEach(o => {
          const bx2 = bx + Math.cos(a + o) * 10, by2 = by + Math.sin(a + o) * 10;
          d += ` M${bx.toFixed(1)} ${by.toFixed(1)} L${bx2.toFixed(1)} ${by2.toFixed(1)}`;
        });
      });
      paths.push(d);
    }
    paths.forEach((d, i) => {
      const p = svgEl('path', { d, pathLength: 1 });
      p.style.setProperty('--d', (i * 0.1).toFixed(2) + 's');
      svg.appendChild(p);
    });
  }

  function buildTicks() {
    const t = $('#ticks'); if (!t) return;
    for (let i = 0; i < 72; i++) {
      const a = i * 5 * Math.PI / 180, long = i % 6 === 0;
      const r1 = 196, r2 = long ? 180 : 188;
      t.appendChild(svgEl('line', { x1: 200 + Math.cos(a) * r1, y1: 200 + Math.sin(a) * r1, x2: 200 + Math.cos(a) * r2, y2: 200 + Math.sin(a) * r2 }));
    }
  }

  function buildWindows() {
    const g = $('#windows'); if (!g) return;
    const rects = $$('#nearSky .tw');
    let count = 0;
    rects.forEach(r => {
      const x = +r.getAttribute('x'), y = +r.getAttribute('y'), w = +r.getAttribute('width'), h = +r.getAttribute('height');
      const cols = Math.floor((w - 8) / 12), rows = Math.floor((h - 12) / 16);
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
        if (Math.random() > .22 || count > 46) continue;
        count++;
        const e = svgEl('rect', { x: x + 6 + i * 12, y: y + 10 + j * 16, width: 3, height: 4 });
        e.style.animationDelay = (Math.random() * 3).toFixed(2) + 's';
        e.style.animationDuration = (2 + Math.random() * 3).toFixed(2) + 's';
        g.appendChild(e);
      }
    });
  }

  /* ==========================================================
     Dígitos rodantes
     ========================================================== */
  function roll(el, str) {
    if (!el) return;
    if (el._len !== str.length) {
      el._len = str.length; el._cols = []; el.innerHTML = '';
      for (const ch of str) {
        if (/\d/.test(ch)) {
          const d = document.createElement('span'); d.className = 'rd';
          const c = document.createElement('span'); c.className = 'rc';
          c.innerHTML = '0123456789'.split('').map(n => `<i>${n}</i>`).join('');
          d.appendChild(c); el.appendChild(d); el._cols.push(c);
        } else {
          const s = document.createElement('span'); s.className = 'rs'; s.textContent = ch;
          el.appendChild(s); el._cols.push(null);
        }
      }
      el.setAttribute('aria-label', str);
      $$('span', el).forEach(s => s.setAttribute('aria-hidden', 'true'));
    }
    [...str].forEach((ch, i) => { const c = el._cols[i]; if (c && /\d/.test(ch)) c.style.transform = `translateY(${-ch}em)`; });
    el.setAttribute('aria-label', str);
  }

  /* ==========================================================
     Observadores con respaldo por geometría
     ========================================================== */
  const watchers = new Map();
  let io = null;
  function fire(el) {
    const list = watchers.get(el); if (!list) return;
    list.forEach(w => { if (!w.done) { w.done = true; w.cb(el); } });
    if (list.every(w => w.done)) { watchers.delete(el); if (io) io.unobserve(el); }
  }
  function watch(el, cb) {
    if (!el) return;
    if (!watchers.has(el)) watchers.set(el, []);
    watchers.get(el).push({ cb, done: false });
    if (io) io.observe(el);
  }
  function sweep() {
    watchers.forEach((list, el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh * 0.94) fire(el);
    });
  }
  function initWatchers() {
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) fire(e.target); }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      watchers.forEach((_, el) => io.observe(el));
    }
    const addIn = el => el.classList.add('in');
    $$('.reveal').forEach(el => watch(el, addIn));
    $$('.inc-row').forEach((el, i) => { el.style.setProperty('--d', (i % 9 * 0.07).toFixed(2) + 's'); watch(el, addIn); });
    $$('.clip-wrap').forEach(el => watch(el, addIn));
    $$('.mcard').forEach(el => watch(el, addIn));
    watch($('.panel-abu'), addIn);
    watch($('.co-title'), addIn);
    $$('.cf-card').forEach((el, i) => watch(el, () => countUp(el, i)));
    $$('.reveal').forEach((el, i) => { if (!el.style.getPropertyValue('--d') && el.closest('.faq-right,.cf-grid')) el.style.setProperty('--d', ((i % 6) * 0.06).toFixed(2) + 's'); });
  }

  /* ---------- Contadores de cifras ---------- */
  function fmtCount(el, v) {
    const pre = el.dataset.pre || '', suf = el.dataset.suf || '';
    const s = Math.round(v).toLocaleString('es-MX');
    el.innerHTML = '';
    el.append(pre + s);
    if (suf) { const sm = document.createElement('small'); sm.textContent = suf; el.appendChild(sm); }
  }
  function countUp(card, idx) {
    const n = $('.cf-n', card), arc = $('.arc', card);
    const target = +n.dataset.count;
    if (reduce) { fmtCount(n, target); if (arc) arc.style.strokeDashoffset = 0; return; }
    const t0 = performance.now() + idx * 90, dur = 1800;
    const step = t => {
      const p = clamp((t - t0) / dur, 0, 1), e = easeOutExpo(p);
      fmtCount(n, target * e);
      if (arc) arc.style.strokeDashoffset = String(100 * (1 - e));
      if (p < 1) requestAnimationFrame(step);
    };
    fmtCount(n, 0);
    requestAnimationFrame(step);
  }

  /* ==========================================================
     Header, menú, progreso
     ========================================================== */
  const hdr = $('#hdr'), prog = $('#prog');
  const themed = $$('[data-theme]');
  let lastSy = 0;
  function updateHeader() {
    if (!hdr) return;
    const menuOpen = document.body.classList.contains('menu-open');
    if (!menuOpen) {
      if (sy > lastSy + 4 && sy > 160) hdr.classList.add('hide');
      else if (sy < lastSy - 4 || sy < 160) hdr.classList.remove('hide');
    }
    lastSy = sy;
    let light = false;
    for (const s of themed) {
      const r = s.getBoundingClientRect();
      if (r.top <= 40 && r.bottom > 40) { light = s.dataset.theme === 'light'; break; }
    }
    hdr.classList.toggle('on-light', light && !menuOpen);
  }
  function initMenu() {
    const b = $('#burger'), m = $('#menu'); if (!b || !m) return;
    const set = open => {
      m.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open); b.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      m.setAttribute('aria-hidden', !open);
      document.body.classList.toggle('menu-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };
    b.addEventListener('click', () => set(!m.classList.contains('open')));
    $$('a', m).forEach(a => a.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('open')) { set(false); b.focus(); } });
    window.addEventListener('resize', () => { if (window.innerWidth >= 1000) set(false); });
  }

  /* ==========================================================
     Hero: canvas de estrellas y polvo dorado
     ========================================================== */
  const hero = $('#inicio');
  const cv = $('#polvo');
  const ctx = cv ? cv.getContext('2d') : null;
  let cw = 0, ch = 0, dpr = 1, stars = [], dust = [], heroVisible = true;
  let ptr = { x: -999, y: -999, nx: 0, ny: 0, sx: 0, sy: 0 };
  function sizeCanvas() {
    if (!cv || !hero) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = hero.clientWidth; ch = hero.clientHeight;
    cv.width = cw * dpr; cv.height = ch * dpr;
    const small = cw < 768;
    const ns = small ? 40 : 110, nd = small ? 25 : 70;
    stars = Array.from({ length: ns }, () => ({ x: Math.random() * cw, y: Math.random() * ch * .5, r: .5 + Math.random() * 1.3, ph: Math.random() * 6.28, sp: .6 + Math.random() * 1.8 }));
    dust = Array.from({ length: nd }, () => newDust(true));
    if (reduce) drawCanvas(0, 0);
  }
  function newDust(any) {
    return { x: Math.random() * cw, y: any ? Math.random() * ch : ch + 10, r: .8 + Math.random() * 2, vy: .15 + Math.random() * .5, vx: .08 + Math.random() * .25, ph: Math.random() * 6.28, a: .3 + Math.random() * .5 };
  }
  function drawCanvas(t, dt) {
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);
    const ts = t / 1000;
    ctx.fillStyle = '#F6E3B4';
    for (const s of stars) {
      ctx.globalAlpha = .25 + .75 * (.5 + .5 * Math.sin(ts * s.sp + s.ph));
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
    }
    ctx.fillStyle = '#EBC878';
    for (const d of dust) {
      if (!reduce) {
        d.y -= d.vy * dt * 60; d.x += (d.vx + Math.sin(ts * .8 + d.ph) * .35) * dt * 60;
        const dx = d.x - ptr.x, dy = d.y - ptr.y, dist = Math.hypot(dx, dy);
        if (dist < 80 && dist > 0.1) { const f = (80 - dist) / 80 * 3; d.x += dx / dist * f; d.y += dy / dist * f; }
        if (d.y < -10 || d.x > cw + 10) Object.assign(d, newDust(false));
      }
      ctx.globalAlpha = d.a * (.6 + .4 * Math.sin(ts * 2 + d.ph));
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  /* ---------- Rotador de frases ---------- */
  function initRotator() {
    const spans = $$('#rotator span'); if (spans.length < 2 || reduce) return;
    let i = 0;
    setInterval(() => {
      if (document.hidden) return;
      spans.forEach(s => s.classList.remove('out'));
      spans[i].classList.remove('on'); spans[i].classList.add('out');
      i = (i + 1) % spans.length;
      spans[i].classList.add('on');
    }, 3200);
  }

  /* ---------- Inclinación 3D con el puntero ---------- */
  function tilt(el, area, max, foil) {
    if (!el || !fine || reduce) return;
    const a = area || el;
    a.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      const nx = clamp((e.clientX - (r.left + r.width / 2)) / (area ? vw / 2 : r.width / 2), -1, 1);
      const ny = clamp((e.clientY - (r.top + r.height / 2)) / (area ? vh / 2 : r.height / 2), -1, 1);
      el.style.setProperty('--ry', (nx * max).toFixed(2) + 'deg');
      el.style.setProperty('--rx', (-ny * max).toFixed(2) + 'deg');
      if (foil) { el.style.setProperty('--mx', (px * 100).toFixed(1) + '%'); el.style.setProperty('--my', (py * 100).toFixed(1) + '%'); }
    });
    a.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
  }

  /* ---------- Cuenta regresiva ---------- */
  function initCountdown() {
    const target = new Date('2027-03-16T00:00:00-06:00').getTime();
    const els = { d: $('[data-r="d"]'), h: $('[data-r="h"]'), m: $('[data-r="m"]'), s: $('[data-r="s"]') };
    const pad = (n, l) => String(n).padStart(l, '0');
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) { const c = $('#cd'), dn = $('#cdDone'); if (c) c.hidden = true; if (dn) dn.hidden = false; return false; }
      const s = Math.floor(diff / 1000);
      roll(els.d, pad(Math.floor(s / 86400), 3));
      roll(els.h, pad(Math.floor(s % 86400 / 3600), 2));
      roll(els.m, pad(Math.floor(s % 3600 / 60), 2));
      roll(els.s, pad(s % 60, 2));
      return true;
    };
    if (tick()) setInterval(tick, 1000);
  }

  /* ==========================================================
     Marquesina
     ========================================================== */
  const mqSec = $('.marquee');
  const rows = $$('.mq-row').map(r => ({ el: r, track: $('.mq-track', r), dir: +r.dataset.dir, x: 0, half: 0, hover: false }));
  function initMarquee() {
    if (reduce || !rows.length) return;
    root.classList.add('mq-js');
    const measure = () => rows.forEach(r => { r.half = r.track.scrollWidth / 2; r.x = r.dir < 0 ? 0 : -r.half; });
    measure(); window.addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    rows.forEach(r => { r.el.addEventListener('pointerenter', () => r.hover = true); r.el.addEventListener('pointerleave', () => r.hover = false); });
  }
  let mqVel = 0, mqSkew = 0, mqVisible = false;
  function updateMarquee(dt, dy) {
    if (reduce || !mqSec) return;
    mqVel = lerp(mqVel, Math.abs(dy), .12);
    mqSkew = lerp(mqSkew, clamp(dy * .45, -8, 8), .1);
    if (!mqVisible) return;
    rows.forEach(r => {
      if (!r.half) return;
      const base = r.hover ? 0 : 70;
      const sp = (base + mqVel * 55) * dt * r.dir;
      r.x += sp;
      if (r.dir < 0 && r.x <= -r.half) r.x += r.half;
      if (r.dir > 0 && r.x >= 0) r.x -= r.half;
      r.track.style.transform = `translate3d(${r.x.toFixed(1)}px,0,0) skewX(${(mqSkew * r.dir * -1).toFixed(2)}deg)`;
    });
  }

  /* ==========================================================
     Manifiesto: palabras que se encienden con el scroll
     ========================================================== */
  const mfSec = $('.manifesto'), mfText = $('#mfText');
  let mfWords = [], mfOn = -1;
  function initManifesto() {
    if (!mfSec || !mfText || reduce) return;
    const txt = mfText.textContent.trim();
    mfText.setAttribute('aria-label', txt);
    mfText.innerHTML = '';
    txt.split(/\s+/).forEach((w, i, a) => {
      const s = document.createElement('span'); s.className = 'mw'; s.textContent = w; s.setAttribute('aria-hidden', 'true');
      mfText.appendChild(s); if (i < a.length - 1) mfText.appendChild(document.createTextNode(' '));
    });
    mfWords = $$('.mw', mfText);
    mfText.classList.add('live'); mfSec.classList.add('mf-live');
  }
  function updateManifesto() {
    if (!mfWords.length) return;
    const r = mfSec.getBoundingClientRect();
    if (r.bottom < -vh || r.top > vh * 2) return;
    const p = clamp(-r.top / Math.max(1, r.height - vh), 0, 1);
    const on = Math.round(clamp(p / .78, 0, 1) * mfWords.length);
    if (on !== mfOn) { mfWords.forEach((w, i) => w.classList.toggle('on', i < on)); mfOn = on; }
    mfSec.classList.toggle('show', p >= .85);
  }

  /* ==========================================================
     Destinos: sección fijada (pin)
     ========================================================== */
  const dest = $('#destinos'), pin = $('#pin'), track = $('#track'), destClip = $('#destClip'), destPhotoImg = $('#destClip img');
  const dubaiText = $('#dubaiText'), abuText = $('#abuText'), mosque = $('#mosque'), destBar = $('#destBar'), destProg = $('#destProg');
  let pinMode = false, drawPaths = [];
  function setPinMode() {
    const want = window.innerWidth >= 900 && !reduce;
    if (want === pinMode) return;
    pinMode = want;
    dest.classList.toggle('is-pin', pinMode);
    if (!pinMode) {
      track.style.transform = '';
      destClip.style.clipPath = '';
      [dest, dubaiText, abuText].forEach(e => ['--ps', '--sh', '--tx', '--tx2'].forEach(v => e.style.removeProperty(v)));
      if (mosque) mosque.style.removeProperty('--fill');
      drawPaths.forEach(p => p.style.strokeDashoffset = '');
    }
  }
  function updatePin() {
    if (!pinMode) return;
    const r = pin.getBoundingClientRect();
    if (r.bottom < -50 || r.top > vh + 50) return;
    const p = clamp(-r.top / Math.max(1, r.height - vh), 0, 1);
    const open = easeIO(clamp(p / .25, 0, 1));
    const w = root.clientWidth;
    const it = lerp(14, 0, open), ir = lerp(34, 0, open), ib = lerp(10, 0, open);
    const rt = lerp(w * .16, 0, open), rb = lerp(28, 0, open);
    destClip.style.clipPath = `inset(${it.toFixed(2)}% ${ir.toFixed(2)}% ${ib.toFixed(2)}% ${ir.toFixed(2)}% round ${rt.toFixed(1)}px ${rt.toFixed(1)}px ${rb.toFixed(1)}px ${rb.toFixed(1)}px)`;
    dest.style.setProperty('--ps', lerp(1.15, 1, open).toFixed(3));
    dest.style.setProperty('--sh', clamp((p - .12) / .2, 0, 1).toFixed(3));
    dubaiText.style.setProperty('--tx', clamp((p - .2) / .15, 0, 1).toFixed(3));
    const s = easeIO(clamp((p - .35) / .3, 0, 1));
    track.style.transform = `translate3d(${(-s * w).toFixed(1)}px,0,0)`;
    const dp = clamp((p - .6) / .3, 0, 1);
    const n = drawPaths.length;
    drawPaths.forEach((path, i) => {
      const local = clamp(dp * (1 + n * .05) - i * .05, 0, 1);
      path.style.strokeDashoffset = (1 - local).toFixed(3);
    });
    mosque.style.setProperty('--fill', (clamp((dp - .85) / .15, 0, 1) * .14).toFixed(3));
    abuText.style.setProperty('--tx2', clamp((p - .72) / .2, 0, 1).toFixed(3));
    destProg.style.setProperty('--dp', p.toFixed(3));
    if (destBar) destBar.style.transform = `scaleX(${p.toFixed(3)})`;
    $$('.dp', destProg).forEach((d, i) => d.classList.toggle('on', i === (p < .5 ? 0 : 1)));
  }
  function initMosque() {
    const g = $('#mosqueG'), ref = $('#mosqueRef'); if (!g || !ref) return;
    ref.setAttribute('transform', 'translate(0 600) scale(1 -1)');
    $$('.draw', g).forEach(p => ref.appendChild(p.cloneNode(true)));
    drawPaths = $$('.draw', mosque);
    drawPaths.forEach((p, i) => p.style.setProperty('--k', (i % 8)));
    if (!reduce) mosque.style.setProperty('--fill', '0');
  }

  /* ==========================================================
     Tarjetas apiladas (Momentos)
     ========================================================== */
  const cards = $$('.mcard');
  function updateStack() {
    const desk = window.innerWidth >= 900;
    cards.forEach((c, i) => {
      if (!desk || reduce || i === cards.length - 1) { c.style.removeProperty('--sc'); c.style.removeProperty('--op'); return; }
      const next = cards[i + 1].getBoundingClientRect();
      const nextStick = 84 + (i + 1) * 20;
      const t = clamp((vh * .85 - next.top) / (vh * .85 - nextStick), 0, 1);
      c.style.setProperty('--sc', (1 - .06 * t).toFixed(4));
      c.style.setProperty('--op', (1 - .35 * t).toFixed(3));
    });
  }

  /* ---------- Parallax de postales ---------- */
  const posts = $$('.post');
  const postGrid = $('.post-grid');
  function updatePosts() {
    if (!postGrid) return;
    if (reduce || window.innerWidth < 768) { posts.forEach(p => p.style.transform = ''); return; }
    const r = postGrid.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) return;
    const off = r.top + r.height / 2 - vh / 2;
    posts.forEach(p => { p.style.transform = `translate3d(0,${(off * parseFloat(p.dataset.speed || 0)).toFixed(1)}px,0)`; });
  }

  /* ==========================================================
     Camino: avión que recorre la línea de vuelo
     ========================================================== */
  const camTrack = $('#camTrack'), camBase = $('#camBase'), camProg = $('#camProg'), camPlane = $('#camPlane'), camSvg = $('#camSvg');
  const stepEls = $$('.step');
  let camL = 0, stepYs = [];
  function buildCamino() {
    if (!camTrack || !camBase || reduce) return;
    const w = camTrack.clientWidth, h = camTrack.clientHeight, tr = camTrack.getBoundingClientRect();
    camSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const desk = window.innerWidth >= 900;
    stepYs = stepEls.map(s => { const r = s.getBoundingClientRect(); return r.top - tr.top + r.height / 2; });
    let d = '';
    if (!desk) {
      d = `M20 0 L20 ${h}`;
    } else {
      const A = 34, pts = [];
      for (let y = 0; y <= h; y += 6) {
        let x = w / 2;
        for (let k = 0; k < stepYs.length - 1; k++) {
          if (y >= stepYs[k] && y < stepYs[k + 1]) {
            const t = (y - stepYs[k]) / (stepYs[k + 1] - stepYs[k]);
            x = w / 2 + A * (k % 2 ? 1 : -1) * Math.sin(Math.PI * t);
          }
        }
        pts.push(`${x.toFixed(1)} ${y}`);
      }
      d = 'M' + pts.join(' L');
    }
    camBase.setAttribute('d', d); camProg.setAttribute('d', d);
    camL = camBase.getTotalLength();
    camProg.style.strokeDasharray = camL; camProg.style.strokeDashoffset = camL;
  }
  function updateCamino() {
    if (!camTrack || reduce || !camL) return;
    const r = camTrack.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) return;
    const p = clamp((vh * .6 - r.top) / r.height, 0, 1);
    const len = p * camL;
    const a = camBase.getPointAtLength(len);
    const b = camBase.getPointAtLength(Math.min(camL, len + 4));
    const c = camBase.getPointAtLength(Math.max(0, len - 4));
    const ang = Math.atan2(b.y - c.y, b.x - c.x) * 180 / Math.PI;
    camPlane.style.transform = `translate(${a.x.toFixed(1)}px,${a.y.toFixed(1)}px) rotate(${ang.toFixed(1)}deg)`;
    camProg.style.strokeDashoffset = (camL - len).toFixed(1);
    stepEls.forEach((s, i) => s.classList.toggle('lit', a.y >= stepYs[i] - 12));
  }

  /* ==========================================================
     Reel
     ========================================================== */
  const rail = $('#reelRail');
  function initReel() {
    if (!rail) return;
    const list = $$('.reel-card', rail), bar = $('#reelBar');
    // Videos: se cargan y reproducen solo cuando la tarjeta es visible
    list.forEach(card => {
      const v = $('video', card); if (!v) return;
      v.addEventListener('error', () => v.classList.add('is-off'));
      v.muted = true;
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(es => es.forEach(e => {
          if (e.isIntersecting && e.intersectionRatio > .55) {
            if (!v.getAttribute('src') && v.dataset.src) v.src = v.dataset.src;
            const pr = v.play(); if (pr && pr.catch) pr.catch(() => { });
          } else if (!v.paused) v.pause();
        }), { root: null, threshold: [0, .55, .8] }).observe(card);
      }
    });
    const upd = () => {
      const rr = rail.getBoundingClientRect(), mid = rr.left + rr.width / 2;
      list.forEach(c => {
        const cr = c.getBoundingClientRect();
        const t = clamp(Math.abs(cr.left + cr.width / 2 - mid) / (cr.width * 1.1), 0, 1);
        c.style.setProperty('--sc', (1 - .08 * t).toFixed(3));
        c.style.setProperty('--op', (1 - .3 * t).toFixed(3));
      });
      const max = rail.scrollWidth - rail.clientWidth;
      if (bar) bar.style.transform = `scaleX(${clamp(max > 0 ? rail.scrollLeft / max : 1, 0.06, 1).toFixed(3)})`;
    };
    let tk = false;
    rail.addEventListener('scroll', () => { if (!tk) { tk = true; requestAnimationFrame(() => { tk = false; upd(); }); } }, { passive: true });
    window.addEventListener('resize', upd);
    upd(); setTimeout(upd, 800);
    const step = dir => { const w = list[0].getBoundingClientRect().width + 16; rail.scrollBy({ left: dir * w, behavior: reduce ? 'auto' : 'smooth' }); };
    $('#reelPrev').addEventListener('click', () => step(-1));
    $('#reelNext').addEventListener('click', () => step(1));
    // Arrastre con ratón
    let down = false, sx = 0, sl = 0;
    rail.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse') return;
      down = true; sx = e.clientX; sl = rail.scrollLeft; rail.classList.add('drag'); rail.setPointerCapture(e.pointerId);
    });
    rail.addEventListener('pointermove', e => { if (down) rail.scrollLeft = sl - (e.clientX - sx); });
    const end = e => { if (!down) return; down = false; rail.classList.remove('drag'); try { rail.releasePointerCapture(e.pointerId); } catch (_) { } };
    rail.addEventListener('pointerup', end); rail.addEventListener('pointercancel', end);
  }

  /* ==========================================================
     Preguntas: altura animada
     ========================================================== */
  function initFaq() {
    $$('details').forEach(d => {
      const s = $('summary', d), c = $('.ans', d); if (!s || !c) return;
      s.addEventListener('click', e => {
        if (reduce) return;
        e.preventDefault();
        if (d.open) {
          const h = c.offsetHeight;
          const a = c.animate([{ height: h + 'px' }, { height: '0px' }], { duration: 350, easing: 'cubic-bezier(.2,.75,.2,1)' });
          a.onfinish = () => { d.open = false; };
        } else {
          d.open = true;
          const h = c.offsetHeight;
          c.animate([{ height: '0px' }, { height: h + 'px' }], { duration: 420, easing: 'cubic-bezier(.2,.75,.2,1)' });
        }
      });
    });
  }

  /* ==========================================================
     Precio: calculadora y pase de abordar
     ========================================================== */
  function initPrecio() {
    const out = $('#nOut'), minus = $('#nMinus'), plus = $('#nPlus'), cta = $('#bpCta'), bp = $('#bp');
    if (!out) return;
    let n = 1;
    const fmt = v => v.toLocaleString('es-MX');
    const upd = () => {
      out.textContent = n;
      roll($('#rApart'), fmt(5500 * n)); roll($('#rTotal'), fmt(39900 * n)); roll($('#rSaldo'), fmt(34400 * n));
      if (cta && WHATSAPP_NUMERO) {
        const text = `Hola, quiero apartar mi lugar para Dubái y Abu Dabi (16–23 de marzo de 2027) para ${n} persona(s). ¿Cómo hago el apartado de $5,500 MXN por persona?`;
        cta.href = waUrl(text); cta.target = '_blank'; cta.rel = 'noopener';
      }
    };
    minus.addEventListener('click', () => { n = Math.max(1, n - 1); upd(); });
    plus.addEventListener('click', () => { n = Math.min(10, n + 1); upd(); });
    upd();
    const notch = () => { const pf = $('.perf', bp); if (pf) bp.style.setProperty('--notch', pf.offsetTop + 'px'); };
    notch(); window.addEventListener('resize', notch);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(notch);
    tilt(bp, null, 7, true);
  }

  /* ==========================================================
     Formulario → WhatsApp
     ========================================================== */
  function initForm() {
    const f = $('#form'); if (!f) return;
    const name = $('#f-nombre'), err = $('#e-nombre');
    name.addEventListener('input', () => { err.textContent = ''; name.parentElement.classList.remove('bad'); name.removeAttribute('aria-invalid'); });
    f.addEventListener('submit', e => {
      e.preventDefault();
      const nombre = name.value.trim();
      if (nombre.length < 2) {
        err.textContent = 'Escribe tu nombre para poder responderte.';
        name.parentElement.classList.add('bad'); name.setAttribute('aria-invalid', 'true'); name.focus();
        return;
      }
      if (!WHATSAPP_NUMERO) return;
      const n = $('#f-n').value, msg = $('#f-msg').value.trim();
      const text = `Hola, soy ${nombre}. Quiero apartar mi lugar para el viaje a Dubái y Abu Dabi (16–23 de marzo de 2027). Viajaríamos ${n}. ${msg}`.trim();
      window.open(waUrl(text), '_blank', 'noopener');
    });
  }

  /* ==========================================================
     Visor de postales (FLIP)
     ========================================================== */
  function initViewer() {
    const wraps = $$('.post .clip-wrap'); if (!wraps.length) return;
    const V = $('#viewer'), img = $('#vImg'), cap = $('#vCap'), closeB = $('#vClose'), prev = $('#vPrev'), next = $('#vNext');
    const data = wraps.map(w => { const im = $('img', w); return { src: im.getAttribute('src'), alt: im.alt, ar: im.width / im.height, pos: im.style.objectPosition, cap: $('figcaption', w.parentElement).textContent }; });
    let cur = 0, opener = null, isOpen = false;
    const target = i => {
      const d = data[i], ar = d.ar;
      let h = Math.min(vh * .78, (vw * .9) / ar), w = h * ar;
      return { w, h, l: (vw - w) / 2, t: (vh - h) / 2 - 14 };
    };
    const place = (i, anim, from) => {
      const d = data[i], t = target(i);
      img.src = d.src; img.alt = d.alt; img.style.objectPosition = d.pos; cap.textContent = d.cap;
      const to = { left: t.l + 'px', top: t.t + 'px', width: t.w + 'px', height: t.h + 'px', borderRadius: '22px' };
      Object.assign(img.style, to);
      if (anim && from && !reduce) {
        img.animate([
          { left: from.left + 'px', top: from.top + 'px', width: from.width + 'px', height: from.height + 'px', borderRadius: '28px' },
          { left: to.left, top: to.top, width: to.width, height: to.height, borderRadius: '22px' }
        ], { duration: 650, easing: 'cubic-bezier(.2,.75,.2,1)' });
      } else if (anim && !reduce) {
        img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
      }
    };
    const open = (i) => {
      opener = document.activeElement; cur = i; isOpen = true;
      V.classList.add('open'); V.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
      place(i, true, wraps[i].getBoundingClientRect());
      closeB.focus();
    };
    const close = () => {
      if (!isOpen) return; isOpen = false;
      const r = wraps[cur].getBoundingClientRect();
      const done = () => { V.classList.remove('open'); V.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; if (opener && opener.focus) opener.focus(); };
      if (!reduce && r.bottom > 0 && r.top < vh) {
        const t = target(cur);
        const a = img.animate([
          { left: t.l + 'px', top: t.t + 'px', width: t.w + 'px', height: t.h + 'px' },
          { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' }
        ], { duration: 480, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'forwards' });
        a.onfinish = () => { done(); a.cancel(); };
      } else done();
    };
    const go = d => { cur = (cur + d + data.length) % data.length; place(cur, true, null); };
    wraps.forEach((w, i) => {
      w.addEventListener('click', () => open(i));
      w.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); } });
    });
    closeB.addEventListener('click', close);
    prev.addEventListener('click', () => go(-1)); next.addEventListener('click', () => go(1));
    V.addEventListener('click', e => { if (e.target === V) close(); });
    document.addEventListener('keydown', e => {
      if (!isOpen) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'Tab') {
        const f = [closeB, prev, next], i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
    window.addEventListener('resize', () => { if (isOpen) place(cur, false, null); });
  }

  /* ==========================================================
     Cursor personalizado y botones magnéticos
     ========================================================== */
  const cur = { x: -100, y: -100, tx: -100, ty: -100, el: null };
  function initCursor() {
    if (!fine || reduce) return;
    const c = document.createElement('div'); c.className = 'cursor'; c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c); cur.el = c;
    window.addEventListener('pointermove', e => {
      cur.tx = e.clientX; cur.ty = e.clientY; c.classList.add('vis');
      ptr.x = e.clientX; ptr.y = e.clientY - (hero ? hero.getBoundingClientRect().top : 0);
      ptr.nx = (e.clientX / vw - .5) * 2; ptr.ny = (e.clientY / vh - .5) * 2;
    }, { passive: true });
    document.addEventListener('pointerover', e => {
      const t = e.target.closest ? e.target.closest('[data-cursor]') : null;
      if (t) { c.textContent = t.dataset.cursor; c.classList.add('lbl'); c.classList.remove('big'); return; }
      c.textContent = ''; c.classList.remove('lbl');
      c.classList.toggle('big', !!(e.target.closest && e.target.closest('a,button,summary,input,select,textarea,[role="button"]')));
    });
    document.addEventListener('pointerleave', () => c.classList.remove('vis'));
    // Botones magnéticos
    $$('.btn').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        const dx = clamp((e.clientX - (r.left + r.width / 2)) / r.width * 16, -8, 8);
        const dy = clamp((e.clientY - (r.top + r.height / 2)) / r.height * 16, -8, 8);
        b.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
      });
      b.addEventListener('pointerleave', () => { b.style.translate = ''; });
    });
  }

  /* ==========================================================
     Hero: parallax por capas, scroll y puntero
     ========================================================== */
  const layers = $$('.sky-layer');
  const heroInner = $('#heroInner'), sunWrap = $('#sunWrap');
  function updateHero() {
    if (!hero) return;
    if (sy > vh * 1.3) { heroVisible = false; return; }
    heroVisible = true;
    const p = clamp(sy / vh, 0, 1);
    if (heroInner && !reduce) {
      heroInner.style.transform = `translate3d(0,${(-.35 * sy).toFixed(1)}px,0)`;
      heroInner.style.opacity = String(clamp(1 - sy / (vh * .8), 0, 1).toFixed(3));
    }
    if (sunWrap && !reduce) sunWrap.style.transform = `scale(${(1 + .4 * p).toFixed(3)})`;
  }
  function updateLayers() {
    if (!heroVisible || reduce) return;
    ptr.sx = lerp(ptr.sx, ptr.nx, .06); ptr.sy = lerp(ptr.sy, ptr.ny, .06);
    layers.forEach(l => {
      const d = +l.dataset.depth, f = +l.dataset.sy;
      l.style.transform = `translate3d(${(-ptr.sx * d).toFixed(1)}px,${(sy * f - ptr.sy * d * .3).toFixed(1)}px,0)`;
    });
  }

  /* ---------- Contacto: sol que se pone ---------- */
  const coSun = $('#coSun'), coSec = $('#reservar');
  function updateCo() {
    if (!coSun || reduce) return;
    const r = coSec.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return;
    const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
    coSun.style.transform = `translate3d(0,${((p - .4) * 160).toFixed(1)}px,0)`;
  }

  /* ==========================================================
     Motor principal
     ========================================================== */
  let dirty = true, lastT = performance.now(), lastY = window.scrollY, sweepQueued = false;
  function onScrollWork() {
    const doc = root.scrollHeight - vh;
    if (prog) prog.style.transform = `scaleX(${doc > 0 ? clamp(sy / doc, 0, 1).toFixed(4) : 0})`;
    updateHeader(); updateHero(); updateManifesto(); updatePin(); updateStack(); updatePosts(); updateCamino(); updateCo();
    if (mqSec) { const r = mqSec.getBoundingClientRect(); mqVisible = r.bottom > 0 && r.top < vh; }
  }
  function frame(t) {
    const dt = Math.min(.05, (t - lastT) / 1000 || .016); lastT = t;
    sy = window.scrollY;
    const dy = sy - lastY; lastY = sy;
    if (dy !== 0 || dirty) { onScrollWork(); dirty = false; }
    updateMarquee(dt, dy);
    if (!reduce) {
      updateLayers();
      if (heroVisible && ctx) drawCanvas(t, dt);
      if (cur.el) {
        cur.x = lerp(cur.x, cur.tx, .2); cur.y = lerp(cur.y, cur.ty, .2);
        cur.el.style.transform = `translate3d(${cur.x.toFixed(1)}px,${cur.y.toFixed(1)}px,0)`;
      }
    }
    requestAnimationFrame(frame);
  }
  function queueSweep() {
    if (sweepQueued) return; sweepQueued = true;
    requestAnimationFrame(() => { sweepQueued = false; sweep(); });
  }
  function onResize() {
    vw = root.clientWidth; vh = window.innerHeight;
    setPinMode(); sizeCanvas(); buildCamino();
    dirty = true; queueSweep();
  }

  /* ==========================================================
     Arranque
     ========================================================== */
  function init() {
    initWhatsApp();
    initLoader();
    $$('[data-palm]').forEach(buildPalm);
    buildTicks(); buildWindows();
    initWatchers();
    initMenu(); initRotator(); initCountdown(); initMarquee(); initManifesto(); initMosque();
    initReel(); initFaq(); initPrecio(); initForm(); initViewer(); initCursor();
    tilt($('#pass'), hero, 8);
    tilt($('#astro .astro-scene'), $('#astro'), 12);
    $$('.cf-card').forEach(c => tilt(c, null, 8));
    setPinMode(); sizeCanvas();
    // pasos del camino: sin avión, todo encendido; con JS se apagan y se encienden según el avance
    if (!reduce) stepEls.forEach(s => s.classList.remove('lit'));
    buildCamino();
    if (hero) {
      hero.addEventListener('pointermove', e => { if (!fine) return; }, { passive: true });
    }
    window.addEventListener('scroll', () => { dirty = true; queueSweep(); }, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('load', () => {
      onResize();
      setTimeout(() => { buildCamino(); sweep(); dirty = true; }, 600);
      setTimeout(sweep, 2000);
      setTimeout(sweep, 4000);
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { buildCamino(); dirty = true; });
    sweep(); onScrollWork();
    requestAnimationFrame(frame);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
