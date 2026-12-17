# 口述歷史工具包 / Oral History Kit

[繁體中文](#繁體中文) | [English](#english)

---

## 繁體中文

### 這是什麼

這是一套工具，幫助舊學生與舊同事，把關於 Thomas D. Oakland 的記憶說得更完整，並以合乎倫理的方式留下來。網站的「分享回憶」表單適合幾行短文。這套工具適合 15 到 45 分鐘的訪談，或較長的書面回憶。

### 誰適合用

- 想訪談舊學生、舊同事的人（訪談者）。
- 想接受訪談，或自己寫較長回憶的人（敘述者）。

### 倫理原則

1. 先同意，再錄音或記錄。
2. 敘述者可以審閱逐字稿，也可以刪除或限制內容。
3. 敘述者自己選擇具名或匿名。
4. 敘述者在公開之前，可以隨時撤回。
5. 不追問他離世的細節。
6. 沒有書面同意，不公開任何內容。

這些原則參考 Oral History Association 的 Principles and Best Practices，以及大學的口述歷史倫理說明。來源與核對狀態見 `docs/plan/oral-history-sources.yaml`。本專案是民間紀念工作，不是學術研究，所以不需要 IRB 審查。但如果你在大學任職，並想把訪談用於研究，請先詢問你所屬機構的倫理委員會。

### 從邀請到公開

```mermaid
flowchart LR
  A[1 邀請<br/>說明目的與權利] --> B[2 簽同意書<br/>錄音或書面]
  B --> C[3 訪談<br/>依訪談指南]
  C --> D[4 逐字稿<br/>整理成文字]
  D --> E[5 敘述者審閱<br/>可改、可刪、可限制]
  E --> F[6 選出節錄<br/>填轉錄對照表]
  F --> G[7 站主審核<br/>approved = yes]
  G --> H[8 匯入並公開<br/>追思牆]
  E -. 隨時可撤回 .-> X[刪除原始檔]
```

1. 邀請：寄出同意書與訪談指南，讓對方先讀。
2. 簽同意書：對方選擇錄音或書面、具名或匿名。
3. 訪談：依訪談指南進行，遵守訪談者檢查表。
4. 逐字稿：訪談者整理成文字，不加入沒說過的話。
5. 審閱：敘述者讀逐字稿，修改、刪除或限制任何段落。
6. 選節錄：只挑敘述者核可的段落，填「轉錄對照表」。
7. 審核：站主依「分享回憶」同樣的流程審核。
8. 公開：用 `scripts/import-memories.mjs` 匯入，節錄會出現在追思牆。

### 檔案

| 檔案 | 用途 |
|---|---|
| [訪談指南](zh-hant/interview-guide.md) | 問題清單 |
| [同意書範本](zh-hant/consent-form.md) | 訪談前簽署 |
| [訪談者檢查表](zh-hant/interviewer-checklist.md) | 訪談前、中、後 |
| [轉錄對照表](zh-hant/transcript-to-memory.md) | 節錄轉成可匯入的投稿列 |

### 聯絡

請使用本站的回憶表單：https://tally.so/r/e5B7PJ。也可以到[追思紀念頁](https://clinicmind.github.io/oakland-memorial/zh-hant/memories/)。

---

## English

### What this is

This kit helps former students and colleagues of Thomas D. Oakland record fuller memories of him, in an ethical way. The site's "Share a memory" form suits a few lines. This kit suits an interview of 15 to 45 minutes, or a longer written memory.

### Who it is for

- People who want to interview former students or colleagues (interviewers).
- People who want to be interviewed, or to write a longer memory themselves (narrators).

### Ethical principles

1. Consent comes before recording or note taking.
2. The narrator can review the transcript, and can delete or restrict content.
3. The narrator chooses to be named or anonymous.
4. The narrator can withdraw at any time before publication.
5. Nobody probes for details of his death.
6. Nothing is published without written consent.

These principles follow the Oral History Association's Principles and Best Practices and university oral history ethics guidance. Sources and their verification status are in `docs/plan/oral-history-sources.yaml`. This project is a community memorial, not academic research, so it needs no IRB review. If you work at a university and want to use interviews for research, ask your institution's ethics board first.

### From invitation to publication

```mermaid
flowchart LR
  A[1 Invite<br/>explain purpose and rights] --> B[2 Sign consent<br/>recorded or written]
  B --> C[3 Interview<br/>follow the guide]
  C --> D[4 Transcript<br/>write it down]
  D --> E[5 Narrator review<br/>edit, delete, restrict]
  E --> F[6 Choose excerpts<br/>fill the mapping sheet]
  F --> G[7 Moderation<br/>approved = yes]
  G --> H[8 Import and publish<br/>memory wall]
  E -. withdraw any time .-> X[Delete originals]
```

1. Invite: send the consent form and interview guide so the person can read them first.
2. Sign consent: the person chooses recorded or written, named or anonymous.
3. Interview: follow the interview guide and the interviewer checklist.
4. Transcript: the interviewer writes the words down and adds nothing that was not said.
5. Review: the narrator reads the transcript and edits, deletes or restricts any passage.
6. Choose excerpts: use only passages the narrator approves, and fill in the mapping sheet.
7. Moderation: the site owner reviews them in the same way as "Share a memory" submissions.
8. Publish: import with `scripts/import-memories.mjs`. Excerpts appear on the memory wall.

### Files

| File | Purpose |
|---|---|
| [Interview guide](en/interview-guide.md) | Question list |
| [Consent form template](en/consent-form.md) | Sign before the interview |
| [Interviewer checklist](en/interviewer-checklist.md) | Before, during, after |
| [Transcript-to-memory sheet](en/transcript-to-memory.md) | Turn an excerpt into an importable row |

### Contact

Please use the site's memory form: https://tally.so/r/e5B7PJ. You can also go to the [memories page](https://clinicmind.github.io/oakland-memorial/en/memories/).
