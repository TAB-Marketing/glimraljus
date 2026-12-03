import type { APIRoute } from 'astro';
import { projects, posts, guides } from '../data/site';

const paths = [
  '/',
  '/tjanster/',
  '/tjanster/ljusradgivning/',
  '/tjanster/inomhusbelysning/',
  '/tjanster/utomhusbelysning/',
  '/projekt/',
  ...projects.map((p) => `/projekt/${p.slug}/`),
  '/guider/',
  ...guides.map((g) => `/guider/${g.slug}/`),
  '/om-glimra-ljusdesign-i-goteborg/',
  '/nyheter/',
  ...posts.map((p) => `/${p.slug}/`),
  '/faq/',
  '/kontakt/',
  '/integritetspolicy/',
];

export const GET: APIRoute = ({ site }) => {
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
