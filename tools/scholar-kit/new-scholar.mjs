#!/usr/bin/env node
// new-scholar.mjs: scaffold an empty content folder for a new scholar memorial.
//
// It writes ONLY into --out. It refuses to write inside this repo's src/ folder or into the
// current directory, so it cannot change this site. Copy the result into a fresh repo made
// from the template (see docs/TEMPLATE_GUIDE.md), or point --out at that repo's checkout.
//
// Usage:
//   node tools/scholar-kit/new-scholar.mjs --name "Family, Given" --out ../smith-memorial-content \
//     [--born 1930] [--died 2020] [--slug smith-memorial] [--force]
import { parseArgs } from 'node:util';
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';

const { values: a } = parseArgs({
  options: {
    name: { type: 'string' },
    out: { type: 'string' },
    born: { type: 'string', default: 'YYYY' },
    died: { type: 'string', default: 'YYYY' },
    slug: { type: 'string' },
    force: { type: 'boolean', default: false },
    help: { type: 'boolean', short: 'h' },
  },
});
if (a.help || !a.name || !a.out) {
  console.log('Usage: node tools/scholar-kit/new-scholar.mjs --name "Family, Given" --out <dir> [--born YYYY] [--died YYYY] [--slug repo-name] [--force]');
  process.exit(a.help ? 0 : 1);
}

const out = resolve(a.out);
const cwd = resolve('.');
if (out === cwd || out.startsWith(join(cwd, 'src') + sep) || out.startsWith(join(cwd, 'public') + sep)) {
  console.error(`Refusing to write into ${out}: that would touch this site. Choose a directory outside src/ and public/.`);
  process.exit(1);
}
if (existsSync(out) && readdirSync(out).length && !a.force) {
  console.error(`Output directory ${out} is not empty. Use --force to overwrite files with the same names.`);
  process.exit(1);
}

const [family, given = ''] = a.name.split(',').map((s) => s.trim());
const display = `${given} ${family}`.trim();
const initial = (family[0] || 'X').toUpperCase();
const slug = a.slug || `${family.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-memorial`;

const files = {};

// ---------------- data YAML ----------------
files['src/content/data/sources.yaml'] = `# Sources. One entry per document you opened. Never list a source you did not read.
# Schema (src/content.config.ts):
#   id:         "S1", "S2", ... unique. Facts, timeline and works point here.
#   title:      string. Citation or page title.
#   url:        string or null (null for print-only sources; say why in note).
#   kind:       optional string (obituary, institutional, database, newsletter, ...).
#   accessedOn: "YYYY-MM-DD" or null. null means you did NOT open it.
#   quote:      optional string. Original wording that supports a fact.
#   note:       optional string. Why it could not be opened, conflicts with other sources, etc.
# Example (delete when you add real entries):
# - id: S1
#   title: "University obituary for ${display}"
#   url: "https://example.edu/obituary"
#   kind: obituary
#   accessedOn: "YYYY-MM-DD"
[]
`;

files['src/content/data/facts.yaml'] = `# Facts. Every claim on the site comes from here. Do not write facts from memory.
# Schema (src/content.config.ts):
#   id:           "F1", "F2", ... unique.
#   claim:        { en: "...", zh-hant: "..." }  both languages, same meaning. Traditional Chinese only.
#   sourceIds:    ["S1", ...]  at least one source for status V, A, B.
#   status:       V verified: you opened the source and the text agrees (needs quote and checkedOn).
#                 A two or more search snippets agree. Open the source, then change to V.
#                 B one search snippet only. Open the source, then change to V.
#                 C no source. Never publish.
#                 X sources contradict each other. Record both, ask a human. Never publish.
#                 U family or user statement. Needs the person's approval of the final wording.
#   checkedOn:    "YYYY-MM-DD" or null.
#   quote:        optional string. The original wording, at most two sentences. Never invent one.
#   note:         optional string. Conflicts, caveats.
#   approvedByUser: optional boolean, for status U.
# Example (delete when you add real entries):
# - id: F1
#   claim:
#     en: "Born in CITY, REGION, in YEAR."
#     zh-hant: "YEAR 年生於 CITY。"
#   sourceIds: ["S1"]
#   status: V
#   checkedOn: "YYYY-MM-DD"
#   quote: "S1: \\"original wording here\\""
[]
`;

files['src/content/data/timeline.yaml'] = `# Timeline. Each entry points to facts that already exist in facts.yaml.
# Schema (src/content.config.ts):
#   id:        "T1939" or similar, unique.
#   year:      number.
#   month:     optional number 1 to 12.
#   kind:      life | career | award | work | service
#   title:     { en: "...", zh-hant: "..." }
#   factIds:   ["F1", ...]
#   sourceIds: ["S1", ...]
# Example (delete when you add real entries):
# - id: T0000
#   year: 1900
#   kind: life
#   title:
#     en: "Born in CITY"
#     zh-hant: "生於 CITY"
#   factIds: ["F1"]
#   sourceIds: ["S1"]
[]
`;

files['src/content/data/works.yaml'] = `# Works catalogue. Bibliographic data only. No test items, norms or manual text.
# Fill it from the output of: npm run kit:fetch-works  (candidates only, a human checks every DOI).
# Schema (src/content.config.ts):
#   id:        "W001", ... unique.
#   type:      test | book | article | chapter
#   year:      number.
#   authors:   ["Family, Given", ...]
#   title:     string.
#   venue:     optional string.
#   doi:       string or null.   url: string or null.
#   topics:    one or more of: adaptive-behavior, temperament-styles, test-adaptation, international,
#              ethics-professional, assessment-general, other
#              (edit the enum in src/content.config.ts if your scholar needs other topics).
#   sourceIds: ["S1", ...]  the source that proves the record (for example the Crossref API entry).
# Remove the fetch-works fields before you paste: confidence, score, reasons, foundIn.
# Example (delete when you add real entries):
# - id: W001
#   type: article
#   year: 1900
#   authors: ["${family}, ${given}"]
#   title: "Title as printed"
#   venue: "Journal name"
#   doi: "10.xxxx/xxxxx"
#   url: "https://doi.org/10.xxxx/xxxxx"
#   topics: ["other"]
#   sourceIds: ["S1"]
[]
`;

// ---------------- page stubs ----------------
const pages = {
  home: ['Home', '首頁', `A short welcome to the memorial for ${display}.`, `${display} 紀念網站的簡短歡迎文字。`],
  life: ['Life', '生平', `The life and career of ${display}, from verified sources.`, `${display} 的生平與職涯，內容來自已查證的來源。`],
  honors: ['Honors', '榮譽', `Honors and awards received by ${display}.`, `${display} 獲得的榮譽與獎項。`],
  legacy: ['Legacy', '傳承', `How the work of ${display} continues in the lives of others.`, `${display} 的工作如何在他人的人生中延續。`],
  memories: ['Memories', '追思', `Memories shared by students, colleagues and friends of ${display}.`, `學生、同事與朋友對 ${display} 的追思。`],
  sources: ['Sources', '來源', 'Every source behind the facts on this site, and where the sources disagree.', '本站每項事實的來源，以及來源之間不一致之處。'],
};
for (const [slug2, [enT, zhT, enD, zhD]] of Object.entries(pages)) {
  files[`src/content/pages/en/${slug2}.md`] = `---
title: "${enT}"
description: "${enD}"
factIds: []
sourceIds: []
---
<!-- TODO: write this page from facts.yaml only. Every sentence needs a fact id. No invented quotes. -->
`;
  files[`src/content/pages/zh-hant/${slug2}.md`] = `---
title: "${zhT}"
description: "${zhD}"
factIds: []
sourceIds: []
---
<!-- TODO: 只根據 facts.yaml 撰寫。每句話都要有對應的事實編號。不可杜撰語錄。只用繁體中文。 -->
`;
}

// ---------------- site config placeholders ----------------
files['site.config.ts'] = `// PLACEHOLDERS. Replace every TODO before you build. Same shape as the template's site.config.ts.
export const LOCALES = ['zh-hant', 'en'] as const;
export type Lang = (typeof LOCALES)[number];
export const DEFAULT_LANG: Lang = 'zh-hant';
export const HTML_LANG: Record<Lang, string> = { 'zh-hant': 'zh-Hant', en: 'en' };

export const site = {
  person: {
    name: '${display}', // TODO confirm the spelling used by the family and the institution
    born: '${a.born}',
    died: '${a.died}',
    initial: '${initial}',
  },
  organizer: {
    'zh-hant': 'TODO 主辦人（姓名與身分）',
    en: 'TODO organizer (name and role)',
  },
  title: {
    'zh-hant': '${display} 教授紀念網站',
    en: 'In Memoriam: ${display}',
  },
  deathNotice: null, // TODO { factId, url, label: { 'zh-hant': '...', en: '...' } } or keep null
  cite: {
    author: 'TODO organizer',
    year: ${new Date().getFullYear()},
    origin: 'https://TODO.github.io',
    heading: { 'zh-hant': '如何引用本頁', en: 'How to cite this page' },
  },
  // Wrong Chinese renderings of the name. Leave [] if the scholar has an official Chinese name.
  forbiddenNames: [] as string[],
} as const;

// Keep true (noindex) until the family and the institution agree to publish.
export const PREVIEW = true;
export const MEMORY_FORM_URL: string | null = null;
`;

files['site.deploy.mjs.placeholder'] = `// Copy to site.deploy.mjs in the new repo and edit.
export const SITE_URL = 'https://TODO.github.io';
export const BASE_PATH = '/${slug}';
`;

files['SCAFFOLD_NEXT_STEPS.md'] = `# Next steps for ${display}

1. Create a new repo from the memorial template. Copy these files over it. Do not edit the original site.
2. Get written consent from the family before you collect memories or publish. Keep PREVIEW = true until then.
3. Research. Write sources.yaml first, then facts.yaml. Open every source. Use status V only after you read it.
4. Run: npm run kit:fetch-works -- --name "${family}, ${given}" (candidates only, review each DOI).
5. Run: npm run kit:check-facts -- --facts <facts.yaml> --sources <sources.yaml> --check-urls
6. Fill the page stubs in both languages. Do not invent quotes or anecdotes. No AI likeness of the scholar.
7. Run node scripts/new-memorial-checklist.mjs in the new repo until it reports 0 leftovers.
8. Review, get family approval, then set PREVIEW = false.
`;

let n = 0;
for (const [rel, text] of Object.entries(files)) {
  const p = join(out, rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, text);
  n++;
}
console.log(`Wrote ${n} files for "${display}" into ${out}`);
console.log('Next: read SCAFFOLD_NEXT_STEPS.md in that folder.');
