const nodemailer = require('nodemailer');
const SB = () => process.env.SUPABASE_URL;
const KEY = () => process.env.SUPABASE_SERVICE_KEY;
const hdr = () => ({ apikey: KEY(), Authorization: 'Bearer ' + KEY(), 'Content-Type': 'application/json' });
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => 'Rs. ' + Math.round(n).toLocaleString('en-PK');

async function sb(path, opt = {}) {
  const r = await fetch(SB() + '/rest/v1/' + path, { method: opt.method || 'GET', headers: { ...hdr(), Prefer: 'return=minimal,resolution=merge-duplicates' }, body: opt.body ? JSON.stringify(opt.body) : undefined });
  if (!r.ok) throw new Error('DB: ' + (await r.text()));
  const t = await r.text(); return t ? JSON.parse(t) : null;
}
async function settings() {
  const r = await sb('settings?id=eq.main&select=data');
  const s = (r && r[0] && r[0].data) || {};
  return { storeName: 'Zauq', email: process.env.ADMIN_EMAIL, ...s,
    payment: { cod: true, online: true, accountTitle: '', methods: [], ...(s.payment || {}) },
    shipping: { major: 250, secondary: 290, remote: 340, extraMajor: 50, extraSecondary: 60, extraRemote: 75, freeOver: 0, codFee: 0, ...(s.shipping || {}) } };
}
function calcShipping(weight, zone, subtotal, S, method) {
  const sh = S.shipping; if (sh.freeOver > 0 && subtotal >= sh.freeOver) return 0;
  const base = { major: sh.major, secondary: sh.secondary, remote: sh.remote }[zone] ?? sh.secondary;
  const ex = { major: sh.extraMajor, secondary: sh.extraSecondary, remote: sh.extraRemote }[zone] ?? sh.extraSecondary;
  return base + Math.max(0, Math.ceil(weight) - 1) * ex + (method === 'cod' ? (sh.codFee || 0) : 0);
}
function transport() {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) return null;
  return nodemailer.createTransport({ service: 'gmail', auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD } });
}
async function mail(to, subject, html) {
  const t = transport(); if (!t) throw new Error('Email is not configured (GMAIL_USER / GMAIL_APP_PASSWORD)');
  const text = String(html).replace(/<(br|\/p|\/tr|\/h2|\/div)[^>]*>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/\n{3,}/g, '\n\n').trim();
  const info = await t.sendMail({ from: `"${process.env.STORE_NAME || 'Zauq'}" <${process.env.GMAIL_USER}>`, replyTo: process.env.ADMIN_EMAIL || process.env.GMAIL_USER, to, subject, html, text });
  if (!info.accepted || !info.accepted.length) throw new Error('Mail not accepted for ' + to + ': ' + JSON.stringify(info.rejected));
  console.log('mail sent to', to, info.response);
}
const wrap = (S, title, body) => `<div style="background:#F3EDDC;padding:24px;font-family:Arial,sans-serif;color:#12241B"><div style="max-width:560px;margin:auto;background:#FAF6EA;border-radius:18px;overflow:hidden"><div style="background:#0E2A1D;color:#F3EDDC;padding:22px 28px;font-family:Georgia,serif;font-size:28px">${esc(S.storeName)}</div><div style="padding:28px"><h2 style="font-family:Georgia,serif;font-weight:600;margin:0 0 14px;font-size:26px">${title}</h2>${body}<p style="margin-top:26px;color:#5E6B60;font-size:13px">Questions? Reply to this email${S.whatsapp ? ' or WhatsApp us on +' + esc(S.whatsapp) : ''}.</p></div></div></div>`;
const itemsHtml = o => `<table style="width:100%;border-collapse:collapse;margin:14px 0">${o.items.map(i => `<tr><td style="padding:8px 0;border-bottom:1px solid #ddd">${i.qty} × ${esc(i.name)}${Object.values(i.opt || {}).length ? ' <small>(' + Object.values(i.opt).map(esc).join(', ') + ')</small>' : ''}</td><td style="padding:8px 0;border-bottom:1px solid #ddd;text-align:right">${money(i.price * i.qty)}</td></tr>`).join('')}
${o.discount ? `<tr><td style="padding:8px 0">Discount (${esc(o.coupon)})</td><td style="text-align:right">− ${money(o.discount)}</td></tr>` : ''}<tr><td style="padding:8px 0">Delivery (TCS)</td><td style="text-align:right">${o.shipping ? money(o.shipping) : 'Free'}</td></tr><tr><td style="padding:8px 0;font-weight:bold">Total</td><td style="text-align:right;font-weight:bold">${money(o.total)}</td></tr></table>`;
const HITS = new Map();
function limited(req, key, max, windowMs) {
  const ip = String((req.headers['x-forwarded-for'] || '').split(',')[0] || req.socket?.remoteAddress || 'x').trim();
  const k = key + ':' + ip, now = Date.now();
  const a = (HITS.get(k) || []).filter(t => now - t < windowMs);
  a.push(now); HITS.set(k, a);
  if (HITS.size > 5000) for (const [kk, v] of HITS) if (!v.length || now - v[v.length - 1] > windowMs) HITS.delete(kk);
  return a.length > max;
}
async function isAdmin(auth) {
  if (!auth) return false;
  const u = await fetch(process.env.SUPABASE_URL + '/auth/v1/user', { headers: { apikey: process.env.SUPABASE_ANON_KEY, Authorization: auth } });
  if (!u.ok) return false;
  const j = await u.json();
  const allow = String(process.env.ADMIN_EMAIL || '').toLowerCase().split(',').map(x => x.trim()).filter(Boolean);
  return !!j.email && allow.includes(String(j.email).toLowerCase());
}
module.exports = { limited, isAdmin, sb, settings, calcShipping, mail, wrap, itemsHtml, esc, money, SB, KEY };
