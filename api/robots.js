// /robots.txt: let Google crawl the shop, keep it out of admin, API and private pages
module.exports = (req, res) => {
  const base = (process.env.SITE_URL || ('https://' + (req.headers['x-forwarded-host'] || req.headers.host))).replace(/\/$/, '');
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600');
  res.status(200).send(['User-agent: *', 'Allow: /', 'Disallow: /admin/', 'Disallow: /api/', 'Disallow: /cart.html', 'Disallow: /checkout.html', 'Disallow: /success.html', 'Disallow: /track.html', '', 'Sitemap: ' + base + '/sitemap.xml', ''].join('\n'));
};
