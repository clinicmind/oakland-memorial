# Transcript-to-memory sheet

Use this sheet to turn one approved excerpt into a memory that the site can publish in the same moderated way as "Share a memory" submissions.

Rule: publish only an excerpt the narrator approved in writing, word for word, after reviewing the transcript.

## Step 1. Fill in the sheet

| Field in the memories collection | What to write | Allowed values |
|---|---|---|
| `title` | The name the narrator chose. If anonymous, leave the name empty (the importer writes "Anonymous"). | Text |
| `relationship` | From the consent form. | `student`, `colleague`, `friend`, `family`, `other` |
| `context` | From the consent form. Only what the narrator allowed. | Text, optional |
| `date` | Date the narrator approved the excerpt. | `YYYY-MM-DD` |
| `consentToPublish` | Always `true`, and only after the signed consent form and written excerpt approval are on file. | `true` |
| `lang` | Language of the excerpt. | `en` or `zh-hant` |
| `hash` | The importer creates it. Do not write it by hand. | 16 hex characters |
| Body text | The approved excerpt, 50 to 500 words, plain text. No links, no markdown, no third-party names without agreement, no details of his death. | Text |

## Step 2. Make an import row (recommended)

`scripts/import-memories.mjs` reads a CSV file. It publishes only rows with consent ticked and `approved` set to `yes`. Add one row per excerpt to a CSV with these headers. Copy the headers exactly.

```csv
顯示姓名 / Name to display,與他的關係 / Relationship,在何時何地認識他 / Where and when you knew him,你的回憶 / Your memory,回憶語言 / Language of your memory,同意審核後公開我的回憶 / Publish my memory on the site after review,送出時間 / Submitted at,approved
```

Example row (fictional text, for format only):

```csv
"Alex Example",Student,"Student, 1990s","This is an example excerpt. Replace it with the approved text.",English (en),true,2026-12-10,yes
```

Leave `approved` empty until the site owner has read the excerpt. The importer reads no email column, so do not add one.

## Step 3. Check and import

1. Run a dry run: `node scripts/import-memories.mjs path/to/oral-history.csv --dry-run`
2. Check that the summary says one line written per approved excerpt.
3. Run it without `--dry-run`.
4. Read the new files in `src/content/memories/`. Run `npm run check`.
5. Commit and push. Tell the narrator the date it goes up.

## Resulting file

The importer writes `src/content/memories/<lang>/<date>-<name>-<hash>.md`:

```markdown
---
title: "Alex Example"
relationship: student
context: "Student, 1990s"
date: "2026-12-10"
consentToPublish: true
lang: en
hash: "0123456789abcdef"
---
This is an example excerpt. Replace it with the approved text.
```

## Withdrawal

If a narrator withdraws, delete the file in `src/content/memories/`, commit, and push. Delete the source recording, notes and transcript. Tell the narrator that search engine copies may remain for a while.
