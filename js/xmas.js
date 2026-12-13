/* Christmas theme: snow, lights, Santa caps and a countdown.
   Shows from 1 December to 5 January, then switches itself off. Add ?xmas=1 to preview, ?xmas=0 to hide. */
(function () {
  const q = new URLSearchParams(location.search).get('xmas');
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Africa/Lagos' }));
  const season = now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 5);
  if (q === '0' || (!season && q !== '1')) return;
  // the client-style demo sites and the walk-in rooms keep their own look
  if (/\/(web\/(site|car|bike|anim3d)|interiors\/room)(\.html)?$/.test(location.pathname)) return;

  const CAP = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 80'><path d='M14 64C16 34 36 6 62 8c18 2 28 16 30 34-8-10-15-12-21-9 7 8 11 19 12 31z' fill='#d62b34'/><path d='M54 10c18 0 31 10 36 28' stroke='#a51c24' stroke-width='5' fill='none' stroke-linecap='round'/><circle cx='91' cy='47' r='9' fill='#fff'/><rect x='6' y='58' width='86' height='19' rx='9.5' fill='#fff'/></svg>";
  const CAPURL = 'url("data:image/svg+xml,' + encodeURIComponent(CAP) + '")';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = innerWidth < 760;

  const css = document.createElement('style');
  css.textContent = `
  .bb-logo i,.an .lg i{position:relative;overflow:visible}
  .bb-logo i::after,.an .lg i::after{content:'';position:absolute;width:25px;height:20px;left:-9px;top:-11px;background:${CAPURL} center/contain no-repeat;transform:rotate(-20deg);pointer-events:none}
  .xcap{position:absolute;left:38.5%;width:27%;aspect-ratio:100/80;bottom:calc(100% - 10.5cqw);z-index:5;transform:rotate(-7deg);transform-origin:50% 100%;cursor:pointer;border:0;background:none;padding:0}
  .xcap svg{display:block;width:100%;height:100%;filter:drop-shadow(0 6px 8px #0007)}
  .xcap.wig{animation:xwig .6s ease}
  @keyframes xwig{25%{transform:rotate(9deg) translateY(-6px)}55%{transform:rotate(-15deg)}80%{transform:rotate(1deg)}}
  #xsnow{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:95}
  .xlights{position:absolute;left:0;right:0;height:18px;top:100%;pointer-events:none;border-top:1px solid #2f5a3f}
  .xlights::before,.xlights::after{content:'';position:absolute;inset:0;background-repeat:repeat-x;background-size:132px 18px;animation:xblink 1.6s steps(1) infinite}
  .xlights::before{background-image:radial-gradient(circle 4px at 11px 7px,#ff4d4d 96%,transparent),radial-gradient(circle 4px at 77px 7px,#5ee27a 96%,transparent)}
  .xlights::after{background-image:radial-gradient(circle 4px at 44px 9px,#ffd45e 96%,transparent),radial-gradient(circle 4px at 110px 9px,#6cc6ff 96%,transparent);animation-delay:-.8s}
  @keyframes xblink{50%{opacity:.3}}
  .xbar{position:fixed;left:14px;bottom:14px;z-index:96;display:flex;gap:8px;align-items:center}
  .xbar>*{padding:9px 14px;border-radius:99px;background:#12281b;color:#fff;border:1px solid #e8c26a66;font:600 12.5px/1.2 Inter,system-ui,sans-serif;box-shadow:0 10px 24px -12px #000}
  .xbar button{cursor:pointer}
  @media(max-width:600px){.xbar{left:10px;bottom:10px}.xbar>*{padding:8px 11px;font-size:11.5px}}
  @media(prefers-reduced-motion:reduce){.xlights::before,.xlights::after{animation:none}}
  `;
  document.head.appendChild(css);

  // ---- snow: one canvas, few flakes, about 30 frames a second, off when the tab is hidden
  let cv, cx, flakes = [], on = false, last = 0;
  const sprite = document.createElement('canvas'); sprite.width = sprite.height = 16;
  const sg = sprite.getContext('2d'), grad = sg.createRadialGradient(8, 8, 0, 8, 8, 8);
  grad.addColorStop(0, 'rgba(255,255,255,1)'); grad.addColorStop(.55, 'rgba(235,245,255,.85)'); grad.addColorStop(1, 'rgba(235,245,255,0)');
  sg.fillStyle = grad; sg.fillRect(0, 0, 16, 16);
  function size() { cv.width = innerWidth; cv.height = innerHeight; }
  const flake = y => ({ x: Math.random() * innerWidth, y: y === undefined ? Math.random() * innerHeight : y, r: 3 + Math.random() * (small ? 5 : 7), v: 18 + Math.random() * 34, p: Math.random() * 6.3, d: 6 + Math.random() * 20 });
  function frame(t) {
    if (!on) return;
    requestAnimationFrame(frame);
    if (t - last < 32) return;
    const dt = Math.min(.1, (t - last) / 1000); last = t;
    cx.clearRect(0, 0, cv.width, cv.height);
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.y += f.v * dt; f.x += Math.sin(t / 900 + f.p) * f.d * dt;
      if (f.y > cv.height) flakes[i] = flake(-12);
      else cx.drawImage(sprite, f.x, f.y, f.r, f.r);
    }
  }
  function snow(state) {
    on = state && !reduce;
    cv.hidden = !on;
    if (on) { last = performance.now(); requestAnimationFrame(frame); }
  }

  function start() {
    cv = document.createElement('canvas'); cv.id = 'xsnow'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv); cx = cv.getContext('2d'); size();
    addEventListener('resize', size);
    flakes = Array.from({ length: small ? 28 : 70 }, () => flake());

    // lights hang under whichever top bar the page has
    const bar = document.querySelector('.backbar, header.an');
    if (bar) { const l = document.createElement('div'); l.className = 'xlights'; l.setAttribute('aria-hidden', 'true'); bar.appendChild(l); }

    // countdown + snow switch
    const xmas = new Date(now.getFullYear(), 11, 25), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const days = Math.round((xmas - today) / 864e5);
    const msg = now.getMonth() === 0 ? '🎉 Happy New Year' : days > 0 ? `🎄 ${days} day${days > 1 ? 's' : ''} to Christmas` : days === 0 ? '🎄 Merry Christmas!' : '🎄 Happy holidays';
    let want = true; try { want = localStorage.getItem('ak_snow') !== '0'; } catch (e) { }
    const x = document.createElement('div'); x.className = 'xbar';
    // phones get the short version so the buttons don't crowd the bottom of the screen
    const phone = innerWidth <= 520, shortMsg = now.getMonth() === 11 && days > 0 ? `🎄 ${days}d` : msg.split(' ')[0];
    x.innerHTML = `<span title="${msg}">${phone ? shortMsg : msg}</span>` + (reduce ? '' : '<button type="button" aria-label="Turn snow on or off"></button>');
    document.body.appendChild(x);
    const b = x.querySelector('button');
    const label = () => { if (b) { b.textContent = phone ? (want ? '❄ On' : '❄ Off') : (want ? '❄ Snow on' : '❄ Snow off'); b.setAttribute('aria-pressed', want); } };
    if (b) b.onclick = () => { want = !want; try { localStorage.setItem('ak_snow', want ? '1' : '0'); } catch (e) { } label(); snow(want); };
    label(); snow(want);

    // Santa cap on the home page photo (click it)
    const pt = document.querySelector('.pt');
    if (pt) {
      pt.style.containerType = 'inline-size';
      const cap = document.createElement('button'); cap.type = 'button'; cap.className = 'xcap'; cap.setAttribute('aria-label', 'Santa cap'); cap.innerHTML = CAP;
      cap.onclick = () => { cap.classList.remove('wig'); void cap.offsetWidth; cap.classList.add('wig'); for (let i = 0; i < 30 && on; i++) flakes.push(flake(-Math.random() * 120)); setTimeout(() => flakes.length = small ? 28 : 70, 9000); };
      pt.appendChild(cap);
    }

    // tab icon wears the cap too
    document.querySelectorAll('link[rel="icon"]').forEach(l => l.remove());
    const ic = document.createElement('link'); ic.rel = 'icon'; ic.type = 'image/svg+xml';
    ic.href = 'data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect y='8' width='56' height='56' rx='14' fill='#e8c26a'/><text x='28' y='47' text-anchor='middle' font-family='Arial Black,Arial' font-size='24' font-weight='900' fill='#150f00'>AK</text><g transform='translate(20 0) rotate(14 22 18) scale(.44)'>" + CAP.replace(/^<svg[^>]*>|<\/svg>$/g, '') + "</g></svg>");
    document.head.appendChild(ic);

    // home page Christmas section, if the page has one
    const sec = document.getElementById('xmas');
    if (sec) {
      sec.hidden = false;
      const colours = ['#ff4d4d', '#ffd45e', '#6cc6ff', '#5ee27a', '#ff8ad0', '#ffffff'];
      sec.querySelectorAll('.orn').forEach((o, i) => { let c = i % colours.length; o.setAttribute('fill', colours[c]); o.addEventListener('click', () => { c = (c + 1) % colours.length; o.setAttribute('fill', colours[c]); }); });
    }
  }
  document.body ? start() : document.addEventListener('DOMContentLoaded', start);
})();
