// /sitemap.xml: lists the pages Google should index (home, shop, policies, every visible product and category)
const { sb } = require('./_lib');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
module.exports = async (req, res) => {
  const base = (process.env.SITE_URL || ('https://' + (req.headers['x-forwarded-host'] || req.headers.host))).replace(/\/$/, '');
  const urls = ['/', '/shop.html', '/policy.html?p=delivery', '/policy.html?p=returns', '/policy.html?p=about'];
  try {
    const cats = await sb('categories?select=id');
    (cats || []).forEach(c => urls.push('/shop.html?cat=' + encodeURIComponent(c.id)));
    const prods = await sb('products?select=id,data');
    (prods || []).filter(p => !(p.data && p.data.hidden)).forEach(p => urls.push('/product.html?id=' + encodeURIComponent(p.id)));
  } catch (e) { console.error('sitemap', e.message); }
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(u => '<url><loc>' + esc(base + u) + '</loc></url>').join('\n') + '\n</urlset>';
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).send(xml);
};
