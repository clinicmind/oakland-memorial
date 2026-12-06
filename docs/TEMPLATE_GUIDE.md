# 模板使用指南：為新教授建立紀念網站

本指南說明如何用這個 repo 為另一位已故教授建站。每個步驟都可以單獨驗證。

## 0. 流程總覽

```mermaid
flowchart TD
  A[GitHub: Use this template] --> B[改 site.config.ts 與 site.deploy.mjs]
  B --> C[研究與查證: 建立 facts 與 sources]
  C --> D[換 src/content 的全部內容]
  D --> E[換首頁文案 src/i18n/home.ts 與照片]
  E --> F[刪除 Oakland 專屬檔案]
  F --> G[node scripts/new-memorial-checklist.mjs]
  G -->|有殘留| F
  G -->|0 項| H[npm run check 與 npm run build]
  H --> I[taste-skill gate]
  I --> J[PREVIEW 預覽部署]
  J --> K[家屬與機構同意後 PREVIEW 改 false]
```

## 1. 建立新 repo

1. 在 GitHub 開啟本 repo。
2. 按 **Use this template**，再按 **Create a new repository**。
3. 新 repo 取名，例如 `smith-memorial`。
4. clone 到本機，執行 `npm ci`。
5. 到 Repo Settings、Pages，把 Source 設為 **GitHub Actions**。

## 2. 改設定檔

人名、年份、主辦人、部署位置只放在兩個檔案。

1. 開啟 `site.config.ts`。改這些欄位：
   - `person.name`、`born`、`died`。
   - `person.initial`：導覽列標誌的單一字母。
   - `organizer`：主辦人或撰文者，中英各一行。
   - `title`：網站標題，中英各一行。
   - `forbiddenNames`：新教授若沒有中文名字，列出不可出現的錯誤譯名。若有官方中文名字，清空此陣列。
   - `deathNotice`：訃聞或官方聲明。填 `factId`、`url`、`label`。沒有就設 `null`。
   - `PREVIEW`：保持 `true`，直到可以公開。
   - `MEMORY_FORM_URL`：追思投稿表單網址。沒有就保持 `null`。
2. 開啟 `site.deploy.mjs`。改 `SITE_URL`（例如 `https://<帳號>.github.io`）和 `BASE_PATH`（例如 `/smith-memorial`）。`astro.config.mjs`、引用外掛和連結檢查都讀這個檔案。
3. 開啟 `package.json`。把 `name` 改成新 repo 名稱。
4. 開啟 `public/assets/favicon.svg`。把裡面的字母 `O` 改成新教授的字母。
5. 執行 `npm run build`。確認建置成功。

## 3. 研究與查證

不可憑記憶寫任何事實。`docs/plan/` 是本站的實際範例。

1. 建立 `docs/plan/MASTER_PLAN.md`。寫目標、狀態表、事實表。可以照 Oakland 版的第 0、2、5 節改寫。
2. 蒐集來源。每個來源要有網址、取用日期、引句。
3. 為每個事實設定狀態：

   | 狀態 | 意思 | 可否上線 |
   |---|---|---|
   | V | 已打開原文核對 | 可 |
   | A | 兩個以上搜尋摘要一致 | 核對原文後改 V |
   | B | 只有一個來源的摘要 | 核對原文後改 V |
   | C | 沒有來源 | 不可 |
   | X | 來源互相矛盾 | 處理後才可 |
   | U | 家屬或使用者親述 | 使用者確認最終文字後可 |

4. 兩個來源矛盾時，不可自行選擇。記錄矛盾，請人決定。
5. 不可杜撰語錄、軼事、中文譯名。
6. 不可重製有版權的測驗題目、常模表、手冊內文。
7. 照片只用有授權的來源。每張照片記錄作者、授權、來源頁。
8. 用 `docs/plan/PROGRESS.md` 記錄每個 milestone 的進度。

## 4. 替換內容

`src/content/` 的檔案整批替換成新教授的資料。

1. `src/content/data/sources.yaml`：來源。
2. `src/content/data/facts.yaml`：事實。每筆有中英 `claim`、`sourceIds`、`status`。
3. `src/content/data/timeline.yaml`：年表。每筆要有 `factIds` 與 `sourceIds`。
4. `src/content/data/works.yaml`：著作目錄。只放書目資料。
5. `src/content/pages/<lang>/*.md`：頁面。每個 `zh-hant` 檔要有 `en` 對應檔。
6. `src/content/pages/<lang>/tests/`：測驗頁。沒有測驗就刪除。
7. `src/content/learn/<lang>/*.md`：學習單元。
8. `src/content/glossary/<lang>/*.md`：詞彙表。
9. 每換完一類，就執行 `npm run check:content`。

## 5. 替換首頁文案、照片與署名

這幾個檔案不在 `src/content/`，但含有人物專屬文字。

1. `src/i18n/home.ts`：首頁與頁尾文案。人名、年份、主辦人已經從 `site.config.ts` 讀取。章節標題、學校名稱、測驗名稱要手動改。
2. `src/i18n/pages.ts`：`works` 區塊的 `title`、`description`、`after` 含人名與年份。
3. `src/pages/[lang]/index.astro`：頂端的 `P` 物件列出首頁照片檔名。改成新照片。
4. `public/assets/img/`：換成新照片。刪除舊的 `photo-*.webp`。
5. `public/assets/img/credits.json`：每張新照片要有作者、授權、來源頁。
6. `src/i18n/photos.json`：照片尺寸表。
7. 如果新教授沒有澳門經歷，處理 `macau` 頁。細節見第 6 節。

## 6. 刪除或改名 Oakland 專屬項目

1. 刪除 `docs/plan/` 的舊內容，換成新教授的規劃。保留 `SONNET_PLAYBOOK.md` 的格式作為範本。
2. 刪除 `docs/plan/prototype/`、`docs/plan/design-v2-shots/`、`docs/plan/m7-new-sources/`、`works-uncertain.yaml`。
3. 刪除 `docs/plan/MACAU_STORY.md`、`M9-translation-review.md`、`EXTERNAL_REVIEW_BRIEF.md`。
4. 澳門頁：`macau` 是頁面代號，出現在這些地方。要改名就一起改：
   - `src/pages/[lang]/[page].astro` 的 `slugs` 陣列與 `slug === 'macau'` 區塊。
   - `src/components/SiteNav.astro`、`SiteFooter.astro`、`src/pages/[lang]/index.astro` 的導覽陣列。
   - `src/i18n/home.ts` 的 `macau` 區塊。
   - `src/content/pages/<lang>/macau.md`。
   - 不需要這一頁時，刪掉上述項目，並移除 `src/i18n/home.ts` 的對應型別欄位。
5. 測驗頁：`src/pages/[lang]/tests/[slug].astro` 與測驗內容。沒有就刪除，並移除導覽連結。
6. `scripts/check-content.test.ts` 內的 `奧克蘭`、`歐克蘭` 是負向測試用的禁用字。改成 `site.config.ts` 的新值，或在沒有禁用字時刪除該測試。
7. `scripts/e2e.cjs` 的頁面清單 `pages` 要對應新站的路徑。
8. `README.md`：改寫成新站的說明。

## 7. 確認沒有殘留

1. 執行：

   ```bash
   node scripts/new-memorial-checklist.mjs
   ```

2. 腳本會列出仍含 Oakland 專屬字串的檔案。字串清單在腳本最上方。可以加參數，檢查額外字串，例如 `node scripts/new-memorial-checklist.mjs 舊機構名`。
3. 逐一處理。重複執行，直到輸出「沒有殘留字串。」。
4. 在原 Oakland 站執行時，會列出大量結果。這是正常的。

## 8. 驗證

1. `npm run check`：執行 `astro check`、內容檢查、負向測試。必須全過。
2. `npm run build`：建置並產生 pagefind 索引。必須成功。
3. `npm run check:links`：檢查 `dist/` 內的站內連結。
4. 想看端對端與無障礙檢查時，執行 `node scripts/e2e.cjs`（需要 Playwright 的 Chromium）。
5. 內容檢查會擋下這些問題：
   - 缺少雙語對應檔。
   - 來源編號不存在。
   - 引用狀態 C 或 X 的事實。
   - 狀態 U 但沒有 `approvedByUser: true`。
   - 內文出現 `forbiddenNames` 的字。

## 9. taste-skill gate（視覺品質關卡）

規格見 `docs/plan/DESIGN_SPEC.md` 第 3 節第 7 點（gate 與 `CHECK_BUILD`）和第 7 節（驗收）。

1. 保留 `.claude/skills/design-taste-frontend/`。不可修改它的檔案來讓檢查通過。
2. 用特殊建置產生連結不依賴 base 的頁面：

   ```bash
   CHECK_BUILD=1 npm run build
   ```

3. 對英文首頁執行 gate：

   ```bash
   node .claude/skills/design-taste-frontend/scripts/gate.mjs --start dist/en/index.html --root dist
   ```

   檔名與參數以 skill 內的說明為準。
4. 最後一行要是 `GATE: PASS`。出現 `GATE: OPEN` 時，每個 waiver 都要寫明理由。
5. 英文通過後，再對中文首頁執行一次。
6. 換照片後，重新執行 gate。
7. 正式部署不設 `CHECK_BUILD`。
8. 做完 gate，請再執行一次沒有 `CHECK_BUILD` 的 `npm run build`。

## 10. 公開前

1. 取得家屬或相關機構的同意。
2. 把 `site.config.ts` 的 `PREVIEW` 改成 `false`。
3. 把 `public/robots.txt` 的 `Disallow: /` 改成允許，並加上 sitemap 行。
4. 確認 Repo Settings、Pages 的來源是 GitHub Actions。
5. 推送到 `main`。`deploy.yml` 會自動部署。

## 11. 已知限制

1. `src/i18n/home.ts` 與 `src/i18n/pages.ts` 仍含 Oakland 的章節文案。這些要手動換。
2. 頁面代號 `macau` 與測驗頁是 Oakland 專屬的結構。見第 6 節。
3. `site.config.ts` 不能直接被 `.mjs` 和 `.cjs` 腳本讀取，所以部署位置另放 `site.deploy.mjs`。
