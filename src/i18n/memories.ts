import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../../site.config';

export type Memory = CollectionEntry<'memories'>;
// 追思內容一律當純文字輸出（不轉 Markdown、不自動變連結），避免投稿中的網址或標記被渲染。
export const memPlain = (b: string) => b.replace(/\\([\\`*_\[\]<>#|~+\-.)])/g, '$1').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
export const memParas = (m: Memory) => memPlain(m.body ?? '').split(/\n{2,}/).map((x) => x.trim()).filter(Boolean);
export const langOf = (m: Memory) => m.data.lang ?? m.id.split('/')[0];

/** 追思牆資料：只含已同意公開的回憶。同語言的依「日期新到舊、order 小到大」排序。 */
export async function loadWall(lang: Lang) {
  const other: Lang = lang === 'en' ? 'zh-hant' : 'en';
  const all = (await getCollection('memories')).filter((m) => m.data.consentToPublish === true);
  const mine = all
    .filter((m) => langOf(m) === lang)
    .sort((a, b) => (b.data.date ?? '').localeCompare(a.data.date ?? '') || (a.data.order ?? 99) - (b.data.order ?? 99) || b.id.localeCompare(a.id));
  // 另一語言的「原文」，且本語言還沒有它的翻譯，才算「另一語言才有的回憶」。
  const translated = new Set(mine.map((m) => m.data.translationOf).filter(Boolean));
  const otherCount = all.filter((m) => langOf(m) === other && !m.data.translationOf && !translated.has(m.id)).length;
  return { mine, count: mine.length, otherCount };
}

export const countText = (lang: Lang, n: number) =>
  lang === 'en' ? `${n} ${n === 1 ? 'memory' : 'memories'} so far` : `目前有 ${n} 則回憶`;

export const bylineOf = (m: Memory, lang: Lang, rel: Record<string, Record<Lang, string>>) => {
  const d = m.data;
  if (d.heading) return [d.title, d.context ?? (d.relationship ? rel[d.relationship][lang] : '')].filter(Boolean).join(lang === 'en' ? ', ' : '，');
  return [d.title, d.relationship ? rel[d.relationship][lang] : '', d.context ?? ''].filter(Boolean).join(' · ');
};
