#!/usr/bin/env node
// 把 Tally 匯出的 CSV 轉成 src/content/memories/{en,zh-hant}/<日期>-<slug>.md。
// 用法：node scripts/import-memories.mjs <tally.csv> [--out <目錄>] [--dry-run]
//
// 只收：同意公開 = 是，且站主加的 approved 欄 = yes/true。
// 絕不讀取、不寫出聯絡信箱。文字會跳脫 Markdown 與 HTML，避免投稿內容變成連結或 script。
// 以文字的雜湊值去重（跨檔案、跨多次匯入都有效）。
//
// 預期欄位（比對時忽略大小寫、標點，只要標題「包含」關鍵字即可，中英文皆可）：
//   顯示姓名   name | 姓名 | 顯示
//   與他的關係 relationship | 關係
//   認識情境   where | when | 何時 | 何地 | 認識
//   回憶內容   memory | 回憶   （但不含 language | 語言）
//   回憶語言   language | 語言
//   聯絡信箱   email | 信箱 | mail   （只用來排除，不讀值）
//   公開同意   publish | 公開 | 發布 | 刊登 | consent | 同意（但不含 edit | 編修 | 修改）
//   編修同意   edit | 編修 | 編輯 | 修改   （目前不使用）
//   隱藏欄位   lang
//   送出時間   submitted | 送出 | 提交
//   核准       標題以 approved 開頭，或剛好是「核准」（站主自己加的欄）
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

// ---------- CSV（RFC 4180：引號、逗號、換行、雙引號跳脫） ----------
export function parseCsv(text) {
  const rows = [];
  let row = [], cell = '', q = false;
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); cell = '';
      if (row.some((x) => x.trim() !== '')) rows.push(row);
      row = [];
    } else cell += c;
  }
  row.push(cell);
  if (row.some((x) => x.trim() !== '')) rows.push(row);
  return rows;
}

// ---------- 欄位比對 ----------
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9\u3400-\u9fff]+/g, ' ').trim();
const has = (h, words) => words.some((w) => h.includes(w));

export function mapColumns(headers) {
  const hs = headers.map(norm);
  const used = new Set();
  const find = (test) => {
    const i = hs.findIndex((h, k) => !used.has(k) && test(h));
    if (i >= 0) used.add(i);
    return i;
  };
  const col = {};
  col.approved = find((h) => h.startsWith('approved') || ['核准', '已核准', '審核通過', '站主核准'].includes(h));
  col.email = find((h) => has(h, ['email', 'e mail', '信箱', '電子郵件', 'mail']));
  col.language = find((h) => has(h, ['language', '語言']));
  col.edit = find((h) => has(h, ['edit', '編修', '編輯', '修改']));
  col.consent = find((h) => has(h, ['publish', '公開', '發布', '刊登', 'consent', '同意']));
  col.relationship = find((h) => has(h, ['relationship', '關係']));
  col.context = find((h) => has(h, ['where', 'when', '何時', '何地', '認識']));
  col.name = find((h) => has(h, ['name', '姓名', '顯示']) && !has(h, ['submission']));
  col.text = find((h) => has(h, ['memory', '回憶']));
  col.lang = find((h) => h === 'lang');
  col.submitted = find((h) => has(h, ['submitted', '送出', '提交']));
  return col;
}

// ---------- 值的判斷 ----------
const FALSE = new Set(['', 'false', 'no', 'n', '0', '否', '未勾選', 'unchecked']);
const TRUE = new Set(['true', 'yes', 'y', '1', 'x', '是', '好', '核准', 'approved', 'ok', '✓', '✔']);
const isConsent = (v) => !FALSE.has(norm(v ?? ''));
const isApproved = (v) => TRUE.has(norm(v ?? ''));

const toLang = (v) => {
  const s = (v ?? '').toLowerCase();
  if (/\ben(glish)?\b|英/.test(s)) return 'en';
  if (/zh|中|chinese|hant/.test(s)) return 'zh-hant';
  return null;
};
const toRelationship = (v) => {
  const s = (v ?? '').toLowerCase();
  if (/學生|student/.test(s)) return 'student';
  if (/同事|colleague/.test(s)) return 'colleague';
  if (/朋友|friend/.test(s)) return 'friend';
  if (/家屬|家人|family/.test(s)) return 'family';
  return s.trim() ? 'other' : null;
};
const toDate = (v) => {
  const m = (v ?? '').match(/(\d{4})-(\d{2})-(\d{2})/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  const d = new Date(v ?? '');
  return Number.isNaN(d.getTime()) ? new Date().toISOString().slice(0, 10) : d.toISOString().slice(0, 10);
};

// ---------- 輸出 ----------
const clean = (s) => s.replace(/\r\n?/g, '\n').replace(/[ \t]+\n/g, '\n').trim();
export const textHash = (s) => createHash('sha256').update(s.replace(/\s+/g, ' ').trim().toLowerCase()).digest('hex').slice(0, 16);

// 跳脫 Markdown 與 HTML：投稿內容只會變成純文字段落。裸網址仍會被轉成連結，由站主在核准時把關。
export function escapeMd(s) {
  return clean(s)
    .replace(/[\\`*_[\]<>#|~&]/g, (c) => (c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : `\\${c}`))
    .replace(/^(\s*)([-+])/gm, '$1\\$2')
    .replace(/^(\s*\d+)([.)])/gm, '$1\\$2')
    .replace(/\n{3,}/g, '\n\n');
}
const yamlStr = (s) => JSON.stringify(s.replace(/\s+/g, ' ').trim());
const slugify = (s) => s.normalize('NFKD').replace(/[^\x00-\x7f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30);

function existingHashes(outDir) {
  const set = new Set();
  for (const lang of ['en', 'zh-hant']) {
    const dir = join(outDir, lang);
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir)) {
      if (!f.endsWith('.md')) continue;
      const m = readFileSync(join(dir, f), 'utf8').match(/^hash:\s*"?([0-9a-f]{16})"?\s*$/m);
      if (m) set.add(m[1]);
    }
  }
  return set;
}

export function importRows(rows, { outDir, dryRun = false } = {}) {
  const stats = { total: 0, written: 0, noConsent: 0, notApproved: 0, empty: 0, duplicate: 0, files: [], warnings: [] };
  if (rows.length < 2) { stats.warnings.push('CSV 沒有資料列。'); return stats; }
  const col = mapColumns(rows[0]);
  for (const need of ['text', 'consent', 'approved'])
    if (col[need] < 0) throw new Error(`找不到「${{ text: '回憶內容', consent: '公開同意', approved: 'approved（核准）' }[need]}」欄。請看檔頭的欄位說明。`);
  const seen = existingHashes(outDir);
  const get = (r, k) => (col[k] >= 0 ? (r[col[k]] ?? '') : '');
  for (const r of rows.slice(1)) {
    stats.total++;
    if (!isConsent(get(r, 'consent'))) { stats.noConsent++; continue; }
    if (!isApproved(get(r, 'approved'))) { stats.notApproved++; continue; }
    const text = clean(get(r, 'text'));
    if (!text) { stats.empty++; continue; }
    const hash = textHash(text);
    if (seen.has(hash)) { stats.duplicate++; continue; }
    seen.add(hash);
    const lang = toLang(get(r, 'language')) ?? toLang(get(r, 'lang')) ?? (/[\u3400-\u9fff]/.test(text) ? 'zh-hant' : 'en');
    const name = get(r, 'name').trim();
    const title = name || (lang === 'en' ? 'Anonymous' : '匿名');
    const rel = toRelationship(get(r, 'relationship'));
    const context = get(r, 'context').trim();
    const date = toDate(get(r, 'submitted'));
    const fm = [
      '---',
      `title: ${yamlStr(title)}`,
      ...(rel ? [`relationship: ${rel}`] : []),
      ...(context ? [`context: ${yamlStr(context)}`] : []),
      `date: "${date}"`,
      'consentToPublish: true',
      `lang: ${lang}`,
      `hash: "${hash}"`,
      '---',
      '',
    ].join('\n');
    const file = `${date}-${slugify(name) || 'memory'}-${hash.slice(0, 6)}.md`;
    const dir = join(outDir, lang);
    if (!dryRun) { mkdirSync(dir, { recursive: true }); writeFileSync(join(dir, file), `${fm}${escapeMd(text)}\n`); }
    stats.written++;
    stats.files.push(`${lang}/${file}`);
  }
  return stats;
}

// ---------- CLI ----------
if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const oi = args.indexOf('--out');
  const outDir = resolve(oi >= 0 ? args[oi + 1] : 'src/content/memories');
  const csv = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--out');
  if (!csv) { console.error('用法：node scripts/import-memories.mjs <tally.csv> [--out <目錄>] [--dry-run]'); process.exit(2); }
  try {
    const s = importRows(parseCsv(readFileSync(csv, 'utf8')), { outDir, dryRun });
    console.log(`${dryRun ? '[dry-run] ' : ''}讀取 ${s.total} 列，輸出到 ${outDir}`);
    console.log(`  寫入：${s.written}`);
    console.log(`  略過，未同意公開：${s.noConsent}`);
    console.log(`  略過，未核准（approved 不是 yes/true）：${s.notApproved}`);
    console.log(`  略過，重複：${s.duplicate}`);
    console.log(`  略過，內容空白：${s.empty}`);
    for (const f of s.files) console.log(`  + ${f}`);
    for (const w of s.warnings) console.log(`  ! ${w}`);
  } catch (e) {
    console.error(`錯誤：${e.message}`);
    process.exit(1);
  }
}
