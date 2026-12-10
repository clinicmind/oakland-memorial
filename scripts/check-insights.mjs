// 檢查 src/i18n/insights.ts：用另一套簡單迴圈重算，確認總數等於 works.yaml 的筆數。
// 執行：npm run test:insights  （等同 node --import tsx scripts/check-insights.mjs）
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { parse } from 'yaml';
import { computeInsights, insText } from '../src/i18n/insights.ts';

const works = parse(readFileSync(new URL('../src/content/data/works.yaml', import.meta.url), 'utf8'));
const r = computeInsights(works);
let n = 0;
const ok = (name, fn) => { fn(); n++; console.log(`ok  ${name}`); };

// 獨立重算
const yamlCount = works.length;
const tagCount = works.reduce((s, w) => s + new Set(w.topics).size, 0);
const perTopic = {};
for (const w of works) for (const t of new Set(w.topics)) perTopic[t] = (perTopic[t] ?? 0) + 1;
const noVenue = works.filter((w) => !w.venue || !w.venue.trim()).length;

ok(`recordCount equals works.yaml (${yamlCount})`, () => assert.equal(r.recordCount, yamlCount));
ok('sum of period records equals works.yaml', () => assert.equal(r.periods.reduce((s, p) => s + p.records, 0), yamlCount));
ok('sum of period topic cells equals topic tag count', () => assert.equal(r.periods.reduce((s, p) => s + Object.values(p.byTopic).reduce((a, b) => a + b, 0), 0), tagCount));
ok('topicTagCount equals tag count', () => assert.equal(r.topicTagCount, tagCount));
ok('per-topic totals equal works.yaml', () => assert.deepEqual(r.topicTotals, perTopic));
ok('per-topic sum over periods equals topic total', () => {
  for (const t of Object.keys(perTopic)) assert.equal(r.periods.reduce((s, p) => s + p.byTopic[t], 0), perTopic[t]);
});
ok('every record falls inside its period', () => {
  for (const w of works) { const p = r.periods.find((p) => w.year >= p.start && w.year <= p.end); assert.ok(p, w.id); }
  assert.equal(r.periods.every((p, i) => i === 0 || p.start === r.periods[i - 1].end + 1), true);
});
ok('topic ranges match min and max year', () => {
  for (const g of r.topicRanges) {
    const ys = works.filter((w) => w.topics.includes(g.topic)).map((w) => w.year);
    assert.equal(g.first, Math.min(...ys)); assert.equal(g.last, Math.max(...ys)); assert.equal(g.records, perTopic[g.topic]);
  }
});
ok('venues: counts recomputed by exact string', () => {
  const m = {};
  for (const w of works) if (w.venue?.trim()) m[w.venue.trim()] = (m[w.venue.trim()] ?? 0) + 1;
  const exp = Object.entries(m).filter(([, c]) => c >= 3);
  assert.equal(r.venues.length, exp.length);
  for (const v of r.venues) assert.equal(v.records, m[v.venue]);
  assert.equal(r.noVenue, noVenue);
  assert.equal(Object.values(m).reduce((a, b) => a + b, 0) + noVenue, yamlCount);
});
ok('collaborators: independent recomputation (exact-initials rule plus prefix rule)', () => {
  const all = new Set(works.flatMap((w) => w.authors));
  const strip = (x) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const fam = (a) => strip((a.includes(',') ? a.split(',')[0] : a.trim().split(/\s+/).pop()).trim());
  const giv = (a) => (a.includes(',') ? a.slice(a.indexOf(',') + 1) : a.trim().split(/\s+/).slice(0, -1).join(' ')).trim();
  const toks = (a) => giv(a).split(/[\s.]+/).filter(Boolean).map(strip);
  const ini = (a) => giv(a).split(/[\s.\-]+/).filter(Boolean).map((p) => strip(p)[0]).join('');
  const him = (a) => fam(a) === 'oakland' && ini(a).startsWith('t');
  const names = [...all].filter((a) => !him(a));
  const tc = (x, y) => x === y || (x.length === 1 && y.startsWith(x)) || (y.length === 1 && x.startsWith(y));
  const prefix = (a, b) => { const x = toks(a), y = toks(b); const [s, l] = x.length <= y.length ? [x, y] : [y, x]; return s.length > 0 && s.every((t, i) => tc(t, l[i])); };
  // 步驟一：姓加縮寫相同。步驟二：前綴規則，以各組最長寫法比較。
  const g1 = {};
  for (const a of names) (g1[`${fam(a)}|${ini(a)}`] ??= []).push(a);
  const longest = (arr) => [...arr].sort((a, b) => toks(b).length - toks(a).length || b.length - a.length || a.localeCompare(b))[0];
  const ks = Object.keys(g1);
  const label = Object.fromEntries(ks.map((k) => [k, k]));
  let changed = true;
  while (changed) {
    changed = false;
    for (const x of ks) for (const y of ks) {
      if (x < y && fam(g1[x][0]) === fam(g1[y][0]) && label[x] !== label[y] && prefix(longest(g1[x]), longest(g1[y]))) {
        const from = label[y], to = label[x];
        for (const k of ks) if (label[k] === from) label[k] = to;
        changed = true;
      }
    }
  }
  const clusters = {};
  for (const k of ks) (clusters[label[k]] ??= []).push(k);
  const person = {}; // author string -> cluster id
  for (const members of Object.values(clusters)) {
    const okc = members.every((x, i) => members.slice(i + 1).every((y) => prefix(longest(g1[x]), longest(g1[y]))));
    for (const k of members) for (const a of g1[k]) person[a] = okc ? members.slice().sort().join('+') : k;
  }
  const rec = {};
  for (const w of works) for (const id of new Set(w.authors.filter((a) => !him(a)).map((a) => person[a]))) (rec[id] ??= new Set()).add(w.id);
  const exp = Object.entries(rec).filter(([, s]) => s.size >= 3);
  assert.equal(r.collaborators.length, exp.length);
  const expCounts = exp.map(([, s]) => s.size).sort((a, b) => b - a);
  assert.deepEqual(r.collaborators.map((c) => c.records).slice().sort((a, b) => b - a), expCounts);
  for (const c of r.collaborators) {
    assert.equal(c.records, rec[person[c.variants[0]]].size, c.name);
    assert.ok(all.has(c.name), `name not in works.yaml: ${c.name}`);
    assert.ok(c.variants.every((v) => all.has(v) && person[v] === person[c.name]));
    assert.equal(c.name, longest(c.variants), 'display name is the longest form');
    assert.ok(c.records >= 3 && c.first <= c.last);
    assert.equal(him(c.name), false);
  }
  for (let i = 1; i < r.collaborators.length; i++) assert.ok(r.collaborators[i - 1].records >= r.collaborators[i].records);
  // 合併清單：每個 into/from 都是同一個人，且 from 與 into 不同字串
  for (const m of r.merges) for (const f of m.from) assert.equal(person[f], person[m.into]);
});
ok('prefix rule merges the known pairs', () => {
  const find = (n) => r.collaborators.find((c) => c.variants.includes(n));
  assert.equal(find('Glutting, Joseph'), find('Glutting, Joseph J.'));
  assert.equal(find('Wechsler, Solange'), find('Wechsler, Solange Muglia'));
  assert.equal(r.collaborators.filter((c) => /^Glutting/.test(c.name)).length, 1);
});
ok('he is never listed as a co-author; other Oaklands are kept', () => {
  assert.equal(r.collaborators.some((c) => /^oakland\|t/.test(c.key)), false);
});
ok('no em dash or en dash in page text', () => {
  const s = JSON.stringify(insText, (k, v) => (typeof v === 'function' ? v(3, 3, 3) : v));
  assert.equal(/[–—]/.test(s), false);
  const fs = [insText.en.s1Alt, insText['zh-hant'].s1Alt].map((f) => f(r.periods[0], r.periods[0], r.periods[0]));
  assert.equal(fs.some((x) => /[–—]/.test(x)), false);
});
ok('every text variant carries the catalogue caveat', () => {
  assert.match(insText.en.frame, /catalogue \(from Crossref; not complete\)/);
  assert.match(insText['zh-hant'].frame, /本站目錄中的紀錄（來自 Crossref，不完整）/);
});

console.log(`\n${n} checks passed. Records: ${r.recordCount}, periods: ${r.periods.length}, co-authors >=3: ${r.collaborators.length}, venues >=3: ${r.venues.length}.`);
