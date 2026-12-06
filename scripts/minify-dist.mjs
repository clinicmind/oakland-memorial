// 建置後壓縮 dist 內未壓縮的靜態 CSS／JS（public/assets 的原始檔保持可讀）。
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { transformSync } from 'esbuild';

const root = 'dist/assets';
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
let before = 0, after = 0, n = 0;
for (const f of walk(root)) {
  const loader = f.endsWith('.css') ? 'css' : f.endsWith('.js') ? 'js' : null;
  if (!loader) continue;
  const src = readFileSync(f, 'utf8');
  const out = transformSync(src, { loader, minify: true, legalComments: 'none' }).code;
  if (out.length < src.length) { writeFileSync(f, out); before += src.length; after += out.length; n++; }
}
console.log(`minified ${n} files: ${Math.round(before / 1024)} KB to ${Math.round(after / 1024)} KB`);
