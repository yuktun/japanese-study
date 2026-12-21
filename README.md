# Japanese Study

Live prototype: **https://yuktun.github.io/japanese-study/**

Personal Japanese revision archive based on **大家的日本語 (Minna no Nihongo)** and school materials.

## Year 1–4 course app

The course directory contains 62 lessons in the order defined by [the course map](data/course-map.json). Open any lesson to reach vocabulary, grammar, reading, listening, and exercises. The five-question practice draws from all four years or a selected lesson. Answers show a Traditional Chinese explanation, a translated Japanese sentence from the school material, and a link to the relevant item in the lesson. The 1,846 original questions were compiled with AI assistance and are marked **未核對**. They leave the existing 3,122 vocabulary items, 319 grammar points, and 8 school references in place.

The directory shows four year cards and opens one year at a time. Use **跨年搜尋** to search the existing Library, then **回原課** to jump to the source item. Browser Back restores the search and the selected result. Previous and next lesson links follow school order and keep the current module. **繼續上次** returns to a recently opened lesson and its saved reading position. Each browser keeps up to five recent lessons per guest or signed-in account.

Practice stores its sessions and wrong answers in the current browser. It uses eligible wrong flashcards to help choose questions. Answering a practice question correctly clears that mistake from the practice queue and keeps the flashcard record and bookmark intact.

All 62 lessons have a guest-accessible **App 原創閱讀** with three original paragraphs, Traditional Chinese translations, hiragana that can be hidden, three comprehension questions, evidence finding, vocabulary cards, a resumable exam, and mistake review. The Listening tab offers clearly labelled device-synthesized practice with an optional transcript in 61 lessons. Year 4 lesson 5 **地図** opens directly to the checked Japanese text, with Traditional Chinese translations and five practice modes in the reader. Guests can play the full textbook recording, three paragraphs, and 15 individual sentences. The app's original reading is available below the textbook reader. Reading and listening practice histories are separate from the existing five-question remedial practice and are saved by lesson and account on the device.

Year 4 Intermediate I lessons 5–12 use the same reading layout with textbook recording, display options and app-authored extension reading. Lesson 5 loads its checked text, translations and three comprehension questions from a public JSON file while the rest of the course loads. Lessons 6–12 retain account-only online access to the textbook text and public full-passage recordings from 天天日文. The Windows preview loads the locally available translations, textbook exercises and verified recording segments. Lesson 12 displays both source pages together. The standard offline package includes the public app-authored passages, translations and questions alongside the directory, vocabulary, grammar and practice.

### 初級 I / II 文法註釋

In lessons 1–50, turn on **文法註釋** and tap an underlined phrase in 會話, App 原創延伸閱讀, 文法筆記 or 詞表. The same control appears for supported examples after answering or flipping a card. The school link opens the source lesson where available. **AI 補充說明** identifies contextual explanations that still need editorial review.

The first pass covers 201 of 491 dialogue turns and all 150 original reading paragraphs, with 389 contextual notes. Routine greetings and repetitions are deliberately sparse. There are also 69 selected vocabulary entries and 1,069 annotated example occurrences including repeated examples in nested sections. The conflicting time particle in lesson 4 is marked **待校對**. Two incorrect-only examples in lesson 35 have no annotation.

Each beginner file in `data/grammar-notes/` is edited directly. Match the exact Japanese text without ruby readings using `fingerprint(Array.from(text))`. Dialogue rows contain the fingerprint followed by zero or more notes. Reading paragraphs and school examples use the fingerprint as a key. Each note stores a UTF-16 start, exclusive end, school grammar ID or null, and an optional Traditional Chinese hint. Word entries use the vocabulary ID and store the headword fingerprint, grammar ID or null, and hint. Never include private dialogue transcripts or media. The offline pack includes the indexes. Locally opened dialogues are cached separately and can be removed in 工具.

- Run `node scripts/test-beginner-grammar.mjs` to check public material and review feedback. Set `JP_STUDY_PRIVATE_TEST_ROOT` to the local private root or `JP_STUDY_DIALOGUE_ROOT` to a flat dialogue directory to verify the private turns too.
- Run `node scripts/test-beginner-browser.mjs` with Playwright. Set `JP_STUDY_DIALOGUE_ROOT` for dialogue interaction and private cache tests.

### 中級 I 文法註釋

In Year 3 lessons 1–4 and Year 4 lessons 5–12, switch on **文法註釋** and tap underlined Japanese to see its use in context. Open **詳細解釋** where available for examples, school notes, contrasts and common errors. The source link opens the relevant lesson separately. Turn notes off to restore the previous sentence playback setting. Paragraph audio remains available.

Practice exposes notes after answering, submitting an exam or revealing a card. School wording stays in the existing records. Context explanations and supplementary examples are labelled **AI 補充說明** and still need editorial review.

For maintenance, each intermediate file in `data/grammar-notes/` has a hand-edited `focus` section keyed by the exact sentence without ruby. Each entry holds the start and exclusive end in UTF-16, a Traditional Chinese explanation and an optional school grammar ID. Keep these files when rebuilding. The local indexer checks the keys against the private originals and stops if a sentence changed. Review the affected entry alongside the local source before rebuilding. Never copy the source text or private media into the index.

- Run `node scripts/test-grammar-analysis.mjs` for the grammar records, examples and five-question bank.
- Run `node scripts/test-practice-grammar.mjs` for answer visibility, retry and exam behaviour.
- With the local private materials and Playwright available, run `node scripts/test-grammar-notes-browser.mjs` for all 12 reading and listening pages. Set `JP_STUDY_PRIVATE_TEST_ROOT` if needed.
- To check word boundaries against local textbook data, run `python scripts/build-grammar-context.py --check` with fugashi 1.5.2 and unidic-lite 1.0.8. Use `--private-root` for a custom source location. Omit `--check` to regenerate the structural index. This step is independent of the normal web build.

### Local preview

```bash
node scripts/serve-local.mjs
```

Open [the local course directory](http://127.0.0.1:8765/#/courses). The server binds to loopback and disables Google login and account sync in the preview. Browser storage belongs to each origin, so the deployed app and this preview each use their own progress and bookmarks.

On Windows, the server looks for the private source manifest under `%LOCALAPPDATA%\JapaneseStudy\private`. Use `--private-root <path>` or `JP_STUDY_PRIVATE_ROOT` to choose a different source directory. The directory, school vocabulary, grammar, references, flashcards, and practice also work without a private source directory.

| Material | Current coverage in the local preview |
| --- | --- |
| Reading | Thirteen lessons have source-checked Japanese readers (2 Year 1, 1 Year 2, 2 Year 3, 8 Year 4), with 97 translated blocks and 39 original comprehension questions based on the textbook. The Year 1–3 readers include zoomable scans under their collapsed reference controls. The other 49 original textbook readings are awaiting transcription and review. |
| Listening | Thirteen local lessons have authentic recordings, including three beginner conversations. Local **播放本段** controls use the matching original recordings for 89 blocks. Eight blocks have no segment control because their boundaries remain uncertain. Independent dialogue recordings are distinguished from reading recordings and the public synthesized exercises. |
| Study guides | 50 private beginner study-guide PDFs are linked separately and marked **未核對**. |
| Vocabulary and grammar | Existing school PDF data is available across all 62 lessons and marked **未核對** in the directory. |

The original and textbook readers show hiragana pronunciation. The display toggle remembers your choice and keeps the Japanese text as printed.

Select **準備本課閱讀離線副本** in a lesson to cache its available reading materials. For Year 4 lessons 6–12, this control is under **資料來源** and saves the reader, exercises and recording. Opening a private listening page also attempts to save its audio for offline play. The private media cache is separate from the basic package. In **工具 → 離線使用**, **移除私人教材副本** clears downloaded PDFs, images, readers, and audio while retaining school data and study progress.

### Course regression checks

```bash
node scripts/test-course-expansion.mjs
node --test scripts/test-lesson-reader.mjs
node --test scripts/test-local-server.mjs
node scripts/test-reading-practice.mjs
node scripts/test-course-browser.mjs
```

The browser check uses Playwright. Set `JP_STUDY_PRIVATE_TEST_ROOT` to exercise the private PDF, reader, image, and audio paths. Without it, the check covers the app without private materials. See the browser options under [Browsing and review checks](#browsing-and-review-checks).

## Course mapping

- Year 1 — 初級 I: Lessons 1–20
- Year 2 — 初級 I: Lessons 21–25; 初級 II: Lessons 26–40
- Year 3 — 初級 II: Lessons 41–50; 中級 I: Lessons 1–4
- Year 4 — 中級 I: Lessons 5–12
- Year 5 — 中級 II: Lessons 13–20

## Phase 1

The first migration focuses on:

1. Vocabulary
2. Grammar
3. Filtering by school year / book / lesson
4. Full-text search across all years

## Source-of-truth policy

Priority:

1. School vocabulary / grammar PDFs
2. Textbook
3. Supplementary AI explanation

AI-added material must be explicitly labelled as supplementary and must not overwrite school material.

### Migration completeness

- The school PDF is authoritative for migrated course content.
- Every grammar point must preserve its pattern/source heading and, whenever the school PDF provides them, its Chinese meaning, full explanation, every note or caution, and every example in the original order. A school-derived field must be omitted when the PDF does not explicitly provide it; it must never be inferred to fill a schema field.
- Substantive omissions are not allowed unless the source is unreadable. Unreadable or ambiguous text must be flagged for review instead of guessed.
- Formatting, punctuation, whitespace, and ruby/furigana extraction may be normalized without changing meaning.
- Any AI-added explanation must be clearly marked as supplementary, stored separately from school-derived fields with `contentSource: "ai_derived"`, and kept distinct from school material.
- Grammar records use `sourceOrder` to make their ordering against the source PDF auditable. Supplementary school reference material may be stored in an optional lesson-level `reference.json` file.

### Public source provenance

Public course data records only the source type, the original PDF filename, and an optional page number. Private Google Drive IDs, retrieval mappings, and Google Drive URLs remain outside this repository and its public data files.

## Data structure

```text
data/
  manifest.json
  course-map.json
  year1/
    lesson01/
      vocabulary.json
      grammar.json
      reference.json  # optional school supplementary/reference content
schemas/
  vocabulary.schema.json
  grammar.schema.json
  reference.schema.json
```

The structure is intentionally lesson-based so that the app can browse by school year while still supporting cross-year search.

`data/manifest.json` is the frontend source of truth for available lessons. Add a lesson's metadata and vocabulary and/or grammar path there after its data files are ready; the app discovers all listed lessons automatically.

## Validate lesson data

Run the Node.js standard-library validator before committing data changes:

```bash
node scripts/validate-data.mjs
```

It checks the manifest, referenced files, required fields, lesson metadata, and globally unique item IDs.

The 2026-10-12 content audit is recorded in `docs/content-audit-2026-10-12.json`, including its source-review scope and limitations. PDF deletion marks are normalized into explicit deletion instructions or the resulting forms. Existing generated summaries are retained separately as `supplementary.contentSource: "ai_derived"`; they are not used as school translations for reverse cards. Run `node scripts/test-conjugation-data.mjs` to verify the reference spellings, readings, quick-table forms, and corrected deletion marks.

## Offline use and updates

New installations open online. Go to **工具 → 離線使用 → 下載基本教材** to save the app, vocabulary, grammar, school references, conjugation, and practice. Keep the page open until it reports **基本教材已可離線使用**. The package lists its approximate size and shows progress and cancellation controls. Private lesson materials have independent download and removal controls.

The tools panel reports connectivity and package completeness separately. If required files are missing, reconnect and select **重新下載基本教材**. The browser can evict site storage when device space is low. **移除基本教材副本** leaves private lesson files and learning progress in place.

The app checks for updates when it opens, returns to the foreground, and reconnects. **工具 → 檢查更新** checks for an app update immediately. When a newer basic package is available, **下載離線更新** keeps the previous complete copy available until the replacement passes its checks.

Flashcard answer status, bookmarks, and review progress remain in browser-local storage. They are never placed in the Service Worker cache and are retained through app updates. Optional Google login enables account synchronization as described below.

## Optional account sync

Google login is optional for the public study content. The local source of truth for flashcards is `jp-study-flashcard-review-progress`. After login, progress is still saved locally first and batched to Firestore when a connection is available. Each card is stored separately at `users/{uid}/progress/{encoded-card-id}` with `schemaVersion`, `cardId`, `status`, `bookmarked`, `lastReviewed`, and a server-confirmed `updatedAt` timestamp. Reading practice on this device uses separate storage keys.

On a first sign-in with existing local progress, the app creates an account-scoped local backup and asks whether to merge, use cloud progress, or retain local progress for now. Merge retains cards unique to either side, retains bookmarks from both, and uses the newest trustworthy `lastReviewed` for conflicting answer states. Ties or missing timestamps are disclosed before confirmation and keep the local state. Logging out restores the pre-login guest snapshot; cloud progress and pending writes are never shown to the next account.

Pending writes and progress snapshots are saved separately for each account and restored after reopening the app. Normal sync uses the newest complete card record, including explicit resets and bookmark removals; additive bookmark merging applies to the initial migration choice. Sync checks cloud progress at login, on reconnection, and with **立即同步**. It does not subscribe to live changes from another device.

## Browsing and review checks

**課程 / 補弱 / 溫習 / 資料庫 / 詞形** use one navigation. It sits at the bottom on screens up to 780px and on the left at wider sizes. Open review settings using **更改**. Changes take effect after **套用**. Cancel and Escape preserve the current card. Content type and card direction are remembered locally alongside the selected year and lesson. The flashcard, Library, and conjugation views retain their scroll positions during navigation.

Review actions remain above the bottom navigation and reserve space according to their rendered height, including enlarged text. They hide while editing an input or using a dialog. Long grammar explanations scroll with the page; **查看完整教材** opens all available notes, examples, tables, source text, and separately labelled AI supplements. Library filter chips can be removed individually. On wide screens the course sidebar reports the vocabulary and grammar counts of the current lesson.


The Library includes vocabulary, grammar, and school reference material. Expand **查看完整內容** to read notes, all examples, tables, and available source text. Results load 60 at a time; search still covers the entire archive. Chinese-to-Japanese flashcards exclude records without a school-provided Chinese meaning and disclose the omitted count.

Regression checks for account synchronization run without any production Firebase access:

```bash
node scripts/test-progress-sync.mjs
```

Browser checks cover every available lesson, card navigation, full Library content, pagination, conjugation, responsive layouts, corrupt local counters, and offline reload. They require Playwright and an installed browser:

```bash
node scripts/test-app-browser.mjs
```

Use `PLAYWRIGHT_MODULE` for an externally installed/bundled Playwright package and `PLAYWRIGHT_CHANNEL=msedge` to use installed Microsoft Edge. Optional `AUDIT_SCREENSHOT_DIR` saves mobile screenshots for visual inspection.

Deploy `firestore.rules` separately in the Firebase Console or with the Firebase CLI after review; committing it does not deploy it. The configured Authentication authorized domains must include `yuktun.github.io` and `sasukimm.github.io`, and Google must be enabled as a sign-in provider. The included `firebase.json` is for the Local Emulator Suite; do not point emulator tests at production data.

Japanese pronunciation uses the browser's Japanese speech-synthesis voice. It may be available offline only when the device has an offline Japanese voice installed; the app does not download or bundle audio voices.

### PWA release check

The app starts from a compact package of the public course data. The per-lesson files in `data/manifest.json` are the authoring source. After editing them, rebuild and validate the package:

```bash
node scripts/build-course-boot.mjs
node scripts/validate-data.mjs
```

After editing the app JavaScript or stylesheets, regenerate the browser bundles:

```bash
npm ci
npm run build:web
npm run check:web
```

Maintain Year 4 reading metadata in `src/intermediate-reading-lessons.mjs` and the shared markup in `src/reader-shell.mjs`. Use that shell for lesson routes so the early and fully loaded views share the same player and controls. The regression checks cover Lesson 5's 96px two-row toolbar, display popover, five exercise modes, translation scroll anchoring, and audio highlighting. Keep those behaviors when adding lesson data.

Before releasing app changes, update the browser bundle versions in `index.html` and `CACHE_VERSION` in `sw.js` so the browser can offer the new offline package. Then run:

```bash
node scripts/test-offline-inventory.mjs
node scripts/test-pwa-update.mjs
```

The service worker uses a replacement offline package only after it has checked the complete inventory. Cancelling or failing a download preserves the previous complete package and browser-local review records.
