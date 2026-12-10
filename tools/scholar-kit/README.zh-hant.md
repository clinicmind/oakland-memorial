# scholar-kit（學者紀念網站工具包）

這組工具協助你為已故學者建立紀念網站。它只負責研究與查證。它不會發布任何內容，也不會決定什麼是真的。這些由人來決定。

共三支腳本，都是純 Node ESM，使用本 repo 已有的 `yaml` 套件。

| 腳本 | npm 指令 | 功能 |
|---|---|---|
| `fetch-works.mjs` | `npm run kit:fetch-works` | 在 Crossref 與 OpenAlex 找候選著作，逐筆評分，輸出「候選」與「不確定」兩個檔案。 |
| `check-facts.mjs` | `npm run kit:check-facts` | 對照 `facts.yaml` 與 `sources.yaml`。可重新請求每個來源網址。輸出有日期的報告。 |
| `new-scholar.mjs` | `npm run kit:new-scholar` | 在你指定的資料夾建立空白內容（資料 YAML、中英頁面骨架、設定檔佔位）。 |

## 工作流程

```mermaid
flowchart TD
  C[0. 先聯絡家屬<br/>取得同意] --> R[1. 研究<br/>親自打開每個來源]
  R --> S[sources.yaml<br/>facts.yaml]
  R --> F[fetch-works<br/>候選與不確定]
  F --> H[2. 人工查證<br/>逐筆打開 DOI]
  H --> W[works.yaml]
  S --> K[check-facts<br/>報告]
  K -->|有問題| R
  S --> B[3. 建置頁面<br/>中英兩種語言]
  W --> B
  B --> V[4. 審閱<br/>第二位讀者、家屬閱讀]
  V -->|需修改| B
  V --> P[5. 家屬書面同意公開]
  P --> G[6. 發布<br/>PREVIEW = false]
```

1. **先取得同意。** 在公開任何內容之前，先問家屬。家屬書面同意之前，保持 `PREVIEW = true`（全站 noindex）。
2. **研究。** 親自打開每個來源。記錄網址、取用日期和一小段引文。只有讀過原文，才能把狀態設為 `V`。狀態代碼見 `docs/TEMPLATE_GUIDE.md` 第 3 節。
3. **著作。** 執行 `fetch-works`。逐筆打開候選檔裡的 DOI。只複製你確認過的紀錄。不確定檔未經查證，不可複製。
4. **查證事實。** 執行 `check-facts`。修正每個問題，並閱讀警告。
5. **建置。** 從零開始時，用 `new-scholar` 建立骨架。頁面只根據 `facts.yaml` 撰寫。
6. **審閱。** 第二位讀者閱讀中英兩種版本。家屬閱讀最終文字。
7. **發布。** 取得書面同意後，才把 `PREVIEW` 改成 `false`。

## 在 session 代理環境執行

在本環境，Node 需要這兩個設定：

```bash
export NODE_USE_ENV_PROXY=1
export NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt
```

在沙箱之外不需要。

腳本內建的禮貌規則：

- 一次只送一個請求。請求之間至少間隔 1.2 秒（可用 `SCHOLAR_KIT_MIN_GAP_MS` 調整）。
- 遇到 HTTP 429 與 5xx 時，退避後重試，並遵守 `Retry-After`。
- 每個 API 回應都快取在 `.cache/scholar-kit/`（已加入 .gitignore）。第二次執行不會連網。要更新請刪除該資料夾。
- User-Agent 是通用字串：`scholar-kit/0.1 (static scholar-memorial toolkit; metadata lookup)`。
- 選用：`export SCHOLAR_KIT_MAILTO=you@example.org` 會把聯絡信箱加到 User-Agent 與 `mailto` 參數，進入較快的「polite pool」。腳本內不寫死任何信箱。

## fetch-works

```bash
npm run kit:fetch-works -- --name "Family, Given M." \
  --affiliation "University of X,Y College" \
  --from 1960 --to 2020 \
  --compare src/content/data/works.yaml   # 選用：與你已信任的清單比對
```

選項：`--orcid`、`--affiliation "a,b"`、`--from`、`--to`、`--coauthors "Fam1,Fam2"`、`--known works.yaml`（從已查證清單學習共同作者姓氏）、`--compare works.yaml`、`--out 資料夾`（預設 `out/works`）、`--max-pages`（每個查詢預設 8 頁，每頁 200 筆）、`--sources crossref,openalex`。

`--out` 內的輸出：

- `works.candidates.yaml`：信心 `high` 或 `medium` 的紀錄。
- `works.uncertain.yaml`：信心 `low` 的紀錄。做法與本 repo 的 `docs/plan/works-uncertain.yaml` 相同：不上線。
- `fetch-summary.json`：數量與選用的比對結果。

每筆紀錄符合 `works.yaml` 結構（`type`、`year`、`authors`、`title`、`venue`、`doi`、`url`、`topics`、`sourceIds`），另加四個審閱欄位：`confidence`、`score`、`reasons`、`foundIn`。貼進 `works.yaml` 前要刪掉這四欄。`topics` 只是關鍵字猜測，`sourceIds` 是空的。兩者都要手動填。

### 評分方式

| 證據 | 分數 |
|---|---|
| 名字（given name）完整相符 | 35 |
| 只有縮寫相符 | 20 |
| 中間名縮寫相符 | 5 |
| ORCID 相符 | 60 |
| 作者所屬單位含你給的關鍵字 | 30 |
| 共同作者重疊（每位 15，上限 30） | 最多 30 |
| 同一筆在 Crossref 與 OpenAlex 都出現 | 10 |

70 分以上是 `high`。45 到 69 分是 `medium`。低於 45 分是 `low`。作者名單中沒有姓名相符者，該筆直接捨棄。若雙方都有中間名縮寫但不同，視為不相符。任何紀錄都不會自動接受。即使是 `high`，意思也只是「很可能，仍要查」。

共同作者名單來自 `--coauthors`、`--known`，以及已有 ORCID 或單位相符的紀錄（出現在兩筆以上者）。

### 以 Thomas D. Oakland 測試

2026-12-10 執行，對照本 repo 的 `src/content/data/works.yaml`（235 筆，233 筆有 DOI，統一雙斜線寫法後為 232 個不重複 DOI）。使用 Crossref 加 OpenAlex，不限年份。「找到」表示該 DOI 出現在輸出中。

| 設定 | high / medium / low | 我們的清單在 high+medium 找到 | 在 low 找到 | 未找到 | 候選（high+medium）中屬於我們清單者 |
|---|---|---|---|---|---|
| 只給姓名 | 0 / 264 / 50 | 225 / 232（97.0%） | 4 | 3 | 225 / 264（85.2%） |
| 姓名加單位關鍵字（Florida、Texas、Indiana、Macau、Nebraska） | 194 / 94 / 26 | 226 / 232（97.4%） | 3 | 3 | 226 / 288（78.5%） |
| 同上，再加 `--known` 共同作者 | 199 / 91 / 24 | 227 / 232（97.8%） | 2 | 3 | 227 / 290（78.3%） |

說明：

- 召回率高：232 個 DOI 中有 229 個（98.7%）出現在輸出中。3 個漏掉的是兩篇期刊論文（其中一個是 SICI 形式 DOI）和一本書。
- 「不在我們清單」不等於「錯誤」。加上單位關鍵字時，多出 62 筆候選（4 筆 high、58 筆 medium），另有 23 筆 low。所有多出的紀錄中，約一半沒有 DOI（只有 OpenAlex 有）。
- 多出紀錄的範例（未查證）：「International perspectives on tests used with children and youths」（1993）、「A critical analysis of cross-cultural research and testing practices」（2009）、「International Perspectives on Psychology in the Schools」（2013）。這些看起來是同一位作者的真實著作，我們手工清單沒有收，或歸在別處。另一類是 APA 第 16 分組的通訊稿（「Minutes」、「The President's message」，1980 至 1988）。姓名正確，但不是學術著作。這要由人決定。
- 有一筆多出的「Education reform: Challenges for psychology and psychologists」（1996，16 位作者）因單位命中而評為 `high`。這說明 `high` 仍然要查。
- 只給姓名時沒有 `high`，因為沒有獨立證據確認身分。請提供單位或 ORCID。
- 限制：各索引的品質不同。舊紀錄常缺 ORCID 與單位。只有縮寫的作者證據很弱。常見姓名會產生很多錯誤候選。

## check-facts

```bash
npm run kit:check-facts -- \
  --facts src/content/data/facts.yaml --sources src/content/data/sources.yaml \
  --also src/content/data/works.yaml,src/content/data/timeline.yaml,src/content/pages \
  --check-urls
```

報告內容：

- 沒有 `sourceIds` 的事實，以及引用不存在來源編號的事實；
- 狀態 V、A、B 但沒有 `quote` 的事實；沒有 `checkedOn` 的 V 事實；
- 狀態 C 或 X 的事實（不可上線）；
- 各狀態數量；
- 沒有任何事實使用的來源。`--also` 可接檔案或資料夾（`.md`、`.yaml`），並列出只在那裡使用的來源；
- 有網址但沒有 `accessedOn` 的來源；
- 加上 `--check-urls`：每個來源網址的 HTTP 狀態（依序、每秒一個）。401、403、429 會歸為「拒絕自動存取，請手動打開」，不代表網頁已消失。

報告寫到 `.cache/scholar-kit/reports/fact-check-YYYY-MM-DD.md`（可用 `--out-dir` 更改）。有問題時結束碼為 1，否則為 0。未使用的來源和失效網址只算警告。

本 repo 的結果（2026-12-10；`--also` 涵蓋資料、頁面、learn、glossary 與 `src/i18n`）：46 項事實、79 個來源。狀態數量：V 32、U 9、C 3、X 1、B 1。問題：F31b 與 F33 沒有來源（狀態都是 C，已知缺口）；F32b 狀態 B 且沒有 quote；F18b（X）、F27、F31b、F33（C）禁止上線。警告：S5、S6、S7、S9、S10、S11、S18 沒有被任何內容使用；24 個來源有網址但沒有取用日期；N-T1-1 逾時；S9、S10、S15、S18、N-T1-3、N-T3-3 拒絕自動存取（403 或 429）。其餘網址都回傳 200（S5 回傳 203）。

## new-scholar

```bash
npm run kit:new-scholar -- --name "Smith, Jane Q." --out ../smith-memorial-content --born 1930 --died 2020
```

它會寫出 19 個檔案：四個附有結構說明與範例的空白資料 YAML、`en` 與 `zh-hant` 各六個頁面骨架、佔位用的 `site.config.ts`、`site.deploy.mjs.placeholder`，以及 `SCAFFOLD_NEXT_STEPS.md`。腳本不會寫入目前 repo 的 `src/` 或 `public/`。目標資料夾非空時會拒絕，除非加 `--force`。請搭配用模板建立的 repo 使用（見 `docs/TEMPLATE_GUIDE.md`）。

## 倫理守則

1. **家屬同意。** 紀念網站是否存在、哪些內容公開，由家屬決定。蒐集追思、使用照片或公開之前，先取得同意。在此之前保持 `noindex`。記錄誰在何時同意。
2. **隱私。** 不公開住址、病史，也不公開家屬與官方訃聞以外的死因細節。不公開在世親屬的資料，除非他們同意。投稿的追思要有書面同意才能發布。
3. **不做 AI 擬像。** 不製作模仿學者的聊天機器人、合成聲音、生成圖像或影片。
4. **不杜撰語錄。** 每句引文都逐字來自你打開過的來源，並註明出處。不在引號內改寫。不用看似合理的軼事填補空白。
5. **事實要有來源。** 讀過原文才設為 V。來源互相矛盾時，在頁面上說明。不可悄悄選一邊。
6. **著作權。** 不複製測驗題目、常模表或手冊內文。只放書目資料。
7. **自動比對只是線索。** 姓名相符不等於同一人。常見姓名會混入別人的著作。逐筆閱讀每個候選。
8. **善待公開 API。** 保持速率限制與快取。不要對 Crossref 或 OpenAlex 猛打請求。
