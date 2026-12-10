#!/usr/bin/env node
// fetch-works.mjs: build a CANDIDATE works list for one scholar from Crossref and OpenAlex.
//
// Nothing here is accepted automatically. Each record carries a `confidence` field and `reasons`.
// High and medium records go to works.candidates.yaml. Low records go to works.uncertain.yaml.
// A human opens every DOI before anything is copied to src/content/data/works.yaml.
//
// Usage (through the session proxy):
//   NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt \
//   node tools/scholar-kit/fetch-works.mjs --name "Family, Given" [--orcid 0000-0000-0000-0000] \
//     [--affiliation "keyword,keyword"] [--from 1960] [--to 2020] [--coauthors "Smith,Jones"] \
//     [--known src/content/data/works.yaml] [--compare src/content/data/works.yaml] \
//     [--out out/works] [--max-pages 8] [--sources crossref,openalex]
import { parseArgs } from 'node:util';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import YAML from 'yaml';
import {
  getJson, mailto, norm, parseTarget, parseRaw, nameMatch, middleMatch, normDoi, normTitle,
} from './lib/common.mjs';

const { values: a } = parseArgs({
  options: {
    name: { type: 'string' },
    orcid: { type: 'string' },
    affiliation: { type: 'string', default: '' },
    from: { type: 'string' },
    to: { type: 'string' },
    coauthors: { type: 'string', default: '' },
    known: { type: 'string' },
    compare: { type: 'string' },
    out: { type: 'string', default: 'out/works' },
    'max-pages': { type: 'string', default: '8' },
    sources: { type: 'string', default: 'crossref,openalex' },
    help: { type: 'boolean', short: 'h' },
  },
});
if (a.help || !a.name || !a.name.includes(',')) {
  console.log('Usage: node tools/scholar-kit/fetch-works.mjs --name "Family, Given" [--orcid ID] [--affiliation "a,b"]\n' +
    '  [--from YYYY] [--to YYYY] [--coauthors "Fam1,Fam2"] [--known works.yaml] [--compare works.yaml]\n' +
    '  [--out dir] [--max-pages 8] [--sources crossref,openalex]');
  process.exit(a.help ? 0 : 1);
}

const target = parseTarget(a.name);
const orcid = a.orcid?.replace(/^https?:\/\/orcid\.org\//, '').trim();
const affKeys = a.affiliation.split(',').map((s) => norm(s)).filter(Boolean);
const fromY = a.from ? Number(a.from) : null;
const toY = a.to ? Number(a.to) : null;
const maxPages = Number(a['max-pages']);
const useSrc = new Set(a.sources.split(',').map((s) => s.trim()));
const mt = mailto() ? `&mailto=${encodeURIComponent(mailto())}` : '';
const givenQuery = `${target.given.join(' ')} ${target.family}`.trim();
const inRange = (y) => y && (!fromY || y >= fromY) && (!toY || y <= toY);

/** records: key -> { doi, title, year, type, venue, authors:[{raw,parsed,orcid,affils}], foundIn:Set } */
const records = new Map();
const keyOf = (r) => r.doi || `t:${normTitle(r.title)}:${r.year}`;
function add(r, src) {
  if (!inRange(r.year)) return;
  const k = keyOf(r);
  const prev = records.get(k);
  if (prev) {
    prev.foundIn.add(src);
    // Merge author evidence (affiliation, ORCID) from the second source.
    prev.authors.push(...r.authors.map((x) => ({ ...x, from: src })));
    return;
  }
  records.set(k, { ...r, authors: r.authors.map((x) => ({ ...x, from: src })), foundIn: new Set([src]) });
}

// ---------- Crossref ----------
const stripTags = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
async function crossref() {
  const sel = 'DOI,title,author,issued,container-title,type';
  const date = [fromY && `from-pub-date:${fromY}`, toY && `until-pub-date:${toY}`].filter(Boolean);
  // Use offset paging, not cursor paging: cursors drop the relevance order and return unrelated works.
  // Two queries: full name, and family name only (initials-only records rank low on the full-name query).
  const variants = [
    { q: `query.author=${encodeURIComponent(givenQuery)}`, filter: date, label: 'name' },
    { q: `query.author=${encodeURIComponent(target.family)}`, filter: date, label: 'family' },
  ];
  if (orcid) variants.push({ q: '', filter: [...date, `orcid:${orcid}`], label: 'orcid' });
  for (const v of variants) {
    for (let page = 0; page < maxPages; page++) {
      const filter = v.filter.length ? `&filter=${v.filter.join(',')}` : '';
      const url = `https://api.crossref.org/works?${v.q}${filter}&rows=200&select=${sel}&offset=${page * 200}${mt}`;
      const body = await getJson(url);
      const items = body?.message?.items ?? [];
      process.stderr.write(`crossref ${v.label} page ${page + 1}: ${items.length} items\n`);
      for (const it of items) {
        const year = it.issued?.['date-parts']?.[0]?.[0];
        add({
          doi: normDoi(it.DOI),
          title: stripTags(it.title?.[0]),
          year,
          type: it.type,
          venue: stripTags(it['container-title']?.[0]),
          authors: (it.author ?? []).map((x) => ({
            raw: x.family ? `${x.family}, ${x.given ?? ''}`.trim() : x.name,
            parsed: x.family ? parseTarget(`${x.family}, ${x.given ?? ''}`) : parseRaw(x.name),
            orcid: x.ORCID?.replace(/^https?:\/\/orcid\.org\//, ''),
            affils: (x.affiliation ?? []).map((f) => f.name),
          })),
        }, 'crossref');
      }
      if (items.length < 200) break;
    }
  }
}

// ---------- OpenAlex ----------
async function openalex() {
  const ids = new Set();
  if (orcid) {
    const au = await getJson(`https://api.openalex.org/authors/orcid:${orcid}?${mt.slice(1)}`);
    if (au?.id) ids.add(au.id.split('/').pop());
  }
  const search = await getJson(`https://api.openalex.org/authors?search=${encodeURIComponent(givenQuery)}&per-page=50${mt}`);
  for (const au of search?.results ?? []) {
    const names = [au.display_name, ...(au.display_name_alternatives ?? [])];
    if (names.some((n) => nameMatch(target, parseRaw(n)) !== 'none')) ids.add(au.id.split('/').pop());
  }
  process.stderr.write(`openalex author profiles accepted for name match: ${ids.size}\n`);
  if (!ids.size) return;
  const flt = [`author.id:${[...ids].join('|')}`,
    fromY && `from_publication_date:${fromY}-01-01`, toY && `to_publication_date:${toY}-12-31`].filter(Boolean).join(',');
  // Basic page= paging works without an API key (cursor paging needs one).
  for (let page = 0; page < maxPages * 2; page++) {
    const url = `https://api.openalex.org/works?filter=${encodeURIComponent(flt)}&per-page=200&page=${page + 1}` +
      `&select=id,doi,title,publication_year,type,authorships,primary_location${mt}`;
    const body = await getJson(url);
    const items = body?.results ?? [];
    process.stderr.write(`openalex works page ${page + 1}: ${items.length} items\n`);
    for (const it of items) {
      add({
        doi: normDoi(it.doi),
        title: stripTags(it.title),
        year: it.publication_year,
        type: it.type,
        venue: stripTags(it.primary_location?.source?.display_name),
        authors: (it.authorships ?? []).map((x) => ({
          raw: x.raw_author_name || x.author?.display_name,
          parsed: parseRaw(x.raw_author_name || x.author?.display_name),
          orcid: x.author?.orcid?.replace(/^https?:\/\/orcid\.org\//, ''),
          affils: [...(x.raw_affiliation_strings ?? []), ...(x.institutions ?? []).map((i) => i.display_name)],
        })),
      }, 'openalex');
    }
    if (items.length < 200) break;
  }
}

if (useSrc.has('crossref')) await crossref();
if (useSrc.has('openalex')) await openalex();

// ---------- Scoring ----------
// Evidence weights. A human still reviews everything.
const W = { nameFull: 35, nameInitial: 20, middle: 5, orcid: 60, affiliation: 30, coauthor: 15, coauthorMax: 30, twoSources: 10 };
const TIER = { high: 70, medium: 45 };

function targetAuthors(rec) {
  return rec.authors.filter((au) => nameMatch(target, au.parsed) !== 'none');
}
function coauthorFamilies(rec) {
  const own = new Set(targetAuthors(rec));
  return new Set(rec.authors.filter((au) => !own.has(au) && au.parsed.family).map((au) => au.parsed.family));
}

// Seed co-author list: --coauthors, plus families found in --known (verified works.yaml), plus
// families that appear in 2+ records with a strong signal (ORCID or affiliation).
const seed = new Set(a.coauthors.split(',').map((s) => norm(s)).filter(Boolean));
if (a.known) {
  const known = YAML.parse(readFileSync(a.known, 'utf8')) ?? [];
  const cnt = new Map();
  for (const w of known) for (const au of w.authors ?? []) {
    const p = parseTarget(au);
    if (nameMatch(target, p) === 'none') cnt.set(p.family, (cnt.get(p.family) ?? 0) + 1);
  }
  for (const [f, n] of cnt) if (n >= 2) seed.add(f);
}
function strong(rec) {
  return targetAuthors(rec).some((au) =>
    (orcid && au.orcid === orcid) || (affKeys.length && au.affils.some((f) => affKeys.some((k) => norm(f).includes(k)))));
}
{
  const cnt = new Map();
  for (const rec of records.values()) if (strong(rec)) for (const f of coauthorFamilies(rec)) cnt.set(f, (cnt.get(f) ?? 0) + 1);
  for (const [f, n] of cnt) if (n >= 2) seed.add(f);
}

function score(rec) {
  const reasons = [];
  let s = 0;
  const mine = targetAuthors(rec);
  if (!mine.length) return { s: 0, reasons: ['no author matches the target name'] };
  const best = mine.map((au) => nameMatch(target, au.parsed)).includes('full') ? 'full' : 'initial';
  if (best === 'full') { s += W.nameFull; reasons.push('name match: full given name'); }
  else { s += W.nameInitial; reasons.push('name match: initial only'); }
  if (mine.some((au) => middleMatch(target, au.parsed))) { s += W.middle; reasons.push('middle initial matches'); }
  if (orcid && mine.some((au) => au.orcid === orcid)) { s += W.orcid; reasons.push('ORCID match'); }
  if (affKeys.length) {
    const hit = new Set();
    for (const au of mine) for (const f of au.affils) for (const k of affKeys) if (norm(f).includes(k)) hit.add(k);
    if (hit.size) { s += W.affiliation; reasons.push(`affiliation match: ${[...hit].join(', ')}`); }
  }
  const co = [...coauthorFamilies(rec)].filter((f) => seed.has(f));
  if (co.length) {
    s += Math.min(W.coauthorMax, W.coauthor * co.length);
    reasons.push(`co-author overlap: ${co.slice(0, 4).join(', ')}${co.length > 4 ? ', ...' : ''}`);
  }
  if (rec.foundIn.size > 1) { s += W.twoSources; reasons.push('found in both Crossref and OpenAlex'); }
  return { s, reasons };
}

const topicRules = [
  ['adaptive-behavior', /adaptive behavio/i],
  ['temperament-styles', /temperament|learning style|style/i],
  ['test-adaptation', /adaptation|translat|cross-cultural|norm/i],
  ['international', /international|countries|global|cross-national/i],
  ['ethics-professional', /ethic|professional|standards/i],
  ['assessment-general', /assess|test|measur|evaluat|diagnos/i],
];
const guessTopics = (t) => {
  const hit = topicRules.filter(([, re]) => re.test(t)).map(([k]) => k);
  return hit.length ? hit.slice(0, 2) : ['other'];
};
const mapType = (t) => (t === 'book' || t === 'monograph' ? 'book' : /chapter/.test(t || '') ? 'chapter' : 'article');
const fmtAuthor = (au) => au.raw || '';

const candidates = [], uncertain = [], dropped = [];
for (const rec of records.values()) {
  const { s, reasons } = score(rec);
  if (s === 0) { dropped.push(rec); continue; }
  const confidence = s >= TIER.high ? 'high' : s >= TIER.medium ? 'medium' : 'low';
  const out = {
    type: mapType(rec.type),
    year: rec.year,
    authors: rec.authors.reduce((acc, x) => {
      const k = norm(x.raw);
      if (!acc.seen.has(k)) { acc.seen.add(k); acc.list.push(fmtAuthor(x)); }
      return acc;
    }, { seen: new Set(), list: [] }).list,
    title: rec.title,
    venue: rec.venue || undefined,
    doi: rec.doi,
    url: rec.doi ? `https://doi.org/${rec.doi}` : null,
    topics: guessTopics(rec.title),
    sourceIds: [],
    confidence,
    score: s,
    reasons,
    foundIn: [...rec.foundIn].sort(),
  };
  (confidence === 'low' ? uncertain : candidates).push(out);
}
const order = (x, y) => x.year - y.year || x.title.localeCompare(y.title);
candidates.sort(order);
uncertain.sort(order);
candidates.forEach((c, i) => { c.id = `W${String(i + 1).padStart(3, '0')}`; });
const idFirst = (o) => ({ id: o.id, ...o });

mkdirSync(a.out, { recursive: true });
const head = (what) =>
  `# ${what}\n# Generated ${new Date().toISOString().slice(0, 10)} by scholar-kit fetch-works for "${a.name}".\n` +
  '# REVIEW REQUIRED. Open every DOI and read the page. Nothing here is verified.\n' +
  '# Before copying a record into src/content/data/works.yaml: delete confidence, score, reasons, foundIn,\n' +
  '# set topics and sourceIds by hand, and make sure the type is right (test/book/article/chapter).\n';
writeFileSync(join(a.out, 'works.candidates.yaml'), head('Candidate works (confidence high or medium)') + YAML.stringify(candidates.map(idFirst)));
writeFileSync(join(a.out, 'works.uncertain.yaml'), head('UNCERTAIN works (confidence low). Do not publish without a human check.') + YAML.stringify(uncertain));

const summary = {
  name: a.name, orcid: orcid ?? null, affiliation: affKeys, from: fromY, to: toY,
  sources: [...useSrc], seedCoauthors: [...seed].sort(),
  records: records.size,
  high: candidates.filter((c) => c.confidence === 'high').length,
  medium: candidates.filter((c) => c.confidence === 'medium').length,
  low: uncertain.length,
  dropped: dropped.length,
};

// ---------- Optional comparison with an existing verified works.yaml ----------
if (a.compare) {
  const ours = (YAML.parse(readFileSync(a.compare, 'utf8')) ?? []).filter((w) => w.doi);
  const ourDois = new Set(ours.map((w) => normDoi(w.doi)));
  const tier = new Map();
  for (const c of [...candidates, ...uncertain]) if (c.doi) tier.set(c.doi, c.confidence);
  const found = { high: 0, medium: 0, low: 0 }, missing = [];
  for (const d of ourDois) { const t = tier.get(d); if (t) found[t]++; else missing.push(d); }
  const extras = [...candidates, ...uncertain].filter((c) => !c.doi || !ourDois.has(c.doi));
  const extraBy = { high: 0, medium: 0, low: 0 };
  for (const e of extras) extraBy[e.confidence]++;
  const inCand = found.high + found.medium;
  const candTotal = candidates.length;
  summary.compare = {
    ourDois: ourDois.size,
    foundHighMedium: inCand, foundLow: found.low, notFound: missing.length,
    recallCandidates: +(inCand / ourDois.size).toFixed(3),
    recallAny: +((inCand + found.low) / ourDois.size).toFixed(3),
    candidateTotal: candTotal,
    candidatePrecisionVsOurs: +(inCand / Math.max(candTotal, 1)).toFixed(3),
    extras: extraBy,
    missingSample: missing.slice(0, 15),
    extraSample: extras.slice(0, 15).map((e) => ({ confidence: e.confidence, year: e.year, doi: e.doi, title: e.title.slice(0, 90), reasons: e.reasons.join('; ') })),
  };
}
writeFileSync(join(a.out, 'fetch-summary.json'), JSON.stringify(summary, null, 2) + '\n');
console.log(JSON.stringify(summary, null, 2));
console.log(`\nWrote ${join(a.out, 'works.candidates.yaml')} (${candidates.length}) and ${join(a.out, 'works.uncertain.yaml')} (${uncertain.length}).`);
