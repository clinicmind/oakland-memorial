// 把 Natural Earth 110m 陸地（公有領域）烘成一條 SVG path，存到 src/i18n/world-land.json。
// 用法：NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt node scripts/bake-world-land.mjs
// 等距圓柱投影；1 度 = 4 個 SVG 單位。範圍取自 src/i18n/places-map.json 的 crop。
import { readFileSync, writeFileSync } from 'node:fs';

const cfg = JSON.parse(readFileSync('src/i18n/places-map.json', 'utf8'));
const { lonMin, lonMax, latMax, latMin } = cfg.crop;
const U = 4;
const W = (lonMax - lonMin) * U, H = (latMax - latMin) * U;
const geo = await (await fetch(cfg.land.url)).json();
const px = (lon) => Math.round((lon - lonMin) * U);
const py = (lat) => Math.round((latMax - lat) * U);
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

let d = '';
for (const f of geo.features) {
  const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const poly of polys) {
    for (const ring of poly) {
      const lons = ring.map((p) => p[0]), lats = ring.map((p) => p[1]);
      if (Math.max(...lons) < lonMin || Math.min(...lons) > lonMax || Math.max(...lats) < latMin || Math.min(...lats) > latMax) continue;
      const pts = ring.map(([lo, la]) => [px(clamp(lo, lonMin - 20, lonMax + 20)), py(clamp(la, latMin - 20, latMax + 20))]);
      const out = pts.filter((p, i) => i === 0 || p[0] !== pts[i - 1][0] || p[1] !== pts[i - 1][1]);
      if (out.length < 3) continue;
      d += 'M' + out.map((p) => p.join(' ')).join('L') + 'Z';
    }
  }
}
writeFileSync('src/i18n/world-land.json', JSON.stringify({ width: W, height: H, unit: U, d }));
console.log(`land path ${d.length} bytes, viewBox 0 0 ${W} ${H}`);
