# Tally 投稿表單設定與審核流程

目標：站主只需要點選建立表單、貼一個網址，之後匯入 CSV。網站端已完成。

```mermaid
flowchart LR
  A[訪客按「分享回憶」] --> B[Tally 表單 ?lang=]
  B --> C[站主收到通知信]
  C --> D[Tally 匯出 CSV]
  D --> E[加 approved 欄，填 yes]
  E --> F[node scripts/import-memories.mjs]
  F --> G[檢查、commit、推送]
  G --> H[網站追思牆更新]
```

## 一、建立表單（免費方案）

1. 登入 tally.so，按 Create form，選空白表單。
2. 標題：`分享回憶 / Share a memory`。
3. 開頭說明文字（貼上）：

   > 本網站由臨床心語（ClinicMind）臨床心理師經營。每一則回憶都會先由站主閱讀，才會公開。沒有勾選同意，我們不會公開任何內容。電子郵件不會公開。
   > This site is run by ClinicMind, a clinical psychologist. Every memory is read before it goes up. Nothing is published without your consent. Your email is never published.

4. 依序加入下列欄位。標題一律寫成「中文 / English」。**標題文字請照抄**，匯入腳本靠關鍵字認欄位。

   | 順序 | 標題（照抄） | 類型 | 必填 |
   |---|---|---|---|
   | 1 | `顯示姓名 / Name to display`（說明：留空會顯示「匿名 / Anonymous」） | 短文字 | 否 |
   | 2 | `與他的關係 / Relationship` | 單選 | 是 |
   | 3 | `在何時何地認識他 / Where and when you knew him` | 短文字 | 否 |
   | 4 | `你的回憶 / Your memory`（說明：建議 50 至 500 字 / 50 to 500 words） | 長文字 | 是 |
   | 5 | `回憶語言 / Language of your memory` | 單選 | 是 |
   | 6 | `聯絡信箱 / Contact email`（說明：只用來向你確認，不會公開 / only used to ask you a question, never published） | 電子郵件 | 否 |
   | 7 | `同意審核後公開我的回憶 / Publish my memory on the site after review` | 核取方塊 | 是 |
   | 8 | `同意為長度與錯字略作編修 / May be lightly edited for length and spelling` | 核取方塊 | 否 |

   選項：
   - 關係：`學生 / Student`、`同事 / Colleague`、`朋友 / Friend`、`家屬 / Family`、`其他 / Other`。
   - 語言：`中文 (zh-Hant)`、`English (en)`。

5. 隱藏欄位：在表單加入 Hidden fields，名稱 `lang`（小寫）。網站會把 `?lang=zh-Hant` 或 `?lang=en` 帶進來。
6. 不要加任何檔案上傳欄位。照片請訪客另外用電子郵件寄給站主，由站主查證授權後再用。

## 二、表單設定

1. Settings，關閉 Make responses public（不要公開回覆）。
2. Settings，Notifications，開啟 Self email notifications，填站主信箱。
3. Settings，After submission，選 Redirect to URL，填：
   `https://clinicmind.github.io/oakland-memorial/zh-hant/memories/`
   Tally 免費方案只能填一個固定網址，所以訪客送出後都回中文頁。（英文使用者可從頁面上的語言連結切換。若升級付費方案，可依 `lang` 欄位做條件式跳轉。）
4. Tally 標誌（Made with Tally）保留即可。
5. 按 Publish。

## 三、把網址交給網站

1. Share 頁複製連結，格式 `https://tally.so/r/XXXX`。
2. 把這個網址貼給 Claude 或 Sonnet。
3. 他們會把它填進 `site.config.ts` 的 `MEMORY_FORM_URL`，按鈕就會連到 `https://tally.so/r/XXXX?lang=zh-Hant`（英文頁是 `?lang=en`）。
4. 網站只放純連結，不嵌入 Tally 的 script，所以我們的頁面不會載入第三方追蹤程式。

## 四、審核與匯入

1. 在 Tally 的 Submissions 頁，按 Download，選 CSV。
2. 用試算表打開。在最右邊新增一欄，標題寫 `approved`。
3. 逐列閱讀。同意公開的回憶，在 `approved` 欄填 `yes`。其他列留空。
4. 檢查內容：不可提到其他人的名字（除非對方同意）、不可寫離世細節、簡體字請先改成繁體、沒有不當連結。要改字，直接改 CSV 裡的 `你的回憶` 欄，而且只有在對方勾了第 8 項時才可以改。
5. 存成 CSV（UTF-8），執行：

   ```
   node scripts/import-memories.mjs path/to/export.csv
   ```

   可加 `--dry-run` 只看摘要、不寫檔；`--out 目錄` 指定輸出位置。
6. 腳本只收「同意公開 = 勾選」且「approved = yes/true」的列。它不讀、不寫聯絡信箱，會用文字雜湊略過重複，並印出摘要。
7. 檢查 `src/content/memories/` 新增的檔案，跑 `npm run check`，然後 commit 並推送。

## 五、CSV 欄位對照

腳本用關鍵字比對標題，大小寫與標點不影響。

| 用途 | 標題需包含 |
|---|---|
| 顯示姓名 | `name`、`姓名`、`顯示` |
| 關係 | `relationship`、`關係` |
| 認識情境 | `where`、`when`、`何時`、`何地`、`認識` |
| 回憶內容 | `memory`、`回憶`（不含 `language`、`語言`） |
| 回憶語言 | `language`、`語言` |
| 聯絡信箱 | `email`、`信箱`（只用來排除，不讀值） |
| 公開同意 | `publish`、`公開`、`發布`、`consent`、`同意`（不含 `edit`、`編修`） |
| 核准（站主加） | 標題以 `approved` 開頭，或剛好是 `核准` |
| 送出日期 | `submitted`、`送出`、`提交` |
| 隱藏欄位 | `lang` |

回憶語言的判斷順序：語言欄，然後隱藏欄位 `lang`，最後看文字有沒有中文字。範例在 `scripts/fixtures/tally-sample.csv`，測試用 `node scripts/import-memories.test.mjs`。

## 六、撤下回憶

1. 網站隱私說明請對方「再填一次表單，寫『請撤下』」。
2. 收到後，刪掉 `src/content/memories/<語言>/` 底下對應的 `.md`，推送。
3. 日後若想放聯絡信箱，改 `src/content/pages/*/memories.md` 的「隱私」一節。
