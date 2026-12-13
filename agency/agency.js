/* Shared agency header, footer, roster and account helpers.
   Static content lives in ../js/data.js → window.AGENCY; freelancer accounts come from /api/*. */
(function () {
  const A = window.AGENCY, K = window.AK;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeUrl = u => /^https?:\/\//i.test(u || '') || /^(\.\.\/|\/api\/)/.test(u || '') ? u : '';
  window.esc = esc;
  // Christmas theme (the file itself decides whether it is the season)
  const xm = document.createElement('script'); xm.src = '../js/xmas.js'; document.head.appendChild(xm);

  // ---- API helper
  window.api = async function (path, opts = {}) {
    const r = await fetch('/api/' + path, { method: opts.method || 'GET', headers: opts.body ? { 'Content-Type': 'application/json' } : {}, body: opts.body ? JSON.stringify(opts.body) : undefined, credentials: 'same-origin' });
    let d = {}; try { d = await r.json(); } catch (e) { }
    if (!r.ok) throw new Error(d.error || 'Something went wrong (' + r.status + ')');
    return d;
  };
  let mePromise = null;
  window.getMe = () => mePromise || (mePromise = api('me').catch(() => ({ user: null })));

  // ---- header
  const page = location.pathname.split('/').pop().replace('.html', '') || 'index';
  const links = [['About', 'about'], ['Services', 'services'], ['Freelancers', 'freelancers'], ['Contact', 'contact']];
  const h = document.createElement('header'); h.className = 'an';
  h.innerHTML = `<div class="wrap"><a class="lg" href="index.html"><i>AE</i><span>${esc(A.name)}<small>AGENCY · BY AUSTIN K.</small></span></a>
    <nav>${links.map(l => `<a href="${l[1]}.html"${page === l[1] ? ' class="on"' : ''}>${l[0]}</a>`).join('')}<a href="../index.html">Portfolio ↗</a><span class="acct"><a href="login.html"${page === 'login' ? ' class="on"' : ''}>Log in</a></span></nav>
    <a class="cta" href="signup.html">Sign up</a><button class="mb" aria-label="Menu">Menu</button></div>`;
  document.body.prepend(h);
  h.querySelector('.mb').onclick = function () { h.classList.toggle('open'); this.textContent = h.classList.contains('open') ? 'Close' : 'Menu'; };
  getMe().then(d => {
    if (!d.user) return;
    h.querySelector('.acct').innerHTML = (d.user.role === 'admin' ? `<a href="admin.html"${page === 'admin' ? ' class="on"' : ''}>Admin</a>` : '') + `<a href="#" id="lo">Log out</a>`;
    const c = h.querySelector('.cta'); c.textContent = 'Dashboard'; c.href = 'dashboard.html';
    h.querySelector('#lo').onclick = async e => { e.preventDefault(); await api('logout', { method: 'POST' }).catch(() => { }); location.href = 'index.html'; };
  });

  // ---- footer
  const f = document.createElement('footer'); f.className = 'af';
  f.innerHTML = `<div class="wrap"><div class="t"><div><b>CREATE · BUILD · DELIVER</b><p style="margin-top:8px">© 2026 ${esc(A.name)} — an agency by Austin K. · ${esc(K.location)}</p></div>
    <div class="l"><a href="about.html">About</a><a href="services.html">Services</a><a href="freelancers.html">Freelancers</a><a href="contact.html">Contact</a><a href="signup.html">Join as a freelancer</a><a href="login.html">Log in</a><a href="../index.html">Austin K. portfolio ↗</a></div></div></div>`;
  document.body.appendChild(f);

  document.querySelectorAll('[data-lines]').forEach(e => e.innerHTML = A.lines.map((l, i) => `<div class="card"><div class="ic">0${i + 1}</div><h3>${esc(l[0])}</h3><p>${esc(l[1])}</p></div>`).join(''));

  // ---- roster: the founder from data.js + approved freelancers from the database
  async function fullRoster() {
    const base = A.roster.map(p => ({ ...p, title: p.role, static: true }));
    try { const d = await api('roster'); return base.concat(d.freelancers); } catch (e) { return base; }
  }
  window.rosterCount = async () => (await fullRoster()).length;
  document.querySelectorAll('[data-count="lines"]').forEach(e => e.textContent = A.lines.length);
  if (document.querySelector('[data-count="roster"]')) fullRoster().then(r => document.querySelectorAll('[data-count="roster"]').forEach(e => e.textContent = r.length));

  window.renderRoster = async function (el, opts = {}) {
    const list = (await fullRoster()).slice(0, opts.limit || 999);
    el.innerHTML = list.map((p, i) => `<button class="fl" data-i="${i}"><div class="ph">${safeUrl(p.photo) ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}" loading="lazy">` : `<span class="ini">${esc((p.name || '?').slice(0, 1))}</span>`}</div><div class="bd"><h3>${esc(p.name)}${p.verified ? '<span class="v" title="Verified by the agency">✓</span>' : ''}</h3><div class="r">${esc(p.title)}${p.country ? ' · ' + esc(p.country) : ''}</div><div class="tags">${(p.skills || []).slice(0, 5).map(s => `<span>${esc(s)}</span>`).join('')}</div></div></button>`).join('')
      + (opts.join === false ? '' : `<a class="fl join" href="signup.html"><div><h3 style="justify-content:center">Your profile here</h3><p class="r">Freelancer? Create an account and apply.</p><span class="btn dark" style="margin-top:8px">Sign up</span></div></a>`);
    el.querySelectorAll('button.fl').forEach(b => b.onclick = () => openProfile(list[b.dataset.i]));
  };
  window.openProfile = function (p) {
    let d = document.getElementById('dlg');
    if (!d) { d = document.createElement('dialog'); d.id = 'dlg'; document.body.appendChild(d); d.addEventListener('click', e => { if (e.target === d) d.close(); }); }
    const port = safeUrl(p.portfolio), fv = safeUrl(p.fiverr), up = safeUrl(p.upwork);
    d.innerHTML = `${safeUrl(p.photo) ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}">` : ''}<div class="bd"><h3 style="font-size:24px;display:flex;gap:8px;align-items:center">${esc(p.name)}${p.verified ? '<span class="v">✓</span>' : ''}</h3><p style="color:var(--mut);margin:4px 0 14px">${esc(p.title)}${p.country ? ' · ' + esc(p.country) : ''}${p.line ? ' · ' + esc(p.line) : ''}</p><p style="white-space:pre-line">${esc(p.bio)}</p><div class="tags" style="margin:16px 0 22px">${(p.skills || []).map(s => `<span>${esc(s)}</span>`).join('')}</div><div style="display:flex;gap:10px;flex-wrap:wrap">${port ? `<a class="btn dark" href="${esc(port)}" ${p.static ? '' : 'target="_blank" rel="noopener nofollow"'}>Portfolio</a>` : ''}${fv ? `<a class="btn line" href="${esc(fv)}" target="_blank" rel="noopener nofollow">Fiverr</a>` : ''}${up ? `<a class="btn line" href="${esc(up)}" target="_blank" rel="noopener nofollow">Upwork</a>` : ''}<a class="btn line" href="contact.html?for=${encodeURIComponent(p.name)}">Hire ${esc((p.name || '').split(' ')[0])}</a><button class="btn line" type="button" onclick="this.closest('dialog').close()">Close</button></div></div>`;
    d.showModal();
  };

  // ---- contact form: opens WhatsApp or email, ready to send (no account needed)
  window.sendForm = function (form, kind) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const lines = [...form.querySelectorAll('[name]')].filter(x => x.value.trim()).map(x => `${x.dataset.label || x.name}: ${x.value.trim()}`);
      const text = `${kind} — ${A.name}\n` + lines.join('\n');
      const via = form.querySelector('[name="via"]');
      if (via && via.value === 'Email') location.href = `mailto:${K.email}?subject=${encodeURIComponent(kind)}&body=${encodeURIComponent(text)}`;
      else window.open('https://wa.me/' + K.phone.replace(/\D/g, '') + '?text=' + encodeURIComponent(text), '_blank');
      const ok = form.querySelector('.ok'); if (ok) ok.hidden = false;
    });
  };
})();
