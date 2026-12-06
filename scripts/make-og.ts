// 產生分享圖（1200x630 PNG），每種語言一張，輸出到 public/assets/og/。
// 用法：npm run og（需要 Chromium；本機可設 CHROMIUM_PATH）。圖用 site.config 的標題、站台設計色與 hero 替代照片。
// 照片是授權的替代照片（見 credits.json），圖上標示作者與授權。不使用任何 AI 生成的教授影像。
import { chromium } from 'playwright';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { site, LOCALES, HTML_LANG } from '../site.config';

const credits = JSON.parse(readFileSync('public/assets/img/credits.json', 'utf8')) as { photos: { file: string; by: string; licence: string }[] };
const hero = 'photo-f158008636.webp';
const c = credits.photos.find((p) => p.file === hero)!;
const photo = pathToFileURL(resolve('public/assets/img', hero)).href;
const font = (p: string) => pathToFileURL(resolve('node_modules', p)).href;
const strings = {
  'zh-hant': { kicker: '紀念網站', sub: '學校心理學家', years: `${site.person.born}-${site.person.died}`, credit: `照片：${c.by}，${c.licence}` },
  en: { kicker: 'In memoriam', sub: 'School psychologist', years: `${site.person.born}-${site.person.died}`, credit: `Photo: ${c.by}, ${c.licence}` },
} as const;

const html = (lang: (typeof LOCALES)[number]) => {
  const t = strings[lang];
  const zh = lang === 'zh-hant';
  return `<!doctype html><html lang="${HTML_LANG[lang]}"><meta charset="utf-8"><style>
@import url(${font('@fontsource/noto-sans-tc/500.css')});
@font-face{font-family:A;src:url(${font('@fontsource-variable/albert-sans/files/albert-sans-latin-wght-normal.woff2')});font-weight:100 900}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;position:relative;overflow:hidden;background:#1f3038;color:#f7f9fa;font-family:A,'Noto Sans TC',sans-serif}
.bg{position:absolute;inset:0;background:url(${photo}) center/cover}
.sh{position:absolute;inset:0;background:linear-gradient(90deg,#1f3038 0%,rgba(31,48,56,.92) 45%,rgba(31,48,56,.35) 100%)}
.t{position:absolute;left:80px;top:80px;bottom:72px;width:760px;display:flex;flex-direction:column}
.k{font-size:26px;letter-spacing:.14em;text-transform:uppercase;color:#9ea7ab;font-weight:500}
h1{margin-top:auto;font-weight:${zh ? 500 : 400};font-size:${zh ? 76 : 84}px;line-height:1.1;letter-spacing:${zh ? 0 : '-0.03em'}}
.s{margin-top:28px;font-size:30px;color:#cfd6d9}
.y{margin-top:12px;font-size:30px;color:#9ea7ab}
.c{position:absolute;right:28px;bottom:20px;font-size:16px;color:rgba(247,249,250,.7)}
</style><div class="bg"></div><div class="sh"></div>
<div class="t"><div class="k">${t.kicker}</div><h1>${site.title[lang]}</h1><div class="s">${t.sub}</div><div class="y">${t.years}</div></div>
<div class="c">${t.credit}</div></html>`;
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
