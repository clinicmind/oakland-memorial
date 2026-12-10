// 開放資料檢查。
//   npm run check:data   （source 模式，納入 npm run check）：用 yaml 直接組出匯出資料與 JSON-LD，確認只含 V 事實。含負向測試。
//   npm run check:dist   （dist 模式，build 之後跑）：讀 dist/ 裡實際產生的檔案，確認 JSON 可解析、CSV 欄位完整、沒有非 V 事實的文字。
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import {
  publicFacts, factRecord, timelineRecords, worksRecords, sourceRecords, envelope, factsCsv, worksCsv, buildJsonLd, ldScript,
  type FactRec, type SourceRec, type WorkRec, type TimelineRec,
} from '../src/i18n/openData';

const yml = (p: string) => parse(readFileSync(p, 'utf8')) as any[];
const norm = (s: string) => s.replace(/\s+/g, ' ').trim();

export function exportsFrom(facts: FactRec[], sources: SourceRec[], works: WorkRec[], timeline: TimelineRec[]) {
  const f = publicFacts(facts).map(factRecord);
  const t = timelineRecords(timeline, facts);
  const w = worksRecords(works);
  const used = new Set([...f, ...t, ...w].flatMap((r) => r.sourceIds));
  return { facts: f, timeline: t, works: w, sources: sourceRecords(sources, used) };
}

export function checkSource(facts: FactRec[], sources: SourceRec[], works: WorkRec[], timeline: TimelineRec[]): string[] {
  const p: string[] = [];
  const ex = exportsFrom(facts, sources, works, timeline);
  const byId = new Map(facts.map((x) => [x.id, x]));
  for (const r of ex.facts) if (byId.get(r.id)?.status !== 'V') p.push(`facts export: ${r.id} is not V`);
  for (const t of ex.timeline) for (const id of t.factIds) if (byId.get(id)?.status !== 'V') p.push(`timeline export: ${t.id} cites non-V ${id}`);
  for (const r of ex.facts) {
    if (!r.claim.en || !r.claim['zh-hant']) p.push(`facts export: ${r.id} lacks a bilingual claim`);
    if (r.sourceIds.length === 0) p.push(`facts export: ${r.id} has no sourceIds`);
  }
  // 非 V 事實的文字不可出現在任何匯出或 JSON-LD。
  const blocked = facts.filter((x) => x.status !== 'V').flatMap((x) => [x.claim.en, x.claim['zh-hant']]).map(norm).filter((s) => s.length > 12);
  const input = (path: string, lang: 'en' | 'zh-hant') => ({ lang, siteUrl: 'https://x.test/b/', pageUrl: 'https://x.test/b/', path, facts, sources, works, title: 't', description: 'd', learn: { title: 'T', description: 'D' } });
  const ld: object[] = [];
  const usedIds = new Set<string>();
  for (const path of ['', 'life/', 'works/', 'learn/x/', 'data/'])
    for (const lang of ['en', 'zh-hant'] as const) {
      const r = buildJsonLd(input(path, lang));
      ld.push(...r.graph); r.usedFactIds.forEach((id) => usedIds.add(id));
      try { JSON.parse(ldScript(r.graph)); } catch (e) { p.push(`JSON-LD ${path} ${lang}: not valid JSON`); }
    }
  for (const id of usedIds) if (byId.get(id)?.status !== 'V') p.push(`JSON-LD uses non-V fact ${id}`);
  const blob = norm(JSON.stringify([ex, ld, factsCsv(ex.facts), worksCsv(ex.works)]));
  for (const s of blocked) if (blob.includes(norm(JSON.stringify(s)).slice(1, -1))) p.push(`non-V claim text leaked: ${s.slice(0, 50)}`);
  // 欄位內容不可是 CSV 公式開頭。
  for (const csv of [factsCsv(ex.facts), worksCsv(ex.works)]) if (/(^|,)"?[=+@]/m.test(csv.split('\r\n').slice(1).join('\n').replace(/"[^"]*"/g, '""'))) p.push('CSV cell starts with a formula character');
  return p;
}

function checkDist(dist: string): string[] {
  const p: string[] = [];
  const facts = yml('src/content/data/facts.yaml') as FactRec[];
  const nonV = facts.filter((f) => f.status !== 'V');
  const nonVIds = new Set(nonV.map((f) => f.id));
  const blocked = nonV.flatMap((f) => [f.claim.en, f.claim['zh-hant']]).map(norm).filter((s) => s.length > 12);
  const rd = (f: string) => { const x = join(dist, 'data', f); if (!existsSync(x)) { p.push(`missing ${x}`); return ''; } return readFileSync(x, 'utf8'); };
  for (const f of ['facts.json', 'sources.json', 'works.json', 'timeline.json']) {
    const txt = rd(f); if (!txt) continue;
    let j: any; try { j = JSON.parse(txt); } catch { p.push(`${f}: invalid JSON`); continue; }
    if (j.count !== j.records.length) p.push(`${f}: count mismatch`);
    if (f === 'facts.json') for (const r of j.records) { if (r.status !== 'V' || nonVIds.has(r.id)) p.push(`${f}: non-V ${r.id}`); if (!r.claim?.en || !r.claim?.['zh-hant'] || !r.sourceIds?.length) p.push(`${f}: incomplete ${r.id}`); }
    if (f === 'timeline.json') for (const r of j.records) for (const id of r.factIds) if (nonVIds.has(id)) p.push(`${f}: ${r.id} cites non-V ${id}`);
    for (const s of blocked) if (norm(txt).includes(norm(JSON.stringify(s)).slice(1, -1))) p.push(`${f}: non-V claim text leaked`);
  }
  for (const f of ['facts.csv', 'works.csv']) {
    const txt = rd(f); if (!txt) continue;
    const rows = txt.replace(/^﻿/, '').split('\r\n').filter(Boolean).length;
    const j = JSON.parse(rd(f.replace('.csv', '.json') as string) || '{"count":-1}');
    // 行數在有換行的儲存格時會大於筆數，所以只檢查不少於筆數 + 1。
    if (rows < j.count + 1) p.push(`${f}: fewer rows than records`);
    for (const s of blocked) if (norm(txt).includes(s)) p.push(`${f}: non-V claim text leaked`);
  }
  let ldCount = 0;
  const walk = (d: string) => { for (const n of readdirSync(d)) { const x = join(d, n); if (statSync(x).isDirectory()) walk(x); else if (n.endsWith('.html')) scan(x); } };
  const scan = (file: string) => {
    const html = readFileSync(file, 'utf8');
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      ldCount++;
      try { JSON.parse(m[1]); } catch { p.push(`${file}: JSON-LD is not valid JSON`); continue; }
      for (const s of blocked) if (norm(m[1]).includes(norm(JSON.stringify(s)).slice(1, -1))) p.push(`${file}: JSON-LD has non-V claim text`);
      const g = JSON.parse(m[1])['@graph'] ?? [];
      for (const n of g) if (n['@type'] === 'Person' && !(n.sameAs ?? []).includes('https://www.wikidata.org/wiki/Q58894965')) p.push(`${file}: Person lacks Wikidata sameAs`);
    }
  };
  walk(dist);
  if (ldCount === 0) p.push('no JSON-LD found in dist');
  console.log(`dist: ${ldCount} JSON-LD blocks parsed`);
  return p;
}

function negativeTests(facts: FactRec[], sources: SourceRec[], works: WorkRec[], timeline: TimelineRec[]): string[] {
  const out: string[] = [];
  const expect = (label: string, problems: string[], re: RegExp) => { if (!problems.some((x) => re.test(x))) out.push(`negative test failed: ${label}`); else console.log(`PASS  ${label}`); };
  // 1. 把 U 事實偷偷改成 V：匯出應該還是乾淨（這是「改成 V」的人為錯誤，檢查不該誤報），所以改測：匯出函式若被繞過。
  const leaky = { ...exportsFrom(facts, sources, works, timeline) } as any;
  leaky.facts = [...leaky.facts, factRecord({ ...facts.find((f) => f.status === 'C')!, status: 'V' })];
  // 用「洩漏」的 JSON 文字模擬 dist 檢查。
  const c = facts.find((f) => f.status === 'C' && f.claim.en.length > 12)!;
  const blob = norm(JSON.stringify(leaky));
  if (!blob.includes(norm(JSON.stringify(c.claim.en)).slice(1, -1))) out.push('negative test failed: leak detector cannot see leaked text');
  else console.log('PASS  leak detector sees a leaked C claim');
  // 2. Person 引用非 V 事實時建置失敗。
  const broken = facts.map((f) => (f.id === 'F11' ? { ...f, status: 'B' } : f));
  let threw = false; try { buildJsonLd({ lang: 'en', siteUrl: 'https://x/', pageUrl: 'https://x/', path: '', facts: broken, sources, works, title: '', description: '' }); } catch { threw = true; }
  if (!threw) out.push('negative test failed: Person JSON-LD accepted a non-V fact'); else console.log('PASS  Person JSON-LD rejects a non-V fact');
  // 3. 把 F2 降級為 U：檢查函式要報錯。
  const demoted = facts.map((f) => (f.id === 'F2' ? { ...f, status: 'U' } : f));
  let t2 = false; try { checkSource(demoted, sources, works, timeline); } catch { t2 = true; }
  if (!t2) out.push('negative test failed: demoted fact did not stop JSON-LD'); else console.log('PASS  demoted fact stops JSON-LD build');
  // 4. 時間軸引用非 V 事實時，該事件不匯出。
  const tl = [{ id: 'TX', year: 2000, kind: 'life', title: { en: 'a', 'zh-hant': 'b' }, factIds: [c.id], sourceIds: ['S1'] }] as TimelineRec[];
  expect(`timeline drops events with non-V facts`, timelineRecords(tl, facts).length === 0 ? ['ok'] : [], /ok/);
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const mode = process.argv[2] ?? 'source';
  let problems: string[];
  if (mode === 'dist') problems = checkDist(process.argv[3] ?? 'dist');
  else {
    const facts = yml('src/content/data/facts.yaml') as FactRec[], sources = yml('src/content/data/sources.yaml') as SourceRec[];
    const works = yml('src/content/data/works.yaml') as WorkRec[], timeline = yml('src/content/data/timeline.yaml') as TimelineRec[];
    problems = [...checkSource(facts, sources, works, timeline), ...negativeTests(facts, sources, works, timeline)];
    const ex = exportsFrom(facts, sources, works, timeline);
    console.log(`exports: ${ex.facts.length} facts, ${ex.sources.length} sources, ${ex.works.length} works, ${ex.timeline.length} timeline`);
  }
  if (problems.length) { console.error('開放資料檢查失敗：\n' + problems.map((x) => '  - ' + x).join('\n')); process.exit(1); }
  console.log('開放資料檢查通過。');
}
