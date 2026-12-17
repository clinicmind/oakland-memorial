# 進度 Progress

> 每個 session 開始時讀；結束時更新。最新的放最上面。

## 總覽

| # | Milestone | 狀態 | 執行者 | 完成日期 |
|---|---|---|---|---|
| — | 規劃 v2、設計規格、原型、執行手冊 | ✅ 完成 | Fable／Opus | 2026-11-17 |
| M0 | 環境準備（P1–P4、Q9–Q13） | ✅ 完成（P4、Q13 延後） | 使用者 | 2026-11-20 |
| M1 | 事實查證 | ✅ 完成（有限制） | Sonnet | 2026-11-20 |
| M2 | 著作目錄 | ✅ 完成（有限制） | Sonnet | 2026-11-20 |
| M3 | 專案骨架＋檢查腳本 | ✅ 完成（CI 與部署皆成功） | Sonnet | 2026-12-06 |
| M4 | 設計系統 v2（taste-skill）＋首頁 | ✅ 完成（gate PASS：英文、中文） | Sonnet | 2026-11-20 |
| M5 | 首頁＋生平區 | ✅ 完成（足跡頁已加世界地圖，2026-12-06） | Sonnet | 2026-11-20 |
| M6 | 學術貢獻區 | ✅ 完成（測驗 2 套） | Sonnet | 2026-11-20 |
| M7 | 學習中心 | ✅ 完成（內容 Opus；版面與整合 Sonnet） | Opus 內容／Sonnet 頁面 | 2026-11-23 |
| M8 | 澳門歲月、傳承、追思牆 | 🔄 頁面完成；等使用者：Tally 網址、真照片 | Sonnet＋使用者 | |
| M9 | 翻譯審校 | ✅ 完成（27 項修正、Opus 決定、learn／glossary 已審；「訪問教授」已統一） | Opus／Sonnet | 2026-11-24 |
| M10 | 上線前檢查、預覽部署 | ✅ 完成（預覽開關、404、分享圖、效能 zh 92／en 85、連結 44 頁無斷鏈） | Sonnet | 2026-12-06 |
| M11 | 聯絡家屬、公開、模板化 | 🔄 信件草稿與模板指南完成；等使用者寄信與回覆 | Sonnet＋使用者 | |

進度：10/12 ▓▓▓▓▓▓▓▓▓▓░░ 83%（M0–M7、M9、M10）

預計：技術工作已完成。剩下的步驟都等使用者：投稿表單、真照片、寄信給家屬或 UF、同意公開。

## 下一個任務

全部等使用者：

1. 直接寄信給曾見過面的家屬（信件在擁有者的私人位置，不在 repo）。收到退信就改問當年同行的同學或共同朋友；不搜尋私人聯絡資料。
2. 照 `docs/plan/TALLY_SETUP.md` 建立 Tally 表單，把網址交給 Claude。
3. 提供首頁照片。
4. 到 GitHub Branches 頁刪除 `prep/contacts` 分支。
5. 寄信後 3 到 4 週：家屬回覆就照辦；沒有回覆也可公開（`PREVIEW` 改 false），並設為 Template repository。

## 紀錄

### 2026-12-11 設計 v3「一個安靜的紀念室」（Sonnet）

規格見 `DESIGN_SPEC.md` 最後一節與其「v3 實作紀錄」。首頁改為八個區塊；全站換新 token 與字體（Source Serif 4、Libre Franklin、Noto Serif TC／Sans TC，自行託管）；內文 18px。刪除氛圍照，分享圖改純文字，照片來源頁同步。紀念冊 PDF 已用新字體重產。截圖在 `docs/plan/shots/v3-*.png`。已知限制：首頁 h1 刻意放很大，skill 的 `hero-lines` 壓力測試必須 waive（理由在 `.taste-skill/waivers.json`）。

### 2026-12-10 V2 擴展（Opus 規劃與審閱，8 個 Sonnet 子代理）

計畫見 `V2_EXPANSION.md`。全部合併到 main，check／build／check:dist／check:links（60 頁）通過；首頁 gate 中英 PASS。

- A 開放資料：`/[lang]/data/`、6 個下載檔（V 事實 32、著作 285、來源、年表）、全站 JSON-LD（Person 只用 V 事實）、`CITATION.cff`、`docs/WIKIDATA_GUIDE.md`（含與 Q58894965 的比對）。授權：資料 CC BY 4.0；網站文字 CC BY-NC 4.0（Opus 決定）。
- B 學術足跡：`/[lang]/works/insights/`；所有數字標「本站目錄中的紀錄（來自 Crossref，不完整）」；合作者合併規則（縮寫相同、名字前綴相容）公開在頁面。
- C 教學套件：5 個單元各一份，`/[lang]/learn/<slug>/teach/`，可列印。Opus 修正：「偏好不等於能力」改為提問，不寫成有來源的事實。
- D 紀念冊：`public/assets/book/` 中英 PDF（49／51 頁），生平頁可下載。紙本刪除螢幕專屬句子。
- E 口述歷史：`docs/oral-history/`（訪談指南、同意書、檢查表、轉錄對照）。OHA 引文未能打開原文（代理阻擋），標 verified: false；Concordia 已核對。
- G 學者紀念工具包：`tools/scholar-kit/`（著作抓取，召回 229／232；事實檢查；新學者骨架）。
- 著作擴充：工具包候選 86 筆 → 收入 50、待查 20、排除 16（`works-expansion-2026-12-10.md`）。目錄 235 → 285。
- 整合：頁尾「資源」欄、學習索引附教學套件、首頁安靜連結、生平頁紀念冊下載。
- 其他：`.taste-skill/gate.json` 不再追蹤（stop hook 的執行紀錄）。


### 2026-12-06 第二輪：聯絡管道與 Tally

- 聯絡：Sonnet 整理公開機構管道（UF 學程主任、葬儀社、Jimerson、Fagan、APA Div 16、ISPA），附來源網址。Opus 決定：清單只私下交給使用者，不放公開 repo；請託信 `letter-forwarding-*.md` 合併。
- Tally：`docs/plan/TALLY_SETUP.md`、按鈕連結（帶 `?lang=`，不嵌入第三方 script）、`scripts/import-memories.mjs`（只匯入同意公開且已核准；不寫電郵；去重）、追思牆與隱私說明。Opus 修正：回憶一律以純文字輸出，網址不變連結（已用惡意測試資料驗證）。


### 2026-12-06 Opus 協調一輪（5 個 Sonnet 子代理）

- M11 信件草稿：`docs/plan/outreach/`（家屬中英、UF 英文＋中文參考譯本、寄出說明）。Opus 修正：刪除未查證的「2011 年完成碩士」與執業地點。
- 模板化：個人資料移到 `site.config.ts`、`site.deploy.mjs`；新增 `docs/TEMPLATE_GUIDE.md`、`scripts/new-memorial-checklist.mjs`。改動前後 dist 完全相同。
- 足跡頁：靜態世界地圖（Natural Earth，公有領域），8 個標記全部對應 V 事實；座標來源記在 `src/i18n/places-map.json`。Indiana 標在 Bloomington，標籤只寫 Indiana。
- 引用：著作 BibTeX／RIS 下載（235 筆，已驗證）、複製 APA 7、學習單元「如何引用本頁」。Opus 修正：兩位作者 APA 逗號、無期刊名的多餘句點。
- M10：PREVIEW 單一開關（含 robots.txt）、中英 404、分享圖、效能（zh 79→92、en 78→85）。Opus 修正合併衝突與重複的 head slot。
- CI 與部署：commit 2336397 皆成功。


### 2026-11-23 M9 決定 8、9 與其他

- 刪除未被引用的 `src/i18n/ui.ts`。學術貢獻區塊的名稱統一：英文「Works」、中文「學術貢獻」（導覽、footer、著作頁標題）。導覽的「生平」與「學術貢獻」現在連到各自的頁面，不再連首頁錨點。
- 用 M9 的檢查法重掃 `learn`、`glossary`、`pages` 的繁中：沒有簡體字（用 `这们发说时国学会对于与为来门问间见关开里` 清單）；英文與中文內文沒有 `—`、`–`。
- 來源整合：保留 Opus 的 `N-T*` id，沒有改成 `S20+`，也沒有把相同網址的來源併成一筆（例如 `N-T1-4` 與 `S17` 同一網址但引句不同）。原因：id 穩定、引句各自保留、改動風險大於好處。若 Opus 要求改，是機械式改動。
- 澳門核准文字「訪問學者／visiting scholar」→「訪問教授／Visiting Professor」：使用者決定（2026-11-24，經 Opus 轉達），已改 `macau.md`（中英）與 `MACAU_STORY.md`；`legacy.md` 沒有該詞。M9 決定表第 3 項已記錄。
- 使用者表示：已有建議的小決定一律照建議執行，並在回報中列出（經 Opus 轉達）。


### 2026-11-23 M7 整合

- 合併 Opus 的 M7 內容與 M9 審校後，整合：59 個 `N-T*` 來源併入 `sources.yaml`（保留原 id，附 `quote`），文內 `[N-T1-1]` 由 `rehype-cite` 轉成指向來源頁的標籤；來源頁改為自然排序並顯示引句。
- 檢查：5 個單元 × 2 語言都是 7 個 H2、含 mermaid 圖與 4–5 題自我檢核。mermaid 全部畫成靜態 SVG。測驗改用 `radiogroup`／`radio` 語意（axe 通過）。
- 首頁的「學習單元」每列連到單元頁；footer 加詞彙表連結。首頁 gate 英文、中文 PASS（waiver 仍是 4 個）。端對端測試（含 learn、glossary、全頁 axe）全部通過。
- 還沒看：教學內容的版面實際閱讀感（我只檢查結構與無障礙）。M9 說的「learn 與 glossary 待複審」由 Opus 處理。


### 2026-11-23 M7 版面、M10 剩餘

- 經 Opus 規劃 session 轉達：M7 內容（T1–T5、詞彙表）與 M9 審校由 Opus 的子代理在 `prep/m7-*`、`prep/m9-review` 分支撰寫，之後由 Opus 審閱合併。我**沒有**編輯 `src/content/learn/**`、`src/content/glossary/**`，也沒有合併那些分支（`git fetch` 時 origin 只有 main）。
- 版面：`/[lang]/learn/`（單元索引）、`/learn/[slug]/`（單元頁）、`/glossary/`、`GlossaryTerm`（原生 popover）、`rehype-quiz`＋`QuizScript`（自我檢核：選項可用滑鼠或鍵盤選，立即標示對錯並展開解釋，不存資料；沒有 JS 時答案收在 `<details>`）。解析格式是 Opus 說明的：編號題目、選項 A-D、`**Answer:** X`（中文 `**答案：** X`）、一句解釋。
- mermaid：建置時用 `rehype-mermaid`（inline-svg）轉成靜態 SVG，頁面不載入 runtime。需要 Chromium：CI 已加 `npx playwright install --with-deps chromium`；本機若 Playwright 版本與瀏覽器不符，設 `CHROMIUM_PATH`。轉換失敗時保留原始碼，不讓建置失敗。
- 測試用示意單元在 `src/fixtures/learn/`（`/[lang]/learn-demo/`，noindex，不進搜尋與 sitemap），沒有真內容。已用 Playwright 驗證：圖會畫出、鍵盤 Enter 選答案會標示對錯並展開解釋（中英文）。
- `@astrojs/sitemap` 已加（排除 learn-demo）。`robots.txt` 預覽期維持 Disallow。
- 外部連結：65 個非 DOI 連結中 3 個 403（S9 WorldCat、S10 Legacy、S15 TAMU，已知被擋）。DOI 連結很多回 403 是出版社擋機器人；書目已用 Crossref 逐筆核對。腳本 `scripts/check-external.mjs`（手動，`SKIP_DOI=1` 可略過 DOI）。
- 本機 `playwright` 套件現在是專案 devDependency（為了 mermaid）。`scripts/e2e.cjs` 也吃 `CHROMIUM_PATH`。
- 已知小問題：kit 的 `system.js` 會把內文裡的「placeholder」字樣用紅框標出（示意單元會看到）。真內容不要用這個字。


### 2026-11-20 M10（Lighthouse，手機模擬）

- 首頁：Performance 72–76、Accessibility 100、Best Practices 100、SEO 66（預覽期 noindex 所致，公開後會回到 100）。`works/`：97／100／100／63。
- 首頁 Performance 未達 90。原因：LCP 約 6–10 秒（模擬慢速 4G），頁面載入約 2 MB 照片。kit 的 `system.js` 會把 lazy 圖片在載入後改成 eager，所以我不能靠 lazy loading 減少。已把照片重新壓成 WebP quality 58（4.1 MB 到 3.4 MB），分數只升一點。skill 自己的 perf 檢查 0 FAIL。換成真照片時，請先把照片壓小再放。
- 還沒做：外部連結檢查、`@astrojs/sitemap`（預覽期 noindex，公開時再加）。


### 2026-11-20 M8（頁面）

- Q13 同意，照草稿使用。新增 U1–U9（`approvedByUser: true`，來源 `UM`）、`/[lang]/macau/`、`/legacy/`、`/memories/`。文字照草稿，第一人稱，署名「臨床心語（ClinicMind），臨床心理師」。沒有其他同學的名字；治療師公會不寫正式名稱；不寫喪禮地點。
- 首頁新增連結到這三頁；所有「Share a memory」按鈕指向 `MEMORY_FORM_URL`（目前是 null，所以連到說明頁）。首頁 gate 英文、中文 PASS。
- 仍待：Tally 網址；替代照片換成真照片（使用者選擇「先用替代照片」）；M8 說的「照片紀錄」（來源、拍攝者、授權、照片中的人）等有真照片時再建。追思留言目前 0 則（`memories` collection 的投稿項目還沒有）。
- 澳門草稿用「visiting scholar」，S4 原文是「Visiting Professor」。草稿是使用者核准的文字，我沒有改。


### 2026-11-20 M5／M6／M10（部分）

- M5：`/[lang]/life/`（敘事＋年表，鍵盤可篩選）、`honors/`、`places/`、`sources/`（含來源不一致說明）、`credits/`。每個事實句後面有來源標籤，連到來源頁錨點。
- M6：`works/`（測驗、書籍、可搜尋與篩選的全部著作；來自 Crossref，標示 2015 年後出版）、`tests/abas-3/`（含三領域圖解）、`tests/ssq/`。沒有任何題目、計分或常模。Pagefind 全站搜尋（`search/`），中英文關鍵字都有結果。
- M10（先做的部分）：全站 `noindex`＋`robots.txt` Disallow（`site.config.ts` 的 `PREVIEW`）、canonical、hreflang（zh-Hant、en、x-default）、內部連結檢查（`npm run check:links`，已進 CI）。檢查抓到並修正一個 bug：帶錨點的連結多一個斜線，來源標籤點不到。
- 驗證：`scripts/e2e.cjs`（preview 上全頁 axe、無橫向捲動、無 console 錯誤、`lang` 正確；年表鍵盤篩選、著作篩選、搜尋）全部通過。首頁 gate 英文與中文再次 PASS（4 個 waiver）。
- 新的 waiver：`neighbour #writing`（手機上該區塊的長度不是整數個螢幕）。
- 限制：足跡頁是清單，沒有世界地圖；子頁沒有跑 consistency（那是首頁的一區一畫面規則；規格明說子頁用單欄閱讀）；Lighthouse 還沒跑；外部連結還沒檢查。
- 規格差異：子頁不用 `main > section`（kit 會把它撐成固定螢幕高度並裁切長內容），改用 `div.doc-block`。


### 2026-11-20 M4 v2（taste-skill 設計）

- 依 DESIGN_SPEC v2 重做。發牌結果沒有改（cool-white-slate、Albert Sans、photo hero、photo-chapters＋word-highlight、nav-centre、footer-dark、close-type、surface-pairs、tonal、initial）。
- **Gate：英文 PASS、中文 PASS。** 3 個 waiver（上限 5）：`copy-headline`（h1 是人名，規格已同意）；`hero-lines`、`hero-maxchars`（zh 頁：checker 把 h1 灌到 32 字做壓力測試，實際 h1 17 字放得下）。
- perf：0 FAIL（字體改用 unicode-range 切片，圖片有 500／960／1280 srcset）。layout check 無 findings。截圖在 `docs/plan/design-v2-shots/`（5 種寬度在 `shots/`，不進 repo）。
- 偏離規格或 skill：
  1. hero lead 改成「He co-authored tests and worked in more than 40 countries.」（原文「built fairer ways to assess children」沒有來源）。
  2. 導覽的主按鈕改為文字連結（`nav__link`），原因：手機 320 寬放不下 logo＋按鈕＋選單。語言切換在導覽右側。
  3. 首頁標題改成含主題名詞的寫法（checker 的 copy-headings）：例如「A career history in four universities」。
  4. 澳門區塊用中葡文路牌照片（Commons，2024 年拍攝，只是方向牌，不暗示 2011 年的場景）；人生章節的澳門照片是舊校園（2011 年正確）。
  5. `photos.mjs fetch` 在 Commons 限流（HTTP 429）時會卡住，改用同樣的縮圖網址慢速下載，自己轉 WebP 並寫 `credits.json`。沒有修改 skill 檔案。
- 替代照片（全部要換成使用者提供或有授權的照片）：hero＝UT Austin 塔樓（CC BY-SA 4.0）；Indiana＝Morrison Hall（CC BY-SA 3.0）；UT＝Main Building（CC0）；UF＝Florida Gymnasium 磚造建築（CC BY-SA 3.0）；澳門＝UM 行政大樓（CC BY-SA 1.0）；learn＝空講堂（公有領域）；writing＝Yale 法學院圖書館閱覽室（CC BY-SA 3.0）；macau＝路牌（CC BY-SA 4.0）；memories＝公園長椅（CC0）。授權列表在 `/[lang]/credits/`。
- 未做：來源標籤（S1 等）在首頁沒有。子頁會有。投稿管道還沒決定，「Share a memory」現在連到頁內的 #memories。


### 2026-11-20 M4

- 完成：`tokens.css`、`global.css`、Fontsource 字體（Newsreader、Inter Variable、Noto Serif/Sans TC，400／500）、元件 SiteHeader、LangSwitch、MobileNav、Hero、StatRow、ContributionCard、Timeline、TimelineItem、SourceBadge（popover）、QuoteBlock、TopicTile、Callout、Breadcrumb、SiteFooter；`/[lang]/styleguide/`（noindex）。
- 驗證：4 種視窗 × 亮／暗，共 8 組。無橫向捲動、無 console 錯誤、axe 無 serious／critical（0 項違規）。選單開關、Esc、來源 popover、年表篩選都用 Playwright 測過。截圖在 `docs/plan/styleguide-shots/`，腳本 `scripts/shots.cjs`。
- **偏離規格（為了對比 ≥ 4.5:1）**：淺色 `--ink-3` 由 `#8A857C` 改 `#6E695F`；淺色 `--brass` 由 `#A0742C` 改 `#8A6420`。原規格值對比約 3.3:1 與 3.6:1。深色模式不變（`--ink-3` 由 `#8B877E` 微調為 `#9A958B`）。
- 原型的示意文字有未查證內容（如「11 套」「2010 訪問」），styleguide 不使用。數字用 `00` 占位。
- 限制：WorldMap、TestStructure、WorksBrowser、Quiz、GlossaryTerm、PhotoGallery、StoryCard 留到 M5–M8。導覽連結（life/works/learn/macau/memories）頁面尚未建立。

### 2026-11-20 M2

- `works.yaml`：233 筆。231 筆來自 Crossref（子代理找出 DOI，我再逐筆用 Crossref 重查，標題、作者都由 API 回傳；每筆作者含 Oakland）。另 2 筆測驗：SSQ（S14）、ABAS-3（S17）。來源 S19 = Crossref。
- 排除：33 筆 PsycEXTRA dataset／posted-content（通訊、會議報告，書目性質不明）。不確定的 2 筆放 `docs/plan/works-uncertain.yaml`，不上線。2 筆因 429 沒重查（已排除）。
- 限制：Crossref 召回不完整，清單不是窮盡的。11 套測驗只找到 2 套（SSQ、ABAS-3）；ABAS-II（2003）只有書目引用（F31a）。Pearson 頁說 5 套、訃聞說 11 套（F18b），不寫數字。
- 書籍（Open Library 找到約 10 本，如 1974 *Assessing minority group children*、2010 *Bayley-III clinical use and interpretation*）年份和出版者未逐本核對，**未列入** `works.yaml`。M6 前可用 Crossref／目錄再核。
- 書籍核對（Crossref）：加入 B001 *International Perspectives on Academic Assessment*（Springer, 1995）與 B002 *Bayley-III Clinical Use and Interpretation*（Elsevier, 2010）。其餘 Open Library 的書（*Assessing minority group children* 1974、*Psychological and educational assessment of minority children* 1977、*International perspectives on psychology in the schools*、Mpofu & Oakland 2010 等）Crossref 只找到書評、再版或年份不一致，**仍未列入**。
- 主題標籤已改以標題為主（期刊名 *School Psychology International* 不再觸發 international）。
- 2015 年後的條目是逝世後出版或登錄較晚，M6 顯示時要標註。
- 標題裡有 HTML 實體已解碼。主題標籤用關鍵字自動標，M6 前抽查。

### 2026-11-20 M1／M3

- M1：用子代理核對，再自行用 curl 下載 S1、S2、S3、S4、S8、S12 原文抽查關鍵引句，全部相符。結果寫入 `src/content/data/facts.yaml`（含 `quote`、`note`）。
- 更正：F23 NASP Legend Award 是 **2002**（S8、S12），不是 2001。F30 作者順序是 Oakland、Horton、Glutting；S14 出版者是 Pearson，不寫 The Psychological Corporation。F19 縮窄為 ABAS-3（Harrison & Oakland, 2015；S17）。F16 S4 寫明 2011 年 1–5 月、Visiting Professor、一個學期。
- F7 已解：1967 到任、1995 離任（S2、S12）。1968／1994 在任何來源都沒出現。
- F34：ISPA 會長 1995–1997（只有 S12）。
- 限制：S5（PubMed）、S9（WorldCat）、S10（Legacy）、S15（TAMU）打不開（cookie 或 403），未用偽裝方式繞過。S6 內容已由 S12 重印版取得（S12 p.32–40）。F32 仍為 B。F31b、F33 仍為 C。
- ~~建議轉 Opus：F9 退休年份。~~ **已決定（見 MASTER_PLAN 9.1 Q14）：不寫年份。**原問題： S3 與 S1 寫 2010；S2 與 S12 寫 2013。計畫中的「2010 停教、2013 正式榮休」解釋與原文不符（S3 明寫 2010 授予 emeritus）。需決定：兩種年份並列加註，或只寫「從 UF 退休」不寫年份。
- ~~建議轉 Opus：F18b 測驗數量。~~ **已決定（Q15）：不寫數量。**原問題： S2 寫 11 套；S8、Pearson 寫 5 套。網站目前不寫數字，只列來源上找得到的測驗。需決定如何呈現。
- F17：S2 寫 50 國、S3 寫 45 國、S8 寫 40 多國。網站用「超過 40 個國家」（S8）。
- M3：Astro 5.18、i18n（zh-hant 預設、兩語言都加前綴）、collections、`npm run check`（astro check＋內容檢查＋8 個負向測試）、ci.yml、deploy.yml 已完成。`npm create astro` 無法取得範本，改手寫骨架。

### 2026-11-20 M0

- 使用者回覆 Q9–Q12；網路已完全開放；repo `clinicmind/oakland-memorial` 已建立。
- 規劃文件複製到 `oakland-memorial/docs/plan/`。之後以該處為準。
- 執行交給 Sonnet session；可用 Sonnet 子代理平行處理獨立任務。


### 2026-11-17 規劃 session

- 完成：MASTER_PLAN v2、DESIGN_SPEC、SONNET_PLAYBOOK、MACAU_STORY 草稿、PROGRESS、視覺原型。
- 原型驗證：桌面 1360px（中、英）、手機 390px（中）、360px（英）。無 console 錯誤、無橫向捲動；年表篩選正常。
- 新查證（搜尋摘要層級）：SSQ（F30）、Handbook of International School Psychology（F32）、ABAS-II 2003（F31a）、ABAS-3 年齡範圍（F20）。
- 限制：本 session 無法打開原文網頁（網域被封鎖）。


### 2026-12-06 M10 上線前準備（不公開）

- 公開／預覽單一開關：`site.config.ts` 的 `PREVIEW`。`robots.txt` 改由 `src/pages/robots.txt.ts` 產生（原 `public/robots.txt` 已刪）。`PREVIEW = true`：全站 `noindex`、robots `Disallow: /`。`PREVIEW = false`：不輸出 `noindex`、robots `Allow: /` 並指向 `sitemap-index.xml`。兩種都已建置並檢查 `dist`；提交時維持 `true`。404 與 learn-demo 一律 `noindex`。注意：GitHub Pages 專案頁的 robots.txt 在 `/oakland-memorial/` 底下，搜尋引擎只讀網域根目錄，所以預覽期真正擋索引的是 `noindex` meta。
- 404：`src/pages/404.astro`（輸出 `dist/404.html`），中英雙語，連到兩種語言的首頁與搜尋頁。
- 分享圖：`scripts/make-og.ts`（`npm run og`，Playwright 截圖）產生 `public/assets/og/og-en.png`、`og-zh-hant.png`（1200x630）。用站台色、標題、hero 替代照片（Insightwm，CC BY-SA 4.0；圖上標示作者與授權，credits 頁加一句說明）。沒有教授影像。`Base.astro` 輸出 `og:title/description/url/image/locale(zh_HK、en_US)/locale:alternate`、`twitter:*`。
- 效能改動：首頁 hero 加 `preload`（含 srcset）、手機 `sizes` 從 150vw 改 120vw、preload Albert Sans 字型、建置後用 esbuild 壓縮 `dist/assets` 的 CSS／JS（`scripts/minify-dist.mjs`，480 KB 到 258 KB；`public/` 原始檔不動）。Noto Sans TC 已由 fontsource 依 unicode-range 切片，不另做 subset。CLS 本來就是 0。
- Lighthouse（手機模擬，`astro preview`）。前：en 78／100／100／66，zh 79／100／100／66（Perf／A11y／BP／SEO）。後：en 85／100／100／66，zh 92／100／100／66。LCP en 5.6 s 到 4.1 s，zh 5.3 s 到 3.2 s。SEO 66 是 `noindex` 所致，公開後回升。
- 還沒到 90（en 85）：剩下的瓶頸是頁面載入的非 hero 照片（kit 的 `system.js` 會把 lazy 圖片改 eager）與 `_page_.css` 內 Noto Sans TC 的 @font-face 規則（約 108 KB）。要再降需改 kit 或換真照片時壓小。
- `npm run check`、`npm run build`、`npm run check:links`（44 頁）、`scripts/e2e.cjs` 通過。

### 2026-12-06 追思投稿（Tally）準備

- 新增 `docs/plan/TALLY_SETUP.md`（建表單、設定、審核流程）。`MEMORY_FORM_URL` 仍為 `null`，站主貼網址即可。
- 按鈕連結改由 `src/i18n/url.ts` 的 `shareHref`／`memoryFormHref` 產生：有網址時帶 `?lang=zh-Hant` 或 `?lang=en`，純連結；`null` 時維持原行為。
- `scripts/import-memories.mjs`：讀 Tally CSV，只收同意公開且 `approved` = yes 的列，不寫信箱，雜湊去重。測試 `scripts/import-memories.test.mjs`。
- 追思牆在 `memories` 頁，只顯示同語言回憶，另一語言有回憶時顯示連結。`check-content` 不再要求 memories 雙語對等。

### 2026-12-10 V2-A 開放資料

- `src/layouts/Base.astro` 輸出 schema.org JSON-LD（WebSite；首頁與生平頁 Person；著作頁 ItemList；學習單元 LearningResource；資料頁 Dataset）。邏輯在 `src/i18n/openData.ts`，Person 只用狀態 V 的事實，用到非 V 就建置失敗。
- 資料檔：`/data/{facts,sources,works,timeline}.json`、`/data/{facts,works}.csv`。頁面 `/[lang]/data/`。授權 CC BY 4.0。
- `CITATION.cff`、`docs/WIKIDATA_GUIDE.md`。`npm run check:data`（含負向測試）納入 `npm run check`；`npm run check:dist` 在 build 後檢查實際輸出。
- 待 Opus 決定：學習單元 LearningResource 的授權（目前暫用 CC BY 4.0）與 educationalLevel 文字；導覽列與頁尾加入 /data/ 連結。

### 2026-12-11 紀念冊 PDF 版面重做（prep/book-design）

- 只改版面，不改內容。封面（滿版常青綠，純字體）、題詞頁（核准的那句話，沿用首頁）、「寫在前面／A note」（沿用首頁文字）、章首頁（大數字、標題、細線）、目錄、頁尾（書名＋頁碼，封面／題詞／前言／封底無）、年表兩欄、Mermaid 改站上配色、附錄小字雙欄、版權頁、封底。
- 檔案：`src/pages/[lang]/book.astro`、`src/components/BookOpener.astro`（新）、`src/styles/book.css`、`scripts/make-book.mjs`（`printBackground: true`）。足跡章首放 UT Austin 主樓照（原有授權照，照片來源頁已涵蓋）。
- 頁數：zh 54→51、en 51→50。大小：zh 3.7 MB、en 2.6 MB。截圖在 `docs/plan/shots/book-v3-*.png`。
- 限制：Mermaid 內字型沿用原本的 Arial（改字型會讓節點文字被截）；zh 版有少數字元由系統後備字型（WenQuanYi）補上。

### 2026-12-12 內頁 v3（prep/inner-v3）

- 全部內頁改為 v3「安靜的紀念室」：共用標頭、閱讀欄加黏貼目錄、信式排版（澳門、傳承）、年份欄、結尾「繼續閱讀」。只改版面與樣式，沒有改文字、事實或來源編號。細節見 `DESIGN_SPEC.md`「v3 內頁」。
- 新增：`PageHeader.astro`、`ReadingLayout.astro`、`ContinueReading.astro`、`src/i18n/inner.ts`、`src/styles/inner.css`。改動：`[page]`、works、learn（index、單元、教學套件）、tests、glossary、search、data、credits、insights。
- 驗證：`npm run check`、`build`、`check:dist`、`check:links`（60 頁）通過；axe 16 頁種類 × 中英 × 1440／390：serious／critical 0，無橫向捲動；紀念冊 PDF 頁數不變（zh 51、en 50）。首頁 gate 中英都是 FAIL 1（`copy-headings`，首頁未改動），待處理。
- 截圖：`docs/plan/shots/inner-v3-{life,macau,legacy,works,learn,memories}-{zh,en}-{1440,390}.png`。

### 2026-12-12 補充三則親述與「金牛」照片（prep/golden-bull）

- 新事實 U10（金牛）、U11（2011-01-20 體育館）、U12（2023 研討會），狀態 U、`approvedByUser: true`、來源沿用 `UM`。原文記在 `MACAU_STORY.md`「2026-12-12 補充（使用者原文）」。
- 澳門頁新增兩節「體育館裡的一句話」（pull quote，加「依記憶記錄」註記，註記必須保持可見）和「金牛」（兩張並排照片，手機直排）。傳承頁「延續他的工作」結尾加一段（2023）。
- 照片：站主自己拍的兩張（`golden-bull-ingredients`、`golden-bull-bowl`，webp，已去除所有中繼資料，500／960／原寸 1080）。版權屬站主，經同意使用，不是 CC。`credits.json` 新增 `own: true`、`licenceUrl: null`、`page: null`；照片來源頁與紀念冊的來源章節據此不輸出連結，導語改為「除了兩張金牛照片，其餘來自 Wikimedia Commons」。元件：`GoldenBullFigure.astro`。
- 未公開：2023 年簡報截圖含他人版權的肖像與書中圖片。
- 紀念冊 PDF 已重新產生（zh 52 頁、en 51 頁）。截圖：`docs/plan/shots/golden-bull-{zh,en}-{1440,390}.png`。

### 2026-12-12 補充家中影片「他桌上的我們」（prep/home-video）

- 新來源 `YT1`（Doug Jones：〈Dr. Oakland's home〉，YouTube，2026-12-12 取用）。新事實 U13（狀態 U、`approvedByUser: true`、來源 `UM`、`YT1`）。原文記在 `MACAU_STORY.md`「2026-12-12 補充（使用者原文）」。
- 澳門頁在「金牛」之後新增一節「他桌上的我們」，元件 `HomeVideo.astro`（網頁與紀念冊共用）。本頁內容目錄已加入此節。
- 影片用 facade：點擊前沒有任何 iframe 或縮圖，不向 YouTube／Google 發出請求。點擊後換成 `youtube-nocookie.com` 的 iframe（`start=305`）。按鈕是真正的 `<button>`；另有「在 YouTube 觀看」連結，無 JS 也能用（無 JS 時隱藏播放面板）。站上沒有 CSP，所以沒有改 `frame-src`；日後若加 CSP，只開 `youtube-nocookie.com`。
- 紀念冊：不放 iframe，只印本節文字與觀看網址。
- 不下載、不託管影片的任何畫面。使用者另提供的截圖不放上網站。照片來源頁只列照片，沒有媒體清單，所以沒有加影片一行；影片出處見資料來源頁 `YT1`。
- 紀念冊 PDF 已重新產生（zh 52 頁、en 51 頁）。截圖：`docs/plan/shots/home-video-{zh,en}-{1440,390}.png`。

### 2026-12-12 補充與老師的合照（prep/duo-photo）

- 使用者（站主臨床心語）提供第一張有 Oakland 教授的照片：他搭著站主的肩膀，兩人都在笑，背景是澳門的壁畫。2011，澳門。同意公開。`MACAU_STORY.md` 已記錄；其他含同學的照片待同學同意。
- 檔案：`oakland-and-student-2011.webp`（原檔只有 480×720，不放大、不裁切、已去除中繼資料），`photos.json`、`credits.json`（`own: true`，新增選用欄位 `title`：中英標題）。元件 `NoteFigure.astro`（首頁與紀念冊共用）。
- 放置：首頁「寫在前面」（桌機左文右圖，圖 400px 靠右，右欄起點在全頁共用的 x 線；平板 340px、手機 240px，圖在標題與信之間）；紀念冊「寫在前面」頁（60mm 寬加說明「2011，澳門。」，仍是一頁，zh 52／en 51 頁不變）。首頁不顯示說明文字，因為 gate 的 `visual-caption` 規則不允許圖下有說明；首頁靠 alt 傳達。桌機中文信的字級縮為 34px 才放得進一屏。不用作 hero（hero 維持純字體）。分享圖是純文字，未改。
- `#note` 的 `no-visual` waiver 已移除（現在有照片）。waiver 剩 4 個。首頁 gate 中英都只剩 `copy-headings`（原本就有，與本次無關）。axe 首頁與照片來源頁 × 中英 × 1440／390：serious／critical 0。
- 文字：照片來源頁與紀念冊導語改為「除了臨床心語提供的照片，……Wikimedia 的照片中沒有他，只是地點的替代照片」。首頁頁尾連結由「照片來自 Wikimedia Commons」改為「照片來源」（原句已不全對）。`MASTER_PLAN.md` Q17（2026-11-20 決定先用替代照片）是歷史紀錄，未改。
- 截圖：`docs/plan/shots/duo-{zh,en}-{1440,390}.png`。

### 2026-12-12 追思感改版 v4（prep/v4-memorial，未合併 main）

- 首頁兩個錯誤：(1) 「一生的幾個地方」不再釘住（pinned-chapters）。釘住的舞台在整頁截圖會留下一屏空白；改成兩屏的四列靜態排版（左文右圖）。(2) 頁尾「分享回憶」改為一般主要按鈕（原本是整列寬的淡色長條）。
- 肖像 hero：`oakland-portrait-2011.webp`（590x1050）與 `-500.webp`，不放大、無中繼資料。圖在右（桌機）／名字上方（手機），名字下方寫「1939 – 2015」，保留兩個按鈕。已加入 `credits.json`（`own: true`）與 `photos.json`。未放進紀念冊封面（封面維持純字體設計），分享圖維持純文字。
- 生平頁：頂端新增「他的一生」九段敘事（`life.md` 的 `story`，每段有 `factIds`，段尾上標來源編號由這些事實的 `sourceIds` 算出）。原本的逐句清單移到「逐條查證」，另補 F1、F3。`check-content` 會檢查 `story` 的 factIds（C/X 或未確認 U 會失敗）。只用狀態 V 的事實。
- 追思牆：新增 8 則回憶卡（zh 原文 4 則、en 翻譯 4 則：金牛 U10、體育館 U11、2023 研討會 U12、專業 U4）。schema 新增選填欄位 `heading`、`order`、`note`、`translationOf`。署名「臨床心語，2010–2011 年澳門大學學生」。體育館卡保留「依記憶記錄」註記。數字（「目前有 N 則回憶」）在建置時由資料算出。邏輯在 `src/i18n/memories.ts`，卡片在 `MemoryCard.astro`。
- 追思頁：順序改為回憶牆、分享一則回憶（三個提問＋表單按鈕或「表單還在準備中」）、流程與隱私。沒有信箱設定，所以沒有寫「可寄信給站主」。頁面標題改為「追思紀念」／「Memories of him」。
- 紀念日：首頁 hero 內一行，只在 11 月 23 日與 3 月 4 日由瀏覽器顯示（`site.config.ts` 的 `birthMonthDay`、`deathMonthDay`；來源 F2、F3）。預設隱藏。
- 首頁順序：hero、寫在前面、追思卡（最新 2 則）、一生的幾個地方、其餘。首頁原本的三步驟說明移除（頁面上有提問與流程）。
- 想多認識他：生平頁尾新增外部連結區（`MoreAbout.astro`、`src/i18n/more.ts`，網址取自 sources.yaml）。新來源 `UF2015`、`ISPA-AWD`（只列為延伸閱讀，沒有新增事實）。首頁「一生的幾個地方」下有連結。
- Waiver 共 5 個：`no-visual #memories` 改為 `text-only #memories`；新增 `hero-maxchars`（壓力測試的 54 字 h1）。
- 驗證：check、build、check:dist、check:links（60 頁）通過；紀念冊 zh 52 頁（4.9 MB）、en 51 頁（3.9 MB）；axe 12 組 serious／critical 0，無橫向捲動；首頁 gate 中英只剩 `copy-headings`（原本就有）。截圖：`docs/plan/shots/v4-{home,life,memories}-{zh,en}-{1440,390}.png`。

### 2026-12-14 30 個 UI 概念審核與套用（prep/ui30）

- 逐項判斷與證據：`docs/plan/UI30_REVIEW.md`（已做 15、加強 9、新做 2、不適用 4）。只改版面、樣式與介面字串；沒有改事實、內容文字、來源編號；發牌 token 值不變。
- 新增 token（`src/styles/v3.css`）：`--tap`、`--ratio-photo`、`--ratio-video`、`--anchor-offset`。等於 kit 尺度的寫死間距改用 `--s-*`。
- 導覽與定位：導覽列標出目前所在區（`aria-current`）；`Breadcrumb` 自帶語言標籤並加分隔符，目錄分析頁改用它；內頁的跳到主要內容改連 `#main`（原本連回首頁）。
- 空狀態與系統狀態：著作篩選 0 筆的說明與「清除搜尋」；搜尋頁載入中、失敗、無 JS 的說明；Pagefind 中文介面改用繁體字串（原本落到簡體），0 筆時提示下一步。
- 觸控目標：小測驗答案列、著作按鈕、目錄分析展開列、目錄連結（觸控螢幕）、延伸閱讀連結、麵包屑點擊範圍都達 44px。
- 無障礙：修正生平頁來源上標的 axe serious（label-content-name-mismatch）。
- 圖片：首頁「寫在前面」照片 lazy、其餘補 `decoding="async"`。不需要新圖。紀念冊沒有受影響的部分，PDF 未重新產生。
- 驗證：`npm run check`、`build`、`check:dist`、`check:links`（60 頁）通過。axe 37 頁 × 1440／390：改動前 70/74 組乾淨（生平頁中英 × 兩寬各 1 個 serious），改動後 74/74，serious／critical 0，無橫向捲動。首頁 gate 未重跑（build 已結束，重新 arm 會改 `.taste-skill` 狀態檔）；首頁只加了圖片屬性。

### 2026-12-17 QA 修正 v4.1（prep/v4-1-fixes，未合併 main）

來源：Muse 在真實瀏覽器（桌機 1920）做的人工 QA。逐項結果：

- A1 生平頁 zh 年表 2003：資料裡 `timeline.yaml` 的 T2003b 有 zh 文字（「APA 國際心理學進展傑出貢獻獎」），建置結果也有，所以「第二項是空的」在目前版本無法重現（瀏覽器實測該列可見、opacity 1）。仍依指示改成和其他獎項一致：保留英文獎名，後接中文譯名「（國際心理學進展傑出貢獻獎）」。
- A2 生平頁 en「想多認識他」：中英兩頁都由同一份 `moreGroups` 產生，三組標題與 11 個項目一致（實測）。無法重現，未改結構。新增兩項（見 B）後仍一致。
- A3 回憶卡：譯註原本是署名段落內的 `span`，純文字讀取時會黏在一起。改成獨立的 `<p class="mcard__tr">`。
- A4 「目前沒有官方紀念網站」改為「除了本站，目前沒有其他專門紀念他的網站。」中英都改。
- A5 首頁 hero：Base.astro 的頭部腳本改為同時加 `m-enter` 與 `m-enter-done`，kit 的「先 opacity 0」等待規則不再生效；文字與肖像一開始就可見。動態只剩 `@media (prefers-reduced-motion: no-preference)` 下的 transform 位移（從可見狀態開始）。沒有改 kit 檔（改 kit 會觸發 gate 的 kit-edited FAIL）。`data-enter` 與 `m-enter` 都保留，gate 的 hero-enter 通過。
- A6 著作頁：下載按鈕的 285 是全部紀錄（含 3 項測驗，測驗列在上方獨立區塊）；下方清單與「282 of 282」只算非測驗著作。數字本身都正確，是標示不一致。改成「下載全部（共 285 筆：下方清單 282 筆著作，加上上方 3 項測驗）」。
- A7 口述歷史工具包：`[contact email]` 全部換成回憶表單網址（https://tally.so/r/e5B7PJ）。其他方括號是給訪談者填的欄位（日期、當地危機專線），是範本設計，保留。`docs/plan/outreach/` 是內部信件草稿，不屬公開網站，未動。
- A8 zh 搜尋框 placeholder：目前建置為「搜尋」，是繁體；全站 zh 頁掃描也沒有簡體字。UI30 已修，無法重現。
- A9 追思頁側邊目錄：改用捲動位置判斷（最後一個頂端已捲過 `--anchor-offset` 的標題），點目錄後標示一定對得上；實測每個連結點擊後標題頂端 96px，標示正確。
- A10 `#kits`：加 `html { scroll-padding-top: var(--anchor-offset) }` 與 `.idx` 的 scroll-margin。
- A11 en 學習單元：五個單元與教學套件的英文頁都有英文內容，連結都指向 `/en/`，頁面無中文（掃描 en 全站）。無法重現，未加「(in Chinese)」標示。
- A12 首頁追思：連結改為「閱讀全部 N 則回憶 →」（N 由資料算出），在卡片正下方。

B 新連結：UFGIVE、FASP-USF 兩個來源加入 `sources.yaml`（引文照指示原文），「他的名字仍在」群組加兩項；UFGIVE 下加一行「想以行動紀念他的人，可以從這裡捐款。」不點名 FASP 獎助的得主。
C 加入行事曆：`public/assets/oakland-dates.ics`（兩個每年全日事件：11 月 23 日冥誕、3 月 4 日紀念日；CRLF、UID、DTSTAMP、RRULE:FREQ=YEARLY）。連結放在追思頁「分享一則回憶」之後。日期來自 F2、F3。

- 補充：搜尋頁輸入框補 `aria-label`（axe `label-title-only`，原本只有 title）。axe 5 頁種類（首頁、生平、追思、著作、搜尋）× zh/en × 1440/390：serious／critical 0。首頁 gate zh 與 en 都只剩 `copy-headings`（原本就有）；waiver 沒有增減。紀念冊已重新產生。截圖 `docs/plan/shots/v41-*.png`。
