// 產生分享圖（1200x630 PNG），每種語言一張，輸出到 public/assets/og/。
// 用法：npm run og（需要 Chromium；本機可設 CHROMIUM_PATH）。圖用 site.config 的標題與 v3 設計色，沒有照片。
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { site, LOCALES, HTML_LANG } from '../site.config';

const font = (p: string) => pathToFileURL(resolve('node_modules', p)).href;
// v3：分享圖只用文字與設計色，不用照片（沒有他的授權肖像，也不用氛圍照）。
const strings = {
  'zh-hant': { kicker: '紀念網站', sub: '學校心理學家', years: `${site.person.born}-${site.person.died}` },
  en: { kicker: 'In memoriam', sub: 'School psychologist', years: `${site.person.born}-${site.person.died}` },
} as const;

const html = (lang: (typeof LOCALES)[number]) => {
  const t = strings[lang];
  const zh = lang === 'zh-hant';
  return `<!doctype html><html lang="${HTML_LANG[lang]}"><meta charset="utf-8"><style>
@import url(${font('@fontsource/noto-serif-tc/400.css')});
@import url(${font('@fontsource/noto-sans-tc/400.css')});
@font-face{font-family:S;src:url(${font('@fontsource-variable/source-serif-4/files/source-serif-4-latin-opsz-normal.woff2')});font-weight:200 900}
@font-face{font-family:F;src:url(${font('@fontsource-variable/libre-franklin/files/libre-franklin-latin-wght-normal.woff2')});font-weight:100 900}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;position:relative;overflow:hidden;background:#2e5a48;color:#f2f3ef;font-family:F,'Noto Sans TC',sans-serif}
.t{position:absolute;left:80px;top:80px;bottom:72px;width:960px;display:flex;flex-direction:column}
.k{font-size:26px;color:#d6dfda;font-weight:400}
h1{margin-top:auto;font-family:S,'Noto Serif TC',Georgia,serif;font-weight:400;font-size:${zh ? 70 : 96}px;line-height:1.1;letter-spacing:${zh ? 0 : '-0.02em'}}
.s{margin-top:28px;font-size:30px;color:#f2f3ef}
.y{margin-top:12px;font-size:30px;color:#d6dfda}
</style><div class="t"><div class="k">${t.kicker}</div><h1>${site.title[lang]}</h1><div class="s">${t.sub}</div><div class="y">${t.years}</div></div></html>`;
};

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox', '--allow-file-access-from-files'] });
mkdirSync('public/assets/og', { recursive: true });
for (const lang of LOCALES) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const f = resolve(tmpdir(), `og-${lang}.html`);
  writeFileSync(f, html(lang));
  await page.goto(pathToFileURL(f).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/assets/og/og-${lang}.png`, type: 'png' });
  await page.close();
}
await browser.close();
console.log('og images written');
