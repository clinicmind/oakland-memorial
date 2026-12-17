import type { Lang } from '../../site.config';
// 「想多認識他」：外部連結。網址一律取自 sources.yaml（sourceId），這裡只放中性的標示。
// 只列公開資料；不描述離世原因。ISPA 獎只寫「ISPA 以他的名字頒發這個獎」。
type Item = { id: string; label: Record<Lang, string>; by: Record<Lang, string>; note?: Record<Lang, string>; extra?: Record<Lang, string> };
export const moreGroups: { title: Record<Lang, string>; items: Item[] }[] = [
  {
    title: { 'zh-hant': '訃聞與悼念', en: 'Obituaries and tributes' },
    items: [
      { id: 'S2', label: { 'zh-hant': '訃聞（家屬版本）', en: 'Obituary (family version)' }, by: { 'zh-hant': 'Kenosha Funeral Home', en: 'Kenosha Funeral Home' } },
      { id: 'S10', label: { 'zh-hant': '訃聞與留言簿', en: 'Obituary and guestbook' }, by: { 'zh-hant': 'Gainesville Sun，Legacy.com', en: 'Gainesville Sun, on Legacy.com' } },
      { id: 'S3', label: { 'zh-hant': '學院聲明，2015 年 3 月', en: 'College statement, March 2015' }, by: { 'zh-hant': 'University of Florida College of Education', en: 'University of Florida College of Education' } },
      { id: 'S12', label: { 'zh-hant': '悼念文，2015 年秋季號', en: 'Tribute, Fall 2015 issue' }, by: { 'zh-hant': 'APA Division 16，The School Psychologist', en: 'APA Division 16, The School Psychologist' } },
      { id: 'S5', label: { 'zh-hant': '訃文 “Thomas D. Oakland (1939-2015)”，2015', en: 'Obituary “Thomas D. Oakland (1939-2015)”, 2015' }, by: { 'zh-hant': 'American Psychologist（PubMed）', en: 'American Psychologist (PubMed)' } },
      { id: 'UF2015', label: { 'zh-hant': '2015 年通訊（PDF），內有懷念他的一段', en: '2015 Newsletter (PDF), with a remembrance of him' }, by: { 'zh-hant': 'University of Florida School Psychology Program', en: 'University of Florida School Psychology Program' } },
    ],
  },
  {
    title: { 'zh-hant': '他的名字仍在', en: 'His name lives on' },
    items: [
      { id: 'ISPA-AWD', label: { 'zh-hant': 'Tom Oakland ISPA Outstanding International Scholar Award', en: 'Tom Oakland ISPA Outstanding International Scholar Award' }, by: { 'zh-hant': 'International School Psychology Association（ISPA）', en: 'International School Psychology Association (ISPA)' }, note: { 'zh-hant': 'ISPA 以他的名字頒發這個獎。', en: 'ISPA awards this prize in his name.' } },
      { id: 'UFGIVE', label: { 'zh-hant': 'Thomas Oakland International School Psychology Fellowship Endowment', en: 'Thomas Oakland International School Psychology Fellowship Endowment' }, by: { 'zh-hant': 'University of Florida Advancement', en: 'University of Florida Advancement' }, note: { 'zh-hant': '佛羅里達大學有一個以他命名的獎學金基金，資助學校心理學博士生。', en: 'The University of Florida has a fellowship endowment in his name for doctoral students in school psychology.' }, extra: { 'zh-hant': '想以行動紀念他的人，可以從這裡捐款。', en: 'If you wish to honour him, you can give here.' } },
      { id: 'FASP-USF', label: { 'zh-hant': 'Thomas Oakland Research Grant', en: 'Thomas Oakland Research Grant' }, by: { 'zh-hant': 'Florida Association of School Psychologists（FASP），出處：USF College of Education 新聞，2017', en: 'Florida Association of School Psychologists (FASP); source: USF College of Education news, 2017' }, note: { 'zh-hant': '佛州學校心理學家協會（FASP）以他的名字設立研究獎助（Thomas Oakland Research Grant），支持國際與跨文化等主題的研究。', en: 'The Florida Association of School Psychologists (FASP) has a research grant in his name (Thomas Oakland Research Grant), supporting research on topics such as international and intercultural contexts.' } },
    ],
  },
  {
    title: { 'zh-hant': '影像與資料', en: 'Video and reference' },
    items: [
      { id: 'YT1', label: { 'zh-hant': '影片 “Dr. Oakland’s home”', en: 'Video “Dr. Oakland’s home”' }, by: { 'zh-hant': 'Doug Jones，YouTube', en: 'Doug Jones, YouTube' } },
      { id: 'S1', label: { 'zh-hant': '條目 “Thomas Oakland”', en: 'Article “Thomas Oakland”' }, by: { 'zh-hant': 'Wikipedia', en: 'Wikipedia' } },
      { id: 'S4', label: { 'zh-hant': '心理學系通訊 2010-2011（PDF）', en: 'Department newsletter 2010-2011 (PDF)' }, by: { 'zh-hant': '澳門大學心理學系', en: 'University of Macau, Department of Psychology' } },
      { id: 'S7', label: { 'zh-hant': '作者頁', en: 'Author page' }, by: { 'zh-hant': 'Pearson', en: 'Pearson' } },
    ],
  },
];
export const moreText = {
  'zh-hant': { h: '想多認識他', note: '除了本站，目前沒有其他專門紀念他的網站。以下是公開的資料。', link: '想多認識他' },
  en: { h: 'To learn more about him', note: 'Apart from this site, there is no other website dedicated to his memory. These are public sources.', link: 'To learn more about him' },
} satisfies Record<Lang, unknown>;
