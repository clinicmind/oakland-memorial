// 開放資料與 JSON-LD 的純函式。不 import astro:content，方便 scripts/check-open-data.ts 直接測試。
// 規則：資料匯出與結構化資料只用狀態 V 的事實。U、A、B、C、X 一律不輸出。
import { site } from '../../site.config';

export interface FactRec {
  id: string;
  claim: { en: string; 'zh-hant': string };
  sourceIds: string[];
  status: string;
  checkedOn: string | null;
  quote?: string;
  approvedByUser?: boolean;
}
export interface SourceRec { id: string; title: string; url: string | null; kind?: string; accessedOn?: string | null; quote?: string }
export interface WorkRec {
  id: string; type: 'test' | 'book' | 'article' | 'chapter'; year: number; authors: string[]; title: string;
  venue?: string; doi?: string | null; url?: string | null; topics: string[]; sourceIds: string[];
}
export interface TimelineRec {
  id: string; year: number; month?: number; kind: string; title: { en: string; 'zh-hant': string };
  factIds: string[]; sourceIds: string[];
}

export const LICENSE = { id: 'CC-BY-4.0', name: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' };
// 網站文字（學習單元、教學套件、紀念冊）的授權。資料檔用上面的 LICENSE。
export const TEXT_LICENSE = { id: 'CC-BY-NC-4.0', name: 'CC BY-NC 4.0', url: 'https://creativecommons.org/licenses/by-nc/4.0/' };
export const ATTRIBUTION = '臨床心語 (ClinicMind), Thomas D. Oakland memorial site';
export const isV = (f: { status: string }) => f.status === 'V';

export const publicFacts = (facts: FactRec[]) => facts.filter(isV);

export function factRecord(f: FactRec) {
  return {
    id: f.id,
    claim: { en: f.claim.en, 'zh-hant': f.claim['zh-hant'] },
    sourceIds: [...f.sourceIds],
    status: 'V',
    checkedOn: f.checkedOn,
    ...(f.quote ? { quote: f.quote } : {}),
  };
}

export function timelineRecords(timeline: TimelineRec[], facts: FactRec[]) {
  const byId = new Map(facts.map((f) => [f.id, f]));
  return timeline
    .filter((t) => t.factIds.length > 0 && t.factIds.every((id) => byId.get(id)?.status === 'V'))
    .sort((a, b) => a.year - b.year || (a.month ?? 0) - (b.month ?? 0) || a.id.localeCompare(b.id))
    .map((t) => ({
      id: t.id, year: t.year, ...(t.month ? { month: t.month } : {}), kind: t.kind,
      title: { en: t.title.en, 'zh-hant': t.title['zh-hant'] },
      factIds: [...t.factIds], sourceIds: [...t.sourceIds],
      checkedOn: t.factIds.map((id) => byId.get(id)!.checkedOn).filter(Boolean).sort()[0] ?? null,
    }));
}

export function worksRecords(works: WorkRec[]) {
  return [...works]
    .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title) || a.id.localeCompare(b.id))
    .map((w) => ({
      id: w.id, type: w.type, year: w.year, authors: [...w.authors], title: w.title,
      ...(w.venue ? { venue: w.venue } : {}), doi: w.doi ?? null, url: w.url ?? null,
      topics: [...w.topics], sourceIds: [...w.sourceIds],
    }));
}

// 只輸出被匯出紀錄引用的來源。不輸出 note（內部查證備註）。
export function sourceRecords(sources: SourceRec[], usedIds: Iterable<string>) {
  const used = new Set(usedIds);
  return sources
    .filter((s) => used.has(s.id))
    .sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }))
    .map((s) => ({
      id: s.id, title: s.title, url: s.url ?? null,
      ...(s.kind ? { kind: s.kind } : {}), accessedOn: s.accessedOn ?? null,
      ...(s.quote ? { quote: s.quote } : {}),
    }));
}

export const envelope = (name: string, records: unknown[]) => ({
  dataset: name,
  license: LICENSE.name,
  licenseUrl: LICENSE.url,
  attribution: ATTRIBUTION,
  note: 'Only facts with status V (opened and checked against the source). Facts are not copyrightable; quotes belong to their sources.',
  count: records.length,
  records,
});

// RFC 4180。CRLF、雙引號跳脫；開頭加 BOM 讓 Excel 正確讀 UTF-8。
export function toCsv(columns: string[], rows: Record<string, unknown>[]): string {
  const cell = (v: unknown) => {
    const s = v == null ? '' : Array.isArray(v) ? v.join('; ') : String(v);
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return '﻿' + [columns.join(','), ...rows.map((r) => columns.map((c) => cell(r[c])).join(','))].join('\r\n') + '\r\n';
}
export const factsCsv = (recs: ReturnType<typeof factRecord>[]) =>
  toCsv(['id', 'claim_en', 'claim_zh_hant', 'status', 'source_ids', 'checked_on', 'quote'],
    recs.map((r) => ({ id: r.id, claim_en: r.claim.en, claim_zh_hant: r.claim['zh-hant'], status: r.status, source_ids: r.sourceIds, checked_on: r.checkedOn, quote: r.quote })));
export const worksCsv = (recs: ReturnType<typeof worksRecords>) =>
  toCsv(['id', 'type', 'year', 'authors', 'title', 'venue', 'doi', 'url', 'topics', 'source_ids'],
    recs.map((r) => ({ ...r, source_ids: r.sourceIds })));

// ---------- JSON-LD ----------
const ORG_NAME = site.cite.author;

export interface LdInput {
  lang: 'zh-hant' | 'en';
  siteUrl: string;      // 本站根網址，例如 https://clinicmind.github.io/oakland-memorial/
  pageUrl: string;
  path: string;         // 不含語言的頁面路徑：'' | 'life/' | 'works/' | 'learn/<slug>/' | 'data/'
  facts: FactRec[];
  sources: SourceRec[];
  works: WorkRec[];
  learn?: { title: string; description?: string } | null;
  title: string;
  description: string;
}

const org = (name: string) => ({ '@type': 'Organization', name });
const role = (roleName: string | null, o: object, extra: Record<string, string> = {}) => ({
  '@type': 'OrganizationRole', ...(roleName ? { roleName } : {}), ...extra, ...o,
});

// 每個屬性旁的 F 編號就是依據。buildPerson 會檢查每個事實都是 V，否則丟錯誤，建置失敗。
export function personLd(facts: FactRec[], sources: SourceRec[]) {
  const used = new Set<string>();
  const need = (...ids: string[]) => ids.forEach((id) => {
    const f = facts.find((x) => x.id === id);
    if (!f || f.status !== 'V') throw new Error(`JSON-LD: fact ${id} is not status V`);
    used.add(id);
  });
  const src = (id: string) => {
    const s = sources.find((x) => x.id === id);
    if (!s?.url) throw new Error(`JSON-LD: source ${id} has no url`);
    return s.url;
  };
  need('F1'); need('F2'); need('F3'); need('F4'); need('F5'); need('F7'); need('F8'); need('F9');
  need('F10', 'F34'); need('F11'); need('F12'); need('F13'); need('F14'); need('F15'); need('F16');
  need('F21', 'F22', 'F23', 'F24', 'F25', 'F26');
  const person = {
    '@type': 'Person',
    name: 'Thomas D. Oakland',                                  // F1
    givenName: 'Thomas', additionalName: 'David', familyName: 'Oakland',
    alternateName: ['Thomas David Oakland', 'Tom'],             // F1
    birthDate: '1939-11-23',                                    // F2
    birthPlace: { '@type': 'Place', name: 'Kenosha, Wisconsin' },
    deathDate: '2015-03-04',                                    // F3
    deathPlace: { '@type': 'Place', name: 'Gainesville, Florida' },
    jobTitle: 'Professor Emeritus',                             // F9
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Indiana University' },   // F5
      { '@type': 'CollegeOrUniversity', name: 'Lawrence College' },     // F4
    ],
    worksFor: [
      role(null, { worksFor: { '@type': 'CollegeOrUniversity', name: 'University of Texas at Austin' } }, { startDate: '1967', endDate: '1995' }), // F7
      role(null, { worksFor: { '@type': 'CollegeOrUniversity', name: 'University of Florida' } }, { startDate: '1995' }),                         // F8, F9 (no end year, per site decision)
    ],
    affiliation: [
      role('Fulbright Scholar', { affiliation: { '@type': 'CollegeOrUniversity', name: 'University of Brasilia' } }),            // F13
      role('Faculty member, faculty of psychology', { affiliation: { '@type': 'CollegeOrUniversity', name: 'University of Hong Kong' } }), // F14
      role('Teacher', { affiliation: { '@type': 'CollegeOrUniversity', name: 'Iberoamerican University, San Jose, Costa Rica' } }),    // F15
      role('Visiting Professor', { affiliation: { '@type': 'CollegeOrUniversity', name: 'University of Macau, Department of Psychology' } }, { startDate: '2011-01', endDate: '2011-05' }), // F16
    ].map((r: any) => ({ '@type': 'OrganizationRole', roleName: r.roleName, ...(r.startDate ? { startDate: r.startDate, endDate: r.endDate } : {}), affiliation: r.affiliation })),
    memberOf: [
      role('President', { memberOf: org('International School Psychology Association (ISPA)') }, { startDate: '1995', endDate: '1997' }), // F10, F34
      role('President', { memberOf: org('International Test Commission (ITC)') }),                                                          // F11
      role('President', { memberOf: org("International Foundation for Children's Education") }),                                            // F12
    ].map((r: any) => ({ '@type': 'OrganizationRole', roleName: r.roleName, ...(r.startDate ? { startDate: r.startDate, endDate: r.endDate } : {}), memberOf: r.memberOf })),
    award: [
      'APA Division 16 Distinguished Service Award (1990)',                                                              // F21
      'APA Division 16 Senior Scientist Award (2000)',                                                                   // F22
      'NASP Legend Award (2002)',                                                                                        // F23
      'Indiana University School of Education Distinguished Alumni Award (2003)',                                        // F24
      'APA Award for Distinguished Contributions to the International Advancement of Psychology (2003)',                 // F25
      'University of Florida Senior Faculty Distinguished International Educator of the Year Award (2004)',              // F26
    ],
    sameAs: [src('S18'), src('S1')],
  };
  return { person, usedFactIds: [...used] };
}

export function buildJsonLd(i: LdInput): { graph: object[]; usedFactIds: string[] } {
  const graph: object[] = [];
  let usedFactIds: string[] = [];
  const org1 = { '@type': 'Organization', name: ORG_NAME, description: site.organizer[i.lang] };
  graph.push({
    '@type': 'WebSite', '@id': `${i.siteUrl}#website`, url: i.siteUrl, name: site.title[i.lang],
    inLanguage: i.lang === 'en' ? 'en' : 'zh-Hant', publisher: org1,
  });
  if (i.path === '' || i.path === 'life/') {
    const { person, usedFactIds: u } = personLd(i.facts, i.sources);
    usedFactIds = u;
    graph.push({ ...person, '@id': `${i.siteUrl}#person`, mainEntityOfPage: i.pageUrl });
  }
  if (i.path === 'works/') {
    const items = i.works.filter((w) => w.type !== 'test' && w.doi).sort((a, b) => b.year - a.year || a.title.localeCompare(b.title) || a.id.localeCompare(b.id));
    const type = { article: 'ScholarlyArticle', book: 'Book', chapter: 'Chapter' } as const;
    graph.push({
      '@type': 'ItemList', name: i.title, numberOfItems: items.length,
      itemListElement: items.map((w, n) => ({
        '@type': 'ListItem', position: n + 1,
        item: {
          '@type': type[w.type as keyof typeof type], name: w.title, datePublished: String(w.year),
          author: w.authors.map((a) => { const [f, ...g] = a.split(','); return { '@type': 'Person', name: g.length ? `${g.join(',').trim()} ${f.trim()}` : f.trim() }; }),
          identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: w.doi },
          sameAs: `https://doi.org/${w.doi}`,
          ...(w.venue ? { isPartOf: { '@type': w.type === 'article' ? 'Periodical' : 'Book', name: w.venue } } : {}),
        },
      })),
    });
  }
  if (i.path.startsWith('learn/') && i.path !== 'learn/' && i.learn) {
    graph.push({
      '@type': 'LearningResource', name: i.learn.title, ...(i.learn.description ? { description: i.learn.description } : {}),
      url: i.pageUrl, inLanguage: i.lang === 'en' ? 'en' : 'zh-Hant',
      educationalLevel: i.lang === 'en' ? 'University and professional training' : '大學與專業進修',
      learningResourceType: 'Study unit', author: org1, license: TEXT_LICENSE.url, isPartOf: { '@id': `${i.siteUrl}#website` },
    });
  }
  if (i.path === 'data/') {
    const base = `${i.siteUrl}data/`;
    graph.push({
      '@type': 'Dataset', name: i.title, description: i.description, url: i.pageUrl,
      license: LICENSE.url, creator: org1, isAccessibleForFree: true, inLanguage: ['en', 'zh-Hant'],
      distribution: ['facts.json', 'facts.csv', 'sources.json', 'works.json', 'works.csv', 'timeline.json'].map((f) => ({
        '@type': 'DataDownload', contentUrl: base + f, encodingFormat: f.endsWith('.csv') ? 'text/csv' : 'application/json',
      })),
    });
  }
  return { graph, usedFactIds };
}

export const ldScript = (graph: object[]) =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
