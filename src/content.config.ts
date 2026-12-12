import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const bi = z.object({ en: z.string(), 'zh-hant': z.string() });
const status = z.enum(['V', 'A', 'B', 'C', 'X', 'U']);

const facts = defineCollection({
  loader: file('src/content/data/facts.yaml'),
  schema: z.object({
    claim: bi,
    sourceIds: z.array(z.string()),
    status,
    checkedOn: z.string().nullable(),
    quote: z.string().optional(),
    note: z.string().optional(),
    approvedByUser: z.boolean().optional(),
  }),
});

const sources = defineCollection({
  loader: file('src/content/data/sources.yaml'),
  schema: z.object({
    title: z.string(),
    url: z.string().nullable(),
    kind: z.string().optional(),
    accessedOn: z.string().nullable().optional(),
    quote: z.string().optional(),
    note: z.string().optional(),
  }),
});

const timeline = defineCollection({
  loader: file('src/content/data/timeline.yaml'),
  schema: z.object({
    year: z.number(),
    month: z.number().optional(),
    kind: z.enum(['life', 'career', 'award', 'work', 'service']),
    title: bi,
    factIds: z.array(z.string()),
    sourceIds: z.array(z.string()),
  }),
});

const works = defineCollection({
  loader: file('src/content/data/works.yaml'),
  schema: z.object({
    type: z.enum(['test', 'book', 'article', 'chapter']),
    year: z.number(),
    authors: z.array(z.string()),
    title: z.string(),
    venue: z.string().optional(),
    doi: z.string().nullable().optional(),
    url: z.string().nullable().optional(),
    topics: z.array(
      z.enum([
        'adaptive-behavior', 'temperament-styles', 'test-adaptation',
        'international', 'ethics-professional', 'assessment-general', 'other',
      ]),
    ),
    sourceIds: z.array(z.string()),
  }),
});

// 長文集合：目錄為 <lang>/<slug>.md。
const longform = () =>
  z.object({
    title: z.string(),
    description: z.string().optional(),
    factIds: z.array(z.string()).default([]),
    sourceIds: z.array(z.string()).default([]),
  });
const md = (base: string) => glob({ pattern: '**/*.md', base });

export const collections = {
  // 版面測試用的示意單元（noindex）。不是真內容。
  fixtures: defineCollection({ loader: md('src/fixtures/learn'), schema: longform() }),
  facts,
  sources,
  timeline,
  works,
  pages: defineCollection({
    loader: md('src/content/pages'),
    schema: longform().extend({
      groups: z.array(z.object({ title: z.string(), factIds: z.array(z.string()) })).default([]),
      // 生平頁頂端的敘事：每段一個章節標題。每段的 factIds 列出它用到的事實，來源編號由這些事實算出（段尾上標）。
      story: z.array(z.object({ title: z.string(), text: z.string(), factIds: z.array(z.string()).min(1) })).default([]),
    }),
  }),
  learn: defineCollection({ loader: md('src/content/learn'), schema: longform() }),
  teach: defineCollection({ loader: md('src/content/teach'), schema: longform() }),
  glossary: defineCollection({ loader: md('src/content/glossary'), schema: longform() }),
  memories: defineCollection({
    loader: md('src/content/memories'),
    schema: longform().extend({
      consentToPublish: z.boolean().optional(),
      lang: z.enum(['zh-hant', 'en']).optional(),
      relationship: z.enum(['student', 'colleague', 'friend', 'family', 'other']).optional(),
      context: z.string().optional(),
      date: z.string().optional(),
      hash: z.string().optional(),
      // 有標題的回憶卡：heading 是卡片標題，title 仍是署名。order 小的在前（同一天時）。
      heading: z.string().optional(),
      order: z.number().optional(),
      // 依記憶記錄的註記，顯示在卡片文字下方。
      note: z.string().optional(),
      // 這是哪一則原文的翻譯（原文的 id，如 zh-hant/organiser-golden-bull）。翻譯在原文語言以外的頁面顯示並標示為翻譯。
      translationOf: z.string().optional(),
    }),
  }),
};
