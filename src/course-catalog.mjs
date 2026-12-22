import { orderCurriculumLessons } from './curriculum-order.mjs';
import { courseReview } from './course-review.mjs';
import { getIntermediateReadingLesson, intermediateReadingLessons } from './intermediate-reading-lessons.mjs';

export const MODULES = {
  vocabulary: '生字', grammar: '文法', reading: '閱讀', listening: '聽力', exercises: '練習'
};
const BOOK_KEYS = { '初級 I': 'beginner-1', '初級 II': 'beginner-2', '中級 I': 'intermediate-1' };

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
    if (path === '/library' && parameters.get('tab') === 'grammar') route.tab = 'grammar';
    if (path === '/conjugation' && ['basic','quick','keigo','plain'].includes(parameters.get('section'))) route.section = parameters.get('section');
    if (path === '/library' && parameters.get('search') === '1') route.focusSearch = true;
    return route;
  }
  const match = /^\/lesson\/(y[1-4]-(?:beginner-[12]|intermediate-1)-l\d{2})\/(vocabulary|grammar|reading|listening|exercises)$/.exec(path);
  if (!match) return { view: 'missing' };
  const mode = parameters.get('mode');
  return { view: 'lesson', key: match[1], module: match[2], itemId: parameters.get('item'), ...(mode ? { mode } : {}) };
}

function onlineMaterials(key) {
  const source = getIntermediateReadingLesson(key);
  if (!source) return {};
  return {
    reading: { pages: source.pages, requiresAccount: !source.publicReader },
    listening: { url: source.recording.url, shared: source.sharedListening, dedicated: Boolean(source.listening) }
  };
}

export function buildCatalog(manifest, items, privateLessons = {}) {
  const lessons = [1, 2, 3, 4].flatMap(year =>
    orderCurriculumLessons(manifest.lessons.filter(lesson => lesson.schoolYear === year), year));
  const records = new Map();
  for (const item of items) {
    const lesson = lessonKey(item);
    const key = `${lesson}/${item.type}`;
    if (!records.has(key)) records.set(key, []);
    records.get(key).push(item);
  }

  return lessons.map(lesson => {
    const key = lessonKey(lesson);
    const local = privateLessons?.[key] || {};
    const online = onlineMaterials(key);
    const modules = Object.fromEntries(Object.keys(MODULES).map(type => {
      const source = ['reading', 'listening'].includes(type) ? local[type] : null;
      const isSchoolData = type === 'vocabulary' || type === 'grammar';
      const rows = records.get(`${key}/${type}`);
      const count = isSchoolData ? (rows?.length || 0) : (source?.pages?.length || 0);
      const available = count > 0 || Boolean(source?.assetId || source?.audioId);
      const review = available && source?.review === 'verified' ? 'verified' : available ? 'unverified' : 'missing';
      const evidence = source?.evidence || (isSchoolData && available ? '沿用學校 PDF 的遷移資料。' : '');
      const practice = Boolean(lesson.reading && (type === 'reading'
        || (type === 'listening' && !online.listening?.shared && !online.listening?.dedicated)));
      return [type, { ...source, count, available: available || Boolean(online[type]) || practice,
        review, evidence, online: online[type], practice, ...(isSchoolData && courseReview(key, type, rows)) }];
    }));
    return { ...lesson, key, modules, local };
  });
}

export const moduleStatus = module => module.review === 'missing' && module.practice ? 'practice'
  : module.review === 'missing' && module.online ? 'online' : module.review;
export const statusLabel = module => ({
  checked: module.scopeLabel,
  verified: '已核對', unverified: '未核對', practice: '原創練習',
  online: module.online?.requiresAccount ? '登入閱讀' : '線上可用', missing: '未有資料'
}[moduleStatus(module)]);

export function isOnlineReaderPage(id) {
  return intermediateReadingLessons.some(lesson => lesson.pages.some(page => page.assetId === id));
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
