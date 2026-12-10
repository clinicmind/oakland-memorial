# scholar-kit

A small toolkit for building a memorial site for a late scholar. It supports the research and verification steps. It does not publish anything and it does not decide what is true. A person does that.

Three scripts. All are plain Node ESM. They use the `yaml` package that this repo already has.

| Script | npm script | What it does |
|---|---|---|
| `fetch-works.mjs` | `npm run kit:fetch-works` | Finds candidate publications in Crossref and OpenAlex. Scores each one. Writes a candidate file and a separate uncertain file. |
| `check-facts.mjs` | `npm run kit:check-facts` | Audits `facts.yaml` against `sources.yaml`. Can re-fetch every source URL. Writes a dated report. |
| `new-scholar.mjs` | `npm run kit:new-scholar` | Writes an empty content folder (data YAML, page stubs in two languages, config placeholders) into a directory you choose. |

## Workflow

```mermaid
flowchart TD
  C[0. Contact the family<br/>and ask for consent] --> R[1. Research<br/>open every source]
  R --> S[sources.yaml<br/>facts.yaml]
  R --> F[fetch-works<br/>candidates and uncertain]
  F --> H[2. Human verification<br/>open each DOI]
  H --> W[works.yaml]
  S --> K[check-facts<br/>report]
  K -->|problems| R
  S --> B[3. Build pages<br/>both languages]
  W --> B
  B --> V[4. Review<br/>second reader, family reads it]
  V -->|changes| B
  V --> P[5. Family consent<br/>to publish, in writing]
  P --> G[6. Publish<br/>PREVIEW = false]
```

1. **Consent first.** Ask the family before you build anything public. Keep `PREVIEW = true` (site is noindex) until they agree in writing.
2. **Research.** Open every source yourself. Record the URL, the access date and a short quote. Set status `V` only when you read the original text. See `docs/TEMPLATE_GUIDE.md` section 3 for the status codes.
3. **Works.** Run `fetch-works`. Open every DOI in the candidate file. Copy only the records you confirmed. Never copy from the uncertain file without checking.
4. **Fact check.** Run `check-facts`. Fix every problem. Read the warnings.
5. **Build.** Scaffold with `new-scholar` if you start from nothing. Write pages from `facts.yaml` only.
6. **Review.** A second person reads both languages. The family reads the final text.
7. **Publish.** Set `PREVIEW = false` only after written consent.

## Running through the session proxy

In this environment Node needs the proxy settings:

```bash
export NODE_USE_ENV_PROXY=1
export NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt
```

Outside the sandbox you do not need them.

Politeness rules built into the scripts:

- One request at a time. At least 1.2 seconds between requests (`SCHOLAR_KIT_MIN_GAP_MS` changes it).
- Retry with back-off on HTTP 429 and 5xx. The scripts honour `Retry-After`.
- Every API response is cached in `.cache/scholar-kit/` (git-ignored). A second run makes no network calls. Delete the folder to refresh.
- The User-Agent is generic: `scholar-kit/0.1 (static scholar-memorial toolkit; metadata lookup)`.
- Optional: `export SCHOLAR_KIT_MAILTO=you@example.org` adds a contact address to the User-Agent and to the `mailto` parameter, which puts you in the faster "polite pool". The scripts never hard-code an address.

## fetch-works

```bash
npm run kit:fetch-works -- --name "Family, Given M." \
  --affiliation "University of X,Y College" \
  --from 1960 --to 2020 \
  --compare src/content/data/works.yaml   # optional: compare with a list you already trust
```

Options: `--orcid`, `--affiliation "a,b"`, `--from`, `--to`, `--coauthors "Fam1,Fam2"`, `--known works.yaml` (learn co-author families from a verified list), `--compare works.yaml`, `--out dir` (default `out/works`), `--max-pages` (default 8 pages of 200 per query), `--sources crossref,openalex`.

Outputs in `--out`:

- `works.candidates.yaml`: records with confidence `high` or `medium`.
- `works.uncertain.yaml`: records with confidence `low`. Same approach as `docs/plan/works-uncertain.yaml` in this repo: they are not published.
- `fetch-summary.json`: counts and the optional comparison.

Each record follows the `works.yaml` schema (`type`, `year`, `authors`, `title`, `venue`, `doi`, `url`, `topics`, `sourceIds`) plus four review fields: `confidence`, `score`, `reasons`, `foundIn`. Delete those four before you paste a record into `works.yaml`. `topics` is a keyword guess and `sourceIds` is empty. Set both by hand.

### How the score works

| Evidence | Points |
|---|---|
| Full given name matches the target | 35 |
| Only the initial matches | 20 |
| Middle initial matches | 5 |
| ORCID matches | 60 |
| Affiliation keyword found in the author's affiliation | 30 |
| Co-author overlap (15 each, max 30) | up to 30 |
| Record found in both Crossref and OpenAlex | 10 |

`high` is 70 or more. `medium` is 45 to 69. `low` is below 45. A record whose author list has no name match is dropped. If both given names have a middle initial and the initials differ, the name does not match. Nothing is ever accepted automatically: even `high` means "likely, check it".

The co-author list comes from `--coauthors`, from `--known`, and from records that already have an ORCID or affiliation match (families seen in two or more such records).

### Test on Thomas D. Oakland

Run on 2026-12-10 against this repo's `src/content/data/works.yaml` (235 records, 233 with a DOI, 232 unique DOIs after normalising a double-slash form). Crossref plus OpenAlex, no year limit. "Found" means the DOI is in the output.

| Setting | High / medium / low | Ours found in high+medium | Ours found in low | Ours not found | Candidates (high+medium) that are in ours |
|---|---|---|---|---|---|
| Name only | 0 / 264 / 50 | 225 of 232 (97.0%) | 4 | 3 | 225 of 264 (85.2%) |
| Name + affiliation keywords (Florida, Texas, Indiana, Macau, Nebraska) | 194 / 94 / 26 | 226 of 232 (97.4%) | 3 | 3 | 226 of 288 (78.5%) |
| Same, plus `--known` co-authors from our list | 199 / 91 / 24 | 227 of 232 (97.8%) | 2 | 3 | 227 of 290 (78.3%) |

Notes:

- Recall is high: 229 of 232 DOIs (98.7%) appear somewhere in the output. The 3 misses are two journal articles (one has a SICI-style DOI) and one book.
- The "not in ours" share is not the same as "wrong". With affiliation keywords, 62 candidates are extras (4 high, 58 medium), plus 23 low extras. About half of all extras have no DOI (OpenAlex-only records).
- Sample extras, unverified: "International perspectives on tests used with children and youths" (1993), "A critical analysis of cross-cultural research and testing practices" (2009), "International Perspectives on Psychology in the Schools" (2013). These look like real work by the same author that our hand-built list left out or filed elsewhere. Another group is APA Division 16 newsletter items ("Minutes", "The President's message", 1980 to 1988). They carry the right name but are not scholarly works. A human decides.
- One extra, "Education reform: Challenges for psychology and psychologists" (1996, 16 authors), scores `high` because of an affiliation hit. This shows why `high` still needs a check.
- Name-only runs have no `high` records, because nothing independent confirms identity. Give an affiliation or an ORCID.
- Limits: indexes differ in quality. Old records often lack ORCID and affiliation. Initials-only authors are weak evidence. A common name will produce many false candidates.

## check-facts

```bash
npm run kit:check-facts -- \
  --facts src/content/data/facts.yaml --sources src/content/data/sources.yaml \
  --also src/content/data/works.yaml,src/content/data/timeline.yaml,src/content/pages \
  --check-urls
```

It reports:

- facts with no `sourceIds`, and facts that cite an unknown source id;
- facts with status V, A or B and no `quote`; V facts with no `checkedOn`;
- facts with status C or X (must not be published);
- status counts;
- sources used by no fact. `--also` takes files or folders (`.md`, `.yaml`) and shows sources used only there;
- sources with a URL but no `accessedOn` date;
- with `--check-urls`: the HTTP status of each source URL (sequential, one per second). 401, 403 and 429 are reported as "refused automated access, open by hand". They do not mean the page is gone.

The report goes to `.cache/scholar-kit/reports/fact-check-YYYY-MM-DD.md` (change with `--out-dir`). The exit code is 1 when there is a problem, 0 otherwise. Unused sources and dead URLs are warnings.

Result on this repo (2026-12-10; `--also` covered data, pages, learn, glossary and `src/i18n`): 46 facts, 79 sources. Status counts: V 32, U 9, C 3, X 1, B 1. Problems: F31b and F33 have no source (both status C, a known gap); F32b is status B with no quote; F18b (X), F27, F31b and F33 (C) are blocked from publishing. Warnings: S5, S6, S7, S9, S10, S11 and S18 are not used by anything; 24 sources have a URL and no access date; N-T1-1 timed out; S9, S10, S15, S18, N-T1-3 and N-T3-3 refused automated access (403 or 429). Every other URL returned 200 (S5 returned 203).

## new-scholar

```bash
npm run kit:new-scholar -- --name "Smith, Jane Q." --out ../smith-memorial-content --born 1930 --died 2020
```

It writes 19 files: four empty data YAML files with schema comments and examples, six page stubs in `en` and `zh-hant`, a placeholder `site.config.ts`, a `site.deploy.mjs.placeholder`, and `SCAFFOLD_NEXT_STEPS.md`. The script refuses to write inside `src/` or `public/` of the current repo, and refuses a non-empty folder unless you pass `--force`. Use it with a repo made from the template (`docs/TEMPLATE_GUIDE.md`).

## Ethics notes

1. **Family consent.** The family decides whether a memorial exists and what is public. Get consent before you collect memories, use photos or go public. Keep the site `noindex` until then. Record who agreed and when.
2. **Privacy.** Do not publish home addresses, medical details, cause of death beyond what the family and official notices already state, or information about living relatives without their consent. Memories from contributors need a signed consent to publish.
3. **No AI likeness.** Do not make chatbots, synthetic voices, generated images or video that imitate the scholar.
4. **No invented quotes.** Every quote is verbatim from a source you opened, with the source named. Do not paraphrase inside quotation marks. Do not fill gaps with plausible anecdotes.
5. **Facts need sources.** Status V only after you read the original. Where sources disagree, say so on the page. Do not choose silently.
6. **Copyright.** Do not copy test items, norm tables or manual text. Bibliographic data only.
7. **Automated matches are leads.** A name match is not identity. Common names mix authors. Read each candidate.
8. **Be polite to public APIs.** Keep the rate limit and the cache. Do not hammer Crossref or OpenAlex.
