# Thomas D. Oakland (1939–2015) — In Memoriam

A bilingual (Traditional Chinese / English) memorial and learning website for Professor Thomas D. Oakland, school psychologist.

一個紀念 Thomas D. Oakland 教授的雙語網站（繁體中文／English）。

- Plan / 規劃：[`docs/plan/MASTER_PLAN.md`](docs/plan/MASTER_PLAN.md)
- Progress / 進度：[`docs/plan/PROGRESS.md`](docs/plan/PROGRESS.md)
- Visual prototype / 視覺原型：[`docs/plan/prototype/index.html`](docs/plan/prototype/index.html)

## Commands / 指令

| Command | Action |
|---|---|
| `npm ci` | Install dependencies / 安裝套件 |
| `npm run dev` | Dev server / 開發伺服器 |
| `npm run check` | `astro check` + content check + negative tests / 型別與內容檢查（CI 必過） |
| `npm run build` | Static build to `dist/` / 靜態建置 |

## Content rules / 內容規則

- Every claim traces to `src/content/data/sources.yaml` through `facts.yaml` (status V/A/B/C/X/U).
- Pages reference facts with `factIds:` in frontmatter or `{fact:F5}` in the body. Facts with status C or X cannot be cited.
- Every `zh-hant` content file needs an `en` twin, and the reverse.
- The professor has no Chinese name. See `site.config.ts` (`forbiddenNames`).

## Reuse as a template / 當作模板

This repo is a template for memorial sites of other late professors. Person-specific data lives in `site.config.ts`, `site.deploy.mjs` and `src/content/`. Run `node scripts/new-memorial-checklist.mjs` to list leftover Oakland strings.

本 repo 可當作其他已故教授紀念網站的模板。人物資料放在 `site.config.ts`、`site.deploy.mjs` 與 `src/content/`。執行 `node scripts/new-memorial-checklist.mjs` 可列出殘留的 Oakland 字串。

- Guide / 使用指南：[`docs/TEMPLATE_GUIDE.md`](docs/TEMPLATE_GUIDE.md)
