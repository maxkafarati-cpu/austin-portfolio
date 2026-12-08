// AllExpert Studio — agency accounts API. Everything outside /api/* is served from the static site.
const DAY = 86400, SESSION_DAYS = 30, PBKDF2_ITER = 100000;
const enc = new TextEncoder();

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    try {
      // block cross-site form posts: state-changing requests must come from this site
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        const origin = req.headers.get('Origin');
        if (origin && new URL(origin).host !== url.host) return json({ error: 'Bad origin' }, 403);
      }
      const r = ROUTES[req.method + ' ' + url.pathname] || matchPhoto(req.method, url.pathname);
      if (!r) return json({ error: 'Not found' }, 404);
      return await r(req, env, url);
    } catch (e) {
      if (e instanceof HttpError) return json({ error: e.message }, e.status);
      console.error(e);
      return json({ error: 'Server error' }, 500);
    }
  }
};

class HttpError extends Error { constructor(status, msg) { super(msg); this.status = status; } }
const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers } });
const now = () => Math.floor(Date.now() / 1000);
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
const randHex = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha256 = async s => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));

async function pbkdf2(password, saltHex) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const salt = new Uint8Array(saltHex.match(/../g).map(h => parseInt(h, 16)));
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: PBKDF2_ITER }, key, 256));
}
function sameHex(a, b) {
  const x = enc.encode(a), y = enc.encode(b);
  return x.length === y.length && crypto.subtle.timingSafeEqual(x, y);
}

async function body(req, max = 400000) {
  const t = await req.text();
  if (t.length > max) throw new HttpError(413, 'Too large');
  try { return JSON.parse(t || '{}'); } catch { throw new HttpError(400, 'Invalid JSON'); }
}
const str = (v, max) => String(v ?? '').trim().slice(0, max);
const cleanUrl = v => { v = str(v, 300); if (!v) return ''; if (!/^https?:\/\//i.test(v)) v = 'https://' + v; try { return new URL(v).href; } catch { return ''; } };

// per-IP throttle for login / sign-up
async function throttle(env, req, kind, limit, windowSec) {
  const ip = req.headers.get('CF-Connecting-IP') || 'local';
  const key = kind + ':' + ip, t = now();
  const row = await env.DB.prepare('SELECT count, window_start FROM attempts WHERE key=?').bind(key).first();
  if (!row || t - row.window_start > windowSec) {
    await env.DB.prepare('INSERT OR REPLACE INTO attempts(key,count,window_start) VALUES(?,1,?)').bind(key, t).run();
    return;
  }
  if (row.count >= limit) throw new HttpError(429, 'Too many attempts. Try again in a few minutes.');
  await env.DB.prepare('UPDATE attempts SET count=count+1 WHERE key=?').bind(key).run();
}

async function startSession(env, userId) {
  const token = randHex(32);
  await env.DB.prepare('INSERT INTO sessions(token_hash,user_id,expires) VALUES(?,?,?)').bind(await sha256(token), userId, now() + SESSION_DAYS * DAY).run();
  return `aes=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_DAYS * DAY}`;
}
async function currentUser(env, req) {
  const m = (req.headers.get('Cookie') || '').match(/(?:^|;\s*)aes=([a-f0-9]{64})/);
  if (!m) return null;
  return await env.DB.prepare('SELECT u.id,u.email,u.role FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires>?').bind(await sha256(m[1]), now()).first();
}
async function requireUser(env, req) { const u = await currentUser(env, req); if (!u) throw new HttpError(401, 'Please log in'); return u; }
async function requireAdmin(env, req) { const u = await requireUser(env, req); if (u.role !== 'admin') throw new HttpError(403, 'Admins only'); return u; }

function publicProfile(p, withPrivate) {
  const o = { id: p.user_id, name: p.name, title: p.title, country: p.country, line: p.line, bio: p.bio, skills: safeArr(p.skills),
    portfolio: p.portfolio, fiverr: p.fiverr, upwork: p.upwork, photo: p.photo ? `/api/photo/${p.user_id}?v=${p.updated_at}` : '', verified: !!p.verified };
  if (withPrivate) Object.assign(o, { status: p.status, note: p.note, whatsapp: p.whatsapp, email: p.email });
  return o;
}
const safeArr = s => { try { const a = JSON.parse(s); return Array.isArray(a) ? a : []; } catch { return []; } };

const ROUTES = {
  'POST /api/signup': async (req, env) => {
    await throttle(env, req, 'signup', 8, 3600);
    const b = await body(req, 5000);
    const email = str(b.email, 200).toLowerCase(), password = String(b.password || ''), name = str(b.name, 80);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new HttpError(400, 'Enter a valid email address');
    if (password.length < 8 || password.length > 200) throw new HttpError(400, 'Password must be at least 8 characters');
    if (!name) throw new HttpError(400, 'Enter your name');
    if (await env.DB.prepare('SELECT 1 FROM users WHERE email=?').bind(email).first()) throw new HttpError(409, 'An account with this email already exists — log in instead');
    const id = randHex(12), salt = randHex(16), role = 'freelancer';   // admins are promoted by hand, never by sign-up
    await env.DB.batch([
      env.DB.prepare('INSERT INTO users(id,email,pass_hash,salt,role,created_at) VALUES(?,?,?,?,?,?)').bind(id, email, await pbkdf2(password, salt), salt, role, now()),
      env.DB.prepare('INSERT INTO profiles(user_id,name,updated_at) VALUES(?,?,?)').bind(id, name, now())
    ]);
    return json({ ok: true, role }, 200, { 'Set-Cookie': await startSession(env, id) });
  },

  'POST /api/login': async (req, env) => {
    await throttle(env, req, 'login', 10, 900);
    const b = await body(req, 5000);
    const email = str(b.email, 200).toLowerCase(), password = String(b.password || '');
    const u = await env.DB.prepare('SELECT id,pass_hash,salt,role FROM users WHERE email=?').bind(email).first();
    const ok = u && sameHex(await pbkdf2(password, u.salt), u.pass_hash);
    if (!ok) throw new HttpError(401, 'Wrong email or password');
    await env.DB.prepare('DELETE FROM sessions WHERE user_id=? AND expires<?').bind(u.id, now()).run();
    return json({ ok: true, role: u.role }, 200, { 'Set-Cookie': await startSession(env, u.id) });
  },

  'POST /api/logout': async (req, env) => {
    const m = (req.headers.get('Cookie') || '').match(/(?:^|;\s*)aes=([a-f0-9]{64})/);
    if (m) await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(await sha256(m[1])).run();
    return json({ ok: true }, 200, { 'Set-Cookie': 'aes=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0' });
  },

  'GET /api/me': async (req, env) => {
    const u = await currentUser(env, req);
    if (!u) return json({ user: null });
    const p = await env.DB.prepare('SELECT * FROM profiles WHERE user_id=?').bind(u.id).first();
    return json({ user: { email: u.email, role: u.role }, profile: p ? publicProfile({ ...p, email: u.email }, true) : null });
  },

  'PUT /api/profile': async (req, env) => {
    const u = await requireUser(env, req);
    const b = await body(req);
    let photo;
    if (b.photo === '') photo = '';
    else if (b.photo) {
      if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(b.photo) || b.photo.length > 300000) throw new HttpError(400, 'Photo must be a JPEG, PNG or WebP under about 200 KB');
      photo = b.photo;
    }
    const skills = (Array.isArray(b.skills) ? b.skills : String(b.skills || '').split(',')).map(s => str(s, 40)).filter(Boolean).slice(0, 15);
    const cur = await env.DB.prepare('SELECT status FROM profiles WHERE user_id=?').bind(u.id).first();
    // any edit to an approved profile goes back for review; submitting moves a draft to pending
    let status = cur ? cur.status : 'draft';
    if (b.submit || status === 'approved') status = 'pending';
    const f = { name: str(b.name, 80), title: str(b.title, 100), country: str(b.country, 60), line: str(b.line, 60), bio: str(b.bio, 1500),
      portfolio: cleanUrl(b.portfolio), fiverr: cleanUrl(b.fiverr), upwork: cleanUrl(b.upwork), whatsapp: str(b.whatsapp, 30) };
    if (b.submit && (!f.name || !f.title || !f.bio || !skills.length)) throw new HttpError(400, 'Add your name, title, bio and at least one skill before submitting');
    await env.DB.prepare(`UPDATE profiles SET name=?,title=?,country=?,line=?,bio=?,skills=?,portfolio=?,fiverr=?,upwork=?,whatsapp=?,status=?,updated_at=?${photo !== undefined ? ',photo=?' : ''} WHERE user_id=?`)
      .bind(f.name, f.title, f.country, f.line, f.bio, JSON.stringify(skills), f.portfolio, f.fiverr, f.upwork, f.whatsapp, status, now(), ...(photo !== undefined ? [photo] : []), u.id).run();
    return json({ ok: true, status });
  },

  'GET /api/roster': async (req, env) => {
    const { results } = await env.DB.prepare("SELECT * FROM profiles WHERE status='approved' ORDER BY verified DESC, updated_at DESC LIMIT 200").all();
    return json({ freelancers: results.map(p => publicProfile(p, false)) }, 200, { 'Cache-Control': 'public, max-age=60' });
  },

  'GET /api/admin/profiles': async (req, env, url) => {
    await requireAdmin(env, req);
    const st = url.searchParams.get('status') || 'pending';
    if (!['draft', 'pending', 'approved', 'rejected', 'all'].includes(st)) throw new HttpError(400, 'Bad status');
    const q = st === 'all' ? env.DB.prepare('SELECT p.*,u.email FROM profiles p JOIN users u ON u.id=p.user_id ORDER BY p.updated_at DESC LIMIT 300')
      : env.DB.prepare('SELECT p.*,u.email FROM profiles p JOIN users u ON u.id=p.user_id WHERE p.status=? ORDER BY p.updated_at DESC LIMIT 300').bind(st);
    const { results } = await q.all();
    return json({ profiles: results.map(p => publicProfile(p, true)) });
  },

  'POST /api/admin/review': async (req, env) => {
    await requireAdmin(env, req);
    const b = await body(req, 5000);
    const id = str(b.id, 40), action = b.action, note = str(b.note, 500);
    const sets = { approve: "status='approved'", reject: "status='rejected'", verify: 'verified=1', unverify: 'verified=0' };
    if (!sets[action]) throw new HttpError(400, 'Bad action');
    const r = await env.DB.prepare(`UPDATE profiles SET ${sets[action]}, note=? WHERE user_id=?`).bind(note, id).run();
    if (!r.meta.changes) throw new HttpError(404, 'Profile not found');
    return json({ ok: true });
  }
};

function matchPhoto(method, path) {
  const m = path.match(/^\/api\/photo\/([a-f0-9]{24})$/);
  if (method !== 'GET' || !m) return null;
  return async (req, env) => {
    const p = await env.DB.prepare('SELECT photo,status FROM profiles WHERE user_id=?').bind(m[1]).first();
    // photos are public only once a profile is approved; owners and admins can always see theirs
    if (!p || !p.photo) return new Response('Not found', { status: 404 });
    if (p.status !== 'approved') { const u = await currentUser(env, req); if (!u || (u.id !== m[1] && u.role !== 'admin')) return new Response('Not found', { status: 404 }); }
    const [, type, b64] = p.photo.match(/^data:(image\/[a-z]+);base64,(.+)$/);
    const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
    return new Response(bin, { headers: { 'Content-Type': type, 'Cache-Control': p.status === 'approved' ? 'public, max-age=86400' : 'private, no-store' } });
  };
}
