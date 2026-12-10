import { orderCurriculumLessons } from './curriculum-order.mjs';

export const MODULES = {
  vocabulary: '生字', grammar: '文法', reading: '閱讀', listening: '聽力', exercises: '練習'
};
const BOOK_KEYS = { '初級 I': 'beginner-1', '初級 II': 'beginner-2', '中級 I': 'intermediate-1' };
const YEAR4_PUBLIC_SOURCE = 'https://ttrw.jp';
export const LESSON5_KEY = 'y4-intermediate-1-l05';
const YEAR4_ONLINE = new Map([
  [5, {
    printedPage: 68, track: '202406121718176293',
    paragraphAudio: {
      // Fingerprint of the checked paragraph text, including its paragraph breaks.
      textHash: '5538705db85b86b67202a3547ec404dbef87413c6e7dc52c324afe6842e41aff',
      ranges: [[6.46, 50.98], [52.8, 69.22], [70.2, 99.46]],
      sentenceHash: '0dfac4ae6f54075f727f4e7883867c66d8839a969c5801d9a5ef9c8d5b40de94',
      sentences: [
        [6.46, 15.74], [17, 22.62], [23.8, 27.02], [28.26, 34.52], [35.46, 39.14],
        [40.02, 45.88], [46.6, 50.98], [52.8, 55.78], [56.76, 59.92], [61.18, 69.22],
        [70.2, 77.86], [79.32, 84.66], [86.04, 91.66], [92.96, 96.54], [97.5, 99.46]
      ]
    }
  }],
  [6, { printedPage: 82, track: '202406121718176737' }],
  [7, { printedPage: 96, track: '202406121718177082' }],
  [8, { printedPage: 110, track: '202406121718177430' }],
  [9, { printedPage: 124, track: '202406121718177750' }],
  [10, { printedPage: 138, track: '202406121718178242' }],
  [11, { printedPage: 152, track: '202406121718178584' }],
  [12, { printedPage: 166, track: '202406121718178942' }]
]);

export const lesson5Recording = YEAR4_ONLINE.get(5);

export function lessonKey(lesson) {
  return `y${lesson.schoolYear}-${BOOK_KEYS[lesson.book]}-l${String(lesson.lesson).padStart(2, '0')}`;
}

export function courseUrl(year, lesson) {
  if (!year) return '#/courses';
  return `#/courses?year=${year}${lesson ? `&lesson=${encodeURIComponent(lesson)}` : ''}`;
}

export function lessonUrl(key, module, itemId) {
  return `#/lesson/${key}/${module}${itemId ? `?item=${encodeURIComponent(itemId)}` : ''}`;
}

export function materialUrl(item) {
  return lessonUrl(lessonKey(item), item.type === 'vocabulary' ? 'vocabulary' : 'grammar', item.id);
}

export function parseCourseRoute(hash) {
  const [path, query] = (hash.replace(/^#/, '') || '/courses').split('?');
  const parameters = new URLSearchParams(query);
  if (['/courses', '/remedial', '/review', '/library', '/conjugation'].includes(path)) {
    const route = { view: path.slice(1) };
    if (path === '/courses' && /^[1-4]$/.test(parameters.get('year'))) {
      route.year = Number(parameters.get('year'));
      if (parameters.has('lesson')) route.lesson = parameters.get('lesson');
    }
    if (path === '/library' && parameters.get('search') === '1') route.focusSearch = true;
    return route;
  }
  const match = /^\/lesson\/(y[1-4]-(?:beginner-[12]|intermediate-1)-l\d{2})\/(vocabulary|grammar|reading|listening|exercises)$/.exec(path);
  if (!match) return { view: 'missing' };
  const mode = parameters.get('mode');
  return { view: 'lesson', key: match[1], module: match[2], itemId: parameters.get('item'), ...(mode ? { mode } : {}) };
}

function onlineMaterials(lesson) {
  const source = lesson.schoolYear === 4 && lesson.book === '中級 I' && YEAR4_ONLINE.get(lesson.lesson);
  if (!source) return {};
  const pages = [{ page: 11, printedPage: source.printedPage }];
  if (lesson.lesson === 12) pages.push({ page: 12, printedPage: source.printedPage + 1 });
  return {
    reading: { pages, requiresAccount: lesson.lesson !== 5 },
    listening: { url: `${YEAR4_PUBLIC_SOURCE}/static/sound/sound${source.track}.mp3`, paragraphAudio: source.paragraphAudio }
  };
}

export function buildCatalog(manifest, items, privateLessons = {}) {
  const lessons = [1, 2, 3, 4].flatMap(year =>
    orderCurriculumLessons(manifest.lessons.filter(lesson => lesson.schoolYear === year), year));
  const counts = new Map();
  for (const item of items) {
    const lesson = lessonKey(item);
    const key = `${lesson}/${item.type}`;
    counts.set(key, (counts.get(key) || 0) + 1);
  }

  return lessons.map(lesson => {
    const key = lessonKey(lesson);
    const local = privateLessons?.[key] || {};
    const online = onlineMaterials(lesson);
    const modules = Object.fromEntries(Object.keys(MODULES).map(type => {
      const source = ['reading', 'listening'].includes(type) ? local[type] : null;
      const isSchoolData = type === 'vocabulary' || type === 'grammar';
      const count = isSchoolData ? (counts.get(`${key}/${type}`) || 0) : (source?.pages?.length || 0);
      const available = count > 0 || Boolean(source?.assetId || source?.audioId);
      const review = available && source?.review === 'verified' ? 'verified' : available ? 'unverified' : 'missing';
      const evidence = source?.evidence || (isSchoolData && available ? '沿用學校 PDF 的遷移資料。' : '');
      const practice = Boolean(lesson.reading && (type === 'reading'
        || (type === 'listening' && !online.listening?.paragraphAudio)));
      return [type, { ...source, count, available: available || Boolean(online[type]) || practice,
        review, evidence, online: online[type], practice }];
    }));
    return { ...lesson, key, modules, local };
  });
}

export const moduleStatus = module => module.review === 'missing' && module.practice ? 'practice'
  : module.review === 'missing' && module.online ? 'online' : module.review;
export const statusLabel = module => ({
  verified: '已核對', unverified: '未核對', practice: '原創練習',
  online: module.online?.requiresAccount ? '登入閱讀' : '線上可用', missing: '未有資料'
}[moduleStatus(module)]);

export function isOnlineReaderPage(id) {
  return typeof id === 'string' && /^y4-intermediate-1-(?:l(?:0[5-9]|1[0-2])-p-11|l12-p-12)$/.test(id);
}

export function readerBlocks(reader, page) {
  if (reader?.sourcePageId !== page.assetId || !Array.isArray(reader.blocks) || !reader.blocks.length) return null;
  const ids = new Set();
  for (const block of reader.blocks) {
    if (typeof block?.id !== 'string' || !/^[a-z0-9-]+$/.test(block.id) || ids.has(block.id)
      || typeof block.text !== 'string' || !block.text.trim()
      || (block.speaker !== undefined && typeof block.speaker !== 'string')) return null;
    ids.add(block.id);
  }
  return reader.blocks;
}
