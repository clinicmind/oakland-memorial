// 端點與資料頁共用：從內容集合組出匯出用的紀錄。
import { getCollection } from 'astro:content';
import { publicFacts, factRecord, timelineRecords, worksRecords, sourceRecords, type FactRec, type SourceRec, type WorkRec, type TimelineRec } from './openData';

export async function loadExports() {
  const allFacts = (await getCollection('facts')).map((f) => ({ id: f.id, ...f.data }) as FactRec);
  const facts = publicFacts(allFacts).sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true })).map(factRecord);
  const timeline = timelineRecords((await getCollection('timeline')).map((t) => ({ id: t.id, ...t.data }) as TimelineRec), allFacts);
  const works = worksRecords((await getCollection('works')).map((w) => ({ id: w.id, ...w.data }) as WorkRec));
  const used = new Set<string>([...facts, ...timeline, ...works].flatMap((r) => r.sourceIds));
  const sources = sourceRecords((await getCollection('sources')).map((s) => ({ id: s.id, ...s.data }) as SourceRec), used);
  return { facts, timeline, works, sources };
}
const json = (b: unknown) => new Response(JSON.stringify(b, null, 2) + '\n', { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
const csv = (b: string) => new Response(b, { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
export { json, csv };
