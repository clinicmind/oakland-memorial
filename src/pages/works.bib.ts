import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { toBibtex } from '../i18n/works';

// 建置時產生的靜態檔，不分語言。排序與著作頁相同（年份新到舊，再依標題）。
export const GET: APIRoute = async () => {
  const all = (await getCollection('works')).map((w) => ({ id: w.id, ...w.data }));
  all.sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
  return new Response(all.map(toBibtex).join('\n\n') + '\n', { headers: { 'Content-Type': 'application/x-bibtex; charset=utf-8' } });
};
