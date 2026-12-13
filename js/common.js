/* Shared engine: live reels (video or generated animation), reveal, tilt, cursor glow */
(function () {
  const TAU = Math.PI * 2;
  const COARSE = matchMedia('(pointer:coarse)').matches, MOBILE = COARSE || innerWidth < 820;
  window.PERF = { mobile: MOBILE, coarse: COARSE, dpr: Math.min(devicePixelRatio || 1, MOBILE ? 1.25 : 1.75) };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const hex = (h, a = 1) => { h = h.replace('#', ''); const n = parseInt(h.length === 3 ? h.replace(/./g, c => c + c) : h, 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };

  const LIQUID = ['{% comment %} Austin K. — product card {% endcomment %}', '<div class="product-card" data-id="{{ product.id }}">', '  {% for media in product.media limit: 2 %}', '    {{ media | image_url: width: 900 | image_tag }}', '  {% endfor %}', '  <h3>{{ product.title }}</h3>', '  {% if product.compare_at_price > product.price %}', '    <s>{{ product.compare_at_price | money }}</s>', '  {% endif %}', '  <b>{{ product.price | money }}</b>', '  <button @click="addToCart({{ product.id }})">Add</button>', '</div>'];
  const PROMPTS = ['cinematic drone shot over neon city, rain, 35mm', 'luxury watch rotating on black marble, golden light', 'anime hero ignites aura, slow motion, 4k', 'product ad: sneaker explodes into particles'];

  const scenes = {
    browser(c, t, W, H, col) {
      c.fillStyle = '#0b0b12'; c.fillRect(0, 0, W, H);
      const pad = W * .04, top = H * .12;
      const view = H - top;
      const total = 1500, off = (t * 70) % total;
      c.save(); c.beginPath(); c.rect(0, top, W, view); c.clip();
      for (let k = 0; k < 2; k++) {
        const oy = top - off + k * total;
        // hero
        const g = c.createLinearGradient(0, oy, W, oy + 320);
        g.addColorStop(0, hex(col, .9)); g.addColorStop(1, '#14141f');
        c.fillStyle = g; rr(c, pad, oy + 10, W - pad * 2, 320, 16); c.fill();
        c.fillStyle = '#fff'; rr(c, pad * 2, oy + 90, W * .4, 20, 8); c.fill();
        c.globalAlpha = .6; rr(c, pad * 2, oy + 130, W * .3, 12, 6); c.fill(); c.globalAlpha = 1;
        c.fillStyle = hex('#ffffff', .95); rr(c, pad * 2, oy + 180, 110, 34, 17); c.fill();
        c.fillStyle = hex(col, .6); c.beginPath(); c.arc(W * .72, oy + 170, 90 + Math.sin(t * 2) * 8, 0, TAU); c.fill();
        c.fillStyle = hex('#fff', .15); c.beginPath(); c.arc(W * .72 + 20, oy + 150, 55, 0, TAU); c.fill();
        // cards
        const cw = (W - pad * 2 - 40) / 3;
        for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++) {
          const x = pad + i * (cw + 20), y = oy + 370 + r * 360;
          c.fillStyle = '#171722'; rr(c, x, y, cw, 330, 14); c.fill();
          c.fillStyle = hex(col, .25 + rnd(r * 3 + i) * .4); rr(c, x + 10, y + 10, cw - 20, 200, 10); c.fill();
          c.fillStyle = '#ffffff55'; rr(c, x + 14, y + 230, cw * .6, 12, 6); c.fill();
          c.fillStyle = hex(col, .9); rr(c, x + 14, y + 262, cw * .3, 22, 11); c.fill();
        }
      }
      c.restore();
      // chrome
      c.fillStyle = '#12121c'; c.fillRect(0, 0, W, top);
      ['#ff5f57', '#febc2e', '#28c840'].forEach((k, i) => { c.fillStyle = k; c.beginPath(); c.arc(pad + i * 16, top / 2, 4.5, 0, TAU); c.fill(); });
      c.fillStyle = '#1e1e2c'; rr(c, W * .2, top * .22, W * .6, top * .56, 8); c.fill();
      c.fillStyle = hex(col, 1); c.beginPath(); c.arc(W * .22, top / 2, 3.5, 0, TAU); c.fill();
      // cursor
      const cx = W * (.55 + Math.sin(t * .9) * .22), cy = H * (.55 + Math.cos(t * 1.3) * .2);
      c.fillStyle = '#fff'; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + 12, cy + 16); c.lineTo(cx + 5, cy + 16); c.lineTo(cx, cy + 22); c.fill();
    },
    phone(c, t, W, H, col) {
      c.fillStyle = '#07070d'; c.fillRect(0, 0, W, H);
      const pw = H * .46, ph = H * .9, x = (W - pw) / 2, y = (H - ph) / 2 + Math.sin(t) * 5;
      c.fillStyle = hex(col, .16); c.beginPath(); c.arc(W / 2, H / 2, H * .5, 0, TAU); c.fill();
      c.fillStyle = '#16161f'; rr(c, x, y, pw, ph, 26); c.fill();
      c.fillStyle = '#0a0a12'; rr(c, x + 6, y + 6, pw - 12, ph - 12, 21); c.fill();
      c.save(); rr(c, x + 6, y + 6, pw - 12, ph - 12, 21); c.clip();
      const g = c.createLinearGradient(0, y, 0, y + ph * .38); g.addColorStop(0, hex(col, .9)); g.addColorStop(1, '#0a0a12');
      c.fillStyle = g; c.fillRect(x, y, pw, ph * .4);
      c.fillStyle = '#fff'; rr(c, x + 20, y + 40, pw * .45, 12, 6); c.fill();
      c.fillStyle = '#fff8'; rr(c, x + 20, y + 62, pw * .3, 8, 4); c.fill();
      const off = (t * 40) % 74;
      for (let i = -1; i < 7; i++) {
        const yy = y + ph * .34 + i * 74 - off + 74;
        if (yy < y + ph * .3 || yy > y + ph - 80) continue;
        c.fillStyle = '#171722'; rr(c, x + 14, yy, pw - 28, 62, 14); c.fill();
        c.fillStyle = hex(col, .3 + rnd(i + Math.floor(t * .5 + off / 74)) * .5); rr(c, x + 22, yy + 9, 44, 44, 12); c.fill();
        c.fillStyle = '#ffffff88'; rr(c, x + 76, yy + 16, pw * .4, 9, 4); c.fill();
        c.fillStyle = '#ffffff33'; rr(c, x + 76, yy + 34, pw * .28, 7, 3); c.fill();
      }
      c.fillStyle = '#0d0d16'; c.fillRect(x, y + ph - 70, pw, 70);
      for (let i = 0; i < 4; i++) { c.fillStyle = i === Math.floor(t) % 4 ? col : '#444'; c.beginPath(); c.arc(x + pw * (.14 + i * .24), y + ph - 38, 7, 0, TAU); c.fill(); }
      c.fillStyle = col; c.beginPath(); c.arc(x + pw - 36, y + ph * .3 + 20, 22 + Math.sin(t * 3) * 2, 0, TAU); c.fill();
      c.restore();
    },
    code(c, t, W, H, col) {
      c.fillStyle = '#0a0d14'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#10151f'; c.fillRect(0, 0, W, 30);
      ['#ff5f57', '#febc2e', '#28c840'].forEach((k, i) => { c.fillStyle = k; c.beginPath(); c.arc(16 + i * 16, 15, 4.5, 0, TAU); c.fill(); });
      c.fillStyle = '#8b94a8'; c.font = '11px JetBrains Mono, monospace'; c.fillText('sections/product-card.liquid', W * .3, 19);
      const fs = Math.max(11, Math.min(15, W / 42)); c.font = `${fs}px JetBrains Mono, monospace`;
      const chars = Math.floor(t * 28) % 520; let n = 0;
      for (let i = 0; i < LIQUID.length; i++) {
        const line = LIQUID[i], y = 56 + i * (fs + 7);
        c.fillStyle = '#3c4458'; c.fillText(String(i + 1).padStart(2, ' '), 14, y);
        const take = Math.max(0, Math.min(line.length, chars - n)); n += line.length;
        const s = line.slice(0, take);
        const parts = s.split(/(\{\{.*?\}\}|\{%.*?%\}|<\/?[a-z0-9]+|"[^"]*")/g); let x = 44;
        parts.forEach(p => { c.fillStyle = /^\{\{/.test(p) ? col : /^\{%/.test(p) ? '#ff79c6' : /^<\/?/.test(p) ? '#7dd3fc' : /^"/.test(p) ? '#a3e635' : '#c9d1e0'; c.fillText(p, x, y); x += c.measureText(p).width; });
        if (take < line.length || (take === line.length && chars - n < 6 && chars - n > -6)) { if (Math.floor(t * 3) % 2) { c.fillStyle = col; c.fillRect(x + 1, y - fs + 2, 7, fs); } break; }
      }
    },
    ai(c, t, W, H, col) {
      const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#05050c'); g.addColorStop(1, hex(col, .35)); c.fillStyle = g; c.fillRect(0, 0, W, H);
      for (let k = 0; k < 7; k++) {
        c.beginPath();
        for (let x = 0; x <= W; x += 8) { const y = H * .45 + Math.sin(x * .012 + t * (.6 + k * .1) + k) * H * .13 + Math.sin(x * .03 - t * .8 + k * 2) * H * .05 + (k - 3) * H * .045; x ? c.lineTo(x, y) : c.moveTo(x, y); }
        c.strokeStyle = hex(['#46e6ff', col, '#ff4fa3', '#e8c26a'][k % 4], .55); c.lineWidth = 2.2; c.shadowColor = col; c.shadowBlur = 14; c.stroke();
      }
      c.shadowBlur = 0;
      for (let i = 0; i < 40; i++) { c.fillStyle = hex('#fff', .15 + rnd(i) * .5); c.beginPath(); c.arc(((rnd(i + 3) * W + t * (10 + rnd(i) * 30)) % W), rnd(i + 9) * H * .7, 1 + rnd(i + 2) * 1.8, 0, TAU); c.fill(); }
      // glitch bar
      if (Math.floor(t * 4) % 11 === 0) { c.fillStyle = hex(col, .25); c.fillRect(0, rnd(Math.floor(t * 9)) * H, W, 6); }
      // prompt + timeline
      const p = PROMPTS[Math.floor(t / 4) % PROMPTS.length], shown = p.slice(0, Math.floor((t % 4) * 14));
      c.fillStyle = '#000a'; rr(c, W * .05, H * .06, W * .9, 30, 10); c.fill();
      c.font = `${Math.max(10, W / 52)}px JetBrains Mono, monospace`; c.fillStyle = col; c.fillText('PROMPT ›', W * .07, H * .06 + 20); c.fillStyle = '#fff'; c.fillText(shown + (Math.floor(t * 3) % 2 ? '▌' : ''), W * .07 + c.measureText('PROMPT › ').width, H * .06 + 20);
      c.fillStyle = '#ffffff22'; rr(c, W * .05, H * .9, W * .9, 6, 3); c.fill();
      c.fillStyle = col; rr(c, W * .05, H * .9, W * .9 * ((t % 4) / 4), 6, 3); c.fill();
      c.fillStyle = '#fff'; c.font = `${Math.max(9, W / 60)}px JetBrains Mono, monospace`; c.fillText('AI VIDEO · ' + String(Math.floor(t * 24) % 96).padStart(2, '0') + ' / 96 fr', W * .05, H * .88);
    },
    game(c, t, W, H, col) {
      const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#0b1230'); sky.addColorStop(1, hex(col, .55)); c.fillStyle = sky; c.fillRect(0, 0, W, H);
      c.fillStyle = hex('#fff', .9); c.beginPath(); c.arc(W * .8, H * .2, H * .07, 0, TAU); c.fill();
      for (let l = 0; l < 3; l++) {
        const s = 12 + l * 22, sp = 20 + l * 50;
        c.fillStyle = hex(col, .15 + l * .2);
        for (let x = -s; x < W + s; x += s) { const hh = H * (.25 + rnd(Math.floor((x + t * sp) / s) + l * 50) * .22 + l * .05); const xx = x - ((t * sp) % s); c.fillRect(xx, H - hh, s + 1, hh); }
      }
      const px = W * .3, ground = H * .78, bounce = Math.abs(Math.sin(t * 3)) * H * .22;
      c.fillStyle = '#000a'; c.fillRect(px - 4, ground + 8, 36, 6);
      c.fillStyle = '#fff'; c.fillRect(px, ground - bounce - 30, 28, 30); c.fillStyle = col; c.fillRect(px + 14, ground - bounce - 22, 8, 8); c.fillRect(px, ground - bounce - 30, 28, 8);
      for (let i = 0; i < 3; i++) { const ox = ((W + 200 - (t * 140 + i * 280)) % (W + 200)); c.fillStyle = '#ff4fa3'; c.fillRect(ox, ground - 24, 24, 24); }
      c.fillStyle = '#fff'; c.font = `bold ${Math.max(12, W / 40)}px JetBrains Mono, monospace`; c.fillText('SCORE ' + String(Math.floor(t * 37)).padStart(5, '0'), 16, 28);
    },
    room(c, t, W, H, col) {
      const cx = W / 2 + Math.sin(t * .6) * W * .08, cy = H / 2, bw = W * .42, bh = H * .4;
      c.fillStyle = '#08080d'; c.fillRect(0, 0, W, H);
      const wallG = c.createLinearGradient(0, 0, W, 0); wallG.addColorStop(0, '#1a1a24'); wallG.addColorStop(.5, '#2a2a3a'); wallG.addColorStop(1, '#1a1a24');
      c.fillStyle = wallG; c.fillRect(cx - bw, cy - bh, bw * 2, bh * 2);
      c.fillStyle = '#16161e'; c.beginPath(); c.moveTo(0, 0); c.lineTo(W, 0); c.lineTo(cx + bw, cy - bh); c.lineTo(cx - bw, cy - bh); c.fill();
      c.fillStyle = hex(col, .12); c.beginPath(); c.moveTo(0, H); c.lineTo(W, H); c.lineTo(cx + bw, cy + bh); c.lineTo(cx - bw, cy + bh); c.fill();
      c.fillStyle = '#101018'; c.beginPath(); c.moveTo(0, 0); c.lineTo(cx - bw, cy - bh); c.lineTo(cx - bw, cy + bh); c.lineTo(0, H); c.fill();
      c.beginPath(); c.moveTo(W, 0); c.lineTo(cx + bw, cy - bh); c.lineTo(cx + bw, cy + bh); c.lineTo(W, H); c.fill();
      c.fillStyle = hex(col, .8); c.shadowColor = col; c.shadowBlur = 25; c.fillRect(cx - bw * .5, cy - bh * .72, bw, 5); c.shadowBlur = 0;
      c.fillStyle = hex(col, .55); rr(c, cx - bw * .55, cy + bh * .18, bw * 1.1, bh * .42, 10); c.fill();
      c.fillStyle = hex(col, .85); rr(c, cx - bw * .55, cy + bh * .0, bw * 1.1, bh * .26, 10); c.fill();
      c.fillStyle = '#fff3'; c.fillRect(cx - bw * .2, cy - bh * .4, bw * .4, bh * .4);
      c.fillStyle = '#fff'; c.font = '600 11px JetBrains Mono, monospace'; c.fillText('360° WALKTHROUGH', 16, H - 16);
    },
    bike(c, t, W, H, col) { scenes.game(c, t, W, H, col); },
    world(c, t, W, H, col) { scenes.game(c, t, W, H, col); }
  };

  const ROOT = (() => { const s = [...document.scripts].find(x => /js\/common\.js/.test(x.src)); return s ? new URL('..', s.src).href : ''; })();
  const reels = [];
  function mount(el, o = {}) {
    const type = o.type || 'browser', col = o.color || '#e8c26a';
    el.classList.add('reel');
    el.innerHTML = '';
    const cv = document.createElement('canvas'); el.appendChild(cv);
    const live = document.createElement('span'); live.className = 'live'; live.textContent = o.badge || 'LIVE'; el.appendChild(live);
    if (o.tag) { const tg = document.createElement('span'); tg.className = 'tag'; tg.textContent = o.tag; el.appendChild(tg); }
    const r = { el, cv, ctx: cv.getContext('2d'), type, col, seed: Math.random() * 20, visible: false, w: 0, h: 0 };
    // videos load lazily (only when the reel is on screen) and pause when it leaves, so many reels never decode at once
    if (o.video) r.src = /^(https?:|\/)/.test(o.video) ? o.video : ROOT + o.video;
    reels.push(r); io.observe(el); ro.observe(el); el._reel = r; return r;
  }
  function startVideo(r) {
    if (r.video) { r.video.play().catch(() => { }); return; }
    if (!r.src || r.tried) return; r.tried = true;
    const v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'metadata'; v.src = r.src;
    v.onloadeddata = () => { r.video = v; r.cv.style.display = 'none'; r.el.appendChild(v); if (r.visible) v.play().catch(() => { }); };
  }
  const io = new IntersectionObserver(es => es.forEach(e => { const r = e.target._reel; if (!r) return; r.visible = e.isIntersecting; if (r.visible) startVideo(r); else if (r.video) r.video.pause(); }), { rootMargin: '80px' });
  const DPR = Math.min(devicePixelRatio || 1, MOBILE ? 1 : 1.25);
  const ro = new ResizeObserver(es => es.forEach(e => { const r = e.target._reel; if (!r) return; const b = e.contentRect; r.w = r.cv.width = Math.max(2, Math.round(b.width * DPR)); r.h = r.cv.height = Math.max(2, Math.round(b.height * DPR)); }));
  let last = 0;
  function loop(ms) {
    requestAnimationFrame(loop);
    if (document.hidden || ms - last < (MOBILE ? 55 : 33)) return; last = ms;   // ~18fps on phones, ~30fps on desktop: plenty for these loops
    const t = ms / 1000;
    for (const r of reels) { if (!r.visible || r.cv.style.display === 'none' || r.w < 4) continue; try { r.ctx.save(); (scenes[r.type] || scenes.browser)(r.ctx, t + r.seed, r.w, r.h, r.col); r.ctx.restore(); } catch (e) { } }
  }
  requestAnimationFrame(loop);
  function snapshot(type, col, w, h, t) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; (scenes[type] || scenes.browser)(cv.getContext('2d'), t || 2, w, h, col); return cv; }

  // reveal
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: .12 });
  function reveal(root = document) { root.querySelectorAll('.rv:not(.in)').forEach(el => rio.observe(el)); }

  // 3D tilt
  function tilt(root = document) {
    if (COARSE) return;   // no hover tilt on touch screens
    root.querySelectorAll('[data-tilt]').forEach(el => {
      if (el._t) return; el._t = 1;
      // links are never transformed themselves (a moving link can swallow the click); tilt an inner wrapper instead
      let mv = el;
      if (el.tagName === 'A') { mv = document.createElement('span'); mv.style.cssText = 'display:block;transition:transform .25s;will-change:transform'; while (el.firstChild) mv.appendChild(el.firstChild); el.appendChild(mv); }
      el.addEventListener('pointermove', e => { const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5; mv.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`; });
      el.addEventListener('pointerleave', () => { mv.style.transform = ''; });
    });
  }
  // cursor glow
  if (!COARSE) {
    const gl = document.createElement('div'); gl.id = 'glow'; document.addEventListener('DOMContentLoaded', () => document.body.appendChild(gl));
    let gx = 0, gy = 0, gp = false; addEventListener('pointermove', e => { gx = e.clientX; gy = e.clientY; if (!gp) { gp = true; requestAnimationFrame(() => { gp = false; gl.style.transform = `translate(${gx - 210}px,${gy - 210}px)`; }); } }, { passive: true });
  }

  // one shared navigation bar + footer on every inner page, so all pages link to each other
  const NAV = [['Home', 'index.html'], ['Websites', 'web/index.html'], ['Interiors', 'interiors/index.html'], ['Apps & Code', 'dev/index.html'], ['Game Worlds', 'worlds/index.html'], ['Play', 'games/index.html'], ['Agency', 'agency/index.html'], ['Contact', 'index.html#contact']];
  function backbar(label, platform) {
    const here = new URL(location.pathname.endsWith('/') ? location.pathname + 'index.html' : location.pathname, location.origin).href.replace(/.html$/, '');
    const d = document.createElement('nav'); d.className = 'backbar'; d.setAttribute('aria-label', 'Site');
    d.innerHTML = `<a class="bb-logo" href="${ROOT}index.html"><i>AK</i><span>Austin K.</span></a>
      <div class="bb-links">${NAV.map(n => `<a href="${ROOT}${n[1]}"${n[0] !== 'Contact' && here === new URL(ROOT + n[1].replace(/#.*/, ''), location.href).href.replace(/.html$/, '') ? ' class="on"' : ''}>${n[0]}</a>`).join('')}</div>
      <a class="bb-cta" href="${AK.whatsapp}" target="_blank" rel="noopener">Hire me</a>
      <button class="bb-menu" aria-label="Menu" aria-expanded="false">Menu</button>`;
    document.body.prepend(d);
    d.querySelector('.bb-menu').onclick = function () { d.classList.toggle('open'); this.setAttribute('aria-expanded', d.classList.contains('open')); this.textContent = d.classList.contains('open') ? 'Close' : 'Menu'; };
    if (!document.body.dataset.nofooter) document.addEventListener('DOMContentLoaded', siteFooter);
  }
  function siteFooter() {
    if (document.querySelector('.site-foot')) return;
    const f = document.createElement('footer'); f.className = 'site-foot';
    f.innerHTML = `<div class="wrap sf-grid">
      <div><a class="bb-logo" href="${ROOT}index.html"><i>AK</i><span>Austin K.</span></a><p>Websites, stores, 3D interiors, apps, games and AI video. Based in Lagos, Nigeria — working worldwide.</p></div>
      <div><b>Portfolio</b>${NAV.slice(1, 5).map(n => `<a href="${ROOT}${n[1]}">${n[0]}</a>`).join('')}</div>
      <div><b>Studio</b><a href="${ROOT}index.html#services">Services</a><a href="${ROOT}index.html#reviews">Reviews</a><a href="${ROOT}agency/index.html">Agency</a><a href="${ROOT}index.html#contact">Contact</a></div>
      <div><b>Hire me</b><a href="${AK.fiverr}" target="_blank" rel="noopener">Fiverr ↗</a><a href="${AK.upwork}" target="_blank" rel="noopener">Upwork ↗</a><a href="${AK.whatsapp}" target="_blank" rel="noopener">WhatsApp ↗</a>${AK.github ? `<a href="https://github.com/${AK.github}" target="_blank" rel="noopener">GitHub ↗</a>` : ''}<a href="mailto:${AK.email}">${AK.email}</a></div>
    </div><div class="wrap sf-bottom">© 2026 Austin K. · ${AK.location}</div>`;
    document.body.appendChild(f);
  }

  // a still screenshot in the same frame as a reel: far lighter than an animated canvas
  function image(el, src, o = {}) {
    el.classList.add('reel'); el.innerHTML = '';
    const im = document.createElement('img'); im.src = /^https?:/.test(src) || src.startsWith('/') ? src : ROOT + src; im.alt = o.alt || ''; im.loading = 'lazy'; im.decoding = 'async';
    im.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top';
    el.appendChild(im);
    if (o.tag) { const tg = document.createElement('span'); tg.className = 'tag'; tg.textContent = o.tag; el.appendChild(tg); }
  }
  window.Reel = { mount, image, snapshot, scenes };
  window.UI = { reveal, tilt, backbar, siteFooter, hex, rnd, ROOT };
  document.addEventListener('DOMContentLoaded', () => { reveal(); tilt(); });
  // Christmas theme (the file itself decides whether it is the season)
  const xm = document.createElement('script'); xm.src = ROOT + 'js/xmas.js?v=1213'; document.head.appendChild(xm);
})();
