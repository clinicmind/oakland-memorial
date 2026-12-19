// 所有和教授有關的字串只放這裡或 src/content/。元件與版面不可寫死人名。
export const LOCALES = ['zh-hant', 'en'] as const;
export type Lang = (typeof LOCALES)[number];
export const DEFAULT_LANG: Lang = 'zh-hant';
export const HTML_LANG: Record<Lang, string> = { 'zh-hant': 'zh-Hant', en: 'en' };

export const site = {
  person: {
    name: 'Thomas D. Oakland',
    born: '1939',
    died: '2015',
    // 紀念日（月-日），首頁當天在瀏覽器顯示一行字。來源：事實 F2（出生）、F3（離世）。
    birthMonthDay: '11-23',
    deathMonthDay: '03-04',
    // 導覽列標誌（mark）用的單一字母。favicon 的字母在 public/assets/favicon.svg 另改。
    initial: 'O',
  },
  organizer: {
    'zh-hant': '臨床心語（ClinicMind），臨床心理師',
    en: 'ClinicMind, clinical psychologist',
  },
  title: {
    'zh-hant': 'Thomas D. Oakland 教授紀念網站',
    en: 'In Memoriam: Thomas D. Oakland',
  },
  // 訃聞或官方聲明連結。顯示在生平頁，附在 factId 那一條事實後面。不需要時設 null。
  deathNotice: {
    factId: 'F29',
    url: 'https://education.ufl.edu/news/2015/03/09/coe-responds-to-tragic-death-of-professor-emeritus-thomas-oakland/',
    label: { 'zh-hant': 'UF 教育學院聲明', en: 'UF College of Education statement' },
  },
  // 「如何引用本頁」用（APA 7 網頁格式）。作者是網站經營者，年份是網站發布年。
  cite: {
    author: '臨床心語 (ClinicMind)',
    year: 2026,
    origin: 'https://clinicmind.github.io',
    heading: { 'zh-hant': '如何引用本頁', en: 'How to cite this page' },
  },
  // 教授沒有中文名字。內容不可出現的中文譯名樣式（供 check-content 使用）。
  forbiddenNames: ['奧克蘭', '歐克蘭', '奥克兰', '欧克兰', '奧克蘭德'],
} as const;

// 預覽模式：true 時全站 noindex（MASTER_PLAN 6.4）。使用者同意公開後才改成 false。
export const PREVIEW = true;

// 追思投稿表單（Tally）。使用者建立表單後，把網址填在這裡。null 時，按鈕連到說明頁。
export const MEMORY_FORM_URL: string | null = 'https://tally.so/r/e5B7PJ';

// 點燈表單（Tally，T009）。提交後跳回追思頁 #candles。
export const CANDLE_FORM_URL: string | null = 'https://tally.so/r/1WKER4';
