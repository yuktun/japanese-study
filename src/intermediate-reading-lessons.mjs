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
    track: '202406121718176737', audioId: 'y4l06-reading-narration-v1', duration: 128.9418125,
    paragraphAudio: {
      textHash: '23af0e4e90694edaec79dc4f6cc54dddd52ddb7334db16fc15c35bc38f55aae5',
      ranges: [[7.56, 10.06], [12.56, 63.56], [66.28, 106.38], [108.14, 123.04]]
    }
  },
  {
    title: 'まんじゅう、怖い', titleTokens: ['まんじゅう、', { text: '怖', reading: 'こわ' }, 'い'], printedPages: [96],
    track: '202406121718177082', audioId: 'y4l07-reading-narration-v1', duration: 112.2234375,
    paragraphAudio: {
      textHash: '7b4c4bcffa8c9d87a839acc486658cae48407a25e511a6c27e1ca88016720d55',
      ranges: [
        [7.64, 20.28], [21.34, 28.38], [29.28, 33.04], null, [34.84, 37.1], [37.56, 40.58],
        [41.14, 43.04], [43.6, 48.38], null, [54.6, 57.62], [57.9, 61.56], [61.82, 68.22],
        [68.22, 75.14], [76.08, 78.56], [79.32, 81.62], [82.98, 86.22], [87.3, 91.62],
        [92.28, 96], [97.8, 102.14], [103.52, 106.4]
      ]
    }
  },
  {
    title: '科学者ってどう見える？',
    titleTokens: [{ text: '科学者', reading: 'かがくしゃ' }, 'ってどう', { text: '見', reading: 'み' }, 'える？'],
    printedPages: [110], track: '202406121718177430', audioId: 'y4l08-reading-narration-v1', duration: 113.5701875,
    paragraphAudio: {
      textHash: 'a9ea8f325b68be6eaba16f4be365a80a99c55f18af24d5eabf04b7cf177ca62c',
      ranges: [[7.9, 21.62], [23.68, 45.78], [47.64, 57.62], [58.78, 78.86], [80.84, 107.66]]
    }
  },
  {
    title: 'カラオケ', titleTokens: ['カラオケ'], printedPages: [124],
    track: '202406121718177750', audioId: 'y4-intermediate-1-l09-narration-v1', duration: 121.6971875,
    paragraphAudio: {
      textHash: '89bc32c7bca2dbf1642d476dea978efd77c4e045d57b66ba5fb7f34e9d547600',
      ranges: [null, [13.86, 33.9], [35.12, 69.06], [70.58, 85.06], [86.58, 115.8]]
    }
  },
  {
    title: '記憶型と注意型', titleTokens: [{ text: '記憶型', reading: 'きおくがた' }, 'と', { text: '注意型', reading: 'ちゅういがた' }],
    printedPages: [138], track: '202406121718178242', audioId: 'y4-intermediate-1-l10-narration-v1', duration: 153.833625,
    paragraphAudio: {
      textHash: 'ef330f0ed2d5a0493411a0dc2a5b6c683a6a2c4d40a38eceac181ad5412148d0',
      ranges: [[8.26, 56.72], [58.52, 77.94], [79.5, 106.16], [106.16, 124.6], [126.44, 147.96]]
    }
  },
  {
    title: '白川郷の黄金伝説', titleTokens: [{ text: '白川郷', reading: 'しらかわごう' }, 'の', { text: '黄金伝説', reading: 'おうごんでんせつ' }],
    printedPages: [152], track: '202406121718178584', audioId: 'y4-intermediate-1-l11-narration-v1', duration: 172.5024375,
    paragraphAudio: {
      textHash: '09ccc5bbfa5833162853bced3949c497c85e320241d79d46a642dc158f8cb92c',
      ranges: [[8.88, 14.26], [15.5, 31.58], [33.12, 59.92], [61.56, 85.36], [86.82, 100.04], [102.08, 126.18], [127.36, 144.12], [145.92, 166.66]]
    }
  },
  {
    title: '【座談会】日本で暮らす',
    titleTokens: ['【', { text: '座談会', reading: 'ざだんかい' }, '】', { text: '日本', reading: 'にほん' }, 'で', { text: '暮', reading: 'く' }, 'らす'],
    printedPages: [166, 167], track: '202406121718178942', audioId: 'y4-intermediate-1-l12-narration-v1', duration: 187.73475,
    paragraphAudio: {
      textHash: 'e1ce08c8372a44b7afc0fe8bdd5b2183e12d026a2c8bd12b00cab657812bedb1',
      ranges: [
        null, [12.44, 23.36], [25.1, 40.2], null, [42.5, 45.92], [47.76, 50.1], [50.46, 85.78],
        [86.22, 96.96], [97.84, 110.74], [111.36, 112.7], [113.3, 121.34], [121.92, 128.44],
        [129.02, 150.56], [150.94, 154.9], [155.88, 165.28], [165.82, 175.26], [175.8, 181.66]
      ]
    }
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
