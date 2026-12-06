// 在學習單元結尾、免責聲明（最後一段斜體）之前，加入「如何引用本頁」（APA 7 網頁格式）。
// 只處理 content/learn。作者、年份、站名都來自 site.config.ts。
import { site } from '../../site.config.ts';

const base = process.env.CHECK_BUILD ? '' : '/oakland-memorial';
const el = (tagName, properties, children) => ({ type: 'element', tagName, properties, children });
const text = (value) => ({ type: 'text', value });

export default function rehypeCitePage() {
  return (tree, file) => {
    const path = String(file.path ?? '').replace(/\\/g, '/');
    const m = /\/learn\/(zh-hant|en)\/(.+)\.mdx?$/.exec(path);
    const title = file.data?.astro?.frontmatter?.title;
    if (!m || !title) return;
    const [, lang, slug] = m;
    const href = `${site.cite.origin}${base}/${lang}/learn/${slug}/`;
    const cite = el('section', { className: ['cite-this'], ariaLabelledby: 'cite-this-h' }, [
      el('h2', { id: 'cite-this-h' }, [text(site.cite.heading[lang])]),
      el('p', {}, [
        text(`${site.cite.author}. (${site.cite.year}). `),
        el('i', {}, [text(title)]),
        text(`. ${site.title[lang]}. ${href}`),
      ]),
    ]);
    const kids = tree.children;
    let i = kids.length - 1;
    while (i >= 0 && kids[i].type === 'text') i--;
    const last = kids[i];
    const isNote = last && last.tagName === 'p' && last.children.length === 1 && last.children[0].tagName === 'em';
    kids.splice(isNote ? i : kids.length, 0, cite);
  };
}
