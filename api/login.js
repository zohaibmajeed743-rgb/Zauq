// Admin login with brute-force protection.
// 3 wrong attempts are allowed; the 4th wrong attempt blocks the visitor's IP for 24 hours.
// Failures are stored in the Supabase table "login_blocks" (see supabase/schema.sql).
const { sb, limited } = require('./_lib');
const MAX_WRONG = 3, BLOCK_MS = 24 * 3600 * 1000, FORGET_MS = 3600 * 1000;
const ipOf = req => String(req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  res.setHeader('Cache-Control', 'no-store');
  const ip = ipOf(req);
  try {
    if (limited(req, 'login', 20, 10 * 60 * 1000)) return res.status(429).json({ error: 'Too many attempts. Try again later.' });
    const rows = await sb('login_blocks?ip=eq.' + encodeURIComponent(ip) + '&select=ip,fails,blocked_until,updated_at');
    let row = rows && rows[0];
    const now = Date.now();
    if (row && row.blocked_until && new Date(row.blocked_until).getTime() > now)
      return res.status(403).json({ error: 'Access blocked.' });
    let fails = row ? row.fails : 0;
    if (row && now - new Date(row.updated_at).getTime() > FORGET_MS) fails = 0;

    const b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const email = String(b.email || '').trim().toLowerCase().slice(0, 200), password = String(b.password || '').slice(0, 200);
    let ok = false, tokens = null;
    if (email && password) {
      const r = await fetch(process.env.SUPABASE_URL + '/auth/v1/token?grant_type=password', { method: 'POST', headers: { apikey: process.env.SUPABASE_ANON_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
      if (r.ok) {
        tokens = await r.json();
        const allow = String(process.env.ADMIN_EMAIL || '').toLowerCase().split(',').map(x => x.trim()).filter(Boolean);
        ok = allow.includes(email);
      }
    }
    if (ok) {
      if (row) await sb('login_blocks?ip=eq.' + encodeURIComponent(ip), { method: 'DELETE' });
      return res.status(200).json({ access_token: tokens.access_token, refresh_token: tokens.refresh_token, expires_in: tokens.expires_in });
    }
    fails += 1;
    const blocked = fails > MAX_WRONG;
    await sb('login_blocks?on_conflict=ip', { method: 'POST', body: { ip, fails, blocked_until: blocked ? new Date(now + BLOCK_MS).toISOString() : null, updated_at: new Date(now).toISOString() } });
    if (blocked) return res.status(403).json({ error: 'Access blocked.' });
    return res.status(401).json({ error: 'Wrong email or password. ' + (fails >= MAX_WRONG ? 'The next wrong attempt will block this device.' : (MAX_WRONG - fails) + ' more wrong attempt(s) allowed.') });
  } catch (e) { console.error('login error', e.message); return res.status(500).json({ error: 'Login is unavailable right now.' }); }
};
