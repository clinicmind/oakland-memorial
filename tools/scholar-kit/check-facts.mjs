#!/usr/bin/env node
// check-facts.mjs: audit a facts YAML against a sources YAML.
//
// Reports: facts without sources, unknown source ids, sources never used, missing quotes,
// status counts, facts that must not be published (C and X). With --check-urls it also
// requests every source URL and records the HTTP status. Writes a dated Markdown report.
//
// Usage (through the session proxy):
//   NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt \
//   node tools/scholar-kit/check-facts.mjs --facts src/content/data/facts.yaml \
//     --sources src/content/data/sources.yaml [--also src/content/data/works.yaml,src/content/data/timeline.yaml] \
//     [--check-urls] [--out-dir .cache/scholar-kit/reports]
//
// Exit code: 0 when no hard problem is found, 1 otherwise.
// Hard problems: fact without sources, unknown source id, V/A/B fact without quote, C or X fact
// (flagged as "do not publish"). Unused sources and dead URLs are warnings.
import { parseArgs } from 'node:util';
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import YAML from 'yaml';
import { checkUrl } from './lib/common.mjs';

const { values: a } = parseArgs({
  options: {
    facts: { type: 'string' },
    sources: { type: 'string' },
    also: { type: 'string', default: '' },
    'check-urls': { type: 'boolean', default: false },
    'out-dir': { type: 'string', default: '.cache/scholar-kit/reports' },
    help: { type: 'boolean', short: 'h' },
  },
});
if (a.help || !a.facts || !a.sources) {
  console.log('Usage: node tools/scholar-kit/check-facts.mjs --facts facts.yaml --sources sources.yaml\n' +
    '  [--also other.yaml,page.md] [--check-urls] [--out-dir dir]');
  process.exit(a.help ? 0 : 1);
}

const load = (p) => YAML.parse(readFileSync(p, 'utf8')) ?? [];
const facts = load(a.facts);
const sources = load(a.sources);
const sourceIds = new Set(sources.map((s) => s.id));
const problems = [];
const warnings = [];

// --- status counts
const counts = {};
for (const f of facts) counts[f.status] = (counts[f.status] ?? 0) + 1;

// --- sources per fact
const used = new Set();
const noSource = [], unknownRef = [], noQuote = [], blocked = [];
for (const f of facts) {
  const ids = f.sourceIds ?? [];
  if (!ids.length) noSource.push(f.id);
  for (const id of ids) {
    if (sourceIds.has(id)) used.add(id);
    else unknownRef.push(`${f.id} -> ${id}`);
  }
  // V, A and B facts need the original wording. U (family or user statement) and C/X do not have one.
  if (['V', 'A', 'B'].includes(f.status) && !String(f.quote ?? '').trim()) noQuote.push(`${f.id} (${f.status})`);
  if (f.status === 'C' || f.status === 'X') blocked.push(`${f.id} (${f.status})`);
}
// Status V without checkedOn is also a gap.
const noDate = facts.filter((f) => f.status === 'V' && !f.checkedOn).map((f) => f.id);

// --- uses outside facts (timeline, works, pages): any source id token counts as a use
const usedElsewhere = new Set();
// --also accepts files and directories (directories are scanned recursively for .md and .yaml).
const expand = (p) => (statSync(p).isDirectory()
  ? readdirSync(p).flatMap((n) => expand(join(p, n)))
  : /\.(md|ya?ml)$/.test(p) ? [p] : []);
const alsoFiles = a.also.split(',').map((s) => s.trim()).filter(Boolean).flatMap(expand);
for (const file of alsoFiles) {
  const text = readFileSync(file, 'utf8');
  for (const id of sourceIds) {
    if (new RegExp(`(^|[^A-Za-z0-9_])${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Za-z0-9_])`).test(text)) usedElsewhere.add(id);
  }
}
const unused = sources.filter((s) => !used.has(s.id));
const unusedAnywhere = unused.filter((s) => !usedElsewhere.has(s.id)).map((s) => s.id);
const usedOnlyElsewhere = unused.filter((s) => usedElsewhere.has(s.id)).map((s) => s.id);

if (noSource.length) problems.push(`Facts without sources: ${noSource.join(', ')}`);
if (unknownRef.length) problems.push(`Facts citing unknown source ids: ${unknownRef.join(', ')}`);
if (noQuote.length) problems.push(`V/A/B facts without a quote: ${noQuote.join(', ')}`);
if (blocked.length) problems.push(`Facts that must NOT be published (status C or X): ${blocked.join(', ')}`);
if (noDate.length) problems.push(`V facts without checkedOn: ${noDate.join(', ')}`);
if (unusedAnywhere.length) warnings.push(`Sources not used by any fact${a.also ? ' or --also file' : ''}: ${unusedAnywhere.join(', ')}`);
if (usedOnlyElsewhere.length) warnings.push(`Sources used only outside facts (via --also): ${usedOnlyElsewhere.join(', ')}`);
const noUrl = sources.filter((s) => !s.url).map((s) => s.id);
const neverAccessed = sources.filter((s) => s.url && !s.accessedOn).map((s) => s.id);
if (neverAccessed.length) warnings.push(`Sources with a URL but no accessedOn date (never opened?): ${neverAccessed.join(', ')}`);

// --- URL check
const urlResults = [];
if (a['check-urls']) {
  for (const s of sources.filter((x) => x.url)) {
    const r = await checkUrl(s.url);
    urlResults.push({ id: s.id, url: s.url, ...r });
    process.stderr.write(`${s.id} ${r.status || r.error} ${s.url}\n`);
    await new Promise((res) => setTimeout(res, 1000)); // one request per second, sequential
  }
  const bad = urlResults.filter((r) => !(r.status >= 200 && r.status < 400));
  // 401/403/429 often mean "bot blocked", not "gone". Report them separately.
  const blockedBot = bad.filter((r) => [401, 403, 429].includes(r.status));
  const dead = bad.filter((r) => ![401, 403, 429].includes(r.status));
  if (dead.length) warnings.push(`Source URLs that do not resolve: ${dead.map((r) => `${r.id} (${r.status || r.error})`).join(', ')}`);
  if (blockedBot.length) warnings.push(`Source URLs that refused automated access (open by hand): ${blockedBot.map((r) => `${r.id} (${r.status})`).join(', ')}`);
}

// --- report
const date = new Date().toISOString().slice(0, 10);
const L = [];
L.push(`# Fact check report, ${date}`, '');
L.push(`- Facts file: \`${a.facts}\` (${facts.length} facts)`);
L.push(`- Sources file: \`${a.sources}\` (${sources.length} sources, ${noUrl.length} without URL)`);
if (a.also) L.push(`- Extra files scanned for source use: ${a.also}`);
L.push(`- URL check: ${a['check-urls'] ? 'yes' : 'no'}`, '');
L.push('## Status counts', '', '| Status | Count |', '|---|---|');
for (const k of ['V', 'A', 'B', 'U', 'C', 'X']) if (counts[k]) L.push(`| ${k} | ${counts[k]} |`);
for (const k of Object.keys(counts)) if (!'VABUCX'.includes(k)) L.push(`| ${k} (unknown status) | ${counts[k]} |`);
L.push('', '## Problems (fix before publishing)', '');
L.push(...(problems.length ? problems.map((p) => `- ${p}`) : ['- none']));
L.push('', '## Warnings', '');
L.push(...(warnings.length ? warnings.map((p) => `- ${p}`) : ['- none']));
if (urlResults.length) {
  L.push('', '## Source URL status', '', '| Source | HTTP | URL |', '|---|---|---|');
  for (const r of urlResults) L.push(`| ${r.id} | ${r.status || r.error} | ${r.url} |`);
}
L.push('');
mkdirSync(a['out-dir'], { recursive: true });
const file = join(a['out-dir'], `fact-check-${date}.md`);
writeFileSync(file, L.join('\n'));

console.log(`Facts: ${facts.length}. Status counts: ${JSON.stringify(counts)}`);
console.log(`Sources: ${sources.length}. Used by facts: ${used.size}.`);
console.log(`Problems: ${problems.length}. Warnings: ${warnings.length}.`);
for (const p of problems) console.log(`  PROBLEM  ${p}`);
for (const w of warnings) console.log(`  warning  ${w}`);
console.log(`Report: ${file}`);
process.exit(problems.length ? 1 : 0);
