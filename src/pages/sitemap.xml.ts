import type { APIRoute } from 'astro';
import { contentPaths } from '../lib/pages';
import { skillNames } from '../lib/toolkit';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const urls = contentPaths(skillNames()).map(
    (path) => `  <url><loc>${new URL(`${base}/${path}`, site)}</loc></url>`,
  );
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
