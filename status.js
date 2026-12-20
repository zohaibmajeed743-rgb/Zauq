const { sb, settings, mail, wrap, itemsHtml, esc } = require('./_lib');
const MSG = {
  confirmed: ['Your order is confirmed', 'Good news — your order is confirmed and is being prepared for dispatch.'],
  shipped: ['Your order is on its way', 'Your order has been handed to TCS for delivery.'],
  delivered: ['Order delivered', 'Your order has been delivered. We hope you love it!'],
  cancelled: ['Order cancelled', 'Your order has been cancelled. If this is unexpected, please contact us.'],
  pending: ['Order update', 'Your order is awaiting confirmation.']
};
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const auth = req.headers.authorization || '';
    const u = await fetch(process.env.SUPABASE_URL + '/auth/v1/user', { headers: { apikey: process.env.SUPABASE_ANON_KEY, Authorization: auth } });
    if (!u.ok) return res.status(401).json({ error: 'Not authorised' });
    const b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const r = await sb('orders?id=eq.' + encodeURIComponent(String(b.id)) + '&select=id,data');
    if (!r || !r[0]) return res.status(404).json({ error: 'Order not found' });
    const o = { id: r[0].id, ...r[0].data }, S = await settings(), m = MSG[o.status] || MSG.pending;
    const track = o.tracking ? `<p><b>TCS tracking number:</b> ${esc(o.tracking)}<br><a href="https://www.tcsexpress.com/">Track on tcsexpress.com</a></p>` : '';
    await mail(o.customer.email, `${m[0]} — ${o.id}`, wrap(S, m[0], `<p>Order <b>${o.id}</b></p><p>${m[1]}</p>${track}${itemsHtml(o)}`));
    res.status(200).json({ ok: true });
  } catch (e) { console.error(e); res.status(500).json({ error: e.message }); }
};
