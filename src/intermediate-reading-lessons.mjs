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
      trackLabel: 'MP3 18',
      publicListening: 'https://japanese-study-sync-readers.web.app/lesson-05-listening.json'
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
    listening: {
      title: '行かせていただきたいんですが',
      titleTokens: [{ text: '行', reading: 'い' }, 'かせていただきたいんですが'],
      goal: '許可を求める、交渉する',
      track: '202406121718176659',
      trackLabel: 'MP3 23',
      publicListening: 'https://japanese-study-sync-readers.web.app/lesson-06-listening.json'
    },
    paragraphAudio: {
      textHash: '23af0e4e90694edaec79dc4f6cc54dddd52ddb7334db16fc15c35bc38f55aae5',
      ranges: [[7.56,10.06],[12.56,63.56],[66.28,106.38],[108.14,123.04]],
      sentenceHash: '5e749532433f248f91024bf46b48541587a3732d6d52fc9b61a82cb681d87092',
      sentences: [[7.56,10.06],[12.56,20.16],[21.54,25.6],[27.24,37.06],[38.92,44],[45.16,53.16],[54.36,59.08],[59.96,63.56],[66.28,73.14],[74.5,83.74],[84.9,86.38],[87.32,97.48],[98.44,106.38],[108.14,114.46],[115.54,117.78],[118.66,123.04]]
    }
  },
  {
    title: 'まんじゅう、怖い', titleTokens: ['まんじゅう、', { text: '怖', reading: 'こわ' }, 'い'], printedPages: [96],
    track: '202406121718177082', audioId: 'y4l07-reading-narration-v1', duration: 112.2234375,
    listening: {
      title: '楽しみにしてます・遠慮させてください',
      titleTokens: [{ text: '楽', reading: 'たの' }, 'しみにしてます・', { text: '遠慮', reading: 'えんりょ' }, 'させてください'],
      goal: '誘いを受ける、丁寧に断る',
      track: '202406121718176991',
      trackLabel: 'MP3 27',
      publicListening: 'https://japanese-study-sync-readers.web.app/lesson-07-listening.json'
    },
    paragraphAudio: {
      textHash: '7b4c4bcffa8c9d87a839acc486658cae48407a25e511a6c27e1ca88016720d55',
      ranges: [[7.64,20.28],[21.34,28.38],[29.28,33.04],[33.38,34.2],[34.84,37.1],[37.56,40.58],[41.14,43.04],[43.6,48.38],[48.38,52.96],[54.6,57.62],[57.9,61.56],[61.82,68.22],[68.22,75.14],[76.08,78.56],[79.32,81.62],[82.98,86.22],[87.3,91.62],[92.28,96],[97.8,102.14],[103.52,106.4]],
      sentenceHash: 'cc514f0572f6a783ef7bc3fd679d035b7be5c7ace5f47b8f7947d296a217189f',
      sentences: [[7.64,10.84],[11.84,15.52],[15.92,20.28],[21.34,24.8],[25.1,28.38],[29.28,33.04],[33.38,34.2],[34.84,35.66],[35.66,37.1],[37.56,40.58],[41.14,43.04],[43.6,45.46],[46.54,48.38],[48.38,52.96],[54.6,55.46],[55.46,57.62],[57.9,59.38],[59.7,61.56],[61.82,64.2],[64.72,65.64],[65.86,68.22],[68.22,75.14],[76.08,78.56],[79.32,80.74],[81,81.62],[82.98,86.22],[87.3,88.62],[88.62,91.62],[92.28,92.82],[92.88,93.34],[93.48,96],[97.8,102.14],[103.52,106.4]]
    }
  },
  {
    title: '科学者ってどう見える？',
    titleTokens: [{ text: '科学者', reading: 'かがくしゃ' }, 'ってどう', { text: '見', reading: 'み' }, 'える？'],
    printedPages: [110], track: '202406121718177430', audioId: 'y4l08-reading-narration-v1', duration: 113.5701875,
    listening: {
      title: '迷子になっちゃったんです',
      titleTokens: [{ text: '迷子', reading: 'まいご' }, 'になっちゃったんです'],
      goal: '人の外見や特徴を説明する',
      track: '202406121718177333',
      trackLabel: 'MP3 31',
      publicListening: 'https://japanese-study-sync-readers.web.app/lesson-08-listening.json'
    },
    paragraphAudio: {
      textHash: 'a9ea8f325b68be6eaba16f4be365a80a99c55f18af24d5eabf04b7cf177ca62c',
      ranges: [[7.9,21.62],[23.68,45.78],[47.64,57.62],[58.78,78.86],[80.84,107.66]],
      sentenceHash: '187e894d1b5bd7c75a13f4e1a611f0d4167530e4f03c5a4c6134085a2e6cce7f',
      sentences: [[7.9,12],[13.38,21.62],[23.68,27.88],[29.68,34.62],[35.54,45.78],[47.64,57.62],[58.78,63.06],[63.98,78.86],[80.84,95.12],[96.16,107.66]]
    }
  },
  {
    title: 'カラオケ', titleTokens: ['カラオケ'], printedPages: [124],
    track: '202406121718177750', audioId: 'y4-intermediate-1-l09-narration-v1', duration: 121.6971875,
    listening: {
      title: 'どこが違うんですか',
      titleTokens: ['どこが', { text: '違', reading: 'ちが' }, 'うんですか'],
      goal: '商品の違いを聞き、希望を伝えて選ぶ',
      track: '202406121718177676',
      trackLabel: 'MP3 35',
      publicListening: 'https://japanese-study-sync-readers.web.app/lesson-09-listening.json'
    },
    paragraphAudio: {
      textHash: '89bc32c7bca2dbf1642d476dea978efd77c4e045d57b66ba5fb7f34e9d547600',
      ranges: [[6.5,12.56],[13.86,33.9],[35.12,69.06],[70.58,85.06],[86.58,115.8]],
      sentenceHash: '4a930fede5ffcece2dfe8fe7134d8f59f1fec31c33f36bfabed5e9d268297ee9',
      sentences: [[6.5,12.56],[13.86,22.12],[22.92,31.4],[31.8,33.9],[35.12,40.4],[41.5,48.18],[48.28,54.62],[54.62,67.48],[67.48,69.06],[70.58,73.88],[74.78,80.28],[81.36,85.06],[86.58,92.08],[93.1,100.44],[101.22,103.84],[104.7,108.74],[109.82,115.8]]
    }
  },
  {
    title: '記憶型と注意型', titleTokens: [{ text: '記憶型', reading: 'きおくがた' }, 'と', { text: '注意型', reading: 'ちゅういがた' }],
    printedPages: [138], track: '202406121718178242', audioId: 'y4-intermediate-1-l10-narration-v1', duration: 153.833625,
    listening: {
      title: 'そんなはずはありません',
      titleTokens: ['そんなはずはありません'],
      goal: '誤解を解く、弁解する',
      track: '202406121718178093',
      trackLabel: 'MP3 39',
      publicListening: 'https://japanese-study-sync-readers.web.app/lesson-10-listening.json'
    },
    paragraphAudio: {
      textHash: 'ef330f0ed2d5a0493411a0dc2a5b6c683a6a2c4d40a38eceac181ad5412148d0',
      ranges: [[8.26,56.72],[58.52,77.94],[79.5,106.16],[106.16,124.6],[126.44,147.96]],
      sentenceHash: '9054d2154c3ebd5eccfc154ee4e1afadc897735b70da6c857a766d430118a0c0',
      sentences: [[8.26,12.16],[13.26,19.56],[20.32,23.08],[24.66,32.84],[34.14,43.92],[45.38,49.36],[50.74,52.8],[52.8,56.72],[58.52,69.66],[70.98,77.94],[79.5,84.64],[84.64,95.46],[95.46,106.16],[106.16,115.92],[115.92,124.6],[126.44,133.12],[134.14,137.9],[137.9,147.96]]
    }
  },
  {
    title: '白川郷の黄金伝説', titleTokens: [{ text: '白川郷', reading: 'しらかわごう' }, 'の', { text: '黄金伝説', reading: 'おうごんでんせつ' }],
    printedPages: [152], track: '202406121718178584', audioId: 'y4-intermediate-1-l11-narration-v1', duration: 172.5024375,
    listening: {
      title: 'お勧めのところ、ありませんか',
      titleTokens: ['お', { text: '勧', reading: 'すす' }, 'めのところ、ありませんか'],
      goal: 'アドバイスを求める、提案する',
      track: '202406121718178521',
      trackLabel: 'MP3 44',
      publicListening: 'https://japanese-study-sync-readers.web.app/lesson-11-listening.json'
    },
    paragraphAudio: {
      textHash: '09ccc5bbfa5833162853bced3949c497c85e320241d79d46a642dc158f8cb92c',
      ranges: [[8.88,14.26],[15.5,31.58],[33.12,59.92],[61.56,85.36],[86.82,100.04],[102.08,126.18],[127.36,144.12],[145.92,166.66]],
      sentenceHash: 'fb6dd24ba784afc558e0fc704f7683d107f45e97076f66512a0f13a2c711a6f2',
      sentences: [[8.88,14.26],[15.5,21],[22.38,31.58],[33.12,36.06],[37.38,41.86],[42.2,47.14],[48.28,52.96],[53.92,59.92],[61.56,71.1],[72.74,78.5],[79.78,85.36],[86.82,94.3],[94.3,100.04],[102.08,108.4],[109.58,114.34],[115.56,126.18],[127.36,133.08],[135.06,139.96],[140.96,144.12],[145.92,153.32],[154.82,156.96],[156.96,161.56],[163.42,166.66]]
    }
  },
  {
    title: '【座談会】日本で暮らす',
    titleTokens: ['【', { text: '座談会', reading: 'ざだんかい' }, '】', { text: '日本', reading: 'にほん' }, 'で', { text: '暮', reading: 'く' }, 'らす'],
    printedPages: [166, 167], track: '202406121718178942', audioId: 'y4-intermediate-1-l12-narration-v1', duration: 187.73475,
    listening: {
      title: 'ご迷惑をかけてすみませんでした',
      titleTokens: ['ご', { text: '迷惑', reading: 'めいわく' }, 'をかけてすみませんでした'],
      goal: '苦情を受け、丁寧に謝って解決策を伝える',
      track: '202406121718178854',
      trackLabel: 'MP3 49',
      publicListening: 'https://japanese-study-sync-readers.web.app/lesson-12-listening.json'
    },
    paragraphAudio: {
      textHash: 'e1ce08c8372a44b7afc0fe8bdd5b2183e12d026a2c8bd12b00cab657812bedb1',
      ranges: [null,[12.44,23.36],[25.1,40.2],null,[42.5,45.92],[47.76,50.1],[50.46,85.78],[86.22,96.96],[97.84,110.74],[111.36,112.7],[113.3,121.34],[121.92,128.44],[129.02,150.56],[150.94,154.9],[155.88,165.28],[165.82,175.26],[175.8,181.66]],
      sentenceHash: '8c1afac82eae81f0645790fe604e7ad13efe344e3d7e307f6fbb6f5b7aa51968',
      sentences: [null,[12.44,23.36],[25.1,29.68],[30.44,35.92],[36.92,40.2],null,[42.5,45.92],[47.76,50.1],[50.46,51.76],[52.36,54.76],[55.34,64.34],[64.34,77.5],[78.06,82],[82.76,85.78],[86.22,88.62],[89.04,91.88],[92.28,94.02],[94.5,96.96],[97.84,101.16],[102.02,110.74],[111.36,112.7],[113.3,121.34],[121.92,128.44],[129.02,132.96],[133.32,136.72],[137.16,140.48],[141.34,150.56],[150.94,154.9],[155.88,158.5],[159.22,165.28],[165.82,166.48],[167.16,169.22],[169.9,175.26],[175.8,176.6],[176.6,177.26],[177.76,181.66]]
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
