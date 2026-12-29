import express from 'express';
import Vehicle from '../models/Vehicle.js';

const router = express.Router();

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function serveSitemap(_req, res, next) {
  try {
    const baseUrl = (process.env.SITE_URL || 'https://marwastartransport.com').replace(/\/$/, '');
    const vehicles = await Vehicle.find({ active: true })
      .select('slug _id updatedAt')
      .lean();

    const staticUrls = [
      { loc: '/', priority: '1.0', changefreq: 'weekly' },
      { loc: '/fleet', priority: '0.9', changefreq: 'daily' },
      { loc: '/gallery', priority: '0.85', changefreq: 'weekly' },
      { loc: '/solutions', priority: '0.8', changefreq: 'monthly' },
      { loc: '/about', priority: '0.7', changefreq: 'monthly' },
      { loc: '/contact', priority: '0.8', changefreq: 'monthly' },
      { loc: '/request-quote', priority: '0.9', changefreq: 'monthly' },
      { loc: '/privacy-policy', priority: '0.4', changefreq: 'yearly' },
      { loc: '/terms-and-conditions', priority: '0.4', changefreq: 'yearly' },
    ];

    const vehicleUrls = vehicles.map((v) => ({
      loc: `/fleet/${v.slug || v._id}`,
      priority: '0.85',
      changefreq: 'weekly',
      lastmod: v.updatedAt ? new Date(v.updatedAt).toISOString().slice(0, 10) : undefined,
    }));

    const allUrls = [...staticUrls, ...vehicleUrls];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (entry) =>
      `  <url><loc>${escapeXml(`${baseUrl}${entry.loc}`)}</loc>${
        entry.lastmod ? `<lastmod>${entry.lastmod}</lastmod>` : ''
      }<changefreq>${entry.changefreq}</changefreq><priority>${entry.priority}</priority></url>`
  )
  .join('\n')}
</urlset>`;

    res.header('Content-Type', 'application/xml; charset=utf-8');
    res.send(xml);
  } catch (error) {
    next(error);
  }
}

router.get('/sitemap.xml', serveSitemap);

export default router;
