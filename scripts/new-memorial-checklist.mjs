// 新紀念網站的殘留檢查：列出還留著前一位教授（Oakland）專屬字串的檔案。
// 用法：node scripts/new-memorial-checklist.mjs [額外字串 ...]
// 在 Oakland 原站執行時，會列出大量結果。這是正常的。新站清空後，應該回報 0 項。
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const OLD = [
  'Oakland', '1939', 'Macau', '澳門', 'ClinicMind', '臨床心語', '奧克蘭',
  'oakland-memorial', 'clinicmind.github.io', 'Gainesville', 'Austin', 'Insightwm',
  ...process.argv.slice(2),
];
const ROOTS = ['src', 'scripts', 'public', '.github', 'docs', 'README.md', 'package.json', 'package-lock.json', 'astro.config.mjs', 'site.config.ts', 'site.deploy.mjs'];
const SKIP_DIR = new Set(['node_modules', 'dist', '.git', '.astro', 'pagefind']);
const SKIP_FILE = new Set(['new-memorial-checklist.mjs', 'TEMPLATE_GUIDE.md']);
const TEXT = /\.(astro|ts|mjs|cjs|js|json|md|yaml|yml|css|svg|txt|html)$/;

const walk = (p) => {
  const st = statSync(p, { throwIfNoEntry: false });
  if (!st) return [];
  if (st.isFile()) return TEXT.test(p) && !SKIP_FILE.has(p.split('/').pop()) ? [p] : [];
  return readdirSync(p).flatMap((n) => (SKIP_DIR.has(n) ? [] : walk(join(p, n))));
};

const hits = new Map();
for (const f of ROOTS.flatMap(walk)) {
  const text = readFileSync(f, 'utf8');
  for (const w of OLD) {
    const n = text.split(w).length - 1;
    if (n) hits.set(f, [...(hits.get(f) ?? []), `${w}x${n}`]);
  }
}

if (!hits.size) {
  console.log('沒有殘留字串。');
  process.exit(0);
}
console.log(`仍有 ${hits.size} 個檔案含舊教授字串：`);
for (const [f, list] of [...hits].sort()) console.log(`  ${relative('.', f)}  ${list.join(' ')}`);
console.log('\n請逐一確認。docs/plan 與 src/content 的內容要整批換成新教授的資料。');
process.exit(1);
