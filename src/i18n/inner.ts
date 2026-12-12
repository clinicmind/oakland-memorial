import { site, type Lang } from '../../site.config';
import { url } from './url';
import dims from './photos.json';

// v3 內頁的介面字串與敘事順序。只有導覽用的標籤，沒有新的內容句。
export const narrative = ['life', 'honors', 'places', 'macau', 'legacy', 'works', 'learn', 'memories'] as const;
export type NarrKey = (typeof narrative)[number];

const names: Record<NarrKey, Record<Lang, string>> = {
  life: { 'zh-hant': '生平', en: 'Life' },
  honors: { 'zh-hant': '榮譽', en: 'Honors' },
  places: { 'zh-hant': '足跡', en: 'Places' },
  macau: { 'zh-hant': '澳門歲月', en: 'The Macau years' },
  legacy: { 'zh-hant': '傳承', en: 'Legacy' },
  works: { 'zh-hant': '學術貢獻', en: 'Works' },
  learn: { 'zh-hant': '學習', en: 'Learning' },
  memories: { 'zh-hant': '追思', en: 'Memorial' },
};
const paths: Record<NarrKey, string> = { life: 'life/', honors: 'honors/', places: 'places/', macau: 'macau/', legacy: 'legacy/', works: 'works/', learn: 'learn/', memories: 'memories/' };

export interface NavLink { label: string; href: string; kicker?: string }
export const ui = {
  'zh-hant': { cont: '繼續閱讀', next: '下一篇', prev: '上一篇', start: '從頭閱讀', back: '回到', toc: '本頁內容', of: '/' },
  en: { cont: 'Continue reading', next: 'Next', prev: 'Previous', start: 'Start from the beginning', back: 'Back to', toc: 'On this page', of: '/' },
} satisfies Record<Lang, unknown>;

export const linkTo = (lang: Lang, key: NarrKey, kicker?: string): NavLink => ({ label: names[key][lang], href: url(lang, paths[key]), kicker });

/** 敘事順序中的前後頁。 */
export function neighbours(lang: Lang, key: NarrKey): { prev: NavLink | null; next: NavLink | null } {
  const i = narrative.indexOf(key);
  const u = ui[lang];
  return {
    prev: i > 0 ? linkTo(lang, narrative[i - 1], u.prev) : null,
    next: i < narrative.length - 1 ? linkTo(lang, narrative[i + 1], u.next) : null,
  };
}

/** 小標：人名與敘事序號。非敘事頁只有人名。 */
export function eyebrow(lang: Lang, key?: NarrKey): string {
  if (!key) return site.person.name;
  return `${site.person.name}  ·  ${String(narrative.indexOf(key) + 1).padStart(2, '0')} / ${String(narrative.length).padStart(2, '0')}`;
}

/** 照片的 srcset（尺寸資料來自 photos.json）。 */
export function photoSet(name: string, sizes: string) {
  const img = (n: string) => `${import.meta.env.BASE_URL}assets/img/${n}`.replace(/\/{2,}/g, '/');
  const base = name.replace('.webp', '');
  const d = (dims as Record<string, { w: number; h: number }>)[name];
  const steps = [500, 960, 1280, 1920].filter((w) => w < d.w);
  const set = [...steps.map((w) => `${img(`${base}-${w}.webp`)} ${w}w`), `${img(name)} ${d.w}w`].join(', ');
  return { src: img(name), srcset: set, sizes, width: d.w, height: d.h };
}
