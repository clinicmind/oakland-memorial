// scholar-kit shared helpers: polite HTTP with cache and rate limit, name matching.
// Run Node through the session proxy with:
//   NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

export const CACHE_DIR = process.env.SCHOLAR_KIT_CACHE || '.cache/scholar-kit';
// Optional contact address for the "polite pool" of Crossref and OpenAlex.
// Placeholder only: set SCHOLAR_KIT_MAILTO yourself. Nothing personal is hard-coded.
const MAILTO = process.env.SCHOLAR_KIT_MAILTO || '';
export const USER_AGENT =
  'scholar-kit/0.1 (static scholar-memorial toolkit; metadata lookup)' + (MAILTO ? ` mailto:${MAILTO}` : '');
export const mailto = () => MAILTO;

const MIN_GAP_MS = Number(process.env.SCHOLAR_KIT_MIN_GAP_MS || 1200);
let lastRequestAt = 0;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** GET JSON with on-disk cache, a global rate limit, and retry on 429/5xx. */
export async function getJson(url, { retries = 5, noCache = false } = {}) {
  const key = createHash('sha1').update(url).digest('hex');
  const file = join(CACHE_DIR, `${key}.json`);
  if (!noCache && existsSync(file)) return JSON.parse(readFileSync(file, 'utf8')).body;
  for (let attempt = 0; attempt <= retries; attempt++) {
    const wait = lastRequestAt + MIN_GAP_MS - Date.now();
    if (wait > 0) await sleep(wait);
    lastRequestAt = Date.now();
    let res;
    try {
      res = await fetch(url, { headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' } });
    } catch (e) {
      if (attempt === retries) throw e;
      await sleep(2000 * (attempt + 1));
      continue;
    }
    if (res.status === 429 || res.status >= 500) {
      const ra = Number(res.headers.get('retry-after')) || 0;
      if (attempt === retries) throw new Error(`HTTP ${res.status} for ${url}`);
      await sleep(Math.max(ra * 1000, 3000 * 2 ** attempt));
      continue;
    }
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    const body = await res.json();
    mkdirSync(CACHE_DIR, { recursive: true });
    writeFileSync(file, JSON.stringify({ url, fetchedAt: new Date().toISOString(), body }));
    return body;
  }
}

/** HTTP status check for a URL (HEAD, then GET fallback). Not cached. */
export async function checkUrl(url, { timeoutMs = 20000 } = {}) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const res = await fetch(url, {
        method,
        redirect: 'follow',
        headers: { 'User-Agent': USER_AGENT },
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (method === 'HEAD' && [403, 405, 501].includes(res.status)) continue;
      return { status: res.status, finalUrl: res.url };
    } catch (e) {
      if (method === 'GET') return { status: 0, error: e.cause?.code || e.message };
    }
  }
}

export const norm = (s) =>
  String(s || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** "Family, Given" -> { family, given: [tokens] } (normalized). */
export function parseTarget(name) {
  const [family, given = ''] = name.split(',').map((s) => s.trim());
  return { family: norm(family), given: norm(given).split(' ').filter(Boolean), display: name };
}

/** Parse "Thomas D. Oakland" or "Oakland, T." into { family, given }. */
export function parseRaw(raw) {
  const s = String(raw || '').trim();
  if (s.includes(',')) return parseTarget(s);
  const parts = norm(s).split(' ').filter(Boolean);
  if (parts.length < 2) return { family: parts[0] || '', given: [] };
  return { family: parts[parts.length - 1], given: parts.slice(0, -1) };
}

/**
 * Compare a candidate author with the target.
 * Returns 'full' (first name equal), 'initial' (first initial equal, one side is an initial),
 * or 'none'. If both sides have a middle initial and they differ, returns 'none'.
 */
export function nameMatch(target, cand) {
  if (!cand.family || cand.family !== target.family) return 'none';
  const [t1, ...tRest] = target.given;
  const [c1, ...cRest] = cand.given;
  if (!t1 || !c1) return 'none';
  if (t1[0] !== c1[0]) return 'none';
  if (tRest.length && cRest.length && tRest[0][0] !== cRest[0][0]) return 'none';
  if (t1 === c1 && t1.length > 1) return 'full';
  if (t1.length === 1 || c1.length === 1) return 'initial';
  return 'none'; // e.g. Thomas vs Thom: do not guess
}

export const middleMatch = (target, cand) => {
  const t = target.given[1], c = cand.given[1];
  return !!t && !!c && t[0] === c[0];
};

export const normDoi = (d) =>
  d ? String(d).replace(/^https?:\/\/(dx\.)?doi\.org\//i, '').trim().toLowerCase().replace(/^(10\.\d+)\/\//, '$1/') : null;

export const normTitle = (t) => norm(t).replace(/\s+/g, ' ');
