import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { toRis } from '../i18n/works';

export const GET: APIRoute = async () => {
  const all = (await getCollection('works')).map((w) => ({ id: w.id, ...w.data }));
  all.sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
  return new Response(all.map(toRis).join('\n\n') + '\n', { headers: { 'Content-Type': 'application/x-research-info-systems; charset=utf-8' } });
};
