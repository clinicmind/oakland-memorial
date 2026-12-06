// 驗證 dist/works.bib 與 dist/works.ris：括號平衡、key 唯一、RIS 每筆以 ER 結尾，且筆數與 works.yaml 相同。
// 用法：node scripts/check-citations.mjs [dist]
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';

const dist = process.argv[2] ?? 'dist';
const works = parse(readFileSync('src/content/data/works.yaml', 'utf8'));
const problems = [];

const bib = readFileSync(`${dist}/works.bib`, 'utf8');
const entries = bib.split(/\n\n+/).filter((e) => e.trim());
const keys = new Set();
for (const e of entries) {
  let depth = 0;
  for (const ch of e) { if (ch === '{') depth++; if (ch === '}') depth--; if (depth < 0) break; }
  const m = /^@(\w+)\{([^,]+),/.exec(e);
  if (!m) { problems.push(`bib: 無法解析 ${e.slice(0, 30)}`); continue; }
  if (depth !== 0) problems.push(`bib: 括號不平衡 ${m[2]}`);
  if (keys.has(m[2])) problems.push(`bib: key 重複 ${m[2]}`);
  keys.add(m[2]);
  if (!/\n\}$/.test(e.trim())) problems.push(`bib: 未以 } 結尾 ${m[2]}`);
}
if (entries.length !== works.length) problems.push(`bib: ${entries.length} 筆，works.yaml ${works.length} 筆`);

const ris = readFileSync(`${dist}/works.ris`, 'utf8');
const recs = ris.split(/\n\n+/).filter((e) => e.trim());
const ids = new Set();
for (const r of recs) {
  const lines = r.trim().split('\n');
  if (!lines[0].startsWith('TY  - ')) problems.push(`ris: 開頭不是 TY ${lines[0]}`);
  if (lines[lines.length - 1].trim() !== 'ER  -') problems.push(`ris: 未以 ER 結尾 ${lines[1]}`);
  if (lines.filter((l) => l.startsWith('ER  -')).length !== 1) problems.push(`ris: ER 數量不為 1 ${lines[1]}`);
  const id = /^ID  - (.+)$/m.exec(r)?.[1];
  if (ids.has(id)) problems.push(`ris: ID 重複 ${id}`);
  ids.add(id);
}
if (recs.length !== works.length) problems.push(`ris: ${recs.length} 筆，works.yaml ${works.length} 筆`);

console.log(`bib ${entries.length} 筆，ris ${recs.length} 筆，works.yaml ${works.length} 筆`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('citations 檢查通過');
