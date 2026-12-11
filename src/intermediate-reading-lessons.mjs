const firstLesson = 5;
const lessonKey = lesson => `y${lesson < firstLesson ? 3 : 4}-intermediate-1-l${String(lesson).padStart(2, '0')}`;

const lessons = [
  {
    title: '地図', titleTokens: [{ text: '地図', reading: 'ちず' }], printedPages: [68],
    track: '202406121718176293', audioId: 'y4l05-reading-narration-v1', duration: 105.1645625,
    publicReader: 'https://japanese-study-sync-readers.web.app/lesson-05.json',
    listening: {
      title: 'どう行ったらいいでしょうか',
      titleTokens: ['どう', { text: '行', reading: 'い' }, 'ったらいいでしょうか'],
      goal: '行き方・道順を尋ねる、教える',
      track: '202406121718176170',
      trackLabel: 'MP3 18'
    },
    paragraphAudio: {
      // Fingerprints of the checked paragraph and sentence text.
      textHash: '5538705db85b86b67202a3547ec404dbef87413c6e7dc52c324afe6842e41aff',
      ranges: [[6.46, 50.98], [52.8, 69.22], [70.2, 99.46]],
      sentenceHash: '0dfac4ae6f54075f727f4e7883867c66d8839a969c5801d9a5ef9c8d5b40de94',
      sentences: [
        [6.46, 15.74], [17, 22.62], [23.8, 27.02], [28.26, 34.52], [35.46, 39.14],
        [40.02, 45.88], [46.6, 50.98], [52.8, 55.78], [56.76, 59.92], [61.18, 69.22],
        [70.2, 77.86], [79.32, 84.66], [86.04, 91.66], [92.96, 96.54], [97.5, 99.46]
      ]
    }
  },
  {
    title: 'メンタルトレーニング', titleTokens: ['メンタルトレーニング'], printedPages: [82],
    track: '202406121718176737', audioId: 'y4l06-reading-narration-v1', duration: 128.9418125
  },
  {
    title: 'まんじゅう、怖い', titleTokens: ['まんじゅう、', { text: '怖', reading: 'こわ' }, 'い'], printedPages: [96],
    track: '202406121718177082', audioId: 'y4l07-reading-narration-v1', duration: 112.2234375
  },
  {
    title: '科学者ってどう見える？',
    titleTokens: [{ text: '科学者', reading: 'かがくしゃ' }, 'ってどう', { text: '見', reading: 'み' }, 'える？'],
    printedPages: [110], track: '202406121718177430', audioId: 'y4l08-reading-narration-v1', duration: 113.5701875
  },
  {
    title: 'カラオケ', titleTokens: ['カラオケ'], printedPages: [124],
    track: '202406121718177750', audioId: 'y4-intermediate-1-l09-narration-v1', duration: 121.6971875
  },
  {
    title: '記憶型と注意型', titleTokens: [{ text: '記憶型', reading: 'きおくがた' }, 'と', { text: '注意型', reading: 'ちゅういがた' }],
    printedPages: [138], track: '202406121718178242', audioId: 'y4-intermediate-1-l10-narration-v1', duration: 153.833625
  },
  {
    title: '白川郷の黄金伝説', titleTokens: [{ text: '白川郷', reading: 'しらかわごう' }, 'の', { text: '黄金伝説', reading: 'おうごんでんせつ' }],
    printedPages: [152], track: '202406121718178584', audioId: 'y4-intermediate-1-l11-narration-v1', duration: 172.5024375
  },
  {
    title: '【座談会】日本で暮らす',
    titleTokens: ['【', { text: '座談会', reading: 'ざだんかい' }, '】', { text: '日本', reading: 'にほん' }, 'で', { text: '暮', reading: 'く' }, 'らす'],
    printedPages: [166, 167], track: '202406121718178942', audioId: 'y4-intermediate-1-l12-narration-v1', duration: 187.73475
  }
];

export const intermediateReadingLessons = lessons.map((entry, index) => {
  const { title, titleTokens, printedPages, publicReader, sharedListening, track, audioId, duration, paragraphAudio, listening } = entry;
  const lesson = firstLesson + index;
  const key = lessonKey(lesson);
  return {
    key, year: 4, course: '中級 I', lesson, title, titleTokens,
    pages: printedPages.map((printedPage, index) => {
      const page = 11 + index;
      return { page, printedPage, assetId: `${key}-p-${page}` };
    }),
    recording: { url: `https://ttrw.jp/static/sound/sound${track}.mp3`, track, audioId, duration, paragraphAudio },
    listening: listening ? { ...listening, url: `https://ttrw.jp/static/sound/sound${listening.track}.mp3` } : undefined,
    publicReader, sharedListening: Boolean(sharedListening), extension: `./data/reading/${key}.json`,
    previousKey: lessonKey(lesson - 1), nextKey: index + 1 < lessons.length ? lessonKey(lesson + 1) : undefined
  };
});

const lessonsByKey = new Map(intermediateReadingLessons.map(lesson => [lesson.key, lesson]));

export function getIntermediateReadingLesson(key) {
  return lessonsByKey.get(key);
}

export function isIntermediateReaderRoute(route) {
  const lesson = getIntermediateReadingLesson(route?.key);
  return Boolean(lesson && (route.module === 'reading' || (lesson.sharedListening && route.module === 'listening')));
}

export const publicIntermediateReaders = intermediateReadingLessons.filter(lesson => lesson.publicReader).map(lesson => ({
  url: lesson.publicReader, sourcePageIds: lesson.pages.map(page => page.assetId)
}));
