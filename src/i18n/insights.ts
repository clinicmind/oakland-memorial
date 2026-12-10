// 目錄分析：只用 works.yaml 的欄位，在建置時計算。純函式，沒有 I/O。
// 所有數字只描述「本站目錄中的紀錄」（來自 Crossref，不完整），不是他發表的總數。
import type { Lang } from '../../site.config';

export interface InsightWork {
  id: string; year: number; authors: string[]; title: string;
  type?: string; venue?: string | null; topics: string[];
}
export interface InsightOptions {
  periodSize?: number; // 預設 5 年
  minCollab?: number;  // 合作者門檻，預設 3 筆
  minVenue?: number;   // 期刊門檻，預設 3 筆
}
export interface Period { start: number; end: number; label: string; records: number; byTopic: Record<string, number> }
export interface TopicRange { topic: string; first: number; last: number; records: number; years: number[] }
export interface Collaborator { key: string; name: string; variants: string[]; records: number; first: number; last: number }
export interface VenueRow { venue: string; records: number; first: number; last: number; kind: 'journal' | 'book' | 'mixed' }
export interface Insights {
  recordCount: number;
  minYear: number; maxYear: number;
  periods: Period[];
  topicTotals: Record<string, number>;
  topicTagCount: number;
  topicRanges: TopicRange[];
  collaborators: Collaborator[];
  possibleDuplicates: [string, string][];
  venues: VenueRow[];
  noVenue: number;
}

// 規則：把 "Family, Given" 拆開。沒有逗號的名字（例如 "Dong Hun Lee"）以最後一個詞為姓。
export function parseName(a: string): { family: string; given: string } {
  const i = a.indexOf(',');
  if (i >= 0) return { family: a.slice(0, i).trim(), given: a.slice(i + 1).trim() };
  const parts = a.trim().split(/\s+/);
  return { family: parts[parts.length - 1], given: parts.slice(0, -1).join(' ') };
}
const strip = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
export function initialsOf(given: string): string {
  return given.split(/[\s.\-]+/).filter(Boolean).map((p) => strip(p)[0] ?? '').join('');
}
// 合併鍵：姓（忽略大小寫與重音）加全部名字縮寫。兩者完全相同才合併。
export function personKey(a: string): string {
  const { family, given } = parseName(a);
  return `${strip(family)}|${initialsOf(given)}`;
}
// 他本人：姓 Oakland，名字以 T 開頭（Thomas、Thomas D.、Tom、T.、全大寫變體）。
// 其他姓 Oakland 的人（例如 Christopher）是不同的人，保留為合作者。
export function isHimself(a: string): boolean {
  const { family, given } = parseName(a);
  return strip(family) === 'oakland' && initialsOf(given).startsWith('t');
}

export function computeInsights(works: InsightWork[], opt: InsightOptions = {}): Insights {
  const size = opt.periodSize ?? 5;
  const minCollab = opt.minCollab ?? 3;
  const minVenue = opt.minVenue ?? 3;
  const years = works.map((w) => w.year);
  const minYear = Math.min(...years), maxYear = Math.max(...years);
  const topics: string[] = [];
  for (const w of works) for (const t of w.topics) if (!topics.includes(t)) topics.push(t);

  // 1. 每 5 年的紀錄數，依主題標籤
  const p0 = Math.floor(minYear / size) * size;
  const periods: Period[] = [];
  for (let s = p0; s <= maxYear; s += size) {
    periods.push({ start: s, end: s + size - 1, label: `${s}-${s + size - 1}`, records: 0, byTopic: Object.fromEntries(topics.map((t) => [t, 0])) });
  }
  const topicTotals: Record<string, number> = Object.fromEntries(topics.map((t) => [t, 0]));
  let topicTagCount = 0;
  for (const w of works) {
    const p = periods[Math.floor((w.year - p0) / size)];
    p.records++;
    for (const t of new Set(w.topics)) { p.byTopic[t]++; topicTotals[t]++; topicTagCount++; }
  }

  // 2. 各主題標籤第一次與最後一次出現的年份
  const topicRanges: TopicRange[] = topics.map((t) => {
    const ys = [...new Set(works.filter((w) => w.topics.includes(t)).map((w) => w.year))].sort((a, b) => a - b);
    return { topic: t, first: ys[0], last: ys[ys.length - 1], records: topicTotals[t], years: ys };
  });

  // 3. 合作者：不含他本人；同一筆紀錄對同一人只算一次
  const byKey = new Map<string, { names: Map<string, number>; ids: Set<string>; years: number[] }>();
  for (const w of works) {
    const seen = new Set<string>();
    for (const a of w.authors) {
      if (isHimself(a)) continue;
      const k = personKey(a);
      let e = byKey.get(k);
      if (!e) byKey.set(k, (e = { names: new Map(), ids: new Set(), years: [] }));
      e.names.set(a, (e.names.get(a) ?? 0) + 1);
      if (!seen.has(k)) { seen.add(k); e.ids.add(w.id); e.years.push(w.year); }
    }
  }
  const collaborators: Collaborator[] = [...byKey.entries()]
    .filter(([, e]) => e.ids.size >= minCollab)
    .map(([key, e]) => {
      // 顯示名稱：目錄中最常見的寫法，次數相同取較長者，再依字母。完全照 works.yaml。
      const variants = [...e.names.entries()].sort((a, b) => b[1] - a[1] || b[0].length - a[0].length || a[0].localeCompare(b[0])).map(([n]) => n);
      return { key, name: variants[0], variants, records: e.ids.size, first: Math.min(...e.years), last: Math.max(...e.years) };
    })
    .sort((a, b) => b.records - a.records || a.name.localeCompare(b.name));
  // 只提示、不合併：同姓，且一個縮寫是另一個的開頭（例如 "Joseph" 與 "Joseph J."）。
  const possibleDuplicates: [string, string][] = [];
  for (let i = 0; i < collaborators.length; i++) for (let j = i + 1; j < collaborators.length; j++) {
    const [fa, ia] = collaborators[i].key.split('|'), [fb, ib] = collaborators[j].key.split('|');
    if (fa === fb && ia && ib && (ia.startsWith(ib) || ib.startsWith(ia))) possibleDuplicates.push([collaborators[i].name, collaborators[j].name]);
  }

  // 4. 期刊（venue 欄位，完全相同的字串才算同一個）
  const vm = new Map<string, { n: number; years: number[]; types: Set<string> }>();
  let noVenue = 0;
  for (const w of works) {
    const v = w.venue?.trim();
    if (!v) { noVenue++; continue; }
    let e = vm.get(v);
    if (!e) vm.set(v, (e = { n: 0, years: [], types: new Set() }));
    e.n++; e.years.push(w.year); e.types.add(w.type ?? '');
  }
  const venues: VenueRow[] = [...vm.entries()].filter(([, e]) => e.n >= minVenue).map(([venue, e]) => ({
    venue, records: e.n, first: Math.min(...e.years), last: Math.max(...e.years),
    kind: ([...e.types].every((t) => t === 'article') ? 'journal' : [...e.types].every((t) => t === 'chapter' || t === 'book') ? 'book' : 'mixed') as VenueRow['kind'],
  })).sort((a, b) => b.records - a.records || a.venue.localeCompare(b.venue));

  return { recordCount: works.length, minYear, maxYear, periods, topicTotals, topicTagCount, topicRanges, collaborators, possibleDuplicates, venues, noVenue };
}

// 文字。數字一律加上「本站目錄中的紀錄」的限定語。不用 em dash 或 en dash。
export const insText = {
  en: {
    title: 'Catalogue insights',
    description: 'Records in this site\'s catalogue of Thomas D. Oakland\'s works, by period, topic, co-author and venue. Computed from Crossref data; not complete.',
    back: 'All works',
    lead: 'How the records in this site\'s catalogue spread over time, topics, co-authors and venues.',
    frame: 'Every number here counts records in this site\'s catalogue (from Crossref; not complete). None of them is the number of works he published.',
    caveat: 'Records in this site\'s catalogue (from Crossref; not complete)',
    link: 'Catalogue insights: records by period, topic, co-author and venue',
    unit: (n: number) => `${n} ${n === 1 ? 'record' : 'records'}`,
    range: (a: number, b: number) => (a === b ? `${a}` : `${a} to ${b}`),
    s1: 'Records per five-year period',
    s1p: 'The top chart counts all records. The charts below count records with each topic tag. A record with several tags is counted once under each tag, so the topic charts add up to more than the top chart.',
    s1Total: 'All records',
    s1Alt: (peak: Period, first: Period, last: Period) => `Bar charts of catalogue records per five-year period, ${first.start} to ${last.end}, in total and by topic tag. The most records in one period: ${peak.records}, in ${peak.label}. Records in this site's catalogue, from Crossref; not complete. The same numbers are in the table below.`,
    tableOpen: 'Show the numbers as a table',
    period: 'Period', total: 'All records', tagsNote: 'Topic columns count tags. One record can have several tags.',
    sumRow: 'All periods',
    s2: 'Topics over time',
    s2p: 'For each topic tag: the first and the last year it appears in the catalogue. Ticks mark each year with at least one record.',
    s2Alt: (rows: string) => `Range chart of the first and last year each topic tag appears in the catalogue. ${rows}. Records in this site's catalogue, from Crossref; not complete.`,
    s2Table: 'Show the years as a table', first: 'First year', last: 'Last year', topic: 'Topic', records: 'Records',
    s3: 'Co-authors',
    s3p: (n: number) => `People who share ${n} or more catalogue records with him. Names are written as in the catalogue. Counts are records in this site's catalogue.`,
    s3Cols: { name: 'Name', n: 'Records', span: 'Years' },
    s3Dup: (pairs: string) => `The same person can appear under more than one spelling when initials differ. Possible cases, not merged: ${pairs}.`,
    s4: 'Venues',
    s4p: (n: number) => `Journals and book titles that appear in ${n} or more catalogue records. The name is the venue field as recorded.`,
    s4Cols: { name: 'Venue', n: 'Records', span: 'Years' },
    kinds: { journal: 'Journal', book: 'Book', mixed: 'Journal and book' },
    s5: 'How these numbers were made',
    notes: (date: string, minC: number, minV: number) => [
      `Source: the works catalogue of this site, which comes from Crossref. It was checked entry by entry on ${date}. Crossref does not list every work, so the catalogue is not complete.`,
      'Method: a script reads the catalogue when the site is built. It uses only the fields year, authors, venue and topic tags. No other source is used.',
      'Periods: five calendar years each, by the year in the catalogue record.',
      'Topic tags: each record has one or more tags. A record counts once under each of its tags.',
      'Him: any author written as Oakland with a first name that starts with T (Thomas, Thomas D., Tom, T., also in capitals) is him, and is left out of the co-author counts. Other people named Oakland stay in.',
      `Co-authors: two spellings are one person only when the surname and all given-name initials match exactly. A record counts once for each co-author. Only people with ${minC} or more records are listed.`,
      `Venues: two venue names are the same only when the text is identical. Only venues with ${minV} or more records are listed.`,
      'Limits: records missing from Crossref are missing here. The same person may appear under two spellings. Counts show what the catalogue holds, not how much he wrote or how important any work is.',
    ],
  },
  'zh-hant': {
    title: '目錄分析',
    description: '本站目錄中 Thomas D. Oakland 著作紀錄的分布：年代、主題、共同作者與出版處。資料來自 Crossref，不完整。',
    back: '全部著作',
    lead: '本站目錄中的紀錄，在年代、主題、共同作者與出版處的分布。',
    frame: '這一頁的每個數字，都是本站目錄中的紀錄（來自 Crossref，不完整）。沒有一個數字是他發表的總數。',
    caveat: '本站目錄中的紀錄（來自 Crossref，不完整）',
    link: '目錄分析：依年代、主題、共同作者與出版處看紀錄',
    unit: (n: number) => `${n} 筆紀錄`,
    range: (a: number, b: number) => (a === b ? `${a}` : `${a} 至 ${b}`),
    s1: '每五年的紀錄數',
    s1p: '最上方的圖計算全部紀錄。下方各圖計算帶有該主題標籤的紀錄。一筆紀錄有數個標籤時，在每個標籤下各算一次，所以各主題圖的合計會大於最上方的圖。',
    s1Total: '全部紀錄',
    s1Alt: (peak: Period, first: Period, last: Period) => `長條圖：${first.start} 至 ${last.end} 年，每五年的目錄紀錄數，分全部與各主題標籤。單一時期最多為 ${peak.records} 筆，在 ${peak.label} 年。數字為本站目錄中的紀錄，來自 Crossref，不完整。相同數字見下方表格。`,
    tableOpen: '以表格顯示數字',
    period: '時期', total: '全部紀錄', tagsNote: '主題欄計算標籤。一筆紀錄可以有數個標籤。',
    sumRow: '所有時期',
    s2: '主題的時間範圍',
    s2p: '每個主題標籤在目錄中第一次與最後一次出現的年份。短線標出至少有一筆紀錄的年份。',
    s2Alt: (rows: string) => `範圍圖：各主題標籤在目錄中第一次與最後一次出現的年份。${rows}。數字為本站目錄中的紀錄，來自 Crossref，不完整。`,
    s2Table: '以表格顯示年份', first: '最早年份', last: '最晚年份', topic: '主題', records: '紀錄數',
    s3: '共同作者',
    s3p: (n: number) => `與他共同出現在 ${n} 筆以上目錄紀錄的人。姓名照目錄原樣書寫。次數為本站目錄中的紀錄。`,
    s3Cols: { name: '姓名', n: '紀錄數', span: '年份' },
    s3Dup: (pairs: string) => `縮寫不同時，同一個人可能以不同寫法出現。可能的情況，未合併：${pairs}。`,
    s4: '出版處',
    s4p: (n: number) => `出現在 ${n} 筆以上目錄紀錄的期刊與書名。名稱照目錄的出版處欄位。`,
    s4Cols: { name: '出版處', n: '紀錄數', span: '年份' },
    kinds: { journal: '期刊', book: '書', mixed: '期刊與書' },
    s5: '這些數字怎麼來',
    notes: (date: string, minC: number, minV: number) => [
      `來源：本站的著作目錄，資料來自 Crossref，並在 ${date} 逐筆核對。Crossref 沒有列出每一件著作，所以目錄不完整。`,
      '方法：網站建置時，由腳本讀取目錄，只用年份、作者、出版處與主題標籤四個欄位，不用其他來源。',
      '時期：每期五個曆年，依目錄紀錄上的年份。',
      '主題標籤：每筆紀錄有一個以上的標籤。一筆紀錄在它的每個標籤下各算一次。',
      '他本人：姓 Oakland、名字以 T 開頭的作者（Thomas、Thomas D.、Tom、T.，含全大寫寫法）都視為他，不計入共同作者。其他姓 Oakland 的人保留。',
      `共同作者：只有姓與全部名字縮寫完全相同，兩種寫法才視為同一人。一筆紀錄對每位共同作者只算一次。只列出有 ${minC} 筆以上紀錄的人。`,
      `出版處：只有文字完全相同，兩個名稱才視為同一處。只列出有 ${minV} 筆以上紀錄的出版處。`,
      '限制：Crossref 沒有的紀錄，這裡也沒有。同一個人可能以兩種寫法出現。數字只顯示目錄的內容，不代表他寫了多少，也不代表任何一件著作的重要性。',
    ],
  },
} satisfies Record<Lang, unknown>;
