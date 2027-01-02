import express from 'express';
import Vehicle from '../models/Vehicle.js';

const router = express.Router();

const SERVICE_SLUGS = [
  'refrigerated-truck-rental-abu-dhabi',
  'chiller-truck-rental-abu-dhabi',
  'freezer-truck-rental-abu-dhabi',
  'commercial-box-truck-rental-abu-dhabi',
  'chiller-van-rental-abu-dhabi',
  'freezer-van-rental-abu-dhabi',
  'monthly-truck-rental-abu-dhabi',
  'frozen-food-transportation-abu-dhabi',
  'pharmaceutical-transportation-abu-dhabi',
];

const BLOG_SLUGS = [
  'choosing-refrigerated-vs-chiller-truck-abu-dhabi',
  'monthly-commercial-truck-rental-guide-abu-dhabi',
  'cold-chain-best-practices-frozen-food-abu-dhabi',
  'preparing-business-commercial-truck-quote-abu-dhabi',
];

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
      { loc: '/about', priority: '0.8', changefreq: 'monthly' },
      { loc: '/services', priority: '0.9', changefreq: 'weekly' },
      { loc: '/truck-rental-abu-dhabi', priority: '0.9', changefreq: 'weekly' },
      ...SERVICE_SLUGS.map((slug) => ({
        loc: `/${slug}`,
        priority: '0.9',
        changefreq: 'monthly',
      })),
      { loc: '/fleet', priority: '0.85', changefreq: 'daily' },
      { loc: '/gallery', priority: '0.8', changefreq: 'weekly' },
      { loc: '/solutions', priority: '0.75', changefreq: 'monthly' },
      { loc: '/blog', priority: '0.8', changefreq: 'weekly' },
      ...BLOG_SLUGS.map((slug) => ({
        loc: `/blog/${slug}`,
        priority: '0.75',
        changefreq: 'monthly',
      })),
      { loc: '/contact', priority: '0.85', changefreq: 'monthly' },
      { loc: '/request-quote', priority: '0.9', changefreq: 'monthly' },
      { loc: '/privacy-policy', priority: '0.4', changefreq: 'yearly' },
      { loc: '/terms-and-conditions', priority: '0.4', changefreq: 'yearly' },
    ];

    const vehicleUrls = vehicles.map((v) => ({
      loc: `/fleet/${v.slug || v._id}`,
      priority: '0.8',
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
