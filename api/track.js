const { sb, limited } = require('./_lib');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (limited(req, 'track', 15, 10 * 60 * 1000)) return res.status(429).json({ error: 'Too many attempts. Please wait a few minutes.' });
  try {
    const b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const id = String(b.id || '').trim().toUpperCase(), digits = String(b.phone || '').replace(/\D/g, '').slice(-10);
    if (!/^ZQ-[A-Z0-9]{4,10}$/.test(id) || digits.length < 10) return res.status(400).json({ error: 'Enter your order ID and phone number.' });
    const r = await sb('orders?id=eq.' + id + '&select=id,data');
    const o = r && r[0] && r[0].data;
    if (!o || String(o.customer.phone).replace(/\D/g, '').slice(-10) !== digits) return res.status(404).json({ error: 'No order found with that ID and phone number.' });
    res.status(200).json({ order: { id: r[0].id, status: o.status, tracking: o.tracking || '', total: o.total, items: o.items.map(i => ({ name: i.name, qty: i.qty, price: i.price })) } });
  } catch (e) { console.error(e); res.status(500).json({ error: 'Something went wrong. Please try again.' }); }
};
