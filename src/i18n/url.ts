import { CANDLE_FORM_URL, HTML_LANG, MEMORY_FORM_URL, type Lang } from '../../site.config';
// 站內連結。目錄式網址以斜線結尾；帶錨點（#id）的不再加斜線。
export const url = (lang: Lang | string, path = '') => {
  const joined = `${import.meta.env.BASE_URL}/${lang}/${path}`.replace(/\/{2,}/g, '/');
  return joined.includes('#') ? joined : joined.replace(/([^/])$/, '$1/');
};

// 投稿按鈕的目標。表單網址已設定時，連到外部表單並帶 ?lang=（純連結，不載入第三方 script）。
// 尚未設定（null）時，連到本站的說明頁。
export const memoryFormHref = (lang: Lang): string | null => {
  if (!MEMORY_FORM_URL) return null;
  const u = new URL(MEMORY_FORM_URL);
  u.searchParams.set('lang', HTML_LANG[lang]);
  return u.toString();
};
export const shareHref = (lang: Lang) => memoryFormHref(lang) ?? url(lang, 'memories/');

// 點燈按鈕的目標。表單以 ?lang=zh-hant／en 分語言（T009 設定）。
export const candleFormHref = (lang: Lang): string | null => {
  if (!CANDLE_FORM_URL) return null;
  const u = new URL(CANDLE_FORM_URL);
  u.searchParams.set('lang', lang);
  return u.toString();
};
