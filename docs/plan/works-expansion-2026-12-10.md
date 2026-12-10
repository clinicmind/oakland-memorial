# 著作目錄擴充紀錄（2026-12-10）

## 做法

1. 執行 `npm run kit:fetch-works`。姓名 "Oakland, Thomas"。機構關鍵字 Florida、Texas、Indiana、Macau、Nebraska。`--known` 與 `--compare` 都用 `src/content/data/works.yaml`。輸出放在 scratch 資料夾，不在 `src/`。
2. 工具輸出 317 筆（high 與 medium 293 筆，low 24 筆）。用正規化 DOI 去重；沒有 DOI 時用正規化標題加年份。已在 `works.yaml` 的紀錄去掉後，剩 86 筆。
3. 每一筆都在 2026-12-10 開啟 Crossref 紀錄（`api.crossref.org/works/<doi>`）或 OpenAlex 紀錄。沒有 DOI 的紀錄只用 OpenAlex。部分紀錄另查 PubMed 或 DOAJ 以確認期刊名。
4. 判準：
   - 收：作者是 Oakland，名為 T 或 Thomas；並且符合下列任一項：機構與他當時的機構相符；有共同作者已在 `works.yaml`；主題是學校心理、測驗、氣質、適應行為或國際心理學，且出版處是心理或教育類。
   - 排除：通訊的行政項目（會議記錄、會長致詞、會議報告、公告、勘誤、封面）；多作者且除了姓名外沒有其他連結的項目；已在目錄的重複項；明顯是另一個人的紀錄。
   - 其餘放 `docs/plan/works-uncertain.yaml`，每筆附 `reason`。

## 數量

| 類別 | 筆數 |
|---|---|
| 工具候選中不在目錄的紀錄 | 86 |
| 收入 `works.yaml`（W232 至 W275、B003 至 B007、T003） | 50 |
| 待查（`works-uncertain.yaml`） | 20（新增 19，加原有的 Gifted Child Today 1 筆；Gifted Child Today 在 86 筆內） |
| 排除 | 16 |
| 合計 | 50 + 20 + 16 = 86 |

目錄由 235 筆變成 285 筆。

收入的 50 筆，來源：只有 Crossref（S19）28 筆；只有 OpenAlex（S20）21 筆；兩者並用 1 筆（W253，Crossref 無作者欄，作者來自 OpenAlex）。

`works-uncertain.yaml` 原有 2 筆。1999 年 Nussbaum 等人的論文（共同作者 Nussbaum、Black、Stanford、Balise 都在 W098）符合收入條件，已移到 `works.yaml`（W246）。標題只是期刊名的 Gifted Child Today 留在原處。

## 排除（16 筆）

| 理由 | 筆數 | 項目 |
|---|---|---|
| 通訊行政項目：會議記錄、會長致詞、理事會報告、公告 | 7 | Minutes (1980)；The President's message: Completing our unfinished business (1983)；President's message (1984)；The president's message (1984)；Kratochwill elected first editor of PSP (1984)；Report from APA's Council of Representatives (1987)；APA to produce new monograph series for school/educational practitioners (1988) |
| 會議公告或會議報告 | 4 | Fourth ITC International Conference (2003)；5th Conference of the International Test Commission (2005)；Report from the IV Brazilian Conference of Psychological Assessment (2009)；Report: International Conference on Educational Measurement and Evaluation (2012) |
| 已在目錄的重複項 | 1 | An international perspective on ethics codes in psychology (Warwick 典藏，2012)。作者與 W186（Oxford Handbook 章節）完全相同 |
| 另一位 T. Oakland（醫學與腫瘤領域；Crossref 機構 GNS Healthcare） | 2 | COPD triple therapy abstract (2021)；IFNG expression, thoracic oncology (2025) |
| 多作者，姓名以外沒有任何連結 | 2 | Verhaltensauffälligkeiten und schwache Leistungen von Jungen in der Schule (2006)；ISPA's Role in the Promotion of Quality Assurance (2009)。兩筆的共同作者都不在目錄；後者的 OpenAlex 主題是醫療品質 |

## 待查（新增 19 筆）

每筆的 `reason` 寫在 `docs/plan/works-uncertain.yaml`。

| 理由 | 筆數 |
|---|---|
| ICPSR 資料集（兩個版本）：Crossref 的中間名縮寫是 L.，與 D. 不同 | 2 |
| OpenAlex 把不相關的作者併在一起（空間認知，與 Hambleton 的重疊是假的） | 1 |
| 悼詞：單一作者，主題不在清單 | 1 |
| 出版商網站的範例測驗報告，不是出版品 | 1 |
| 章節標題標出另一位作者，Oakland 可能是書的編者 | 4 |
| 2020 年的重印，疑似 2010 年那本書的重複 | 1 |
| 單一作者（或共同作者不在目錄），沒有機構，出版處不明 | 6 |
| 主題（離婚的父親）不在他的領域，可能是另一個人 | 1 |
| 標題是 OCR 亂碼，出版處不明（共同作者 Brue 在目錄） | 1 |
| 單一作者，只有典藏庫，期刊不明 | 1 |

## 判斷時要注意的幾點

1. PsycEXTRA 的 Crossref 類型是 dataset。這些是 APA 的灰色文獻。本次收了其中的實質內容（調查、評論、測驗與國際心理學），沒有收行政項目。目錄的 `type` 一律寫 article，只有 PsycTESTS 的問卷（T003）寫 test。
2. W268 與 W269 標題相同，但 DOI 不同（兩次會議的資料集）。分開保留。
3. B007（Routledge 2013）是舊書的電子版重發行。紀錄的年份是 2013。Crossref 沒有作者欄，OpenAlex 列 Saigh 與 Oakland。Oakland 可能是編者。
4. 沒有 DOI 的 21 筆，`url` 指向紀錄中的 ERIC、PubMed、DOAJ、PsycNET 或 OpenAlex 頁面。`doi` 為 null。
5. 部分 OpenAlex 紀錄沒有期刊名（W232、W233、W234、W236、W238、W239、W244、W254、W258、W265、W274、B005）。`venue` 欄省略，不猜。
6. 中間名縮寫的衝突沒有自動處理。ICPSR 那兩筆因此放待查。

## 收入清單（50 筆）

| id | 年 | 標題 | DOI | 證據 |
|---|---|---|---|---|
| W232 | 1972 | A Factor Analysis of Several Reading Readiness Measures for Different Socioeconomic and Ethnic Groups. | none (https://files.eric.ed.gov/fulltext/ED068909.pdf) | OpenAlex only (ERIC ED068909): Matuszek, Oakland. Matuszek is in W016 and W019. |
| W233 | 1972 | Effects of Knowledge of Criterion Groups on the Test Performance of Negro and Mexican-American Students. | none (https://eric.ed.gov/?id=ED064379) | OpenAlex only (ERIC ED064379): Oakland, Emmer. Emmer is in W005 and W010. Related to W010. |
| W234 | 1977 | Contrasting Localized Norms for Mexican-American Children on the ABIC. | none (http://files.eric.ed.gov/fulltext/ED150466.pdf) | OpenAlex only (ERIC ED150466): Buckley, Oakland. Buckley is in works.yaml. Topic ABIC norms. |
| W235 | 1981 | Selected characteristics of Division of School Psychology members | `10.1037/e587422009-002` | Crossref: Oakland, Thomas; Mowder, Barbara. Topic school psychology; venue PsycEXTRA (APA). |
| W236 | 1982 | Stability of the Adaptive Behavior Inventory for Children. | none (https://files.eric.ed.gov/fulltext/ED222278.pdf) | OpenAlex only (ERIC ED222278): Wilkinson, Oakland. Wilkinson is in works.yaml. Topic ABIC. |
| W237 | 1983 | School psychology in New Zealand | `10.1037/e543002009-008` | Crossref: Oakland, Thomas. Topic school psychology; venue PsycEXTRA (APA). |
| W238 | 1983 | Stability of the SOMPA's Sociocultural Modalities. | none (https://files.eric.ed.gov/fulltext/ED236216.pdf) | OpenAlex (W256301758, ERIC ED236216): Wilkinson, Oakland. Wilkinson is in works.yaml. |
| W239 | 1987 | School Psychology in South America. | none (http://files.eric.ed.gov/fulltext/ED290993.pdf) | OpenAlex only (ERIC ED290993): Wechsler, Oakland. Wechsler is in works.yaml. Conference paper. |
| W240 | 1988 | School psychology in five south american countries: a 1989 perspective | none (https://dialnet.unirioja.es/servlet/articulo?codigo=3857265) | OpenAlex: Revista Interamericana de Psicología 22(1), 41-55. Co-author Wechsler is in works.yaml. |
| W241 | 1993 | International perspectives on tests used with children and youths | `10.1016/0022-4405(93)90034-g` | Crossref: Oakland, Thomas; Hu, Sherman (Hu in W047 and others). OpenAlex affiliation: University of Texas at Austin. Journal of School Psychology. |
| W242 | 1996 | Education reform: Challenges for psychology and psychologists. | `10.1037/0735-7028.27.1.24` | OpenAlex: Thomas D. Oakland, raw affiliation University of Florida (1996). Crossref: Professional Psychology: Research and Practice; 8 authors. |
| W243 | 1996 | Racial-Ethnic Comparisons of Temperament Constructs for Three Age Groups Using the Student Styles Questionnaire. | none (https://eric.ed.gov/?id=EJ542329) | OpenAlex (ERIC EJ542329): Stafford, Oakland; Measurement and Evaluation in Counseling and Development 29(2). Stafford is in W089 and others. |
| W244 | 1997 | Special needs educators' perspectives on school psychology practices in East and Southern Africa | none (http://www.africabib.org/rec.php?RID=Q00023311&DB=p) | OpenAlex only: Mpofu, Zindi, Peresuh, Oakland; vol. 2(2), 45-58. Mpofu, Zindi, Peresuh are in works.yaml. Venue not shown in the record. |
| W245 | 1997 | Temperament-based learning styles as moderators of academic achievement. | none (https://pubmed.ncbi.nlm.nih.gov/9105497) | OpenAlex + PubMed 9105497: Horton (Illinois State University), Oakland; Adolescence 32(125), 131-141. Horton in W104, W110. |
| W246 | 1999 | Neuropsychological characteristics of severely dyslexic children who demonstrate substantial improvement in reading | `10.1093/arclin/14.8.686a` | Crossref: "T. Oakland" with Nussbaum, Black, Stanford, Balise, who are all co-authors of W098 (same research group). Previously in works-uncertain.yaml; moved here. |
| W247 | 1999 | What's new in testing? | `10.1037/e509712012-004` | Crossref: Oakland, Thomas. Topic testing; venue PsycEXTRA (APA). |
| W248 | 2000 | International Guidelines to Assist in Adapting Tests | `10.1037/e629852012-007` | Crossref: Oakland, Thomas. Topic test adaptation; venue PsycEXTRA (APA). |
| W249 | 2002 | Ten ethical issues associated with computer-based testing and the internet | `10.1037/e508652012-003` | Crossref: Oakland, Thomas. Topic testing ethics; venue PsycEXTRA (APA). |
| W250 | 2002 | Alternative treatments for attention-deficit/hyperactivity disorder: does evidence support their use? | none (https://pubmed.ncbi.nlm.nih.gov/11795624) | OpenAlex + PubMed 11795624: Brue (Texas Woman's University), Oakland TD; Alternative Therapies in Health and Medicine 8(1). Brue is in W111. |
| W251 | 2003 | Examination for professional practice in psychology: Some implications for the professional preparation of school psychologists | `10.1037/e537392009-004` | Crossref: Oakland, Thomas. Topic school psychology training; venue PsycEXTRA (APA). |
| W252 | 2004 | Learning disabilities internationally and in Brazil: issues to consider in developing services for brazilian students with learning disabilities | none (https://doaj.org/article/1cd45b23437042d09f74bb6dee344f4a) | OpenAlex: affiliation University of Florida; DOAJ record names the journal Avaliação Psicológica 3(2). Topic learning disabilities, Brazil. |
| W253 | 2004 | Selected Ethical Issues Relevant to Test Adaptations | `10.4324/9781410611758-8` | Crossref: book chapter, no author list. OpenAlex: Oakland as sole author. Topic test adaptation; venue Psychology Press book. |
| W254 | 2005 | Commentary #1: What Is Multicultural School Psychology? | none (https://psycnet.apa.org/record/2005-09733-001) | OpenAlex (PsycNET 2005-09733-001): affiliation University of Florida. Topic school psychology. Journal not shown in the record. |
| W255 | 2005 | International Status of Testing: A Brief Summary | `10.1037/e603892007-015` | Crossref: Oakland, Thomas. Topic testing, international; venue PsycEXTRA (APA). |
| W256 | 2005 | School Psychology Internationally | `10.1037/e603892007-016` | Crossref: Oakland, Thomas. Topic school psychology, international; venue PsycEXTRA (APA). |
| W257 | 2005 | Test Development and Use In Brazil: The Role of the Brazilian Institute of Psychological Assessment | `10.1037/e508602012-003` | Crossref: Wechsler, Solange; Oakland, Thomas. Wechsler is in works.yaml (10 records). |
| W258 | 2006 | Aspectos individuales que influencian en el desempeño durante el examen psicológicas | none (http://pepsic.bvsalud.org/scielo.php?script=sci_arttext&pid=S0103-84862006000200009) | OpenAlex: affiliation University of Florida; co-author Merino-Soto is in W230. Spanish title kept as recorded. Journal not shown in the record. |
| W259 | 2006 | Factor Verification of the 2002 AAMR's Concept of Adaptive Behavior | `10.1037/e532832007-001` | Crossref: Wei, Youhua; Oakland, Thomas D. Wei is in W154. Topic adaptive behavior. |
| W260 | 2008 | Ethical Issues Associated with Test Use in Cross-Cultural Research | `10.1037/e490432008-001` | Crossref: Oakland, Thomas. Topic testing ethics, cross-cultural; venue PsycEXTRA (APA). |
| W261 | 2008 | On the need to secure psychological test materials | `10.1037/e508562012-010` | Crossref: Gregoire, Jacques; Oakland, Thomas. Topic testing; venue PsycEXTRA (APA). |
| W262 | 2009 | A critical analysis of cross-cultural research and testing practices: Implications for improved education and training in psychology. | `10.1037/a0014516` | OpenAlex: affiliation University of Florida. Co-authors Hambleton and Bartram are in works.yaml. Crossref: Training and Education in Professional Psychology. |
| W263 | 2009 | Influence of Adaptive Behavior on Residential and Vocational Independence of Adults With Intellectual Disabilities | `10.1037/e626472009-001` | Crossref: Callueng, Oakland, Woolf. Callueng and Woolf are in works.yaml. Topic adaptive behavior. |
| W264 | 2009 | Venezuelan Children Temperament Styles and Comparison with their United States Peers | none (https://doaj.org/article/019760959c2a4bce9cb782094687de16) | OpenAlex: affiliation University of Florida for Oakland and Wei (Wei in W154); León in W213. DOAJ names the journal Interamerican Journal of Psychology 43(1). |
| W265 | 2010 | Concepts and models in disability, functioning, and health. | none (https://psycnet.apa.org/record/2009-17630-001) | OpenAlex (PsycNET 2009-17630-001): Peterson, Mpofu, Oakland. Mpofu is in works.yaml. Type kept as in the record (article). |
| W266 | 2011 | Adaptive Behavior Assessment System-II Teacher/Daycare Provider Form--Ages 2-5: Its Factor Structure and Typology | `10.1037/e680972011-001` | Crossref: Callueng, Carmelo M.; Oakland, Thomas. Callueng is in works.yaml. Topic adaptive behavior. |
| W267 | 2011 | Advances and Challenges in Test Adaptation Research | `10.1037/e578442014-053` | Crossref: Gintiliene, Grazina; Oakland, Thomas. Topic test adaptation; venue PsycEXTRA (APA). |
| W268 | 2011 | The status of test development and use internationally | `10.1037/e523472012-003` | Crossref: Oakland, Thomas. Topic testing, international; venue PsycEXTRA (APA). Different DOI from W269 (kept as a separate record). |
| W269 | 2011 | The status of test development and use internationally | `10.1037/e578442014-003` | Crossref: Oakland, Thomas. Topic testing, international; venue PsycEXTRA (APA). Different DOI from W268. |
| W270 | 2012 | Contribution of Community Independence on Adaptive Behavior Beyond Intelligence in Adults With Intellectual Disabilities | `10.1037/e665242012-001` | Crossref: Callueng, Oakland (Thomas D.), Woolf. Callueng and Woolf are in works.yaml. Topic adaptive behavior. |
| W271 | 2012 | International Knowledge Displayed by School Psychology Students in the United States | `10.1037/e664522012-001` | Crossref: Callueng, Jones, Oakland (Thomas D.). Callueng and Jones are in works.yaml (W188 is the journal version). |
| W272 | 2012 | International Perspectives: School Psychology Training and Practices Around the Globe | `10.1037/e645942012-001` | Crossref: Brown, Jimerson, Oakland (Thomas D.), Shahroozi. Jimerson is in works.yaml. |
| W273 | 2013 | International school psychology: Contributions to psychological practice | `10.1037/e546342013-010` | Crossref: Oakland (Thomas D.), Jimerson, Shane R. Jimerson is in works.yaml. |
| W274 | 2015 | Group and cultural differences in assessing intelligence | none (https://nyuscholars.nyu.edu/en/publications/group-and-cultural-differences-in-assessing-intelligence) | OpenAlex (NYU Scholars): Saklofske, van de Vijver, Oakland, Suzuki. Saklofske is in W131, W168, W202. Topic intelligence assessment. |
| W275 | 2016 | Temperament Styles of Children from Samoa and the United States | `10.2139/ssrn.2746309` | OpenAlex affiliation: University of Macau. Co-author Callueng is in works.yaml. Crossref type: posted-content (SSRN preprint). |
| B003 | 1977 | Psychological and educational assessment of minority children | none (https://openalex.org/W1937756688) | OpenAlex: Oakland (book, Brunner/Mazel, ISBN 9780876301456). Topic assessment of minority children; psychology publisher. |
| B004 | 2008 | Adaptive behavior assessment system-II : clinical use and interpretation | none (http://www.sciencedirect.com/science/book/9780123735867) | OpenAlex: Oakland, Harrison (book, Elsevier eBooks). Harrison is in works.yaml. Topic adaptive behavior. |
| B005 | 2010 | Assessment in rehabilitation and health | none (https://openalex.org/W563979816) | OpenAlex: Mpofu, Oakland (book, ISBN 9780205501748). Mpofu is in works.yaml. Topic rehabilitation assessment. |
| B006 | 2010 | Rehabilitation and health assessment: Applying ICF guidelines | none (https://openalex.org/W617716092) | OpenAlex: Mpofu, Oakland (book, Springer eBooks). Mpofu is in works.yaml. |
| B007 | 2013 | International Perspectives on Psychology in the Schools | `10.4324/9780203771273` | Crossref: Routledge book, no author list. OpenAlex: Saigh and Oakland (Saigh in W044, W045). Year is the 2013 eBook issue year of the record. Oakland may be editor. |
| T003 | 2012 | International Knowledge Questionnaire | `10.1037/t35067-000` | Crossref: PsycTESTS record; Oakland, Jones, Callueng (all in works.yaml). Type set to test. |
