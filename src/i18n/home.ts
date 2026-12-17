import { site, type Lang } from '../../site.config';

const { name: NAME, born: BORN, died: DIED } = site.person;
const YEARS = `${BORN}-${DIED}`;

// 首頁文案。每一句事實都對應 facts.yaml 的編號（見各項 facts 註解）。
// 只用狀態 V 的事實。不用長破折號。年份範圍用 1939-2015。
export interface HomeCopy {
  title: string; description: string; skip: string; menu: string;
  nav: { life: string; work: string; learn: string; writing: string; macau: string; memories: string };
  share: string; readLife: string; otherLang: { label: string; href: string };
  hero: { h1: string; years: string; lead: string; alt: string };
  today: { birth: string; death: string };
  note: { h2: string; paras: string[]; by: string };
  life: { h2: string; chapters: { h: string; p: string; alt: string }[] };
  work: { h2: string; lead: string; diagram: { center: string; spokes: string[]; alt: string }; items: { name: string; text: string; value: string; href: string }[] };
  idea: { label: string; before: string; strong: string; after: string; by: string };
  learn: { h2: string; lead: string; items: { name: string; text: string }[]; kits: { name: string; text: string } };
  writing: { alt: string; h2: string; lead: string; items: { name: string; text: string; value: string; href: string }[] };
  macau: { h2: string; p: string; alt: string };
  memories: { h2: string; p: string; steps: { name: string; text: string }[]; read: string; latest: string };
  close: { h2: string; p: string };
  footer: { lede: string; made: string; credits: string; colA: string; colB: string; colC: string; res: { data: string; insights: string; book: string; kits: string; oral: string; reuse: string }; links: { life: string; honors: string; places: string; works: string; macau: string; legacy: string; learn: string; memorial: string; sources: string; search: string } };
  more: { kits: string; insights: string; data: string; life: string; work: string; writing: string; macau: string; legacy: string; glossary: string };
}

export const factIds = ['F1','F2','F3','F5','F6','F8','F9','F10','F11','F16','F17','F19','F20','F28','F30','F32','U4','U10','U11','U12'];

export const copy: Record<Lang, HomeCopy> = {
  en: {
    title: `${NAME}, ${YEARS}: school psychologist`,
    description: `A memorial and learning site for ${NAME}, a school psychologist who co-authored tests of adaptive behavior and student styles.`,
    skip: 'Skip to content', menu: 'Menu',
    nav: { life: 'History', work: 'Works', learn: 'Learning', writing: 'Works', macau: 'Macau', memories: 'Memorial' },
    share: 'Share a memory', readLife: 'Read his life',
    otherLang: { label: '繁體中文', href: '' },
    hero: {
      h1: NAME,
      years: `${BORN} – ${DIED}`,
      lead: 'School psychologist. He co-authored tests and worked in more than 40 countries.',
      alt: 'Macau, 2011: Professor Oakland, smiling.',
    },
    // 紀念日當天由瀏覽器顯示（{n} = 離世後第幾年）。日期在 site.config，來源 F2、F3。
    today: { birth: 'Today would have been his birthday.', death: 'Today marks {n} years since he died.' },
    note: {
      h2: 'A note before you begin',
      paras: [
        'In the 2010-2011 academic year, Professor Oakland came to the University of Macau as a Visiting Professor and taught us Cognitive Assessment in the Master of Clinical Psychology program. Outside the classroom, he was also our friend. He cared about each of us. He respected everyone. He believed a better world was possible, and he worked for it.',
        'He shaped my life profoundly.',
      ],
      by: 'ClinicMind, his student in Macau',
    },
    life: {
      h2: 'Places of his life',
      chapters: [
        { h: 'Indiana University', p: 'He earned his master’s degree in educational psychology in 1965 and his doctorate in 1967.', alt: 'Morrison Hall at Indiana University' },
        { h: 'The University of Texas at Austin', p: 'He taught educational psychology here for 27 years.', alt: 'The University of Texas at Austin Main Building and its tower' },
        { h: 'University of Florida', p: 'From 1995 he taught school psychology in Gainesville. He retired as Professor Emeritus.', alt: 'A brick building on the University of Florida campus' },
        { h: 'University of Macau', p: 'He was a Visiting Professor in the Department of Psychology from January to May 2011.', alt: 'The administration building of the University of Macau' },
      ],
    },
    work: {
      h2: 'The tests and book he left behind',
      lead: 'Two tests, a handbook and two presidencies.',
      diagram: { center: 'ABAS-3', spokes: ['Conceptual', 'Social', 'Practical'], alt: 'The ABAS-3 groups adaptive skills into three domains: conceptual, social and practical.' },
      items: [
        { name: 'Adaptive Behavior Assessment System, Third Edition', text: 'With P. L. Harrison. Rates daily skills in three domains, from birth to age 89.', value: '2015', href: 'tests/abas-3/' },
        { name: 'Student Styles Questionnaire', text: 'With Connie Horton and Joseph Glutting. Looks at how students differ in preference, temperament and personal style.', value: '1996', href: 'tests/ssq/' },
        { name: 'The Handbook of International School Psychology', text: 'Edited with Shane Jimerson and Peter Farrell. SAGE.', value: '2007', href: 'works/#browser' },
        { name: 'International bodies', text: 'President of the International School Psychology Association and of the International Test Commission.', value: '', href: 'life/' },
      ],
    },
    idea: {
      label: 'What he taught me',
      before: 'The most important thing he taught me was that the work must always be done',
      strong: 'professionally.',
      after: '',
      by: 'ClinicMind, his student in Macau',
    },
    learn: {
      h2: 'Learning units from his work',
      lead: 'Five units, each built on a work he co-authored or edited.',
      items: [
        { name: 'Adaptive behavior', text: 'The three domains of the ABAS-3.' },
        { name: 'Temperament and styles', text: 'The Student Styles Questionnaire.' },
        { name: 'Tests across cultures', text: 'Adaptive behavior in three countries, 2013.' },
        { name: 'International school psychology', text: 'The 2007 handbook.' },
        { name: 'Ethics of test use', text: 'Ethics standards for test development and use, 2007.' },
      ],
      kits: { name: 'Teaching kits', text: 'One printable kit for each unit.' },
    },
    writing: {
      alt: 'A university library reading room with long wooden tables and tall bookshelves',
      h2: 'Selected writing on school psychology',
      lead: 'Four works from the catalogue.',
      items: [
        { name: 'International Perspectives on Academic Assessment', text: 'With Ronald Hambleton. Springer.', value: '1995', href: 'https://doi.org/10.1007/978-94-011-0639-9' },
        { name: 'The Handbook of International School Psychology', text: 'With Shane Jimerson and Peter Farrell. SAGE.', value: '2007', href: 'https://doi.org/10.4135/9781412976138' },
        { name: 'Ethics Standards Impacting Test Development and Use', text: 'A review of 31 ethics codes. International Journal of Testing.', value: '2007', href: 'https://doi.org/10.1080/15305050709336859' },
        { name: 'Cross-National Assessment of Adaptive Behavior in Three Countries', text: 'With Iliescu, Chen and Chen. Journal of Psychoeducational Assessment.', value: '2013', href: 'https://doi.org/10.1177/0734282912469492' },
      ],
    },
    macau: {
      h2: 'A semester at the University of Macau',
      p: 'From January to May 2011 the Department of Psychology hosted him as a Visiting Professor. He taught Cognitive Assessment to our Master of Clinical Psychology class and cared about each of us.',
      alt: 'The front of the administration building of the University of Macau, with its curved glass wall and a bronze statue',
    },
    memories: {
      h2: 'Memories of him',
      p: 'Students, colleagues and friends can send a few lines about him. We ask your permission before anything goes up.',
      steps: [
        { name: 'Write a few lines', text: 'Use your name or stay anonymous.' },
        { name: 'Say how you knew him', text: 'Student, colleague or friend.' },
        { name: 'Allow us to publish', text: 'We read every memory before it goes up.' },
      ],
      read: 'Read all {n} memories',
      latest: 'The latest memory',
    },
    close: { h2: 'Share a memory', p: 'A few lines about what he taught you. Each one is read before it goes up.' },
    footer: {
      lede: 'A memorial and learning site. Every fact on it has a source.',
      made: site.organizer.en,
      credits: 'Photograph credits',
      colA: 'Story', colB: 'Reference', colC: 'Resources',
      res: { data: 'Open data', insights: 'Catalogue insights', book: 'Memorial book PDF', kits: 'Teaching kits', oral: 'Oral history kit', reuse: 'Reuse this site' },
      links: { life: 'Life and timeline', honors: 'Honors', places: 'Places', works: 'Works', macau: 'The Macau years', legacy: 'Legacy', learn: 'Learning units', memorial: 'Memorial notes', sources: 'Sources', search: 'Search' },
    },
    more: { kits: 'Each unit has a teaching kit.', insights: 'Catalogue insights', data: 'Open data', life: 'Read the full timeline', work: 'See the tests', writing: 'See all works', macau: 'Read the Macau story', legacy: 'See how his work continues', glossary: 'Open the glossary' },
  },
  'zh-hant': {
    title: `${NAME}（${YEARS}）：學校心理學家`,
    description: `紀念與學習網站，獻給學校心理學家 ${NAME}。他共同編製適應行為與學生風格的測驗，足跡遍及 40 多個國家。`,
    skip: '跳到主要內容', menu: '選單',
    nav: { life: '生平', work: '學術貢獻', learn: '學習', writing: '著作', macau: '澳門', memories: '追思' },
    share: '分享回憶', readLife: '閱讀他的生平',
    otherLang: { label: 'English', href: '' },
    hero: {
      h1: NAME,
      years: `${BORN} – ${DIED}`,
      lead: '學校心理學家。他共同編製測驗，足跡遍及 40 多個國家。',
      alt: '2011 年，澳門：Oakland 教授微笑著。',
    },
    today: { birth: '今天是他的冥誕。', death: '今天是他離世 {n} 週年。' },
    note: {
      h2: '寫在前面',
      paras: [
        '2010-2011 學年，Oakland 教授以訪問教授身分來到澳門大學，教我們臨床心理學碩士課程的認知評估。課堂之外，他也是我們的朋友。他真心看待每一位同學。他尊重每一個人。他相信可以建造一個更好的世界，也一直為此努力。',
        '他對我的人生影響很大。',
      ],
      by: '臨床心語，他在澳門的學生',
    },
    life: {
      h2: '一生的幾個地方',
      chapters: [
        { h: 'Indiana University', p: '1965 年取得教育心理學碩士，1967 年取得博士。', alt: 'Indiana University 的 Morrison Hall' },
        { h: 'The University of Texas at Austin', p: '他在這裡教授教育心理學 27 年。', alt: 'The University of Texas at Austin 主樓與鐘塔' },
        { h: 'University of Florida', p: '1995 年起，他在 Gainesville 教授學校心理學，退休時為榮休教授。', alt: 'University of Florida 校園的一棟磚造建築' },
        { h: 'University of Macau', p: '2011 年 1 月至 5 月，他在心理學系擔任訪問教授。', alt: '澳門大學行政大樓' },
      ],
    },
    work: {
      h2: '他留下的測驗與著作',
      lead: '兩套測驗、一部手冊，與兩個國際組織的會長職務。',
      diagram: { center: 'ABAS-3', spokes: ['概念', '社會', '實用'], alt: 'ABAS-3 把適應技能分成三個領域：概念、社會與實用。' },
      items: [
        { name: 'Adaptive Behavior Assessment System 第三版', text: '與 P. L. Harrison 合著。從三個領域評估日常技能，適用年齡從出生到 89 歲。', value: '2015', href: 'tests/abas-3/' },
        { name: 'Student Styles Questionnaire', text: '與 Connie Horton、Joseph Glutting 合著。了解學生在偏好、氣質與個人風格上的差異。', value: '1996', href: 'tests/ssq/' },
        { name: 'The Handbook of International School Psychology', text: '與 Shane Jimerson、Peter Farrell 共同主編，SAGE 出版。', value: '2007', href: 'works/#browser' },
        { name: '國際組織', text: '曾任國際學校心理學協會與國際測驗委員會會長。', value: '', href: 'life/' },
      ],
    },
    idea: {
      label: '他教我的事',
      before: '他讓我 知道， 做事 一定要',
      strong: '專業。',
      after: '',
      by: '臨床心語，他在澳門的學生',
    },
    learn: {
      h2: '源自他研究的學習單元',
      lead: '五個單元，每個都以他合著或主編的一項作品為基礎。',
      items: [
        { name: '適應行為', text: 'ABAS-3 的三個領域。' },
        { name: '氣質與風格', text: 'Student Styles Questionnaire。' },
        { name: '跨文化的測驗', text: '2013 年三個國家的適應行為研究。' },
        { name: '國際學校心理學', text: '2007 年的手冊。' },
        { name: '測驗使用的倫理', text: '2007 年的測驗編製與使用倫理標準。' },
      ],
      kits: { name: '教學套件', text: '每個單元一份，可列印。' },
    },
    writing: {
      alt: '大學圖書館閱覽室，有長木桌與高大的書架',
      h2: '學校心理學精選著作',
      lead: '從目錄中挑出的四項。',
      items: [
        { name: 'International Perspectives on Academic Assessment', text: '與 Ronald Hambleton 合編，Springer。', value: '1995', href: 'https://doi.org/10.1007/978-94-011-0639-9' },
        { name: 'The Handbook of International School Psychology', text: '與 Shane Jimerson、Peter Farrell 共同主編，SAGE。', value: '2007', href: 'https://doi.org/10.4135/9781412976138' },
        { name: 'Ethics Standards Impacting Test Development and Use', text: '檢視 31 部倫理守則。International Journal of Testing。', value: '2007', href: 'https://doi.org/10.1080/15305050709336859' },
        { name: 'Cross-National Assessment of Adaptive Behavior in Three Countries', text: '與 Iliescu、Chen、Chen 合著。Journal of Psychoeducational Assessment。', value: '2013', href: 'https://doi.org/10.1177/0734282912469492' },
      ],
    },
    macau: {
      h2: '澳門大學的一個學期',
      p: '2011 年 1 月至 5 月，心理學系邀請他擔任訪問教授。他教我們臨床心理學碩士課程的認知評估，真心看待每一位同學。',
      alt: '澳門大學行政大樓正面，有弧形玻璃牆與一座銅像',
    },
    memories: {
      h2: '追思紀念',
      p: '學生、同事與朋友，都可以寫幾行關於他的話。公開前我們會先徵求你的同意。',
      steps: [
        { name: '寫幾行字', text: '可以署名，也可以匿名。' },
        { name: '說明你怎麼認識他', text: '學生、同事或朋友。' },
        { name: '同意我們公開', text: '每一則回憶都先經過閱讀。' },
      ],
      read: '閱讀全部 {n} 則回憶',
      latest: '最新的一則回憶',
    },
    close: { h2: '分享回憶', p: '寫幾行他教過你的事。每一則都先經過閱讀，才會公開。' },
    footer: {
      lede: '紀念與學習網站。所有事實都有來源。',
      made: site.organizer['zh-hant'],
      credits: '照片來源',
      colA: '故事', colB: '參考', colC: '資源',
      res: { data: '開放資料', insights: '著作目錄分析', book: '紀念冊 PDF', kits: '教學套件', oral: '口述歷史工具包', reuse: '重用本站' },
      links: { life: '生平與年表', honors: '榮譽', places: '足跡', works: '學術貢獻', macau: '澳門歲月', legacy: '傳承', learn: '學習單元', memorial: '追思紀念', sources: '資料來源', search: '搜尋' },
    },
    more: { kits: '每個單元都附教學套件。', insights: '著作目錄分析', data: '開放資料', life: '閱讀完整年表', work: '查看測驗', writing: '查看全部著作', macau: '閱讀澳門的故事', legacy: '看他的工作如何延續', glossary: '開啟詞彙表' },
  },
};
