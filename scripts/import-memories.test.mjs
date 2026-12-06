// 簡單測試：node scripts/import-memories.test.mjs
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { importRows, parseCsv } from './import-memories.mjs';

const out = mkdtempSync(join(tmpdir(), 'mem-'));
const rows = parseCsv(readFileSync(new URL('./fixtures/tally-sample.csv', import.meta.url), 'utf8'));
const s = importRows(rows, { outDir: out });
assert.equal(s.total, 6);
assert.equal(s.written, 3);
assert.equal(s.notApproved, 1);
assert.equal(s.noConsent, 1);
assert.equal(s.duplicate, 1);
assert.equal(readdirSync(join(out, 'en')).length, 2);
assert.equal(readdirSync(join(out, 'zh-hant')).length, 1);
const all = ['en', 'zh-hant']
  .flatMap((l) => readdirSync(join(out, l)).map((f) => readFileSync(join(out, l, f), 'utf8')))
  .join('\n');
assert.ok(!all.includes('@example.com'), '不可寫出信箱');
assert.ok(!all.includes('<script>'), 'HTML 必須跳脫');
assert.ok(all.includes('title: "Anonymous"'));
assert.ok(s.files.every((f) => /^(en|zh-hant)\/\d{4}-\d{2}-\d{2}-.+\.md$/.test(f)));
// 再匯入一次：全部視為重複
assert.equal(importRows(rows, { outDir: out }).written, 0);
console.log('import-memories 測試通過');
