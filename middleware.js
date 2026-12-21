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

export default function middleware(request) {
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
