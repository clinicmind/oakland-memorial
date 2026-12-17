import type { Lang } from '../../site.config';
// 子頁的介面文字。
export const ps = {
  en: {
    timeline: 'Timeline', filter: 'Filter the timeline', all: 'All',
    kinds: { life: 'Life', career: 'Career', award: 'Honors', work: 'Works', service: 'Service' },
    sourceCol: 'Source', checked: 'Checked', notChecked: 'Not checked', open: 'Open the source',
    unopened: 'Not opened', readFull: 'Read the full timeline', allHonors: 'See all honors', places: 'See the places',
    deathLink: 'UF College of Education statement',
    storyH: 'His life', verifyH: 'Every fact, with its source',
    verifyLead: 'The same facts, one by one. The small numbers in the story above point to these sources.',
    storyMore: 'Read more from his students:', macauLink: 'The Macau years', legacyLink: 'Legacy',
  },
  'zh-hant': {
    timeline: '年表', filter: '篩選年表', all: '全部',
    kinds: { life: '生平', career: '經歷', award: '榮譽', work: '著作', service: '服務' },
    sourceCol: '來源', checked: '查證日期', notChecked: '尚未查證', open: '開啟來源',
    unopened: '未能打開', readFull: '閱讀完整年表', allHonors: '查看所有榮譽', places: '查看足跡',
    deathLink: 'UF 教育學院聲明',
    storyH: '他的一生', verifyH: '逐條查證',
    verifyLead: '同樣的事實，一條一條列出。上面故事裡的小數字，對應這裡的來源。',
    storyMore: '想多讀一些，可以看他的學生寫的：', macauLink: '澳門歲月', legacyLink: '傳承',
  },
} satisfies Record<Lang, unknown>;

export const wk = {
  en: {
    title: 'Works', description: 'Tests, books, chapters and articles by Thomas D. Oakland, from Crossref. Bibliographic data only.',
    lead: 'Tests, books, chapters and articles. Bibliographic data only: titles, authors, years and links. No test items, scoring or norms.',
    tests: 'Tests', books: 'Books', browser: 'All works', search: 'Search titles and authors', type: 'Type', topic: 'Topic', all: 'All',
    types: { test: 'Test', book: 'Book', article: 'Article', chapter: 'Chapter' },
    topics: { 'adaptive-behavior': 'Adaptive behavior', 'temperament-styles': 'Temperament and styles', 'test-adaptation': 'Test adaptation', international: 'International', 'ethics-professional': 'Ethics and professional issues', 'assessment-general': 'Assessment', other: 'Other' },
    count: (n: number, total: number) => `${n} of ${total} works`, after: 'Published after 2015', testNote: 'Tests have their own pages.', doi: 'DOI',
    note: 'Data from Crossref, checked entry by entry on 2026-12-10. The list may be incomplete.',
    dlAll: 'Download everything', dlNote: (all: number, rest: number, tests: number) => `${all} records: ${rest} works in the list below, plus ${tests} tests listed above`, dlSel: 'Download the filtered selection', bib: 'BibTeX (.bib)', ris: 'RIS (.ris)', copy: 'Copy citation (APA 7)', copied: 'Copied', copyFail: 'Copy failed',
    none: 'No works match these words and filters.', noneHint: 'Try other words, or set Type and Topic back to All.', reset: 'Clear the search',
  },
  'zh-hant': {
    title: '學術貢獻', description: 'Thomas D. Oakland 的測驗、書籍、章節與論文，資料來自 Crossref。只有書目資料。',
    lead: '測驗、書籍、章節與論文。只有書目資料：標題、作者、年份與連結。不含測驗題目、計分或常模。',
    tests: '測驗', books: '書籍', browser: '全部著作', search: '搜尋標題與作者', type: '類型', topic: '主題', all: '全部',
    types: { test: '測驗', book: '書籍', article: '論文', chapter: '章節' },
    topics: { 'adaptive-behavior': '適應行為', 'temperament-styles': '氣質與風格', 'test-adaptation': '測驗改編', international: '國際', 'ethics-professional': '倫理與專業議題', 'assessment-general': '評估', other: '其他' },
    count: (n: number, total: number) => `顯示 ${n} 筆，共 ${total} 筆`, after: '2015 年後出版', testNote: '測驗有各自的頁面。', doi: 'DOI',
    note: '資料來自 Crossref，2026-12-10 逐筆核對。清單可能不完整。',
    dlAll: '下載全部', dlNote: (all: number, rest: number, tests: number) => `共 ${all} 筆：下方清單 ${rest} 筆著作，加上上方 ${tests} 項測驗`, dlSel: '下載目前篩選結果', bib: 'BibTeX (.bib)', ris: 'RIS (.ris)', copy: '複製引用 (APA 7)', copied: '已複製', copyFail: '複製失敗',
    none: '沒有符合這些字詞和篩選的著作。', noneHint: '試試其他字詞，或把類型和主題改回「全部」。', reset: '清除搜尋',
  },
} satisfies Record<Lang, unknown>;
