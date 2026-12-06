// 著作書目的 APA 風格格式化（只用 works.yaml 的欄位）。
export function initials(given: string): string {
  return given.split(/[\s-]+/).filter(Boolean).map((p) => (/^[A-Za-z]/.test(p) ? `${p[0].toUpperCase()}.` : p)).join(' ');
}
export function authorName(a: string): string {
  const [family, ...rest] = a.split(',');
  const given = rest.join(',').trim();
  return given ? `${family.trim()}, ${initials(given)}` : family.trim();
}
export function authorList(authors: string[]): string {
  const n = authors.map(authorName);
  if (n.length === 1) return n[0];
  if (n.length === 2) return `${n[0]}, & ${n[1]}`;
  return `${n.slice(0, -1).join(', ')}, & ${n[n.length - 1]}`;
}

// BibTeX 與 RIS 匯出。只用 works.yaml 已有的欄位，標題與期刊名照原文，不補資料。
export interface WorkRec {
  id: string; type: 'test' | 'book' | 'article' | 'chapter'; year: number; authors: string[];
  title: string; venue?: string; doi?: string | null; url?: string | null;
}
const texEsc = (s: string) => s.replace(/([&%#_$])/g, '\\$1');
export function toBibtex(w: WorkRec): string {
  const kind = { article: 'article', book: 'book', chapter: 'incollection', test: 'misc' }[w.type];
  const venueField = { article: 'journal', chapter: 'booktitle', book: 'publisher', test: 'publisher' }[w.type];
  const f: [string, string][] = [
    ['author', w.authors.join(' and ')],
    ['title', `{${texEsc(w.title)}}`],
  ];
  if (w.venue) f.push([venueField, texEsc(w.venue)]);
  f.push(['year', String(w.year)]);
  if (w.doi) f.push(['doi', w.doi]);
  if (w.url) f.push(['url', w.url]);
  return `@${kind}{${w.id},\n${f.map(([k, v]) => `  ${k} = {${v}}`).join(',\n')}\n}`;
}
export function toRis(w: WorkRec): string {
  const ty = { article: 'JOUR', book: 'BOOK', chapter: 'CHAP', test: 'GEN' }[w.type];
  const venueTag = { article: 'JO', chapter: 'T2', book: 'PB', test: 'PB' }[w.type];
  const l: string[] = [`TY  - ${ty}`, `ID  - ${w.id}`, ...w.authors.map((a) => `AU  - ${a}`), `TI  - ${w.title}`];
  if (w.venue) l.push(`${venueTag}  - ${w.venue}`);
  l.push(`PY  - ${w.year}`);
  if (w.doi) l.push(`DO  - ${w.doi}`);
  if (w.url) l.push(`UR  - ${w.url}`);
  l.push('ER  - ');
  return l.join('\n');
}
