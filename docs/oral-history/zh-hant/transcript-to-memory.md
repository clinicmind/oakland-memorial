# 轉錄對照表

用這份表，把一則已核可的節錄，轉成網站可以用同樣審核流程公開的回憶，方式與「分享回憶」投稿相同。

規則：只公開敘述者審閱逐字稿後，以書面逐字核可的節錄。

## 步驟一：填表

| 回憶集合（memories）的欄位 | 要寫什麼 | 允許的值 |
|---|---|---|
| `title` | 敘述者選的姓名。匿名時，姓名留空（匯入腳本會寫成「匿名」）。 | 文字 |
| `relationship` | 取自同意書。 | `student`、`colleague`、`friend`、`family`、`other` |
| `context` | 取自同意書。只寫敘述者允許的內容。 | 文字，選填 |
| `date` | 敘述者核可節錄的日期。 | `YYYY-MM-DD` |
| `consentToPublish` | 一律 `true`，而且必須先有簽好的同意書與節錄的書面核可。 | `true` |
| `lang` | 節錄的語言。 | `en` 或 `zh-hant` |
| `hash` | 由匯入腳本產生。不要手寫。 | 16 個十六進位字元 |
| 內文 | 已核可的節錄，建議 50 到 500 字，純文字。不放連結、不用 Markdown，沒有同意不寫第三人姓名，不寫他離世的細節。 | 文字 |

## 步驟二：做成匯入列（建議）

`scripts/import-memories.mjs` 讀 CSV 檔。它只收「同意公開」已勾選，而且 `approved` 填 `yes` 的列。每則節錄加一列，標題照下面抄，一字不改。

```csv
顯示姓名 / Name to display,與他的關係 / Relationship,在何時何地認識他 / Where and when you knew him,你的回憶 / Your memory,回憶語言 / Language of your memory,同意審核後公開我的回憶 / Publish my memory on the site after review,送出時間 / Submitted at,approved
```

範例列（虛構文字，只示範格式）：

```csv
"範例姓名",學生,"學生，1990 年代","這是範例節錄。請換成已核可的文字。",中文 (zh-Hant),true,2026-12-10,yes
```

站主讀過節錄之前，`approved` 欄留空。匯入腳本不讀信箱欄，所以不要加信箱欄。

## 步驟三：檢查並匯入

1. 先試跑：`node scripts/import-memories.mjs path/to/oral-history.csv --dry-run`
2. 確認摘要顯示，每則已核可的節錄寫入一筆。
3. 拿掉 `--dry-run` 正式執行。
4. 檢查 `src/content/memories/` 新增的檔案。執行 `npm run check`。
5. commit 並推送。告訴敘述者上線日期。

## 產出的檔案

匯入腳本寫出 `src/content/memories/<lang>/<日期>-<姓名>-<hash>.md`：

```markdown
---
title: "範例姓名"
relationship: student
context: "學生，1990 年代"
date: "2026-12-10"
consentToPublish: true
lang: zh-hant
hash: "0123456789abcdef"
---
這是範例節錄。請換成已核可的文字。
```

## 撤回

敘述者撤回時，刪除 `src/content/memories/` 裡的檔案，commit 並推送。刪除原始錄音、筆記與逐字稿。告訴敘述者，搜尋引擎的副本可能還會留存一段時間。
