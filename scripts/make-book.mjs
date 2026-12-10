// 把 /zh-hant/book/ 與 /en/book/ 印成 A4 PDF。用法：先 npm run build，再 npm run book。
// 輸出：public/assets/book/oakland-memorial-<lang>.pdf；dist 已存在時一併複製進 dist/assets/book/。
// 需要 Chromium；本機可設 CHROMIUM_PATH。
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { mkdirSync, copyFileSync, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { BASE_PATH } from '../site.deploy.mjs';

const DIST = resolve('dist');
if (!existsSync(join(DIST, 'zh-hant', 'book', 'index.html')) && !existsSync(join(DIST, BASE_PATH, 'zh-hant', 'book', 'index.html'))) {
  console.error('dist/ 沒有 book 頁。請先執行 npm run build。');
  process.exit(1);
}
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json' };

// dist 依 BASE_PATH 建置；伺服器把 BASE_PATH 底下的路徑對應到 dist。
const server = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.startsWith(BASE_PATH)) p = p.slice(BASE_PATH.length);
    let f = normalize(join(DIST, p));
    if (!f.startsWith(DIST)) throw new Error('bad path');
    if ((await stat(f).catch(() => null))?.isDirectory()) f = join(f, 'index.html');
    const data = await readFile(f);
    res.writeHead(200, { 'Content-Type': MIME[extname(f)] ?? 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404).end('not found');
  }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const origin = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox'] });
mkdirSync('public/assets/book', { recursive: true });
const hasDist = existsSync(DIST);
for (const lang of ['zh-hant', 'en']) {
  const page = await browser.newPage();
  await page.goto(`${origin}${BASE_PATH}/${lang}/book/`, { waitUntil: 'networkidle' });
  await page.emulateMedia({ media: 'print' });
  await page.evaluate(() => document.fonts.ready);
  const out = `public/assets/book/oakland-memorial-${lang}.pdf`;
  await page.pdf({ path: out, format: 'A4', printBackground: false, preferCSSPageSize: true });
  if (hasDist) {
    mkdirSync(join(DIST, 'assets', 'book'), { recursive: true });
    copyFileSync(out, join(DIST, 'assets', 'book', `oakland-memorial-${lang}.pdf`));
  }
  console.log(`${out}  ${(statSync(out).size / 1048576).toFixed(2)} MB`);
  await page.close();
}
await browser.close();
server.close();
