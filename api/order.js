const { limited, sb, settings, calcShipping, mail, wrap, itemsHtml, esc, money } = require('./_lib');
const rid = () => 'ZQ-' + Math.random().toString(36).slice(2, 8).toUpperCase();

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (limited(req, 'order', 6, 10 * 60 * 1000)) return res.status(429).json({ error: 'Too many attempts. Please wait a few minutes and try again.' });
  try {
    const b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    if (b.website) return res.status(200).json({ ok: true, id: 'ZQ-000000', emailed: false });
    const c = b.customer || {}, pay = b.payment || {}, items = Array.isArray(b.items) ? b.items.slice(0, 40) : [];
    const clean = (v, n) => String(v || '').trim().slice(0, n);
    const cust = { name: clean(c.name, 80), phone: clean(c.phone, 20), email: clean(c.email, 120), city: clean(c.city, 60), zone: ['major', 'secondary', 'remote'].includes(c.zone) ? c.zone : 'secondary', address: clean(c.address, 300), notes: clean(c.notes, 300) };
    if (cust.name.length < 3 || !/^(\+92|0092|92|0)?3\d{9}$/.test(cust.phone) || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cust.email) || cust.address.length < 10 || !cust.city)
      return res.status(400).json({ error: 'Please check your details and try again.' });
    const S = await settings();
    if (S.comingSoon !== false) return res.status(403).json({ error: 'Orders open soon. Please follow our Instagram and WhatsApp channel for the launch date.' });
    const method = pay.method === 'online' ? 'online' : 'cod';
    if ((method === 'cod' && !S.payment.cod) || (method === 'online' && !S.payment.online)) return res.status(400).json({ error: 'That payment method is not available.' });
    const txnId = clean(pay.txnId, 60);
    if (method === 'online' && txnId.length < 5) return res.status(400).json({ error: 'Transaction ID is required for online payment.' });
    const ids = [...new Set(items.map(i => String(i.id)))].filter(x => /^[\w-]+$/.test(x));
    if (!ids.length) return res.status(400).json({ error: 'Your cart is empty.' });
    const rows = await sb('products?select=id,data&id=in.(' + ids.join(',') + ')');
    const map = Object.fromEntries(rows.map(r => [r.id, r.data]));
    let sub = 0, wt = 0; const lines = [];
    for (const it of items) {
      const p = map[it.id]; if (!p || p.hidden) return res.status(400).json({ error: 'An item in your cart is no longer available.' });
      const q = Math.max(1, Math.min(20, it.qty | 0));
      if ((p.stock | 0) < q) return res.status(400).json({ error: `Sorry, only ${p.stock | 0} of "${p.name}" left.` });
      const opt = {}; (p.options || []).forEach(o => { const v = it.opt && it.opt[o.name]; opt[o.name] = o.values.includes(v) ? v : o.values[0]; });
      lines.push({ id: it.id, name: p.name, price: p.price, qty: q, opt, image: p.images && p.images[0] });
      sub += p.price * q; wt += (p.weight || .5) * q;
    }
    let discount = 0, couponCode = ''; const cc = String(b.coupon || '').trim().toUpperCase();
    if (cc) {
      const c = (S.coupons || []).find(x => x.active !== false && String(x.code).toUpperCase() === cc);
      if (!c) return res.status(400).json({ error: 'This discount code is not valid.' });
      if (c.min && sub < c.min) return res.status(400).json({ error: 'Your order is below the minimum for this code.' });
      discount = c.type === 'fixed' ? Math.min(c.value, sub) : Math.round(sub * Math.min(100, c.value) / 100); couponCode = c.code;
    }
    const shipping = calcShipping(wt, cust.zone, sub, S, method);
    const order = { id: rid(), createdAt: Date.now(), status: 'pending', customer: cust, payment: { method, txnId }, items: lines, subtotal: sub, discount, coupon: couponCode, shipping, total: sub - discount + shipping, tracking: '' };
    await sb('orders', { method: 'POST', body: { id: order.id, data: Object.fromEntries(Object.entries(order).filter(e => e[0] !== 'id')) } });
    for (const l of lines) { const p = map[l.id]; p.stock = Math.max(0, (p.stock | 0) - l.qty); map[l.id] = p; await sb('products?on_conflict=id', { method: 'POST', body: { id: l.id, data: p } }); }

    let emailed = false;
    const payNote = method === 'online' ? `<p>We have received your transaction ID <b>${esc(txnId)}</b>. We will verify the payment and confirm your order shortly.</p>` : `<p>Please keep <b>${money(order.total)}</b> ready for the courier on delivery.</p>`;
    try {
      await mail(cust.email, `Order ${order.id} received - ${S.storeName}`, wrap(S, 'Thank you, ' + esc(cust.name.split(' ')[0]) + '!', `<p>Your order <b>${order.id}</b> has been placed.</p>${itemsHtml(order)}<p><b>Delivering to:</b><br>${esc(cust.address)}, ${esc(cust.city)}<br>${esc(cust.phone)}</p>${payNote}`));
      emailed = true;
    } catch (e) { console.error('customer email failed', e.message); }
    try {
      await mail(process.env.ADMIN_EMAIL || S.email, `New order ${order.id} - ${money(order.total)} (${method === 'cod' ? 'COD' : 'ONLINE'})`, wrap(S, 'New order', `<p><b>${esc(cust.name)}</b> · ${esc(cust.phone)} · ${esc(cust.email)}<br>${esc(cust.address)}, ${esc(cust.city)}</p>${itemsHtml(order)}<p>Payment: ${method === 'cod' ? 'Cash on Delivery' : 'Online — Txn ID <b>' + esc(txnId) + '</b>'}</p><p><a href="https://wa.me/92${cust.phone.replace(/\D/g, '').replace(/^(0092|92|0)/, '')}?text=${encodeURIComponent('Assalam o Alaikum ' + cust.name + ', your Zauq order ' + order.id + ' (' + money(order.total) + ') has been received. Please reply YES to confirm your address: ' + cust.address + ', ' + cust.city + '. Thank you for shopping with Zauq.')}"><b>Send WhatsApp confirmation to customer</b></a></p>${cust.notes ? '<p>Note: ' + esc(cust.notes) + '</p>' : ''}`));
    } catch (e) { console.error('admin email failed', e.message); }
    return res.status(200).json({ ok: true, id: order.id, emailed, order });
  } catch (e) { console.error(e); return res.status(500).json({ error: 'Could not place the order. Please try again or message us on WhatsApp.' }); }
};
