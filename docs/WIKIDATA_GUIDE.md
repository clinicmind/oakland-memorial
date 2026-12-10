# Wikidata 編輯指南（給人類編者）：Q58894965

> 對象：Thomas Oakland，<https://www.wikidata.org/wiki/Q58894965>
> 比對日期：2026-12-10。比對方式：用 curl 取 `https://www.wikidata.org/wiki/Special:EntityData/Q58894965.json`（修訂 2513204602，最後修改 2026-07-02）。
> 本站只有狀態 V 的事實可以拿來當依據。

## 原則

1. 本站**不自動修改** Wikidata 或 Wikipedia。不寫 bot，不用 QuickStatements 批次匯入。
2. 由人類編者一筆一筆編輯，並遵守 Wikidata 的來源政策（Verifiability）：每個新增的陳述都要附可靠的已發表來源。
3. 先看條目現有的陳述，再決定要不要加。重複的陳述不要新增。
4. 不要只用 Wikipedia（S1）當參考來源。請用下表的原始來源。
5. 來源互相矛盾時，不要替它選一個。退休年份就是這種情況（2010 或 2013，見 F9）。不加退休年份。
6. 每個參考建議填：`reference URL`（P854）、`title`（P1476）、`retrieved`（P813，填你打開網頁的日期）。

## 步驟

1. 打開條目，按「編輯」。
2. 對照下方「比對結果」表。
3. 打開表中的參考網址，自己確認原文。查證紀錄在 <https://clinicmind.github.io/oakland-memorial/en/data/>（`facts.json` 有每筆的 quote）。
4. 缺少的陳述：新增，再附參考。
5. 已有但缺參考或缺限定詞：補上。
6. 完成後，在編輯摘要寫明來源。

## 比對結果

### A. 已一致（不需要動）

| 本站事實 | Wikidata 現況 |
|---|---|
| F2 生於 1939-11-23，Kenosha | P569 有 1939-11-23；P19 Kenosha |
| F3 卒於 2015-03-04，Gainesville | P570 有 2015-03-04；P20 Gainesville |
| F1 名字 Thomas David | P735 有 Thomas、David |
| F5 Indiana University 博士，1967，教育心理學 | P69 Indiana University Bloomington，博士，結束 1967，主修 educational psychology |
| F4 Lawrence College | P69 Lawrence University（學士，結束 1962）。學校一致。學位與年份我們沒有來源，不要由本站加 |
| F6/F7/F8 University of Texas at Austin、University of Florida | P108 已有兩所（缺限定詞，見 B） |
| F25 APA 國際心理學進展傑出貢獻獎，2003 | P166 Q16994960，時間 2003，已有 apa.org 參考 |

### B. 本站有、Wikidata 沒有或不完整（人類編者可查證後新增）

| # | 陳述 | 事實 | 建議參考網址（取自 sources.yaml） |
|---|---|---|---|
| 1 | P69（就讀）Indiana University，碩士（MS），結束時間 1965。學位的條目請自行查詢，不要猜 | F5 | S12：https://apadivision16.org/wp-content/uploads/2015/11/TSP-Fall-2015.pdf |
| 2 | P108（雇主）University of Texas at Austin：加開始 1967、結束 1995 | F7 | S12：https://apadivision16.org/wp-content/uploads/2015/11/TSP-Fall-2015.pdf ；S2：https://www.kenoshafuneralhome.com/?p=15479 |
| 3 | P108 University of Florida：加開始 1995。**不加結束時間** | F8、F9 | S3：https://education.ufl.edu/news/2015/03/09/coe-responds-to-tragic-death-of-professor-emeritus-thomas-oakland/ ；S12（同上） |
| 4 | P108 University of Hong Kong（心理學院教師） | F14 | S12（同上）；S2（同上） |
| 5 | P108 Universidad Iberoamericana，San José，Costa Rica（任教） | F15 | S2：https://www.kenoshafuneralhome.com/?p=15479 |
| 6 | University of Brasilia，Fulbright Scholar（可用 P108 加角色限定詞，或依社群慣例處理） | F13 | S2（同上）；S3（同上） |
| 7 | P108 University of Macau，客座教授，2011-01 至 2011-05 | F16 | S4：https://www.um.edu.mo/fss/psychology/doc/DPSY%20Newsletter%203%20-%202010-2011.pdf |
| 8 | P39（擔任職位）或 P463（成員）：ISPA 會長，1995 至 1997 | F10、F34 | S3（同上）；S12（同上） |
| 9 | International Test Commission 會長 | F11 | S3：https://education.ufl.edu/news/2015/03/09/coe-responds-to-tragic-death-of-professor-emeritus-thomas-oakland/ |
| 10 | International Foundation for Children's Education 會長 | F12 | S3（同上） |
| 11 | P166 APA Division 16 Distinguished Service Award，1990 | F21 | S12：https://apadivision16.org/wp-content/uploads/2015/11/TSP-Fall-2015.pdf |
| 12 | P166 APA Division 16 Senior Scientist Award，2000 | F22 | S12（同上） |
| 13 | P166 NASP Legend Award，2002 | F23 | S8：https://honorsandawards.iu.edu/awards/honoree/6344.html ；S12（同上） |
| 14 | P166 Indiana University School of Education Distinguished Alumni Award，2003 | F24 | S8（同上） |
| 15 | P166 University of Florida Senior Faculty Distinguished International Educator of the Year Award，2004 | F26 | S3（同上） |
| 16 | 別名（alias）：Tom | F1 | S2：https://www.kenoshafuneralhome.com/?p=15479 。現有別名只有 Thomas David Oakland 與 Thomas D. Oakland |

第 8 至 10 項：若 Wikidata 沒有對應的職位或組織條目，請先確認組織條目存在，再決定建立方式。不要為了加陳述而倉促建立新條目。

### C. 其他要檢查的地方

1. P569 與 P570 各有兩個值：精確到日，和只到年份（1939、2015）。年份那筆精確度較低，參考只有 PubMed（S5）。請編者依社群慣例決定，例如把日期精確的值設為優先等級。
2. F25：除了現有的 apa.org 參考，可再補 S12 作為第二個參考。
3. Wikidata 有、本站沒有的陳述：Fellow of the Association for Psychological Science（P166，沒有參考）、美國國籍、安葬地、BA 1962 歷史（參考為 vivo.ufl.edu）。本站沒有這些事實。請勿把本站當來源。需要時，請另找來源自行查證。安葬地屬個人資料，建議不用。

## 不要做的事

1. 不要新增狀態不是 V 的內容（A、B、C、X、U）。
2. 不要加家屬資料。
3. 不要寫「他一共發表了幾篇」。著作目錄只是 Crossref 的部分紀錄。
4. 不要複製 Wikipedia 內文。
