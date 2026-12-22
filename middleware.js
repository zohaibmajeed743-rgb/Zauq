// Launch lock: the whole site (pages + /api) asks for a password until you unlock it.
// Set SITE_PASSWORD in Vercel -> Settings -> Environment Variables.
// To open the site to everyone at launch: set SITE_LOCK = off (then redeploy), or delete this file.
import { next } from '@vercel/edge';

export const config = { matcher: '/((?!_vercel).*)' };

function ask(status, msg) {
  return new Response(msg, {
    status,
    headers: {
      'WWW-Authenticate': 'Basic realm="Zauq (private)", charset="UTF-8"',
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store'
    }
  });
}

function ipOf(request) {
  return String(request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown').split(',')[0].trim();
}
// Blocked visitors cannot even open the admin pages or the login API.
async function isBlocked(request) {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) return false;
  try {
    const r = await fetch(url + '/rest/v1/login_blocks?ip=eq.' + encodeURIComponent(ipOf(request)) + '&blocked_until=gt.' + encodeURIComponent(new Date().toISOString()) + '&select=ip', { headers: { apikey: key, Authorization: 'Bearer ' + key } });
    if (!r.ok) return false;
    const j = await r.json();
    return Array.isArray(j) && j.length > 0;
  } catch (e) { return false; }
}

export default async function middleware(request) {
  const path = new URL(request.url).pathname;
  if ((path.startsWith('/admin') || path === '/api/login' || path === '/api/status') && (await isBlocked(request)))
    return new Response('Access blocked.', { status: 403, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } });
  if (process.env.SITE_LOCK === 'off') return next();
  const pass = process.env.SITE_PASSWORD;
  if (!pass) return ask(401, 'Zauq is not open yet.');
  const h = request.headers.get('authorization') || '';
  if (h.startsWith('Basic ')) {
    try {
      const given = atob(h.slice(6)).split(':').slice(1).join(':');
      if (given === pass) return next();
    } catch (e) {}
  }
  return ask(401, 'Zauq is not open yet. Password required.');
}
