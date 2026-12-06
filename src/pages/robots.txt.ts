import type { APIRoute } from 'astro';
import { PREVIEW } from '../../site.config';

// 公開與預覽由 site.config.ts 的 PREVIEW 一個開關決定。
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(`${import.meta.env.BASE_URL}/sitemap-index.xml`.replace(/\/{2,}/g, '/'), site).href;
  const body = PREVIEW
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
