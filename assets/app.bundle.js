var ni={1:[{book:"初級 I",lessons:Array.from({length:20},(e,t)=>t+1)}],2:[{book:"初級 I",lessons:[21,22,23,24,25]},{book:"初級 II",lessons:Array.from({length:15},(e,t)=>t+26)}],3:[{book:"初級 II",lessons:Array.from({length:10},(e,t)=>t+41)},{book:"中級 I",lessons:[1,2,3,4]}],4:[{book:"中級 I",lessons:[5,6,7,8,9,10,11,12]}],5:[{book:"中級 II",lessons:[13,14,15,16,17,18,19,20]}]};function aa(e,t){let a=ni[t]||[],n=new Map(a.flatMap((r,s)=>r.lessons.map((i,l)=>[`${r.book}|${i}`,[s,l]])));return e.map((r,s)=>({lesson:r,index:s,rank:n.get(`${r.book}|${r.lesson}`)})).sort((r,s)=>r.rank&&s.rank?r.rank[0]-s.rank[0]||r.rank[1]-s.rank[1]||r.index-s.index:r.rank?-1:s.rank?1:r.index-s.index).map(r=>r.lesson)}var tn=e=>`y${e<5?3:4}-intermediate-1-l${String(e).padStart(2,"0")}`,lr=[{title:"地図",titleTokens:[{text:"地図",reading:"ちず"}],printedPages:[68],track:"202406121718176293",audioId:"y4l05-reading-narration-v1",duration:105.1645625,publicReader:"https://japanese-study-sync-readers.web.app/lesson-05.json",listening:{title:"どう行ったらいいでしょうか",titleTokens:["どう",{text:"行",reading:"い"},"ったらいいでしょうか"],goal:"行き方・道順を尋ねる、教える",track:"202406121718176170",trackLabel:"MP3 18",publicListening:"https://japanese-study-sync-readers.web.app/lesson-05-listening.json"},paragraphAudio:{textHash:"5538705db85b86b67202a3547ec404dbef87413c6e7dc52c324afe6842e41aff",ranges:[[6.46,50.98],[52.8,69.22],[70.2,99.46]],sentenceHash:"0dfac4ae6f54075f727f4e7883867c66d8839a969c5801d9a5ef9c8d5b40de94",sentences:[[6.46,15.74],[17,22.62],[23.8,27.02],[28.26,34.52],[35.46,39.14],[40.02,45.88],[46.6,50.98],[52.8,55.78],[56.76,59.92],[61.18,69.22],[70.2,77.86],[79.32,84.66],[86.04,91.66],[92.96,96.54],[97.5,99.46]]}},{title:"メンタルトレーニング",titleTokens:["メンタルトレーニング"],printedPages:[82],track:"202406121718176737",audioId:"y4l06-reading-narration-v1",duration:128.9418125,listening:{title:"行かせていただきたいんですが",titleTokens:[{text:"行",reading:"い"},"かせていただきたいんですが"],goal:"許可を求める、交渉する",track:"202406121718176659",trackLabel:"MP3 23",publicListening:"https://japanese-study-sync-readers.web.app/lesson-06-listening.json"},paragraphAudio:{textHash:"23af0e4e90694edaec79dc4f6cc54dddd52ddb7334db16fc15c35bc38f55aae5",ranges:[[7.56,10.06],[12.56,63.56],[66.28,106.38],[108.14,123.04]],sentenceHash:"5e749532433f248f91024bf46b48541587a3732d6d52fc9b61a82cb681d87092",sentences:[[7.56,10.06],[12.56,20.16],[21.54,25.6],[27.24,37.06],[38.92,44],[45.16,53.16],[54.36,59.08],[59.96,63.56],[66.28,73.14],[74.5,83.74],[84.9,86.38],[87.32,97.48],[98.44,106.38],[108.14,114.46],[115.54,117.78],[118.66,123.04]]}},{title:"まんじゅう、怖い",titleTokens:["まんじゅう、",{text:"怖",reading:"こわ"},"い"],printedPages:[96],track:"202406121718177082",audioId:"y4l07-reading-narration-v1",duration:112.2234375,listening:{title:"楽しみにしてます・遠慮させてください",titleTokens:[{text:"楽",reading:"たの"},"しみにしてます・",{text:"遠慮",reading:"えんりょ"},"させてください"],goal:"誘いを受ける、丁寧に断る",track:"202406121718176991",trackLabel:"MP3 27",publicListening:"https://japanese-study-sync-readers.web.app/lesson-07-listening.json"},paragraphAudio:{textHash:"7b4c4bcffa8c9d87a839acc486658cae48407a25e511a6c27e1ca88016720d55",ranges:[[7.64,20.28],[21.34,28.38],[29.28,33.04],[33.38,34.2],[34.84,37.1],[37.56,40.58],[41.14,43.04],[43.6,48.38],[48.38,52.96],[54.6,57.62],[57.9,61.56],[61.82,68.22],[68.22,75.14],[76.08,78.56],[79.32,81.62],[82.98,86.22],[87.3,91.62],[92.28,96],[97.8,102.14],[103.52,106.4]],sentenceHash:"cc514f0572f6a783ef7bc3fd679d035b7be5c7ace5f47b8f7947d296a217189f",sentences:[[7.64,10.84],[11.84,15.52],[15.92,20.28],[21.34,24.8],[25.1,28.38],[29.28,33.04],[33.38,34.2],[34.84,35.66],[35.66,37.1],[37.56,40.58],[41.14,43.04],[43.6,45.46],[46.54,48.38],[48.38,52.96],[54.6,55.46],[55.46,57.62],[57.9,59.38],[59.7,61.56],[61.82,64.2],[64.72,65.64],[65.86,68.22],[68.22,75.14],[76.08,78.56],[79.32,80.74],[81,81.62],[82.98,86.22],[87.3,88.62],[88.62,91.62],[92.28,92.82],[92.88,93.34],[93.48,96],[97.8,102.14],[103.52,106.4]]}},{title:"科学者ってどう見える？",titleTokens:[{text:"科学者",reading:"かがくしゃ"},"ってどう",{text:"見",reading:"み"},"える？"],printedPages:[110],track:"202406121718177430",audioId:"y4l08-reading-narration-v1",duration:113.5701875,listening:{title:"迷子になっちゃったんです",titleTokens:[{text:"迷子",reading:"まいご"},"になっちゃったんです"],goal:"人の外見や特徴を説明する",track:"202406121718177333",trackLabel:"MP3 31",publicListening:"https://japanese-study-sync-readers.web.app/lesson-08-listening.json"},paragraphAudio:{textHash:"a9ea8f325b68be6eaba16f4be365a80a99c55f18af24d5eabf04b7cf177ca62c",ranges:[[7.9,21.62],[23.68,45.78],[47.64,57.62],[58.78,78.86],[80.84,107.66]],sentenceHash:"187e894d1b5bd7c75a13f4e1a611f0d4167530e4f03c5a4c6134085a2e6cce7f",sentences:[[7.9,12],[13.38,21.62],[23.68,27.88],[29.68,34.62],[35.54,45.78],[47.64,57.62],[58.78,63.06],[63.98,78.86],[80.84,95.12],[96.16,107.66]]}},{title:"カラオケ",titleTokens:["カラオケ"],printedPages:[124],track:"202406121718177750",audioId:"y4-intermediate-1-l09-narration-v1",duration:121.6971875,listening:{title:"どこが違うんですか",titleTokens:["どこが",{text:"違",reading:"ちが"},"うんですか"],goal:"商品の違いを聞き、希望を伝えて選ぶ",track:"202406121718177676",trackLabel:"MP3 35",publicListening:"https://japanese-study-sync-readers.web.app/lesson-09-listening.json"},paragraphAudio:{textHash:"89bc32c7bca2dbf1642d476dea978efd77c4e045d57b66ba5fb7f34e9d547600",ranges:[[6.5,12.56],[13.86,33.9],[35.12,69.06],[70.58,85.06],[86.58,115.8]],sentenceHash:"4a930fede5ffcece2dfe8fe7134d8f59f1fec31c33f36bfabed5e9d268297ee9",sentences:[[6.5,12.56],[13.86,22.12],[22.92,31.4],[31.8,33.9],[35.12,40.4],[41.5,48.18],[48.28,54.62],[54.62,67.48],[67.48,69.06],[70.58,73.88],[74.78,80.28],[81.36,85.06],[86.58,92.08],[93.1,100.44],[101.22,103.84],[104.7,108.74],[109.82,115.8]]}},{title:"記憶型と注意型",titleTokens:[{text:"記憶型",reading:"きおくがた"},"と",{text:"注意型",reading:"ちゅういがた"}],printedPages:[138],track:"202406121718178242",audioId:"y4-intermediate-1-l10-narration-v1",duration:153.833625,listening:{title:"そんなはずはありません",titleTokens:["そんなはずはありません"],goal:"誤解を解く、弁解する",track:"202406121718178093",trackLabel:"MP3 39",publicListening:"https://japanese-study-sync-readers.web.app/lesson-10-listening.json"},paragraphAudio:{textHash:"ef330f0ed2d5a0493411a0dc2a5b6c683a6a2c4d40a38eceac181ad5412148d0",ranges:[[8.26,56.72],[58.52,77.94],[79.5,106.16],[106.16,124.6],[126.44,147.96]],sentenceHash:"9054d2154c3ebd5eccfc154ee4e1afadc897735b70da6c857a766d430118a0c0",sentences:[[8.26,12.16],[13.26,19.56],[20.32,23.08],[24.66,32.84],[34.14,43.92],[45.38,49.36],[50.74,52.8],[52.8,56.72],[58.52,69.66],[70.98,77.94],[79.5,84.64],[84.64,95.46],[95.46,106.16],[106.16,115.92],[115.92,124.6],[126.44,133.12],[134.14,137.9],[137.9,147.96]]}},{title:"白川郷の黄金伝説",titleTokens:[{text:"白川郷",reading:"しらかわごう"},"の",{text:"黄金伝説",reading:"おうごんでんせつ"}],printedPages:[152],track:"202406121718178584",audioId:"y4-intermediate-1-l11-narration-v1",duration:172.5024375,listening:{title:"お勧めのところ、ありませんか",titleTokens:["お",{text:"勧",reading:"すす"},"めのところ、ありませんか"],goal:"アドバイスを求める、提案する",track:"202406121718178521",trackLabel:"MP3 44",publicListening:"https://japanese-study-sync-readers.web.app/lesson-11-listening.json"},paragraphAudio:{textHash:"09ccc5bbfa5833162853bced3949c497c85e320241d79d46a642dc158f8cb92c",ranges:[[8.88,14.26],[15.5,31.58],[33.12,59.92],[61.56,85.36],[86.82,100.04],[102.08,126.18],[127.36,144.12],[145.92,166.66]],sentenceHash:"fb6dd24ba784afc558e0fc704f7683d107f45e97076f66512a0f13a2c711a6f2",sentences:[[8.88,14.26],[15.5,21],[22.38,31.58],[33.12,36.06],[37.38,41.86],[42.2,47.14],[48.28,52.96],[53.92,59.92],[61.56,71.1],[72.74,78.5],[79.78,85.36],[86.82,94.3],[94.3,100.04],[102.08,108.4],[109.58,114.34],[115.56,126.18],[127.36,133.08],[135.06,139.96],[140.96,144.12],[145.92,153.32],[154.82,156.96],[156.96,161.56],[163.42,166.66]]}},{title:"【座談会】日本で暮らす",titleTokens:["【",{text:"座談会",reading:"ざだんかい"},"】",{text:"日本",reading:"にほん"},"で",{text:"暮",reading:"く"},"らす"],printedPages:[166,167],track:"202406121718178942",audioId:"y4-intermediate-1-l12-narration-v1",duration:187.73475,listening:{title:"ご迷惑をかけてすみませんでした",titleTokens:["ご",{text:"迷惑",reading:"めいわく"},"をかけてすみませんでした"],goal:"苦情を受け、丁寧に謝って解決策を伝える",track:"202406121718178854",trackLabel:"MP3 49",publicListening:"https://japanese-study-sync-readers.web.app/lesson-12-listening.json"},paragraphAudio:{textHash:"e1ce08c8372a44b7afc0fe8bdd5b2183e12d026a2c8bd12b00cab657812bedb1",ranges:[null,[12.44,23.36],[25.1,40.2],null,[42.5,45.92],[47.76,50.1],[50.46,85.78],[86.22,96.96],[97.84,110.74],[111.36,112.7],[113.3,121.34],[121.92,128.44],[129.02,150.56],[150.94,154.9],[155.88,165.28],[165.82,175.26],[175.8,181.66]],sentenceHash:"8c1afac82eae81f0645790fe604e7ad13efe344e3d7e307f6fbb6f5b7aa51968",sentences:[null,[12.44,23.36],[25.1,29.68],[30.44,35.92],[36.92,40.2],null,[42.5,45.92],[47.76,50.1],[50.46,51.76],[52.36,54.76],[55.34,64.34],[64.34,77.5],[78.06,82],[82.76,85.78],[86.22,88.62],[89.04,91.88],[92.28,94.02],[94.5,96.96],[97.84,101.16],[102.02,110.74],[111.36,112.7],[113.3,121.34],[121.92,128.44],[129.02,132.96],[133.32,136.72],[137.16,140.48],[141.34,150.56],[150.94,154.9],[155.88,158.5],[159.22,165.28],[165.82,166.48],[167.16,169.22],[169.9,175.26],[175.8,176.6],[176.6,177.26],[177.76,181.66]]}}],pt=lr.map((e,t)=>{let{title:a,titleTokens:n,printedPages:r,publicReader:s,sharedListening:i,track:l,audioId:b,duration:u,paragraphAudio:A,listening:T}=e,L=5+t,v=tn(L);return{key:v,year:4,course:"中級 I",lesson:L,title:a,titleTokens:n,pages:r.map((E,f)=>{let S=11+f;return{page:S,printedPage:E,assetId:`${v}-p-${S}`}}),recording:{url:`https://ttrw.jp/static/sound/sound${l}.mp3`,track:l,audioId:b,duration:u,paragraphAudio:A},listening:T?{...T,url:`https://ttrw.jp/static/sound/sound${T.track}.mp3`}:void 0,publicReader:s,sharedListening:!!i,extension:`./data/reading/${v}.json`,previousKey:tn(L-1),nextKey:t+1<lr.length?tn(L+1):void 0}}),ri=new Map(pt.map(e=>[e.key,e]));function gt(e){return ri.get(e)}function wt(e){let t=gt(e?.key);return!!(t&&(e.module==="reading"||t.sharedListening&&e.module==="listening"))}var Uo=pt.filter(e=>e.publicReader).map(e=>({url:e.publicReader,sourcePageIds:e.pages.map(t=>t.assetId)}));var Xe={vocabulary:"生字",grammar:"文法",reading:"閱讀",listening:"聽力",exercises:"練習"},si={"初級 I":"beginner-1","初級 II":"beginner-2","中級 I":"intermediate-1"};function tt(e){return`y${e.schoolYear}-${si[e.book]}-l${String(e.lesson).padStart(2,"0")}`}function nt(e,t){return e?`#/courses?year=${e}${t?`&lesson=${encodeURIComponent(t)}`:""}`:"#/courses"}function Me(e,t,a){return`#/lesson/${e}/${t}${a?`?item=${encodeURIComponent(a)}`:""}`}function cr(e){return Me(tt(e),e.type==="vocabulary"?"vocabulary":"grammar",e.id)}function ht(e){let[t,a]=(e.replace(/^#/,"")||"/courses").split("?"),n=new URLSearchParams(a);if(["/courses","/remedial","/review","/library","/conjugation"].includes(t)){let i={view:t.slice(1)};return t==="/courses"&&/^[1-4]$/.test(n.get("year"))&&(i.year=Number(n.get("year")),n.has("lesson")&&(i.lesson=n.get("lesson"))),t==="/library"&&n.get("search")==="1"&&(i.focusSearch=!0),i}let r=/^\/lesson\/(y[1-4]-(?:beginner-[12]|intermediate-1)-l\d{2})\/(vocabulary|grammar|reading|listening|exercises)$/.exec(t);if(!r)return{view:"missing"};let s=n.get("mode");return{view:"lesson",key:r[1],module:r[2],itemId:n.get("item"),...s?{mode:s}:{}}}function ii(e){let t=gt(e);return t?{reading:{pages:t.pages,requiresAccount:!t.publicReader},listening:{url:t.recording.url,shared:t.sharedListening,dedicated:!!t.listening}}:{}}function an(e,t,a={}){let n=[1,2,3,4].flatMap(s=>aa(e.lessons.filter(i=>i.schoolYear===s),s)),r=new Map;for(let s of t){let l=`${tt(s)}/${s.type}`;r.set(l,(r.get(l)||0)+1)}return n.map(s=>{let i=tt(s),l=a?.[i]||{},b=ii(i),u=Object.fromEntries(Object.keys(Xe).map(A=>{let T=["reading","listening"].includes(A)?l[A]:null,L=A==="vocabulary"||A==="grammar",v=L?r.get(`${i}/${A}`)||0:T?.pages?.length||0,E=v>0||!!(T?.assetId||T?.audioId),f=E&&T?.review==="verified"?"verified":E?"unverified":"missing",S=T?.evidence||(L&&E?"沿用學校 PDF 的遷移資料。":""),P=!!(s.reading&&(A==="reading"||A==="listening"&&!b.listening?.shared&&!b.listening?.dedicated));return[A,{...T,count:v,available:E||!!b[A]||P,review:f,evidence:S,online:b[A],practice:P}]}));return{...s,key:i,modules:u,local:l}})}var na=e=>e.review==="missing"&&e.practice?"practice":e.review==="missing"&&e.online?"online":e.review,wa=e=>({verified:"已核對",unverified:"未核對",practice:"原創練習",online:e.online?.requiresAccount?"登入閱讀":"線上可用",missing:"未有資料"})[na(e)];function dr(e){return pt.some(t=>t.pages.some(a=>a.assetId===e))}function Nt(e,t){if(e?.sourcePageId!==t.assetId||!Array.isArray(e.blocks)||!e.blocks.length)return null;let a=new Set;for(let n of e.blocks){if(typeof n?.id!="string"||!/^[a-z0-9-]+$/.test(n.id)||a.has(n.id)||typeof n.text!="string"||!n.text.trim()||n.speaker!==void 0&&typeof n.speaker!="string")return null;a.add(n.id)}return e.blocks}var oi=["all","incorrect","correct","bookmarked"];function at(e){return e?.id?String(e.id):[e?.schoolYear,e?.book,e?.lesson,e?.type,e?.kana||e?.pattern||e?.kanji].map(t=>String(t??"")).join("::")}function xt(e){let t=e&&typeof e=="object"&&!Array.isArray(e)&&e.cards&&typeof e.cards=="object"&&!Array.isArray(e.cards)?e.cards:{},a={};for(let[n,r]of Object.entries(t)){if(!r||typeof r!="object"||Array.isArray(r))continue;let s=["correct","incorrect"].includes(r.status)?r.status:null,i=r.bookmarked===!0;(s||i||typeof r.lastReviewed=="string")&&(a[n]={...s?{status:s}:{},...i?{bookmarked:!0}:{},...typeof r.lastReviewed=="string"?{lastReviewed:r.lastReviewed}:{}})}return{version:1,cards:a}}function _t(e,t){return e.cards[at(t)]||{}}function ur(e,t,a,n=new Date().toISOString()){if(!["correct","incorrect"].includes(a))throw new Error("Review status must be correct or incorrect");let r=at(t),s=_t(e,t);return{version:1,cards:{...e.cards,[r]:{...s,status:a,lastReviewed:n}}}}function pr(e,t,a=new Date().toISOString()){let n=at(t),r=_t(e,t),s=!r.bookmarked,i={...r,...s?{bookmarked:!0}:{},lastReviewed:a};return s||delete i.bookmarked,{version:1,cards:{...e.cards,[n]:i}}}function nn(e,t,a="all"){return oi.includes(a)?e.filter(n=>{let r=_t(t,n);return a==="all"?!0:a==="bookmarked"?r.bookmarked===!0:r.status===a}):[...e]}function rn(e,t){return e.reduce((a,n)=>{let r=_t(t,n);return a.all++,r.status==="incorrect"&&a.incorrect++,r.status==="correct"&&a.correct++,r.bookmarked&&a.bookmarked++,a},{all:0,incorrect:0,correct:0,bookmarked:0})}function gr(e,t,a=new Date().toISOString()){let n=new Set(t.map(at)),r={};for(let[s,i]of Object.entries(e.cards)){if(!n.has(s)){r[s]=i;continue}r[s]={...i.bookmarked?{bookmarked:!0}:{},lastReviewed:a}}return{version:1,cards:r}}function sn(e,t=Math.random){let a=[...e];for(let n=a.length-1;n>0;n--){let r=Math.floor(t()*(n+1));[a[n],a[r]]=[a[r],a[n]]}return a.length>1&&a.every((n,r)=>at(n)===at(e[r]))&&([a[0],a[1]]=[a[1],a[0]]),a}function on(e,t="sequential",a=Math.random){return t==="random"?sn(e,a):[...e]}var dn="jp-study-remedial-v1",ft=e=>String(e??"").normalize("NFKC").replace(/\s+/g," ").trim(),rt=e=>ft(e).replace(/ /g,""),ln=e=>e&&typeof e=="object"&&!Array.isArray(e)?Object.entries(e):[],Sa=e=>typeof e=="string"&&/^[a-z0-9-]+$/i.test(e);function ja(e){return/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(e?.ja??"")&&/[。?!]$/.test(ft(e.ja))&&new RegExp("\\p{Script=Han}","u").test(e?.zh??"")}var li=[["y1-l01-g003","わたしは教師じゃありません。","じゃありません","でした","です","でしょう","否定自己的職業時用「じゃありません」。"],["y1-l15-g002","教室に入ってもいいです。","って","った","る","らない","許可的句型用て形。「入る」變成「入って」。"],["y1-l19-g002","スキーをしたことがあります。","した","する","して","します","談過往經驗，用動詞た形＋ことがあります。"],["y2-l25-g001","雨が降ったら、出かけません。","降ったら","降りますら","降るら","降ってら","假設條件用た形＋ら。「降る」變成「降ったら」。"],["y2-l25-g003","雨が降っても、釣りに行きます。","降っても","降りも","降るも","降ったも","讓步用て形＋も，表示即使下雨仍會去釣魚。"],["y2-l29-g004","どこかで財布を落としてしまいました。","落として","落ちて","落とした","落とす","「財布を」接他動詞「落とす」，用て形接しまいました。"],["y2-l30-g001","カレンダーに今月の予定が書いてあります。","書いて","書く","書き","書いた","他動詞て形＋あります，表示有意做過的動作留下的狀態。"],["y2-l32-g001","毎日運動したほうがいいです。","した","して","します","しよう","正面建議用た形＋ほうがいいです。"],["y2-l35-g002","このひもを引けば、カーテンが閉まります。","引けば","引くば","引きば","引いてば","「引く」的條件形是「引けば」。"],["y2-l39-g001","地震のニュースを聞いて、びっくりしました。","聞いて","聞くて","聞きて","聞いたて","「聞く」的て形是「聞いて」，後句表示自然產生的感受。"],["y2-l40-g002","田中さんは今うちにいるかどうか、わかりません。","かどうか","だかどうか","のどうか","かどうだ","沒有疑問詞的間接疑問句，可用普通形＋かどうか。"],["y3-l43-g001","今にも雨が降りそうです。","降り","降って","降ると","降ったと","從眼前狀況推測快要下雨，用「降ります」去ます再加そうです。"],["y3-l48-g004","ちょっとこのパソコンを使わせていただけませんか。","使わせて","使わせた","使わさせて","使わせる","請求准許自己使用，用使役て形「使わせて」接いただけませんか。"],["y3-l49-g002","先生はもう帰られました。","帰られました","帰りられました","帰らせました","帰りされました","老師是動作的主體，這裡用尊敬語「帰られました」。"],["y3-l50-g001","先生にはもうお話ししました。","お話ししました","ご話ししました","お話しになりました","お話すしました","自己向老師說話，用謙譲語「お＋話し＋します」。"],["y3-l50-g001","私ができるだけ早くご連絡します。","ご連絡します","ご連絡になります","連絡なさいます","お連絡します","自己向對方聯絡，謙譲語用「ご連絡します」。"],["y3-l50-g002","私はミラーと申します。","申します","おっしゃいます","召し上がります","いらっしゃいます","自我介紹用「言います」的謙譲語Ⅱ「申します」。"]],ra=e=>rt(e.ja).replace(/^\d+\)/,""),cn=e=>[...e.examples||[],...(e.subpatterns||[]).flatMap(cn),...(e.children||[]).flatMap(cn)];function fr(e){let t=2166136261;for(let a of e)t=Math.imul(t^a.codePointAt(0),16777619);return(t>>>0).toString(36)}function ci(e){return!!(e?.id&&e.lessonKey&&e.sourceId&&e.exampleSourceId&&e.explanationZh&&(e.evidenceType==="word"?e.module==="vocabulary"&&e.exampleSourceId===e.sourceId&&ft(e.example?.ja)&&ft(e.example?.zh):ja(e.example))&&e.options?.length>=3&&new Set(e.options.map(t=>ft(t.text))).size===e.options.length&&e.options.filter(t=>t.id===e.answerId).length===1)}function sa(e,t){let a=new Map;for(let n of[e,...t])ft(n)&&!a.has(ft(n))&&a.set(ft(n),n);return[...a.values()].slice(0,4).map((n,r)=>({id:`o${r}`,text:n}))}function yr(e,t){let a=[];for(let n of e){let v=function(f,S,{id:P,prompt:Q,options:O,explanationZh:C}){let ae={id:P,lessonKey:n.key,schoolYear:n.schoolYear,sourceId:f.id,exampleSourceId:S.source.id,exampleModule:S.source.type,module:f.type,contentSource:"ai_derived",prompt:Q,options:O,answerId:"o0",explanationZh:S.ja.includes("×")?"例句中的 × 是錯誤示範，請對照正確說法。"+C:C,evidenceType:S.word?"word":"sentence",example:{ja:S.ja,zh:S.zh}};if(!ci(ae))return;let M=[...P].reduce((ne,oe)=>ne+oe.charCodeAt(0),0)%O.length;ae.options=[...O.slice(M),...O.slice(0,M)],a.push(ae)},r=t.filter(f=>tt(f)===n.key),s=r.filter(f=>f.type==="vocabulary"&&f.meaningZh&&(f.kanji||f.kana)),i=r.filter(f=>f.type==="grammar"),l=r.flatMap(f=>(f.examples??[]).map(S=>({...S,source:f}))),b=n.book.startsWith("初級"),u=l.length,A=new Set(l.map(ra));for(let f of b?i:[])for(let S of cn(f))!ja(S)||A.has(ra(S))||S.ja.includes("×")||(A.add(ra(S)),l.push({...S,source:f}));let T=l.filter(ja),L=a.length;for(let f of s){let S=f.kanji||f.kana,P=ft(f.meaningZh),Q=s.filter(M=>ft(M.meaningZh)===P),O=s.filter(M=>rt(M.kanji||M.kana)===rt(S));if(Q.length!==1||O.length!==1||!b&&!T.some(M=>M.source===f||rt(M.ja).includes(rt(S))))continue;let C=rt(S)===rt(P)&&f.kana?f.kana:S,ae=T.find(M=>M.source===f&&!M.ja.includes("×"))||f.id==="y2-l30-v040"&&T.find(M=>M.source.id==="y2-l30-g004"&&M.ja==="雨がまだ降っています。")||{word:!0,source:f,ja:S,zh:f.meaningZh};v(f,ae,{id:`original-v1-${f.id}`,prompt:`「${C}」在本課詞彙表中的中文意思是甚麼？`,options:sa(f.meaningZh,s.slice(s.indexOf(f)+1).concat(s).map(M=>M.meaningZh)),explanationZh:`本課詞彙表把「${S}」列作「${f.meaningZh}」。`+(f.kana&&f.kana!==S?`讀作「${f.kana}」。`:"")+(f.id==="y2-l30-v040"?"例句是肯定句，意思是雨還在下。":"")})}for(let[f,S]of l.entries()){if(!ja(S))continue;let P=S.source;T.filter(Q=>rt(Q.ja)===rt(S.ja)).length!==1||T.filter(Q=>rt(Q.zh)===rt(S.zh)).length!==1||v(P,S,{id:f<u?`original-example-v1-${P.id}-${f}`:`nested-v1-${P.id}-${fr(ra(S))}`,prompt:`依本課例句${S.ja.includes("×")?"（× 為錯誤示範，只看正確說法）":""}，「${S.ja}」的中文意思是甚麼？`,options:sa(S.zh,T.map(Q=>Q.zh)),explanationZh:P.explanationZh||`本課用這句示範「${P.pattern||P.kanji||P.kana}」。${P.meaningZh??""}請對照日文和教材譯文。`})}for(let f of i){if(!f.meaningZh||i.filter(P=>ft(P.pattern)===ft(f.pattern)).length!==1)continue;let S=T.find(P=>P.source===f&&!P.ja.includes("×"))||T.find(P=>P.source===f);S&&v(f,S,{id:`original-v1-${f.id}`,prompt:`依本課文法說明，「${f.pattern}」應配對哪個意思或用法？`,options:sa(f.meaningZh,i.map(P=>P.meaningZh)),explanationZh:f.explanationZh||`本課將此句型用於「${f.meaningZh}」。請對照下方例句。`})}if(!b)continue;for(let[f,S,P,Q,O,C,ae]of li){let M=T.find(ne=>ne.source.id===f&&ra(ne)===rt(S));M&&v(M.source,M,{id:`cloze-v1-${f}-${fr(S)}`,prompt:`依教材原句填空。${S.replace(P,"（　）")}
${M.zh}`,options:sa(P,[Q,O,C]),explanationZh:ae})}let E=s.filter(f=>new RegExp("\\p{Script=Han}","u").test(f.kanji||"")&&/^[\p{Script=Hiragana}ー]+$/u.test(rt(f.kana))&&s.filter(S=>rt(S.kanji)===rt(f.kanji)).length===1);for(let[f,S]of E.entries()){if(f>=5&&a.length-L>=50)break;let P=rt(S.kana);v(S,{source:S,word:!0,ja:S.kanji,zh:S.meaningZh},{id:`kana-v1-${S.id}`,prompt:`「${S.kanji}」${S.kanji===S.meaningZh?"":`（${S.meaningZh}）`}在本課怎樣讀？`,options:sa(P,E.slice(f+1).concat(E).map(Q=>rt(Q.kana))),explanationZh:`「${S.kanji}」讀作「${P}」。`})}}return a}function Kt(e){let t={version:1,wrong:{},correctedCards:{},session:null,completed:0};if(e?.version!==1)return t;t.wrong=Object.fromEntries(ln(e.wrong).filter(([s,i])=>Sa(s)&&i===!0)),t.correctedCards=Object.fromEntries(ln(e.correctedCards).filter(([s,i])=>Sa(s)&&typeof i=="string")),t.completed=Number.isSafeInteger(e.completed)&&e.completed>=0?e.completed:0;let a=e.session;if(!Array.isArray(a?.ids)||a.ids.length!==5||!a.ids.every(Sa)||new Set(a.ids).size!==5||!Number.isInteger(a.index)||a.index<0||a.index>5||a.index===5!=(a.finished===!0))return t;let n=a.ids.slice(0,a.index+1),r=Object.fromEntries(ln(a.answers).filter(([s,i])=>n.includes(s)&&/^o[0-3]$/.test(i?.answerId)&&typeof i.correct=="boolean"));return a.ids.slice(0,a.index).every(s=>Object.hasOwn(r,s))&&(t.session={ids:[...a.ids],index:a.index,answers:r,finished:a.index===5,lessonKey:Sa(a.lessonKey)?a.lessonKey:null,wrongOnly:a.wrongOnly===!0,supplementIds:Array.isArray(a.supplementIds)?a.supplementIds.filter(s=>a.ids.includes(s)):[]}),t}function di(e,t){let a=sn(e,t),r=[...new Set(a.map(i=>i.schoolYear))].map(i=>a.filter(l=>l.schoolYear===i)),s=[];for(let i=0;s.length<a.length;i++)for(let l of r)l[i]&&s.push(l[i]);return s}function br(e,t,{lessonKey:a=null,wrongOnly:n=!1,reviewCards:r={},random:s=Math.random}={}){let i=Kt(e),l=t.filter(f=>!a||f.lessonKey===a);if(l.length<5)throw new Error("可核實的題目不足五題，暫不能開始。");let b=di(l,s),u=n?b.filter(f=>i.wrong[f.id]):[];if(n){let f=new Set(u.map(S=>S.sourceId));for(let S of b){let P=S.sourceId,Q=r[P];Q?.status!=="incorrect"||f.has(P)||i.correctedCards[P]===(Q.lastReviewed||"")||(u.push(S),f.add(P))}}let A=new Set(u.map(f=>f.id)),T=new Set(i.session?.ids),L=b.filter(f=>!A.has(f.id)&&!T.has(f.id)),v=[...u].slice(0,5);if(a&&!n)for(let f of["grammar","vocabulary"]){let S=L.find(P=>P.module===f);S&&v.push(S)}let E=new Set(v.map(f=>f.example.ja));for(let f of[L,b])for(let S of f){if(v.length===5)break;v.includes(S)||f===L&&E.has(S.example.ja)||(v.push(S),E.add(S.example.ja))}return{...i,session:{ids:v.map(f=>f.id),index:0,answers:{},lessonKey:a,wrongOnly:n,supplementIds:n?v.filter(f=>!A.has(f.id)).map(f=>f.id):[],finished:!1}}}function mr(e,t,a,n={}){let r=Kt(e),s=r.session,i=s&&t.find(b=>b.id===s.ids[s.index]);if(!i||s.answers[i.id]||!i.options.some(b=>b.id===a))return r;let l=a===i.answerId;if(l){delete r.wrong[i.id];let b=n[i.sourceId];b?.status==="incorrect"&&(r.correctedCards[i.sourceId]=b.lastReviewed||"")}else r.wrong[i.id]=!0;return s.answers[i.id]={answerId:a,correct:l},r}function hr(e){let t=Kt(e),a=t.session;return!a||!a.answers[a.ids[a.index]]||(a.index++,a.finished=a.index===5,a.finished&&t.completed++),t}var o=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),vr={category:"分類",ko:"こ",so:"そ",a:"あ",do:"ど",counter:"量詞",question:"疑問詞",usage:"用法",notes:"注意",ja:"日文",zh:"中文",title:"標題",content:"內容",pattern:"句型",meaningZh:"中文意思",explanationZh:"解說",examples:"例句",headers:"欄目",rows:"內容",kind:"類別",scale:"程度",affirmative:"肯定",negative:"否定",table:"表格",sections:"分類",subpatterns:"相關句型",comparison:"比較",transformations:"變化",reference:"參考",section:"分類",from:"原形",to:"變化後",note:"注意",form:"詞形"};Object.assign(vr,{explanation:"解說",reading:"讀音",group:"組別",masu:"ます形",te:"て形",example:"例子",exampleTe:"例子的て形",verbs:"動詞",illustrations:"圖例",children:"細項",number:"編號"});var pn=e=>vr[e]||e;function ct(e){if(e==null)return"";if(typeof e!="object")return o(e);if(Array.isArray(e)){if(!e.length)return"";if(e.every(t=>Array.isArray(t)))return un([],e);if(e.every(t=>t&&typeof t=="object"&&!Array.isArray(t))&&!e.some(t=>t.headers||t.rows||t.table||t.sections)){let t=[...new Set(e.flatMap(a=>Object.keys(a)))];return un(t.map(pn),e.map(a=>t.map(n=>a[n])))}return`<ul class="study-list">${e.map(t=>`<li>${ct(t)}</li>`).join("")}</ul>`}return Array.isArray(e.headers)&&Array.isArray(e.rows)?un(e.headers,e.rows):`<dl class="study-fields">${Object.entries(e).map(([t,a])=>`<dt>${o(pn(t))}</dt><dd>${ct(a)}</dd>`).join("")}</dl>`}function un(e,t){return`<div class="study-table-wrap" tabindex="0" aria-label="教材表格"><table>${e.length?`<thead><tr>${e.map(a=>`<th scope="col">${o(a)}</th>`).join("")}</tr></thead>`:""}<tbody>${t.map(a=>`<tr>${a.map(n=>`<td>${ct(n)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}function vt(e){let a=["notes","examples","table","subpatterns","comparison","transformations","reference","sections","content"].filter(i=>e[i]?.length||e[i]&&typeof e[i]=="object").map(i=>`<section><h3>${o(pn(i))}</h3>${ct(e[i])}</section>`).join(""),n=e.source?.filename?`<p class="source-note">來源：${o(e.source.filename)}${e.source.page?` · 第 ${o(e.source.page)} 頁`:""}</p>`:"",r=e.sourceText?`<details class="study-original"><summary>學校教材原文</summary><p>${o(e.sourceText)}</p></details>`:"",s=e.supplementary?`<section><h3>AI 補充說明</h3>${ct(Object.fromEntries(Object.entries(e.supplementary).filter(([i])=>i!=="contentSource")))}</section>`:"";return a||r||s?`<details class="library-details"><summary>查看完整內容</summary>${a}${r}${s}${n}</details>`:n}function kr(e){let t=["kana","kanji","title","meaningZh","pattern","explanationZh","sourceText","notes","supplementary","category","examples","table","subpatterns","comparison","transformations","reference","sections","content","book","schoolYear","lesson"],a=n=>n&&typeof n=="object"?Object.values(n).flatMap(a):[n??""];return t.flatMap(n=>a(e[n])).join(" ")}function gn(e){let t=history.state?.jpStudy;return t?.url===location.href&&t.view===e?t.position:null}function ia(e,t){try{history.replaceState({...history.state,jpStudy:{url:location.href,view:e,position:t}},"")}catch{}}function fn(e,t=()=>localStorage){let a=()=>{let s=e();return`jp-study-recent-lessons-v1:${s?`account:${s}`:"guest"}`},n=()=>{try{let s=JSON.parse(t().getItem(a()));return Array.isArray(s)?s.filter(i=>i&&typeof i.key=="string").slice(0,5):[]}catch{return[]}};function r(s){let i=[s,...n().filter(l=>l.key!==s.key)].slice(0,5);try{t().setItem(a(),JSON.stringify(i))}catch{}}return{read:n,remember:r}}var $r="jp-study-reader-furigana-v1",ui=/^[a-z0-9-]{1,80}$/,pi=/^[ぁ-ゖァ-ヺー]+$/u,gi=new RegExp("\\p{Script=Han}","u");function Et(e){return e.normalize("NFD").replace(/[ァ-ヶ]/gu,t=>String.fromCharCode(t.charCodeAt(0)-96)).normalize("NFC")}function wr(e){if(!Array.isArray(e)||!e.length)return null;let t="";for(let a of e)if(typeof a=="string"&&a.length)t+=a;else if(typeof a?.text=="string"&&gi.test(a.text)&&!/\s/.test(a.text)&&typeof a.reading=="string"&&pi.test(a.reading))t+=a.text;else return null;return t}function Yt(e,t,a){if(e?.version!==1||typeof e.sourcePageId!="string"||e.sourcePageId!==t?.assetId||!Array.isArray(e.blocks)||!Array.isArray(a)||!a.length||e.blocks.length!==a.length)return null;let n=new Set,r=[];for(let[s,i]of a.entries()){let l=e.blocks[s];if(l?.blockId!==i.id||!Array.isArray(l.sentences)||!l.sentences.length||l.speakerTokens!==void 0&&(!i.speaker||wr(l.speakerTokens)!==i.speaker))return null;let b="";for(let u of l.sentences){if(typeof u?.id!="string"||!ui.test(u.id)||n.has(u.id))return null;let A=wr(u.tokens);if(!A?.trim())return null;n.add(u.id),b+=A}if(b!==i.text)return null;r.push({...i,speakerTokens:l.speakerTokens,sentences:l.sentences})}return{version:1,sourcePageId:e.sourcePageId,blocks:r}}function Sr(e,t,a){let n=e.ownerDocument,r=n.createDocumentFragment();for(let s of t){let i=n.createElement("div");if(i.className="reader-block",i.dataset.blockId=s.id,s.speaker){let b=n.createElement("b");s.speakerTokens&&a?a(b,s.speakerTokens):b.textContent=s.speaker,i.append(b)}let l=n.createElement("p");if(a&&s.sentences)for(let b of s.sentences){let u=n.createElement("span");u.className="reader-sentence",u.dataset.sentenceId=b.id,a(u,b.tokens),l.append(u)}else l.textContent=s.text;i.append(l),r.append(i)}e.replaceChildren(r)}function xa(e,t){e.querySelector(".reader-annotation-controls")?.remove();let a=e.querySelector(".reader-body");delete a.dataset.furiganaMode,Sr(a,t)}function Ea(e,t,{storage:a,toggle:n,onFuriganaChange:r,signal:s}={}){let i=e.ownerDocument,l=e.querySelector(".reader-body");e.querySelector(".reader-annotation-controls")?.remove();let b=!!n;if(!b){let L=i.createElement("div");L.className="reader-annotation-controls";let v=i.createElement("div");v.className="reader-controls reader-furigana-controls",v.setAttribute("role","group"),v.setAttribute("aria-label","假名註音"),n=i.createElement("button"),n.type="button",v.append(n),L.append(v),l.before(L)}let u=!0;try{a===void 0&&(a=i.defaultView.localStorage),u=a?.getItem($r)!=="hide"}catch{}let A=[...e.querySelectorAll(".official-reader-title rt")];Sr(l,t.blocks,(L,v)=>{for(let E of v){if(typeof E=="string"){L.append(E);continue}let f=i.createElement("ruby"),S=i.createElement("rt");f.append(E.text,S),L.append(f),S.textContent=Et(E.reading),A.push(S)}});let T=()=>{l.dataset.furiganaMode=u?"show":"hide",b?n.setAttribute("aria-pressed",String(u)):n.textContent=u?"隱藏平假名":"顯示平假名";for(let L of A)L.hidden=!u;r?.(u)};n.addEventListener("click",()=>{u=!u,T();try{a?.setItem($r,u?"show":"hide")}catch{}},{signal:s}),T()}async function yn(e,t,a){if(t?.length!==e.length||!globalThis.crypto?.subtle)return[];let n=new TextEncoder().encode(JSON.stringify(e.map(i=>i.text.normalize("NFC").trim()))),r=await crypto.subtle.digest("SHA-256",n);return Array.from(new Uint8Array(r),i=>i.toString(16).padStart(2,"0")).join("")!==a?[]:t.flatMap((i,l)=>Array.isArray(i)&&i.length===2?[{id:e[l].id,start:i[0],end:i[1]}]:[])}function jr(e,t){let a=t.blocks.flatMap(n=>n.sentences.map(r=>({id:r.id,text:r.tokens.map(s=>typeof s=="string"?s:s.text).join("")})));return yn(a,e.sentences,e.sentenceHash)}var It=e=>typeof e=="string"&&/^y4-intermediate-1-l(?:0[5-9]|1[0-2])$/.test(e),xr="jp-study-intermediate-reader-text-size-v1",bn="jp-study-theme",Vt=["①","②","③","④","⑤","⑥","⑦","⑧","⑨","⑩","⑪","⑫","⑬","⑭","⑮","⑯","⑰","⑱","⑲","⑳"],fi='<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 10.5 12 2.5l9.5 8M5 8.5V20a1 1 0 0 0 1 1h3.5v-7h5v7H18a1 1 0 0 0 1-1V8.5"/></svg>',Aa='<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',mn='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';function Ht(e=1.15){try{let t=Number(localStorage.getItem(xr)??localStorage.getItem("jp-study-lesson5-text-size-v1"));return t>=.95&&t<=1.9?t:e}catch{return e}}function yi(e){try{localStorage.setItem(xr,String(e))}catch{}}function bi(){try{let e=localStorage.getItem(bn);if(e==="light"||e==="dark")return e}catch{}return"auto"}function mi(e){let t=e==="light"||e==="dark"?e:window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t;try{e==="auto"?localStorage.removeItem(bn):localStorage.setItem(bn,e)}catch{}let a=document.getElementById("theme-icon");a&&(a.textContent=t==="dark"?"☀":"☾")}function Zt(e,t,{includeSourcesAction:a=!1}={}){let{key:n,year:r,course:s,lesson:i,title:l}=e,b=pt.filter(u=>u.year===r);return`<header class="jpy5-study-header" data-jpy5-header${t==="reading"?" data-reader-only":""}>
    <div class="jpy5-study-top">
      <a class="jpy5-home-link" href="#/courses" aria-label="返回首頁" title="返回首頁">${fi}</a>
      <details class="jpy5-lesson-picker" data-jpy5-disclosure>
        <summary aria-label="第 ${i} 課 ${o(l)}，切換課次">
          <span class="jpy5-lesson-num">第 ${i} 課</span>
          <span class="jpy5-current-title" lang="ja">${o(l)}</span>
        </summary>
        <nav class="jpy5-popover jpy5-lesson-menu" aria-label="切換課次">
          <a class="jpy5-hub-link" href="${nt(r,n)}">第 ${r} 學年 · ${o(s)} 課程目錄</a>
          ${b.map(u=>`<a href="${Me(u.key,t)}"${u.key===n?' aria-current="page"':""}>
            <span>第 ${u.lesson} 課</span>
            <span lang="ja">${o(u.title)}</span>
          </a>`).join("")}
        </nav>
      </details>

      <div class="jpy5-top-actions">
        <details class="jpy5-display" data-jpy5-disclosure data-reader-display-group>
          <summary aria-label="文字大小與顯示設定" title="文字大小">Aa</summary>
          <div class="jpy5-popover jpy5-display-panel" role="group" aria-label="學習頁文字大小">
            <p class="jpy5-panel-label">文字大小</p>
            <div class="jpy5-size-presets">
              <button type="button" data-jpy5-size-preset="1" aria-pressed="false">較小</button>
              <button type="button" data-jpy5-size-preset="1.15" aria-pressed="true">標準</button>
              <button type="button" data-jpy5-size-preset="1.35" aria-pressed="false">較大</button>
            </div>
            <div class="jpy5-size-steppers">
              <button type="button" data-reader-smaller aria-label="縮小正文字體">A−</button>
              <button type="button" data-reader-larger aria-label="放大正文字體">A＋</button>
            </div>
          </div>
        </details>

        <details class="jpy5-utilities" data-jpy5-disclosure>
          <summary aria-label="工具選單">工具</summary>
          <div class="jpy5-popover jpy5-utility-panel">
            <nav class="jpy5-utility-nav" aria-label="網站導覽">
              <a href="#/courses">首頁</a>
              <a href="${nt(r,n)}">課程</a>
              <a href="#/review">跨課閃卡</a>
              <a href="#/library">教材查閱</a>
            </nav>
            <label class="jpy5-theme-control">
              <span>主題</span>
              <select data-jpy5-theme-select aria-label="頁面主題">
                <option value="auto">自動</option>
                <option value="light">光亮</option>
                <option value="dark">深色</option>
              </select>
            </label>
            ${a?'<button type="button" class="jpy5-utility-btn" data-jpy5-open-sources>資料來源與離線副本</button>':""}
            <button type="button" class="jpy5-utility-btn" data-intermediate-tools aria-haspopup="dialog" aria-controls="tools-dialog">帳號同步與離線包</button>
          </div>
        </details>
      </div>
    </div>

    <nav class="jpy5-primary-switcher" aria-label="第 ${i} 課學習導覽">
      <div class="jpy5-primary-tabs" data-intermediate-tabs>
        ${Object.entries(Xe).map(([u,A])=>`<a href="${Me(n,u)}"${u===t?' class="active" aria-current="page"':""}>${A}</a>`).join("")}
      </div>
    </nav>
  </header>`}function hi(e,t){let a=()=>[...e.querySelectorAll("details[data-jpy5-disclosure]")];e.addEventListener("toggle",r=>{let s=r.target;if(!(!(s instanceof HTMLDetailsElement)||!s.hasAttribute("data-jpy5-disclosure")||!s.open))for(let i of a())i!==s&&i.open&&(i.open=!1)},{capture:!0,signal:t});let n=e.ownerDocument;n.addEventListener("pointerdown",r=>{if(!(r.target instanceof Element&&r.target.closest("dialog[open]")))for(let s of a())s.open&&!s.contains(r.target)&&(s.open=!1)},{signal:t}),n.addEventListener("keydown",r=>{if(r.defaultPrevented||r.key!=="Escape"||n.querySelector("dialog[open]"))return;let s=a().find(i=>i.open);s&&(r.preventDefault(),s.open=!1,s.querySelector("summary")?.focus({preventScroll:!0}))},{signal:t})}function qt(e,{signal:t,initialSize:a=Ht(1.15),onSizeChange:n,onOpenTools:r,onOpenSources:s}={}){hi(e,t);let i=a,l=e.querySelector("[data-reader-smaller]"),b=e.querySelector("[data-reader-larger]"),u=[...e.querySelectorAll("[data-jpy5-size-preset]")],A=e.querySelector("[data-jpy5-theme-select]"),T=e.querySelector("[data-intermediate-tools]"),L=e.querySelector("[data-jpy5-open-sources]");function v(E,f=!1){i=Math.min(1.8,Math.max(.95,Math.round(E*100)/100)),e.style.setProperty("--intermediate-text-size",`${i}rem`),e.style.setProperty("--jpy5-font-size",`${i}rem`);let S=Math.round(i/1.15*1e3)/1e3;e.style.setProperty("--jpy5-scale",String(S)),l&&(l.disabled=i<=.96),b&&(b.disabled=i>=1.79);for(let P of u){let Q=Number(P.dataset.jpy5SizePreset),O=Math.abs(i-Q)<=.06;P.setAttribute("aria-pressed",String(O))}f&&yi(i),n?.(i)}l?.addEventListener("click",()=>v(i-.1,!0),{signal:t}),b?.addEventListener("click",()=>v(i+.1,!0),{signal:t});for(let E of u)E.addEventListener("click",()=>v(Number(E.dataset.jpy5SizePreset),!0),{signal:t});return A&&(A.value=bi(),A.addEventListener("change",()=>{mi(A.value)},{signal:t})),T?.addEventListener("click",()=>{let E=T.closest("details");E&&(E.open=!1),r?r():e.ownerDocument.querySelector("#tools-button")?.click()||e.ownerDocument.querySelector("#tools-dialog")?.showModal?.()},{signal:t}),L?.addEventListener("click",()=>{let E=L.closest("details");E&&(E.open=!1),s?.()},{signal:t}),v(i,!1),{getSize:()=>i,setSize:(E,f=!0)=>v(E,f),closeMenus:()=>{e.querySelectorAll("details[data-jpy5-disclosure][open]").forEach(E=>{E.open=!1})}}}function Ta({host:e,sidebarMount:t,items:a,title:n="目錄",ariaLabel:r="本頁目錄",idPrefix:s="jpy5-toc",signal:i}){if(!e||!Array.isArray(a)||!a.length)return null;let l=e.ownerDocument,b=l.defaultView,u=b.matchMedia("(max-width: 680px)"),A=l.createElement("nav");A.className="jpy5-dir-sidebar",A.setAttribute("aria-label",r),A.innerHTML=`<h2 class="jpy5-dir-title">${o(n)}</h2><div class="jpy5-dir-links"></div>`;let T=A.querySelector(".jpy5-dir-links"),L=l.createElement("button");L.type="button",L.className="jpy5-toc-trigger",L.textContent="目錄",L.setAttribute("aria-haspopup","dialog"),L.setAttribute("aria-controls",`${s}-sheet`),L.setAttribute("aria-expanded","false");let v=l.createElement("dialog");v.id=`${s}-sheet`,v.className="jpy5-toc-sheet",v.setAttribute("aria-labelledby",`${s}-heading`),v.innerHTML=`<div class="jpy5-toc-head">
    <h2 id="${s}-heading">${o(n)}</h2>
    <button type="button" class="jpy5-toc-close" aria-label="關閉${o(n)}">×</button>
  </div>
  <nav class="jpy5-toc-list" aria-label="${o(r)}"></nav>`;let E=v.querySelector(".jpy5-toc-list"),f=[],S=[],P=null,Q=null;a.forEach((c,R)=>{if(c.group&&c.group!==Q){Q=c.group;let I=l.createElement("div");I.className="jpy5-dir-group-label",I.textContent=c.group,T.append(I);let j=l.createElement("div");j.className="jpy5-toc-group-label",j.textContent=c.group,E.append(j)}let Y=c.badge??(Vt[R]||String(R+1)),D=l.createElement("a");D.href=`#${c.targetId}`,D.className="jpy5-dir-link",D.innerHTML=`<span class="jpy5-dir-num">${o(Y)}</span><span class="jpy5-dir-text"${c.lang?` lang="${o(c.lang)}"`:""}>${o(c.label)}</span>${c.meta?`<small class="jpy5-dir-meta">${o(c.meta)}</small>`:""}`,D.addEventListener("click",I=>{I.preventDefault(),ae(R)},{signal:i}),T.append(D),f.push(D);let h=l.createElement("a");h.href=`#${c.targetId}`,h.className="jpy5-toc-item",h.innerHTML=`<span class="jpy5-toc-num">${o(Y)}</span><span class="jpy5-toc-text"${c.lang?` lang="${o(c.lang)}"`:""}>${o(c.label)}</span><span class="jpy5-toc-current">${c.meta?o(c.meta):"目前"}</span>`,h.addEventListener("click",I=>{I.preventDefault(),O(!1),ae(R)},{signal:i}),E.append(h),S.push(h)}),t?t.before(A):e.prepend(A),e.append(L,v);function O(c=!0){v.open&&(v.close(),L.setAttribute("aria-expanded","false"),c&&L.focus({preventScroll:!0}))}function C(){if(v.open)return;oe(),v.showModal?.(),L.setAttribute("aria-expanded","true"),E.querySelector('[aria-current="location"]')?.scrollIntoView({block:"nearest"})}function ae(c){let R=e.querySelector(`#${CSS.escape(a[c].targetId)}`)||l.getElementById(a[c].targetId);if(!R)return;R.focus?.({preventScroll:!0});let Y=b.scrollY+R.getBoundingClientRect().top-16;b.scrollTo({top:Math.max(0,Y),behavior:"auto"}),ne(c)}let M=-1;function ne(c){if(!(c<0||c>=a.length)){if(f.forEach((R,Y)=>{Y===c?R.setAttribute("aria-current","location"):R.removeAttribute("aria-current")}),S.forEach((R,Y)=>{Y===c?R.setAttribute("aria-current","location"):R.removeAttribute("aria-current")}),!u.matches&&M!==c&&f[c]){let R=A.getBoundingClientRect(),Y=f[c].getBoundingClientRect();(Y.top<R.top||Y.bottom>R.bottom)&&(A.scrollTop+=Y.top-R.top-(R.height-Y.height)/2)}M=c}}function oe(){let c=0;a.forEach((R,Y)=>{let D=e.querySelector(`#${CSS.escape(R.targetId)}`)||l.getElementById(R.targetId);D&&D.getBoundingClientRect().top<=72&&(c=Y)}),b.scrollY+b.innerHeight>=l.documentElement.scrollHeight-4&&(c=a.length-1),ne(c)}return L.addEventListener("click",()=>{v.open?O(!0):C()},{signal:i}),v.querySelector(".jpy5-toc-close")?.addEventListener("click",()=>O(!0),{signal:i}),v.addEventListener("click",c=>{c.target===v&&O(!0)},{signal:i}),v.addEventListener("close",()=>{L.setAttribute("aria-expanded","false")},{signal:i}),b.addEventListener("scroll",oe,{passive:!0,signal:i}),b.addEventListener("resize",oe,{passive:!0,signal:i}),b.requestAnimationFrame(oe),{updateActive:oe,closeSheet:O,dispose(){v.open&&v.close(),A.remove(),L.remove(),v.remove()}}}function Er(e,t){let a=e.ownerDocument,n=a.createElement("dialog");n.className="jpy5-reader-preview",n.setAttribute("aria-labelledby","jpy5-preview-title"),n.innerHTML=`<div class="jpy5-preview-head">
    <h2 id="jpy5-preview-title">課文原文</h2>
    <div class="jpy5-preview-actions">
      <button type="button" class="jpy5-preview-furi" data-preview-furigana aria-pressed="true">假名</button>
      <button type="button" class="jpy5-preview-close" data-preview-close aria-label="關閉原文視窗">✕</button>
    </div>
  </div>
  <div class="jpy5-preview-body" data-preview-body lang="ja"></div>`,e.append(n);let r=n.querySelector("[data-preview-body]"),s=n.querySelector("[data-preview-furigana]"),i=n.querySelector("[data-preview-close]"),l=null,b=0;function u(T){n.dataset.furigana=T?"show":"hide",s.setAttribute("aria-pressed",String(T))}s.addEventListener("click",()=>{u(n.dataset.furigana==="hide")},{signal:t});function A(){n.open&&n.close()}return i.addEventListener("click",A,{signal:t}),n.addEventListener("click",T=>{T.target===n&&A()},{signal:t}),n.addEventListener("close",()=>{let T=a.defaultView;T&&Math.abs(T.scrollY-b)>2&&T.scrollTo({top:b,behavior:"instant"}),l?.isConnected&&l.focus({preventScroll:!0}),l=null},{signal:t}),{dialog:n,setFurigana:u,open({paragraphsHtml:T,targetParagraphIndex:L=null,furigana:v=!0,trigger:E=null}={}){b=a.defaultView?.scrollY??0,l=E instanceof HTMLElement?E:a.activeElement instanceof HTMLElement?a.activeElement:null,u(v),r.innerHTML=T||"",r.querySelectorAll("[data-preview-paragraph]").forEach(P=>{let Q=L!==null&&Number(P.dataset.previewParagraph)===Number(L);P.classList.toggle("is-evidence-target",Q)}),n.open||n.showModal?.();let S=L!==null?r.querySelector(`[data-preview-paragraph="${L}"]`):null;S?S.scrollIntoView({block:"center",behavior:"instant"}):r.scrollTop=0,i.focus({preventScroll:!0})},close:A}}function La(e,t,a,n,r=[],{sharedAudio:s,shouldLoopSentence:i,onActiveChange:l}={}){let b=e.ownerDocument,u=s||b.createElement("audio"),A=new AbortController,T={signal:A.signal};s||(u.hidden=!0,u.preload="none",u.src=a,e.append(u));let L=b.createElement("p");L.className="paragraph-audio-status",L.setAttribute("role","status"),e.append(L);let v,E,f=[],S=[];function P(c){c.button.setAttribute("aria-pressed","false"),c.label&&(c.button.textContent=c.compact?"▶ 朗讀":"播放本段",c.button.setAttribute("aria-label",c.label))}function Q(){clearTimeout(E);let c=v;return v=void 0,c&&P(c),c&&l?.(null),c}function O(){let c=Q();!u.paused&&(c||!s)&&u.pause(),c&&(u.muted=c.muted)}function C(){if(v){if(v.pendingSeek!==null){if(u.readyState>=1){let c=v.pendingSeek;v.pendingSeek=null,v.seekingToTarget=!0;try{u.currentTime=c}catch{}}clearTimeout(E),E=setTimeout(C,25);return}if(v.seekingToTarget){let c=u.currentTime>=v.range.start-1.2&&u.currentTime<=v.range.end+.25;if(!u.seeking&&(c||Date.now()-v.startedAt>1200))v.seekingToTarget=!1,u.muted=v.muted;else{clearTimeout(E),E=setTimeout(C,25);return}}if(!u.seeking&&u.currentTime>=v.range.end-.018){if(!v.label&&i?.()){v.seekingToTarget=!0,v.startedAt=Date.now();try{u.currentTime=v.range.start}catch{}clearTimeout(E),E=setTimeout(C,25);return}O();return}!u.paused&&!u.seeking&&(u.muted=v.muted),clearTimeout(E),E=setTimeout(C,25)}}function ae(c){v===c&&(O(),L.textContent="暫時未能播放原聲，請再試。")}u.addEventListener("pause",()=>{u.paused&&v&&v.pendingSeek===null&&!v.seekingToTarget&&O()},T),u.addEventListener("ended",O,T),u.addEventListener("error",()=>{v&&ae(v)},T),u.addEventListener("timeupdate",()=>{v&&C()},T);let M=()=>{if(v){if(Number.isFinite(u.duration)&&v.range.end>u.duration+.5){ae(v);return}if(v.pendingSeek!==null&&u.readyState>=1){let c=v.pendingSeek;v.pendingSeek=null,v.seekingToTarget=!0,v.startedAt=Date.now();try{u.currentTime=c}catch{}}}};u.addEventListener("loadedmetadata",M,T),u.addEventListener("canplay",M,T),u.addEventListener("seeked",()=>{if(v){if(v.pendingSeek!==null){M();return}if(u.currentTime>=v.range.start-1.2&&u.currentTime<=v.range.end+.25)v.seekingToTarget=!1,u.muted=v.muted;else if(Date.now()-v.startedAt<1200)try{u.currentTime=v.range.start}catch{}else v.seekingToTarget=!1,u.muted=v.muted;C()}},T);function ne(c){let{button:R,range:Y}=c;if(v?.button===R&&c.label)return O();v&&P(v),clearTimeout(E);let D={...c,muted:v?.muted??u.muted,pendingSeek:Y.start,seekingToTarget:!0,startedAt:Date.now()};if(v=D,L.textContent="",R.setAttribute("aria-pressed","true"),c.label&&(R.textContent=c.compact?"⏹ 停止":"停止播放",R.setAttribute("aria-label",c.stopLabel)),l?.(c),u.muted=!0,u.error&&u.load(),u.defaultPlaybackRate=n(),u.playbackRate=n(),u.readyState>=1)try{u.currentTime=Y.start,D.pendingSeek=null}catch{}u.play().then(()=>{if(v===D){if(D.pendingSeek!==null&&u.readyState>=1){let h=D.pendingSeek;D.pendingSeek=null,D.seekingToTarget=!0,D.startedAt=Date.now();try{u.currentTime=h}catch{}}C()}}).catch(()=>ae(D))}for(let[c,R]of[...e.querySelectorAll("[data-block-id]")].entries()){let Y=t.find(_=>_.id===R.dataset.blockId);if(!Y)continue;let D=R.querySelector(".reader-block-actions"),h=!!D,I=b.createElement("button");I.className="paragraph-audio-button",I.type="button";let j={button:I,range:Y,compact:h,index:c,label:`播放第 ${c+1} 段原聲`,stopLabel:`停止播放第 ${c+1} 段原聲`};P(j),I.addEventListener("click",()=>ne(j),T),D?D.prepend(I):R.append(I),f.push(I)}let oe=new Map(r.map(c=>[c.id,c]));for(let[c,R]of[...e.querySelectorAll("[data-sentence-id]")].entries()){let Y=oe.get(R.dataset.sentenceId);if(!Y)continue;let D=()=>{R.getAttribute("role")==="button"&&ne({button:R,range:Y,sentenceIndex:c})};R.addEventListener("click",D,T),R.addEventListener("keydown",h=>{R.getAttribute("role")==="button"&&["Enter"," "].includes(h.key)&&(h.preventDefault(),D())},T),S.push(R)}return{stop:O,release(){let c=Q();c&&(u.muted=c.muted)},dispose(){O(),A.abort(),L.remove(),f.forEach(c=>c.remove());for(let c of S)c.removeAttribute("role"),c.removeAttribute("aria-pressed"),c.removeAttribute("tabindex");s||u.remove()},showSentenceControls(c,{keepParagraphs:R=!1}={}){O(),L.textContent="",f.forEach(Y=>{Y.hidden=!R&&c&&S.length>0});for(let Y of S)c?(Y.setAttribute("role","button"),Y.setAttribute("aria-pressed","false"),Y.tabIndex=0):(Y.removeAttribute("role"),Y.removeAttribute("aria-pressed"),Y.removeAttribute("tabindex"))}}}var Lr={original:"原文",translation:"繁中翻譯",questions:"閱讀問題",evidence:"原文找答案",vocabulary:"單字練習",exam:"模擬考試",wrong:"錯題重溫"},vi={original:"分段聆聽",evidence:"聽音找答案",wrong:"錯題重溫"},ki={...Lr,questions:"課後練習"},Ir=new Set(["questions","evidence","vocabulary","exam","wrong"]),$i=Ir,wi=/^[ぁ-ゖゝゞー]+$/u,Si=new RegExp("\\p{Script=Han}","u"),ot=e=>typeof e=="string"&&e.trim().length>0,oa=e=>`第 ${e+1} 段`;function Ar(e){if(!Array.isArray(e)||!e.length)return null;let t="";for(let a of e)if(typeof a=="string"&&a.length)t+=a;else if(typeof a?.text=="string"&&Si.test(a.text)&&!/\s/u.test(a.text)&&typeof a.reading=="string"&&wi.test(a.reading))t+=a.text;else return null;return t}function qr(e){return e.id===void 0?["source",e.prompt,e.evidence]:["id",e.id]}function Mt(e,t){if(!ot(t)||e?.key!==t||!ot(e.title)||!ot(e.guide)||!Array.isArray(e.paragraphs)||e.paragraphs.length<2||e.paragraphs.length>64||!Array.isArray(e.questions)||e.questions.length<3||e.titleTokens!==void 0&&Ar(e.titleTokens)!==e.title)return null;let a=new Set;for(let r of e.paragraphs){if(!ot(r?.ja)||!ot(r.zh)||r.tokens!==void 0&&Ar(r.tokens)!==r.ja)return null;if(r.id!==void 0){if(!ot(r.id)||a.has(r.id))return null;a.add(r.id)}}let n=new Set;for(let r of e.questions){if(!ot(r?.prompt)||!Array.isArray(r.choices)||r.choices.length!==3||![...r.choices].every(ot)||new Set(r.choices.map(i=>i.trim())).size!==3||!Number.isInteger(r.answer)||r.answer<0||r.answer>=r.choices.length||!Number.isInteger(r.evidence)||r.evidence<0||r.evidence>=e.paragraphs.length||r.id!==void 0&&!ot(r.id))return null;let s=JSON.stringify(qr(r));if(n.has(s))return null;n.add(s)}return e}function hn(e,t){return e?e.map(a=>typeof a=="string"?o(a):`<ruby>${o(a.text)}<rt>${o(a.reading)}</rt></ruby>`).join(""):o(t)}function ji(e,t,a,n,r){let i=`jp-study-reading-practice-v1:${ot(t)?`account:${encodeURIComponent(t)}`:"guest"}:${encodeURIComponent(a)}:${n?"listening":"reading"}${r?":official":""}`,l=new Map;return{read(b){if(l.has(b))return l.get(b);try{return JSON.parse(e?.getItem(`${i}:${b}`)??"null")}catch{return null}},write(b,u){try{if(!e){l.set(b,u);return}e.setItem(`${i}:${b}`,JSON.stringify(u)),l.delete(b)}catch{l.set(b,u)}}}}function xi(e){let t=new Map,a=e.paragraphs.map((n,r)=>({label:oa(r),value:n.id||JSON.stringify([n.ja,e.paragraphs.slice(0,r).filter(s=>s.ja===n.ja).length])}));for(let n of["questions","evidence"])for(let r of e.questions){let s=JSON.stringify([n,...qr(r)]),i=n==="evidence"?a:r.choices.map(b=>({label:b,value:b})),l=i[n==="evidence"?r.evidence:r.answer];t.set(s,{id:s,kind:n,question:r,options:i,correct:l})}return t}function Ei(e,t,a){if(!Array.isArray(e?.steps))return null;let n=[...new Set(e.steps.filter(l=>a.has(l)))];if(!n.length)return null;let r={};for(let l of n){let b=e.answers?.[l];t.get(l).options.some(u=>u.value===b)&&(r[l]=b)}let s=n.find(l=>!Object.hasOwn(r,l)),i=n.includes(e.current)?e.current:s??n.at(-1);return s&&n.indexOf(s)<n.indexOf(i)&&(i=s),{steps:n,answers:r,current:i,complete:!s&&e.complete===!0}}function Tr(e,t){if(!Array.isArray(t))return[];let a=t.filter(r=>(ot(r?.kanji)||ot(r?.kana))&&ot(r.meaningZh)),n=a.filter(r=>[r.kanji,r.kana].some(s=>ot(s)&&e.paragraphs.some(i=>i.ja.includes(s))));return n.length?n:a}function Ct(e,t,a={}){if(!Mt(t,t?.key))return null;let{vocabulary:n=[],accountId:r,listening:s=!1,official:i=!1,jpy5Pilot:l=!1,onOpenSourcePreview:b,speak:u,onModeChange:A}=a,T=a.embedded&&i&&!s,L=s?vi:l?ki:Lr,v=xi(t),E=s?[]:Tr(t,n),f=e.ownerDocument.createElement("section"),S=new AbortController,P={signal:S.signal};f.className="reading-practice",f.dataset.readingPractice=t.key,f.dataset.practiceActivity=s?"listening":"reading",f.toggleAttribute("data-practice-embedded",T),f.toggleAttribute("data-jpy5-embedded",!!(T&&l));let Q=i?"課本原文 · App 譯文及練習":s?"App 原創聆聽 · 合成朗讀":"App 原創閱讀";f.setAttribute("aria-label",Q);let O=a.storage;if(O===void 0)try{O=e.ownerDocument.defaultView?.localStorage}catch{}let C=ji(O,r,t.key,s,i),ae=a.furigana??C.read("furigana")!==!1;f.dataset.furigana=ae?"show":"hide";let M=new Set([...v.values()].filter(y=>!s||y.kind==="evidence").map(y=>y.id)),ne=l?$i:Ir,oe=y=>Object.hasOwn(L,y)&&(!T||ne.has(y)),c=oe(a.mode)?a.mode:T?"questions":"original",R=0,Y=!s,D=0,h=!1,I,j,_=`<div class="rp-modes" role="group" aria-label="${s?"聆聽練習模式":"閱讀練習模式"}">
    ${Object.entries(L).filter(([y])=>oe(y)).map(([y,z])=>`<button type="button" data-practice-mode="${y}" aria-pressed="false">${z}</button>`).join("")}
  </div>`;f.innerHTML=`${T?_:`<header class="rp-header">
    <p class="rp-origin">${Q}</p>
    <h3 data-practice-title></h3>
    <p class="rp-guide">${o(t.guide)}</p>
  </header>
  <div class="rp-toolbar">
    ${_}
    <label class="rp-toggle"><input type="checkbox" data-furigana-toggle${ae?" checked":""}> 顯示平假名</label>
  </div>`}
  <div class="rp-workspace" data-practice-workspace></div>
  <p class="rp-speech-status" role="status"></p>`,e.replaceChildren(f);let m=f.querySelector("[data-practice-title]"),k=f.querySelector(".rp-modes"),pe=f.querySelector("[data-practice-workspace]"),se=f.querySelector(".rp-speech-status");function de(){I?.(),I=void 0,se.textContent=""}function V(){if(de(),typeof u=="function")try{let y=u(t.paragraphs[R].ja);if(y===!1){se.textContent="這個瀏覽器暫時未能合成朗讀。";return}I=typeof y=="function"?y:()=>e.ownerDocument.defaultView?.speechSynthesis?.cancel(),se.textContent=`已要求合成朗讀${oa(R)}。`}catch{se.textContent="目前未能合成朗讀，請重試。"}}function Ce(){let y=C.read("mistakes");return new Set(Array.isArray(y)?y.filter(z=>M.has(z)):[])}function Se(y){let z=Ce();for(let B of y)j.answers[B]===v.get(B).correct.value?z.delete(B):z.add(B);C.write("mistakes",[...z])}function He(){let y=c==="wrong"?Ce():null,z=c==="exam"?"questions":c,B=[...v.values()].filter(ce=>y?y.has(ce.id):ce.kind===z).map(ce=>ce.id);return B.length?{steps:B,answers:{},current:B[0],complete:!1}:null}function ge(){C.write(c,j)}function re({translation:y=!1,withPlayback:z=!1,evidenceTask:B,answered:ce}={}){return`<ol class="rp-paragraphs">${t.paragraphs.map((we,ue)=>{let Ae=oa(ue),Te=hn(we.tokens,we.ja);if(B){let K=ce&&ue===B.question.evidence,U=ce&&!K&&j.answers[B.id]===B.options[ue].value;return`<li><button type="button" class="rp-evidence-option" data-practice-answer-option="${ue}"${ce?' aria-disabled="true"':""}${K?" data-correct":""}${U?" data-incorrect":""}>
          <span class="rp-paragraph-label">${Ae}${K?" · 正確段落":U?" · 你選的段落":""}</span>
          <span lang="ja">${Te}</span>
        </button></li>`}return`<li${!s&&!i?` data-reading-position="practice-p${ue+1}"`:""}${z?` data-practice-paragraph="${ue}"${ue===R?" data-selected":""}`:""}>
        <span class="rp-paragraph-label">${Ae}</span>
        ${y?`<p lang="zh-Hant">${o(we.zh)}</p>`:""}
        ${!y||a.bilingualTranslation?`<p lang="ja">${Te}</p>`:""}
      </li>`}).join("")}</ol>`}function Ee(){return'<button type="button" class="rp-jump" data-practice-action="show-task">返回練習</button>'}function Ie(y=null){return`<button type="button" class="rp-jump" data-practice-action="show-source"${Number.isInteger(y)?` data-evidence-paragraph="${y}"`:""}>查看原文</button>`}function ve(y,z,B){return l&&T&&!z?`<div class="rp-assessment rp-assessment-compact">${y}</div>`:`<div class="rp-assessment">
      ${y}
      <section class="rp-panel rp-source">
        <div class="rp-panel-heading"><h4 tabindex="-1">${l&&z?"點擊答案所在的段落":"原文"}</h4>${b?"":Ee()}</div>
        ${re({evidenceTask:z,answered:B})}
        ${b?"":`<div class="rp-source-end">${Ee()}</div>`}
      </section>
    </div>`}function Z(){return`<div class="rp-playback">
      <label>朗讀段落 <select data-practice-select>${t.paragraphs.map((y,z)=>`<option value="${z}"${R===z?" selected":""}>${oa(z)}</option>`).join("")}</select></label>
      <button type="button" class="rp-primary" data-practice-action="play"${typeof u=="function"?"":" disabled"}>合成朗讀</button>
      <button type="button" data-practice-action="stop"${typeof u=="function"?"":" disabled"}>停止朗讀</button>
      ${s?Re():""}
    </div>`}function Re(){return`<button type="button" data-practice-action="transcript" aria-expanded="${Y}">${Y?"隱藏原文":"顯示原文"}</button>`}function be(){return`<section class="rp-panel">
      <h4 tabindex="-1">${L[c]}</h4>
      ${c==="translation"?re({translation:!0}):`${i||a.hideSpeech?"":Z()}
        ${Y?re({withPlayback:!0}):'<p class="rp-muted">選擇一段聆聽，可以隨時顯示原文核對。</p>'}`}
    </section>`}function Pe(){let y=E[D];return`<section class="rp-panel">
      <div class="rp-panel-heading"><h4 tabindex="-1">單字練習</h4>${T?Ie():""}</div>
      ${y?`
        <p class="rp-muted" aria-live="polite">第 ${D+1} 張，共 ${E.length} 張</p>
        <button type="button" class="rp-flashcard" data-practice-action="flip" aria-pressed="${h}">
          <b lang="ja">${o(y.kanji||y.kana)}</b>
          ${h&&y.kanji&&y.kana&&y.kana!==y.kanji?`<span lang="ja">${o(y.kana)}</span>`:""}
          ${h?`<span>${o(y.meaningZh)}</span>`:""}
          <small>${h?"翻回單字":"翻卡顯示意思"}</small>
        </button>
        <div class="rp-actions">
          <button type="button" data-practice-action="card-previous"${D===0?" disabled":""}>上一張</button>
          <button type="button" data-practice-action="card-next"${D+1===E.length?" disabled":""}>下一張</button>
        </div>`:'<p class="rp-muted">這課暫時未有單字可供練習。</p>'}
    </section>`}function Ne(y){let z=y.question.evidence,B=t.paragraphs[z];return`<figure class="rp-evidence"><figcaption>依據 · ${oa(z)}</figcaption>
      ${Y?`<blockquote><p lang="ja">${hn(B.tokens,B.ja)}</p>${s||T?"":`<p>${o(B.zh)}</p>`}</blockquote>`:""}
    </figure>`}function x(){let y=j.steps.filter(z=>j.answers[z]===v.get(z).correct.value).length;return`<section class="rp-panel">
      <div class="rp-panel-heading"><h4 tabindex="-1">${L[c]}結果</h4>${T?Ie():""}</div>
      <p class="rp-score">答對 <strong>${y}</strong> / ${j.steps.length} 題</p>
      <div class="rp-actions">
        <button type="button" class="rp-primary" data-practice-action="restart"${c==="wrong"&&!Ce().size?" disabled":""}>${c==="wrong"?"再練未答對的題目":"再做一次"}</button>
        ${c!=="wrong"&&Ce().size?'<button type="button" data-practice-action="wrong">重溫錯題</button>':""}
        ${s?Re():""}
      </div>
      <ol class="rp-results">${j.steps.map(z=>{let B=v.get(z),ce=j.answers[z]===B.correct.value,we=B.options.find(ue=>ue.value===j.answers[z]);return`<li><details><summary>${ce?"答對":"答錯"} · ${o(B.question.prompt)}</summary>
          ${ce?"":`<p>你的答案 · ${o(we?.label)}</p>`}
          <p>正確答案 · ${o(B.correct.label)}</p>${T&&B.kind==="evidence"?`<p>${o(B.question.choices[B.question.answer])}</p>`:""}${Ne(B)}</details></li>`}).join("")}</ol>
    </section>`}function w(){if(!j||j.complete){let K=j?x():`<section class="rp-panel">
        <div class="rp-panel-heading"><h4 tabindex="-1">${L[c]}</h4>${T?Ie():""}</div>
        ${c==="exam"?`<p>共 ${t.questions.length} 題，完成後查看答案和原文依據。</p><button type="button" class="rp-primary" data-practice-action="restart">開始模擬考試</button>`:'<p class="rp-muted">暫時未有錯題。完成練習後，可以在這裏重做答錯的題目。</p>'}
      </section>`;return T?ve(K):K}let y=v.get(j.current),z=j.steps.indexOf(y.id),B=Object.hasOwn(j.answers,y.id)&&c!=="exam",ce=j.answers[y.id]===y.correct.value,we=y.kind==="evidence"?s?"聽完各段後，選出有答案的一段。":"從原文選出有答案的一段。":"",ue=T&&y.kind==="evidence",Ae=`<section class="rp-panel rp-question">
      <div class="rp-panel-heading"><h4 tabindex="-1">${L[c]}</h4>${T?Ie(B?y.question.evidence:null):""}</div>
      <p class="rp-muted">第 ${z+1} 題，共 ${j.steps.length} 題</p>
      ${ue?`<p class="rp-paragraph-prompt">${o(y.question.prompt)}</p>`:""}
      ${we?`<p class="rp-muted">${we}</p>`:""}
      ${ue?"":`<form data-practice-answer>
        <fieldset${B?" disabled":""}>
          <legend>${o(y.question.prompt)}</legend>
          ${y.options.map((K,U)=>`<label class="rp-choice"${B&&K.value===y.correct.value?" data-correct":""}>
            <input type="radio" required name="answer" value="${U}"${B&&j.answers[y.id]===K.value?" checked":""}>
            <span>${o(K.label)}</span></label>`).join("")}
        </fieldset>
        ${B?"":`<button type="submit" class="rp-primary">${c==="exam"&&z+1===j.steps.length?"交卷":"確定答案"}</button>`}
      </form>`}
      ${B?`<div class="rp-feedback" data-correct="${ce}"><h5 tabindex="-1">${ce?"答對了":"答錯了"} · ${o(y.correct.label)}</h5>
        ${ue?`<p>${o(y.question.choices[y.question.answer])}</p>`:Ne(y)}
        <div class="rp-actions"><button type="button" class="rp-primary" data-practice-action="next">${z+1===j.steps.length?"查看結果":"下一題"}</button>
        ${ue?'<button type="button" data-practice-action="show-evidence">查看正確段落</button>':""}</div></div>`:""}
    </section>`;if(T)return ve(Ae,ue?y:void 0,B);let Te=s?`<section class="rp-panel rp-source"><h4>聆聽原文</h4>${Z()}${Y?re({withPlayback:!0}):""}</section>`:`<details class="rp-panel rp-source"${c==="evidence"||c==="exam"||y.kind==="evidence"?" open":""}>
        <summary>查看原文</summary>${re()}</details>`;return`<div class="rp-assessment">${s?Te+Ae:Ae+Te}</div>`}function g(){if(!T)return;let y=e.ownerDocument.defaultView;function z(){if(k.scrollWidth<=k.clientWidth)return;let B=k.querySelector('[aria-pressed="true"]'),ce=k.getBoundingClientRect(),we=B.getBoundingClientRect(),ue=Number.parseFloat(y.getComputedStyle(k).paddingInlineStart);we.left<ce.left+ue?k.scrollLeft+=Math.floor(we.left-ce.left-ue):we.right>ce.right-ue&&(k.scrollLeft+=Math.ceil(we.right-ce.right+ue))}k.clientWidth?z():y.requestAnimationFrame(z)}function $(y){f.dataset.practiceActiveMode=c,m&&(m.lang=Y?"ja":"",m.innerHTML=Y?hn(t.titleTokens,t.title):"聆聽練習");for(let z of k.querySelectorAll("[data-practice-mode]"))z.setAttribute("aria-pressed",String(z.dataset.practiceMode===c));c==="original"||c==="translation"?pe.innerHTML=be():c==="vocabulary"?pe.innerHTML=T?ve(Pe()):Pe():pe.innerHTML=w(),y&&pe.querySelector(y)?.focus()}function J(y,z){if(!oe(y))return;let B=c!==y;if(de(),c=y,["questions","evidence","exam","wrong"].includes(c)){let ce=c==="exam"?"questions":c,we=c==="wrong"?M:new Set([...v.values()].filter(ue=>ue.kind===ce).map(ue=>ue.id));if(j=Ei(C.read(c),v,we),!j&&c!=="exam"&&(j=He()),c==="exam"&&j){let ue=j.steps.find(Ae=>!Object.hasOwn(j.answers,Ae));ue?j.current=ue:j.complete=!0}if(c==="wrong"&&j?.complete){let ue=Ce();ue.size&&!j.steps.some(Ae=>ue.has(Ae))&&(j=He())}}$(z),g(),B&&A?.(c)}function ke(){let y=c==="exam"?j.steps.find(z=>!Object.hasOwn(j.answers,z)):j.steps[j.steps.indexOf(j.current)+1];y?j.current=y:j.complete=!0,ge(),$("h4[tabindex]")}function $e(y){if(!j||j.complete)return;let z=v.get(j.current),B=z.options[y];!B||Object.hasOwn(j.answers,z.id)||(j.answers[z.id]=B.value,c==="exam"?(j.steps.every(ce=>Object.hasOwn(j.answers,ce))&&Se(j.steps),ke()):(Se([z.id]),ge(),$("h5")))}return f.addEventListener("change",y=>{if(y.target.matches("[data-furigana-toggle]"))f.dataset.furigana=y.target.checked?"show":"hide",C.write("furigana",y.target.checked);else if(y.target.matches("[data-practice-select]")){de(),R=Number(y.target.value);for(let z of f.querySelectorAll("[data-practice-paragraph]"))z.toggleAttribute("data-selected",Number(z.dataset.practiceParagraph)===R)}},P),f.addEventListener("click",y=>{let z=y.target.closest("button");z?.hasAttribute("data-practice-answer-option")&&z.getAttribute("aria-disabled")!=="true"&&$e(Number(z.dataset.practiceAnswerOption));let B=z?.dataset.practiceMode;B&&B!==c&&J(B,T?void 0:"h4[tabindex]");let ce=z?.dataset.practiceAction;if(ce==="play"&&V(),ce==="stop"&&de(),ce==="transcript"){let ue=pe.querySelector("input:checked:not(:disabled)")?.value,Ae=[...pe.querySelectorAll(".rp-results details")].map(Te=>Te.open);Y=!Y,$('[data-practice-action="transcript"]');for(let Te of pe.querySelectorAll('input[type="radio"]:not(:disabled)'))Te.checked=Te.value===ue;pe.querySelectorAll(".rp-results details").forEach((Te,K)=>{Te.open=Ae[K]})}if(ce==="flip"&&(h=!h,$('[data-practice-action="flip"]')),(ce==="card-previous"||ce==="card-next")&&(D+=ce==="card-next"?1:-1,h=!1,$('[data-practice-action="flip"]')),ce==="wrong"&&J("wrong","h4[tabindex]"),ce==="restart"&&(j=He(),ge(),$("h4[tabindex]")),ce==="next"&&ke(),b&&(ce==="show-source"||ce==="show-evidence")){let ue=j&&!j.complete?v.get(j.current):null,Ae=z?.hasAttribute("data-evidence-paragraph")?Number(z.dataset.evidenceParagraph):null,Te=ce==="show-evidence"&&ue?ue.question.evidence:Ae;b({targetParagraphIndex:Te,trigger:z});return}let we={"show-source":".rp-source h4","show-task":".rp-assessment > :first-child h4","show-evidence":".rp-evidence-option[data-correct]"}[ce];if(we){let ue=pe.querySelector(we);ue?.focus({preventScroll:!0}),ue?.scrollIntoView({block:"start"})}},P),f.addEventListener("submit",y=>{if(!y.target.matches("[data-practice-answer]"))return;y.preventDefault();let z=y.target.querySelector("input:checked");z&&$e(Number(z.value))},P),J(c),{stop:de,dispose(){de(),S.abort(),f.remove()},openMode:y=>{y===c?g():J(y)},setFurigana:y=>{f.dataset.furigana=y?"show":"hide"},setVocabulary(y){s||(E=Tr(t,y),D=0,h=!1,c==="vocabulary"&&$())}}}function Ia(e,t,a){if(!e)return"";let[,n,r]=/^y(\d)-intermediate-1-l(\d{2})$/.exec(e);return`<a href="${Me(e,"reading")}">${t}<small>第 ${n} 學年 · ${o(a)} · 第 ${Number(r)} 課</small></a>`}function Mr({title:e,titleTokens:t}){return t?.length?t.map(a=>typeof a=="string"?o(a):`<ruby>${o(a.text)}<rt>${o(Et(a.reading))}</rt></ruby>`).join(""):o(e)}function Cr(e,t,a){let n=e.querySelector("#intermediate-reader-entry");if(n?.dataset.lessonKey===t.key)return n.dataset.view=a,n;n&&qa(n);let{key:r,year:s,course:i,lesson:l,title:b,pages:u,recording:A,previousKey:T,nextKey:L}=t,v=It(r),E=e.ownerDocument.createElement("section");return E.id="intermediate-reader-entry",E.dataset.lessonKey=r,E.dataset.view=a,E.dataset.readerModeState="original",E.dataset.companionTab="practice",v?(E.dataset.jpy5Pilot="true",E.className="jpy5-pilot-shell",E.innerHTML=`${Zt(t,"reading")}
  <nav data-reader-only data-intermediate-controls class="jpy5-secondary-nav" aria-label="閱讀模式">
    <button type="button" data-reader-mode="original" aria-pressed="true" aria-controls="intermediate-reading-text" disabled>課文</button>
    <details class="jpy5-more-menu" data-jpy5-disclosure data-reader-more>
      <summary>更多練習</summary>
      <div class="jpy5-more-dropdown" data-reader-more-menu role="group" aria-label="更多閱讀練習">
        <button type="button" data-jpy5-practice-mode="questions" aria-pressed="true">課後練習</button>
        <button type="button" data-jpy5-practice-mode="wrong" aria-pressed="false">錯題重溫</button>
        <button type="button" data-jpy5-practice-mode="evidence" aria-pressed="false">原文找答案</button>
        <button type="button" data-jpy5-practice-mode="vocabulary" aria-pressed="false">單字練習</button>
        <button type="button" data-jpy5-practice-mode="exam" aria-pressed="false">模擬考試</button>
      </div>
    </details>
  </nav>

  <div data-reader-only class="intermediate-content jpy5-reading-workspace">
    <div class="jpy5-reading-stage">
      <div class="jpy5-article-heading">
        <h1 class="official-reader-title" lang="ja" tabindex="-1">${Mr(t)}</h1>
        <div class="jpy5-aids" data-reader-mode-controls role="group" aria-label="閱讀輔助開關">
          <button type="button" data-reader-furigana aria-pressed="true" disabled>假名</button>
          <button type="button" data-reader-translation aria-pressed="false" disabled>全文翻譯</button>
          <button type="button" data-reader-sentences aria-pressed="false" disabled>逐句點讀</button>
        </div>
      </div>
      <p class="intermediate-reader-status" data-audio-loading role="status">正在載入課文…</p>
      <button type="button" class="jpy5-secondary-btn" data-reader-retry hidden>重新載入課文</button>
      <button type="button" class="jpy5-primary-btn" data-reader-sign-in hidden>用 Google 登入</button>
      <article id="intermediate-reading-text" class="reader-body" lang="ja" aria-label="${o(b)}" hidden></article>
    </div>

    <aside class="jpy5-reading-companion" aria-label="閱讀練習">
      <div id="intermediate-reading-practice" data-intermediate-practice hidden></div>
    </aside>
  </div>

  <footer data-reader-only class="jpy5-bottom-footer">
    <details class="jpy5-source-remarks">
      <summary>資料來源與離線副本</summary>
      <p>大家的日本語 ${o(i)}，第 ${l} 課，印刷第 ${u.map(f=>f.printedPage).join("、")} 頁。${A?.url?"課本原聲由天天日文提供。":""}</p>
      <div data-intermediate-source></div>
    </details>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${Ia(T,"← 上一課",i)}${Ia(L,"下一課 →",i)}
    </nav>
  </footer>

  <div id="intermediate-audio-entry" class="intermediate-audio-dock jpy5-audio-dock"${A?.url?"":" hidden"}>
    <div class="intermediate-player"></div>
    <div class="audio-dock-bar" data-reader-only>
      <button type="button" class="dock-play-btn" data-dock-play aria-label="播放或暫停課本原聲">▶</button>
      <div class="dock-center">
        <div class="dock-meta">
          <span class="dock-label" data-dock-label>課本原聲</span>
          <span class="dock-time" data-dock-time>0:00 / 0:00</span>
        </div>
        <div class="dock-track" data-dock-track role="slider" tabindex="0" aria-label="朗讀進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="dock-fill" data-dock-fill></div>
        </div>
      </div>
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">
        <option value="0.25">0.25×</option>
        <option value="0.5">0.5×</option>
        <option value="0.75">0.75×</option>
        <option value="1" selected>1×</option>
        <option value="1.25">1.25×</option>
        <option value="1.5">1.5×</option>
        <option value="1.75">1.75×</option>
        <option value="2">2×</option>
      </select>
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">${Aa}<span>句</span></button>
    </div>
    <p data-audio-status role="status"></p>
  </div>`,e.querySelector("#lesson-route-content").before(E),E):(E.innerHTML=`<header class="intermediate-header" data-reader-only>
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${nt(s,r)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="intermediate-lesson-menu">
            <span>第 ${l} 課 · ${o(b)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="intermediate-lesson-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${s} 學年 · ${o(i)}</p>
            ${pt.map(f=>`<a href="${Me(f.key,"reading")}"${f.key===r?' aria-current="page"':""}>
              <span>第 ${f.lesson} 課 · ${o(f.title)}</span>${f.key===r?"<small>目前</small>":""}
            </a>`).join("")}
          </div>
        </div>
      </div>
      <div class="intermediate-nav-right">
        <div data-reader-display-group>
          <button type="button" class="intermediate-aa-btn" data-reader-display aria-expanded="false" aria-controls="intermediate-display-settings" title="字體與外觀">Aa</button>
          <div id="intermediate-display-settings" data-reader-display-settings role="group" aria-label="字體與外觀設定" hidden>
            <span class="display-setting-label">正文字體</span>
            <div class="display-size-row">
              <button type="button" data-reader-smaller aria-label="縮小正文字體" disabled>A−</button>
              <button type="button" data-reader-larger aria-label="放大正文字體" disabled>A＋</button>
            </div>
            <button type="button" class="display-theme-btn" data-reader-theme>切換夜間模式</button>
          </div>
        </div>
        <button type="button" data-intermediate-tools aria-haspopup="dialog" aria-controls="tools-dialog">⚙ 工具</button>
      </div>
    </div>
    <nav data-intermediate-tabs aria-label="本課學習活動">
      ${Object.entries(Xe).map(([f,S])=>`<a href="${Me(r,f)}"${f==="reading"?' aria-current="page"':""}>${S}</a>`).join("")}
    </nav>
  </header>

  <div data-reader-only data-intermediate-controls class="intermediate-mobile-bar">
    <div data-reader-segments role="group" aria-label="課文和練習">
      <button type="button" data-reader-mode="original" aria-pressed="true" aria-controls="intermediate-reading-text" disabled>📖 課文</button>
      <button type="button" data-reader-mode="practice" aria-pressed="false" aria-controls="intermediate-reading-practice" disabled>✏️ 課後練習</button>
    </div>
  </div>

  <div data-reader-only class="intermediate-content intermediate-workspace">
    <div class="intermediate-primary-pane">
      <div class="intermediate-title-block">
        <p class="intermediate-kicker">第 ${s} 學年 · ${o(i)} · 第 ${l} 課</p>
        <h1 class="official-reader-title" lang="ja" tabindex="-1">${Mr(t)}</h1>
      </div>
      <div class="intermediate-quick-pills" data-reader-mode-controls role="group" aria-label="閱讀輔助開關">
        <button type="button" data-reader-furigana aria-pressed="true" disabled>假名</button>
        <button type="button" data-reader-translation aria-pressed="false" disabled>全文翻譯</button>
        <button type="button" data-reader-sentences aria-pressed="false" disabled>逐句點讀</button>
      </div>
      <p class="intermediate-reader-status" data-audio-loading role="status">正在載入課文…</p>
      <button type="button" data-reader-retry hidden>重新載入課文</button>
      <button type="button" class="course-primary" data-reader-sign-in hidden>用 Google 登入</button>
      <article id="intermediate-reading-text" class="reader-body" lang="ja" aria-label="${o(b)}" hidden></article>
      <div class="intermediate-next-cta" data-reader-next-cta hidden>
        <p>讀完課文了嗎？試試課後理解練習鞏固記憶。</p>
        <button type="button" class="course-primary" data-reader-go-practice>完成閱讀 → 開始課後練習</button>
      </div>
      <details class="intermediate-source-features">
        <summary>資料來源與離線副本</summary>
        <p>大家的日本語 ${o(i)}，第 ${l} 課，印刷第 ${u.map(f=>f.printedPage).join("、")} 頁。${A?.url?"課本原聲由天天日文提供。":""}</p>
        <div data-intermediate-source></div>
      </details>
      <nav class="lesson-neighbours" aria-label="按教材次序轉課">
        ${Ia(T,"← 上一課",i)}${Ia(L,"下一課 →",i)}
      </nav>
    </div>

    <aside class="intermediate-companion-pane" aria-label="閱讀練習與雙語對照">
      <div class="companion-tabs" role="tablist" aria-label="輔助視窗分頁">
        <button type="button" data-companion-tab="practice" aria-selected="true">課後練習</button>
        <button type="button" data-companion-tab="bilingual" aria-selected="false">雙語對照</button>
      </div>
      <div id="intermediate-reading-practice" data-intermediate-practice hidden></div>
      <div id="intermediate-bilingual-pane" class="intermediate-bilingual-pane" data-intermediate-bilingual hidden></div>
    </aside>
  </div>

  <div id="intermediate-audio-entry" class="intermediate-audio-dock"${A?.url?"":" hidden"}>
    <div class="intermediate-player"></div>
    <div class="audio-dock-bar" data-reader-only>
      <button type="button" class="dock-play-btn" data-dock-play aria-label="播放或暫停課本原聲">▶</button>
      <div class="dock-center">
        <div class="dock-meta">
          <span class="dock-label" data-dock-label>課本原聲 · 點擊句子或播放全文</span>
          <span class="dock-time" data-dock-time>0:00 / 0:00</span>
        </div>
        <div class="dock-track" data-dock-track role="slider" tabindex="0" aria-label="朗讀進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="dock-fill" data-dock-fill></div>
        </div>
      </div>
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">
        <option value="0.25">0.25×</option>
        <option value="0.5">0.5×</option>
        <option value="0.75">0.75×</option>
        <option value="1" selected>1×</option>
        <option value="1.25">1.25×</option>
        <option value="1.5">1.5×</option>
        <option value="1.75">1.75×</option>
        <option value="2">2×</option>
      </select>
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">🔁 句</button>
    </div>
    <p data-audio-status role="status"></p>
  </div>`,e.querySelector("#lesson-route-content").before(E),E)}function Rr(e,t,a="metadata"){let n=e.querySelector("#intermediate-audio-entry"),r=n.querySelector("[data-audio-status]"),s=n.querySelector("audio");return s||(s=n.ownerDocument.createElement("audio"),s.controls=!0,s.setAttribute("aria-label","課本原聲"),s.textContent="此瀏覽器未支援音訊播放。",s.onerror=()=>{r.textContent="暫時播唔到原聲，請檢查連線後重試。"},s.onplaying=()=>{r.textContent=""},n.querySelector(".intermediate-player").append(s)),s.preload=a,t&&s.getAttribute("src")!==t&&(r.textContent="",s.setAttribute("src",t)),s}function qa(e){let t=e.querySelector("audio");t&&(t.pause(),t.onerror=null,t.onplaying=null,t.removeAttribute("src"),t.load()),e.remove()}async function Pr(e,t){let a=new AbortController,n=()=>a.abort();t?.aborted&&n(),t?.addEventListener("abort",n,{once:!0});let r=setTimeout(n,12e3);try{let s=await fetch(e,{cache:"no-cache",mode:"cors",credentials:"omit",signal:a.signal});return s.ok?await s.json():null}finally{clearTimeout(r),t?.removeEventListener("abort",n)}}var Ai=new Set(["questions","wrong"]),Ti=new Set(["questions","wrong","evidence","vocabulary","exam"]),zr="jp-study-intermediate-reader-text-size-v1",Nr="jp-study-intermediate-reader-shadowing-v1";function Hr(e,t){try{return localStorage.getItem(e)??localStorage.getItem(t)}catch{return null}}function vn(e,t,a){if(!e?.translations||!Array.isArray(e.questions))return null;let n=t.flatMap(({study:r,blocks:s})=>s.map((i,l)=>{let b=r?.blocks[l],u=i.speaker?`${i.speaker}：`:"",A=b?[...u?[...b.speakerTokens||[i.speaker],"："]:[],...b.sentences.flatMap(T=>T.tokens)].map(T=>typeof T=="string"?T:{...T,reading:Et(T.reading)}):void 0;return{id:i.id,ja:u+i.text,zh:e.translations[i.id],tokens:A}}));return Mt({key:a.key,title:e.title,titleTokens:e.titleTokens,guide:e.guide,paragraphs:n,questions:e.questions.map((r,s)=>({...r,id:`textbook-reading-${s+1}`,evidence:n.findIndex(i=>i.id===r.evidence)}))},a.key)}function Li(e,t){if(e?.version!==1)return null;let a=Array.isArray(e.pages)?e.pages:[e];if(a.length!==t.pages.length)return null;let n=[];for(let[r,s]of t.pages.entries()){let i=a[r],l=Nt(i?.reader,s);if(!l)return null;let b=Yt(i.study,s,l);n.push({...s,blocks:l,study:b})}return{pages:n,activities:e}}function Ii(e,t,a,n){let r=d=>e.querySelector(d),s=r("#intermediate-audio-entry"),i=r(".reader-body"),l=r("[data-intermediate-practice]"),b=r(".intermediate-reader-status"),u=r("[data-reader-retry]"),A=r("[data-reader-sign-in]"),T=r("[data-reader-display]"),L=r("[data-reader-display-group]"),v=r("[data-reader-display-settings]"),E=r("[data-reader-theme]"),f=r("[data-lesson-picker]"),S=r("[data-lesson-picker-group]"),P=r("[data-lesson-picker-menu]"),Q=r("[data-reader-translation]"),O=r("[data-reader-furigana]"),C=r("[data-reader-sentences]"),ae=[...e.querySelectorAll("[data-reader-mode]")],M=[...e.querySelectorAll("[data-companion-tab]")],ne=r("[data-intermediate-bilingual]"),oe=r("[data-reader-next-cta]"),c=r("[data-reader-go-practice]"),R=r("[data-dock-play]"),Y=r("[data-dock-label]"),D=r("[data-dock-time]"),h=r("[data-dock-track]"),I=r("[data-dock-fill]"),j=r("[data-dock-speed]"),_=r("[data-dock-loop]"),m=r("[data-intermediate-controls]"),k=r(".intermediate-content"),pe=r("[data-reader-smaller]"),se=r("[data-reader-larger]"),de=It(t.key),V=r("[data-reader-more]"),Ce=[...e.querySelectorAll("[data-jpy5-practice-mode]")],Se=window.matchMedia("(min-width: 960px)"),He=new AbortController,ge=(d,N,ee)=>d?.addEventListener(N,ee,{signal:He.signal}),re=!a.local&&!t.publicReader,Ee=Vt,Ie=[.25,.5,.75,1,1.25,1.5,1.75,2],ve=a.getAccountId(),Z,Re=!1,be,Pe,Ne=[],x=new Set,w=!1,g="practice",$,J,ke,$e,y,z="original",B,ce="questions",we=0,ue=!1,Ae=!1,Te,K=Hr(Nr,"jp-study-lesson5-shadowing-v1")!=="off",U=Number(Hr(zr,"jp-study-lesson5-text-size-v1")),fe=U>=.95&&U<=1.9?U:1.15,Ke=de?Er(e,He.signal):null,q=de?qt(e,{signal:He.signal,initialSize:fe,onSizeChange:d=>{fe=d}}):null;function F(){return Z?.paragraphs?.length?Z.paragraphs.map((d,N)=>{let ee=Array.isArray(d.tokens)?d.tokens.map(ye=>typeof ye=="string"?o(ye):`<ruby>${o(ye.text)}<rt>${o(ye.reading)}</rt></ruby>`).join(""):o(d.ja);return`<article class="jpy5-preview-paragraph" data-preview-paragraph="${N}">
        <span class="jpy5-preview-num">${Ee[N]||`第 ${N+1} 段`}</span>
        <p lang="ja">${ee}</p>
      </article>`}).join(""):""}function he(){if(de){for(let d of Ce)d.setAttribute("aria-pressed",String(d.dataset.jpy5PracticeMode===ce));V&&V.classList.toggle("is-active",z==="practice")}}function le(d){if(!Number.isFinite(d)||d<0)return"0:00";let N=Math.floor(d/60),ee=Math.floor(d%60).toString().padStart(2,"0");return`${N}:${ee}`}function W(d){if(!d)return;let N=Number.isFinite(d.duration)&&d.duration>0?d.duration:t.recording?.duration||0,ee=Number.isFinite(d.currentTime)?d.currentTime:0,ye=N>0?Math.min(100,Math.max(0,ee/N*100)):0;if(R&&(R.textContent=d.paused?"▶":"⏸"),D&&(D.textContent=`${le(ee)} / ${le(N)}`),I&&(I.style.width=`${ye}%`),h&&h.setAttribute("aria-valuenow",String(Math.round(ye))),j){let Le=Number(d.playbackRate||1);Ie.includes(Le)&&(j.value=String(Le))}}function te(){if(!E)return;let d=document.documentElement.dataset.theme==="dark";E.textContent=d?"切換紙張模式":"切換夜間模式"}function je(){return t.recording?.url?(J??(J=(async()=>{let d=a.local&&await a.getAudio(t,He.signal).catch(()=>null);if(He.signal.aborted)return null;let N=d?.source,ee=N||t.recording.url,ye=Rr(e,ee,a.local&&!N?"none":"metadata");a.applyRate(s,ye),$=ye;for(let Le of["play","pause","ended","timeupdate","loadedmetadata","ratechange"])ge(ye,Le,()=>W(ye));return W(ye),{audio:ye,matchesRecording:!N||!!d?.matchesRecording}})().catch(()=>null)),J):null}function ie(d){T?.setAttribute("aria-expanded",String(d)),v&&(v.hidden=!d),d&&te()}function De(d){f?.setAttribute("aria-expanded",String(d)),P&&(P.hidden=!d)}function xe(){Z&&(be?be.openMode(ce):be=Ct(l,Z,{official:!0,embedded:!0,jpy5Pilot:de,mode:ce,vocabulary:a.getVocabulary(t.key),accountId:ve,furigana:O.getAttribute("aria-pressed")==="true",onOpenSourcePreview:de?({targetParagraphIndex:d,trigger:N})=>{Ke?.open({paragraphsHtml:F(),targetParagraphIndex:d,furigana:O.getAttribute("aria-pressed")==="true",trigger:N})}:void 0,onModeChange:d=>{ce=d,he()}}),he())}function Ye(d){g=d==="bilingual"?"bilingual":"practice",e.dataset.companionTab=g;for(let Le of M)Le.setAttribute("aria-selected",String(Le.dataset.companionTab===g));let N=Se.matches,ee=Re&&!!Z&&(N?g==="practice":z==="practice"),ye=Re&&N&&g==="bilingual";l.hidden=!ee,ne&&(ne.hidden=!ye),ee&&xe()}function Ve(d){let N=d==="practice"&&!!Z,ee=Se.matches;z=N?"practice":"original",e.dataset.readerModeState=z,i.hidden=!Re||!ee&&N,oe&&(oe.hidden=!Re||!Z||ee||N);for(let ye of ae)ye.setAttribute("aria-pressed",String(ye.dataset.readerMode===z));T&&(T.disabled=!Re),he(),!N&&!ee&&be?.stop(),N&&!ee&&(Pe?.stop(),g="practice"),Ye(g)}function G(){Q.setAttribute("aria-pressed",String(ue&&!Q.disabled));for(let d of Ne){let N=ue||x.has(d.blockId);d.line.hidden=!N,d.peekBtn&&d.peekBtn.setAttribute("aria-pressed",String(N))}}function ze(d){ue=d,d||x.clear(),G()}function _e(){let d=m.getBoundingClientRect().bottom,N=[...i.querySelectorAll(".reader-block > p:not(.reader-translation)")].find(ye=>ye.getBoundingClientRect().bottom>d),ee=N?.getBoundingClientRect().top;if(ze(!ue),N){let ye=N.getBoundingClientRect().top-ee;ye&&window.scrollBy({top:ye,behavior:"instant"})}}function qe(d){if(de){q?.setSize(fe+d,!!d);return}if(fe=Math.min(1.9,Math.max(.95,Math.round((fe+d)*100)/100)),e.style.setProperty("--intermediate-text-size",`${fe}rem`),pe.disabled=fe<=.95,se.disabled=fe>=1.9,d)try{localStorage.setItem(zr,String(fe))}catch{}}function Qe(d){if(ie(!1),q?.closeMenus(),d===z)return;if(de&&!Se.matches){z==="original"&&d==="practice"&&(we=window.scrollY),Ve(d),d==="original"?window.scrollTo({top:we,behavior:"instant"}):k.getBoundingClientRect().top<0&&k.scrollIntoView({block:"start"});return}let N=k.getBoundingClientRect().top<m.getBoundingClientRect().bottom-1;Ve(d),N&&k.scrollIntoView({block:"start"})}function it({pages:d,activities:N},ee){let ye=d.flatMap(Be=>Be.blocks);Z=vn(N,d,t);let Le=d.some(Be=>Be.study)||!!r(".official-reader-title rt");if(Le){let Be=d.flatMap(Ue=>Ue.study?.blocks||Ue.blocks);Ea(e,{blocks:Be},{toggle:O,signal:ee,onFuriganaChange:Ue=>{be?.setFurigana(Ue),Ke?.setFurigana(Ue)}})}else xa(e,ye);let Ge=[...i.querySelectorAll("[data-block-id]")],bt=0;for(let Be of d)Ge[bt].dataset.readingPosition=`p-${Be.page}`,bt+=Be.blocks.length;if(x.clear(),Ne=Ge.flatMap((Be,Ue)=>{let Je=Be.dataset.blockId,mt=document.createElement("div");mt.className="reader-block-head";let Xt=document.createElement("span");Xt.className="reader-block-badge",Xt.textContent=Ee[Ue]||`第 ${Ue+1} 段`;let ea=document.createElement("div");ea.className="reader-block-actions",mt.append(Xt,ea),Be.prepend(mt);let $a=N?.translations?.[Je];if(typeof $a!="string"||!$a.trim())return[];let Lt=document.createElement("button");Lt.type="button",Lt.className="paragraph-peek-button",Lt.textContent="譯",Lt.setAttribute("aria-pressed","false"),Lt.setAttribute("aria-label",`顯示或隱藏第 ${Ue+1} 段繁中翻譯`),ge(Lt,"click",()=>{if(ue){ue=!1;for(let or of Ne)or.blockId!==Je&&x.add(or.blockId)}else x.has(Je)?x.delete(Je):x.add(Je);G()}),ea.append(Lt);let ta=document.createElement("p");return ta.className="reader-translation",ta.lang="zh-Hant",ta.textContent=$a,Be.append(ta),[{blockId:Je,index:Ue,text:$a,line:ta,peekBtn:Lt}]}),ne)if(ne.replaceChildren(),Ne.length)for(let Be of Ne){let Ue=document.createElement("article");Ue.className="bilingual-card";let Je=document.createElement("h3");Je.textContent=`第 ${Ee[Be.index]||Be.index+1} 段翻譯`;let mt=document.createElement("p");mt.lang="zh-Hant",mt.textContent=Be.text,Ue.append(Je,mt),ne.append(Ue)}else{let Be=document.createElement("p");Be.className="bilingual-empty",Be.textContent="本課暫未提供逐段繁體中文翻譯。",ne.append(Be)}Re=!0;for(let Be of ae)Be.disabled=Be.dataset.readerMode==="practice"&&!Z;Q.disabled=!Ne.length,O.disabled=!Le,qe(0),ze(ue),Ve(B?"practice":z),b.textContent="",u.hidden=!0}async function et(d,N){let ee=t.recording?.paragraphAudio,ye=d.flatMap(Je=>Je.blocks),Le=d.every(Je=>Je.study)&&{blocks:d.flatMap(Je=>Je.study.blocks)},Ge=d.flatMap(Je=>Je.ranges||[]),[bt,Be,Ue]=await Promise.all([je(),ee?yn(ye,ee.ranges,ee.textHash).catch(()=>[]):[],ee&&Le?jr(ee,Le).catch(()=>[]):[]]);N.aborted||!bt?.matchesRecording||!Be.length&&!Ue.length&&!Ge.length||(Pe=La(i,Be.length?Be:Ge,"",a.getRate,Ue,{sharedAudio:bt.audio,shouldLoopSentence:()=>w,onActiveChange:Je=>{if(!Y)return;let mt=de?"課本原聲":"課本原聲 · 點擊句子或播放全文";Je?Je.label?Y.textContent=`正在朗讀第 ${Ee[Je.index]||Je.index+1} 段`:Y.textContent=`逐句點讀 · 第 ${(Je.sentenceIndex??0)+1} 句${w?"（重播中）":""}`:Y.textContent=mt}}),C.disabled=!Ue.length,C.setAttribute("aria-pressed",String(K&&!!Ue.length)),Pe.showSentenceControls(K,{keepParagraphs:!0}))}function jt(){if(ke)return ke;let d=new AbortController;$e=d;let{signal:N}=d,ee=n;return n=void 0,ee&&N.addEventListener("abort",ee.cancel,{once:!0}),b.textContent="正在載入課文…",u.hidden=!0,A.hidden=!0,ke=(async()=>{try{if(re&&!ve){b.textContent=a.signIn?"用你的 Google 帳戶登入即可閱讀全文。":"網站文字版需連線並登入。",A.hidden=!a.signIn;return}let Le=!a.local&&t.publicReader?Li(await(ee?.promise||Pr(t.publicReader,N)),t):await a.loadReader?.(t,N);if(N.aborted)return;let Ge=Le?.pages?.filter(bt=>bt.blocks?.length);if(!Ge?.length){if(re){b.textContent="目前登入嘅帳戶未有本課文字版。";return}throw new Error("Missing reader")}it({pages:Ge,activities:Le.activities},N),await et(Ge,N).catch(()=>{})}catch{if(N.aborted)return;b.textContent="暫時未能載入課文，請重試。",u.hidden=!1,ke=void 0}finally{ee&&N.removeEventListener("abort",ee.cancel)}})(),ke}function X(){ie(!1),De(!1),q?.closeMenus(),Ke?.close(),Pe?.stop(),s.querySelector("audio")?.pause(),be?.stop()}function me(){be?.dispose(),l.replaceChildren(),be=void 0}function Fe(){let d=a.getAccountId();if(d!==ve){if(ve=d,ie(!1),me(),re){$e?.abort(),ke=void 0,Pe?.dispose(),Pe=void 0,Z=void 0,Ne=[],Re=!1,i.replaceChildren();for(let N of[...ae,O,C,Q])N.disabled=!0;C.setAttribute("aria-pressed","false")}Ve(z),e.dataset.view==="reading"&&re&&jt()}}ge(u,"click",()=>void jt()),ge(A,"click",async()=>{A.disabled=!0;let d=ve;try{await a.signIn()}catch(N){!He.signal.aborted&&d===ve&&(b.textContent=N.message)}finally{A.disabled=!1}});for(let d of ae)ge(d,"click",()=>Qe(d.dataset.readerMode));for(let d of Ce)ge(d,"click",()=>{ce=d.dataset.jpy5PracticeMode||"questions",V&&(V.open=!1),xe(),Se.matches?(he(),l.scrollIntoView({block:"nearest"})):Qe("practice")});for(let d of M)ge(d,"click",()=>Ye(d.dataset.companionTab));if(ge(c,"click",()=>Qe("practice")),de||(ge(T,"click",()=>{De(!1),ie(v.hidden)}),ge(f,"click",()=>{ie(!1),De(P.hidden)}),ge(E,"click",()=>{document.getElementById("theme-toggle")?.click(),te()})),ge(Q,"click",_e),ge(Se,"change",()=>{Re&&Ve(z)}),ge(R,"click",async()=>{let N=(await je())?.audio||$;N&&(Pe?.release?.(),N.paused?N.play().catch(()=>{}):N.pause())}),ge(j,"change",async()=>{let N=(await je())?.audio||$;if(!N)return;let ee=Number(j.value)||1;N.defaultPlaybackRate=ee,N.playbackRate=ee;for(let Le of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])Le in N&&(N[Le]=!0);let ye=s.querySelector(".narration-rate select");ye&&(ye.value=String(ee),ye.dispatchEvent(new Event("change"))),W(N)}),ge(_,"click",()=>{w=!w,_.setAttribute("aria-pressed",String(w))}),ge(h,"click",async d=>{let ee=(await je())?.audio||$;if(!ee)return;Pe?.release?.();let ye=Number.isFinite(ee.duration)&&ee.duration>0?ee.duration:t.recording?.duration||0;if(!ye)return;let Le=h.getBoundingClientRect(),Ge=Math.min(1,Math.max(0,(d.clientX-Le.left)/Le.width));ee.currentTime=Ge*ye,W(ee)}),!de){let d=function(N){v&&!v.hidden&&!L.contains(N.target)&&ie(!1),P&&!P.hidden&&!S.contains(N.target)&&De(!1)};ge(document,"click",d),ge(document,"focusin",d),ge(document,"keydown",N=>{N.key==="Escape"&&(v&&!v.hidden?(N.preventDefault(),ie(!1),T.focus({preventScroll:!0})):P&&!P.hidden&&(N.preventDefault(),De(!1),f.focus({preventScroll:!0})))}),ge(pe,"click",()=>qe(-.15)),ge(se,"click",()=>qe(.15))}return ge(C,"click",()=>{K=!K;try{localStorage.setItem(Nr,K?"on":"off")}catch{}C.setAttribute("aria-pressed",String(K)),Pe?.showSentenceControls(K,{keepParagraphs:!0})}),{root:e,metadata:t,stop:X,refreshAccount:Fe,show(d){let N=e.dataset.view!==d.module;return(N||y!==location.hash)&&(ie(!1),De(!1)),N&&(Pe?.stop(),be?.stop()),e.dataset.view=d.module,d.module==="listening"?je():(Ae||(Ae=!0,Te=a.mountSourceDetails?.(r("[data-intermediate-source]"),t)),je(),(N||y!==location.hash)&&(B=(de?Ti:Ai).has(d.mode)?d.mode:void 0,B&&(ce=B),ze(d.mode==="translation"),Ve(B?"practice":"original")),y=location.hash,jt())},updateVocabulary(){let d=a.getVocabulary(t.key);be?.setVocabulary(d)},dispose(){X(),He.abort(),$e?.abort(),n?.cancel(),me(),Pe?.dispose(),Te?.(),qa(e)}}}function Br({local:e,loadReader:t,getAudio:a,applyRate:n,getRate:r,getAccountId:s,signIn:i,mountSourceDetails:l}){let b=document.querySelector("#lesson-view"),u=window.intermediateReaderStartup?.claim(),A,T=!1,L=()=>[],v,E={local:e,loadReader:t,getAudio:a,applyRate:n,getRate:r,getAccountId:s,signIn:i,mountSourceDetails:l,getVocabulary:Q=>L(Q),getReading:Q=>v?.(Q)};function f(Q){let O=wt(Q)&&gt(Q.key);if(A&&A.metadata!==O&&(A.dispose(),A=void 0),u&&u.key!==O?.key&&(u.cancel(),u=void 0),!O){let C=b.querySelector("#intermediate-reader-entry");C&&qa(C);return}if(!A){let C=Cr(b,O,Q.module);A=Ii(C,O,E,u),u=void 0}return A.show(Q)}function S(){if(T)return;let Q=ht(location.hash),O=wt(Q),C=!!b.querySelector("#intermediate-reader-entry");f(Q),!(!O&&!C)&&(b.classList.toggle("active",!!O),document.querySelector("#courses-view").classList.toggle("active",!O),O||delete document.documentElement.dataset.intermediateFirstPaint)}let P=()=>A?.refreshAccount();return window.addEventListener("jp-study-account-changed",P),window.addEventListener("hashchange",S),window.addEventListener("pagehide",()=>{!T&&!e&&A&&!A.metadata.publicReader?(A.dispose(),A=void 0):A?.stop()}),window.addEventListener("pageshow",Q=>{Q.persisted&&S()}),S(),{get root(){return A?.root||null},get documentTitle(){return A?.root.querySelector("h1")},show:f,stop:()=>A?.stop(),refreshAccount:P,useCourse({vocabulary:Q,getReading:O,loadReader:C}){T=!0,window.removeEventListener("hashchange",S),L=typeof Q=="function"?Q:()=>Q||[],v=O,C&&(E.loadReader=C),A?.updateVocabulary()}}}var kn=Object.freeze({"y1-beginner-1-l01":{v:31,g:7,s:"NはNです／NのN",title:"初めまして"},"y1-beginner-1-l02":{v:48,g:6,s:"これ・それ・あれ／この・その・あの",title:"これから お世話に なります"},"y1-beginner-1-l03":{v:44,g:4,s:"ここ/そこ/あそこ",title:"これを ください"},"y1-beginner-1-l04":{v:53,g:6,s:"名詞句 ＶＳ 動詞句",title:"そちらは 何時までですか"},"y1-beginner-1-l05":{v:60,g:7,s:"[場所]へ行きます/来ます/帰ります",title:"この 電車は 甲子園へ 行きますか"},"y1-beginner-1-l06":{v:51,g:7,s:"[目的語]をＶます",title:"いっしょに 行きませんか"},"y1-beginner-1-l07":{v:45,g:5,s:"[道具]でＶます",title:"いらっしゃい"},"y1-beginner-1-l08":{v:56,g:7,s:"形容詞文",title:"そろそろ 失礼します"},"y1-beginner-1-l09":{v:54,g:6,s:"Ｎが好きです/嫌いです",title:"残念ですが"},"y1-beginner-1-l10":{v:47,g:6,s:"[場所]にＮがあります/います",title:"ナンプラー、ありますか"},"y1-beginner-1-l11":{v:61,g:5,s:"Ｎが/を[助数詞]Ｖ",title:"これを お願いします"},"y1-beginner-1-l12":{v:49,g:4,s:"形容詞文と名詞文の過去時制",title:"祇園祭は どうでしたか"},"y1-beginner-1-l13":{v:31,g:5,s:"Ｎが欲しいです",title:"別々に お願いします"},"y1-beginner-1-l14":{v:45,g:5,s:"動詞の分類",title:"みどり町まで お願いします"},"y1-beginner-1-l15":{v:22,g:4,s:"Vて形＋います",title:"ご家族は？"},"y1-beginner-1-l16":{v:51,g:6,s:"Vて、Vて、それから～",title:"使い方を 教えて ください"},"y1-beginner-1-l17":{v:35,g:5,s:"動詞の｢ない形｣",title:"どう しましたか"},"y1-beginner-1-l18":{v:27,g:6,s:"動詞の｢辞書形｣",title:"趣味は 何ですか"},"y1-beginner-1-l19":{v:24,g:4,s:"動詞の｢た形｣",title:"ダイエットは あしたから します"},"y1-beginner-1-l20":{v:22,g:1,s:"丁寧形 ＶＳ 普通形",title:"いっしょに 行かない？"},"y2-beginner-1-l21":{v:50,g:4,s:"普通形＋と思います",title:"わたしも そう 思います"},"y2-beginner-1-l22":{v:30,g:4,s:"名詞修飾",title:"どんな 部屋を お探しですか"},"y2-beginner-1-l23":{v:25,g:4,s:"～とき、～",title:"どうやって 行きますか"},"y2-beginner-1-l24":{v:18,g:2,s:"授受動詞：物の授受",title:"手伝いに 行きましょうか"},"y2-beginner-1-l25":{v:15,g:3,s:"～たら（條件）／～ても・～でも（讓步）",title:"いろいろ お世話に なりました"},"y2-beginner-2-l26":{v:46,g:3,s:"～んです",title:"ごみは どこに 出したら いいですか"},"y2-beginner-2-l27":{v:44,g:6,s:"可能動詞の作り方",title:"何でも 作れるんですね"},"y2-beginner-2-l28":{v:53,g:3,s:"Vます形去ます＋ながら",title:"出張も 多いし、試験も あるし……"},"y2-beginner-2-l29":{v:48,g:5,s:"自動詞 ＶＳ 他動詞",title:"忘れ物を して しまったんです"},"y2-beginner-2-l30":{v:48,g:4,s:"他動詞て形＋あります",title:"非常袋を 準備して おかないと"},"y2-beginner-2-l31":{v:39,g:6,s:"動詞の｢意向形｣",title:"料理を 習おうと 思って います"},"y2-beginner-2-l32":{v:55,g:6,s:"Vた／Vない＋ほうがいいです",title:"無理を しない ほうが いいですよ"},"y2-beginner-2-l33":{v:50,g:6,s:"動詞の｢命令形｣と｢禁止形｣",title:"これは どういう 意味ですか"},"y2-beginner-2-l34":{v:50,g:4,s:"Vた／Nの＋とおりに",title:"わたしが した とおりに、して ください"},"y2-beginner-2-l35":{v:49,g:5,s:"｢条件形｣の作り方",title:"どこか いい 所、ありませんか"},"y2-beginner-2-l36":{v:39,g:5,s:"V辭書形／Vない＋ように",title:"毎日 運動するように して います"},"y2-beginner-2-l37":{v:60,g:5,s:"受身動詞",title:"金閣寺は 14世紀に 建てられました"},"y2-beginner-2-l38":{v:57,g:2,s:"名詞化的｢の｣",title:"片づけるのが 好きなんです"},"y2-beginner-2-l39":{v:48,g:3,s:"～て／～で（原因）",title:"遅れて、すみません"},"y2-beginner-2-l40":{v:61,g:5,s:"～か／～かどうか",title:"友達が できたか どうか、心配です"},"y3-beginner-2-l41":{v:58,g:4,s:"授受動詞：物の授受",title:"ご結婚 おめでとう ございます"},"y3-beginner-2-l42":{v:53,g:3,s:"～ために、Ｖ2",title:"ボーナスは 何に 使いますか"},"y3-beginner-2-l43":{v:25,g:3,s:"～そうです（看起來／快要）",title:"毎日 楽しそうです"},"y3-beginner-2-l44":{v:43,g:4,s:"～すぎます",title:"この 写真みたいに して ください"},"y3-beginner-2-l45":{v:28,g:2,s:"～場合は、～",title:"コースを まちがえた 場合は、どう したら いいですか"},"y3-beginner-2-l46":{v:32,g:3,s:"～ところです",title:"先週 直して もらった ばかりなのに、また……"},"y3-beginner-2-l47":{v:34,g:3,s:"～そうです（聽說）",title:"婚約したそうです"},"y3-beginner-2-l48":{v:22,g:4,s:"使役動詞",title:"休ませて いただけませんか"},"y3-beginner-2-l49":{v:34,g:5,s:"敬語・尊敬語",title:"よろしく お伝え ください"},"y3-beginner-2-l50":{v:33,g:2,s:"謙譲語 I・II",title:"心から 感謝いたします"},"y3-intermediate-1-l01":{v:98,g:9,s:"畳"},"y3-intermediate-1-l02":{v:78,g:6,s:"外来語"},"y3-intermediate-1-l03":{v:78,g:6,s:"時間よ、止まれ！"},"y3-intermediate-1-l04":{v:93,g:10,s:"電話嫌い"},"y4-intermediate-1-l05":{v:71,g:9},"y4-intermediate-1-l06":{v:84,g:7},"y4-intermediate-1-l07":{v:76,g:8},"y4-intermediate-1-l08":{v:75,g:7},"y4-intermediate-1-l09":{v:99,g:6},"y4-intermediate-1-l10":{v:76,g:9},"y4-intermediate-1-l11":{v:113,g:9},"y4-intermediate-1-l12":{v:78,g:9}});var Vr="jp-study-y13-vocab-view-v1",qi=Object.freeze({"y3-intermediate-1-l01":"畳","y3-intermediate-1-l02":"外来語","y3-intermediate-1-l03":"時間よ、止まれ！","y3-intermediate-1-l04":"電話嫌い"}),Mi=Object.freeze({"y3-intermediate-1-l01":{key:"y3-intermediate-1-l01",year:3,course:"中級 I",lesson:1,title:"畳",previousKey:"y3-beginner-2-l50",nextKey:"y3-intermediate-1-l02",listening:{title:"お願いがあるんですが",titleTokens:["お",{text:"願",reading:"ねが"},"いがあるんですが"],goal:"理由を言って頼む、もう一度頼む、お礼を言う",url:"https://ttrw.jp/static/sound/sound202406111718092665.mp3",trackLabel:"MP3 1",publicListening:"https://japanese-study-sync-readers.web.app/lesson-01-listening.json"}},"y3-intermediate-1-l02":{key:"y3-intermediate-1-l02",year:3,course:"中級 I",lesson:2,title:"外来語",previousKey:"y3-intermediate-1-l01",nextKey:"y3-intermediate-1-l03",listening:{title:"何のことですか",titleTokens:[{text:"何",reading:"なん"},"のことですか"],goal:"わからないことばの意味を質問する、対処法を確かめる",url:"https://ttrw.jp/static/sound/sound202406111718098329.mp3",trackLabel:"MP3 5",publicListening:"https://japanese-study-sync-readers.web.app/lesson-02-listening.json"}},"y3-intermediate-1-l03":{key:"y3-intermediate-1-l03",year:3,course:"中級 I",lesson:3,title:"時間よ、止まれ！",previousKey:"y3-intermediate-1-l02",nextKey:"y3-intermediate-1-l04",listening:{title:"遅れそうなんです",titleTokens:[{text:"遅",reading:"おく"},"れそうなんです"],goal:"遅れる理由を伝えて謝る、約束の日の変更を頼む",url:"https://ttrw.jp/static/sound/sound202406111718099240.mp3",trackLabel:"MP3 10",publicListening:"https://japanese-study-sync-readers.web.app/lesson-03-listening.json"}},"y3-intermediate-1-l04":{key:"y3-intermediate-1-l04",year:3,course:"中級 I",lesson:4,title:"電話嫌い",previousKey:"y3-intermediate-1-l03",nextKey:"y4-intermediate-1-l05",listening:{title:"伝言、お願いできますか",titleTokens:[{text:"伝言",reading:"でんごん"},"、お",{text:"願",reading:"ねが"},"いできますか"],goal:"電話で伝言を頼む・確認する、留守番電話にメッセージを入れる",url:"https://ttrw.jp/static/sound/sound202406121718175638.mp3",trackLabel:"MP3 14",publicListening:"https://japanese-study-sync-readers.web.app/lesson-04-listening.json"}}}),Zr=e=>Mi[e]||null,Ci=e=>{let t=/^y[123]-beginner-[12]-l(\d{2})$/.exec(e||"");return t?`https://japanese-study-sync-readers.web.app/lesson-${t[1]}-dialogue.json`:""};function Ca(e,t){return`<nav class="y13-dialogue-nav" aria-label="會話與延伸練習">
    ${[["dialogue","課本會話",Me(e.key,"listening")],["reading","延伸閱讀",Me(e.key,"reading")],["practice","原創聆聽",Me(e.key,"listening","practice")]].map(([n,r,s])=>`<a href="${s}"${t===n?' aria-current="page"':""}>${r}</a>`).join("")}
  </nav>`}function Or(e,t){return Array.isArray(e)?e.map(a=>typeof a=="string"?o(a):a&&typeof a=="object"&&typeof a.text=="string"?!t||!a.reading?o(a.text):`<ruby>${o(a.text)}<rt>${o(a.reading)}</rt></ruby>`:"").join(""):""}function Ri(e){return Array.isArray(e)?e.map(t=>typeof t=="string"?t:t?.text||"").join("").replace(/\s+/g,""):""}var $n='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',da=e=>!!(e&&e.schoolYear>=1&&e.schoolYear<=3),lt=e=>!!e?.book?.startsWith("中級");function ca(e){return e&&(kn[e.key]?.title||qi[e.key]||gt(e.key)?.title)||""}function Sn(e,t){if(!e)return"";let a=ca(e),n=`${e.book} 第 ${e.lesson} 課${a?`・${a}`:""}`;return t&&e.schoolYear!==t.schoolYear?`第 ${e.schoolYear} 學年 · ${n}`:n}function Ra(e){return lt(e)?Object.entries(Xe):[["vocabulary","生字"],["grammar","文法"],["listening","會話"],["exercises","練習"]]}function Pi(){try{let e=localStorage.getItem(Vr);if(e==="cards"||e==="list")return e}catch{}return"list"}function zi(e){try{localStorage.setItem(Vr,e)}catch{}}function Bt(e){return String(e||"").replace(/[\s\u3000・、。,.()（）「」『』\[\]]/g,"").trim()}var Ni={"y1-l15-g001":"Vて形＋います","y1-l16-g001":"Vて、Vて、それから～","y2-l28-g001":"Vます形去ます＋ながら","y2-l30-g001":"他動詞て形＋あります","y2-l32-g001":"Vた／Vない＋ほうがいいです","y2-l34-g001":"Vた／Nの＋とおりに","y2-l36-g001":"V辭書形／Vない＋ように","y2-l39-g001":"～て／～で（原因）","y3-l43-g001":"～そうです（看起來／快要）","y3-l47-g001":"～そうです（聽說）","y2-l25-g001":"～たら（條件）","y2-l25-g003":"～ても・～でも（讓步）"};function Dr(e,t){let a=String(e||"").trim(),n=Ni[t];return{shortTitle:n||a,formation:n&&n!==a?a:""}}function Ur(e){return[...e.examples||[],...(e.children||[]).flatMap(Ur)]}var Fr=e=>Bt(typeof e=="string"?e:e.ja||e.text),_r=e=>String(e||"").normalize("NFKC").replace(/\s+/g,"").toLowerCase();function Kr(e,t){let a=String(e||"").trim(),n=String(t||"").trim();if(!a)return{lead:n,detail:""};if(!n)return{lead:a,detail:""};let r=Bt(a),s=Bt(n);return s===r||s.startsWith(r)?{lead:n,detail:""}:r.startsWith(s)?{lead:a,detail:""}:{lead:a,detail:n}}function Hi(e){if(Array.isArray(e.subpatterns)&&e.subpatterns.length)for(let t of e.subpatterns){if(Array.isArray(t.examples)&&t.examples.length)return{example:t.examples[0],fromSubpattern:!0};if(Array.isArray(t.children)){for(let a of t.children)if(Array.isArray(a.examples)&&a.examples.length)return{example:a.examples[0],fromSubpattern:!0}}}return Array.isArray(e.examples)&&e.examples.length?{example:e.examples[0],fromSubpattern:!1}:null}function la(e,t=!1){if(!e)return"";if(typeof e=="string")return`<div class="y13-example"><p class="y13-example-ja" lang="ja">${o(e)}</p></div>`;let a=e.ja||e.text||"",n=e.zh||e.meaningZh||"";return`<div class="y13-example">
    ${a?`<p class="y13-example-ja" lang="ja">${o(a)}</p>`:""}
    ${n?`<p class="y13-example-zh"${t?" hidden":""}>${o(n)}</p>`:""}
  </div>`}function wn(e){return e?typeof e=="string"?`<div class="y13-note-box"><p>${o(e)}</p></div>`:Array.isArray(e)&&e.length?`<div class="y13-note-box"><ul>${e.map(t=>`<li>${typeof t=="string"?o(t):ct(t)}</li>`).join("")}</ul></div>`:typeof e=="object"?`<div class="y13-note-box">${ct(e)}</div>`:"":""}function Gr(e,{depth:t=0,openByDefault:a=!1,hideZh:n=!1}={}){let r=[];e.number&&r.push(e.number),e.pattern?r.push(e.pattern):e.title&&r.push(e.title);let s=r.join(" ").trim()||"用法細項",i=Array.isArray(e.examples)?e.examples:[],l=Array.isArray(e.children)?e.children:[],b=l.length>0,u=i.length,A=`
    ${e.explanationZh?`<p class="y13-sub-explain">${o(e.explanationZh)}</p>`:""}
    ${e.meaningZh&&e.meaningZh!==e.explanationZh?`<p class="y13-sub-explain">${o(e.meaningZh)}</p>`:""}
    ${e.notes?wn(e.notes):""}
    ${e.table?`<div class="y13-sub-extra">${ct(e.table)}</div>`:""}
    ${i.length?`<div class="y13-example-list">${i.map(T=>la(T,n)).join("")}</div>`:""}
    ${b?`<div class="y13-sub-children">${l.map(T=>Gr(T,{depth:t+1,openByDefault:!0,hideZh:n})).join("")}</div>`:""}
  `;return t>0?`<div class="y13-child-group">
      <h4 class="y13-child-title" lang="ja">${o(s)}</h4>
      ${A}
    </div>`:`<details class="y13-subpattern"${a?" open":""}>
    <summary>
      <span class="y13-sub-heading" lang="ja">${o(s)}</span>
      ${u?`<span class="y13-sub-count">${u} 例句</span>`:b?`<span class="y13-sub-count">${l.length} 細項</span>`:""}
    </summary>
    <div class="y13-sub-body">${A}</div>
  </details>`}function ua(e,t,a,{title:n,section:r}={}){let s=(t||[]).filter(A=>A.schoolYear===e.schoolYear),i=[...new Set(s.map(A=>A.book))],l=n||ca(e),b=Ra(e),u=A=>{if(a==="reading"&&!lt(A))return Me(A.key,"listening");if(a==="listening"&&!lt(A)){if(r==="reading")return Me(A.key,"reading");if(r==="practice")return Me(A.key,"listening","practice")}return Me(A.key,a)};return`<header class="y13-study-header" data-y13-header>
    <div class="y13-header-top">
      <a class="y13-back-course" href="${nt(e.schoolYear,e.key)}">← 課程</a>
      <details class="y13-lesson-picker" data-jpy5-disclosure>
        <summary aria-label="第 ${e.schoolYear} 學年 ${o(e.book)} 第 ${e.lesson} 課，切換課次">
          <span class="y13-picker-text">
            <span class="y13-picker-meta">第 ${e.schoolYear} 學年 · ${o(e.book)}</span>
            <span class="y13-picker-lesson">第 ${e.lesson} 課${l?`<span lang="ja">・${o(l)}</span>`:""}</span>
          </span>
        </summary>
        <nav class="jpy5-popover y13-lesson-menu" aria-label="切換課次">
          <a class="jpy5-hub-link" href="${nt(e.schoolYear,e.key)}">第 ${e.schoolYear} 學年課程目錄</a>
          ${i.map(A=>{let T=s.filter(L=>L.book===A);return`<p class="y13-menu-book">${o(A)}</p>
              ${T.map(L=>{let v=ca(L);return`<a href="${u(L)}"${L.key===e.key?' aria-current="page"':""}>
                  <span>第 ${L.lesson} 課</span>
                  ${v?`<span lang="ja">${o(v)}</span>`:`<span class="y13-menu-book-sub">${o(L.book)}</span>`}
                </a>`}).join("")}`}).join("")}
        </nav>
      </details>

      <div class="y13-top-actions">
        <details class="jpy5-display" data-jpy5-disclosure data-reader-display-group>
          <summary aria-label="文字大小與顯示設定" title="文字大小">Aa</summary>
          <div class="jpy5-popover jpy5-display-panel" role="group" aria-label="學習頁文字大小">
            <p class="jpy5-panel-label">文字大小</p>
            <div class="jpy5-size-presets">
              <button type="button" data-jpy5-size-preset="1" aria-pressed="false">較小</button>
              <button type="button" data-jpy5-size-preset="1.15" aria-pressed="true">標準</button>
              <button type="button" data-jpy5-size-preset="1.35" aria-pressed="false">較大</button>
            </div>
            <div class="jpy5-size-steppers">
              <button type="button" data-reader-smaller aria-label="縮小正文字體">A−</button>
              <button type="button" data-reader-larger aria-label="放大正文字體">A＋</button>
            </div>
          </div>
        </details>

        <details class="jpy5-utilities" data-jpy5-disclosure>
          <summary aria-label="工具選單">工具</summary>
          <div class="jpy5-popover jpy5-utility-panel">
            <nav class="jpy5-utility-nav" aria-label="網站導覽">
              <a href="#/courses">首頁</a>
              <a href="${nt(e.schoolYear,e.key)}">課程</a>
              <a href="#/review">溫習</a>
              <a href="#/library">查閱</a>
            </nav>
            <label class="jpy5-theme-control">
              <span>主題</span>
              <select data-jpy5-theme-select aria-label="頁面主題">
                <option value="auto">自動</option>
                <option value="light">光亮</option>
                <option value="dark">深色</option>
              </select>
            </label>
            <button type="button" class="jpy5-utility-btn" data-intermediate-tools aria-haspopup="dialog" aria-controls="tools-dialog">帳號同步與離線包</button>
          </div>
        </details>
      </div>
    </div>

    <nav class="y13-primary-switcher" aria-label="本課學習導覽">
      <div class="y13-primary-tabs" data-tab-count="${b.length}">
        ${b.map(([A,T])=>`<a href="${Me(e.key,A)}"${A===a?' class="active" aria-current="page"':""}>${T}</a>`).join("")}
      </div>
    </nav>
  </header>`}function jn(e,{signal:t,onOpenTools:a,onSizeChange:n}={}){return qt(e,{signal:t,initialSize:Ht(1.15),onOpenTools:a,onSizeChange:n})}function Ma(e,t,a,n,r){let s=(i,l)=>{if(!i)return"";let b=n==="reading"&&!lt(i)?"listening":n;return`<a class="y13-neighbour-link" href="${Me(i.key,b,!lt(i)&&r==="practice"?r:null)}">
      <span class="y13-neighbour-dir">${l}</span>
      <span class="y13-neighbour-title">${o(Sn(i,e))}</span>
    </a>`};return!t&&!a?"":`<nav class="y13-neighbours" aria-label="按教材次序轉課">
    ${s(t,"← 上一課")}
    ${s(a,"下一課 →")}
  </nav>`}function Yr(e,t){let a=[...new Set(e.map(i=>i.source?.filename).filter(Boolean))],n=[...new Set(e.map(i=>i.source?.page).filter(i=>i!=null&&i!==""))],r=t?na(t):"unverified",s=t?wa(t):"未核對";return!a.length&&!t?.evidence?"":`<details class="y13-source-disclosure">
    <summary>資料來源與核對狀態</summary>
    <div class="y13-source-body">
      <p><span class="y13-status-pill status-${r}">${o(s)}</span></p>
      ${a.length?`<p>教材檔案：${o(a.join("、"))}${n.length?`（第 ${o(n.join(", "))} 頁）`:""}</p>`:""}
      ${t?.evidence?`<p>${o(t.evidence)}</p>`:""}
    </div>
  </details>`}function Jr(e,{lesson:t,catalog:a,previousLesson:n,nextLesson:r,type:s,records:i=[],references:l=[],itemId:b=null,openReview:u,openTools:A,savePosition:T,speak:L,startLessonExercises:v,localPreview:E,mountListening:f}){let S=new AbortController,{signal:P}=S,Q=t.modules[s],O=e.ownerDocument.createElement("section");O.id="y13-study-entry",O.tabIndex=-1,O.dataset.y13Study="true",O.dataset.lessonKey=t.key,O.dataset.module=s,O.innerHTML=`${ua(t,a,s,{section:b})}
    <div class="y13-main">
      <div class="y13-prose" data-y13-body></div>
      <div class="y13-prose y13-bottom-block" data-y13-bottom></div>
    </div>`,e.replaceChildren(O),jn(O,{signal:P,onOpenTools:A});let C=O.querySelector("[data-y13-body]"),ae=O.querySelector("[data-y13-bottom]"),M=O;if(s==="vocabulary"){let ne=b?"list":Pi(),oe="",c=0,R=!1,Y=()=>{let h=_r(oe),I=h?i.filter(_=>[_.kanji,_.kana,_.meaningZh,_.category].some(m=>_r(m).includes(h))):i,j=`<div class="y13-segmented" role="tablist" aria-label="生字檢視方式">
        <button type="button" role="tab" data-vocab-view="cards" aria-selected="${ne==="cards"}">生字卡</button>
        <button type="button" role="tab" data-vocab-view="list" aria-selected="${ne==="list"}">詞表與搜尋</button>
      </div>`;if(ne==="list"){let _=I.length?`<ul class="y13-vocab-list">${I.map(m=>{let k=!!(m.kanji&&m.kanji.trim()),pe=k?m.kanji:m.kana||"",se=!!(k&&m.kana&&Bt(m.kanji)!==Bt(m.kana)),de=!!(m.notes||Array.isArray(m.examples)&&m.examples.length||m.supplementary);return`<li class="y13-vocab-row" id="source-${o(m.id)}" tabindex="-1">
                <div class="y13-vocab-main">
                  <div class="y13-vocab-head">
                    <span class="y13-vocab-term" lang="ja">${o(pe)}</span>
                    ${se?`<span class="y13-vocab-kana" lang="ja">${o(m.kana)}</span>`:""}
                  </div>
                  <p class="y13-vocab-meaning">${o(m.meaningZh||"")}</p>
                  ${de?`<details class="y13-vocab-more">
                    <summary>補充</summary>
                    <div class="y13-vocab-more-body">
                      ${m.category?`<p class="y13-meta-line">分類：${o(m.category)}</p>`:""}
                      ${m.notes?wn(m.notes):""}
                      ${Array.isArray(m.examples)&&m.examples.length?`<div class="y13-example-list">${m.examples.map(V=>la(V,!1)).join("")}</div>`:""}
                      ${m.supplementary?`<div class="y13-sub-extra">${ct(Object.fromEntries(Object.entries(m.supplementary).filter(([V])=>V!=="contentSource")))}</div>`:""}
                      ${m.sourceText?`<p class="y13-source-raw">教材原文：${o(m.sourceText)}</p>`:""}
                    </div>
                  </details>`:""}
                </div>
                <div class="y13-vocab-actions">
                  ${L?`<button type="button" class="y13-icon-btn" data-speak="${o(m.kana||pe)}" aria-label="朗讀 ${o(pe)}" title="朗讀">${$n}</button>`:""}
                  <button type="button" class="y13-mini-btn" data-material-review="${o(m.id)}">溫習</button>
                </div>
              </li>`}).join("")}</ul>`:'<p class="y13-empty">找不到符合搜尋條件的生字。</p>';C.querySelector("[data-vocab-search]")||(C.innerHTML=`${j}
            <div class="y13-search-bar">
              <input type="search" data-vocab-search value="${o(oe)}" placeholder="搜尋假名、漢字或中文（共 ${i.length} 詞）" aria-label="搜尋本課生字">
              <button type="button" class="y13-clear-btn" data-vocab-clear aria-label="清除搜尋">清除</button>
            </div>
            <div data-vocab-results></div>`),C.querySelector("[data-vocab-clear]").hidden=!oe,C.querySelector("[data-vocab-results]").innerHTML=_}else{let _=i.length,m=i[c]||null,k=!!(m?.kanji&&m.kanji.trim()),pe=m?k?m.kanji:m.kana||"":"",se=!!(m&&k&&m.kana&&Bt(m.kanji)!==Bt(m.kana));C.innerHTML=`${j}
          ${m?`<div class="y13-card-stage">
            <div class="y13-card-meta">
              <span>${c+1} / ${_}</span>
              ${m.category?`<span>${o(m.category)}</span>`:""}
            </div>
            <div class="y13-flashcard${R?" is-flipped":""}" data-vocab-card role="button" tabindex="0" aria-label="點擊翻面查看意思">
              ${L?`<button type="button" class="y13-card-speak" data-speak="${o(m.kana||pe)}" aria-label="朗讀 ${o(pe)}">${$n}</button>`:""}
              <div class="y13-card-front">
                <p class="y13-card-word" lang="ja">${o(pe)}</p>
                ${R?"":'<p class="y13-card-hint">點擊卡片顯示讀音與中文</p>'}
              </div>
              ${R?`<div class="y13-card-back">
                ${se?`<p class="y13-card-reading" lang="ja">${o(m.kana)}</p>`:""}
                <p class="y13-card-meaning">${o(m.meaningZh||"")}</p>
              </div>`:""}
            </div>
            <div class="y13-card-controls">
              <button type="button" data-card-prev ${c<=0?"disabled":""}>上一張</button>
              <button type="button" class="y13-primary-btn" data-card-flip>${R?"隱藏答案":"顯示答案"}</button>
              <button type="button" data-card-next ${c>=_-1?"disabled":""}>下一張</button>
            </div>
            <div class="y13-card-footer-actions">
              <button type="button" class="y13-secondary-btn" data-material-review="${o(m.id)}">溫習這張卡</button>
              <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
            </div>
          </div>`:'<p class="y13-empty">本課暫無生字卡片。</p>'}`}},D=h=>{!h.target.matches("[data-vocab-search]")||h.isComposing||(oe=h.target.value,Y())};if(C.addEventListener("input",D,{signal:P}),C.addEventListener("compositionend",D,{signal:P}),C.addEventListener("click",h=>{let I=h.target.closest("[data-vocab-view]");if(I){let m=I.dataset.vocabView;m&&m!==ne&&(ne=m,zi(ne),Y());return}if(h.target.closest("[data-vocab-clear]")){oe="";let m=C.querySelector("[data-vocab-search]");m.value="",m.focus(),Y();return}let j=h.target.closest("[data-speak]");if(j){h.stopPropagation(),L?.(j.dataset.speak);return}let _=h.target.closest("[data-material-review]");if(_){h.stopPropagation(),T?.(),u(t,"vocabulary",_.dataset.materialReview);return}if(h.target.closest("[data-open-lesson-cards]")){T?.(),u(t,"vocabulary");return}if(h.target.closest("[data-card-prev]")){c>0&&(c-=1,R=!1,Y());return}if(h.target.closest("[data-card-next]")){c<i.length-1&&(c+=1,R=!1,Y());return}(h.target.closest("[data-card-flip]")||h.target.closest("[data-vocab-card]"))&&(R=!R,Y())},{signal:P}),C.addEventListener("keydown",h=>{(h.key==="Enter"||h.key===" ")&&h.target.closest("[data-vocab-card]")&&(h.preventDefault(),R=!R,Y())},{signal:P}),Y(),ae.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
        ${t.modules.exercises?.available?`<a class="y13-link-btn" href="${Me(t.key,"exercises")}">用五題重溫這課 →</a>`:""}
      </div>
      ${Yr(i,Q)}
      ${Ma(t,n,r,"vocabulary")}`,ae.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{T?.(),u(t,"vocabulary")},{signal:P}),b){let h=O.querySelector(`#source-${CSS.escape(b)}`);h?(h.classList.add("is-highlighted"),M=h):C.insertAdjacentHTML("afterbegin",'<p class="y13-notice" role="status" data-missing-source>這課暫未找到指定項目，可查看下方教材。</p>')}}else if(s==="grammar"){let ne="notes",oe=!1,c=0,R=!1,Y=na(Q),D=()=>{let h=`<div class="y13-segmented" role="tablist" aria-label="文法檢視方式">
        <button type="button" role="tab" data-grammar-view="notes" aria-selected="${ne==="notes"}">文法筆記</button>
        <button type="button" role="tab" data-grammar-view="cards" aria-selected="${ne==="cards"}">記憶卡</button>
      </div>`;if(ne==="notes"){let I=`<div class="y13-grammar-toolbar">
          <div class="y13-grammar-meta">
            <span class="y13-count-label">共 ${i.length} 項句型</span>
            ${Y!=="verified"?`<span class="y13-status-pill status-${Y}">${o(wa(Q))}</span>`:""}
          </div>
          <button type="button" class="y13-toggle-pill" data-toggle-zh aria-pressed="${oe}">${oe?"顯示例句翻譯":"隱藏例句翻譯"}</button>
        </div>`,j=i.map((m,k)=>{let{shortTitle:pe,formation:se}=Dr(m.pattern,m.id),{lead:de,detail:V}=Kr(m.meaningZh,m.explanationZh),Ce=Array.isArray(m.subpatterns)&&m.subpatterns.length>0,Se=new Set((m.subpatterns||[]).flatMap(Ur).map(Fr)),He=(m.examples||[]).filter(ve=>!Se.has(Fr(ve))),ge=Ce?null:He.shift(),re=He,Ee=Ce&&m.subpatterns.some(ve=>Array.isArray(ve.children)&&ve.children.length),Ie=["table","comparison","transformations","reference","sections","content"].filter(ve=>m[ve]?.length||m[ve]&&typeof m[ve]=="object");return`<article class="y13-grammar-card" id="source-${o(m.id)}" tabindex="-1">
            <div class="y13-grammar-head">
              <span class="y13-grammar-num">${String(k+1).padStart(2,"0")}</span>
              <h2 class="y13-grammar-title" lang="ja">${o(pe)}</h2>
            </div>
            ${se?`<div class="y13-formation" lang="ja">${o(se)}</div>`:""}
            ${de?`<p class="y13-grammar-explain">${o(de)}</p>`:""}
            ${V?`<p class="y13-grammar-explain y13-grammar-explain-sub">${o(V)}</p>`:""}
            ${ge?`<div class="y13-lead-example">${la(ge,oe)}</div>`:""}
            ${m.notes?wn(m.notes):""}
            ${Ce?`<div class="y13-subpattern-list">
              ${m.subpatterns.map((ve,Z)=>Gr(ve,{depth:0,openByDefault:Ee&&Z===0,hideZh:oe})).join("")}
            </div>`:""}
            ${re.length?`<details class="y13-subpattern">
              <summary><span class="y13-sub-heading">更多例句</span><span class="y13-sub-count">${re.length} 句</span></summary>
              <div class="y13-sub-body"><div class="y13-example-list">${re.map(ve=>la(ve,oe)).join("")}</div></div>
            </details>`:""}
            ${Ie.length?`<details class="y13-subpattern">
              <summary><span class="y13-sub-heading">補充表格與比較</span></summary>
              <div class="y13-sub-body">${Ie.map(ve=>`<div class="y13-sub-extra">${ct(m[ve])}</div>`).join("")}</div>
            </details>`:""}
            ${m.supplementary?`<details class="y13-subpattern">
              <summary><span class="y13-sub-heading">補充說明</span></summary>
              <div class="y13-sub-body">${ct(Object.fromEntries(Object.entries(m.supplementary).filter(([ve])=>ve!=="contentSource")))}</div>
            </details>`:""}
            <div class="y13-card-foot">
              <button type="button" class="y13-mini-btn" data-material-review="${o(m.id)}">溫習這張卡</button>
              ${m.source?.filename||m.sourceText?`<details class="y13-inline-source">
                <summary>資料來源</summary>
                <div class="y13-inline-source-body">
                  ${m.source?.filename?`<p>來源：${o(m.source.filename)}${m.source.page?` · 第 ${o(m.source.page)} 頁`:""}</p>`:""}
                  ${m.sourceText?`<p class="y13-source-raw">${o(m.sourceText)}</p>`:""}
                </div>
              </details>`:""}
            </div>
          </article>`}).join(""),_=l.length?`<section class="y13-references lesson-references">
              <details class="y13-source-disclosure">
                <summary>學校補充資料（${l.length}）</summary>
                <div class="y13-source-body">${l.map(m=>`<article class="y13-ref-item" id="source-${o(m.id)}" tabindex="-1">
                  <h3>${o(m.title||m.category||"補充資料")}</h3>
                  ${m.explanationZh?`<p>${o(m.explanationZh)}</p>`:""}
                  ${ct(m.table||m.sections||m.content)}
                </article>`).join("")}</div>
              </details>
            </section>`:'<div class="lesson-references"></div>';C.innerHTML=`${h}${I}<div class="y13-grammar-list">${j}</div>${_}`}else{let I=i.length,j=i[c]||null,_=j?Dr(j.pattern,j.id):{shortTitle:"",formation:""},{lead:m}=j?Kr(j.meaningZh,j.explanationZh):{lead:""},k=j?Hi(j)?.example:null;C.innerHTML=`${h}
          ${j?`<div class="y13-card-stage">
            <div class="y13-card-meta">
              <span>${c+1} / ${I}</span>
              <span>文法記憶卡</span>
            </div>
            <div class="y13-flashcard y13-flashcard-grammar${R?" is-flipped":""}" data-grammar-card role="button" tabindex="0" aria-label="點擊翻面查看解說">
              <div class="y13-card-front">
                <p class="y13-card-word y13-card-pattern" lang="ja">${o(_.shortTitle)}</p>
                ${_.formation?`<p class="y13-card-formation" lang="ja">${o(_.formation)}</p>`:""}
                ${R?"":'<p class="y13-card-hint">點擊卡片顯示解說與例句</p>'}
              </div>
              ${R?`<div class="y13-card-back">
                ${m?`<p class="y13-card-meaning">${o(m)}</p>`:""}
                ${k?la(k,!1):""}
              </div>`:""}
            </div>
            <div class="y13-card-controls">
              <button type="button" data-card-prev ${c<=0?"disabled":""}>上一張</button>
              <button type="button" class="y13-primary-btn" data-card-flip>${R?"隱藏答案":"顯示答案"}</button>
              <button type="button" data-card-next ${c>=I-1?"disabled":""}>下一張</button>
            </div>
            <div class="y13-card-footer-actions">
              <button type="button" class="y13-secondary-btn" data-material-review="${o(j.id)}">溫習這張卡</button>
              <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
            </div>
          </div>`:'<p class="y13-empty">本課暫無文法記憶卡。</p>'}`}};if(C.addEventListener("click",h=>{let I=h.target.closest("[data-grammar-view]");if(I){let _=I.dataset.grammarView;_&&_!==ne&&(ne=_,D());return}if(h.target.closest("[data-toggle-zh]")){oe=!oe,D();return}let j=h.target.closest("[data-material-review]");if(j){h.stopPropagation(),T?.(),u(t,"grammar",j.dataset.materialReview);return}if(h.target.closest("[data-open-lesson-cards]")){T?.(),u(t,"grammar");return}if(h.target.closest("[data-card-prev]")){c>0&&(c-=1,R=!1,D());return}if(h.target.closest("[data-card-next]")){c<i.length-1&&(c+=1,R=!1,D());return}(h.target.closest("[data-card-flip]")||h.target.closest("[data-grammar-card]"))&&(R=!R,D())},{signal:P}),D(),ae.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
        ${t.modules.exercises?.available?`<a class="y13-link-btn" href="${Me(t.key,"exercises")}">用五題重溫這課 →</a>`:""}
      </div>
      ${Yr(i,Q)}
      ${Ma(t,n,r,"grammar")}`,ae.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{T?.(),u(t,"grammar")},{signal:P}),b){let h=O.querySelector(`#source-${CSS.escape(b)}`);h?(h.classList.add("is-highlighted"),M=h):C.insertAdjacentHTML("afterbegin",'<p class="y13-notice" role="status" data-missing-source>這課暫未找到指定項目，可查看下方教材。</p>')}}else if(s==="listening"){let ne=!!(Q?.audioId||Q?.online),oe=Ci(t.key),c=!lt(t)&&!!t.reading;if(oe&&b==="practice")C.innerHTML=`${Ca(t,"practice")}
        <div id="lesson-module-content" class="y13-listening-mount" data-audio-origin="tts"></div>`;else if(oe){C.innerHTML=`${Ca(t,"dialogue")}<div class="y13-source-banner" data-audio-origin="textbook-text-tts">
          <p>課本原文 · 點按喇叭使用合成朗讀</p>
        </div>
        <div class="y13-dialogue-stage" data-y13-dialogue-stage>
          <p class="y13-notice" role="status">正在載入課本會話…</p>
        </div>`;let Y=C.querySelector("[data-y13-dialogue-stage]"),D=!0,h=!1,I=new Set,j=null,_=()=>{if(!j||!Y)return;let k=Array.isArray(j.lines)?j.lines:[];Y.innerHTML=`<div class="y13-dialogue-head">
            <h2 class="y13-dialogue-title" lang="ja">${Or(j.titleTokens,D)||o(j.title)}</h2>
            <div class="y13-dialogue-pills">
              <button type="button" class="y13-toggle-pill" data-dlg-furigana aria-pressed="${D}">假名</button>
              <button type="button" class="y13-toggle-pill" data-dlg-zh aria-pressed="${h}">全文翻譯</button>
            </div>
          </div>
          <div class="y13-dialogue-cards">
            ${k.map((pe,se)=>{let de=h!==I.has(se),V=D&&pe.speakerReading?`<ruby>${o(pe.speaker)}<rt>${o(pe.speakerReading)}</rt></ruby>`:o(pe.speaker),Ce=Ri(pe.tokens);return`<article class="y13-dialogue-card">
                <div class="y13-dialogue-card-top">
                  <span class="y13-speaker-pill" lang="ja">${V}</span>
                  <div class="y13-vocab-actions">
                    ${L?`<button type="button" class="y13-icon-btn" data-dlg-speak="${o(Ce)}" aria-label="朗讀此句" title="合成朗讀">${$n}</button>`:""}
                    ${pe.zh?`<button type="button" class="y13-mini-btn" data-dlg-peek="${se}" aria-pressed="${de}">譯</button>`:""}
                  </div>
                </div>
                <p class="y13-dialogue-ja" lang="ja">${Or(pe.tokens,D)}</p>
                ${pe.zh?`<p class="y13-dialogue-zh"${de?"":" hidden"}>${o(pe.zh)}</p>`:""}
              </article>`}).join("")}
          </div>
          ${j.printedPage?`<p class="y13-dialogue-page-note">來源：大家的日本語 ${o(j.book||t.book)}（第二版）第 ${j.lesson} 課「会話」・原書第 ${j.printedPage} 頁</p>`:""}`};Y?.addEventListener("click",k=>{if(k.target.closest("[data-dlg-furigana]")){D=!D,_();return}if(k.target.closest("[data-dlg-zh]")){h=!h,I.clear(),_();return}let pe=k.target.closest("[data-dlg-peek]");if(pe){let de=Number(pe.dataset.dlgPeek);I.has(de)?I.delete(de):I.add(de);let V=h!==I.has(de);pe.setAttribute("aria-pressed",String(V)),pe.closest("article").querySelector(".y13-dialogue-zh").hidden=!V;return}let se=k.target.closest("[data-dlg-speak]");se&&L?.(se.dataset.dlgSpeak)},{signal:P}),(async()=>{if(E){let pe=await fetch(`/__local/dialogue/${t.key}.json`,{cache:"no-store",signal:P});if(pe.ok)return pe.json()}let k=await fetch(oe,{cache:"no-cache",mode:"cors",credentials:"omit",signal:P});return k.ok?k.json():null})().then(k=>{if(!P.aborted){if(k?.key!==t.key||!Array.isArray(k.lines)||!k.lines.length){Y.innerHTML='<p class="y13-notice">未能載入課本會話，可先選上方的延伸閱讀或原創聆聽。</p>';return}j=k,_()}}).catch(()=>{!P.aborted&&Y&&(Y.innerHTML='<p class="y13-notice">暫未能載入課本會話（需連線），可先選上方的延伸閱讀或原創聆聽。</p>')})}else{let Y=ne?"課本原聲":"合成朗讀（原創練習）",D=ne?"本課提供課本原聲錄音，可配合下方練習重溫。":"本課暫無課本會話原聲，以下為系統合成朗讀與原創聆聽練習，並非課本原聲會話。";C.innerHTML=`<div class="y13-source-banner" data-audio-origin="${ne?"textbook":"tts"}">
          <span class="y13-status-pill ${ne?"status-verified":"status-online"}">${Y}</span>
          <p>${D}</p>
        </div>
        ${c?`<div class="y13-extended-card">
          <div>
            <strong>延伸閱讀</strong>
            <p>以本課句型與生字編寫的原創閱讀短文與理解題。</p>
          </div>
          <a class="y13-link-btn" href="${Me(t.key,"reading")}">前往延伸閱讀 →</a>
        </div>`:""}
        <div id="lesson-module-content" class="y13-listening-mount"></div>`}ae.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
        ${t.modules.exercises?.available?`<a class="y13-link-btn" href="${Me(t.key,"exercises")}">用五題重溫這課 →</a>`:""}
      </div>
      ${Ma(t,n,r,"listening",b)}`,ae.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{T?.(),u(t,"listening")},{signal:P});let R=C.querySelector("#lesson-module-content");R&&typeof f=="function"&&f(R)}else s==="exercises"&&(C.innerHTML=`<article class="y13-exercise-card">
        <p class="y13-exercise-meta">原創練習 · 可選題目 ${Q?.count??0} 題</p>
        <p class="y13-exercise-desc">作答後可查看繁中解說、詞表或例句，再返回原課重溫。</p>
        <div class="y13-exercise-actions">
          <button type="button" class="y13-primary-btn" id="start-lesson-exercises" ${Q?.available?"":"disabled"}>開始本課五題</button>
          ${lt(t)&&t.reading?`<a class="y13-link-btn" href="${Me(t.key,"reading")}?mode=questions">做本課閱讀理解 →</a>`:""}
        </div>
      </article>`,C.querySelector("#start-lesson-exercises")?.addEventListener("click",()=>{v?.()},{signal:P}),ae.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
      </div>
      ${Ma(t,n,r,"exercises")}`,ae.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{T?.(),u(t,"exercises")},{signal:P}));return{focusTarget:M,dispose(){S.abort()}}}var Wr="jp-study-y13-home-pick-y";function Bi(e){try{return localStorage.getItem(`${Wr}${e}`)||""}catch{return""}}function Oi(e,t){try{localStorage.setItem(`${Wr}${e}`,t)}catch{}}var Di={vocabulary:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16v12H4z M7 4h14v12 M8 11h8 M8 15h5"/></svg>',grammar:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14v16H5z M8 8h8 M8 12h8 M8 16h5"/></svg>',reading:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h6a3 3 0 0 1 3 3v12a4 4 0 0 0-3-2H3z M21 5h-6a3 3 0 0 0-3 3v12a4 4 0 0 1 3-2h6z"/></svg>',listening:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-3a8 8 0 0 1 16 0v3 M4 12h3v7H5a1 1 0 0 1-1-1z M20 12h-3v7h2a1 1 0 0 0 1-1z"/></svg>',exercises:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 15-1 5 5-1L20 8l-4-4z M13 7l4 4 M13 20h7"/></svg>'};function xn(e,{catalog:t,year:a,lesson:n,recentEntries:r=[],byKey:s}){let i=r.find(c=>s.has(c.key)&&Object.hasOwn(Xe,c.module)),l=i&&s.get(i.key),b=a||l?.schoolYear||4,u=t.filter(c=>c.schoolYear===b),A=[...new Set(u.map(c=>c.book))],T=r.find(c=>s.get(c.key)?.schoolYear===b),L=Bi(b),v=u.find(c=>c.key===n)||u.find(c=>c.key===L)||T&&s.get(T.key)||u[0],E=c=>{let R=kn[c.key];return{v:c.modules?.vocabulary?.count||R?.v||0,g:c.modules?.grammar?.count||R?.g||0,hint:R?.title?R.s:"",s:ca(c)||R?.s||""}},f=c=>lt(c)?"reading":"vocabulary",S=(c,R,Y)=>!lt(c)&&R==="listening"?Y==="practice"?"原創聆聽":"課本會話":!lt(c)&&R==="reading"?"延伸閱讀":Xe[R]||R,P=c=>{let R=E(c),Y=Ra(c),D=f(c);return{enterHref:Me(c.key,D),titleHtml:`<span class="y13-home-sub-ja" lang="ja">${o(R.s)}</span>
        ${R.hint?`<span class="y13-home-book-tag">${o(R.hint)}</span>`:""}`,modulesHtml:Y.map(([h,I])=>`<a class="y13-home-mod-link" href="${Me(c.key,h)}" data-module="${h}">
        ${Di[h]||""}<span>${I}</span><span class="y13-home-mod-arrow" aria-hidden="true">→</span>
      </a>`).join(""),tabCount:Y.length}},Q=P(v),O=l?ca(l):"",C=!!(l&&l.schoolYear!==b);e.innerHTML=`<div class="y13-home-shell" data-y13-home="true" data-active-year="${b}">
    <header class="y13-home-header">
      <div class="y13-home-brand">
        <p class="y13-home-eyebrow">大家的日本語 · 第 1–4 學年</p>
        <h1>日本語溫習室</h1>
      </div>
      <nav class="course-year-cards y13-year-pills" data-course-nav="years" aria-label="按學年瀏覽">
        ${[1,2,3,4].map(c=>`<a class="course-year-card" data-course-year="${c}" href="${nt(c)}"
          aria-expanded="${b===c}" aria-controls="course-list"><b>第 ${c} 學年</b><span>${t.filter(R=>R.schoolYear===c).length} 課</span></a>`).join("")}
      </nav>
    </header>

    <section class="y13-home-picker" data-course-nav="picker" aria-labelledby="y13-picker-heading">
      <div class="y13-home-picker-head">
        <select class="y13-home-select" data-y13-home-select aria-label="選擇課次">
          ${A.map(c=>{let R=u.filter(Y=>Y.book===c);return`<optgroup label="${o(c)}">${R.map(Y=>{let D=`${Y.book} · 第 ${Y.lesson} 課`;return`<option value="${o(Y.key)}"${Y.key===v.key?" selected":""}>${o(D)}</option>`}).join("")}</optgroup>`}).join("")}
        </select>
        <a class="y13-home-enter" data-course-focus="enter" data-y13-home-enter href="${Q.enterHref}">進入本課 <span aria-hidden="true">→</span></a>
      </div>
      <h2 id="y13-picker-heading" class="y13-home-lesson-title" data-y13-home-title>${Q.titleHtml}</h2>
      <nav class="y13-home-modules" data-y13-home-modules data-count="${Q.tabCount}" aria-label="本課學習功能">
        ${Q.modulesHtml}
      </nav>
    </section>

    ${l?`<section class="y13-resume-bar" data-course-nav="recent" aria-label="繼續上次學習">
      <a class="y13-resume-link" href="${Me(i.key,i.module,i.itemId)}" data-resume-reader="${o(i.readerPosition||"")}">
        <span class="y13-resume-tag">繼續上次${C?` · 第 ${l.schoolYear} 學年`:""}</span>
        <strong class="y13-resume-text">${o(l.book)} 第 ${l.lesson} 課${O?`・${o(O)}`:""} · ${S(l,i.module,i.itemId)}</strong>
        <span class="y13-resume-arrow" aria-hidden="true">→</span>
      </a>
    </section>`:""}

    <section id="course-list" class="y13-dir-groups" data-course-nav="directory" tabindex="-1" aria-label="第 ${b} 學年全部課次">
      ${A.map(c=>{let R=u.filter(I=>I.book===c),Y=R[0]?.lesson,D=R[R.length-1]?.lesson,h=Y&&D?`第 ${Y}–${D} 課`:`${R.length} 課`;return`<section class="y13-dir-group">
          <div class="y13-dir-group-head">
            <h3>${o(c)}</h3>
            <span>${h}</span>
          </div>
          <ul class="y13-dir-list">
            ${R.map(I=>{let j=E(I);return`<li>
                <a class="y13-dir-row" href="${Me(I.key,f(I))}" data-lesson-key="${o(I.key)}">
                  <span class="y13-dir-num">第 ${I.lesson} 課</span>
                  <span class="y13-dir-sub" lang="ja">${o(j.s||I.book)}${j.hint?`<small>${o(j.hint)}</small>`:""}</span>
                  <span class="y13-dir-counts">${j.v} 詞 · ${j.g} 文法</span>
                  <span class="y13-dir-arrow" aria-hidden="true">→</span>
                </a>
              </li>`}).join("")}
          </ul>
        </section>`}).join("")}
    </section>
  </div>`;let ae=e.querySelector("[data-y13-home-select]"),M=e.querySelector("[data-y13-home-enter]"),ne=e.querySelector("[data-y13-home-title]"),oe=e.querySelector("[data-y13-home-modules]");ae?.addEventListener("change",()=>{let c=s.get(ae.value);if(!c)return;Oi(b,c.key);let R=P(c);M&&(M.href=R.enterHref),ne&&(ne.innerHTML=R.titleHtml),oe&&(oe.dataset.count=String(R.tabCount),oe.innerHTML=R.modulesHtml)})}var ts="jp-study-intermediate-reader-text-size-v1",as="jp-study-listening-stars-v1:",ns="jp-study-listening-answers-v1:",Pa=[.25,.5,.75,1,1.25,1.5,1.75,2],Qr={池田:"<ruby>池田<rt>いけだ</rt></ruby>",通行人:"<ruby>通行人<rt>つうこうにん</rt></ruby>",課長:"<ruby>課長<rt>かちょう</rt></ruby>",渡辺:"<ruby>渡辺<rt>わたなべ</rt></ruby>",広田:"<ruby>広田<rt>ひろた</rt></ruby>",係員:"<ruby>係員<rt>かかりいん</rt></ruby>",店員:"<ruby>店員<rt>てんいん</rt></ruby>",管理人:"<ruby>管理人<rt>かんりにん</rt></ruby>",山田一郎:"<ruby>山田一郎<rt>やまだいちろう</rt></ruby>",山田友子:"<ruby>山田友子<rt>やまだともこ</rt></ruby>",野村:"<ruby>野村<rt>のむら</rt></ruby>",佐野:"<ruby>佐野<rt>さの</rt></ruby>",山田:"<ruby>山田<rt>やまだ</rt></ruby>",秘書:"<ruby>秘書<rt>ひしょ</rt></ruby>",森教授:"<ruby>森教授<rt>もりきょうじゅ</rt></ruby>",佐藤:"<ruby>佐藤<rt>さとう</rt></ruby>",留守番電話サービス:"<ruby>留守番電話<rt>るすばんでんわ</rt></ruby>サービス"};function rs(e,t){return t&&Qr[e]?Qr[e]:o(e)}function En(e){if(!Array.isArray(e))return null;for(let t of e)if(t&&typeof t=="object"&&t.focusId)return t.focusId;return null}function ss(e){let t=Pa.includes(Number(e))?Number(e):1;return Pa.map(a=>`<option value="${a}"${Math.abs(a-t)<.01?" selected":""}>${a}×</option>`).join("")}function Fi(){try{let e=Number(localStorage.getItem(ts));return e>=.95&&e<=1.9?e:1.15}catch{return 1.15}}function Xr(e){try{localStorage.setItem(ts,String(e))}catch{}}function is(e){try{let t=JSON.parse(localStorage.getItem(as+e)||"[]");return new Set(Array.isArray(t)?t.filter(a=>typeof a=="string"):[])}catch{return new Set}}function za(e,t){try{localStorage.setItem(as+e,JSON.stringify([...t]))}catch{}}function _i(e){try{let t=JSON.parse(localStorage.getItem(ns+e)||"{}"),a=new Map;if(t&&typeof t=="object")for(let[n,r]of Object.entries(t))Number.isInteger(r)&&a.set(n,r);return a}catch{return new Map}}function es(e,t){try{localStorage.setItem(ns+e,JSON.stringify(Object.fromEntries(t)))}catch{}}function Na(e){if(!Number.isFinite(e)||e<0)return"0:00";let t=Math.floor(e/60),a=Math.floor(e%60);return`${t}:${String(a).padStart(2,"0")}`}function pa(e,t,a="listening-focus-phrase"){return Array.isArray(e)?e.map(n=>{if(typeof n=="string")return o(n);if(n&&typeof n=="object"&&n.focusId&&Array.isArray(n.tokens)){let r=pa(n.tokens,t,a);return`<button type="button" class="${a}" data-focus-id="${o(n.focusId)}" aria-label="查看重點表現解說">${r}</button>`}return n&&typeof n=="object"&&typeof n.text=="string"?!t||!n.reading?o(n.text):`<ruby>${o(n.text)}<rt>${o(Et(n.reading))}</rt></ruby>`:""}).join(""):""}function Ut(e,t,a){return!Array.isArray(t)||!t.length?o(e):pa(t,a)}function Ha(e,t,a){if(!e)return"";let n=/^y(\d)-intermediate-1-l(\d{2})$/.exec(e);if(!n)return"";let[,r,s]=n;return`<a href="${Me(e,"listening")}">${t}<small>第 ${r} 學年 · ${o(a)} · 第 ${Number(s)} 課</small></a>`}function An(e,t){if(It(t?.metadata?.key)||t?.useY13Header)return Ki(e,t);let{lesson:a,metadata:n,module:r,assetUrl:s,privateFetch:i,openTools:l,applyRate:b,getRate:u}=t,{key:A,year:T,course:L,lesson:v,previousKey:E,nextKey:f}=n,S=n.listening,P=S?.url||n.recording?.url||"",Q=S?.trackLabel?`課本原聲 · ${S.trackLabel}`:"課本原聲（ttrw.jp）",O=S?.title||`${n.title} · 聆聽`,C=S?.titleTokens||n.titleTokens,ae=new AbortController,M=(X,me,Fe)=>X?.addEventListener(me,Fe,{signal:ae.signal}),ne=!0,oe=!1,c=!1,R="dialogue",Y="part2",D=Fi(),h=new Set,I=is(A),j=new Map,_=null,m=e.ownerDocument.createElement("section");m.id="intermediate-listening-entry",m.className="intermediate-listening-shell",m.dataset.lessonKey=A,m.dataset.view="listening",m.dataset.listeningModeState=R,m.dataset.companionTab=Y,m.innerHTML=`<header class="intermediate-header">
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${nt(T,A)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="intermediate-listening-menu">
            <span>第 ${v} 課 · ${o(S?.title||n.title)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="intermediate-listening-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${T} 學年 · ${o(L)}（聽力）</p>
            ${pt.map(X=>`<a href="${Me(X.key,"listening")}"${X.key===A?' aria-current="page"':""}>
              <span>第 ${X.lesson} 課 · ${o(X.listening?.title||X.title)}</span>${X.key===A?"<small>目前</small>":""}
            </a>`).join("")}
          </div>
        </div>
      </div>
      <div class="intermediate-nav-right">
        <div data-reader-display-group>
          <button type="button" class="intermediate-aa-btn" data-reader-display aria-expanded="false" aria-controls="listening-display-settings" title="字體與外觀">Aa</button>
          <div id="listening-display-settings" data-reader-display-settings role="group" aria-label="字體與外觀設定" hidden>
            <span class="display-setting-label">正文字體</span>
            <div class="display-size-row">
              <button type="button" data-reader-smaller aria-label="縮小正文字體">A−</button>
              <button type="button" data-reader-larger aria-label="放大正文字體">A＋</button>
            </div>
            <button type="button" class="display-theme-btn" data-reader-theme>切換夜間模式</button>
          </div>
        </div>
        <button type="button" data-intermediate-tools aria-haspopup="dialog" aria-controls="tools-dialog">⚙ 工具</button>
      </div>
    </div>
    <nav data-intermediate-tabs aria-label="本課學習活動">
      ${Object.entries(Xe).map(([X,me])=>`<a href="${Me(A,X)}"${X==="listening"?' aria-current="page"':""}>${me}</a>`).join("")}
    </nav>
  </header>

  <div class="intermediate-mobile-bar">
    <div data-reader-segments role="group" aria-label="會話與理解練習">
      <button type="button" data-listening-mode="dialogue" aria-pressed="true">🎧 完整會話</button>
      <button type="button" data-listening-mode="study" aria-pressed="false">✏️ 理解與重點</button>
    </div>
  </div>

  <div class="intermediate-content intermediate-workspace">
    <div class="intermediate-primary-pane">
      <div class="intermediate-title-block">
        <p class="intermediate-kicker">第 ${T} 學年 · ${o(L)} · 第 ${v} 課 · 話す・聞く</p>
        <h1 class="official-reader-title" lang="ja" tabindex="-1" data-listening-title>${Ut(O,C,!0)}</h1>
        ${S?.goal?`<p class="listening-goal-line">學習目標：${o(S.goal)}</p>`:""}
      </div>

      <div class="intermediate-quick-pills" data-listening-pills role="group" aria-label="聆聽輔助開關" hidden>
        <button type="button" data-toggle-furigana aria-pressed="true">假名</button>
        <button type="button" data-toggle-translation aria-pressed="false">全文翻譯</button>
        <button type="button" data-toggle-blanks aria-pressed="false">隱藏底線句</button>
      </div>

      <p class="intermediate-reader-status" data-listening-status role="status">正在載入本課會話…</p>
      <div class="listening-dialogue-body" data-listening-dialogue hidden></div>

      <div class="intermediate-next-cta" data-listening-next-cta hidden>
        <p>聽完會話了嗎？做做課本「聞いてみましょう」檢查理解度。</p>
        <button type="button" class="course-primary" data-go-study>開始聆聽理解練習 →</button>
      </div>

      <details class="intermediate-source-features">
        <summary>資料來源與音訊說明</summary>
        <p data-listening-source-note>大家的日本語 ${o(L)}，第 ${v} 課。設計階段原聲由天天日文（ttrw.jp）提供。</p>
      </details>

      <nav class="lesson-neighbours" aria-label="按教材次序轉課">
        ${Ha(E,"← 上一課",L)}${Ha(f,"下一課 →",L)}
      </nav>
    </div>

    <aside class="intermediate-companion-pane" aria-label="聆聽理解與重點表現">
      <div class="companion-tabs" role="tablist" aria-label="聆聽輔助視窗分頁">
        <button type="button" data-companion-tab="part2" aria-selected="true">聆聽第二部分</button>
        <button type="button" data-companion-tab="focus" aria-selected="false">重點句子</button>
        <button type="button" data-companion-tab="bilingual" aria-selected="false" class="listening-bilingual-tab">雙語對照</button>
      </div>
      <div class="listening-companion-panel" data-panel="part2"></div>
      <div class="listening-companion-panel" data-panel="focus" hidden></div>
      <div class="listening-companion-panel" data-panel="bilingual" hidden></div>
    </aside>
  </div>

  <div id="intermediate-listening-audio-dock" class="intermediate-audio-dock"${P?"":" hidden"}>
    <div class="intermediate-player"></div>
    <div class="audio-dock-bar">
      <button type="button" class="dock-play-btn" data-dock-play aria-label="播放或暫停課本原聲">▶</button>
      <div class="dock-center">
        <div class="dock-meta">
          <span class="dock-label" data-dock-label>${o(Q)}</span>
          <span class="dock-time" data-dock-time>0:00 / 0:00</span>
        </div>
        <div class="dock-track" data-dock-track role="slider" tabindex="0" aria-label="音訊進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="dock-fill" data-dock-fill></div>
        </div>
      </div>
      <button type="button" class="dock-pill" data-dock-rewind title="倒退 5 秒">-5s</button>
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">${ss(u?u():1)}</select>
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">🔁 句</button>
    </div>
    <p data-audio-status role="status"></p>
  </div>

  <div class="listening-modal-backdrop" data-focus-modal hidden>
    <div class="listening-modal-card" role="dialog" aria-modal="true" aria-labelledby="listening-modal-title">
      <div class="listening-modal-head">
        <span class="listening-modal-badge" data-modal-badge>重點表現</span>
        <button type="button" class="listening-modal-close" data-modal-close aria-label="關閉">✕</button>
      </div>
      <h3 id="listening-modal-title" class="listening-modal-jp" lang="ja" data-modal-jp></h3>
      <p class="listening-modal-kana" lang="ja" data-modal-kana></p>
      <div class="listening-modal-grid">
        <div><strong>中文意思</strong><p data-modal-zh></p></div>
        <div><strong>使用情境</strong><p data-modal-use></p></div>
        <div><strong>表現重點</strong><p data-modal-point></p></div>
      </div>
      <div class="listening-modal-actions">
        <button type="button" class="listening-star-btn" data-modal-star>☆ 收藏這句</button>
        <button type="button" class="course-primary" data-modal-done>知道了</button>
      </div>
    </div>
  </div>`,e.replaceChildren(m);let k=X=>m.querySelector(X),pe=k("[data-listening-title]"),se=k("[data-listening-pills]"),de=k("[data-listening-status]"),V=k("[data-listening-dialogue]"),Ce=k("[data-listening-next-cta]"),Se=k("[data-listening-source-note]"),He=k('[data-panel="part2"]'),ge=k('[data-panel="focus"]'),re=k('[data-panel="bilingual"]'),Ee=k("[data-lesson-picker]"),Ie=k("[data-lesson-picker-group]"),ve=k("[data-lesson-picker-menu]"),Z=k("[data-reader-display]"),Re=k("[data-reader-display-group]"),be=k("[data-reader-display-settings]"),Pe=k("[data-reader-theme]"),Ne=k("[data-reader-smaller]"),x=k("[data-reader-larger]"),w=k("[data-intermediate-tools]"),g=k("[data-focus-modal]"),$=k("[data-modal-star]"),J=null,ke=k("#intermediate-listening-audio-dock"),$e=k("[data-dock-play]"),y=k("[data-dock-label]"),z=k("[data-dock-time]"),B=k("[data-dock-track]"),ce=k("[data-dock-fill]"),we=k("[data-dock-speed]"),ue=k("[data-dock-rewind]"),Ae=k("[data-dock-loop]"),Te=k("[data-audio-status]"),K=null,U=null,fe=null,Ke=!1;function q(){fe!==null&&(clearTimeout(fe),fe=null)}function F(){V.querySelectorAll("[data-play-line]").forEach(X=>{let me=U?.kind==="line"&&U.id===X.dataset.playLine;X.setAttribute("aria-pressed",String(me)),X.textContent=me?"⏹":"▶"}),V.querySelectorAll(".listening-line-card").forEach(X=>{X.classList.toggle("is-playing",U?.kind==="line"&&U.id===X.dataset.lineId)}),V.querySelectorAll("[data-play-scene]").forEach(X=>{let me=U?.kind==="scene"&&U.id===X.dataset.playScene;X.setAttribute("aria-pressed",String(me)),X.textContent=me?"⏹ 停止":"▶ 播放本段"}),y&&(U?U.kind==="scene"?y.textContent=`正在播放：${U.label}`:y.textContent=`單句跟讀：${U.label}${Ke?"（重播中）":""}`:y.textContent=Q)}function he(){if(q(),!(!U||!K)){if(U.pendingSeek!==null){if(K.readyState>=1){let X=U.pendingSeek;U.pendingSeek=null,U.seekingToTarget=!0,U.startedAt=Date.now();try{K.currentTime=X}catch{}}fe=setTimeout(he,25);return}if(U.seekingToTarget){let X=K.currentTime>=U.start-1.2&&K.currentTime<=U.end+.25;if(!K.seeking&&(X||Date.now()-U.startedAt>1200))U.seekingToTarget=!1,K.muted=!1;else{fe=setTimeout(he,25);return}}if(!K.seeking&&K.currentTime>=U.end-.02){if(U.kind==="line"&&Ke){U.seekingToTarget=!0,U.startedAt=Date.now();try{K.currentTime=U.start}catch{}fe=setTimeout(he,25);return}U=null,K.pause(),F();return}!K.paused&&!K.seeking&&(K.muted=!1),K.paused||(fe=setTimeout(he,25))}}function le(X,me,Fe,d,N){if(!K||!Number.isFinite(d)||!Number.isFinite(N))return;if(!K.paused&&U?.kind===X&&U.id===me){U=null,q(),K.muted=!1,K.pause(),F();return}q();let ee={kind:X,id:me,label:Fe,start:d,end:N,pendingSeek:d,seekingToTarget:!0,startedAt:Date.now()};if(U=ee,K.muted=!0,K.readyState>=1)try{K.currentTime=d,ee.pendingSeek=null}catch{}F(),K.play().then(()=>{if(U===ee){if(ee.pendingSeek!==null&&K.readyState>=1){let ye=ee.pendingSeek;ee.pendingSeek=null,ee.seekingToTarget=!0,ee.startedAt=Date.now();try{K.currentTime=ye}catch{}}he()}}).catch(()=>{U===ee&&(U=null,q(),K.muted=!1,F())})}function W(){if(!K)return;let X=!K.paused&&!K.ended;$e.textContent=X?"⏸":"▶";let me=K.currentTime||0,Fe=Number.isFinite(K.duration)?K.duration:0;z.textContent=`${Na(me)} / ${Na(Fe)}`;let d=Fe>0?Math.min(100,me/Fe*100):0;ce.style.width=`${d}%`,B.setAttribute("aria-valuenow",String(Math.round(d)));let N=K.playbackRate||1;we&&Pa.includes(Number(N))&&(we.value=String(N))}if(P){K=e.ownerDocument.createElement("audio"),K.preload="metadata",K.controls=!0,K.src=P;for(let me of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])me in K&&(K[me]=!0);K.setAttribute("aria-label",Q),k(".intermediate-player").append(K),u&&b?.(K),M(K,"play",W),M(K,"pause",()=>{W(),U&&U.pendingSeek===null&&!U.seekingToTarget&&(U=null,q(),K.muted=!1,F())}),M(K,"ended",()=>{U=null,q(),K.muted=!1,F(),W()}),M(K,"timeupdate",()=>{W(),U&&he()});let X=()=>{if(W(),U?.pendingSeek!==null&&U&&K.readyState>=1){let me=U.pendingSeek;U.pendingSeek=null,U.seekingToTarget=!0,U.startedAt=Date.now();try{K.currentTime=me}catch{}}};M(K,"loadedmetadata",X),M(K,"canplay",X),M(K,"seeked",()=>{if(U){if(U.pendingSeek!==null){X();return}if(K.currentTime>=U.start-1.2&&K.currentTime<=U.end+.25)U.seekingToTarget=!1,K.muted=!1;else if(Date.now()-U.startedAt<1200)try{K.currentTime=U.start}catch{}else U.seekingToTarget=!1,K.muted=!1;he()}}),M(K,"ratechange",W),M(K,"playing",()=>{Te.textContent=""}),M(K,"error",()=>{Te.textContent="暫時播唔到原聲，請檢查連線後重試。"}),W()}M($e,"click",()=>{K&&(U=null,q(),K.muted=!1,F(),K.paused?K.play().catch(()=>{}):K.pause())}),M(ue,"click",()=>{K&&(U=null,q(),K.muted=!1,F(),K.currentTime=Math.max(0,(K.currentTime||0)-5),W())}),M(Ae,"click",()=>{Ke=!Ke,Ae.setAttribute("aria-pressed",String(Ke)),F()}),M(we,"change",()=>{if(!K)return;let X=Number(we.value)||1;K.defaultPlaybackRate=X,K.playbackRate=X;try{localStorage.setItem("jp-study-narration-rate-v1",String(X))}catch{}W()}),M(B,"click",X=>{if(!K||!Number.isFinite(K.duration)||K.duration<=0)return;U=null,q(),K.muted=!1,F();let me=B.getBoundingClientRect(),Fe=Math.max(0,Math.min(1,(X.clientX-me.left)/me.width));K.currentTime=Fe*K.duration,W()});function te(){V.style.fontSize=`${D}rem`,Ne.disabled=D<=.96,x.disabled=D>=1.89}function je(){if(!Pe)return;let X=document.documentElement.dataset.theme==="dark";Pe.textContent=X?"切換日間模式":"切換夜間模式"}te(),je(),M(Ne,"click",()=>{D=Math.max(.95,Math.round((D-.1)*100)/100),Xr(D),te()}),M(x,"click",()=>{D=Math.min(1.9,Math.round((D+.1)*100)/100),Xr(D),te()}),M(Pe,"click",()=>{let X=document.querySelector("#theme-toggle");X&&X.click(),je()}),M(w,"click",()=>l?.()),M(Ee,"click",()=>{let X=ve.hidden;ve.hidden=!X,Ee.setAttribute("aria-expanded",String(X))}),M(Z,"click",()=>{let X=be.hidden;be.hidden=!X,Z.setAttribute("aria-expanded",String(X))}),M(document,"pointerdown",X=>{!ve.hidden&&!Ie.contains(X.target)&&(ve.hidden=!0,Ee.setAttribute("aria-expanded","false")),!be.hidden&&!Re.contains(X.target)&&(be.hidden=!0,Z.setAttribute("aria-expanded","false"))}),M(document,"keydown",X=>{X.key==="Escape"&&(g.hidden||G(),ve.hidden=!0,Ee.setAttribute("aria-expanded","false"),be.hidden=!0,Z.setAttribute("aria-expanded","false"))});function ie(){m.dataset.listeningModeState=R,m.dataset.companionTab=Y,m.querySelectorAll("[data-listening-mode]").forEach(X=>{X.setAttribute("aria-pressed",String(X.dataset.listeningMode===R))}),m.querySelectorAll("[data-companion-tab]").forEach(X=>{X.setAttribute("aria-selected",String(X.dataset.companionTab===Y))}),He.hidden=Y!=="part2",ge.hidden=Y!=="focus",re.hidden=Y!=="bilingual"}m.querySelectorAll("[data-listening-mode]").forEach(X=>{M(X,"click",()=>{R=X.dataset.listeningMode,ie(),window.scrollTo({top:0,behavior:"smooth"})})}),m.querySelectorAll("[data-companion-tab]").forEach(X=>{M(X,"click",()=>{Y=X.dataset.companionTab,ie()})}),M(k("[data-go-study]"),"click",()=>{R="study",Y="part2",ie(),He.scrollIntoView({behavior:"smooth",block:"start"})});let De=k("[data-toggle-furigana]"),xe=k("[data-toggle-translation]"),Ye=k("[data-toggle-blanks]");M(De,"click",()=>{ne=!ne,De.setAttribute("aria-pressed",String(ne)),_e(),_?.title&&(pe.innerHTML=Ut(_.title,_.titleTokens,ne))}),M(xe,"click",()=>{oe=!oe,xe.setAttribute("aria-pressed",String(oe)),_e()}),M(Ye,"click",()=>{c=!c,Ye.setAttribute("aria-pressed",String(c)),V.classList.toggle("is-hiding-blanks",c)});function Ve(X){let me=_?.focusExpressions?.find(Fe=>Fe.id===X);me&&(J=me.id,k("[data-modal-badge]").textContent=`重點表現 ${me.num}`,k("[data-modal-jp]").textContent=me.jp,k("[data-modal-kana]").textContent=me.kana,k("[data-modal-zh]").textContent=me.zh,k("[data-modal-use]").textContent=me.use,k("[data-modal-point]").textContent=me.point,ze(),g.hidden=!1)}function G(){g.hidden=!0,J=null}function ze(){if(!J)return;let X=I.has(J);$.textContent=X?"★ 已收藏":"☆ 收藏這句",$.setAttribute("aria-pressed",String(X))}M(k("[data-modal-close]"),"click",G),M(k("[data-modal-done]"),"click",G),M(g,"click",X=>{X.target===g&&G()}),M($,"click",()=>{J&&(I.has(J)?I.delete(J):I.add(J),za(A,I),ze(),Qe())});function _e(){if(!_?.scenes?.length)return;V.classList.toggle("is-hiding-blanks",c);let X=new Map;for(let me of _.scenes)for(let Fe of me.lines)X.has(Fe.speaker)||X.set(Fe.speaker,X.size%3);V.innerHTML=_.scenes.map((me,Fe)=>`<section class="listening-scene">
      <header class="listening-scene-head">
        <div class="listening-scene-titles">
          <span class="listening-scene-jp" lang="ja">[${o(me.label)}]</span>
          ${me.zhLabel?`<span class="listening-scene-zh">${o(me.zhLabel)}</span>`:""}
        </div>
        ${P&&Number.isFinite(me.start)&&Number.isFinite(me.end)?`<button type="button" class="paragraph-audio-button" data-play-scene="${o(me.id)}" aria-pressed="${U?.kind==="scene"&&U.id===me.id}" aria-label="播放場景 ${Fe+1}">▶ 播放本段</button>`:""}
      </header>
      <div class="listening-lines">
        ${me.lines.map(d=>{let N=oe||h.has(d.id),ee=U?.kind==="line"&&U.id===d.id,ye=P&&Number.isFinite(d.start)&&Number.isFinite(d.end),Le=En(d.tokens),Ge=X.get(d.speaker)??0;return`<article class="listening-line-card${ee?" is-playing":""}" data-line-id="${o(d.id)}">
            <div class="listening-line-head">
              <span class="listening-speaker" data-speaker-tone="${Ge}" lang="ja">${rs(d.speaker,ne)}</span>
              <div class="listening-line-actions">
                ${ye?`<button type="button" class="listening-action-btn listening-line-play" data-play-line="${o(d.id)}" aria-pressed="${ee}" title="只播放這一句" aria-label="播放這一句">${ee?"⏹":"▶"}</button>`:""}
                <button type="button" class="listening-action-btn" data-peek-line="${o(d.id)}" aria-pressed="${N}" title="查看中文翻譯">譯</button>
                ${Le?`<button type="button" class="listening-action-btn" data-focus-id="${o(Le)}" title="查看重點表現筆記" aria-label="查看重點表現筆記">筆</button>`:""}
              </div>
            </div>
            <div class="listening-utterance" lang="ja">${pa(d.tokens,ne)}</div>
            ${N&&d.zh?`<p class="listening-line-zh">${o(d.zh)}</p>`:""}
          </article>`}).join("")}
      </div>
    </section>`).join("")}M(V,"click",X=>{let me=X.target.closest("[data-focus-id]");if(me){Ve(me.dataset.focusId);return}let Fe=X.target.closest("[data-play-scene]");if(Fe){let ee=_?.scenes?.find(ye=>ye.id===Fe.dataset.playScene);ee&&le("scene",ee.id,ee.label,ee.start,ee.end);return}let d=X.target.closest("[data-play-line]");if(d){for(let ee of _?.scenes||[]){let ye=ee.lines.find(Le=>Le.id===d.dataset.playLine);if(ye){le("line",ye.id,`${ye.speaker}`,ye.start,ye.end);return}}return}let N=X.target.closest("[data-peek-line]");if(N){let ee=N.dataset.peekLine;h.has(ee)?h.delete(ee):h.add(ee),_e()}});function qe(){if(!_?.part2?.sections?.length){He.innerHTML='<p class="course-note">本課暫未加入「聞いてみましょう」互動理解題。</p>';return}let X=_.part2.sections.reduce((Fe,d)=>Fe+d.questions.length,0),me=_.part2.sections.reduce((Fe,d)=>Fe+d.questions.filter(N=>j.get(N.id)===N.answer).length,0);He.innerHTML=`<div class="listening-part2-head">
      <p class="listening-part2-intro">${o(_.part2.intro||"")}</p>
      <div class="listening-part2-score">
        <span>答對 ${me} / ${X} 題</span>
        ${j.size?'<button type="button" class="listening-reset-btn" data-reset-part2>重新作答</button>':""}
      </div>
    </div>
    ${_.part2.sections.map(Fe=>`<section class="listening-quiz-section">
      <h3 class="listening-quiz-heading">${o(Fe.title)}</h3>
      ${Fe.questions.map(d=>{let N=j.has(d.id)?j.get(d.id):null;return`<article class="listening-quiz-card">
          <p class="listening-quiz-prompt">${o(d.prompt)}</p>
          <div class="listening-quiz-options">
            ${d.options.map((ee,ye)=>{let Le="listening-quiz-opt";return N!==null&&(ye===d.answer?Le+=" is-correct":ye===N&&(Le+=" is-wrong")),`<button type="button" class="${Le}" data-quiz-q="${o(d.id)}" data-quiz-opt="${ye}"${N!==null?" disabled":""}>${o(ee)}</button>`}).join("")}
          </div>
          ${N!==null?`<p class="listening-quiz-explain ${N===d.answer?"is-ok":"is-bad"}">
            <strong>${N===d.answer?"✓ 答對了！":"✕ 再看看原對話："}</strong>${o(d.explain)}
          </p>`:""}
        </article>`}).join("")}
    </section>`).join("")}`}M(He,"click",X=>{if(X.target.closest("[data-reset-part2]")){j.clear(),qe();return}let me=X.target.closest("[data-quiz-q]");me&&(j.set(me.dataset.quizQ,Number(me.dataset.quizOpt)),qe())});function Qe(){let X=_?.focusExpressions||[];if(!X.length){ge.innerHTML='<p class="course-note">本課暫未加入重點句子清單。</p>';return}ge.innerHTML=`<div class="listening-focus-list">
      ${X.map(me=>{let Fe=I.has(me.id);return`<article class="listening-focus-card">
          <div class="listening-focus-card-top">
            <span class="listening-focus-num">${o(me.num)}</span>
            <button type="button" class="listening-star-icon" data-star-id="${o(me.id)}" aria-pressed="${Fe}" title="收藏重點句">${Fe?"★":"☆"}</button>
          </div>
          <p class="listening-focus-jp" lang="ja">${o(me.jp)}</p>
          <p class="listening-focus-zh">${o(me.zh)}</p>
          <p class="listening-focus-use">${o(me.use)}</p>
          <button type="button" class="listening-focus-more" data-open-focus="${o(me.id)}">查看詳細用法 →</button>
        </article>`}).join("")}
    </div>`}M(ge,"click",X=>{let me=X.target.closest("[data-star-id]");if(me){let d=me.dataset.starId;I.has(d)?I.delete(d):I.add(d),za(A,I),Qe();return}let Fe=X.target.closest("[data-open-focus]");Fe&&Ve(Fe.dataset.openFocus)});function it(){if(!_?.scenes?.length){re.innerHTML='<p class="course-note">本課暫未加入雙語對照。</p>';return}re.innerHTML=_.scenes.map(X=>`<section class="bilingual-block">
      <div class="bilingual-scene-title">[${o(X.label)}] ${X.zhLabel?`· ${o(X.zhLabel)}`:""}</div>
      ${X.lines.map(me=>`<div class="bilingual-pair">
        <p class="bilingual-ja" lang="ja"><strong>${o(me.speaker)}：</strong>${pa(me.tokens,!1)}</p>
        <p class="bilingual-zh">${o(me.zh||"")}</p>
      </div>`).join("")}
    </section>`).join("")}function et(){de.hidden=!0,se.hidden=!0,V.hidden=!1,Ce.hidden=!0,V.innerHTML=`<div class="listening-fallback-card">
      <h2>本課「話す・聞く」腳本整理中</h2>
      <p>目前 <strong>第 5 課（どう行ったらいいでしょうか）</strong> 已完成完整會話、底線重點句解說與「聞いてみましょう」互動理解練習。</p>
      <p>${P?"你仍可使用下方音訊播放器先聆聽本課原聲。":"本課音訊整理中。"}</p>
      <div class="listening-fallback-actions">
        <a class="course-primary" href="${Me("y4-intermediate-1-l05","listening")}">前往第 5 課聆聽</a>
        <a class="course-hero-sub" href="${Me(A,"reading")}">切換至本課閱讀</a>
      </div>
    </div>`,He.innerHTML='<p class="course-note">本課聆聽理解題尚未加入，請先使用下方音訊或切換至第 5 課體驗完整功能。</p>',ge.innerHTML='<p class="course-note">本課重點表現尚未加入。</p>',re.innerHTML='<p class="course-note">本課雙語對照尚未加入。</p>'}async function jt(){let X=r?.dialogueId||a?.local?.listening?.dialogueId,me=S?.publicListening,Fe=null;if(X)try{Fe=await(await i(s(X),"application/json")).json()}catch{Fe=null}if((!Fe||Fe.version!==1)&&me&&!ae.signal.aborted)try{let d=await fetch(me,{cache:"no-cache",mode:"cors",credentials:"omit",signal:ae.signal});d.ok&&(Fe=await d.json())}catch{Fe=null}if(!ae.signal.aborted){if(Fe?.version!==1||!Array.isArray(Fe.scenes)){et();return}_=Fe,de.hidden=!0,se.hidden=!1,V.hidden=!1,Ce.hidden=!1,_.title&&(pe.innerHTML=Ut(_.title,_.titleTokens,ne)),_.printedPages?.length&&(Se.textContent=`大家的日本語 ${L}，第 ${v} 課「話す・聞く」（印刷第 ${_.printedPages.join("、")} 頁）。原聲（${_.trackLabel||"ttrw.jp"}）由天天日文提供。`),_e(),qe(),Qe(),it()}}return ie(),jt(),{focusTarget:pe,dispose(){ae.abort(),q(),K&&(K.pause(),K.removeAttribute("src"),K.load())}}}function Ki(e,{lesson:t,metadata:a,module:n,assetUrl:r,privateFetch:s,openTools:i,applyRate:l,getRate:b,useY13Header:u=!1,catalog:A=[]}){let{key:T,course:L,lesson:v,previousKey:E,nextKey:f}=a,S=a.listening,P=S?.url||a.recording?.url||"",Q=S?.trackLabel?`課本原聲 · ${S.trackLabel}`:"課本原聲",O=S?.title||a.title,C=S?.titleTokens||a.titleTokens,ae=new AbortController,M=(W,te,je)=>W?.addEventListener(te,je,{signal:ae.signal}),ne=!0,oe=!1,c=!0,R="dialogue",Y=new Set,D=is(T),h=_i(T),I=null,j=null,_=null,m=e.ownerDocument.createElement("section");m.id="intermediate-listening-entry",m.className="intermediate-listening-shell jpy5-pilot-shell",m.dataset.lessonKey=T,m.dataset.view="listening",u?m.dataset.y13Study="true":m.dataset.jpy5Pilot="true",m.innerHTML=`${u?ua(t,A,"listening"):Zt(a,"listening")}
  <nav class="jpy5-secondary-nav" aria-label="聽力模式">
    <button type="button" data-listen-tab="dialogue" aria-pressed="true">完整會話</button>
    <button type="button" data-listen-tab="activities" aria-pressed="false">課本活動</button>
    <details class="jpy5-more-menu" data-jpy5-disclosure data-listen-more>
      <summary>更多練習</summary>
      <div class="jpy5-more-dropdown" role="group" aria-label="更多聽力練習">
        <button type="button" data-listen-tab="focus" aria-pressed="false">重點句子</button>
      </div>
    </details>
  </nav>

  <h1 class="book-sr-only">聽力</h1>

  <section class="jpy5-listening-stage" data-listen-pane="dialogue" aria-label="完整會話">
    <div class="jpy5-article-heading">
      <h2 class="jpy5-dialogue-heading" lang="ja" tabindex="-1" data-listening-title style="margin:.22em auto .42em;color:var(--book-ink);font:600 clamp(1.75rem,3.6vw,2.75rem)/1.4 var(--book-ja)">${Ut(O,C,!0)}</h2>
      <div class="jpy5-aids" data-listening-pills role="group" aria-label="會話輔助開關" hidden>
        <button type="button" data-toggle-furigana aria-pressed="true">假名</button>
        <button type="button" data-toggle-translation aria-pressed="false">全文翻譯</button>
        <button type="button" data-toggle-underlines aria-pressed="true">底線句</button>
      </div>
    </div>
    <p class="intermediate-reader-status" data-listening-status role="status">正在載入本課會話…</p>
    <div data-listening-dialogue hidden></div>
  </section>

  <section class="jpy5-dir-layout" data-listen-pane="activities" aria-label="課本活動" hidden>
    <div class="jpy5-activity-content" data-listen-activities></div>
  </section>

  <section class="jpy5-workbook" data-listen-pane="focus" aria-label="重點句子" hidden>
    <div data-listen-focus></div>
  </section>

  <footer class="jpy5-bottom-footer">
    <details class="jpy5-source-remarks">
      <summary>學習目標與資料來源</summary>
      ${S?.goal?`<p><strong>學習目標：</strong>${o(S.goal)}</p>`:""}
      <p data-listening-source-note>大家的日本語 ${o(L)}，第 ${v} 課「話す・聞く」。課本原聲由天天日文提供。</p>
    </details>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${Ha(E,"← 上一課",L)}${Ha(f,"下一課 →",L)}
    </nav>
  </footer>

  <div id="intermediate-listening-audio-dock" class="intermediate-audio-dock jpy5-audio-dock"${P?"":" hidden"}>
    <div class="intermediate-player"></div>
    <div class="audio-dock-bar">
      <button type="button" class="dock-play-btn" data-dock-play aria-label="播放或暫停課本原聲">▶</button>
      <div class="dock-center">
        <div class="dock-meta">
          <span class="dock-label" data-dock-label>${o(Q)}</span>
          <span class="dock-time" data-dock-time>0:00 / 0:00</span>
        </div>
        <div class="dock-track" data-dock-track role="slider" tabindex="0" aria-label="音訊進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="dock-fill" data-dock-fill></div>
        </div>
      </div>
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">${ss(b?b():1)}</select>
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">${Aa}<span>句</span></button>
    </div>
    <p data-audio-status role="status"></p>
  </div>

  <dialog class="jpy5-reader-preview" data-focus-dialog aria-labelledby="l05-focus-dialog-title">
    <div class="jpy5-preview-head">
      <h2 id="l05-focus-dialog-title" data-modal-badge>重點表現</h2>
      <button type="button" class="jpy5-preview-close" data-modal-close aria-label="關閉">✕</button>
    </div>
    <div class="jpy5-preview-body" style="gap:10px">
      <p lang="ja" data-modal-jp style="margin:0;font:600 1.35rem/1.6 var(--book-ja);color:var(--book-ink)"></p>
      <p lang="ja" data-modal-kana style="margin:0;color:var(--book-muted);font:500 .95rem/1.5 var(--book-ja)"></p>
      <div class="jpy5-note-formation"><strong style="display:block;margin-bottom:3px">中文意思</strong><span data-modal-zh></span></div>
      <div class="jpy5-note-extra"><strong>使用情境：</strong><span data-modal-use></span></div>
      <div class="jpy5-note-extra"><strong>表現重點：</strong><span data-modal-point></span></div>
      <div style="display:flex;justify-content:space-between;gap:8px;margin-top:6px;flex-wrap:wrap">
        <button type="button" class="jpy5-secondary-btn" data-modal-star>☆ 收藏這句</button>
        <button type="button" class="jpy5-primary-btn" data-modal-done>完成</button>
      </div>
    </div>
  </dialog>`,e.replaceChildren(m);let k=W=>m.querySelector(W),pe=k("[data-listening-title]"),se=k("[data-listening-pills]"),de=k("[data-listening-status]"),V=k("[data-listening-dialogue]"),Ce=k('[data-listen-pane="activities"]'),Se=k("[data-listen-activities]"),He=k("[data-listen-focus]"),ge=k("[data-listen-more]"),re=k("[data-listening-source-note]"),Ee=k("[data-focus-dialog]"),Ie=k("[data-modal-star]");qt(m,{signal:ae.signal,initialSize:Ht(1.15),onOpenTools:i});let ve=k("[data-dock-play]"),Z=k("[data-dock-label]"),Re=k("[data-dock-time]"),be=k("[data-dock-track]"),Pe=k("[data-dock-fill]"),Ne=k("[data-dock-speed]"),x=k("[data-dock-loop]"),w=k("[data-audio-status]"),g=null,$=null,J=null,ke=!1;function $e(){J!==null&&(clearTimeout(J),J=null)}function y(){m.querySelectorAll("[data-play-line]").forEach(W=>{let te=$?.kind==="line"&&$.id===W.dataset.playLine;W.setAttribute("aria-pressed",String(te)),W.textContent=W.hasAttribute("data-focus-play")?te?"⏹ 停止":"▶ 聽原句":te?"⏹":"▶"}),V.querySelectorAll(".jpy5-dialogue-card").forEach(W=>{W.classList.toggle("is-playing",$?.kind==="line"&&$.id===W.dataset.lineId)}),V.querySelectorAll("[data-play-scene]").forEach(W=>{let te=$?.kind==="scene"&&$.id===W.dataset.playScene;W.setAttribute("aria-pressed",String(te)),W.textContent=te?"⏹ 停止":"▶ 播放本段"}),Z&&($?$.kind==="scene"?Z.textContent=`正在播放：${$.label}`:Z.textContent=`單句播放：${$.label}${ke?"（重播中）":""}`:Z.textContent=Q)}function z(){if($e(),!(!$||!g)){if($.pendingSeek!==null){if(g.readyState>=1){let W=$.pendingSeek;$.pendingSeek=null,$.seekingToTarget=!0,$.startedAt=Date.now();try{g.currentTime=W}catch{}}J=setTimeout(z,25);return}if($.seekingToTarget){let W=g.currentTime>=$.start-1.2&&g.currentTime<=$.end+.25;if(!g.seeking&&(W||Date.now()-$.startedAt>1200))$.seekingToTarget=!1,g.muted=!1;else{J=setTimeout(z,25);return}}if(!g.seeking&&g.currentTime>=$.end-.02){if($.kind==="line"&&ke){$.seekingToTarget=!0,$.startedAt=Date.now();try{g.currentTime=$.start}catch{}J=setTimeout(z,25);return}$=null,g.pause(),y();return}!g.paused&&!g.seeking&&(g.muted=!1),g.paused||(J=setTimeout(z,25))}}function B(W,te,je,ie,De){if(!g||!Number.isFinite(ie)||!Number.isFinite(De))return;if(!g.paused&&$?.kind===W&&$.id===te){$=null,$e(),g.muted=!1,g.pause(),y();return}$e();let xe={kind:W,id:te,label:je,start:ie,end:De,pendingSeek:ie,seekingToTarget:!0,startedAt:Date.now()};if($=xe,g.muted=!0,g.readyState>=1)try{g.currentTime=ie,xe.pendingSeek=null}catch{}y(),g.play().then(()=>{if($===xe){if(xe.pendingSeek!==null&&g.readyState>=1){let Ye=xe.pendingSeek;xe.pendingSeek=null,xe.seekingToTarget=!0,xe.startedAt=Date.now();try{g.currentTime=Ye}catch{}}z()}}).catch(()=>{$===xe&&($=null,$e(),g.muted=!1,y())})}function ce(){if(!g)return;let W=!g.paused&&!g.ended;ve.textContent=W?"⏸":"▶";let te=g.currentTime||0,je=Number.isFinite(g.duration)&&g.duration>0?g.duration:I?.duration||0;Re.textContent=`${Na(te)} / ${Na(je)}`;let ie=je>0?Math.min(100,te/je*100):0;Pe.style.width=`${ie}%`,be.setAttribute("aria-valuenow",String(Math.round(ie)));let De=g.playbackRate||1;Ne&&Pa.includes(Number(De))&&(Ne.value=String(De))}if(P){g=e.ownerDocument.createElement("audio"),g.preload="metadata",g.controls=!0,g.src=P;for(let te of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])te in g&&(g[te]=!0);g.setAttribute("aria-label",Q),k(".intermediate-player").append(g),b&&l?.(g),M(g,"play",ce),M(g,"pause",()=>{ce(),$&&$.pendingSeek===null&&!$.seekingToTarget&&($=null,$e(),g.muted=!1,y())}),M(g,"ended",()=>{$=null,$e(),g.muted=!1,y(),ce()}),M(g,"timeupdate",()=>{ce(),$&&z()});let W=()=>{if(ce(),$?.pendingSeek!==null&&$&&g.readyState>=1){let te=$.pendingSeek;$.pendingSeek=null,$.seekingToTarget=!0,$.startedAt=Date.now();try{g.currentTime=te}catch{}}};M(g,"loadedmetadata",W),M(g,"canplay",W),M(g,"seeked",()=>{if($){if($.pendingSeek!==null){W();return}if(g.currentTime>=$.start-1.2&&g.currentTime<=$.end+.25)$.seekingToTarget=!1,g.muted=!1;else if(Date.now()-$.startedAt<1200)try{g.currentTime=$.start}catch{}else $.seekingToTarget=!1,g.muted=!1;z()}}),M(g,"ratechange",ce),M(g,"playing",()=>{w.textContent=""}),M(g,"error",()=>{w.textContent="暫時播唔到原聲，請檢查連線後重試。"}),ce()}M(ve,"click",()=>{g&&($=null,$e(),g.muted=!1,y(),g.paused?g.play().catch(()=>{}):g.pause())}),M(x,"click",()=>{ke=!ke,x.setAttribute("aria-pressed",String(ke)),y()}),M(Ne,"change",()=>{if(!g)return;let W=Number(Ne.value)||1;g.defaultPlaybackRate=W,g.playbackRate=W;for(let te of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])te in g&&(g[te]=!0);try{localStorage.setItem("jp-study-narration-rate-v1",String(W))}catch{}ce()}),M(be,"click",W=>{if(!g)return;let te=Number.isFinite(g.duration)&&g.duration>0?g.duration:I?.duration||0;if(!te)return;$=null,$e(),g.muted=!1,y();let je=be.getBoundingClientRect(),ie=Math.max(0,Math.min(1,(W.clientX-je.left)/je.width));g.currentTime=ie*te,ce()});function we(W){R=["dialogue","activities","focus"].includes(W)?W:"dialogue",m.querySelectorAll("[data-listen-pane]").forEach(te=>{te.hidden=te.dataset.listenPane!==R}),m.querySelectorAll("[data-listen-tab]").forEach(te=>{te.setAttribute("aria-pressed",String(te.dataset.listenTab===R))}),ge&&(ge.classList.toggle("is-active",R==="focus"),ge.open=!1),R==="activities"?j?.updateActive():j?.closeSheet(!1)}m.querySelectorAll("[data-listen-tab]").forEach(W=>{M(W,"click",()=>we(W.dataset.listenTab))});let ue=k("[data-toggle-furigana]"),Ae=k("[data-toggle-translation]"),Te=k("[data-toggle-underlines]");M(ue,"click",()=>{ne=!ne,ue.setAttribute("aria-pressed",String(ne)),q(),I?.title&&(pe.innerHTML=Ut(I.title,I.titleTokens,ne))}),M(Ae,"click",()=>{oe=!oe,Ae.setAttribute("aria-pressed",String(oe)),oe||Y.clear(),q()}),M(Te,"click",()=>{c=!c,Te.setAttribute("aria-pressed",String(c)),V.classList.toggle("is-hiding-underlines",!c)});function K(){if(!_)return;let W=D.has(_);Ie.textContent=W?"★ 已收藏":"☆ 收藏這句",Ie.setAttribute("aria-pressed",String(W))}function U(W){let te=I?.focusExpressions?.find(je=>je.id===W);te&&(_=te.id,k("[data-modal-badge]").textContent=`重點表現 ${te.num}`,k("[data-modal-jp]").textContent=te.jp,k("[data-modal-kana]").textContent=te.kana,k("[data-modal-zh]").textContent=te.zh,k("[data-modal-use]").textContent=te.use,k("[data-modal-point]").textContent=te.point,K(),Ee.open||Ee.showModal?.())}function fe(){Ee.open&&Ee.close(),_=null}M(k("[data-modal-close]"),"click",fe),M(k("[data-modal-done]"),"click",fe),M(Ee,"click",W=>{W.target===Ee&&fe()}),M(Ie,"click",()=>{_&&(D.has(_)?D.delete(_):D.add(_),za(T,D),K(),he())});function Ke(W){for(let te of I?.scenes||[])for(let je of te.lines||[])if(En(je.tokens)===W)return je;return null}function q(){if(!I?.scenes?.length)return;V.classList.toggle("is-hiding-underlines",!c);let W=new Map;for(let te of I.scenes)for(let je of te.lines)W.has(je.speaker)||W.set(je.speaker,W.size%3);V.innerHTML=I.scenes.map((te,je)=>`<section class="jpy5-scene-block">
      <header class="jpy5-scene-head">
        <div class="jpy5-scene-title"><span lang="ja">${o(te.label)}</span>${te.zhLabel?` · ${o(te.zhLabel)}`:""}</div>
        ${P&&Number.isFinite(te.start)&&Number.isFinite(te.end)?`<button type="button" class="jpy5-scene-play" data-play-scene="${o(te.id)}" aria-pressed="${$?.kind==="scene"&&$.id===te.id}" aria-label="播放場景 ${je+1}">▶ 播放本段</button>`:""}
      </header>
      <div class="jpy5-dialogue-list">
        ${te.lines.map(ie=>{let De=oe||Y.has(ie.id),xe=$?.kind==="line"&&$.id===ie.id,Ye=P&&Number.isFinite(ie.start)&&Number.isFinite(ie.end),Ve=En(ie.tokens),G=W.get(ie.speaker)??0;return`<article class="jpy5-dialogue-card${xe?" is-playing":""}" data-line-id="${o(ie.id)}">
            <div class="jpy5-dialogue-head">
              <span class="jpy5-speaker-badge" data-speaker-tone="${G}" lang="ja">${rs(ie.speaker,ne)}</span>
              <div class="jpy5-line-tools">
                ${Ye?`<button type="button" class="jpy5-line-btn" data-play-line="${o(ie.id)}" aria-pressed="${xe}" title="播放這一句" aria-label="播放這一句">${xe?"⏹":"▶"}</button>`:""}
                <button type="button" class="jpy5-line-btn" data-peek-line="${o(ie.id)}" aria-pressed="${De}" title="查看翻譯">譯</button>
                ${Ve?`<button type="button" class="jpy5-line-btn" data-focus-id="${o(Ve)}" title="表現筆記" aria-label="查看表現筆記">筆</button>`:""}
              </div>
            </div>
            <p class="jpy5-utterance" lang="ja">${pa(ie.tokens,ne,"jpy5-focus-phrase")}</p>
            ${De&&ie.zh?`<p class="jpy5-line-zh">${o(ie.zh)}</p>`:""}
          </article>`}).join("")}
      </div>
    </section>`).join("")}M(V,"click",W=>{let te=W.target.closest("[data-focus-id]");if(te){U(te.dataset.focusId);return}let je=W.target.closest("[data-play-scene]");if(je){let xe=I?.scenes?.find(Ye=>Ye.id===je.dataset.playScene);xe&&B("scene",xe.id,xe.label,xe.start,xe.end);return}let ie=W.target.closest("[data-play-line]");if(ie){for(let xe of I?.scenes||[]){let Ye=xe.lines.find(Ve=>Ve.id===ie.dataset.playLine);if(Ye){B("line",Ye.id,Ye.speaker,Ye.start,Ye.end);return}}return}let De=W.target.closest("[data-peek-line]");if(De){let xe=De.dataset.peekLine;if(oe){oe=!1,Ae.setAttribute("aria-pressed","false");for(let Ye of I?.scenes||[])for(let Ve of Ye.lines)Ve.id!==xe&&Y.add(Ve.id)}else Y.has(xe)?Y.delete(xe):Y.add(xe);q()}});function F(){let W=I?.part2?.sections||[];if(!W.length){Se.innerHTML='<div class="jpy5-empty-card"><p>本課暫未加入課本活動。</p></div>';return}let te=W.reduce((ie,De)=>ie+De.questions.length,0),je=W.reduce((ie,De)=>ie+De.questions.filter(xe=>h.get(xe.id)===xe.answer).length,0);Se.innerHTML=`<div class="jpy5-activity-banner">
      <p>${o(I.part2.intro||"2. 聞いてみましょう")}</p>
      <div class="jpy5-activity-score">
        <span>答對 ${je} / ${te} 題</span>
        ${h.size?'<button type="button" class="jpy5-secondary-btn" data-reset-activities>重新作答</button>':""}
      </div>
    </div>
    ${W.map(ie=>{let De=ie.id==="content"?"內容理解":ie.id==="expression"?"表現理解":ie.title;return`<section class="jpy5-activity-section" id="l05-listen-sec-${o(ie.id)}" tabindex="-1">
        <h2>2. 聞いてみましょう · ${o(De)}</h2>
        ${ie.questions.map(xe=>{let Ye=h.has(xe.id)?h.get(xe.id):null,Ve=xe.options.length===2;return`<article class="jpy5-question-card">
            <p class="jpy5-question-prompt">${o(xe.prompt)}</p>
            <div class="jpy5-choice-grid${Ve?" is-binary":""}">
              ${xe.options.map((G,ze)=>{let _e="jpy5-choice-btn";return Ye!==null&&(ze===xe.answer?_e+=" is-correct":ze===Ye&&(_e+=" is-wrong")),`<button type="button" class="${_e}" data-quiz-q="${o(xe.id)}" data-quiz-opt="${ze}"${Ye!==null?" disabled":""}>
                  ${Ve?"":`<span class="jpy5-choice-letter">${String.fromCharCode(65+ze)}</span>`}
                  <span>${o(G)}</span>
                </button>`}).join("")}
            </div>
            ${Ye!==null?`<div class="jpy5-feedback-box${Ye===xe.answer?"":" is-wrong"}">
              <strong>${Ye===xe.answer?"答對了":"再核對原對話"}：</strong>${o(xe.explain)}
            </div>`:""}
          </article>`}).join("")}
      </section>`}).join("")}`,j?j.updateActive():j=Ta({host:Ce,sidebarMount:Se,title:"課本活動目錄",ariaLabel:"課本活動目錄",idPrefix:"l05-listen-toc",signal:ae.signal,items:W.map((ie,De)=>({targetId:`l05-listen-sec-${ie.id}`,group:"2. 聞いてみましょう",badge:`${De+1}`,label:ie.id==="content"?"內容理解":ie.id==="expression"?"表現理解":ie.title,meta:`${ie.questions.length} 題`}))})}M(Se,"click",W=>{if(W.target.closest("[data-reset-activities]")){h.clear(),es(T,h),F();return}let te=W.target.closest("[data-quiz-q]");te&&(h.set(te.dataset.quizQ,Number(te.dataset.quizOpt)),es(T,h),F())});function he(){let W=I?.focusExpressions||[];if(!W.length){He.innerHTML='<div class="jpy5-empty-card"><p>本課暫未加入重點句子。</p></div>';return}He.innerHTML=`<div class="jpy5-grammar-main">
      ${W.map(te=>{let je=D.has(te.id),ie=Ke(te.id),De=ie&&P&&Number.isFinite(ie.start)&&Number.isFinite(ie.end),xe=ie&&$?.kind==="line"&&$.id===ie.id;return`<article class="jpy5-note-card">
          <div class="jpy5-note-topline">
            <span class="jpy5-note-num">重點表現 ${o(te.num)}</span>
            <div style="display:flex;gap:6px;align-items:center">
              ${De?`<button type="button" class="jpy5-secondary-btn" data-play-line="${o(ie.id)}" data-focus-play aria-pressed="${xe}">${xe?"⏹ 停止":"▶ 聽原句"}</button>`:""}
              <button type="button" class="jpy5-secondary-btn" data-star-id="${o(te.id)}" aria-pressed="${je}" aria-label="收藏重點句">${je?"★ 已收藏":"☆ 收藏"}</button>
            </div>
          </div>
          <h2 class="jpy5-note-pattern" lang="ja">${o(te.jp)}</h2>
          <p class="jpy5-note-meaning">${o(te.zh)}</p>
          <div class="jpy5-note-formation"><strong>使用情境</strong>${o(te.use)}</div>
          <p style="margin:0;line-height:1.75;font-size:.92rem">${o(te.point)}</p>
        </article>`}).join("")}
    </div>`}M(He,"click",W=>{let te=W.target.closest("[data-star-id]");if(te){let ie=te.dataset.starId;D.has(ie)?D.delete(ie):D.add(ie),za(T,D),he();return}let je=W.target.closest("[data-play-line]");if(je)for(let ie of I?.scenes||[]){let De=ie.lines.find(xe=>xe.id===je.dataset.playLine);if(De){B("line",De.id,De.speaker,De.start,De.end);return}}});async function le(){let W=n?.dialogueId||t?.local?.listening?.dialogueId,te=S?.publicListening,je=null;if(W)try{je=await(await s(r(W),"application/json")).json()}catch{je=null}if((!je||je.version!==1)&&te&&!ae.signal.aborted)try{let ie=await fetch(te,{cache:"no-cache",mode:"cors",credentials:"omit",signal:ae.signal});ie.ok&&(je=await ie.json())}catch{je=null}if(!ae.signal.aborted){if(je?.version!==1||!Array.isArray(je.scenes)){de.hidden=!0,se.hidden=!0,V.hidden=!1;let ie=m.querySelector('[data-listen-tab="activities"]');ie&&(ie.hidden=!0),ge&&(ge.hidden=!0),V.innerHTML=`<article class="jpy5-empty-card">
        <h2 style="margin:0 0 8px;font-size:1.1rem">第 ${v} 課「話す・聞く」腳本整理中</h2>
        <p style="margin:0 0 14px;color:var(--book-muted)">${P?"你可先使用下方播放器聆聽本課課本原聲，或切換至本課閱讀、生字、文法與練習。":"本課音訊整理中。"}</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <a class="jpy5-primary-btn" href="${Me(T,"reading")}">前往本課閱讀 →</a>
          <a class="jpy5-secondary-btn" href="${Me("y4-intermediate-1-l05","listening")}">查看第 5 課完整聽力範例</a>
        </div>
      </article>`;return}I=je,de.hidden=!0,se.hidden=!1,V.hidden=!1,I.title&&(pe.innerHTML=Ut(I.title,I.titleTokens,ne)),I.printedPages?.length&&(re.textContent=`大家的日本語 ${L}，第 ${v} 課「話す・聞く」（印刷第 ${I.printedPages.join("、")} 頁）。原聲（${I.trackLabel||"MP3 18"}）由天天日文提供。`),ce(),q(),F(),he()}}return we("dialogue"),le(),{focusTarget:pe,dispose(){j?.dispose(),ae.abort(),$e(),g&&(g.pause(),g.removeAttribute("src"),g.load())}}}var ls="jp-study-intermediate-reader-text-size-v1",Yi="jp-study-theme";function Vi(){try{let e=Number(localStorage.getItem(ls));return e>=.95&&e<=1.9?e:1.05}catch{return 1.05}}function Zi(e){try{localStorage.setItem(ls,String(e))}catch{}}function Ba(e,t,a,n){if(!e)return"";let r=/^y(\d)-intermediate-1-l(\d{2})$/.exec(e);if(!r)return"";let[,s,i]=r;return`<a href="${Me(e,n)}">${t}<small>第 ${s} 學年 · ${o(a)} · 第 ${Number(i)} 課</small></a>`}function Gt(e){let t=[...e];for(let a=t.length-1;a>0;a-=1){let n=Math.floor(Math.random()*(a+1));[t[a],t[n]]=[t[n],t[a]]}return t}function Ui(e){if(!e)return"";let t=[];return e.bookmarked&&t.push('<span class="study-badge is-star">★</span>'),e.status==="known"?t.push('<span class="study-badge is-known">已熟</span>'):e.status==="hard"&&t.push('<span class="study-badge is-hard">待溫</span>'),t.join("")}function cs(e,t){if(It(t?.metadata?.key))return Gi(e,t);let{lesson:a,metadata:n,type:r,records:s=[],references:i=[],lessonQuestions:l=[],reviewProgress:b={cards:{}},itemId:u=null,openReview:A,openTools:T,savePosition:L,speak:v}=t,{key:E,year:f,course:S,lesson:P,title:Q,previousKey:O,nextKey:C}=n,ae=new AbortController,M=(re,Ee,Ie)=>re?.addEventListener(Ee,Ie,{signal:ae.signal}),ne=Vi(),oe=e.ownerDocument.createElement("section");oe.id="intermediate-study-entry",oe.className="intermediate-study-shell",oe.dataset.lessonKey=E,oe.dataset.view=r,oe.style.setProperty("--intermediate-text-size",`${ne}rem`);let c=r==="vocabulary"?`生字表 · ${s.length} 詞`:r==="grammar"?`文法重點 · ${s.length} 項`:"本課綜合練習";oe.innerHTML=`<header class="intermediate-header">
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${nt(f,E)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="intermediate-study-menu">
            <span>第 ${P} 課 · ${o(Q)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="intermediate-study-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${f} 學年 · ${o(S)}</p>
            ${pt.map(re=>`<a href="${Me(re.key,r)}"${re.key===E?' aria-current="page"':""}>
              <span>第 ${re.lesson} 課 · ${o(re.title)}</span>${re.key===E?"<small>目前</small>":""}
            </a>`).join("")}
          </div>
        </div>
      </div>
      <div class="intermediate-nav-right">
        <div data-reader-display-group>
          <button type="button" class="intermediate-aa-btn" data-reader-display aria-expanded="false" aria-controls="study-display-settings" title="字體與外觀">Aa</button>
          <div id="study-display-settings" data-reader-display-settings role="group" aria-label="字體與外觀設定" hidden>
            <span class="display-setting-label">正文字體</span>
            <div class="display-size-row">
              <button type="button" data-reader-smaller aria-label="縮小正文字體">A−</button>
              <button type="button" data-reader-larger aria-label="放大正文字體">A＋</button>
            </div>
            <button type="button" class="display-theme-btn" data-reader-theme>切換夜間模式</button>
          </div>
        </div>
        <button type="button" data-intermediate-tools aria-haspopup="dialog" aria-controls="tools-dialog">⚙ 工具</button>
      </div>
    </div>
    <nav data-intermediate-tabs aria-label="本課學習活動">
      ${Object.entries(Xe).map(([re,Ee])=>`<a href="${Me(E,re)}"${re===r?' aria-current="page"':""}>${Ee}</a>`).join("")}
    </nav>
  </header>

  <div class="intermediate-study-body" data-study-body>
    <div class="intermediate-title-block">
      <p class="intermediate-kicker">第 ${f} 學年 · ${o(S)} · 第 ${P} 課</p>
      <h1 class="official-reader-title" tabindex="-1">${o(c)}</h1>
    </div>
    <div data-study-main></div>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${Ba(O,"← 上一課",S,r)}${Ba(C,"下一課 →",S,r)}
    </nav>
  </div>`,e.replaceChildren(oe);let R=re=>oe.querySelector(re),Y=R(".official-reader-title"),D=R("[data-study-main]"),h=R("[data-lesson-picker-group]"),I=R("[data-lesson-picker]"),j=R("[data-lesson-picker-menu]"),_=R("[data-reader-display-group]"),m=R("[data-reader-display]"),k=R("[data-reader-display-settings]"),pe=R("[data-reader-smaller]"),se=R("[data-reader-larger]"),de=R("[data-reader-theme]"),V=R("[data-intermediate-tools]");function Ce(){de.textContent=document.documentElement.dataset.theme==="dark"?"切換米白模式":"切換夜間模式"}function Se(re){ne=Math.min(1.6,Math.max(.95,Math.round((ne+re)*100)/100)),oe.style.setProperty("--intermediate-text-size",`${ne}rem`),pe.disabled=ne<=.95,se.disabled=ne>=1.6,re&&Zi(ne)}Se(0),Ce(),M(I,"click",()=>{let re=I.getAttribute("aria-expanded")==="true";I.setAttribute("aria-expanded",String(!re)),j.hidden=re,m.setAttribute("aria-expanded","false"),k.hidden=!0}),M(m,"click",()=>{let re=m.getAttribute("aria-expanded")==="true";m.setAttribute("aria-expanded",String(!re)),k.hidden=re,I.setAttribute("aria-expanded","false"),j.hidden=!0}),M(document,"click",re=>{!k.hidden&&!_.contains(re.target)&&(m.setAttribute("aria-expanded","false"),k.hidden=!0),!j.hidden&&!h.contains(re.target)&&(I.setAttribute("aria-expanded","false"),j.hidden=!0)}),M(pe,"click",()=>Se(-.1)),M(se,"click",()=>Se(.1)),M(de,"click",()=>{let re=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=re;try{localStorage.setItem(Yi,re)}catch{}Ce()}),M(V,"click",()=>T?.());let He=b?.cards||{};if(r==="vocabulary"){let ie=function(G=null){let ze=be.find(qe=>qe.id===Pe)||be[0],_e=s.filter(ze.match);if(Ne==="wrong"?_e=_e.filter(qe=>Z.status[qe.id]==="wrong"):Ne==="right"?_e=_e.filter(qe=>Z.status[qe.id]==="right"):Ne==="starred"&&(_e=_e.filter(qe=>Z.stars.has(qe.id))),x=Z.shuffled?Gt(_e):_e,G){let qe=x.findIndex(Qe=>Qe.id===G);w=qe>=0?qe:0}else w=Math.min(w,Math.max(0,x.length-1));g=!1,xe(),De()},De=function(){let G=s.filter(qe=>Z.status[qe.id]==="right").length,ze=s.filter(qe=>Z.status[qe.id]==="wrong").length,_e=Z.stars.size;W.innerHTML=`<span><strong>${s.length}</strong> 全部詞彙</span>
        <span><strong>${G}</strong> 答對</span>
        <span><strong>${ze}</strong> 答錯</span>
        <span><strong>${_e}</strong> 收藏</span>`,Ae.textContent=x.length?`第 ${w+1} / ${x.length} 張 · 答對 ${G} · 答錯 ${ze} · 收藏 ${_e}`:`目前篩選無符合詞彙（共 ${s.length} 詞）`,te.max=String(Math.max(1,x.length)),te.value=x.length?String(w+1):"",je.textContent=`/ ${x.length}`},xe=function(){let G=x[w];if(!G){B.textContent="沒有符合條件的卡片",ce.innerHTML='<p class="vocab-wb-empty">請在「設定」切換回「全部」或其他分類。</p>',we.hidden=!0,ue.hidden=!0,y.disabled=!0,Te.setAttribute("aria-pressed","false"),K.textContent="☆",De();return}y.disabled=!1,ue.hidden=!1;let ze=Z.status[G.id],_e=ze==="right"?" · ✓ 已答對":ze==="wrong"?" · ✕ 待重溫":"";B.textContent=`${w+1} / ${x.length}${G.section?` · ${G.section}`:""}${G.category?` · ${G.category}`:""}${_e}`;let qe=Z.direction==="reverse"&&G.kanji,Qe=qe?G.kanji:G.kana||G.kanji,it=qe?G.kana:G.kanji&&G.kanji!==G.kana?G.kanji:"";ce.innerHTML=`<div class="vocab-front-main" lang="ja">${o(Qe)}</div>`,we.innerHTML=`${it?`<div class="vocab-back-alt" lang="ja">${o(it)}</div>`:""}
        <div class="vocab-back-zh">${o(G.meaningZh||"")}</div>
        ${vt(G)}`,we.hidden=!g,y.setAttribute("aria-expanded",String(g)),ue.textContent=g?"點擊或按 Space 回到正面":"點擊或按 Space 翻面";let et=Z.stars.has(G.id);Te.setAttribute("aria-pressed",String(et)),K.textContent=et?"★":"☆",De()},Ye=function(){let G=be.find(qe=>qe.id===$)||be[0],ze=J.trim().toLowerCase(),_e=s.filter(qe=>G.match(qe)?ze?[qe.kanji,qe.kana,qe.meaningZh,qe.category].some(Qe=>typeof Qe=="string"&&Qe.toLowerCase().includes(ze)):!0:!1);if(q.textContent=`顯示 ${_e.length} / ${s.length} 詞`,!_e.length){Ke.innerHTML='<p class="study-empty">找不到符合條件的詞彙。</p>';return}Ke.innerHTML=_e.map((qe,Qe)=>{let it=Z.status[qe.id],et=Z.stars.has(qe.id);return`<div class="vocab-list-item${x[w]?.id===qe.id?" is-current":""}" id="source-${o(qe.id)}">
          <button type="button" class="vocab-list-row" data-pick-word="${o(qe.id)}">
            <span class="vocab-list-num">${qe.sourceOrder||Qe+1}</span>
            <div class="vocab-list-info">
              <strong class="vocab-list-jp-main" lang="ja">${o(qe.kanji||qe.kana)}</strong>
              ${qe.kanji&&qe.kana&&qe.kanji!==qe.kana?`<span class="vocab-list-kana" lang="ja">${o(qe.kana)}</span>`:""}
              <span class="vocab-list-zh">${o(qe.meaningZh||"")}</span>
              <span class="vocab-list-meta">
                ${qe.category?`<span>${o(qe.category)}</span>`:""}
                ${qe.section?`<span>${o(qe.section)}</span>`:""}
                ${et?'<span class="is-star">★</span>':""}
                ${it==="right"?'<span class="is-ok">✓</span>':it==="wrong"?'<span class="is-err">✕</span>':""}
              </span>
            </div>
          </button>
          <button type="button" class="vocab-wb-speak-btn" data-speak-word="${o(qe.id)}" aria-label="朗讀 ${o(qe.kanji||qe.kana)}" title="朗讀發音">${Ee}</button>
        </div>`}).join("")},Ve=function(G){x.length&&(w=(w+G+x.length)%x.length,g=!1,xe(),fe.hidden||Ye())},re=`jp-study-vocab-wb-v2:${E}`,Ee='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>',Ie=G=>{if(!G)return;let ze=G.kana||G.kanji||"";if(ze){if(typeof v=="function"){v(ze);return}try{window.speechSynthesis?.cancel();let _e=new SpeechSynthesisUtterance(ze);_e.lang="ja-JP",window.speechSynthesis?.speak(_e)}catch{}}},Z=(()=>{try{let G=JSON.parse(localStorage.getItem(re)||"{}");return{status:G.status&&typeof G.status=="object"?G.status:{},stars:new Set(Array.isArray(G.stars)?G.stars:[]),direction:G.direction==="normal"?"normal":"reverse",shuffled:!!G.shuffled}}catch{return{status:{},stars:new Set,direction:"reverse",shuffled:!1}}})(),Re=()=>{try{localStorage.setItem(re,JSON.stringify({status:Z.status,stars:[...Z.stars],direction:Z.direction,shuffled:Z.shuffled}))}catch{}},be=[{id:"all",label:"全部",match:()=>!0},{id:"grammar",label:"文法",match:G=>G.section==="文法・練習"},{id:"speaking",label:"會話",match:G=>G.section==="話す・聞く"},{id:"reading",label:"閱讀",match:G=>G.section==="読む・書く"},{id:"proper",label:"固有名詞",match:G=>G.section==="固有名詞"}].filter(G=>G.id==="all"||s.some(G.match)),Pe="all",Ne="all",x=[...s],w=0,g=!1,$="all",J="",ke=oe.querySelector(".intermediate-title-block");ke&&(ke.hidden=!0),D.innerHTML=`<div class="vocab-wb">
      <header class="vocab-wb-heading">
        <div>
          <p class="vocab-wb-kicker">第 ${f} 學年 · ${o(S)} · 第 ${P} 課</p>
          <h1 class="vocab-wb-title" tabindex="-1">生字</h1>
        </div>
        <div class="vocab-wb-head-actions">
          <button type="button" class="vocab-wb-btn" data-vocab-list-toggle aria-expanded="false" aria-controls="vocab-wb-list-panel">詞表與搜尋</button>
          <button type="button" class="vocab-wb-btn" data-vocab-settings-open aria-haspopup="dialog" aria-controls="vocab-wb-settings">設定</button>
        </div>
      </header>

      <section class="vocab-wb-layout" aria-label="生字記憶卡">
        <div class="vocab-wb-card-col" data-vocab-card-col>
          <div class="vocab-wb-card-wrap">
            <button type="button" class="vocab-wb-card" data-vocab-card aria-expanded="false" aria-label="點擊翻面">
              <span class="vocab-wb-card-kicker" data-card-kicker></span>
              <div class="vocab-wb-card-front" data-card-front></div>
              <div class="vocab-wb-card-back" data-card-back hidden></div>
              <small class="vocab-wb-flip-hint" data-flip-hint>點擊或按 Space 翻面</small>
            </button>
            <button type="button" class="vocab-wb-speak-btn vocab-wb-card-speak" data-card-speak aria-label="朗讀這個生字" title="朗讀發音">${Ee}</button>
          </div>

          <div class="vocab-wb-actions" role="group" aria-label="記憶卡操作">
            <button type="button" data-act="prev" aria-label="上一張"><span aria-hidden="true">←</span><small>上一張</small></button>
            <button type="button" class="is-danger" data-act="wrong" aria-label="答錯"><span aria-hidden="true">✕</span><small>答錯</small></button>
            <button type="button" data-act="star" aria-label="收藏" aria-pressed="false"><span aria-hidden="true" data-star-icon>☆</span><small>收藏</small></button>
            <button type="button" class="is-success" data-act="right" aria-label="答對"><span aria-hidden="true">✓</span><small>答對</small></button>
            <button type="button" data-act="next" aria-label="下一張"><span aria-hidden="true">→</span><small>下一張</small></button>
          </div>

          <div class="vocab-wb-foot">
            <span data-vocab-progress></span>
            <button type="button" class="vocab-wb-link-btn" data-open-global-deck>開啟跨課閃卡 →</button>
          </div>
        </div>

        <section class="vocab-wb-list-col" id="vocab-wb-list-panel" aria-label="詞表與搜尋" hidden>
          <div class="vocab-wb-list-head">
            <h2>詞彙表</h2>
            <span data-list-count role="status"></span>
          </div>
          <div class="vocab-wb-list-tools">
            <select data-list-section aria-label="詞彙表分類">
              ${be.map(G=>`<option value="${G.id}">${G.id==="all"?"全部分類":o(G.label)}</option>`).join("")}
            </select>
            <input type="search" data-list-search placeholder="假名、漢字或中文" aria-label="搜尋詞彙">
          </div>
          <div class="vocab-wb-list" data-vocab-list></div>
        </section>
      </section>

      <dialog id="vocab-wb-settings" class="vocab-settings-dialog" aria-labelledby="vocab-settings-title">
        <div class="vocab-settings-head">
          <h2 id="vocab-settings-title">生字記憶卡設定</h2>
          <form method="dialog"><button type="submit" class="vocab-wb-btn" autofocus>完成</button></form>
        </div>
        <fieldset class="vocab-setting-field">
          <legend>詞彙分類</legend>
          <div class="vocab-setting-chips" data-setting-sections>
            ${be.map(G=>{let ze=s.filter(G.match).length;return`<button type="button" data-vocab-section="${G.id}" aria-pressed="${G.id==="all"}">${o(G.label)} ${ze}</button>`}).join("")}
          </div>
        </fieldset>
        <fieldset class="vocab-setting-field">
          <legend>翻卡方向與次序</legend>
          <div class="vocab-mode-row">
            <div class="vocab-segmented">
              <button type="button" data-vocab-dir="reverse" aria-pressed="${Z.direction==="reverse"}">漢字 → 假名・中文</button>
              <button type="button" data-vocab-dir="normal" aria-pressed="${Z.direction==="normal"}">假名 → 漢字・中文</button>
            </div>
            <button type="button" class="vocab-wb-btn" data-vocab-shuffle aria-pressed="${Z.shuffled}">${Z.shuffled?"隨機模式":"循序模式"}</button>
          </div>
        </fieldset>
        <fieldset class="vocab-setting-field">
          <legend>重溫範圍</legend>
          <div class="vocab-setting-chips" data-setting-filters>
            <button type="button" data-vocab-filter="all" aria-pressed="true">全部</button>
            <button type="button" data-vocab-filter="wrong" aria-pressed="false">答錯</button>
            <button type="button" data-vocab-filter="right" aria-pressed="false">答對</button>
            <button type="button" data-vocab-filter="starred" aria-pressed="false">收藏</button>
          </div>
        </fieldset>
        <fieldset class="vocab-setting-field">
          <legend>卡片編號</legend>
          <div class="vocab-jump-row">
            <label for="vocab-wb-jump">跳至</label>
            <input id="vocab-wb-jump" data-vocab-jump type="number" min="1" max="${s.length}" inputmode="numeric">
            <span data-vocab-jump-total>/ ${s.length}</span>
          </div>
        </fieldset>
        <div class="vocab-settings-summary" data-vocab-summary></div>
        <button type="button" class="vocab-reset-btn" data-vocab-reset>清除本課詞彙進度</button>
      </dialog>
    </div>`;let $e=D.querySelector("[data-vocab-card-col]"),y=D.querySelector("[data-vocab-card]"),z=D.querySelector("[data-card-speak]"),B=D.querySelector("[data-card-kicker]"),ce=D.querySelector("[data-card-front]"),we=D.querySelector("[data-card-back]"),ue=D.querySelector("[data-flip-hint]"),Ae=D.querySelector("[data-vocab-progress]"),Te=D.querySelector('[data-act="star"]'),K=D.querySelector("[data-star-icon]"),U=D.querySelector("[data-vocab-list-toggle]"),fe=D.querySelector("#vocab-wb-list-panel"),Ke=D.querySelector("[data-vocab-list]"),q=D.querySelector("[data-list-count]"),F=D.querySelector("[data-list-section]"),he=D.querySelector("[data-list-search]"),le=D.querySelector("#vocab-wb-settings"),W=D.querySelector("[data-vocab-summary]"),te=D.querySelector("[data-vocab-jump]"),je=D.querySelector("[data-vocab-jump-total]");M(y,"click",()=>{x.length&&(g=!g,xe())}),M(z,"click",G=>{G.stopPropagation(),Ie(x[w])}),D.querySelectorAll("[data-act]").forEach(G=>{M(G,"click",()=>{let ze=x[w],_e=G.dataset.act;if(_e==="prev")return Ve(-1);if(_e==="next")return Ve(1);ze&&(_e==="star"?(Z.stars.has(ze.id)?Z.stars.delete(ze.id):Z.stars.add(ze.id),Re(),xe(),fe.hidden||Ye()):(_e==="right"||_e==="wrong")&&(Z.status[ze.id]=_e,Re(),x.length>1?Ve(1):xe(),fe.hidden||Ye()))})}),M(document,"keydown",G=>{if(le.open)return;let ze=G.target?.tagName;["INPUT","TEXTAREA","SELECT"].includes(ze)||(G.code==="Space"?(G.preventDefault(),x.length&&(g=!g,xe())):G.key==="ArrowLeft"?Ve(-1):G.key==="ArrowRight"&&Ve(1))}),M(U,"click",()=>{let G=fe.hidden;fe.hidden=!G,$e.hidden=G,U.setAttribute("aria-expanded",String(G)),U.textContent=G?"返回記憶卡":"詞表與搜尋",G&&Ye()}),M(F,"change",()=>{$=F.value,Ye()}),M(he,"input",()=>{J=he.value,Ye()}),M(Ke,"click",G=>{let ze=G.target.closest("[data-speak-word]");if(ze){G.stopPropagation();let it=s.find(et=>et.id===ze.dataset.speakWord);it&&Ie(it);return}let _e=G.target.closest("[data-pick-word]");if(!_e)return;let qe=_e.dataset.pickWord,Qe=x.findIndex(it=>it.id===qe);Qe>=0?(w=Qe,g=!1,xe()):(Pe="all",Ne="all",ie(qe)),fe.hidden=!0,$e.hidden=!1,U.setAttribute("aria-expanded","false"),U.textContent="詞表與搜尋"}),M(D.querySelector("[data-vocab-settings-open]"),"click",()=>le.showModal?.()),M(D.querySelector("[data-open-global-deck]"),"click",()=>{L?.(),A?.(a,"vocabulary")}),le.querySelectorAll("[data-vocab-section]").forEach(G=>{M(G,"click",()=>{Pe=G.dataset.vocabSection,le.querySelectorAll("[data-vocab-section]").forEach(ze=>ze.setAttribute("aria-pressed",String(ze===G))),ie()})}),le.querySelectorAll("[data-vocab-dir]").forEach(G=>{M(G,"click",()=>{Z.direction=G.dataset.vocabDir,Re(),le.querySelectorAll("[data-vocab-dir]").forEach(ze=>ze.setAttribute("aria-pressed",String(ze===G))),g=!1,xe()})}),M(le.querySelector("[data-vocab-shuffle]"),"click",G=>{Z.shuffled=!Z.shuffled,Re(),G.currentTarget.setAttribute("aria-pressed",String(Z.shuffled)),G.currentTarget.textContent=Z.shuffled?"隨機模式":"循序模式",ie()}),le.querySelectorAll("[data-vocab-filter]").forEach(G=>{M(G,"click",()=>{Ne=G.dataset.vocabFilter,le.querySelectorAll("[data-vocab-filter]").forEach(ze=>ze.setAttribute("aria-pressed",String(ze===G))),ie()})}),M(te,"change",()=>{let G=Number(te.value);Number.isInteger(G)&&G>=1&&G<=x.length&&(w=G-1,g=!1,xe())}),M(le.querySelector("[data-vocab-reset]"),"click",()=>{Z.status={},Z.stars.clear(),Re(),Ne="all",le.querySelectorAll("[data-vocab-filter]").forEach(G=>G.setAttribute("aria-pressed",String(G.dataset.vocabFilter==="all"))),ie(),fe.hidden||Ye()}),u?ie(u):ie()}if(r==="grammar"){let ve=function(){let Z=s.map((be,Pe)=>{let Ne=He[`grammar:${be.id}`]||He[be.id],x=Array.isArray(be.examples)?be.examples:[];return`<article class="study-grammar-card" id="source-${o(be.id)}" tabindex="-1">
          <div class="study-grammar-head">
            <span class="study-grammar-num">文法 ${String(Pe+1).padStart(2,"0")}</span>
            <span class="study-badges">${Ui(Ne)}</span>
          </div>
          <h2 class="study-grammar-pattern" lang="ja">${o(be.pattern||be.title||"")}</h2>
          ${be.meaningZh?`<p class="study-grammar-meaning">${o(be.meaningZh)}</p>`:""}
          ${be.explanationZh?`<p class="study-grammar-explain">${o(be.explanationZh)}</p>`:""}
          ${x.length?`<div class="study-grammar-examples">
            ${x.map(w=>`<div class="study-example-row">
              <p class="study-ex-ja" lang="ja">${o(w.ja||"")}</p>
              ${w.zh?`<p class="study-ex-zh"${re?" hidden":""}>${o(w.zh)}</p>`:""}
            </div>`).join("")}
          </div>`:""}
          ${x.length?"":vt(be)}
          <div class="study-card-foot">
            <button type="button" class="study-mini-action" data-material-review="${o(be.id)}">溫習這張卡 →</button>
          </div>
        </article>`}).join(""),Re=i.length?`<section class="study-ref-section">
        <h3>學校補充資料</h3>
        ${i.map(be=>`<article class="study-grammar-card" id="source-${o(be.id)}" tabindex="-1">
          <h4 lang="ja">${o(be.title||be.pattern||"")}</h4>
          ${be.meaningZh?`<p class="study-grammar-meaning">${o(be.meaningZh)}</p>`:""}
          ${be.explanationZh?`<p class="study-grammar-explain">${o(be.explanationZh)}</p>`:""}
          ${vt(be)}
        </article>`).join("")}
      </section>`:"";Ee.innerHTML=Z+Re},re=!1;D.innerHTML=`<div class="study-toolbar">
      <div class="study-toolbar-actions">
        <button type="button" class="study-pill-btn" data-toggle-ex-zh aria-pressed="false">🙈 隱藏例句翻譯</button>
        <button type="button" class="course-primary study-cta-btn" data-open-deck>🃏 閃卡溫習文法 (${s.length})</button>
      </div>
    </div>
    <div class="study-grammar-layout">
      <div class="study-grammar-list" data-grammar-list></div>
      <aside class="study-grammar-toc" aria-label="文法目錄">
        <p class="study-toc-title">本課文法目錄</p>
        <ol>
          ${s.map((Z,Re)=>`<li><button type="button" data-jump-grammar="source-${o(Z.id)}">
            <span>${String(Re+1).padStart(2,"0")}</span>
            <span lang="ja">${o(Z.pattern||Z.title||"")}</span>
          </button></li>`).join("")}
        </ol>
      </aside>
    </div>`;let Ee=D.querySelector("[data-grammar-list]"),Ie=D.querySelector("[data-toggle-ex-zh]");M(Ie,"click",()=>{re=!re,Ie.setAttribute("aria-pressed",String(re)),ve()}),M(D.querySelector("[data-open-deck]"),"click",()=>{L?.(),A?.(a,"grammar")}),D.querySelectorAll("[data-jump-grammar]").forEach(Z=>{M(Z,"click",()=>{oe.querySelector(`#${CSS.escape(Z.dataset.jumpGrammar)}`)?.scrollIntoView({behavior:"smooth",block:"start"})})}),M(Ee,"click",Z=>{let Re=Z.target.closest("[data-material-review]");Re&&(L?.(),A?.(a,"grammar",Re.dataset.materialReview))}),ve()}if(r==="exercises"){let Pe=function(w,g=null){Ie=w;let $=g||(w==="vocab"?re:w==="grammar"?Ee:l),J=g?g.length:w==="all10"?10:5;ve=Gt($).slice(0,Math.min(J,$.length)),Z=0,Re=null,be=[],x()},x=function(){if(!ve.length){Ne.innerHTML='<p class="study-empty">本課暫時沒有可用練習題。</p>';return}if(Z>=ve.length){let $e=be.filter(B=>B.correct).length,y=be.filter(B=>!B.correct).map(B=>B.q),z=Math.round($e/ve.length*100);Ne.innerHTML=`<article class="study-quiz-summary">
          <p class="study-summary-score">${$e} / ${ve.length}</p>
          <h2>${z>=80?"太棒了！掌握得非常穩固":z>=60?"不錯！再重溫錯題就更穩了":"繼續加油！先看看錯題解說"}</h2>
          <p class="study-summary-pct">正確率 ${z}%</p>
          <div class="study-summary-actions">
            ${y.length?`<button type="button" class="course-primary" data-retry-wrong>重做錯題 (${y.length} 題)</button>`:""}
            <button type="button" class="${y.length?"study-pill-btn":"course-primary"}" data-restart-quiz>再來一組新題目</button>
          </div>
          <ol class="study-summary-list">
            ${be.map((B,ce)=>`<li class="${B.correct?"is-ok":"is-err"}">
              <span>${B.correct?"✓":"✗"} 第 ${ce+1} 題：${o(B.q.prompt)}</span>
              <small>正確答案：${o(B.q.options.find(we=>we.id===B.q.answerId)?.text||"")}</small>
            </li>`).join("")}
          </ol>
        </article>`,Ne.querySelector("[data-retry-wrong]")?.addEventListener("click",()=>Pe(Ie,y),{signal:ae.signal}),Ne.querySelector("[data-restart-quiz]")?.addEventListener("click",()=>Pe(Ie),{signal:ae.signal});return}let w=ve[Z],g=Re!==null,$=g&&Re===w.answerId,J=Math.round((Z+(g?1:0))/ve.length*100),ke=Me(E,w.module,w.sourceId);Ne.innerHTML=`<article class="study-quiz-card">
        <div class="study-quiz-head">
          <span>第 ${Z+1} / ${ve.length} 題 · ${Xe[w.module]||"綜合"}</span>
          <span>答對 ${be.filter($e=>$e.correct).length} 題</span>
        </div>
        <div class="study-quiz-bar"><span style="width:${J}%"></span></div>
        <h2 class="study-quiz-prompt" lang="ja">${o(w.prompt)}</h2>
        <div class="study-quiz-options">
          ${w.options.map(($e,y)=>{let z="study-quiz-opt";return g&&($e.id===w.answerId?z+=" is-correct":$e.id===Re&&(z+=" is-wrong")),`<button type="button" class="${z}" data-opt-id="${o($e.id)}" ${g?"disabled":""}>
              <span class="opt-letter">${String.fromCharCode(65+y)}</span>
              <span>${o($e.text)}</span>
            </button>`}).join("")}
        </div>
        ${g?`<div class="study-quiz-feedback ${$?"is-ok":"is-err"}">
          <strong>${$?"✓ 答對了！":`✗ 正確答案：${o(w.options.find($e=>$e.id===w.answerId)?.text||"")}`}</strong>
          ${w.explanationZh?`<p>${o(w.explanationZh)}</p>`:""}
          ${w.example?.ja?`<blockquote><p lang="ja">${o(w.example.ja)}</p><p>${o(w.example.zh||"")}</p></blockquote>`:""}
          <div class="study-feedback-foot">
            <a href="${ke}">回看本課${Xe[w.module]||"教材"}來源 →</a>
            <button type="button" class="course-primary" data-next-q>${Z+1===ve.length?"查看練習成績 →":"下一題 →"}</button>
          </div>
        </div>`:""}
      </article>`,Ne.querySelectorAll("[data-opt-id]").forEach($e=>{$e.addEventListener("click",()=>{Re=$e.dataset.optId,be.push({q:w,answerId:Re,correct:Re===w.answerId}),x()},{signal:ae.signal})}),Ne.querySelector("[data-next-q]")?.addEventListener("click",()=>{Z+=1,Re=null,x()},{signal:ae.signal})},re=l.filter(w=>w.module==="vocabulary"),Ee=l.filter(w=>w.module==="grammar"),Ie="quick5",ve=[],Z=0,Re=null,be=[];D.innerHTML=`<div class="study-quiz-layout">
      <div class="study-quiz-main">
        <div class="study-filter-chips" data-quiz-modes role="group" aria-label="選擇練習模式">
          <button type="button" data-qmode="quick5" aria-pressed="true">⚡ 快速 5 題</button>
          <button type="button" data-qmode="vocab" aria-pressed="false" ${re.length?"":"disabled"}>生字測驗 (${re.length})</button>
          <button type="button" data-qmode="grammar" aria-pressed="false" ${Ee.length?"":"disabled"}>文法測驗 (${Ee.length})</button>
          <button type="button" data-qmode="all10" aria-pressed="false">🔥 進階 10 題</button>
        </div>
        <div class="study-quiz-stage" data-quiz-stage></div>
      </div>
      <aside class="study-quiz-aside" aria-label="本課其他練習入口">
        <div class="study-aside-card">
          <h3>本課更多練習</h3>
          <p>結合課文閱讀與課本原聲對話，完整鞏固第 ${P} 課。</p>
          <div class="study-aside-links">
            <a href="${Me(E,"reading")}?mode=questions">📖 閱讀理解練習（${o(Q)}）→</a>
            <a href="${Me(E,"listening")}">🎧 聆聽理解練習（話す・聞く）→</a>
            <button type="button" data-aside-cards>🃏 開啟本課全部閃卡</button>
          </div>
        </div>
      </aside>
    </div>`;let Ne=D.querySelector("[data-quiz-stage]");D.querySelectorAll("[data-qmode]").forEach(w=>{M(w,"click",()=>{D.querySelectorAll("[data-qmode]").forEach(g=>g.setAttribute("aria-pressed",String(g===w))),Pe(w.dataset.qmode)})}),M(D.querySelector("[data-aside-cards]"),"click",()=>{L?.(),A?.(a,"all")}),Pe("quick5")}let ge=Y;if(u){let re=oe.querySelector(`#source-${CSS.escape(u)}`);re&&(ge=re,requestAnimationFrame(()=>re.scrollIntoView({behavior:"smooth",block:"center"})))}return{focusTarget:ge,dispose(){ae.abort()}}}function os(e){let t=(e.meaningZh||"").trim(),a=Array.isArray(e.notes)?e.notes.filter(u=>typeof u=="string"&&u.trim()):[],n="",r=t,s=t.split("；").map(u=>u.trim()).filter(Boolean);if(s.length>=2&&/(普通形|た形|意向形|禮貌形|格助詞|＋)/.test(s[0]))s.length>=3&&/(普通形|＋)/.test(s[1])?(n=`${s[0]}；${s[1]}`,r=s.slice(2).join("；")):(n=s[0],r=s.slice(1).join("；"));else{let u=/^(移動動詞た形＋ところ|意向形＋とする／しない)，(.+)$/.exec(t);if(u)n=u[1],r=u[2];else{let A=/^(意向形＋とする／しない)：(.+)$/.exec(t);A&&(n=A[1],r=A[2])}}let i=a.filter(u=>u!==n&&u!==t),l=[];for(let u of i)u.includes("初級I第21課")?l.push({text:u,href:Me("y2-beginner-1-l21","grammar"),linkLabel:"初級 I 第 21 課"}):u.includes("初級II第32課")&&l.push({text:u,href:Me("y3-beginner-2-l32","grammar"),linkLabel:"初級 II 第 32 課"});e.id==="y4-l5-g002"?l.push({text:"同課相關句型：比較「05 …のだろうか」（疑問／委婉詢問）與「07 …だろう・…だろうと思う」（推量）。",anchorId:"source-y4-l5-g007"}):e.id==="y4-l5-g007"?l.push({text:"同課相關句型：比較「02 …んじゃない？」（口語確認想法）與「07 …だろう・…だろうと思う」（推量）。",anchorId:"source-y4-l5-g006"}):e.id==="y4-l5-g006"&&l.push({text:"同課相關句型：比較「02 …んじゃない？」與「05 …のだろうか」。",anchorId:"source-y4-l5-g002"});let b=i.filter(u=>!u.includes("初級I第21課")&&!u.includes("初級II第32課"));return{formation:n,meaning:r||t,notes:b,comparisons:l}}function Gi(e,{lesson:t,metadata:a,type:n,records:r=[],grammarRecords:s=[],references:i=[],lessonQuestions:l=[],itemId:b=null,openReview:u,openTools:A,savePosition:T,speak:L}){let{key:v,course:E,lesson:f,title:S,previousKey:P,nextKey:Q}=a,O=new AbortController,C=(I,j,_)=>I?.addEventListener(j,_,{signal:O.signal}),ae=e.ownerDocument.createElement("section");ae.id="intermediate-study-entry",ae.className="intermediate-study-shell jpy5-pilot-shell",ae.dataset.lessonKey=v,ae.dataset.view=n,ae.dataset.jpy5Pilot="true";let M='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>',ne=n==="vocabulary"?"生字":n==="grammar"?"文法":"練習",oe="";n==="vocabulary"?oe=`<nav class="jpy5-secondary-nav" aria-label="生字工具">
      <button type="button" data-vocab-tab="cards" aria-pressed="true">生字卡</button>
      <button type="button" data-vocab-tab="list" aria-pressed="false">詞表與搜尋</button>
    </nav>`:n==="grammar"?oe=`<nav class="jpy5-secondary-nav" aria-label="文法工具">
      <button type="button" data-grammar-tab="notes" aria-pressed="true">文法筆記</button>
      <button type="button" data-grammar-tab="cards" aria-pressed="false">記憶卡</button>
    </nav>`:oe=`<nav class="jpy5-secondary-nav" aria-label="練習工具">
      <button type="button" data-ex-tab="practice" aria-pressed="true">本課練習</button>
      <button type="button" data-ex-tab="quiz" aria-pressed="false">文法測驗</button>
      <button type="button" data-ex-tab="history" aria-pressed="false">測驗紀錄</button>
    </nav>`,ae.innerHTML=`${Zt(a,n)}
  ${oe}
  <h1 class="book-sr-only" tabindex="-1">${ne}</h1>
  <div data-jpy5-study-slot></div>
  <footer class="jpy5-bottom-footer" data-jpy5-study-footer>
    <div class="jpy5-bottom-shortcuts" data-jpy5-footer-shortcuts></div>
    <details class="jpy5-source-remarks">
      <summary>教材來源與說明</summary>
      <p data-jpy5-source-text></p>
    </details>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${Ba(P,"← 上一課",E,n)}${Ba(Q,"下一課 →",E,n)}
    </nav>
  </footer>`,e.replaceChildren(ae),qt(ae,{signal:O.signal,initialSize:Ht(1.15),onOpenTools:A});let c=ae.querySelector("[data-jpy5-study-slot]"),R=ae.querySelector("[data-jpy5-footer-shortcuts]"),Y=ae.querySelector("[data-jpy5-source-text]"),D=null;if(n==="vocabulary"){let Ae=function(){let q=j.matches,F=Se==="list";ae.querySelectorAll("[data-vocab-tab]").forEach(he=>{he.setAttribute("aria-pressed",String(he.dataset.vocabTab===Se))}),Ie.classList.toggle("is-split-list",q&&F),ve.hidden=!q&&F,J.hidden=!F,F&&fe()},Te=function(){let q=r.filter(te=>k.status[te.id]==="right").length,F=r.filter(te=>k.status[te.id]==="wrong").length,he=q+F,le=he>0?Math.round(q/he*100):0,W=k.stars.size;w.textContent=`已完成 ${he} / ${r.length} ｜ 正確率 ${le}%`,ce.innerHTML=`<span><strong>${r.length}</strong> 全部詞彙</span>
        <span><strong>${q}</strong> 答對</span>
        <span><strong>${F}</strong> 答錯</span>
        <span><strong>${W}</strong> 收藏</span>`,we.max=String(Math.max(1,de.length)),we.value=de.length?String(V+1):"",ue.textContent=`/ ${de.length}`},K=function(){let q=de[V];if(!q){be.textContent="沒有符合條件的卡片",Pe.innerHTML='<p style="color:var(--book-muted)">請在「設定」切換回「全部」或其他分類。</p>',Ne.hidden=!0,x.hidden=!0,Z.disabled=!0,Re.hidden=!0,g.setAttribute("aria-pressed","false"),$.textContent="☆",Te();return}Z.disabled=!1,Re.hidden=!1,x.hidden=!1;let F=k.status[q.id],he=F==="right"?" · ✓ 已答對":F==="wrong"?" · ✕ 待重溫":"";be.textContent=`${V+1} / ${de.length}${q.section?` · ${q.section}`:""}${q.category?` · ${q.category}`:""}${he}`;let le=k.direction==="reverse"&&q.kanji,W=le?q.kanji:q.kana||q.kanji,te=le?q.kana:q.kanji&&q.kanji!==q.kana?q.kanji:"";Pe.innerHTML=`<div class="jpy5-card-front-main" lang="ja">${o(W)}</div>`,Ne.innerHTML=`${te?`<div class="jpy5-card-back-kana" lang="ja">${o(te)}</div>`:""}
        <div class="jpy5-card-back-zh">${o(q.meaningZh||"")}</div>
        ${vt(q)}`,Ne.hidden=!Ce,Z.setAttribute("aria-expanded",String(Ce)),x.textContent=Ce?"點擊或按 Space 回到正面":"點擊或按 Space 翻面";let je=k.stars.has(q.id);g.setAttribute("aria-pressed",String(je)),$.textContent=je?"★":"☆",Te()},U=function(q=null){let F=Ee.find(le=>le.id===pe)||Ee[0],he=r.filter(F.match);if(se==="wrong"?he=he.filter(le=>k.status[le.id]==="wrong"):se==="right"?he=he.filter(le=>k.status[le.id]==="right"):se==="starred"&&(he=he.filter(le=>k.stars.has(le.id))),de=k.shuffled?Gt(he):he,q){let le=de.findIndex(W=>W.id===q);V=le>=0?le:0}else V=Math.min(V,Math.max(0,de.length-1));Ce=!1,re(),K(),J.hidden||fe()},fe=function(){let q=Ee.find(le=>le.id===ge)||Ee[0],F=He.trim().toLowerCase(),he=r.filter(le=>q.match(le)?F?[le.kanji,le.kana,le.meaningZh,le.category].some(W=>typeof W=="string"&&W.toLowerCase().includes(F)):!0:!1);if($e.textContent=`顯示 ${he.length} / ${r.length}`,!he.length){ke.innerHTML='<p style="padding:18px;margin:0;color:var(--book-muted)">找不到符合條件的詞彙。</p>';return}ke.innerHTML=he.map((le,W)=>{let te=k.status[le.id],je=k.stars.has(le.id);return`<div class="jpy5-vocab-row${de[V]?.id===le.id?" is-current":""}" id="source-${o(le.id)}">
          <button type="button" class="jpy5-vocab-pick" data-pick-word="${o(le.id)}">
            <span class="jpy5-vocab-num">${le.sourceOrder||W+1}</span>
            <span class="jpy5-vocab-info">
              <strong class="jpy5-vocab-jp" lang="ja">${o(le.kanji||le.kana)}</strong>
              ${le.kanji&&le.kana&&le.kanji!==le.kana?`<span class="jpy5-vocab-kana" lang="ja">${o(le.kana)}</span>`:""}
              <span class="jpy5-vocab-zh">${o(le.meaningZh||"")}</span>
              <span class="jpy5-vocab-meta">
                ${le.category?`<span>${o(le.category)}</span>`:""}
                ${le.section?`<span>${o(le.section)}</span>`:""}
                ${je?"<span>★ 收藏</span>":""}
                ${te==="right"?"<span>✓ 已答對</span>":te==="wrong"?"<span>✕ 待重溫</span>":""}
              </span>
            </span>
          </button>
          <button type="button" class="jpy5-row-speak" data-speak-word="${o(le.id)}" aria-label="朗讀 ${o(le.kanji||le.kana)}" title="朗讀發音">${M}</button>
        </div>`}).join("")},Ke=function(q){de.length&&(V=(V+q+de.length)%de.length,Ce=!1,re(),K(),J.hidden||fe())},I=`jp-study-vocab-wb-v2:${v}`,j=window.matchMedia("(min-width: 960px)");Y.textContent=`大家的日本語 ${E}，第 ${f} 課學校詞彙表（共 ${r.length} 詞）。翻卡進度與收藏儲存在本機瀏覽器。`,R.innerHTML='<button type="button" data-open-global-deck>開啟跨課閃卡 →</button>',C(R.querySelector("[data-open-global-deck]"),"click",()=>{T?.(),u?.(t,"vocabulary")});let _=q=>{if(!q)return;let F=q.kana||q.kanji||"";if(F){if(typeof L=="function"){L(F);return}try{window.speechSynthesis?.cancel();let he=new SpeechSynthesisUtterance(F);he.lang="ja-JP",window.speechSynthesis?.speak(he)}catch{}}},k=(()=>{try{let q=JSON.parse(localStorage.getItem(I)||"{}");return{status:q.status&&typeof q.status=="object"?q.status:{},stars:new Set(Array.isArray(q.stars)?q.stars:[]),direction:q.direction==="normal"?"normal":"reverse",shuffled:!!q.shuffled,cardIdx:Number.isInteger(q.cardIdx)?q.cardIdx:0,listQuery:typeof q.listQuery=="string"?q.listQuery:"",listSection:typeof q.listSection=="string"?q.listSection:"all"}}catch{return{status:{},stars:new Set,direction:"reverse",shuffled:!1,cardIdx:0,listQuery:"",listSection:"all"}}})(),pe="all",se="all",de=[...r],V=Math.min(Math.max(0,k.cardIdx),Math.max(0,r.length-1)),Ce=!1,Se="cards",He=k.listQuery,ge=k.listSection,re=()=>{try{localStorage.setItem(I,JSON.stringify({status:k.status,stars:[...k.stars],direction:k.direction,shuffled:k.shuffled,cardIdx:V,listQuery:He,listSection:ge}))}catch{}},Ee=[{id:"all",label:"全部",match:()=>!0},{id:"grammar",label:"文法",match:q=>q.section==="文法・練習"},{id:"speaking",label:"會話",match:q=>q.section==="話す・聞く"},{id:"reading",label:"閱讀",match:q=>q.section==="読む・書く"},{id:"proper",label:"固有名詞",match:q=>q.section==="固有名詞"}].filter(q=>q.id==="all"||r.some(q.match));c.innerHTML=`<main class="jpy5-workbook" data-vocab-wb>
      <section class="jpy5-vocab-layout" aria-label="生字學習">
        <div class="jpy5-vocab-card-col" data-vocab-card-col>
          <div class="jpy5-flashcard-wrap">
            <button type="button" class="jpy5-flashcard" data-vocab-card aria-expanded="false" aria-label="點擊翻面">
              <span class="jpy5-flashcard-kicker" data-card-kicker></span>
              <div data-card-front></div>
              <div class="jpy5-card-back" data-card-back hidden></div>
              <small class="jpy5-card-flip-hint" data-flip-hint>點擊或按 Space 翻面</small>
            </button>
            <button type="button" class="jpy5-card-speak" data-card-speak aria-label="朗讀這個生字" title="朗讀發音">${M}</button>
          </div>

          <div class="jpy5-card-actions" role="group" aria-label="記憶卡操作">
            <button type="button" class="is-primary" data-act="prev" aria-label="上一張"><span aria-hidden="true">←</span><small>上一張</small></button>
            <button type="button" class="is-danger" data-act="wrong" aria-label="答錯"><span aria-hidden="true">✕</span><small>答錯</small></button>
            <button type="button" data-act="star" aria-label="收藏" aria-pressed="false"><span aria-hidden="true" data-star-icon>☆</span><small>收藏</small></button>
            <button type="button" class="is-primary" data-act="right" aria-label="答對"><span aria-hidden="true">✓</span><small>答對</small></button>
            <button type="button" class="is-primary" data-act="next" aria-label="下一張"><span aria-hidden="true">→</span><small>下一張</small></button>
          </div>

          <div class="jpy5-under-actions">
            <button type="button" class="jpy5-settings-btn" data-vocab-settings-open aria-haspopup="dialog" aria-controls="l05-vocab-settings">${mn}<span>設定</span></button>
            <div class="jpy5-stats-line" data-vocab-stats></div>
          </div>
        </div>

        <section class="jpy5-vocab-list-panel" id="l05-vocab-list-panel" aria-label="詞表與搜尋" hidden>
          <div class="jpy5-vocab-list-head">
            <h2>詞彙表</h2>
            <span data-list-count role="status"></span>
          </div>
          <div class="jpy5-vocab-list-tools">
            <input type="search" data-list-search placeholder="假名、漢字或中文" aria-label="搜尋詞彙" value="${o(He)}">
            <select data-list-section aria-label="詞彙表分類">
              ${Ee.map(q=>`<option value="${q.id}"${ge===q.id?" selected":""}>${q.id==="all"?"全部分類":o(q.label)}</option>`).join("")}
            </select>
          </div>
          <div class="jpy5-vocab-rows" data-vocab-list></div>
        </section>
      </section>

      <dialog id="l05-vocab-settings" class="vocab-settings-dialog" aria-labelledby="l05-vocab-settings-title">
        <div class="vocab-settings-head">
          <h2 id="l05-vocab-settings-title">生字記憶卡設定</h2>
          <form method="dialog"><button type="submit" class="jpy5-secondary-btn">完成</button></form>
        </div>
        <fieldset class="vocab-setting-field">
          <legend>詞彙分類</legend>
          <div class="vocab-setting-chips">
            ${Ee.map(q=>`<button type="button" data-vocab-section="${q.id}" aria-pressed="${q.id==="all"}">${o(q.label)} ${r.filter(q.match).length}</button>`).join("")}
          </div>
        </fieldset>
        <fieldset class="vocab-setting-field">
          <legend>翻卡方向與次序</legend>
          <div class="vocab-mode-row">
            <div class="vocab-segmented">
              <button type="button" data-vocab-dir="reverse" aria-pressed="${k.direction==="reverse"}">漢字 → 假名・中文</button>
              <button type="button" data-vocab-dir="normal" aria-pressed="${k.direction==="normal"}">假名 → 漢字・中文</button>
            </div>
            <button type="button" class="jpy5-secondary-btn" data-vocab-shuffle aria-pressed="${k.shuffled}">${k.shuffled?"隨機模式":"循序模式"}</button>
          </div>
        </fieldset>
        <fieldset class="vocab-setting-field">
          <legend>重溫範圍</legend>
          <div class="vocab-setting-chips">
            <button type="button" data-vocab-filter="all" aria-pressed="true">全部</button>
            <button type="button" data-vocab-filter="wrong" aria-pressed="false">答錯</button>
            <button type="button" data-vocab-filter="right" aria-pressed="false">答對</button>
            <button type="button" data-vocab-filter="starred" aria-pressed="false">收藏</button>
          </div>
        </fieldset>
        <fieldset class="vocab-setting-field">
          <legend>卡片編號</legend>
          <div class="vocab-jump-row">
            <label for="l05-vocab-jump">跳至</label>
            <input id="l05-vocab-jump" data-vocab-jump type="number" min="1" max="${r.length}" inputmode="numeric">
            <span data-vocab-jump-total>/ ${r.length}</span>
          </div>
        </fieldset>
        <div class="vocab-settings-summary" data-vocab-summary></div>
        <button type="button" class="vocab-reset-btn" data-vocab-reset>清除本課詞彙進度</button>
      </dialog>
    </main>`;let Ie=c.querySelector("[data-vocab-wb]"),ve=c.querySelector("[data-vocab-card-col]"),Z=c.querySelector("[data-vocab-card]"),Re=c.querySelector("[data-card-speak]"),be=c.querySelector("[data-card-kicker]"),Pe=c.querySelector("[data-card-front]"),Ne=c.querySelector("[data-card-back]"),x=c.querySelector("[data-flip-hint]"),w=c.querySelector("[data-vocab-stats]"),g=c.querySelector('[data-act="star"]'),$=c.querySelector("[data-star-icon]"),J=c.querySelector("#l05-vocab-list-panel"),ke=c.querySelector("[data-vocab-list]"),$e=c.querySelector("[data-list-count]"),y=c.querySelector("[data-list-search]"),z=c.querySelector("[data-list-section]"),B=c.querySelector("#l05-vocab-settings"),ce=c.querySelector("[data-vocab-summary]"),we=c.querySelector("[data-vocab-jump]"),ue=c.querySelector("[data-vocab-jump-total]");ae.querySelectorAll("[data-vocab-tab]").forEach(q=>{C(q,"click",()=>{Se=q.dataset.vocabTab==="list"?"list":"cards",Ae()})}),C(j,"change",Ae),C(Z,"click",()=>{de.length&&(Ce=!Ce,K())}),C(Re,"click",q=>{q.stopPropagation(),_(de[V])}),c.querySelectorAll("[data-act]").forEach(q=>{C(q,"click",()=>{let F=de[V],he=q.dataset.act;if(he==="prev")return Ke(-1);if(he==="next")return Ke(1);F&&(he==="star"?(k.stars.has(F.id)?k.stars.delete(F.id):k.stars.add(F.id),re(),K(),J.hidden||fe()):(he==="right"||he==="wrong")&&(k.status[F.id]=he,re(),de.length>1?Ke(1):K(),J.hidden||fe()))})}),C(ae.ownerDocument,"keydown",q=>{if(B.open)return;let F=q.target?.tagName;["INPUT","TEXTAREA","SELECT"].includes(F)||(q.code==="Space"?(q.preventDefault(),de.length&&(Ce=!Ce,K())):q.key==="ArrowLeft"?Ke(-1):q.key==="ArrowRight"&&Ke(1))}),C(z,"change",()=>{ge=z.value,re(),fe()}),C(y,"input",()=>{He=y.value,re(),fe()}),C(ke,"click",q=>{let F=q.target.closest("[data-speak-word]");if(F){q.stopPropagation();let te=r.find(je=>je.id===F.dataset.speakWord);te&&_(te);return}let he=q.target.closest("[data-pick-word]");if(!he)return;let le=he.dataset.pickWord,W=de.findIndex(te=>te.id===le);W>=0?(V=W,Ce=!1,re(),K()):(pe="all",se="all",U(le)),j.matches?fe():(Se="cards",Ae())}),C(c.querySelector("[data-vocab-settings-open]"),"click",()=>B.showModal?.()),B.querySelectorAll("[data-vocab-section]").forEach(q=>{C(q,"click",()=>{pe=q.dataset.vocabSection,B.querySelectorAll("[data-vocab-section]").forEach(F=>F.setAttribute("aria-pressed",String(F===q))),U()})}),B.querySelectorAll("[data-vocab-dir]").forEach(q=>{C(q,"click",()=>{k.direction=q.dataset.vocabDir,re(),B.querySelectorAll("[data-vocab-dir]").forEach(F=>F.setAttribute("aria-pressed",String(F===q))),Ce=!1,K()})}),C(B.querySelector("[data-vocab-shuffle]"),"click",q=>{k.shuffled=!k.shuffled,re(),q.currentTarget.setAttribute("aria-pressed",String(k.shuffled)),q.currentTarget.textContent=k.shuffled?"隨機模式":"循序模式",U()}),B.querySelectorAll("[data-vocab-filter]").forEach(q=>{C(q,"click",()=>{se=q.dataset.vocabFilter,B.querySelectorAll("[data-vocab-filter]").forEach(F=>F.setAttribute("aria-pressed",String(F===q))),U()})}),C(we,"change",()=>{let q=Number(we.value);Number.isInteger(q)&&q>=1&&q<=de.length&&(V=q-1,Ce=!1,re(),K())}),C(B.querySelector("[data-vocab-reset]"),"click",()=>{k.status={},k.stars.clear(),V=0,se="all",B.querySelectorAll("[data-vocab-filter]").forEach(q=>q.setAttribute("aria-pressed",String(q.dataset.vocabFilter==="all"))),U()}),U(b||r[V]?.id),Ae()}if(n==="grammar"){let V=function(){let y=r.map((B,ce)=>{let we=Array.isArray(B.examples)?B.examples:[],ue=os(B);return`<article class="jpy5-note-card" id="source-${o(B.id)}" tabindex="-1">
          <div class="jpy5-note-topline">
            <span class="jpy5-note-num">${String(ce+1).padStart(2,"0")}</span>
            <span>${o(B.section||"文法・練習")}</span>
          </div>
          <h2 class="jpy5-note-pattern" lang="ja">${o(B.pattern||B.title||"")}</h2>
          <p class="jpy5-note-meaning">${o(ue.meaning)}</p>
          ${ue.formation?`<div class="jpy5-note-formation"><strong>接續</strong>${o(ue.formation)}</div>`:""}
          ${B.explanationZh?`<p style="margin:0 0 12px;line-height:1.75">${o(B.explanationZh)}</p>`:""}
          ${we.length?`<div class="jpy5-note-examples">
            ${we.map(Ae=>`<div class="jpy5-note-example">
              <p class="jpy5-note-ex-ja" lang="ja">${o(Ae.ja||"")}</p>
              ${Ae.zh?`<p class="jpy5-note-ex-zh"${_?" hidden":""}>${o(Ae.zh)}</p>`:""}
            </div>`).join("")}
          </div>`:""}
          ${ue.notes.length?`<div class="jpy5-note-extra">
            <ul>${ue.notes.map(Ae=>`<li>${o(Ae)}</li>`).join("")}</ul>
          </div>`:""}
          ${ue.comparisons.length?`<div class="jpy5-note-extra">
            <strong>相關句型對照</strong>
            <ul style="margin-top:4px">${ue.comparisons.map(Ae=>`<li>${o(Ae.text)}${Ae.href?` <a href="${Ae.href}">${o(Ae.linkLabel)} →</a>`:Ae.anchorId?` <a href="#${o(Ae.anchorId)}" data-jump-note="${o(Ae.anchorId)}">查看對照 →</a>`:""}</li>`).join("")}</ul>
          </div>`:""}
        </article>`}).join(""),z=i.length?i.map(B=>`<article class="jpy5-note-card" id="source-${o(B.id)}" tabindex="-1">
        <div class="jpy5-note-topline"><span class="jpy5-note-num">補充</span><span>學校補充資料</span></div>
        <h2 class="jpy5-note-pattern" lang="ja">${o(B.title||B.pattern||"")}</h2>
        ${B.meaningZh?`<p class="jpy5-note-meaning">${o(B.meaningZh)}</p>`:""}
        ${vt(B)}
      </article>`).join(""):"";se.innerHTML=y+z},$=function(){let y=r.filter(fe=>Se.status[fe.id]==="right").length,z=r.filter(fe=>Se.status[fe.id]==="wrong").length,B=y+z,ce=B>0?Math.round(y/B*100):0;Ne.textContent=`已完成 ${B} / ${r.length} ｜ 正確率 ${ce}%`;let we=ge[re];if(!we){Z.textContent="沒有符合條件的句型卡",Re.innerHTML='<p style="color:var(--book-muted)">請在「設定」切換回「全部」。</p>',be.hidden=!0,Pe.hidden=!0,ve.disabled=!0;return}ve.disabled=!1,Pe.hidden=!1;let ue=os(we),Ae=Array.isArray(we.examples)&&we.examples[0]?we.examples[0]:null,Te=Se.status[we.id],K=Te==="right"?" · ✓ 已答對":Te==="wrong"?" · ✕ 待重溫":"";Z.textContent=`${re+1} / ${ge.length} · ${we.section||"文法・練習"}${K}`,Se.dir==="ja-zh"?(Re.innerHTML=`<div class="jpy5-card-front-main is-grammar" lang="ja">${o(we.pattern||"")}</div>`,be.innerHTML=`<div class="jpy5-card-back-zh">${o(ue.meaning)}</div>
          ${ue.formation?`<div class="jpy5-note-formation" style="width:100%;text-align:left"><strong>接續</strong>${o(ue.formation)}</div>`:""}
          ${Ae?`<div class="jpy5-note-extra" style="width:100%;text-align:left"><p lang="ja" style="margin:0;font-family:var(--book-ja)">${o(Ae.ja)}</p>${Ae.zh?`<p style="margin:4px 0 0;color:var(--book-muted)">${o(Ae.zh)}</p>`:""}</div>`:""}`):(Re.innerHTML=`<div class="jpy5-card-back-zh">${o(ue.meaning)}</div>`,be.innerHTML=`<div class="jpy5-card-back-kana" lang="ja">${o(we.pattern||"")}</div>
          ${ue.formation?`<div class="jpy5-note-formation" style="width:100%;text-align:left"><strong>接續</strong>${o(ue.formation)}</div>`:""}
          ${Ae?`<div class="jpy5-note-extra" style="width:100%;text-align:left"><p lang="ja" style="margin:0;font-family:var(--book-ja)">${o(Ae.ja)}</p></div>`:""}`),be.hidden=!Ee,ve.setAttribute("aria-expanded",String(Ee)),Pe.textContent=Ee?"點擊或按 Space 回到正面":"點擊或按 Space 翻面";let U=Se.stars.has(we.id);x.setAttribute("aria-pressed",String(U)),w.textContent=U?"★":"☆"},J=function(){let y=[...r];He==="wrong"?y=y.filter(z=>Se.status[z.id]==="wrong"):He==="right"?y=y.filter(z=>Se.status[z.id]==="right"):He==="starred"&&(y=y.filter(z=>Se.stars.has(z.id))),ge=Se.shuffled?Gt(y):y,re=Math.min(re,Math.max(0,ge.length-1)),Ee=!1,Ie(),$()},ke=function(y){ge.length&&(re=(re+y+ge.length)%ge.length,Ee=!1,Ie(),$())},I=`jp-study-grammar-wb-v1:${v}`;Y.textContent=`大家的日本語 ${E}，第 ${f} 課學校文法講義（g_2_${String(f).padStart(2,"0")}.pdf，共 ${r.length} 項句型）。`,R.innerHTML=`<a href="${Me(v,"exercises")}">開始本課文法測驗 →</a>
      <button type="button" data-open-global-grammar>開啟跨課文法閃卡 →</button>`,C(R.querySelector("[data-open-global-grammar]"),"click",()=>{T?.(),u?.(t,"grammar")});let j="notes",_=!1;c.innerHTML=`<div class="jpy5-dir-layout" data-grammar-pane="notes">
      <div class="jpy5-grammar-main" data-grammar-notes-main>
        <div class="jpy5-grammar-tools">
          <button type="button" class="jpy5-pill-toggle" data-toggle-ex-zh aria-pressed="false">隱藏例句翻譯</button>
        </div>
        <div class="jpy5-grammar-main" data-grammar-cards-list></div>
      </div>
    </div>

    <div class="jpy5-workbook" data-grammar-pane="cards" hidden>
      <div class="jpy5-flashcard-wrap">
        <button type="button" class="jpy5-flashcard" data-gcard aria-expanded="false" aria-label="點擊翻面">
          <span class="jpy5-flashcard-kicker" data-gcard-kicker></span>
          <div data-gcard-front></div>
          <div class="jpy5-card-back" data-gcard-back hidden></div>
          <small class="jpy5-card-flip-hint" data-gcard-hint>點擊或按 Space 翻面</small>
        </button>
      </div>
      <div class="jpy5-card-actions" role="group" aria-label="文法記憶卡操作">
        <button type="button" class="is-primary" data-gact="prev" aria-label="上一張"><span aria-hidden="true">←</span><small>上一張</small></button>
        <button type="button" class="is-danger" data-gact="wrong" aria-label="答錯"><span aria-hidden="true">✕</span><small>答錯</small></button>
        <button type="button" data-gact="star" aria-label="收藏" aria-pressed="false"><span aria-hidden="true" data-gstar-icon>☆</span><small>收藏</small></button>
        <button type="button" class="is-primary" data-gact="right" aria-label="答對"><span aria-hidden="true">✓</span><small>答對</small></button>
        <button type="button" class="is-primary" data-gact="next" aria-label="下一張"><span aria-hidden="true">→</span><small>下一張</small></button>
      </div>
      <div class="jpy5-under-actions">
        <button type="button" class="jpy5-settings-btn" data-gcard-settings-open aria-haspopup="dialog" aria-controls="l05-grammar-settings">${mn}<span>設定</span></button>
        <div class="jpy5-stats-line" data-gcard-stats></div>
      </div>

      <dialog id="l05-grammar-settings" class="vocab-settings-dialog" aria-labelledby="l05-gsettings-title">
        <div class="vocab-settings-head">
          <h2 id="l05-gsettings-title">文法記憶卡設定</h2>
          <form method="dialog"><button type="submit" class="jpy5-secondary-btn">完成</button></form>
        </div>
        <fieldset class="vocab-setting-field">
          <legend>翻卡方向與次序</legend>
          <div class="vocab-mode-row">
            <div class="vocab-segmented">
              <button type="button" data-gdir="ja-zh" aria-pressed="true">句型 → 意思・例句</button>
              <button type="button" data-gdir="zh-ja" aria-pressed="false">意思 → 句型・例句</button>
            </div>
            <button type="button" class="jpy5-secondary-btn" data-gshuffle aria-pressed="false">循序模式</button>
          </div>
        </fieldset>
        <fieldset class="vocab-setting-field">
          <legend>重溫範圍</legend>
          <div class="vocab-setting-chips">
            <button type="button" data-gfilter="all" aria-pressed="true">全部</button>
            <button type="button" data-gfilter="wrong" aria-pressed="false">答錯</button>
            <button type="button" data-gfilter="right" aria-pressed="false">答對</button>
            <button type="button" data-gfilter="starred" aria-pressed="false">收藏</button>
          </div>
        </fieldset>
        <button type="button" class="vocab-reset-btn" data-greset>清除本課文法記憶卡進度</button>
      </dialog>
    </div>`;let m=c.querySelector('[data-grammar-pane="notes"]'),k=c.querySelector('[data-grammar-pane="cards"]'),pe=c.querySelector("[data-grammar-notes-main]"),se=c.querySelector("[data-grammar-cards-list]"),de=c.querySelector("[data-toggle-ex-zh]");V(),D=Ta({host:m,sidebarMount:pe,title:"句型目錄",ariaLabel:"本課句型目錄",idPrefix:"l05-grammar-toc",signal:O.signal,items:r.map((y,z)=>({targetId:`source-${y.id}`,badge:Vt[z]||String(z+1),label:y.pattern||y.title||"",lang:"ja"}))}),C(de,"click",()=>{_=!_,de.setAttribute("aria-pressed",String(_)),V()}),C(se,"click",y=>{let z=y.target.closest("[data-jump-note]");if(!z)return;y.preventDefault(),ae.querySelector(`#${CSS.escape(z.dataset.jumpNote)}`)?.scrollIntoView({behavior:"smooth",block:"start"})});let Se=(()=>{try{let y=JSON.parse(localStorage.getItem(I)||"{}");return{status:y.status&&typeof y.status=="object"?y.status:{},stars:new Set(Array.isArray(y.stars)?y.stars:[]),dir:y.dir==="zh-ja"?"zh-ja":"ja-zh",shuffled:!!y.shuffled,idx:Number.isInteger(y.idx)?y.idx:0}}catch{return{status:{},stars:new Set,dir:"ja-zh",shuffled:!1,idx:0}}})(),He="all",ge=[...r],re=Math.min(Math.max(0,Se.idx),Math.max(0,r.length-1)),Ee=!1,Ie=()=>{try{localStorage.setItem(I,JSON.stringify({status:Se.status,stars:[...Se.stars],dir:Se.dir,shuffled:Se.shuffled,idx:re}))}catch{}},ve=c.querySelector("[data-gcard]"),Z=c.querySelector("[data-gcard-kicker]"),Re=c.querySelector("[data-gcard-front]"),be=c.querySelector("[data-gcard-back]"),Pe=c.querySelector("[data-gcard-hint]"),Ne=c.querySelector("[data-gcard-stats]"),x=c.querySelector('[data-gact="star"]'),w=c.querySelector("[data-gstar-icon]"),g=c.querySelector("#l05-grammar-settings");C(ve,"click",()=>{ge.length&&(Ee=!Ee,$())}),c.querySelectorAll("[data-gact]").forEach(y=>{C(y,"click",()=>{let z=ge[re],B=y.dataset.gact;if(B==="prev")return ke(-1);if(B==="next")return ke(1);z&&(B==="star"?(Se.stars.has(z.id)?Se.stars.delete(z.id):Se.stars.add(z.id),Ie(),$()):(B==="right"||B==="wrong")&&(Se.status[z.id]=B,Ie(),ge.length>1?ke(1):$()))})}),C(c.querySelector("[data-gcard-settings-open]"),"click",()=>g.showModal?.()),g.querySelectorAll("[data-gdir]").forEach(y=>{y.setAttribute("aria-pressed",String(y.dataset.gdir===Se.dir)),C(y,"click",()=>{Se.dir=y.dataset.gdir,g.querySelectorAll("[data-gdir]").forEach(z=>z.setAttribute("aria-pressed",String(z===y))),Ee=!1,Ie(),$()})});let $e=g.querySelector("[data-gshuffle]");$e.setAttribute("aria-pressed",String(Se.shuffled)),$e.textContent=Se.shuffled?"隨機模式":"循序模式",C($e,"click",()=>{Se.shuffled=!Se.shuffled,$e.setAttribute("aria-pressed",String(Se.shuffled)),$e.textContent=Se.shuffled?"隨機模式":"循序模式",J()}),g.querySelectorAll("[data-gfilter]").forEach(y=>{C(y,"click",()=>{He=y.dataset.gfilter,g.querySelectorAll("[data-gfilter]").forEach(z=>z.setAttribute("aria-pressed",String(z===y))),J()})}),C(g.querySelector("[data-greset]"),"click",()=>{Se.status={},Se.stars.clear(),re=0,He="all",g.querySelectorAll("[data-gfilter]").forEach(y=>y.setAttribute("aria-pressed",String(y.dataset.gfilter==="all"))),J()}),C(ae.ownerDocument,"keydown",y=>{if(j!=="cards"||g.open)return;let z=y.target?.tagName;["INPUT","TEXTAREA","SELECT"].includes(z)||(y.code==="Space"?(y.preventDefault(),ge.length&&(Ee=!Ee,$())):y.key==="ArrowLeft"?ke(-1):y.key==="ArrowRight"&&ke(1))}),ae.querySelectorAll("[data-grammar-tab]").forEach(y=>{C(y,"click",()=>{j=y.dataset.grammarTab==="cards"?"cards":"notes",ae.querySelectorAll("[data-grammar-tab]").forEach(z=>z.setAttribute("aria-pressed",String(z.dataset.grammarTab===j))),m.hidden=j!=="notes",k.hidden=j!=="cards",j==="notes"?D?.updateActive():D?.closeSheet(!1)})}),J()}if(n==="exercises"){let V=function(g,$){if(!$.length)return;let J=se();for(let y of $)y.correct?J.delete(y.q.id):J.add(y.q.id);de(J);let ke=k(),$e=$.filter(y=>y.correct).length;ke.unshift({id:`${Date.now()}`,at:new Date().toISOString(),label:g,score:$e,total:$.length,items:$.map(y=>({prompt:y.q.prompt,chosen:y.q.options.find(z=>z.id===y.answerId)?.text||"",correctText:y.q.options.find(z=>z.id===y.q.answerId)?.text||"",correct:y.correct}))}),pe(ke)},Ee=function(g){Ce=["practice","quiz","history"].includes(g)?g:"practice",ae.querySelectorAll("[data-ex-tab]").forEach($=>{$.setAttribute("aria-pressed",String($.dataset.exTab===Ce))}),Se.forEach($=>{$.hidden=$.dataset.exPane!==Ce}),Ce==="history"&&w(),Ce==="quiz"&&!ge.hasChildNodes()&&Ne()},Ie=function(g,{label:$,questions:J,examMode:ke=!1,onRestart:$e,onRetryWrong:y,onBackToSetup:z}){let B=0,ce=null,we=[],ue=!1;function Ae(){if(!J.length){g.innerHTML=`<div class="jpy5-empty-card"><p>目前篩選條件下沒有符合的題目。</p>${z?'<button type="button" class="jpy5-secondary-btn" data-back-setup>返回測驗設定</button>':""}</div>`,g.querySelector("[data-back-setup]")?.addEventListener("click",z,{signal:O.signal});return}if(B>=J.length){ue||(ue=!0,V($,we));let q=we.filter(le=>le.correct).length,F=we.filter(le=>!le.correct).map(le=>le.q),he=Math.round(q/J.length*100);g.innerHTML=`<article class="jpy5-quiz-setup">
            <p style="margin:0;color:var(--book-muted);font-size:.88rem">${o($)}完成</p>
            <p style="margin:4px 0 6px;color:var(--book-primary);font:750 2.2rem/1.2 var(--book-sans);font-variant-numeric:tabular-nums">${q} / ${J.length}</p>
            <p style="margin:0 0 16px;color:var(--book-muted);font-size:.9rem">正確率 ${he}%</p>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px">
              ${F.length?`<button type="button" class="jpy5-primary-btn" data-run-wrong>重做錯題（${F.length} 題）</button>`:""}
              <button type="button" class="${F.length?"jpy5-secondary-btn":"jpy5-primary-btn"}" data-run-again>再做一組</button>
              ${z?'<button type="button" class="jpy5-secondary-btn" data-back-setup>調整測驗設定</button>':""}
            </div>
            <div class="jpy5-history-list">
              ${we.map((le,W)=>{let te=le.q.options.find(ie=>ie.id===le.q.answerId)?.text||"",je=le.q.options.find(ie=>ie.id===le.answerId)?.text||"";return`<div class="jpy5-feedback-box${le.correct?"":" is-wrong"}" style="margin:0">
                  <strong>${le.correct?"答對":"答錯"} · 第 ${W+1} 題：</strong><span lang="ja" style="font-family:var(--book-ja)">${o(le.q.prompt)}</span>
                  ${le.correct?"":`<div style="margin-top:4px;color:var(--book-accent)">你的答案：${o(je)}</div>`}
                  <div style="margin-top:2px;color:var(--book-muted)">正確答案：${o(te)}</div>
                </div>`}).join("")}
            </div>
          </article>`,g.querySelector("[data-run-wrong]")?.addEventListener("click",()=>y(F),{signal:O.signal}),g.querySelector("[data-run-again]")?.addEventListener("click",()=>$e(),{signal:O.signal}),g.querySelector("[data-back-setup]")?.addEventListener("click",()=>z?.(),{signal:O.signal});return}let Te=J[B],K=ce!==null&&!ke,U=K&&ce===Te.answerId,fe=Math.round((B+(K?1:0))/J.length*100),Ke=Me(v,Te.module,Te.sourceId);g.innerHTML=`<article class="jpy5-question-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;color:var(--book-muted);font-size:.85rem">
            <span>第 ${B+1} / ${J.length} 題 · ${o($)}</span>
            <div style="display:flex;align-items:center;gap:10px">
              ${ke?"":`<span>答對 ${we.filter(q=>q.correct).length} 題</span>`}
              ${z?'<button type="button" class="jpy5-secondary-btn" data-back-setup style="min-height:36px;padding:4px 10px;font-size:.8rem">設定</button>':""}
            </div>
          </div>
          <div class="jpy5-progress-bar"><span style="width:${fe}%"></span></div>
          <h2 class="jpy5-question-prompt" lang="ja">${o(Te.prompt)}</h2>
          <div class="jpy5-choice-grid${Te.options.length===2?" is-binary":""}">
            ${Te.options.map((q,F)=>{let he="jpy5-choice-btn";return K&&(q.id===Te.answerId?he+=" is-correct":q.id===ce&&(he+=" is-wrong")),`<button type="button" class="${he}" data-opt-id="${o(q.id)}"${K?" disabled":""}>
                ${Te.options.length===2?"":`<span class="jpy5-choice-letter">${String.fromCharCode(65+F)}</span>`}
                <span>${o(q.text)}</span>
              </button>`}).join("")}
          </div>
          ${K?`<div class="jpy5-feedback-box${U?"":" is-wrong"}">
            <strong>${U?"答對了":`正確答案：${o(Te.options.find(q=>q.id===Te.answerId)?.text||"")}`}</strong>
            ${Te.explanationZh?`<p style="margin:6px 0 0">${o(Te.explanationZh)}</p>`:""}
            ${Te.example?.ja?`<blockquote><p lang="ja" style="margin:0">${o(Te.example.ja)}</p>${Te.example.zh?`<p style="margin:2px 0 0">${o(Te.example.zh)}</p>`:""}</blockquote>`:""}
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:12px">
              <a href="${Ke}" style="color:var(--book-primary);font-weight:650;font-size:.86rem">回看本課${Xe[Te.module]||"文法"}來源 →</a>
              <button type="button" class="jpy5-primary-btn" data-next-q>${B+1===J.length?"查看練習結果":"下一題"}</button>
            </div>
          </div>`:""}
        </article>`,g.querySelectorAll("[data-opt-id]").forEach(q=>{q.addEventListener("click",()=>{ce=q.dataset.optId,we.push({q:Te,answerId:ce,correct:ce===Te.answerId}),ke&&(B+=1,ce=null),Ae()},{signal:O.signal})}),g.querySelector("[data-next-q]")?.addEventListener("click",()=>{B+=1,ce=null,Ae()},{signal:O.signal}),g.querySelector("[data-back-setup]")?.addEventListener("click",()=>z?.(),{signal:O.signal})}Ae()},Z=function(g=null){let $=g||Gt(m).slice(0,Math.min(ve,m.length)),J=g?`錯題重溫（${$.length} 題）`:ve===10?"本課進階 10 題":"本課快速 5 題";Ie(He,{label:J,questions:$,examMode:!1,onRestart:()=>Z(),onRetryWrong:ke=>Z(ke)})},Ne=function(){let g=se(),$=_.filter(J=>g.has(J.id)).length;ge.innerHTML=`<div class="jpy5-quiz-setup">
        <h2>第 ${f} 課文法測驗（共 ${_.length} 題）</h2>
        <div class="jpy5-setup-group">
          <span class="jpy5-setup-label">作答模式</span>
          <div class="jpy5-setup-options">
            <button type="button" class="jpy5-setup-chip" data-qsetup-exam="false" aria-pressed="${!Re}">即時解說</button>
            <button type="button" class="jpy5-setup-chip" data-qsetup-exam="true" aria-pressed="${Re}">模擬測驗（交卷後計分）</button>
          </div>
        </div>
        <div class="jpy5-setup-group">
          <span class="jpy5-setup-label">題目數量</span>
          <div class="jpy5-setup-options">
            ${[10,20,_.length].filter((J,ke,$e)=>J>0&&$e.indexOf(J)===ke).map(J=>`<button type="button" class="jpy5-setup-chip" data-qsetup-limit="${J}" aria-pressed="${be===J}">${J===_.length?`全部 ${J} 題`:`${J} 題`}</button>`).join("")}
          </div>
        </div>
        <div class="jpy5-setup-group">
          <span class="jpy5-setup-label">句型範圍</span>
          <div class="jpy5-setup-options">
            <button type="button" class="jpy5-setup-chip" data-qsetup-scope="all" aria-pressed="${Pe==="all"}">全部句型（${_.length}）</button>
            ${$?`<button type="button" class="jpy5-setup-chip" data-qsetup-scope="wrong" aria-pressed="${Pe==="wrong"}">曾答錯題目（${$}）</button>`:""}
            ${s.map((J,ke)=>{let $e=_.filter(y=>y.sourceId===J.id).length;return $e?`<button type="button" class="jpy5-setup-chip" data-qsetup-scope="${o(J.id)}" aria-pressed="${Pe===J.id}" lang="ja">${Vt[ke]||ke+1} ${o(J.pattern)}（${$e}）</button>`:""}).join("")}
          </div>
        </div>
        <button type="button" class="jpy5-primary-btn" data-start-full-quiz>開始文法測驗</button>
      </div>`,ge.querySelectorAll("[data-qsetup-exam]").forEach(J=>{J.addEventListener("click",()=>{Re=J.dataset.qsetupExam==="true",Ne()},{signal:O.signal})}),ge.querySelectorAll("[data-qsetup-limit]").forEach(J=>{J.addEventListener("click",()=>{be=Number(J.dataset.qsetupLimit)||10,Ne()},{signal:O.signal})}),ge.querySelectorAll("[data-qsetup-scope]").forEach(J=>{J.addEventListener("click",()=>{Pe=J.dataset.qsetupScope,Ne()},{signal:O.signal})}),ge.querySelector("[data-start-full-quiz]")?.addEventListener("click",()=>x(),{signal:O.signal})},x=function(g=null){let $=[..._];if(g)$=g;else{if(Pe==="wrong"){let ke=se();$=$.filter($e=>ke.has($e.id))}else Pe!=="all"&&($=$.filter(ke=>ke.sourceId===Pe));$=Gt($).slice(0,Math.min(be,$.length))}let J=Re?`文法模擬測驗（${$.length} 題）`:`文法測驗（${$.length} 題）`;Ie(ge,{label:J,questions:$,examMode:Re,onRestart:()=>x(),onRetryWrong:ke=>x(ke),onBackToSetup:()=>Ne()})},w=function(){let g=k();if(!g.length){re.innerHTML=`<div class="jpy5-empty-card">
          <h2 style="margin:0 0 8px;font-size:1.12rem">暫時未有測驗紀錄</h2>
          <p style="margin:0 0 16px;color:var(--book-muted)">完成「本課練習」或「文法測驗」後，成績與答題明細會自動儲存在這裏。</p>
          <button type="button" class="jpy5-primary-btn" data-go-quiz>前往文法測驗</button>
        </div>`,re.querySelector("[data-go-quiz]")?.addEventListener("click",()=>Ee("quiz"),{signal:O.signal});return}re.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;color:var(--book-muted);font-size:.85rem">
        <span>共 ${g.length} 次測驗紀錄</span>
        <button type="button" class="jpy5-secondary-btn" data-clear-history style="color:var(--book-accent)">清除紀錄</button>
      </div>
      <div class="jpy5-history-list">
        ${g.map($=>{let J=$.total>0?Math.round($.score/$.total*100):0,ke=new Date($.at).toLocaleString("zh-HK",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"});return`<article class="jpy5-history-card">
            <div class="jpy5-history-head">
              <div>
                <span class="jpy5-history-score">${$.score} / ${$.total}</span>
                <span class="jpy5-history-meta" style="margin-left:8px">${J}% · ${o($.label)}</span>
              </div>
              <span class="jpy5-history-meta">${o(ke)}</span>
            </div>
            ${Array.isArray($.items)&&$.items.length?`<details>
              <summary>查看題目明細（${$.items.length} 題）</summary>
              <div style="display:grid;gap:6px;margin-top:8px;font-size:.86rem">
                ${$.items.map(($e,y)=>`<div>
                  <strong>${$e.correct?"✓":"✕"} ${y+1}.</strong> <span lang="ja" style="font-family:var(--book-ja)">${o($e.prompt)}</span>
                  <div style="color:var(--book-muted)">${$e.correct?`答案：${o($e.correctText)}`:`你的答案：${o($e.chosen)} ｜ 正確：${o($e.correctText)}`}</div>
                </div>`).join("")}
              </div>
            </details>`:""}
          </article>`}).join("")}
      </div>`,re.querySelector("[data-clear-history]")?.addEventListener("click",()=>{try{localStorage.removeItem(I)}catch{}w()},{signal:O.signal})},I=`jp-study-quiz-history-v1:${v}`,j=`jp-study-quiz-wrong-v1:${v}`,_=l.filter(g=>g.module==="grammar"),m=_.length?_:l;Y.textContent=`依據第 ${f} 課學校文法與例句編製（共 ${_.length} 道文法題；本課生字測驗題庫建立前暫不顯示）。`,R.innerHTML=`<a href="${Me(v,"reading")}?mode=questions">閱讀課後練習（${o(S)}）→</a>
      <a href="${Me(v,"listening")}">聽力課本活動（話す・聞く）→</a>
      <button type="button" data-footer-all-cards>開啟跨課閃卡 →</button>`,C(R.querySelector("[data-footer-all-cards]"),"click",()=>{T?.(),u?.(t,"all")});let k=()=>{try{let g=JSON.parse(localStorage.getItem(I)||"[]");return Array.isArray(g)?g:[]}catch{return[]}},pe=g=>{try{localStorage.setItem(I,JSON.stringify(g.slice(0,30)))}catch{}},se=()=>{try{let g=JSON.parse(localStorage.getItem(j)||"[]");return new Set(Array.isArray(g)?g:[])}catch{return new Set}},de=g=>{try{localStorage.setItem(j,JSON.stringify([...g]))}catch{}};c.innerHTML=`<main class="jpy5-workbook">
      <section data-ex-pane="practice" aria-label="本課練習">
        <div class="jpy5-exercise-pills" role="group" aria-label="題數選擇">
          <button type="button" class="jpy5-pill-toggle" data-quick-count="5" aria-pressed="true">快速 5 題</button>
          <button type="button" class="jpy5-pill-toggle" data-quick-count="10" aria-pressed="false">進階 10 題</button>
        </div>
        <div data-quick-stage></div>
      </section>

      <section data-ex-pane="quiz" aria-label="文法測驗" hidden>
        <div data-full-quiz-stage></div>
      </section>

      <section data-ex-pane="history" aria-label="測驗紀錄" hidden>
        <div data-history-stage></div>
      </section>
    </main>`;let Ce="practice",Se=[...c.querySelectorAll("[data-ex-pane]")],He=c.querySelector("[data-quick-stage]"),ge=c.querySelector("[data-full-quiz-stage]"),re=c.querySelector("[data-history-stage]");ae.querySelectorAll("[data-ex-tab]").forEach(g=>{C(g,"click",()=>Ee(g.dataset.exTab))});let ve=5;c.querySelectorAll("[data-quick-count]").forEach(g=>{C(g,"click",()=>{ve=Number(g.dataset.quickCount)||5,c.querySelectorAll("[data-quick-count]").forEach($=>$.setAttribute("aria-pressed",String($===g))),Z()})}),Z();let Re=!1,be=10,Pe="all"}let h=ae.querySelector("h1");if(b){let I=ae.querySelector(`#source-${CSS.escape(b)}`);I&&(h=I,requestAnimationFrame(()=>I.scrollIntoView({behavior:"smooth",block:"center"})))}return{focusTarget:h,dispose(){D?.dispose(),O.abort()}}}var us="jp-study-intermediate-reader-text-size-v1",Ji="jp-study-theme",Wi=[.25,.5,.75,1,1.25,1.5,1.75,2],Tn=["①","②","③","④","⑤","⑥","⑦","⑧","⑨","⑩","⑪","⑫","⑬","⑭","⑮","⑯","⑰","⑱","⑲","⑳"],Qi={"y3-intermediate-1-l01":"畳","y3-intermediate-1-l02":"外来語","y3-intermediate-1-l03":"時間よ、止まれ！","y3-intermediate-1-l04":"電話嫌い"},In=Object.freeze({"y3-intermediate-1-l01":{url:"https://ttrw.jp/static/sound/sound202406111718097792.mp3",label:"課本原聲 · MP3 2（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-01.json",ranges:[[7.94,31.6],[33.7,66.3],[68.62,90.22],[92.66,118.3]],sentences:[[7.94,14.14],[14.9,19.04],[20.16,31.6],[33.7,38.5],[39.18,45.94],[47.16,50.62],[52.12,58.46],[60.24,66.3],[68.62,84.76],[86.66,90.22],[92.66,101.26],[103.48,109.18],[110.24,118.3]]},"y3-intermediate-1-l02":{url:"https://ttrw.jp/static/sound/sound202406111718098447.mp3",label:"課本原聲 · MP3 6（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-02.json",ranges:[[5.74,24.24],[24.24,42.76],[42.76,73.08],[75.26,98.58],[100.58,111.64],[111.64,122.56]],sentences:[[5.74,10.7],[11.8,15.38],[15.88,21.44],[21.44,24.24],[24.24,28.24],[29.48,34.62],[36.32,42.76],[42.76,47.68],[48.96,54.5],[56.02,60.56],[62.62,66.08],[67.78,73.08],[75.26,79.52],[80.7,83.52],[84.84,88.12],[90.44,98.58],[100.58,104.2],[105.5,111.64],[111.64,117.06],[118.02,122.56]]},"y3-intermediate-1-l03":{url:"https://ttrw.jp/static/sound/sound202406111718099311.mp3",label:"課本原聲 · MP3 11（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-03.json",ranges:[[10.08,26.04],[27.74,68.42],[70.3,88.2]],sentences:[[10.08,26.04],[27.74,31.3],[32.4,41.94],[42.22,56.24],[57.88,68.42],[70.3,78.06],[78.92,88.2]]},"y3-intermediate-1-l04":{url:"https://ttrw.jp/static/sound/sound202406121718175868.mp3",label:"課本原聲 · MP3 15（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-04.json",ranges:[[4.8,28.88],[30.62,46.84],[48.4,61.8],[64.34,90.7],[92.76,113.9]],sentences:[[4.8,9.12],[10.28,20.92],[22.46,28.88],[30.62,37.68],[38.66,44.58],[44.58,46.84],[48.4,54.4],[54.4,61.8],[64.34,72.08],[72.08,83.62],[84.88,90.7],[92.76,102.38],[104.04,113.9]]}});function Xi(){try{let e=Number(localStorage.getItem(us));return e>=.95&&e<=1.9?e:1.15}catch{return 1.15}}function Oa(e){if(!Number.isFinite(e)||e<0)return"0:00";let t=Math.floor(e/60),a=Math.floor(e%60);return`${t}:${String(a).padStart(2,"0")}`}function Ln(e,t,a){return!Array.isArray(e)||!e.length?o(t||""):e.map(n=>typeof n=="string"?o(n):n&&typeof n=="object"&&typeof n.text=="string"?!a||!n.reading?o(n.text):`<ruby>${o(n.text)}<rt>${o(Et(n.reading))}</rt></ruby>`:"").join("")}function eo(e){if(!e||!Array.isArray(e.sentences))return null;let t=[];for(let a of e.sentences)Array.isArray(a?.tokens)&&t.push(...a.tokens);return t.length?t:null}function ds(e,t,a,n,r){let s=Array.isArray(e?.blocks)?e.blocks:[];if(!s.length)return null;let i=new Map((Array.isArray(t?.blocks)?t.blocks:[]).map(O=>[O.blockId,O])),l=a?.translations&&typeof a.translations=="object"?a.translations:{},b=a?.audio?.pages&&typeof a.audio.pages=="object"?a.audio.pages:{},u=n?.assetId&&Array.isArray(b[n.assetId])?b[n.assetId]:Object.values(b).find(Array.isArray)||[],A=new Map(u.map(O=>[O.id,O])),T=In[r.key]?.ranges||[],L=In[r.key]?.sentences||[],v=0,E=s.map((O,C)=>{let ae=O.id||`paragraph${C+1}`,M=A.get(ae),ne=Array.isArray(T[C])?T[C]:null,oe=typeof O.speaker=="string"&&O.speaker?O.speaker:"",c=typeof O.text=="string"?O.text:"",R=i.get(ae),Y=eo(R),D=Array.isArray(R?.sentences)?R.sentences.map(h=>{let I=v++,j=Array.isArray(L[I])?L[I]:null;return{id:h.id||`s-${I}`,index:I,tokens:Array.isArray(h.tokens)?h.tokens:[],start:j?j[0]:null,end:j?j[1]:null}}):[];return{id:ae,index:C,speaker:oe,ja:c,zh:typeof l[ae]=="string"?l[ae]:"",tokens:Y,sentences:D,start:Number.isFinite(M?.start)?M.start:ne?ne[0]:null,end:Number.isFinite(M?.end)?M.end:ne?ne[1]:null}}),f=new Map(E.map((O,C)=>[O.id,C])),P=(Array.isArray(a?.questions)?a.questions:[]).map(O=>{let C=0;return typeof O.evidence=="number"&&O.evidence>=0&&O.evidence<E.length?C=O.evidence:typeof O.evidence=="string"&&f.has(O.evidence)&&(C=f.get(O.evidence)),{prompt:O.prompt||"",choices:Array.isArray(O.choices)?O.choices:[],answer:Number.isInteger(O.answer)?O.answer:0,evidence:C}}),Q=a?.title||n?.label||`第 ${r.lesson} 課 閱讀`;return{key:r.key,sourceType:"textbook",title:Q,titleTokens:Array.isArray(a?.titleTokens)?a.titleTokens:null,guide:a?.guide||"",printedPage:n?.printedPage||null,paragraphs:E,questions:P}}function to(e,t){let n=(Array.isArray(e?.paragraphs)?e.paragraphs:[]).map((i,l)=>({id:`paragraph${l+1}`,index:l,speaker:"",ja:i.ja||"",zh:i.zh||"",tokens:Array.isArray(i.tokens)?i.tokens:null,start:null,end:null})),s=(Array.isArray(e?.questions)?e.questions:[]).map(i=>({prompt:i.prompt||"",choices:Array.isArray(i.choices)?i.choices:[],answer:Number.isInteger(i.answer)?i.answer:0,evidence:Number.isInteger(i.evidence)&&i.evidence>=0&&i.evidence<n.length?i.evidence:0}));return{key:t.key,sourceType:"practice",title:e?.title||`第 ${t.lesson} 課 閱讀`,titleTokens:null,guide:e?.guide||"",printedPage:null,paragraphs:n,questions:s}}function ao(e){return!e?.paragraphs?.length||!e?.questions?.length?null:{key:e.key,title:e.title,guide:e.guide||"閱讀課文後回答理解問題。",paragraphs:e.paragraphs.map(t=>({ja:t.ja,zh:t.zh,...Array.isArray(t.tokens)?{tokens:t.tokens}:{}})),questions:e.questions}}function ps(e,{lesson:t,catalog:a,previousLesson:n,nextLesson:r,assetUrl:s,privateFetch:i,fetchPublicReading:l,openTools:b,getVocabulary:u,getAccountId:A,getRate:T,setRate:L}){let v=new AbortController,E=(d,N,ee)=>d?.addEventListener(N,ee,{signal:v.signal}),f=window.matchMedia("(min-width: 960px)"),S=!!t.book?.startsWith("中級"),P=S?a.filter(d=>d.schoolYear===t.schoolYear&&d.book?.startsWith("中級")):a.filter(d=>d.schoolYear===t.schoolYear),Q=S&&n&&!n.book?.startsWith("中級")?null:n,O=r,C=In[t.key]||null,ae=S?t.local?.listening?.audioId:null,M=C?.url||(ae?s(ae):""),ne=C?.label||(ae?"課本原聲 · 點擊段落或播放全文":""),oe=!!M,c=!0,R=!1,Y=!0,D=!1,h="original",I="practice",j="questions",_=Xi(),m=null,k=null,pe=null,se=!1,de=typeof T=="function"?T():1,V=null,Ce=null,Se=new Set,He=da(t),ge=t.local?.reading?.assetId?s(t.local.reading.assetId):"",re=t.local?.guide?.assetId?s(t.local.guide.assetId):"",Ee=(d,N)=>d?`<a href="${Me(d.key,"reading")}">${N}<small>${o(Sn(d,t))}</small></a>`:"",Ie=e.ownerDocument.createElement("section");Ie.id="unified-reading-entry",He&&(Ie.dataset.y13Study="true"),Ie.dataset.lessonKey=t.key,Ie.dataset.view="reading",Ie.dataset.readerModeState=h,Ie.dataset.companionTab=I,Ie.style.setProperty("--intermediate-text-size",`${_}rem`);let ve=He?ua(t,a,S?"reading":"listening",{section:"reading"}):`<header class="intermediate-header" data-reader-only>
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${nt(t.schoolYear,t.key)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="unified-lesson-menu">
            <span data-picker-label>第 ${t.lesson} 課 · ${o(t.book)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="unified-lesson-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${t.schoolYear} 學年 · ${o(t.book)}</p>
            ${P.map(d=>`<a href="${Me(d.key,"reading")}"${d.key===t.key?' aria-current="page"':""}>
              <span>第 ${d.lesson} 課 · ${o(Qi[d.key]||d.book)}</span>${d.key===t.key?"<small>目前</small>":""}
            </a>`).join("")}
          </div>
        </div>
      </div>
      <div class="intermediate-nav-right">
        <div data-reader-display-group>
          <button type="button" class="intermediate-aa-btn" data-reader-display aria-expanded="false" aria-controls="unified-display-settings" title="字體與外觀">Aa</button>
          <div id="unified-display-settings" data-reader-display-settings role="group" aria-label="字體與外觀設定" hidden>
            <span class="display-setting-label">正文字體</span>
            <div class="display-size-row">
              <button type="button" data-reader-smaller aria-label="縮小正文字體">A−</button>
              <button type="button" data-reader-larger aria-label="放大正文字體">A＋</button>
            </div>
            <button type="button" class="display-theme-btn" data-reader-theme>切換夜間模式</button>
          </div>
        </div>
        <button type="button" data-intermediate-tools aria-haspopup="dialog" aria-controls="tools-dialog">⚙ 工具</button>
      </div>
    </div>
    <nav data-intermediate-tabs aria-label="本課學習活動">
      ${Object.entries(Xe).map(([d,N])=>`<a href="${Me(t.key,d)}"${d==="reading"?' aria-current="page"':""}>${N}</a>`).join("")}
    </nav>
  </header>`;Ie.innerHTML=`${ve}
  ${He&&!S?Ca(t,"reading"):""}

  <div data-reader-only data-intermediate-controls class="intermediate-mobile-bar">
    <div data-reader-segments role="group" aria-label="課文和練習">
      <button type="button" data-reader-mode="original" aria-pressed="true" aria-controls="unified-reading-text" disabled>📖 課文</button>
      <button type="button" data-reader-mode="practice" aria-pressed="false" aria-controls="unified-reading-practice" disabled>✏️ 課後練習</button>
    </div>
  </div>

  <div data-reader-only class="intermediate-content intermediate-workspace">
    <div class="intermediate-primary-pane">
      <div class="intermediate-title-block">
        <span data-reading-origin></span>
        <p class="intermediate-kicker">第 ${t.schoolYear} 學年 · ${o(t.book)} · 第 ${t.lesson} 課</p>
        <h1 class="official-reader-title" lang="ja" tabindex="-1">第 ${t.lesson} 課 閱讀</h1>
      </div>
      <div class="intermediate-quick-pills" data-reader-mode-controls role="group" aria-label="閱讀輔助開關">
        <button type="button" data-reader-furigana aria-pressed="true" disabled>假名</button>
        <button type="button" data-reader-translation aria-pressed="false" disabled>全文翻譯</button>
        <button type="button" data-reader-sentences aria-pressed="true" disabled>逐句點讀</button>
      </div>
      <p class="intermediate-reader-status" data-audio-loading role="status">正在載入課文…</p>
      <article id="unified-reading-text" class="reader-body" lang="ja" hidden></article>
      <div class="intermediate-next-cta" data-reader-next-cta hidden>
        <p>讀完課文了嗎？試試課後理解練習鞏固記憶。</p>
        <button type="button" class="course-primary" data-reader-go-practice>完成閱讀 → 開始課後練習</button>
      </div>
      <details class="intermediate-source-features">
        <summary>資料來源與課本參考</summary>
        <p data-source-note>大家的日本語 ${o(t.book)}，第 ${t.lesson} 課。${C?"課本原聲由天天日文提供。":""}</p>
        ${ge||re?`<div class="private-source-actions">
          ${ge?`<a class="original-reference" href="${o(ge)}" target="_blank" rel="noopener">課本全課 PDF ↗</a>`:""}
          ${re?`<a href="${o(re)}" target="_blank" rel="noopener">學習輔導用書 PDF ↗</a>`:""}
        </div>`:""}
      </details>
      <nav class="lesson-neighbours" aria-label="按教材次序轉課">
        ${Ee(Q,"← 上一課")}${Ee(O,"下一課 →")}
      </nav>
    </div>

    <aside class="intermediate-companion-pane" aria-label="閱讀練習與雙語對照">
      <div class="companion-tabs" role="tablist" aria-label="輔助視窗分頁">
        <button type="button" data-companion-tab="practice" aria-selected="true">課後練習</button>
        <button type="button" data-companion-tab="bilingual" aria-selected="false">雙語對照</button>
      </div>
      <div id="unified-reading-practice" data-intermediate-practice hidden></div>
      <div id="unified-bilingual-pane" class="intermediate-bilingual-pane" data-intermediate-bilingual hidden></div>
    </aside>
  </div>

  <div class="intermediate-audio-dock"${oe?"":" hidden"}>
    <div class="intermediate-player">
      ${oe?`<audio preload="metadata" src="${o(M)}" data-dock-audio></audio>`:""}
    </div>
    <div class="audio-dock-bar" data-reader-only>
      <button type="button" class="dock-play-btn" data-dock-play aria-label="播放或暫停課本原聲">▶</button>
      <div class="dock-center">
        <div class="dock-meta">
          <span class="dock-label" data-dock-label>${o(ne)}</span>
          <span class="dock-time" data-dock-time>0:00 / 0:00</span>
        </div>
        <div class="dock-track" data-dock-track role="slider" tabindex="0" aria-label="朗讀進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="dock-fill" data-dock-fill></div>
        </div>
      </div>
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">
        ${Wi.map(d=>`<option value="${d}"${Math.abs(d-de)<.01?" selected":""}>${d}×</option>`).join("")}
      </select>
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">🔁 句</button>
    </div>
  </div>`,e.replaceChildren(Ie);let Z=d=>Ie.querySelector(d),Re=Z("[data-lesson-picker-group]"),be=Z("[data-lesson-picker]"),Pe=Z("[data-lesson-picker-menu]"),Ne=Z("[data-picker-label]"),x=Z("[data-reader-display-group]"),w=Z("[data-reader-display]"),g=Z("[data-reader-display-settings]"),$=Z("[data-reader-smaller]"),J=Z("[data-reader-larger]"),ke=Z("[data-reader-theme]"),$e=Z("[data-intermediate-tools]"),y=[...Ie.querySelectorAll("[data-reader-mode]")],z=[...Ie.querySelectorAll("[data-companion-tab]")],B=Z(".official-reader-title"),ce=Z("[data-reader-furigana]"),we=Z("[data-reader-translation]"),ue=Z("[data-reader-sentences]"),Ae=Z("[data-audio-loading]"),Te=Z("#unified-reading-text"),K=Z("[data-reader-next-cta]"),U=Z("[data-reader-go-practice]"),fe=Z("[data-source-note]"),Ke=Z("[data-intermediate-practice]"),q=Z("[data-intermediate-bilingual]"),F=Z("[data-dock-audio]"),he=Z("[data-dock-play]"),le=Z("[data-dock-label]"),W=Z("[data-dock-time]"),te=Z("[data-dock-track]"),je=Z("[data-dock-fill]"),ie=Z("[data-dock-speed]"),De=Z("[data-dock-loop]");function xe(){if(!ke)return;let d=document.documentElement.dataset.theme==="dark";ke.textContent=d?"切換米白模式":"切換夜間模式"}function Ye(d){if(_=Math.min(1.9,Math.max(.95,Math.round((_+d)*100)/100)),Ie.style.setProperty("--intermediate-text-size",`${_}rem`),$&&($.disabled=_<=.95),J&&(J.disabled=_>=1.9),d)try{localStorage.setItem(us,String(_))}catch{}}function Ve(){if(k){if(pe){pe.openMode(j);return}pe=Ct(Ke,k,{official:m?.sourceType==="textbook",embedded:!0,mode:j,vocabulary:typeof u=="function"?u(t.key):[],accountId:typeof A=="function"?A():"",furigana:c,onModeChange:d=>{j=d}})}}function G(d){I=d==="bilingual"?"bilingual":"practice",Ie.dataset.companionTab=I;for(let Le of z)Le.setAttribute("aria-selected",String(Le.dataset.companionTab===I));let N=f.matches,ee=se&&!!k&&(N?I==="practice":h==="practice"),ye=se&&N&&I==="bilingual";Ke.hidden=!ee,q.hidden=!ye,ee&&Ve()}function ze(d){let N=d==="practice"&&!!k,ee=f.matches;h=N?"practice":"original",Ie.dataset.readerModeState=h,Te.hidden=!se||!ee&&N,K.hidden=!se||!k||ee||N;for(let ye of y)ye.setAttribute("aria-pressed",String(ye.dataset.readerMode===h));N&&!ee&&(I="practice"),G(I)}function _e(){we.setAttribute("aria-pressed",String(R&&!we.disabled)),Te.querySelectorAll(".reader-block").forEach(d=>{let N=d.dataset.blockId,ee=d.querySelector(".reader-translation"),ye=d.querySelector(".paragraph-peek-button");if(!ee)return;let Le=R!==Se.has(N);ee.hidden=!Le,ye&&ye.setAttribute("aria-pressed",String(Le))})}function qe(d){return Array.isArray(d.sentences)&&d.sentences.length?d.sentences.map(N=>{let ee=oe&&Y&&Number.isFinite(N.start)&&Number.isFinite(N.end),ye=Ln(N.tokens,"",c);if(!ee)return`<span class="reader-sentence" data-sentence-index="${N.index}">${ye}</span>`;let Le=V?.kind==="sentence"&&V.index===N.index;return`<span class="reader-sentence" data-sentence-index="${N.index}" role="button" tabindex="0" aria-pressed="${Le}" aria-label="播放第 ${N.index+1} 句">${ye}</span>`}).join(""):Ln(d.tokens,d.ja,c)}function Qe(){m&&(B.innerHTML=Ln(m.titleTokens,m.title,c),Ne&&(Ne.textContent=`第 ${t.lesson} 課 · ${m.title}`),Te.setAttribute("aria-label",m.title),Te.innerHTML=m.paragraphs.map(d=>{let N=Tn[d.index]||`第 ${d.index+1} 段`,ee=R!==Se.has(d.id),ye=V?.kind==="paragraph"&&V.index===d.index;return`<div class="reader-block" data-block-id="${o(d.id)}">
        <div class="reader-block-head">
          <span class="reader-block-badge">${o(N)}${d.speaker?` · ${o(d.speaker)}`:""}</span>
          <div class="reader-block-actions">
            ${d.zh?`<button type="button" class="paragraph-peek-button" data-peek-block="${o(d.id)}" aria-pressed="${ee}" aria-label="顯示或隱藏第 ${d.index+1} 段繁中翻譯">譯</button>`:""}
            ${oe&&Number.isFinite(d.start)?`<button type="button" class="paragraph-audio-button" data-speak-para="${d.index}" aria-pressed="${ye}" aria-label="播放第 ${d.index+1} 段">${ye?"⏸ 朗讀中":"▶ 朗讀"}</button>`:""}
          </div>
        </div>
        <p>${qe(d)}</p>
        ${d.zh?`<p class="reader-translation" lang="zh-Hant"${ee?"":" hidden"}>${o(d.zh)}</p>`:""}
      </div>`}).join(""))}function it(){if(!m)return;let d=m.paragraphs.filter(N=>N.zh);if(q.replaceChildren(),d.length)for(let N of d){let ee=document.createElement("article");ee.className="bilingual-card";let ye=document.createElement("h3");ye.textContent=`第 ${Tn[N.index]||N.index+1} 段翻譯`;let Le=document.createElement("p");Le.lang="zh-Hant",Le.textContent=N.zh,ee.append(ye,Le),q.append(ee)}else{let N=document.createElement("p");N.className="bilingual-empty",N.textContent="本課暫未提供逐段繁體中文翻譯。",q.append(N)}}He?jn(Ie,{signal:v.signal,onOpenTools:b}):(E(be,"click",()=>{let d=be.getAttribute("aria-expanded")==="true";be.setAttribute("aria-expanded",String(!d)),Pe.hidden=d,w.setAttribute("aria-expanded","false"),g.hidden=!0}),E(w,"click",()=>{let d=w.getAttribute("aria-expanded")==="true";w.setAttribute("aria-expanded",String(!d)),g.hidden=d,be.setAttribute("aria-expanded","false"),Pe.hidden=!0}),E(document,"click",d=>{!g.hidden&&!x.contains(d.target)&&(w.setAttribute("aria-expanded","false"),g.hidden=!0),!Pe.hidden&&!Re.contains(d.target)&&(be.setAttribute("aria-expanded","false"),Pe.hidden=!0)}),E($,"click",()=>Ye(-.1)),E(J,"click",()=>Ye(.1)),E(ke,"click",()=>{let d=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=d;try{localStorage.setItem(Ji,d)}catch{}xe()}),E($e,"click",()=>b?.())),E(ce,"click",()=>{c=!c,ce.setAttribute("aria-pressed",String(c)),Qe(),pe?.setFurigana?.(c)}),E(we,"click",()=>{R=!R,Se.clear(),_e()}),E(ue,"click",()=>{Y=!Y,ue.setAttribute("aria-pressed",String(Y)),!Y&&V?.kind==="sentence"&&(V=null,F?.pause()),Qe()}),E(De,"click",()=>{D=!D,De.setAttribute("aria-pressed",String(D)),V?.kind==="sentence"&&le&&(le.textContent=`逐句點讀 · 第 ${V.index+1} 句${D?"（重播中）":""}`)});for(let d of y)E(d,"click",()=>ze(d.dataset.readerMode));for(let d of z)E(d,"click",()=>G(d.dataset.companionTab));E(U,"click",()=>{ze("practice"),Ie.querySelector(".intermediate-workspace")?.scrollIntoView({block:"start"})}),E(f,"change",()=>ze(h));function et(){Te.querySelectorAll(".paragraph-audio-button").forEach(d=>{let N=V?.kind==="paragraph"&&Number(d.dataset.speakPara)===V.index;d.setAttribute("aria-pressed",String(N)),d.textContent=N?"⏸ 朗讀中":"▶ 朗讀"}),Te.querySelectorAll('.reader-sentence[role="button"]').forEach(d=>{let N=V?.kind==="sentence"&&Number(d.dataset.sentenceIndex)===V.index;d.setAttribute("aria-pressed",String(N))}),le&&(V?V.kind==="paragraph"?le.textContent=`正在朗讀第 ${Tn[V.index]||V.index+1} 段`:le.textContent=`逐句點讀 · 第 ${V.index+1} 句${D?"（重播中）":""}`:le.textContent=ne||"課本原聲 · 點擊句子或播放全文")}function jt(d){for(let N of m?.paragraphs||[]){let ee=(N.sentences||[]).find(ye=>ye.index===d);if(ee)return ee}return null}function X(){Ce!==null&&(clearTimeout(Ce),Ce=null)}function me(){if(X(),!(!V||!F)){if(V.pendingSeek!==null){if(F.readyState>=1){let d=V.pendingSeek;V.pendingSeek=null;try{F.currentTime=d}catch{}}Ce=setTimeout(me,25);return}if(!F.seeking&&V.end!==null&&F.currentTime>=V.end-.025){if(V.kind==="sentence"&&D){try{F.currentTime=V.start}catch{}Ce=setTimeout(me,25);return}V=null,F.pause(),et();return}F.paused||(Ce=setTimeout(me,25))}}function Fe(d,N,ee,ye){if(!oe||!F||!Number.isFinite(ee))return;if(!F.paused&&V?.kind===d&&V.index===N){V=null,X(),F.pause(),et();return}X();let Le={kind:d,index:N,start:ee,end:Number.isFinite(ye)?ye:null,pendingSeek:ee};if(V=Le,F.playbackRate=de,F.readyState>=1)try{F.currentTime=ee,Le.pendingSeek=null}catch{}et(),F.play().then(()=>{if(V===Le){if(Le.pendingSeek!==null&&F.readyState>=1){let Ge=Le.pendingSeek;Le.pendingSeek=null;try{F.currentTime=Ge}catch{}}me()}}).catch(()=>{V===Le&&(V=null,X(),et())})}return E(Te,"click",d=>{let N=d.target.closest("[data-peek-block]");if(N){let Le=N.dataset.peekBlock;Se.has(Le)?Se.delete(Le):Se.add(Le),_e();return}let ee=d.target.closest("[data-speak-para]");if(ee){let Le=Number(ee.dataset.speakPara),Ge=m?.paragraphs?.[Le];Ge&&Fe("paragraph",Le,Ge.start,Ge.end);return}let ye=d.target.closest('.reader-sentence[role="button"]');if(ye){let Le=Number(ye.dataset.sentenceIndex),Ge=jt(Le);Ge&&Fe("sentence",Le,Ge.start,Ge.end)}}),E(Te,"keydown",d=>{if(d.key!=="Enter"&&d.key!==" ")return;let N=d.target.closest('.reader-sentence[role="button"]');if(!N)return;d.preventDefault();let ee=Number(N.dataset.sentenceIndex),ye=jt(ee);ye&&Fe("sentence",ee,ye.start,ye.end)}),oe&&F&&(F.playbackRate=de,E(he,"click",()=>{F.paused?(V=null,F.playbackRate=de,et(),F.play().catch(()=>{})):(V=null,F.pause(),et())}),E(F,"play",()=>{he.textContent="⏸"}),E(F,"pause",()=>{he.textContent="▶",V||et()}),E(F,"ended",()=>{V=null,he.textContent="▶",je.style.width="0%",et()}),E(F,"loadedmetadata",()=>{if(W.textContent=`${Oa(F.currentTime)} / ${Oa(F.duration)}`,V?.pendingSeek!==null&&V&&F.readyState>=1){let d=V.pendingSeek;V.pendingSeek=null;try{F.currentTime=d}catch{}}}),E(F,"canplay",()=>{if(V?.pendingSeek!==null&&V&&F.readyState>=1){let d=V.pendingSeek;V.pendingSeek=null;try{F.currentTime=d}catch{}}}),E(F,"timeupdate",()=>{if(V&&V.pendingSeek===null&&!F.seeking&&V.end!==null&&F.currentTime>=V.end-.03){if(V.kind==="sentence"&&D){try{F.currentTime=V.start}catch{}return}V=null,X(),F.pause(),et();return}if(F.duration>0){let d=Math.min(100,F.currentTime/F.duration*100);je.style.width=`${d}%`,te.setAttribute("aria-valuenow",String(Math.round(d))),W.textContent=`${Oa(F.currentTime)} / ${Oa(F.duration)}`}}),E(te,"click",d=>{if(!(F.duration>0))return;let N=te.getBoundingClientRect(),ee=Math.min(1,Math.max(0,(d.clientX-N.left)/N.width));F.currentTime=ee*F.duration}),E(F,"error",()=>{C&&ae&&F.src!==s(ae)&&(F.src=s(ae),le.textContent="本機離線原聲")})),E(ie,"change",()=>{if(de=Number(ie.value)||1,F){F.defaultPlaybackRate=de,F.playbackRate=de;for(let d of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])d in F&&(F[d]=!0)}L?.(de)}),Ye(0),xe(),(async()=>{try{let d=S?t.local?.reading:null,N=Array.isArray(d?.pages)?d.pages.find(Be=>Be.readerId):null;if(N&&typeof i=="function")try{let[Be,Ue,Je]=await Promise.all([i(s(N.readerId),"application/json"),N.studyId?i(s(N.studyId),"application/json").catch(()=>null):null,d.learningId?i(s(d.learningId),"application/json").catch(()=>null):null]),mt=await Be.json(),Xt=Ue?await Ue.json():null,ea=Je?await Je.json():null;v.signal.aborted||(m=ds(mt,Xt,ea,N,t))}catch{m=null}if(!m&&C?.publicReader&&!v.signal.aborted)try{let Be=await fetch(C.publicReader,{cache:"no-cache",mode:"cors",credentials:"omit",signal:v.signal});if(Be.ok){let Ue=await Be.json();!v.signal.aborted&&Ue?.version===1&&(m=ds(Ue.reader,Ue.study,Ue,{printedPage:Ue.printedPage,label:Ue.title},t))}}catch{m=null}if(!m&&!v.signal.aborted){let Be=await l(t.key);!v.signal.aborted&&Be&&(m=to(Be,t))}if(v.signal.aborted)return;if(!m){Ae.textContent="本課閱讀資料暫未能載入。";return}k=ao(m);let ee=m.questions.length,ye=y.find(Be=>Be.dataset.readerMode==="practice");ye&&ee&&(ye.textContent=`✏️ 課後練習 (${ee})`);let Le=z.find(Be=>Be.dataset.companionTab==="practice");Le&&ee&&(Le.textContent=`課後練習 (${ee})`);let Ge=m.sourceType==="practice";Z("[data-reading-origin]").textContent=Ge?"App 原創延伸閱讀":"課本原文",Ge?(y.find(Be=>Be.dataset.readerMode==="original").textContent="📖 短文",fe.textContent=`App 原創延伸閱讀，按${t.book}第 ${t.lesson} 課的詞彙和文法編寫。${S?"":"可切換至「原創聆聽」使用合成朗讀。"}`):m.printedPage&&(fe.textContent=`大家的日本語 ${t.book}，第 ${t.lesson} 課，印刷第 ${m.printedPage} 頁。${C?"課本原聲由天天日文提供。":""}`),Qe(),it(),se=!0,Ae.textContent="",ce.disabled=!m.paragraphs.some(Be=>Array.isArray(Be.tokens)&&Be.tokens.length),we.disabled=!m.paragraphs.some(Be=>!!Be.zh);let bt=oe&&m.paragraphs.some(Be=>(Be.sentences||[]).some(Ue=>Number.isFinite(Ue.start)&&Number.isFinite(Ue.end)));ue.hidden=!bt,ue.disabled=!bt,ue.setAttribute("aria-pressed",String(Y&&bt));for(let Be of y)Be.disabled=Be.dataset.readerMode==="practice"&&!k;_e(),ze(h)}catch{v.signal.aborted||(Ae.textContent="載入本課閱讀時發生錯誤，請稍後重試。")}})(),{focusTarget:B,dispose(){v.abort(),X(),pe?.stop?.(),F&&(F.pause(),F.removeAttribute("src"))}}}var ga="jp-study-private-v1",no="/__local/catalog.json",st=e=>`/__local/asset/${encodeURIComponent(e)}`,Da=e=>`第 ${e.schoolYear} 學年 · ${e.book} · 第 ${e.lesson} 課`;var gs='<a class="back-link" href="#/courses">← 課程目錄</a>',fs='<p id="remedial-storage-status" role="status"></p>',Cn=[.25,.5,.75,1,1.25,1.5,1.75,2],Rt="jp-study-narration-rate-v1",ro=(e,t)=>!lt(e)&&t==="listening"?"會話":Xe[t];function so(){try{return Kt(JSON.parse(localStorage.getItem(dn)))}catch{return Kt(null)}}async function _a(e){try{return await caches.match(e,{cacheName:ga})}catch{return}}async function St(e,t,a){try{let n=await fetch(e,{cache:"no-store",signal:a});if(!n.ok||!n.headers.get("Content-Type")?.startsWith(t))throw new Error("私人教材未能載入");try{let r=await caches.open(ga);a?.aborted||await r.put(e,n.clone())}catch{}return n}catch(n){a?.throwIfAborted();let r=await _a(e);if(r?.headers.get("Content-Type")?.startsWith(t))return r;throw n}}function bs(e,t,a){return t?St(st(t),"application/json",a).then(n=>n.json()).then(n=>n?.key===e&&n.version===1?n:null).catch(()=>null):Promise.resolve(null)}function io(e,t){let a=e.translations;if(!a&&typeof e.translationsJson=="string")try{a=JSON.parse(e.translationsJson)}catch{return[]}if(!a||typeof a!="object")return[];if(Array.isArray(a))if(a.every(n=>typeof n=="string")){if(a.length!==t.length)return[];a=Object.fromEntries(t.map((n,r)=>[n.id,a[r]]))}else a=Object.fromEntries(a.filter(n=>n&&(n.blockId||n.id)).map(n=>[n.blockId||n.id,n.zh??n.text]));return t.flatMap(({id:n})=>typeof a[n]=="string"&&a[n].trim()?[[n,a[n]]]:[])}function ms(e,t,a){let n,r=()=>{if(e)return n??(n=St(no,"application/json").then(l=>l.json()).catch(()=>{n=void 0})),n},s=async l=>(await r())?.lessons?.[l];return{reader:Br({local:e,async loadReader(l,b){if(!e){let S=t();if(!S||!a)return null;let P=await Promise.all(l.pages.map(C=>a.load(S,C.assetId)));if(b?.aborted||t()!==S)return null;let Q=[],O=P.flatMap((C,ae)=>{if(!C)return[];let M=l.pages[ae],ne=C.version===1&&Nt(JSON.parse(C.readerJson),M),oe=ne&&Yt(JSON.parse(C.studyJson),M,ne);if(!oe)throw new Error("Invalid account reader");return Q.push(...io(C,ne)),{...M,blocks:ne,study:oe}});return O.length?{pages:O,activities:{translations:Object.fromEntries(Q)}}:null}let u=await s(l.key);b?.throwIfAborted();let A=u?.reading,T=l.pages.map(S=>A?.pages?.find(P=>P.page===S.page));if(T.some(S=>!S?.readerId))return null;let[L,v]=await Promise.all([Promise.all(T.map(S=>Mn(S,b))),bs(l.key,A.learningId,b)]),E=u.listening?.audioId;return{pages:L.map(({blocks:S,study:P},Q)=>({...l.pages[Q],blocks:S,study:P,ranges:E===l.recording.audioId?hs(v?.audio,T[Q],S,E):[]})),activities:v}},async getAudio(l){let b=(await s(l.key))?.listening?.audioId;if(b)return{source:st(b),matchesRecording:b===l.recording.audioId}},mountSourceDetails(l,b){if(e&&!b.publicReader)return fo(l,s(b.key))},applyRate(l,b){b.after(document.createRange().createContextualFragment(Ss("reader-narration-rate"))),Rn(l,b)},getRate:Ka,getAccountId:t,signIn:a?.signIn}),loadMetadata:r}}function oo(e){let t=document.querySelector("#private-tools");if(!Object.values(e||{}).some(s=>s.reading?.assetId||s.listening?.audioId))return;t.hidden=!1;let a=t.querySelector("#private-cache-summary"),n=t.querySelector("#clear-private-cache");async function r(){try{let i=(await caches.has(ga)?await(await caches.open(ga)).keys():[]).filter(l=>new URL(l.url).pathname.startsWith("/__local/asset/")).length;a.textContent=i?`已儲存 ${i} 個私人教材檔案。`:"未有私人教材檔案下載。",n.disabled=i===0}catch{a.textContent="目前未能檢查私人教材副本。",n.disabled=!0}}window.addEventListener("jp-study-tools-opened",r),n.addEventListener("click",async()=>{n.disabled=!0;try{await caches.delete(ga),await r(),a.textContent="已移除私人教材副本。";let s=document.querySelector("#private-offline-status");s&&(s.textContent="本課閱讀尚未準備離線副本。");let i=document.querySelector("#audio-status");i&&document.querySelector("#private-audio audio")&&(i.textContent="音訊已載入，已移除離線副本。")}catch{a.textContent="未能移除私人教材副本，請重試。",n.disabled=!1}}),r()}function ys(e){return`<article class="course-material" id="source-${o(e.id)}" tabindex="-1">
    <h3 lang="ja">${o(e.title||e.pattern||e.kanji||e.kana)}</h3>
    ${e.kanji&&e.kana?`<p lang="ja">${o(e.kana)}</p>`:""}
    ${e.meaningZh?`<p>${o(e.meaningZh)}</p>`:""}
    ${e.explanationZh?`<p>${o(e.explanationZh)}</p>`:""}
    ${vt(e)}
    ${["vocabulary","grammar"].includes(e.type)?`<button type="button" data-material-review="${o(e.id)}">溫習這張卡</button>`:""}
  </article>`}function lo(e){return`${e.readerId?'<div id="reader-view"><p role="status">正在載入正文…</p></div>':""}
  <details class="reader-scan"><summary>原頁參考</summary>
    <div class="page-toolbar"><span>原書第 ${o(e.printedPage)} 頁 · <span lang="ja">${o(e.label)}</span></span></div>
    ${e.readerId?`<div class="reader-switch" role="group" aria-label="閱讀顯示方式">
      <button type="button" id="show-reader" aria-pressed="true" aria-controls="reader-view">文字</button>
      <button type="button" id="show-page" aria-pressed="false" aria-controls="page-view">原頁</button>
    </div>`:""}
    <div id="page-view" ${e.readerId?"hidden":""}>
      <div class="reader-controls" role="group" aria-label="原頁放大比例">
        <button type="button" id="page-zoom-out" aria-label="縮小原文頁">−</button>
        <button type="button" id="page-zoom-in" aria-label="放大原文頁">＋</button>
      </div>
      <div class="source-page-frame" id="source-page-frame" tabindex="0" aria-label="可捲動原文頁">
        <p role="status">正在載入原文頁…</p>
      </div>
    </div>
  </details>`}async function Mn(e,t){let a=await St(st(e.readerId),"application/json",t),n=Nt(await a.json(),e);if(!n)throw new Error("Invalid reader");let r;if(e.studyId)try{let s=await St(st(e.studyId),"application/json",t);r=Yt(await s.json(),e,n)}catch{}return{blocks:n,study:r}}async function co(e,t,a,n,r,s,i){let l=e.querySelector("#page-view"),b=e.querySelector("#reader-view"),u=e.querySelector("#show-reader"),A=e.querySelector("#show-page"),T=L=>{b&&(b.hidden=!L,l.hidden=L,L||(b.querySelector("audio")?.pause(),e.querySelector(".reader-scan").open=!0,i()),u.setAttribute("aria-pressed",String(L)),A.setAttribute("aria-pressed",String(!L)))};if(u?.addEventListener("click",()=>T(!0)),A?.addEventListener("click",()=>T(!1)),!!b)try{let[{blocks:L,study:v},E]=await Promise.all([s,n]);if(!a())return;po(b,L,v,v?"正文及註音已對照原頁。圖像及附註可在「原頁」查看。":"此處顯示已核對的日文正文。註音、圖像及附註可在「原頁」查看。",E);let f=hs(E?.audio,t,L,r);f.length&&La(b.querySelector(".reader-body"),f,st(r),Ka)}catch{if(!a())return;T(!1),u.disabled=!0,e.querySelector(".reader-switch").insertAdjacentHTML("afterend",'<p class="content-origin" role="status">文字版暫未能載入，可查看原頁。</p>')}}function uo(e){if(typeof e?.title!="string"||!e.title.trim())return"";let t=e.titleTokens;return`<h3 class="official-reader-title" lang="ja">${Array.isArray(t)&&t.map(n=>typeof n=="string"?n:n?.text).join("")===e.title&&t.every(n=>typeof n=="string"||typeof n?.reading=="string"&&/^[ぁ-ゖー]+$/u.test(n.reading))?t.map(n=>typeof n=="string"?o(n):`<ruby>${o(n.text)}<rt>${o(n.reading)}</rt></ruby>`).join(""):o(e.title)}</h3>
    ${typeof e.guide=="string"?`<p class="official-reading-guide">${o(e.guide)}</p>`:""}`}function hs(e,t,a,n){if(!n||e?.audioId!==n||!Number.isFinite(e.duration)||!Array.isArray(e.pages?.[t.assetId]))return[];let r=new Map(a.map((i,l)=>[i.id,l])),s=e.pages[t.assetId];return s.every((i,l)=>i&&r.has(i.id)&&Number.isFinite(i.start)&&Number.isFinite(i.end)&&i.start>=0&&i.end>i.start&&i.end<=e.duration&&(l===0||r.get(s[l-1].id)<r.get(i.id)&&s[l-1].end<=i.start))?s:[]}function po(e,t,a,n,r){e.innerHTML=`${uo(r)}<div class="reader-controls" role="group" aria-label="正文文字大小">
    <button type="button" id="reader-smaller" aria-label="縮小正文字體">A−</button>
    <button type="button" id="reader-larger" aria-label="放大正文字體">A＋</button>
  </div>
  <div class="reader-body" lang="ja"></div>
  <p class="content-origin">${o(n)}</p>`,a?Ea(e,a):xa(e,t);let s=1.2,i=l=>{s=Math.min(2.4,Math.max(1,s+l)),e.querySelector(".reader-body").style.fontSize=`${s}rem`};e.querySelector("#reader-smaller").addEventListener("click",()=>i(-.2)),e.querySelector("#reader-larger").addEventListener("click",()=>i(.2))}async function go(e,t,a){let n=e.querySelector("#source-page-frame"),r=100,s=i=>{r=Math.max(50,Math.min(250,r+i));let l=n.querySelector("img");l&&(l.style.width=`${r}%`)};e.querySelector("#page-zoom-in").addEventListener("click",()=>s(25)),e.querySelector("#page-zoom-out").addEventListener("click",()=>s(-25));try{let i=await a.load(t.assetId,"image/");if(!i)return;let l=`${t.label}原文，PDF 第 ${t.page} 頁，印刷頁 ${t.printedPage}`;n.innerHTML=`<img src="${i}" alt="${o(l)}" id="original-page-image">`,s(0)}catch{a.isCurrent()&&(n.innerHTML="<p>原頁尚未下載，請連線本機服務後重試。</p>")}}async function qn(e,t,a,n){let r=t.modules.reading;if(!r.available){e.innerHTML='<div class="course-empty"><h3>未有閱讀資料</h3><p>可先使用本課生字、文法與原創練習。</p></div>';return}let s=r.pages||[],i=s.find(P=>`p-${P.page}`===n),l=i||s[0],b=st(r.assetId)+(l?`#page=${encodeURIComponent(l.page)}`:""),u=t.modules.listening,A=r.kind==="dialogue",T=bs(t.key,r.learningId),L=l?.readerId?Mn(l):null;e.innerHTML=`<section class="original-section">
    <p class="content-origin">${A?"原課本會話":"原課本"} · 私人本機來源</p>
    ${l&&(u.audioId||u.online)?`<details class="reading-narration"><summary>${A?"會話原聲":"課文朗讀"}</summary><div class="narration-content"></div></details>`:""}
    ${s.length>1?`<nav class="reader-pages" aria-label="本篇閱讀頁">
      ${s.map(P=>`<a href="${Me(t.key,"reading",`p-${P.page}`)}"
        ${P===l?'aria-current="page"':""}>原書第 ${o(P.printedPage)} 頁</a>`).join("")}
      </nav>`:""}
    ${n&&!i&&l?'<p class="course-note" role="status">找不到指定閱讀頁，已開啟本篇第一頁。</p>':""}
    ${l?lo(l):"<p>原文尚待核對。</p>"}
    ${r.learningId?'<details class="official-learning"><summary>課文繁中翻譯同理解練習</summary><div></div></details>':""}
    ${vs}
    ${$s(t,b)}
  </section>`;let v=e.querySelector(".official-learning");v?.addEventListener("toggle",async()=>{let P=v.querySelector("div");if(!(!v.open||P.hasChildNodes())){P.textContent="正在載入課文練習…";try{let Q=await Promise.all(s.filter(C=>C.readerId).map(C=>C===l?L:Mn(C))),O=vn(await T,Q,t);if(!O)throw new Error("Unavailable textbook practice");if(!a.isCurrent())return;Ct(P,O,{official:!0,mode:"translation",vocabulary:a.vocabulary,accountId:a.getAccountId()})}catch{a.isCurrent()&&(P.textContent="課文譯文及練習暫未能載入。")}}});let E=e.querySelector(".reading-narration");E?.addEventListener("toggle",()=>{if(!E.open){E.querySelector("audio")?.pause();return}let P=E.querySelector(".narration-content");P.hasChildNodes()||(u.audioId?Pn(P,u,a):js(P,u.online))});let f=[[r.assetId,"application/pdf"]];r.learningId&&f.push([r.learningId,"application/json"]),r.learningId&&u.audioId&&f.push([u.audioId,"audio/"]);for(let P of r.pages||[])f.push([P.assetId,"image/"]),P.readerId&&f.push([P.readerId,"application/json",P]),P.studyId&&f.push([P.studyId,"application/json",P]);let S=ks(e,f,a.isCurrent);if(l){let P,Q=()=>P??(P=go(e,l,a)),O=e.querySelector(".reader-scan");O.addEventListener("toggle",()=>{!O.open||l.readerId||Q()}),await co(e,l,a.isCurrent,T,u.audioId,L,Q)}a.isCurrent()&&await S()}var vs=`<div class="private-source-actions">
  <button type="button" id="download-private">準備本課閱讀離線副本</button></div>
  <p class="private-offline-status" id="private-offline-status" role="status">正在檢查閱讀離線副本…</p>`;function ks(e,t,a){let n=e.querySelector("#private-offline-status"),r=async()=>{let i=await Promise.all(t.map(async([l,b,u])=>{let A=await _a(st(l));if(!A?.headers.get("Content-Type")?.startsWith(b))return!1;if(!u)return!0;try{let T=await A.json();if(l!==u.studyId)return!!Nt(T,u);let L=await _a(st(u.readerId)),v=L&&Nt(await L.json(),u);return!!Yt(T,u,v)}catch{return!1}}));a()&&(n.textContent=i.every(Boolean)?"本課閱讀副本已可離線使用。":i.some(Boolean)?"已儲存部分閱讀資料，整課閱讀副本尚未完成。":"本課閱讀尚未準備離線副本。")},s=e.querySelector("#download-private");return s.addEventListener("click",async()=>{s.disabled=!0,n.textContent="正在準備本課閱讀離線副本…";try{for(let[i,l]of t)await St(st(i),l);await r()}catch{a()&&(n.textContent="離線下載未完成，請保持本機服務連線後重試。")}finally{s.disabled=!1}}),r}function fo(e,t){let a=!0,n=()=>a&&e.isConnected;return t.then(r=>{let s=r?.reading;if(!n()||!s?.pages?.length)return;let i=[];s.learningId&&i.push([s.learningId,"application/json"]),r.listening?.audioId&&i.push([r.listening.audioId,"audio/"]);for(let l of s.pages)l.readerId&&i.push([l.readerId,"application/json",l]),l.studyId&&i.push([l.studyId,"application/json",l]);i.length&&(e.innerHTML=vs,ks(e,i,n)())}),()=>{a=!1}}function $s(e,t){let a=e.local.guide;return!t&&!a?"":`<details class="course-references"><summary>資料來源</summary>
    <div class="private-source-actions">
      ${t?`<a class="original-reference" href="${o(t)}" target="_blank" rel="noopener">課本原頁 ↗</a>`:""}
      ${a?`<a href="${st(a.assetId)}" target="_blank" rel="noopener">學習輔導用書 · 未核對 ↗</a>`:""}
    </div>
  </details>`}function Ka(){let e=1;try{let t=Number(localStorage.getItem(Rt));Cn.includes(t)&&(e=t)}catch{}return e}function Rn(e,t){let a=e.querySelector(".narration-rate select"),n=Ka();a.value=String(n),t.defaultPlaybackRate=n,t.playbackRate=n,t.preservesPitch=!0,a.addEventListener("change",()=>{let r=Number(a.value);t.defaultPlaybackRate=r,t.playbackRate=r;try{localStorage.setItem(Rt,String(r))}catch{}}),t.addEventListener("ratechange",()=>{if(Cn.includes(t.playbackRate)){a.value=String(t.playbackRate);try{localStorage.setItem(Rt,a.value)}catch{}}})}function ws(e,t){return`<audio controls preload="${t}" src="${o(e)}">此瀏覽器未支援音訊播放。</audio>
    ${Ss()}`}function Ss(e="narration-rate"){return`<label class="narration-rate" for="${e}">播放速度
      <select id="${e}">${Cn.map(t=>`<option value="${t}">${t}×</option>`).join("")}</select>
    </label>`}function js(e,t){let a=o(t.url);e.innerHTML=`<div class="online-narration">
    <p class="content-origin">課文朗讀 · 天天日文 · 需連線 · 未逐句核對</p>
    ${ws(t.url,"none")}
    <p class="course-note" role="status"></p>
    <a href="${a}" target="_blank" rel="noopener noreferrer">另開錄音 ↗</a>
  </div>`;let n=e.querySelector("audio");Rn(e,n);let r=e.querySelector('[role="status"]');n.addEventListener("error",()=>{r.textContent="暫時未能播放，請檢查網絡連線後再試，或另開錄音。"}),n.addEventListener("playing",()=>{r.textContent=""})}async function Pn(e,t,a){let n=t.kind==="dialogue"?"原課本會話原聲":"原課本朗讀";e.innerHTML=`<p class="content-origin">${n} · 整段播放 · 未逐句核對</p>
    <p id="audio-status" role="status">正在載入音訊…</p><div id="private-audio"></div>`;let r=e.querySelector("#audio-status");try{let s=await a.load(t.audioId,"audio/");if(!s)return;let i=e.querySelector("#private-audio");i.innerHTML=ws(s,"metadata");let l=i.querySelector("audio");Rn(i,l);let b=()=>{a.isCurrent()&&(r.textContent="此錄音暫未能播放。")};l.addEventListener("error",b,{once:!0});let u=await _a(st(t.audioId));l.error?b():a.isCurrent()&&(r.textContent=u?"朗讀副本已可離線播放。":"朗讀已載入，尚未儲存離線副本。")}catch{if(!a.isCurrent())return;r.textContent="音訊尚未下載，請連線本機服務後重試。";let s=document.createElement("button");s.type="button",s.textContent="重新載入錄音",s.addEventListener("click",()=>Pn(e,t,a),{once:!0}),r.after(s)}}async function Fa(e,t,a){if(!t.audioId&&t.online){e.innerHTML='<section class="original-section online-material"></section>',js(e.firstElementChild,t.online);return}if(!t.audioId){e.innerHTML='<div class="course-empty"><h3>未有可確認的聽力音訊</h3><p>可先閱讀本課教材。</p></div>';return}await Pn(e,t,a)}function xs(e,{year:t,lesson:a,getAccountId:n}={}){let r=document.querySelector("#courses-view");if(!r||!Array.isArray(e?.lessons))return;let s=an(e,[],null),i=new Map(s.map(b=>[b.key,b])),l=fn(n||(()=>""));xn(r,{catalog:s,byKey:i,recentEntries:l.read(),year:t,lesson:a})}async function Es({manifest:e,items:t,references:a,switchView:n,openReview:r,getReviewProgress:s,getAccountId:i,restoreLibrary:l,localPreview:b,speak:u,getReading:A,intermediateReader:T}){let L=document.querySelector("#courses-view"),v=document.querySelector("#lesson-view"),E=document.querySelector("#lesson-route-heading"),f=document.querySelector("#lesson-route-content"),{reader:S,loadMetadata:P}=T,Q=x=>t.filter(w=>w.type==="vocabulary"&&tt(w)===x);S.useCourse({vocabulary:Q,getReading:A});let O,C,ae,M;v.addEventListener("play",x=>{if(x.target.tagName==="AUDIO"){O?.stop();for(let w of v.querySelectorAll("audio"))w!==x.target&&w.pause()}},!0);let ne=document.querySelector("#remedial-view"),oe=await P();b&&oo(oe?.lessons);let c=an(e,t,oe?.lessons),R=new Map(c.map(x=>[x.key,x])),Y=new Map(c.map((x,w)=>[x.key,w])),D=fn(i),h=null,I=null;function j(){if(h)return h;h=yr(c,t),I=new Map(h.map(w=>[w.id,w]));let x=new Map;for(let w of h)x.set(w.lessonKey,(x.get(w.lessonKey)||0)+1);for(let w of c){let g=x.get(w.key)||0;Object.assign(w.modules.exercises,{available:g>=5,count:g,review:g>=5?"unverified":"missing",evidence:"原創練習（AI 輔助），依據本課的學校詞彙、文法與例句編製。"})}return h}for(let x of c){let w=x.modules.vocabulary.count+x.modules.grammar.count;Object.assign(x.modules.exercises,{available:w>=5,count:w,review:w>=5?"unverified":"missing",evidence:"原創練習（AI 輔助），依據本課的學校詞彙、文法與例句編製。"})}let _=so(),m=[],k=0,pe=!0,se,de,V,Ce;function Se(){let x=[...v.querySelectorAll(".reader-body")].find(g=>g.getClientRects().length);if(x?.getClientRects().length&&x.getBoundingClientRect().top<window.innerHeight){let g=x.querySelector("[data-sentence-id]")?"[data-sentence-id]":"[data-block-id]",$=[...x.querySelectorAll(g)].find(J=>J.getBoundingClientRect().bottom>100);if($)return $.dataset.sentenceId||$.dataset.blockId}return[...v.querySelectorAll("[data-reading-position]")].find(g=>{let $=g.getBoundingClientRect();return $.top<window.innerHeight&&$.bottom>100})?.dataset.readingPosition||null}function He(x,w=null){R.has(x.key)&&D.remember({key:x.key,module:x.module,itemId:x.itemId,readerPosition:w})}function ge(x){if(de===location.href){if(se.view==="courses"){let w=gn("courses");ia("courses",{scroll:window.scrollY,year:Number(L.querySelector("[data-active-year]")?.dataset.activeYear),picked:L.querySelector("[data-y13-home-select]")?.value,link:x?.getAttribute("href")||w?.link,linkSection:x?x.closest("[data-course-nav]")?.dataset.courseNav:w?.linkSection,linkKind:x?x.dataset.courseFocus:w?.linkKind})}if(se.view==="lesson"){let w=se.module==="reading"?Se():null;ia("lesson",{scroll:window.scrollY,readerPosition:w}),w&&D.read()[0]?.readerPosition!==w&&He(se,w)}}}L.addEventListener("click",x=>{let w=x.target.closest("a");!w||x.defaultPrevented||x.button!==0||x.ctrlKey||x.metaKey||x.shiftKey||x.altKey||(V=w.dataset.resumeReader||null,ge(w))}),v.addEventListener("click",x=>{x.target.closest('a[href^="#/"]')&&ge()}),window.addEventListener("scroll",()=>{clearTimeout(Ce);let x=location.href;Ce=setTimeout(()=>{x===location.href&&ge()},100)},{passive:!0});let re=()=>{let x=gt(se?.key);return!b&&x&&!x.publicReader&&se.module==="reading"};window.addEventListener("pagehide",()=>{ge(),O?.stop(),C?.dispose(),C=void 0,ae?.dispose(),ae=void 0,M?.dispose(),M=void 0,S.stop(),re()&&(++k,S.show({view:"courses"}))}),window.addEventListener("pageshow",x=>{x.persisted&&re()&&Ne()}),window.addEventListener("jp-study-account-changed",()=>{se?.view==="courses"&&Ie(se),(re()||!b&&!wt(se)&&["reading","listening"].includes(se?.module))&&Ne()}),window.addEventListener("jp-study-reference-loaded",x=>{if(se?.module!=="grammar"||se.key!==x.detail)return;let w=v.querySelector(".lesson-references");if(!w)return;Z(w,se.key);let g=v.querySelector("[data-missing-source]"),$=g&&document.getElementById(`source-${se.itemId}`);$&&w.contains($)&&(g.remove(),$.focus())});function Ee(){try{localStorage.setItem(dn,JSON.stringify(_))}catch{pe=!1}}function Ie(x,w){xn(L,{catalog:c,byKey:R,recentEntries:D.read(),year:x.year||w?.year,lesson:w?.picked||x.lesson})}function ve(x={}){_=br(_,j(),{...x,reviewCards:s().cards}),Ee(),ht(location.hash).view!=="remedial"?location.hash="/remedial":(Pe(),ne.querySelector("#question-prompt")?.focus())}function Z(x,w){let g=a.filter($=>tt($)===w);x.innerHTML=g.length?`<h3>學校補充資料</h3>
      <div class="course-material-list">${g.map(ys).join("")}</div>`:""}async function Re(x){let w=R.get(x.key),g=x.module;if(!w){E.replaceChildren(),f.innerHTML=`<h1>找不到這課</h1>${gs}`;return}if(wt(x)&&g==="reading")return E.replaceChildren(),f.replaceChildren(),S.documentTitle;let $=gt(w.key);if($&&g==="listening")return E.replaceChildren(),C=An(f,{lesson:w,metadata:$,module:w.modules.listening,assetUrl:st,privateFetch:St,openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),applyRate:U=>{try{let fe=Number(localStorage.getItem(Rt));fe>=.5&&fe<=2&&(U.playbackRate=fe)}catch{}},getRate:()=>{try{return Number(localStorage.getItem(Rt))||1}catch{return 1}}}),C.focusTarget;if($&&["vocabulary","grammar","exercises"].includes(g)){E.replaceChildren();let U=g==="exercises"?[]:t.filter(F=>F.type===g&&tt(F)===w.key),fe=g==="exercises"?t.filter(F=>F.type==="grammar"&&tt(F)===w.key):[],Ke=g==="grammar"?a.filter(F=>tt(F)===w.key):[],q=g==="exercises"?j().filter(F=>F.lessonKey===w.key):[];return M=cs(f,{lesson:w,metadata:$,type:g,records:U,grammarRecords:fe,references:Ke,lessonQuestions:q,reviewProgress:s(),itemId:x.itemId,openReview:r,openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),savePosition:()=>ge(),speak:u}),M.focusTarget}if(g==="reading"){E.replaceChildren();let U=Y.get(w.key);return ae=ps(f,{lesson:w,catalog:c,previousLesson:c[U-1]||null,nextLesson:c[U+1]||null,assetUrl:st,privateFetch:St,fetchPublicReading:async fe=>{let Ke=A?.(`./data/reading/${fe}.json`);if(Ke?.key===fe)return Ke;let q=await fetch(`data/reading/${encodeURIComponent(fe)}.json`);return q.ok?q.json():null},openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),getVocabulary:fe=>Q(fe),getAccountId:i,getRate:()=>Ka(),setRate:fe=>{try{localStorage.setItem(Rt,String(fe))}catch{}}}),ae.focusTarget}if(da(w)&&g==="listening"){let U=Zr(w.key);if(U)return E.replaceChildren(),C=An(f,{lesson:w,metadata:U,module:w.modules.listening,useY13Header:!0,catalog:c,assetUrl:st,privateFetch:St,openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),applyRate:fe=>{try{let Ke=Number(localStorage.getItem(Rt));Ke>=.5&&Ke<=2&&(fe.playbackRate=Ke)}catch{}},getRate:()=>{try{return Number(localStorage.getItem(Rt))||1}catch{return 1}}}),C.focusTarget}if(da(w)&&["vocabulary","grammar","listening","exercises"].includes(g)){E.replaceChildren();let U=Y.get(w.key),fe=g==="vocabulary"||g==="grammar"?t.filter(he=>he.type===g&&tt(he)===w.key):[],Ke=g==="grammar"?a.filter(he=>tt(he)===w.key):[],q=w.modules[g],F=g==="listening"?async he=>{let le=k,W={isCurrent:()=>le===k,getAccountId:i,vocabulary:Q(w.key),async load(Ve,G){let _e=await(await St(st(Ve),G)).blob();if(!W.isCurrent())return null;let qe=URL.createObjectURL(_e);return m.push(qe),qe}};if(q.online?.shared){W.isCurrent()&&he.insertAdjacentHTML("beforeend",`<p><a class="y13-link-btn" href="${Me(w.key,"reading")}">睇課文及播放本段 →</a></p>`);return}if(!w.reading){await Fa(he,q,W);return}let te=w.local.reading?.kind==="dialogue"&&w.local.reading.pages.some(Ve=>Ve.readerId),je=lt(w)&&!!(q.audioId||q.online||te),ie='<div class="lesson-reading-practice"><p role="status">正在載入本課練習…</p></div>';he.innerHTML=`${je?'<div class="lesson-original"></div>':""}${ie}`;let De=he.querySelector(".lesson-original"),xe=he.querySelector(".lesson-reading-practice"),Ye=async()=>{try{let Ve=Mt(A?.(w.reading),w.key);if(!Ve){let G=await fetch(w.reading,{cache:"no-cache"});if(!G.ok)throw new Error("Missing reading lesson");Ve=Mt(await G.json(),w.key)}if(!Ve)throw new Error("Invalid reading lesson");if(!W.isCurrent())return;O=Ct(xe,Ve,{mode:x.mode,listening:!0,vocabulary:W.vocabulary,accountId:i(),speak:u&&(G=>(he.querySelectorAll("audio").forEach(ze=>ze.pause()),u(G)))})}catch{W.isCurrent()&&(xe.innerHTML='<p class="course-note" role="status">暫時未能載入本課練習。</p>')}};await Promise.all([Ye(),De&&(te?qn(De,w,W,x.itemId):Fa(De,q,W))])}:void 0;return g==="exercises"&&j(),M=Jr(f,{lesson:w,catalog:c,previousLesson:c[U-1]||null,nextLesson:c[U+1]||null,type:g,records:fe,references:Ke,itemId:x.itemId,openReview:r,openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),savePosition:()=>ge(),speak:u,startLessonExercises:()=>ve({lessonKey:w.key}),localPreview:b,mountListening:F}),M.focusTarget}let J=w.modules[g],ke=Y.get(w.key),$e=(U,fe)=>U?`<a href="${Me(U.key,g)}">${fe}<small>${o(Da(U))}</small></a>`:"";E.innerHTML=`<a class="back-link" href="${nt(w.schoolYear,w.key)}">← 第 ${w.schoolYear} 學年</a>
      <header class="course-heading"><p class="eyebrow">${o(w.book)} · 第 ${w.schoolYear} 學年</p>
      <h1>第 ${w.lesson} 課</h1></header>
    <nav class="lesson-modules" aria-label="本課學習活動">
      ${Ra(w).map(([U,fe])=>`<a href="${Me(w.key,U)}" ${U===g?'aria-current="page"':""}>
        ${fe}</a>`).join("")}
    </nav>
    <div class="module-heading"><h2>${o(J.title||ro(w,g))}</h2></div>
    ${J.evidence?`<p class="course-note">${o(J.evidence)}</p>`:""}`,f.innerHTML=`<div id="lesson-module-content"></div>
    <footer class="lesson-footer">
      ${g!=="exercises"&&w.modules.exercises.available?`<a href="${Me(w.key,"exercises")}">用五題重溫這課 →</a>`:""}
      <button type="button" id="open-lesson-cards">本課溫習卡</button>
    </footer>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${$e(c[ke-1],"← 上一課")}${$e(c[ke+1],"下一課 →")}
    </nav>`,v.querySelector("#open-lesson-cards").addEventListener("click",()=>r(w,g));let y=v.querySelector("#lesson-module-content");if(g==="vocabulary"||g==="grammar"){let U=t.filter(fe=>fe.type===g&&tt(fe)===w.key);if(y.innerHTML=`<p class="content-origin">學校教材 · ${J.count} 項</p>
        <div class="course-material-list">${U.map(ys).join("")}</div>
        ${g==="grammar"?'<div class="lesson-references"></div>':""}`,g==="grammar"&&Z(y.querySelector(".lesson-references"),w.key),y.addEventListener("click",fe=>{let Ke=fe.target.closest("[data-material-review]");Ke&&(ge(),r(w,g,Ke.dataset.materialReview))}),x.itemId){let fe=document.getElementById(`source-${x.itemId}`);if(fe&&y.contains(fe))return fe;y.insertAdjacentHTML("afterbegin",'<p class="course-note" role="status" data-missing-source>這課暫未找到指定項目，可查看下方教材。</p>')}return}if(g==="exercises"){j(),y.innerHTML=`<article class="exercise-intro"><p class="content-origin">原創練習 · 可選題目 ${J.count} 題</p>
        <p>作答後可查看繁中解說、教材例句與原課連結。</p>
        <button class="course-primary" id="start-lesson-exercises" ${J.available?"":"disabled"}>開始本課五題</button>
        ${lt(w)&&w.reading?`<p><a href="${Me(w.key,"reading")}?mode=questions">做本課閱讀理解 →</a></p>`:""}</article>`,y.querySelector("button").addEventListener("click",()=>ve({lessonKey:w.key}));return}let z=k,B={isCurrent:()=>z===k,getAccountId:i,vocabulary:Q(w.key),async load(U,fe){let q=await(await St(st(U),fe)).blob();if(!B.isCurrent())return null;let F=URL.createObjectURL(q);return m.push(F),F}};if(g==="listening"&&J.online?.shared){B.isCurrent()&&y.insertAdjacentHTML("beforeend",`<p><a href="${Me(w.key,"reading")}">睇課文及播放本段 →</a></p>`);return}if(!w.reading){g==="reading"&&await qn(y,w,B,x.itemId),g==="listening"&&await Fa(y,J,B);return}let ce=g==="listening"&&w.local.reading?.kind==="dialogue"&&w.local.reading.pages.some(U=>U.readerId),we=g==="reading"?!!J.pages?.some(U=>U.readerId):!!(J.audioId||J.online||ce),ue='<div class="lesson-reading-practice"><p role="status">正在載入本課練習…</p></div>';y.innerHTML=`${we?'<div class="lesson-original"></div>':""}
      ${ue}
      ${g==="reading"&&!we?$s(w,J.assetId&&st(J.assetId)):""}`;let Ae=y.querySelector(".lesson-original"),Te=y.querySelector(".lesson-reading-practice"),K=async()=>{try{let U=Mt(A?.(w.reading),w.key);if(!U){let fe=await fetch(w.reading,{cache:"no-cache"});if(!fe.ok)throw new Error("Missing reading lesson");U=Mt(await fe.json(),w.key)}if(!U)throw new Error("Invalid reading lesson");if(!B.isCurrent())return;O=Ct(Te,U,{mode:x.mode,listening:g==="listening",vocabulary:B.vocabulary,accountId:i(),speak:u&&(fe=>(y.querySelectorAll("audio").forEach(Ke=>Ke.pause()),u(fe)))})}catch{B.isCurrent()&&(Te.innerHTML='<p class="course-note" role="status">暫時未能載入本課練習。</p>')}};await Promise.all([K(),Ae&&(g==="reading"||ce?qn(Ae,w,B,x.itemId):Fa(Ae,J,B))])}function be(x,w,g){let $=R.get(x.lessonKey),J=Me(x.lessonKey,x.module,x.sourceId),ke=Me(x.lessonKey,x.exampleModule,x.exampleSourceId);return`<div class="question-feedback" ${w.correct?"":"data-incorrect"}>
      <h3 id="question-feedback-title" tabindex="-1">${w.correct?"答對了":"正確答案"} · ${o(x.options.find($e=>$e.id===x.answerId).text)}</h3>
      <p>${o(x.explanationZh)}</p>
      <blockquote class="feedback-example"><p lang="ja">${o(x.example.ja)}</p><p>${o(x.example.zh)}</p></blockquote>
      <div class="feedback-links"><a href="${J}">回看 ${o(Da($))} · ${Xe[x.module]} →</a>
      ${ke===J?"":`<a href="${ke}">查看教材例句 →</a>`}</div>
      <button type="button" class="course-primary" id="next-question">${g===4?"查看五題結果":"下一題"}</button>
    </div>`}function Pe(){j();let x=_.session;x&&!x.ids.every($=>I.has($))&&(_={..._,session:null},Ee(),x=null);let w=`<div class="pillar-switcher" role="navigation" aria-label="溫習功能切換">
      <button type="button" data-sub-view="review">閃卡溫習</button>
      <button type="button" class="active" data-sub-view="remedial" aria-current="page">五題補弱</button>
    </div><header class="course-heading"><p class="eyebrow">原創練習 · AI 輔助</p>
      <h1>五題快速補弱</h1></header>`,g=Object.keys(_.wrong).filter($=>I.has($)).length;if(!x||x.finished){let $=x?.finished?`<article class="remedial-result"><h2 tabindex="-1">完成五題</h2>
        <p><b>${Object.values(x.answers).filter(J=>J.correct).length} / 5</b> 答對</p>
        <ol>${x.ids.map(J=>{let ke=I.get(J);return`<li>${x.answers[J].correct?"答對":"答錯"} · ${o(ke.prompt)}
          <a href="${Me(ke.lessonKey,ke.module,ke.sourceId)}">${o(Da(R.get(ke.lessonKey)))}</a></li>`}).join("")}</ol></article>`:"";ne.innerHTML=`${w}${$}<div class="remedial-start">
        <h2>選擇練習方式</h2>
        <button type="button" class="course-primary" id="start-quick">開始跨學年五題</button>
        <button type="button" id="start-wrong">跨學年錯題優先</button>
        <p>原創錯題 ${g} 題 · 已完成 ${_.completed} 組</p>
        <p class="course-note">錯題優先會參考溫習卡及原創題的答錯紀錄。少於五題時會加入標示為「補充溫習」的題目。</p>
      </div>${fs}`,ne.querySelector("#start-quick").addEventListener("click",()=>ve()),ne.querySelector("#start-wrong").addEventListener("click",()=>ve({wrongOnly:!0}))}else{let $=I.get(x.ids[x.index]),J=x.answers[$.id],ke=R.get($.lessonKey),$e=x.supplementIds.includes($.id)?"補充溫習":x.wrongOnly?"錯題重試":"原創題";ne.innerHTML=`${w}<article class="remedial-card">
        <div class="remedial-meta"><b>第 ${x.index+1} / 5 題</b><span>${$e}</span></div>
        <p>${o(Da(ke))} · ${Xe[$.module]}</p>
        <h2 id="question-prompt" tabindex="-1">${o($.prompt)}</h2>
        <div class="question-options" role="group" aria-labelledby="question-prompt">${$.options.map(y=>{let z=J?y.id===$.answerId?"option-correct":y.id===J.answerId?"option-wrong":"":"";return`<button type="button" data-answer="${y.id}" ${J?"disabled":""} class="${z}">${o(y.text)}
            ${z==="option-correct"?" ✓":""}</button>`}).join("")}</div>
        ${J?be($,J,x.index):""}
      </article>
      <button type="button" id="new-remedial-session">另開一組跨年五題</button>${fs}`,ne.querySelectorAll("[data-answer]").forEach(y=>y.addEventListener("click",()=>{_=mr(_,j(),y.dataset.answer,s().cards),Ee(),Pe(),ne.querySelector("#question-feedback-title")?.focus()})),ne.querySelector("#next-question")?.addEventListener("click",()=>{_=hr(_),Ee(),Pe(),ne.querySelector("#question-prompt, .remedial-result h2")?.focus()}),ne.querySelector("#new-remedial-session").addEventListener("click",()=>ve())}ne.querySelector("#remedial-storage-status").textContent=pe?"補弱練習進度儲存在此瀏覽器。":"瀏覽器未能儲存補弱進度，重新載入後可能遺失。"}async function Ne(){let x=ht(location.hash),w=se,g=++k;O?.stop(),O=void 0,C?.dispose(),C=void 0,ae?.dispose(),ae=void 0,M?.dispose(),M=void 0,se=x,de=location.href;let $=gn(x.view),J=V;V=null;let ke=!w&&S.root&&!S.root.hidden&&wt(x)&&x.module==="reading",$e=S.show(x);v.querySelectorAll("audio").forEach(z=>{S.root?.contains(z)||z.pause()}),m.forEach(z=>URL.revokeObjectURL(z)),m=[];let y=x.view==="missing"?"lesson":x.view;if(n(y,{route:!1,lesson:R.get(x.key),preserveScroll:ke}),y==="courses")if(Ie(x,$),$){let z=[...L.querySelectorAll("a")].find(ce=>ce.getAttribute("href")===$.link&&ce.closest("[data-course-nav]")?.dataset.courseNav===$.linkSection&&ce.dataset.courseFocus===$.linkKind),B=z?.closest("details");B&&(B.open=!0),z?.focus({preventScroll:!0}),window.scrollTo(0,$.scroll)}else x.lesson?[...L.querySelectorAll("[data-lesson-key]")].find(B=>B.dataset.lessonKey===x.lesson)?.focus():x.year&&w?.view==="courses"&&L.querySelector('.course-year-card[aria-expanded="true"]')?.focus({preventScroll:!0});if(y==="library"&&l(x,$),y==="remedial"&&Pe(),x.view==="lesson"){let z=x.module==="reading"&&gt(x.key)?.pages.some(we=>`p-${we.page}`===x.itemId)?x.itemId:null,B=J||$?.readerPosition||z;He(x,B||null);let ce=await Re(x);if(B&&await $e,g!==k||ke&&!$&&!B)return;if(B){let we=[...v.querySelectorAll("[data-sentence-id], [data-block-id], [data-reading-position]")].find(ue=>ue.getClientRects().length&&(ue.dataset.sentenceId===B||ue.dataset.blockId===B||ue.dataset.readingPosition===B));we?we.scrollIntoView({block:"start"}):$&&window.scrollTo(0,$.scroll)}else $?(ce?.focus({preventScroll:!0}),window.scrollTo(0,$.scroll)):ce?.focus()}x.view==="missing"&&(E.replaceChildren(),f.innerHTML=`<h1>找不到這個頁面</h1>${gs}`)}history.scrollRestoration="manual",window.addEventListener("hashchange",Ne),await Ne()}var yo=300*1e3;function As(){let e=document.querySelector("#offline-status"),t=document.querySelector("#pwa-update"),a=document.querySelector("#pwa-update-now"),n=document.querySelector("#pwa-update-later"),r=document.querySelector("#check-for-update-button"),s=document.querySelector("#update-check-status"),i=document.querySelector("#offline-download"),l=document.querySelector("#offline-cancel"),b=document.querySelector("#offline-remove"),u=document.querySelector("#offline-progress"),A=document.querySelector("#offline-size"),T=document.querySelector("#offline-connection");if(!e||!t||!r||!s)return;if(!("serviceWorker"in navigator)){e.textContent="此瀏覽器未能儲存基本教材副本。",e.dataset.state="incomplete",r.disabled=!0;return}let L,v=0,E=!1,f=!1,S=!1,P=!1,Q,O=!1,C=()=>navigator.serviceWorker.controller||L?.active,ae={online:"未下載基本教材。",ready:"基本教材已可離線使用。",incomplete:"基本教材副本未完整，請連線後重新下載。",removed:"已移除基本教材副本。"},M={quota:"儲存空間不足，下載未完成。",network:"下載未完成，請檢查連線後重試。",storage:"目前無法讀寫離線儲存，請稍後重試。"};function ne(){let m=navigator.onLine;T.hidden=m;let{ready:k,state:pe,downloading:se,updateAvailable:de,readerMissing:V,completed:Ce=0,total:Se=0,bytes:He,estimatedBytes:ge,error:re,cancelled:Ee}=Q||{},Ie=k?"舊版基本教材仍可離線使用。":"",ve=ae[pe]||"正在檢查基本教材的離線狀態…";V&&k&&(ve="基本教材已可離線使用。公開課文尚未下載。"),de&&k&&(ve="有新版基本教材可下載，現有副本仍可離線使用。"),Ee&&(ve=`已取消下載。${Ie}`),re&&(ve=`${M[re]||M.storage}${Ie}`),se&&(ve=`正在下載基本教材${Se?`（${Ce}／${Se} 個檔案）`:""}。${Ie}`),e.textContent=ve,e.dataset.state=k&&!m&&!se?"offline":pe||"checking";let Z=k&&He?He:ge,Re=k&&He&&de&&ge?`，新版本約 ${(ge/1024/1024).toFixed(1)} MB`:"";A.textContent=Z?`${k&&He?"現有副本":"預計下載"}約 ${(Z/1024/1024).toFixed(1)} MB${Re}。`:"",u.hidden=!se,se&&Se?(u.max=Se,u.value=Ce):u.removeAttribute("value"),i.textContent=de?"下載離線更新":pe==="incomplete"||V?"重新下載基本教材":"下載基本教材",i.hidden=!!(k&&!de&&!V&&!se),i.disabled=!C()||!Q||!m||!!se||O,l.hidden=!se,l.disabled=O,b.hidden=!(k||pe==="incomplete")||!!se,b.disabled=O}function oe(m){let k=C();!k||O||(O=!0,ne(),k.postMessage({type:m}))}let c=(m,k="")=>{s.textContent=m,s.dataset.state=k,s.hidden=!m},R=()=>{let m=ht(location.hash),k=m.module==="reading"&&wt(m),pe=!!(L?.waiting&&navigator.serviceWorker.controller);t.hidden=!pe||k||S,!P&&(pe&&k?c("發現新版本，可在這裡更新。","available"):s.dataset.state==="available"&&c(""))},Y=()=>C()?.postMessage({type:"GET_OFFLINE_STATUS"}),D=()=>{if(!(!E||f)){try{if(sessionStorage.getItem("jp-study-update-reload")==="1")return;sessionStorage.setItem("jp-study-update-reload","1")}catch{}f=!0,window.location.reload()}},h=()=>{let m=L?.waiting;return m?(E=!0,m.postMessage({type:"SKIP_WAITING"}),!0):!1},I=()=>{!L||!navigator.onLine||Date.now()-v<yo||(v=Date.now(),L.update().catch(()=>{}))},j=m=>{P=!1,r.disabled=!1,m&&c(m)},_=m=>{m&&m.addEventListener("statechange",()=>{let k=navigator.serviceWorker.controller;m.state==="installed"&&L?.waiting===m&&k&&k!==m&&(P?(c("正在套用新版本…"),h()):R()),m.state==="redundant"&&P&&j("更新檢查未完成")})};navigator.serviceWorker.addEventListener("message",m=>{let k=m.data||{};if(k.type==="OFFLINE_STATUS"){let pe=Q?.ready;Q=k,O=!1,ne(),!pe&&Q.ready&&navigator.storage?.persist?.().catch(()=>{})}k.type==="UPDATE_ACTIVATED"&&D()}),navigator.serviceWorker.addEventListener("controllerchange",()=>{D(),Y(),R()}),window.addEventListener("online",()=>{ne(),I(),Y()}),window.addEventListener("offline",()=>{ne(),Y()}),window.addEventListener("jp-study-tools-opened",Y),window.addEventListener("hashchange",R),i.addEventListener("click",()=>oe("DOWNLOAD_OFFLINE")),l.addEventListener("click",()=>oe("CANCEL_OFFLINE")),b.addEventListener("click",()=>oe("REMOVE_OFFLINE")),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&I()}),a.addEventListener("click",()=>{L?.waiting&&(a.disabled=!0,h())}),n.addEventListener("click",()=>{S=!0,R()}),r.addEventListener("click",async()=>{if(!(!L||P)){if(!navigator.onLine){c("目前離線，無法檢查更新","error");return}P=!0,r.disabled=!0,c("正在檢查更新…");try{await L.update(),L.waiting?(c("正在套用新版本…"),h()):L.installing||j("已是最新版本")}catch{j("暫時無法檢查更新","error")}}}),ne(),navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"}).then(m=>{L=m;try{sessionStorage.removeItem("jp-study-update-reload")}catch{}_(m.installing),m.addEventListener("updatefound",()=>_(m.installing)),R(),navigator.serviceWorker.ready.then(Y),I()}).catch(()=>{Q={state:"incomplete",error:"storage"},ne()})}function zn(e=globalThis.navigator){let t=e?.audioSession;if(!t)return!1;try{return t.type="playback",t.type==="playback"}catch{return!1}}function bo(e=globalThis.navigator,t=globalThis.matchMedia){let a=e?.userAgent||"",n=/iPad|iPhone|iPod/.test(a)||e?.platform==="MacIntel"&&(e?.maxTouchPoints||0)>1,r=n&&/Safari/.test(a)&&!/CriOS|FxiOS|EdgiOS|OPiOS/.test(a),s=!!(t?.("(display-mode: standalone)")?.matches||e?.standalone===!0),i=/Edg\//.test(a)?"edge":/Chrome\//.test(a)?"chrome":"other";return{isIOS:n,isSafari:r,isStandalone:s,browser:i}}function mo(e){return e.isIOS&&e.isSafari?{title:"將 Japanese Study 加入主畫面",content:"<ol><li>按 Safari 的「分享」按鈕。</li><li>選擇「加入主畫面」。</li><li>如有「開啟為網頁 App」選項，請啟用。</li><li>按「加入」。</li></ol>"}:e.isIOS?{title:"請使用 Safari 安裝",content:"<p>請先在 Safari 開啟這個網站，再按「分享」→「加入主畫面」。</p>"}:e.browser==="edge"?{title:"安裝 Japanese Study",content:"<p>此瀏覽器目前未提供原生安裝提示。請按右上角「⋯」→「應用程式」→「安裝此網站為應用程式」。</p>"}:e.browser==="chrome"?{title:"安裝 Japanese Study",content:"<p>此瀏覽器目前未提供原生安裝提示。請按右上角「⋮」→「投放、儲存及分享」→「安裝頁面為應用程式」。</p>"}:{title:"安裝 Japanese Study",content:"<p>此瀏覽器目前未提供原生安裝提示。請使用瀏覽器選單中的「安裝」或「加入主畫面」功能。</p>"}}function Ts(){let e=document.querySelector("#install-app-button"),t=document.querySelector("#install-modal"),a=document.querySelector("#install-modal-dialog"),n=document.querySelector("#install-modal-title"),r=document.querySelector("#install-modal-content"),s=document.querySelector("#install-modal-close"),i=document.querySelector("#install-modal-confirm");if(!e||!t||!a||!n||!r||!s||!i)return;let l=null,b=null,u=()=>bo(),A=()=>{e.hidden=u().isStandalone},T=()=>{t.hidden=!0,b?.isConnected&&b.focus()},L=()=>{let E=mo(u());n.textContent=E.title,r.innerHTML=E.content,b=document.activeElement,t.hidden=!1,a.focus()},v=async()=>{if(!l){L();return}let E=l;l=null;try{await E.prompt(),(await E.userChoice)?.outcome==="accepted"&&(e.hidden=!0)}catch{}};window.addEventListener("beforeinstallprompt",E=>{E.preventDefault(),l=E}),window.addEventListener("appinstalled",()=>{l=null,e.hidden=!0,T()}),window.matchMedia?.("(display-mode: standalone)").addEventListener?.("change",A),e.addEventListener("click",v),s.addEventListener("click",T),i.addEventListener("click",T),t.addEventListener("click",E=>{E.target===t&&T()}),document.addEventListener("keydown",E=>{E.key==="Escape"&&!t.hidden&&(E.stopPropagation(),T())}),A()}var Ls={apiKey:"AIzaSyCSdO3u3tKY2r4iCoyz43PJB_GzRur2K3Q",authDomain:"japanese-study-sync.firebaseapp.com",projectId:"japanese-study-sync",storageBucket:"japanese-study-sync.firebasestorage.app",messagingSenderId:"702979152344",appId:"1:702979152344:web:b47bb163030d4f88557aad"};var Nn="https://www.gstatic.com/firebasejs/10.14.1";async function Is(e){let[t,a,n]=await Promise.all([import(`${Nn}/firebase-app.js`),import(`${Nn}/firebase-auth.js`),import(`${Nn}/firebase-firestore.js`)]),r=t.getApps().length?t.getApp():t.initializeApp(Ls),s=a.getAuth(r),i=n.getFirestore(r);return await a.setPersistence(s,a.browserLocalPersistence),a.onAuthStateChanged(s,e),{auth:s,db:i,firestoreSdk:n,async signIn(){let l=new a.GoogleAuthProvider;l.setCustomParameters({prompt:"select_account"});try{return await a.signInWithPopup(s,l)}catch(b){throw["auth/popup-closed-by-user","auth/cancelled-popup-request"].includes(b.code)?new Error("已取消 Google 登入。"):b.code==="auth/popup-blocked"?new Error("登入視窗被封鎖，請允許彈出視窗後重試。"):new Error("Google 登入失敗，請稍後再試。")}},signOut:()=>a.signOut(s)}}var Ya="jp-study-flashcard-review-progress",fa="jp-study-guest-review-progress",Cs=1;function Rs(e){return Object.values(xt(e).cards).some(t=>t.status||t.bookmarked)}function At(e){return xt(JSON.parse(JSON.stringify(xt(e))))}function qs(e){let t=Date.parse(e);return Number.isFinite(t)?t:null}function Jt(e,t,{preserveBookmarks:a=!0}={}){let n=xt(e),r=xt(t),s={},i=[];for(let l of new Set([...Object.keys(n.cards),...Object.keys(r.cards)])){let b=n.cards[l],u=r.cards[l];if(!b){s[l]=u;continue}if(!u){s[l]=b;continue}let A=qs(b.lastReviewed),T=qs(u.lastReviewed),L=b;b.status!==u.status?A!==null&&T!==null&&A!==T?L=A>T?b:u:i.push(l):T!==null&&(A===null||T>A)&&(L=u),a||(L=T!==null&&(A===null||T>A)?u:b);let v=L.lastReviewed,E=a?b.bookmarked||u.bookmarked:L.bookmarked;s[l]={...L.status?{status:L.status}:{},...E?{bookmarked:!0}:{},...v?{lastReviewed:v}:{}}}return{progress:{version:1,cards:s},conflicts:i}}function Ps(e,t,a){return{schemaVersion:Cs,cardId:e,status:t.status||null,bookmarked:t.bookmarked===!0,lastReviewed:t.lastReviewed||null,updatedAt:a}}function zs(e){let t={};for(let a of e){if(!a||a.schemaVersion!==Cs||typeof a.cardId!="string")continue;let n={};["correct","incorrect"].includes(a.status)&&(n.status=a.status),a.bookmarked===!0&&(n.bookmarked=!0),typeof a.lastReviewed=="string"&&(n.lastReviewed=a.lastReviewed),(n.status||n.bookmarked||n.lastReviewed)&&(t[a.cardId]=n)}return{version:1,cards:t}}var ya=e=>`jp-study-sync-migration-${e}`,Hn=e=>`jp-study-sync-account-${e}`,Bn="jp-study-progress-owner",ho=e=>encodeURIComponent(e);function Ns({getProgress:e,setProgress:t,onStatus:a,onUser:n,onMigration:r,onError:s,authFactory:i=Is,storage:l}){if(!l)try{l=globalThis.localStorage}catch{l={getItem:()=>null,removeItem:()=>{},setItem:()=>{throw new Error("本機儲存不可用")}}}let b,u=null,A=null,T=null,L=0,v,E=null,f=(h,I)=>a?.({state:h,message:I}),S=(h,I=null)=>{try{return JSON.parse(l.getItem(h)||"null")??I}catch{return I}},P=(h,I)=>l.setItem(h,JSON.stringify(I)),Q=h=>A===h&&h.generation===L,O=()=>`已同步 · ${new Intl.DateTimeFormat("zh-HK",{dateStyle:"short",timeStyle:"short"}).format(new Date)}`;function C(h){P(Hn(h.uid),{progress:h.progress,pending:[...h.pending]})}async function ae(h){let{collection:I,getDocs:j}=b.firestoreSdk,_=await j(I(b.db,"users",h.uid,"progress"));return zs(_.docs.map(m=>m.data()))}async function M(h,I,j){let{doc:_,writeBatch:m,serverTimestamp:k}=b.firestoreSdk;for(let pe=0;pe<j.length;pe+=450){let se=m(b.db);for(let de of j.slice(pe,pe+450))se.set(_(b.db,"users",h.uid,"progress",ho(de)),Ps(de,I.cards[de]||{},k()));if(await se.commit(),!Q(h))return}}async function ne(){let h=A;if(!h?.active||!h.pending.size)return!0;if(h.inFlight)return h.inFlight;let I=[...h.pending],j=At(h.progress);f("syncing","同步中…");let _=!1;return h.inFlight=(async()=>{try{if(await M(h,j,I),!Q(h))return!1;for(let m of I)JSON.stringify(h.progress.cards[m])===JSON.stringify(j.cards[m])&&h.pending.delete(m);return C(h),f(h.pending.size?"pending":"synced",h.pending.size?"尚未同步":O()),_=!0,!0}catch(m){return Q(h)&&(f(globalThis.navigator?.onLine===!1?"offline":"error",globalThis.navigator?.onLine===!1?"等待網絡連線":"同步失敗，請重試"),s?.(m)),!1}finally{h.inFlight=null,_&&Q(h)&&h.pending.size&&(clearTimeout(T),T=setTimeout(()=>void ne(),1200))}})(),h.inFlight}function oe(h,I=Object.keys(h.cards)){let j=A;if(j){j.progress=At(h),I.forEach(_=>j.pending.add(_));try{C(j)}catch(_){f("error","無法保存待同步進度"),s?.(_);return}j.active&&(f("pending","尚未同步"),clearTimeout(T),T=setTimeout(()=>void ne(),1200))}}function c(h,I,j){return h.migration||(h.migration=R(h,I,j).finally(()=>{h.migration=null})),h.migration}async function R(h,I,j){P(`jp-study-sync-backup-${h.uid}`,{createdAt:new Date().toISOString(),local:I,cloud:j}),f("pending","請選擇進度處理方式");let _=await r({local:At(I),cloud:At(j),merge:Jt(I,j)});if(Q(h)){if(_!=="merge"&&_!=="cloud"){l.setItem(ya(h.uid),"deferred"),C(h),f("pending","尚未同步");return}h.progress=_==="cloud"?At(j):Jt(h.progress,j).progress,h.pending.clear(),h.active=!0,t(h.progress),l.setItem(ya(h.uid),_==="cloud"?"cloud":"merged"),_==="merge"?oe(h.progress,Object.keys(h.progress.cards)):C(h),h.pending.size?await ne():f("synced","已同步")}}async function Y(h){let I=A;if(I){I.progress=At(e());try{C(I)}catch(m){s?.(m)}}let j=S(Bn);clearTimeout(T);let _=++L;A=null,u=h;try{if(!u){j&&t(S(fa,{})),l.removeItem(Bn),f("guest","進度保存在此裝置"),n?.(null);return}let m=!j&&!S(Hn(u.uid))&&l.getItem(ya(u.uid))&&S(fa);!j&&!m&&P(fa,At(e()));let k=S(Hn(u.uid)),pe=j===u.uid?Jt(e(),k?.progress||{},{preserveBookmarks:!1}).progress:At(m?e():k?.progress||S(fa,{})),se={uid:u.uid,generation:L,progress:pe,pending:new Set(Array.isArray(k?.pending)?k.pending.filter(Ce=>typeof Ce=="string"):[]),active:!1,inFlight:null};A=se,P(Bn,u.uid),t(pe),n?.(u),f("syncing","正在讀取雲端進度…");let de=await ae(se);if(!Q(se))return;let V=l.getItem(ya(se.uid));if(V==="deferred"||!V&&Rs(pe))await c(se,se.progress,de);else{se.progress=Jt(se.progress,de,{preserveBookmarks:!1}).progress,se.active=!0,t(se.progress),C(se);for(let[Ce,Se]of Object.entries(se.progress.cards))JSON.stringify(Se)!==JSON.stringify(de.cards[Ce])&&se.pending.add(Ce);C(se),se.pending.size?await ne():f("synced","已同步")}}catch(m){_===L&&f("error","同步失敗，請重試"),s?.(m)}}function D(){return b?Promise.resolve():E||(E=(async()=>{try{if(b=await i(h=>{if(!b){v=h;return}return Y(h)}),v!==void 0){let h=v;v=void 0,await Y(h)}}catch(h){f("unavailable","同步服務暫時不可用"),s?.(h)}})().finally(()=>{E=null}),E)}return{initialise:D,async login(){if(b||await D(),!b)throw new Error("登入服務尚未準備好，請連線後再試。");return b.signIn()},async readLessonPage(h,I){if(!b||!h||u?.uid!==h||!dr(I))return null;let j=L,{doc:_,getDocFromServer:m}=b.firestoreSdk,k=await m(_(b.db,"users",h,"lessonReaders",I));return L===j&&k.exists()?k.data():null},async logout(){if(A?.active){for(;A.pending.size;)if(!await ne())throw new Error("尚有未同步進度。")}return b?.signOut()},queue:oe,flush:ne,async retry(){b||await D();let h=A;if(!h)return;let I=await ae(h);if(!Q(h))return;let j=l.getItem(ya(h.uid));if(!j||j==="deferred"){await c(h,h.progress,I);return}h.progress=Jt(h.progress,I,{preserveBookmarks:!1}).progress,h.active=!0,t(h.progress);let _=Object.keys(h.progress.cards).filter(m=>JSON.stringify(h.progress.cards[m])!==JSON.stringify(I.cards[m]));_.length||h.pending.size?oe(h.progress,_):(C(h),f("synced","已同步"))},get user(){return u},get active(){return A?.active===!0}}}var ba=["127.0.0.1","localhost","[::1]"].includes(location.hostname),p={all:[],references:[],lessons:[],scopeDeck:[],deck:[],index:0,revealed:!1,quickSeen:0,seenKeys:new Set,type:["all","vocabulary","grammar"].includes(Ot("jp-study-deck-type"))?Ot("jp-study-deck-type"):"all",direction:Ot("jp-study-card-direction")==="zh-ja"?"zh-ja":"ja-zh",year:null,lesson:null,orderMode:Ot("jp-study-card-order-mode")==="random"?"random":"sequential",reviewFilter:"all",reviewProgress:xt(er(Ya,{})),view:"courses",library:{query:"",years:[],lessons:[],types:[]}},H=e=>document.querySelector(e),We=e=>[...document.querySelectorAll(e)],Ze=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Qa=window.matchMedia("(max-width:780px)");async function Za(e,t){let a=await fetch(e,{cache:"default",signal:t});if(!a.ok)throw new Error(`${e} 載入失敗 (${a.status})`);return a.json()}async function vo(){let e=new AbortController,t=setTimeout(()=>e.abort(),16e3);try{let a=await Za("./data/course-boot.json?v=beginner-review-2",e.signal);if(a?.version!==1||!Array.isArray(a.manifest?.lessons)||!a.manifest.lessons.length||!a.groups)throw new Error("課程資料格式無效");for(let n of a.manifest.lessons){for(let r of["vocabulary","grammar","reference"])if(n[r]&&!Array.isArray(a.groups[n[r]]))throw new Error("課程資料不完整");if(n.reading&&a.groups[n.reading]?.key!==tt(n))throw new Error("閱讀資料不完整")}return a}finally{clearTimeout(t)}}async function ko(e){try{let t=await fetch(`${e.reference}?v=year1-complete`,{cache:"no-cache"});if(!t.ok)throw new Error(`${e.reference} 載入失敗 (${t.status})`);let a=await t.json();if(!Array.isArray(a))throw new Error(`${e.reference} 格式無效`);p.references.push(...a);let n=new Map(p.lessons.map((r,s)=>[tt(r),s]));if(p.references.sort((r,s)=>n.get(tt(r))-n.get(tt(s))||r.sourceOrder-s.sourceOrder),p.view==="library"){let r=document.activeElement?.dataset.librarySource;$t(!1,{limit:Pt,open:Xa()}),r&&We("#library-grid [data-library-source]").find(s=>s.dataset.librarySource===r)?.focus({preventScroll:!0})}window.dispatchEvent(new CustomEvent("jp-study-reference-loaded",{detail:tt(e)}))}catch(t){console.warn(t)}}var On=!1;async function $o(){try{let e=vo().catch(()=>null),t=ht(location.hash),a=null;t.view==="courses"&&(a=await Za("./data/manifest.json?v=course-reading-2").catch(()=>null),Array.isArray(a?.lessons)&&xs(a,{year:t.year,lesson:t.lesson,getAccountId:()=>ma}));let n=await e,r=n?.manifest??a??await Za("./data/manifest.json?v=course-reading-2");if(!Array.isArray(r.lessons))throw new Error("教材清單格式無效");p.lessons=r.lessons;let s=await Promise.all(r.lessons.flatMap(i=>["vocabulary","grammar"].filter(l=>i[l]).map(async l=>{let b=n?n.groups[i[l]]:await Za(`${i[l]}?v=year1-complete`);if(!Array.isArray(b))throw new Error(`${i[l]} 格式無效`);return b.map(u=>({...u,type:l}))})));p.all=s.flat(),n&&(p.references=r.lessons.flatMap(i=>i.reference?n.groups[i.reference]:[])),Ro(),zt(),p.view==="library"&&($t(),On=!0),H("#edit-deck").disabled=!1,await Es({manifest:r,items:p.all,references:p.references,switchView:en,localPreview:ba,intermediateReader:Vo,getReviewProgress:()=>p.reviewProgress,openReview:wo,getAccountId:()=>ma,restoreLibrary:Ho,speak:Wn,getReading:i=>n?.groups[i]}),n||r.lessons.filter(i=>i.reference).forEach(i=>void ko(i))}catch(e){console.error(e),H("#card-content").innerHTML='<p class="card-prompt">資料暫時載入唔到</p><h2 style="font-size:1.5rem">請重新整理頁面</h2>',H("#answer-actions").innerHTML="",H("#courses-view").textContent="課程資料暫時載入唔到，請重新整理頁面。",Tt(e.message||"教材載入失敗，請稍後再試。")}}function wo(e,t,a){p.year=e.schoolYear,p.lesson=e.lesson,p.type=["vocabulary","grammar"].includes(t)?t:"all",p.reviewFilter="all",H("#year-select").value=String(p.year),va(p.lesson),H("#deck-type").value=p.type,a&&p.direction==="zh-ja"&&!p.all.find(n=>n.id===a)?.meaningZh?.trim()&&(p.direction="ja-zh",H("#card-direction").value=p.direction),zt(a),en("review")}function Ds(){return p.all.filter(e=>(p.type==="all"||e.type===p.type)&&e.schoolYear===p.year&&e.lesson===p.lesson&&(p.direction!=="zh-ja"||e.meaningZh?.trim()))}function Fs(e){return e.type==="reference"?"學校補充資料":e.type==="grammar"?"文法 Grammar":`生字 · ${e.category||"Vocabulary"}`}function Ua(e){return e.title||e.pattern||e.kanji||e.kana}function Vn(){return p.lessons.find(e=>e.schoolYear===p.year&&e.lesson===p.lesson)||p.all.find(e=>e.schoolYear===p.year&&e.lesson===p.lesson)}function So(){let e=Vn(),t=p.all.filter(l=>l.schoolYear===p.year&&l.lesson===p.lesson),a=t.filter(l=>l.type==="vocabulary").length,n=t.filter(l=>l.type==="grammar").length;Ws(),H("#deck-summary").textContent=`第 ${p.year} 學年 · ${e?.book||""} 第 ${p.lesson} 課 · ${{all:"生字＋文法",vocabulary:"生字",grammar:"文法"}[p.type]} · ${p.direction==="ja-zh"?"日→中":"中→日"}`,p.view==="review"&&rr(e);let r=H(".deck-info span"),s=H(".deck-info p");r&&(r.textContent=e?.book||""),s&&(s.textContent=`現有 Lesson ${p.lesson}：${a} 個生字、${n} 項文法。`);let i=p.direction==="zh-ja"?t.filter(l=>(p.type==="all"||l.type===p.type)&&!l.meaningZh?.trim()).length:0;H("#direction-note").hidden=!i,H("#direction-note").textContent=i?`${i} 項教材未提供中文意思，今次中文 → 日文模式暫不顯示。`:"",H("#mobile-direction-note").hidden=!i,H("#mobile-direction-note").textContent=H("#direction-note").textContent}var yt,ma;function Zn(e){ut(Ya,JSON.stringify(p.reviewProgress)),yt?.queue(p.reviewProgress,e)}function jo(e){let t=p.deck[p.index];p.reviewProgress=xt(e),ut(Ya,JSON.stringify(p.reviewProgress)),p.scopeDeck.length&&(ha(t?at(t):null),p.revealed=!1,kt())}function Dn(e=null,t={state:"guest",message:"進度保存在此裝置"}){let a=H("#account-guest-state"),n=H("#account-user-state");a.hidden=!!e,n.hidden=!e,e&&(H("#account-name").textContent=e.displayName||"Google 帳戶",H("#account-email").textContent=e.email||"",H("#sync-status").textContent=t.message,H("#sync-status").dataset.state=t.state),ma!==e?.uid&&(ma=e?.uid,window.dispatchEvent(new Event("jp-study-account-changed")))}function xo({merge:e}){let t=H("#migration-dialog"),a=H("#migration-conflict");return a.hidden=!e.conflicts.length,a.textContent=e.conflicts.length?`有 ${e.conflicts.length} 張卡片的答題狀態沒有可比較的時間；合併時會保留此裝置目前的狀態。`:"",new Promise(n=>{t.addEventListener("close",()=>n(t.returnValue||"later"),{once:!0}),t.showModal()})}function ha(e=null){p.deck=nn(p.scopeDeck,p.reviewProgress,p.reviewFilter);let t=e?p.deck.findIndex(a=>at(a)===e):-1;p.index=t>=0?t:0}function zt(e){p.scopeDeck=on(Ds(),p.orderMode),ha(e),p.revealed=!1,p.quickSeen=0,p.seenKeys.clear(),rr(),So(),kt()}function kt(){let e=p.deck.length,t=rn(p.scopeDeck,p.reviewProgress);if(Eo(t),H("#deck-total").textContent=`${e} 張`,H("#card-position").textContent=e?p.index>=e?`已到本輪最後 · ${e} 張`:`第 ${p.index+1}／${e} 張`:"目前沒有卡片",H("#session-type").textContent=p.orderMode==="random"?"隨機溫習":"循序溫習",H("#progress-fill").style.width=`${e?Math.min(p.index/e*100,100):0}%`,H("#session-numbers").innerHTML=`<span><i class="number-dot good"></i><b>${p.quickSeen}</b> 已瀏覽</span><span>可直接按 → 換下一張</span>`,Ao(),H("#card-jump-row").hidden=!e,!e){let u={incorrect:"目前沒有答錯的卡片。",correct:"目前沒有答對的卡片。",bookmarked:"目前沒有收藏的卡片。"}[p.reviewFilter]||"呢個卡組未有內容";H("#flashcard").className="flashcard finished",H("#flashcard").innerHTML=`<h2>${u}</h2>${p.reviewFilter!=="all"?"<p>可返回全部卡片繼續溫習。</p>":""}`,H("#answer-actions").innerHTML=p.reviewFilter==="all"?"":'<button class="reveal-button" id="show-all-review-button">返回全部</button>',H("#show-all-review-button")?.addEventListener("click",()=>_s("all"));return}if(p.index>=e){qo();return}H("#card-jump").max=e,H("#card-jump").value=p.index+1,H("#card-total-label").textContent=`/ ${e}`;let a=p.deck[p.index],n=Ua(a),r=p.direction==="zh-ja",s=a.meaningZh||"（學校教材未提供中文意思）",i=r?s:n,l=!r&&a.type==="vocabulary"&&a.kanji?`<p class="answer-reading" lang="ja">${Ze(a.kana)}</p>`:"",b=r?"中文意思":a.type==="grammar"?"文法句型":a.kanji?"漢字表記":"平假名／片假名";H("#flashcard").className=`flashcard${a.type==="grammar"?" grammar-card":""}${p.revealed?" is-flipped":""}`,H("#flashcard").setAttribute("aria-label",p.revealed?"答案已顯示":"溫習卡，按下顯示答案"),H("#flashcard").innerHTML=`<div class="card-inner"><section class="card-face card-front" aria-hidden="${p.revealed}" ${p.revealed?"inert":""}><div class="card-topline"><span class="type-badge">${Ze(Fs(a))}</span><span>${p.index+1} / ${e}</span></div>${Hs()}<div class="card-content"><p class="face-label">${b}</p><h2 lang="${r?"zh-HK":"ja"}">${Ze(i)}</h2>${l}<p class="flip-hint">↻ 點擊翻面查看答案</p></div></section><section class="card-face card-back" aria-hidden="${!p.revealed}" ${p.revealed?"":"inert"}><div class="card-topline"><span class="back-badge">答案與內容</span><span>${p.index+1} / ${e}</span></div>${Hs()}<div class="card-content">${Lo(a,n,r)}<p class="flip-hint">↻ 點擊返回題目</p></div></section></div>`,Io(n),H("#view-study")?.addEventListener("click",u=>{u.stopPropagation(),Ko(a)}),Un(e)}function Un(e=p.deck.length){let t=p.deck[p.index],a=_t(p.reviewProgress,t);H("#answer-actions").innerHTML=`<button class="card-nav-button" id="previous-button" ${p.index===0?"disabled":""} aria-label="上一張" title="上一張">←<small>上一張</small></button><button class="review-mark-button incorrect ${a.status==="incorrect"?"selected":""}" id="mark-incorrect-button" aria-pressed="${a.status==="incorrect"}" aria-label="標記答錯" title="答錯（X）">✕<small>答錯</small></button><button class="review-mark-button bookmark ${a.bookmarked?"selected":""}" id="bookmark-button" aria-pressed="${!!a.bookmarked}" aria-label="${a.bookmarked?"取消收藏":"收藏"}" title="收藏（S）">${a.bookmarked?"★":"☆"}<small>收藏</small></button><button class="review-mark-button correct ${a.status==="correct"?"selected":""}" id="mark-correct-button" aria-pressed="${a.status==="correct"}" aria-label="標記答對" title="答對（C）">✓<small>答對</small></button><button class="card-nav-button" id="next-button" aria-label="${p.index===e-1?"完成今次溫習":"下一張"}" title="${p.index===e-1?"完成今次溫習":"下一張"}">→<small>${p.index===e-1?"完成":"下一張"}</small></button>`,H("#previous-button").addEventListener("click",Gn),H("#next-button").addEventListener("click",Jn),H("#mark-incorrect-button").addEventListener("click",()=>Ga("incorrect")),H("#mark-correct-button").addEventListener("click",()=>Ga("correct")),H("#bookmark-button").addEventListener("click",Ks)}function Eo(e=rn(p.scopeDeck,p.reviewProgress)){let t={all:"全部",incorrect:"答錯",correct:"答對",bookmarked:"收藏"};H("#review-filter-bar").innerHTML=Object.entries(t).map(([a,n])=>`<button type="button" class="review-filter ${p.reviewFilter===a?"active":""}" data-review-filter="${a}" aria-pressed="${p.reviewFilter===a}"><span>${n}</span><b>${e[a]}</b></button>`).join(""),We("[data-review-filter]").forEach(a=>a.addEventListener("click",()=>_s(a.dataset.reviewFilter)))}function _s(e){if(!["all","incorrect","correct","bookmarked"].includes(e)||e===p.reviewFilter)return;let t=p.deck[p.index];p.reviewFilter=e,ha(t?at(t):null),p.revealed=!1,kt()}function Ao(){We("[data-order-mode]").forEach(e=>{let t=e.dataset.orderMode===p.orderMode;e.classList.toggle("active",t),e.setAttribute("aria-pressed",String(t))})}function To(e){!["sequential","random"].includes(e)||e===p.orderMode||(p.orderMode=e,ut("jp-study-card-order-mode",e),p.scopeDeck=on(Ds(),e),ha(),p.index=0,p.revealed=!1,p.quickSeen=0,p.seenKeys.clear(),kt())}function Ga(e){let t=p.deck[p.index];t&&(p.reviewProgress=ur(p.reviewProgress,t,e),Zn([at(t)]),kt())}function Ks(){let e=p.deck[p.index];e&&(p.reviewProgress=pr(p.reviewProgress,e),Zn([at(e)]),kt())}function Ys(e){let t=p.deck[p.index];if(!t)return!1;let a=p.scopeDeck.findIndex(s=>at(s)===at(t)),n=nn(p.scopeDeck,p.reviewProgress,p.reviewFilter),r=e>0?n.findIndex(s=>p.scopeDeck.findIndex(i=>at(i)===at(s))>a):[...n].reverse().findIndex(s=>p.scopeDeck.findIndex(i=>at(i)===at(s))<a);return p.deck=n,r<0?e<0&&n.length?(p.index=0,!0):(p.index=n.length,!1):(p.index=e>0?r:n.length-1-r,!0)}function Gn(){!p.deck.length||p.index===0&&p.reviewFilter==="all"||!Ys(-1)||(p.revealed=!1,kt())}function Jn(){if(!p.deck.length||p.index>=p.deck.length)return;let e=at(p.deck[p.index]);if(p.seenKeys.has(e)||(p.seenKeys.add(e),Mo()),p.quickSeen=p.seenKeys.size,!Ys(1)){kt();return}p.revealed=!1,kt()}function Lo(e,t,a){let n=e.type==="vocabulary"&&e.kanji?`<p class="answer-reading" lang="ja">${Ze(e.kana)}</p>`:"",r=e.explanationZh||e.notes||"",s=e.supplementary?.contentSource==="ai_derived"?e.supplementary.meaningZh:"",i=e.examples?.[0],l=e.type==="grammar"?"文法":e.category||"生字",b=a?"日文答案":"中文意思",u=e.meaningZh||"（學校教材未提供中文意思）",A=a?u:t,T=a?"zh-HK":"ja",L=!a&&e.type==="vocabulary"&&e.kanji?`<p class="answer-reading" lang="ja">${Ze(e.kana)}</p>`:"",v=a?`<p class="face-label">${b}</p><h2 lang="ja" class="back-main">${Ze(t)}</h2>${n}`:`<p class="face-label">${b}</p><h2 class="back-main" lang="zh-HK">${Ze(u)}</h2><div class="back-term"><b lang="ja">${Ze(t)}</b>${n}</div>`;return`<div class="card-retained-block"><small>題目</small><h3 class="retained-main" lang="${T}">${Ze(A)}</h3>${L}</div><div class="card-revealed-details"><small>答案與內容</small>${v}<span class="back-category">${Ze(l)}</span>${r?`<p class="answer-explain">${Ze(r)}</p>`:""}${s?`<div class="answer-supplementary"><b>AI 補充摘要</b><p>${Ze(s)}</p></div>`:""}${i?`<div class="answer-example"><span lang="ja">${Ze(i.ja)}</span><small>${Ze(i.zh)}</small></div>`:""}<button type="button" id="view-study" class="study-detail-button">查看完整教材</button></div>`}function Hs(){return'<button class="speak-button" data-speak type="button" aria-label="播放日文發音" title="播放日文發音"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.5 4.5 0 0 0 16.5 12zm-2.5-8.7v2.06a7 7 0 0 1 0 13.28v2.06a9 9 0 0 0 0-17.4z"/></svg></button>'}function Io(e){We("#flashcard [data-speak]").forEach(t=>t.addEventListener("click",a=>{a.stopPropagation(),Wn(e)}))}function Wn(e){if(!("speechSynthesis"in window)||!("SpeechSynthesisUtterance"in window))return Tt("呢個瀏覽器未支援日文語音。"),!1;zn(),window.speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(e);t.lang="ja-JP",t.rate=.86,t.onstart=()=>zn();let a=window.speechSynthesis.getVoices().find(n=>n.lang.toLowerCase().startsWith("ja"));return a&&(t.voice=a),window.speechSynthesis.speak(t),!0}function Vs(){for(let e of We(".card-face")){let t=e.classList.contains("card-front")?p.revealed:!p.revealed;e.inert=t,e.setAttribute("aria-hidden",String(t))}}function Qn(){p.revealed||p.index>=p.deck.length||(p.revealed=!0,H("#flashcard").classList.add("is-flipped"),H("#flashcard").setAttribute("aria-label","答案已顯示"),Vs(),Un())}function Xn(){p.revealed&&(p.revealed=!1,H("#flashcard").classList.remove("is-flipped"),H("#flashcard").setAttribute("aria-label","溫習卡，按下顯示答案"),Vs(),Un())}function qo(){H("#progress-fill").style.width="100%",H("#flashcard").className="flashcard finished",H("#card-jump-row").hidden=!0,H("#flashcard").innerHTML=`<div class="finished-mark">✓</div><p class="eyebrow">SESSION COMPLETE</p><h2>已到本輪最後。</h2><p>今次已瀏覽 ${p.quickSeen} 張卡片。</p>`,H("#flashcard").setAttribute("aria-label","已到本輪最後"),H("#answer-actions").innerHTML='<button class="reveal-button" id="restart-button">再溫一次</button>',H("#restart-button").addEventListener("click",()=>zt())}function Zs(e=new Date){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function Us(){let e=er("jp-study-today",{});return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}function Gs(e,t){return Number.isSafeInteger(e[t])&&e[t]>=0?e[t]:0}function Mo(){let e=Zs(),t=Us();t[e]=Gs(t,e)+1,ut("jp-study-today",JSON.stringify(t)),Js()}function Js(){H("#today-count").textContent=`${Gs(Us(),Zs())} 張`}function Ja(e){return String(e??"").normalize("NFKC").replace(/\s+/g,"").toLocaleLowerCase()}function Co(e){return Ja(kr(e))}function Fn(e){return[...new Set(e)].sort((t,a)=>String(t).localeCompare(String(a),void 0,{numeric:!0}))}function Ot(e){try{return localStorage.getItem(e)}catch{return null}}function ut(e,t){try{return localStorage.setItem(e,t),!0}catch{return Tt("無法保存本機紀錄，請檢查瀏覽器儲存空間或私隱設定。"),!1}}function er(e,t){try{return JSON.parse(Ot(e)||"null")??t}catch{return t}}function Ro(){H("#deck-type").value=p.type,H("#card-direction").value=p.direction;let e=Fn(p.all.map(s=>s.schoolYear)),t=Number(Ot("jp-study-deck-year"));p.year=e.includes(t)?t:e[0],Po(e),va(Number(Ot("jp-study-deck-lesson")));let a=er("jp-study-library-filters",{}),n=a&&typeof a=="object"?a:{},r={years:new Set(e.map(String)),lessons:new Set(Fn(p.all.map(s=>s.lesson)).map(String)),types:new Set(["vocabulary","grammar","reference"])};p.library.query=typeof n.query=="string"?n.query:"";for(let s of["years","lessons","types"])p.library[s]=Array.isArray(n[s])?n[s].map(String).filter(i=>r[s].has(i)):[];H("#search-input").value=p.library.query,_n("years",e.map(s=>({value:String(s),label:`第 ${s} 學年`}))),Wt(),_n("types",[{value:"vocabulary",label:"生字 Vocabulary"},{value:"grammar",label:"文法 Grammar"},{value:"reference",label:"學校補充資料"}].filter(s=>r.types.has(s.value))),Ft(),Dt()}function Po(e){H("#year-select").innerHTML=e.map(t=>`<option value="${t}">第 ${t} 學年</option>`).join(""),H("#year-select").value=String(p.year)}function va(e){let t=aa(p.lessons.filter(s=>s.schoolYear===p.year),p.year).filter(s=>p.all.some(i=>i.schoolYear===s.schoolYear&&i.book===s.book&&i.lesson===s.lesson)).map(s=>({lesson:s.lesson,meta:s})),a=t.map(s=>s.lesson);p.lesson=a.includes(e)?e:a[0];let n=t.reduce((s,i)=>{let l=i.meta?.book||"教材";return s.has(l)||s.set(l,[]),s.get(l).push(i),s},new Map),r=s=>`<option value="${s.lesson}">${Qa.matches?`第 ${s.lesson} 課`:`${Ze(s.meta?.book||"")} · 第 ${s.lesson} 課`}</option>`;H("#lesson-select").innerHTML=n.size>1?[...n].map(([s,i])=>`<optgroup label="${Ze(s)}">${i.map(r).join("")}</optgroup>`).join(""):t.map(r).join(""),H("#lesson-select").value=String(p.lesson),Ws(),ut("jp-study-deck-year",String(p.year)),ut("jp-study-deck-lesson",String(p.lesson))}function Ws(){let e=Vn(),t=e?.book||"",a=H("#lesson-book-context"),n=H("#lesson-select");a&&(a.textContent=t,a.hidden=!Qa.matches),n&&n.setAttribute("aria-label",t?`選擇課堂：${t}`:"選擇課堂")}function _n(e,t){let a=H(`[data-library-filter="${e}"] .filter-options`);a.innerHTML=t.map(n=>`<label><input type="checkbox" value="${Ze(n.value)}" ${p.library[e].includes(n.value)?"checked":""}><span>${Ze(n.label)}</span></label>`).join("")}function Wt(){let e=Fn(p.all.filter(a=>!p.library.years.length||p.library.years.includes(String(a.schoolYear))).map(a=>a.lesson)),t=new Set(e.map(String));p.library.lessons=p.library.lessons.filter(a=>t.has(a)),_n("lessons",e.map(a=>({value:String(a),label:`第 ${a} 課`})))}function Dt(){ut("jp-study-library-filters",JSON.stringify(p.library))}function Ft(){for(let e of["years","lessons","types"]){let t=H(`[data-library-filter="${e}"]`),a=p.library[e].length,n=t.querySelector("b"),r=t.querySelector(".filter-trigger"),s=r.querySelector("span").textContent;n.textContent=String(a),n.hidden=!a,r.classList.toggle("active",!!a),r.setAttribute("aria-label",a?`${s}，已選 ${a} 項`:`${s}，全部`)}H("#clear-filters").hidden=!p.library.query&&!["years","lessons","types"].some(e=>p.library[e].length)}function tr(e=null){We(".library-filter").forEach(t=>{t!==e&&(t.querySelector(".filter-menu").hidden=!0,t.querySelector(".filter-trigger").setAttribute("aria-expanded","false"))})}function zo(e){p.library[e]=[],H(`[data-library-filter="${e}"]`).querySelectorAll("input").forEach(t=>t.checked=!1),e==="years"&&Wt(),Ft(),Dt(),$t()}var Pt=60,Bs;function Xa(){return We("#library-grid .library-card").flatMap(e=>[...e.querySelectorAll("details")].flatMap((t,a)=>t.open?[[e.dataset.itemId,a]]:[]))}function No(e){let t=new Map;for(let[a,n]of e)t.has(a)||t.set(a,[]),t.get(a).push(n);We("#library-grid .library-card").forEach(a=>{let n=a.querySelectorAll("details");for(let r of t.get(a.dataset.itemId)||[])n[r]&&(n[r].open=!0)})}function ar(e){p.view!=="library"||ht(location.hash).view!=="library"||ia("library",{filters:p.library,limit:Pt,open:Xa(),scroll:window.scrollY,focusedItem:e})}function nr(){if(p.view!=="library")return;clearTimeout(Bs);let e=location.href;Bs=setTimeout(()=>{location.href===e&&ar(document.activeElement?.dataset.librarySource)},150)}H("#library-grid").addEventListener("click",e=>{let t=e.target.closest("[data-library-source]");t&&e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&ar(t.dataset.librarySource)});H("#library-grid").addEventListener("toggle",nr,!0);window.addEventListener("scroll",nr,{passive:!0});function Ho(e,t){if(t){p.library=t.filters,H("#search-input").value=p.library.query,Wt();for(let n of["years","lessons","types"])We('[data-library-filter="'+n+'"] input').forEach(r=>r.checked=p.library[n].includes(r.value));Ft(),Dt(),$t(!1,t);let a=location.href;requestAnimationFrame(()=>{a===location.href&&(We("#library-grid [data-library-source]").find(n=>n.dataset.librarySource===t.focusedItem)?.focus({preventScroll:!0}),window.scrollTo(0,t.scroll))})}else $t(!1,{limit:Pt,open:Xa()}),e.focusSearch&&requestAnimationFrame(()=>{p.view==="library"&&H("#search-input").focus()})}function $t(e=!1,t=null){Yo();let a=t?.open||(e?Xa():[]);Pt=t?.limit||(e?Pt+60:60);let n=Ja(p.library.query.trim()),r=[...p.all,...p.references],s=r.filter(l=>(!p.library.years.length||p.library.years.includes(String(l.schoolYear)))&&(!p.library.lessons.length||p.library.lessons.includes(String(l.lesson)))&&(!p.library.types.length||p.library.types.includes(l.type))&&(!n||Co(l).includes(n)));H("#result-count").textContent=`${s.length} 項內容`;let i=["years","lessons","types"].filter(l=>p.library[l].length).length+(n?1:0);H(".result-summary span").textContent=i?`已套用 ${i} 組條件`:`全部 ${r.length} 項內容`,H("#library-grid").innerHTML=s.length?s.slice(0,Pt).map(l=>{let b=Ua(l);return`<article class="library-card" data-item-id="${Ze(l.id)}"><div class="library-card-top"><span class="type-badge">${Ze(Fs(l))}</span><button class="library-speak" data-library-speak="${Ze(l.id)}" aria-label="播放 ${Ze(b)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.5 4.5 0 0 0 16.5 12zm-2.5-8.7v2.06a7 7 0 0 1 0 13.28v2.06a9 9 0 0 0 0-17.4z"/></svg></button><span>${Ze(l.book)} · Year ${l.schoolYear} · Lesson ${String(l.lesson).padStart(2,"0")}</span></div><h2 lang="ja">${Ze(b)}</h2>${l.kanji?`<div class="library-reading" lang="ja">${Ze(l.kana)}</div>`:""}${l.meaningZh?`<div class="library-meaning">${Ze(l.meaningZh)}</div>`:""}${l.explanationZh?`<p class="library-explain">${Ze(l.explanationZh)}</p>`:""}${vt(l)}<a class="library-source" data-library-source="${Ze(l.id)}" href="${cr(l)}">回原課 <span aria-hidden="true">→</span></a></article>`}).join(""):'<div class="empty-state"><b>搵唔到相符內容</b><br>試吓其他日文、假名、中文關鍵字或者篩選條件。</div>',No(a),s.length>Pt&&(H("#library-grid").insertAdjacentHTML("beforeend",`<button type="button" class="library-more" id="library-more">顯示更多（已顯示 ${Math.min(Pt,s.length)} / ${s.length}）</button>`),H("#library-more").addEventListener("click",()=>$t(!0))),We("[data-library-speak]").forEach(l=>l.addEventListener("click",()=>{let b=r.find(u=>u.id===l.dataset.librarySpeak);b&&Wn(Ua(b))})),t||nr()}var Va={review:0,library:0,conjugation:0};function rr(e){if(H(".crumb span").textContent=e?`第 ${e.schoolYear} 學年`:"教材",H(".crumb b").textContent=e?`${e.book} 第 ${e.lesson} 課`:{library:"資料庫",conjugation:"詞形",courses:"課程目錄",lesson:"課堂學習",review:"溫習卡",remedial:"五題補弱"}[p.view],H("#active-course-context").hidden=!e,!e)return;let t=p.all.filter(r=>r.schoolYear===e.schoolYear&&r.book===e.book&&r.lesson===e.lesson),a=t.filter(r=>r.type==="vocabulary").length,n=t.length-a;H("#course-year").textContent=`第 ${e.schoolYear} 學年`,H("#course-book").textContent=e.book,H("#course-lesson").textContent=`第 ${e.lesson} 課`,H("#course-inventory").textContent=`${a} 個生字 · ${n} 項文法`}async function en(e,{route:t=!0,lesson:a,preserveScroll:n=!1}={}){if(!["review","library","conjugation","courses","lesson","remedial"].includes(e))return;t&&location.hash!==`#/${e}`&&e!=="lesson"&&(ar(),location.hash=`/${e}`);let r=p.view;r!==e&&Object.hasOwn(Va,r)&&(Va[r]=window.scrollY),p.view=e,We(".view").forEach(i=>i.classList.toggle("active",i.id===`${e}-view`));let s=e==="lesson"?"courses":e==="remedial"?"review":e==="conjugation"?"library":e;We(".nav-item").forEach(i=>{let l=i.dataset.view===s;i.classList.toggle("active",l),l?i.setAttribute("aria-current",e==="lesson"?"location":"page"):i.removeAttribute("aria-current")}),rr(e==="review"?Vn():a),e==="library"&&!On&&p.all.length&&($t(),On=!0),e==="conjugation"&&await Bo(),n||(Object.hasOwn(Va,e)?r!==e&&p.view===e&&requestAnimationFrame(()=>{p.view===e&&(window.scrollTo(0,Va[e]),e==="conjugation"&&sr())}):window.scrollTo(0,0))}var Oe={forms:[],verbs:[],keigo:null,quick:null,plain:null,derived:null,quickVerb:"待ちます",plainType:"verb",formId:"dictionary",section:"basic",group:"ALL",query:"",revealed:!1,loaded:!1};async function Bo(){if(!Oe.loaded)try{let[e,t,a,n,r,s]=await Promise.all(["./data/conjugation/forms.json","./data/conjugation/verbs.json","./data/conjugation/keigo.json","./data/conjugation/quick-reference.json","./data/conjugation/plain-forms.json","./data/conjugation/derived-forms.json"].map(async i=>{let l=await fetch(i,{cache:"no-cache"});if(!l.ok)throw new Error(i);return l.json()}));Oe.forms=e,Oe.verbs=t,Oe.keigo=a,Oe.quick=n,Oe.plain=r,Oe.derived=s,Oe.loaded=!0,Qt()}catch(e){H("#conjugation-rule-card").textContent="詞形資料暫時載入唔到。",console.error(e)}}function Oo(){return Oe.forms.find(e=>e.id===Oe.formId)}function Qt(){let e=Oo();if(!e)return;if(H("#conjugation-basic").hidden=Oe.section!=="basic",H("#conjugation-reference").hidden=Oe.section==="basic",H("#derived-forms-reference").hidden=Oe.section!=="basic",We("[data-conjugation-section]").forEach(n=>n.classList.toggle("active",n.dataset.conjugationSection===Oe.section)),Oe.section!=="basic"){Fo();return}H("#conjugation-selector").innerHTML=Oe.forms.map(n=>`<button class="${n.id===e.id?"active":""}" data-conjugation-form="${n.id}"><b lang="ja">${n.japaneseName}</b><small>第${n.lesson}課</small></button>`).join(""),H("#conjugation-rule-card").innerHTML=`<div><p class="eyebrow">大家的日本語${e.course?` ${e.course}`:""} · 第${e.lesson}課</p><h2 lang="ja">${e.japaneseName}</h2><p>${e.description}</p></div><div class="conjugation-rules">${e.rules.map(n=>`<section><b>${n[0]}</b><span>${n[1]}</span><em lang="ja">${n[2]}</em></section>`).join("")}</div>${e.relatedNote?`<p class="related-note">${e.relatedNote}</p>`:""}<small class="source-note">來源：${e.sourceFile}</small>`,H("#conjugation-answer-toggle").textContent=Oe.revealed?"🙈 隱藏答案":"👀 顯示答案";let t=Ja(Oe.query),a=Oe.verbs.filter(n=>{let r=[...n.masu,...Object.values(n.forms).flat(),n.meaning,n.group].join(" ");return(Oe.group==="ALL"||n.group===Oe.group)&&(!t||Ja(r).includes(t))});H("#conjugation-summary").textContent=`${a.length} 個例子 · ${Oe.revealed?"答案已顯示":"先諗答案，再揭曉"}`,H("#conjugation-list").innerHTML=a.length?a.map(n=>{let r=n.forms[e.id],s=n.forms.conditionalNegative,i=e.id==="conditional"?`<div class="conjugation-answer ${Oe.revealed?"revealed":""}"><small>肯定</small><h2 lang="ja">${Oe.revealed?r[0]:"？"}</h2><p lang="ja">${Oe.revealed?r[1]:"答えを隠しています"}</p></div><div class="conjugation-answer ${Oe.revealed?"revealed":""}"><small>否定</small><h2 lang="ja">${Oe.revealed?s[0]:"？"}</h2><p lang="ja">${Oe.revealed?s[1]:"答えを隠しています"}</p></div>`:`<div class="conjugation-answer ${Oe.revealed?"revealed":""}"><h2 lang="ja">${Oe.revealed?r[0]:"？"}</h2><p lang="ja">${Oe.revealed?r[1]:"答えを隠しています"}</p></div>`;return`<article class="conjugation-verb ${e.id==="conditional"?"conditional-verb":""}"><div><span class="type-badge">${n.group}組</span><h2 lang="ja">${n.masu[0]}</h2><p lang="ja">${n.masu[1]}</p><small>${n.meaning}</small></div><div class="conjugation-arrow">→</div><div class="conjugation-results">${i}</div></article>`}).join(""):'<div class="empty-state"><b>搵唔到相符動詞</b><br>試吓日文、假名、ます形、辭書形或英文意思。</div>',_o(),requestAnimationFrame(sr),We("[data-conjugation-form]").forEach(n=>n.addEventListener("click",()=>{Oe.formId=n.dataset.conjugationForm,Qt()}))}function Do(e){let[t,a]=e.masu;return{present:[t,a],past:[t.replace("ます","ました"),a.replace("ます","ました")],negative:[t.replace("ます","ません"),a.replace("ます","ません")],negativePast:[t.replace("ます","ませんでした"),a.replace("ます","ませんでした")]}}function Fo(){let e=H("#conjugation-reference");if(Oe.section==="plain"){Qs(e);return}if(Oe.section==="quick"){Xs(e);return}let t=(a,n,r)=>{let s=Oe.keigo[a];return`<section class="keigo-group"><div class="keigo-heading"><p class="eyebrow">ADVANCED REFERENCE · 大家的日本語${s.course?` ${s.course}`:""} · 第${s.lesson}課</p><h2>${n}</h2><p>${r}</p></div><div class="keigo-cards">${s.cards.map(i=>`<article><h3>${i.title}</h3><p class="keigo-pattern" lang="ja">${i.pattern}</p><p>${i.note}</p><ul>${i.examples.map(l=>`<li lang="ja">${l}</li>`).join("")}</ul></article>`).join("")}</div><small class="source-note">來源：${s.sourceFile}</small></section>`};e.innerHTML=t("honorific","尊敬語","動作の主体に敬意を表す表現。")+t("intermediateHonorific","中級Ⅰ・第9課","～している・状態などに使う尊他敬語。")+t("humble","謙譲語","自分の動作をへりくだって表す表現。")}function _o(){let e=Oe.derived.zuni;H("#derived-forms-reference").innerHTML=`<div class="derived-heading"><p class="eyebrow">ADVANCED DERIVED FORMS · 大家的日本語 中級Ⅰ · 第${e.lesson}課</p><h2>派生形</h2><p>${e.description}</p></div><article class="derived-card"><h3 lang="ja">${e.title}</h3><p>${e.steps.join(" → ")}</p><div class="derived-rows">${e.examples.map(([t,a,n])=>`<div><span lang="ja">${t}</span><strong lang="ja">${a}</strong><strong lang="ja">${n}</strong></div>`).join("")}</div><p class="derived-exception" lang="ja"><b>例外：</b>${e.exception}</p><small class="source-note">來源：${e.sourceFile}</small></article>`}function Qs(e){let t=Oe.plainType,a=Oe.plain[t],n=t==="verb"?(()=>{let s=Oe.verbs.find(b=>b.id===a.verbId),i=Do(s),l=s.forms;return{politePresentAffirmative:i.present[0],plainPresentAffirmative:l.dictionary[0],politePresentNegative:i.negative[0],plainPresentNegative:l.nai[0],politePastAffirmative:i.past[0],plainPastAffirmative:l.ta[0],politePastNegative:i.negativePast[0],plainPastNegative:l.nakatta[0]}})():a,r=[["肯定","非過去","politePresentAffirmative","plainPresentAffirmative"],["肯定","過去","politePastAffirmative","plainPastAffirmative"],["否定","非過去","politePresentNegative","plainPresentNegative"],["否定","過去","politePastNegative","plainPastNegative"]];e.innerHTML=`<article class="plain-card"><p class="eyebrow">大家的日本語 · 第${a.lesson}課</p><h2>普通形整理</h2><p>品詞ごとに、非過去／過去・肯定／否定の四つで整理します。</p><div class="plain-type-selector" role="tablist" aria-label="品詞を選ぶ">${Object.entries(Oe.plain).map(([s,i])=>`<button class="${s===t?"active":""}" data-plain-type="${s}">${i.label}</button>`).join("")}</div><div class="plain-grid"><div></div><b>非過去</b><b>過去</b><b>肯定</b>${r.slice(0,2).map(([,,s,i])=>`<section><small>丁寧形</small><strong lang="ja">${n[s]}</strong><small>普通形</small><strong lang="ja">${n[i]}</strong></section>`).join("")}<b>否定</b>${r.slice(2).map(([,,s,i])=>`<section><small>丁寧形</small><strong lang="ja">${n[s]}</strong><small>普通形</small><strong lang="ja">${n[i]}</strong></section>`).join("")}</div><p class="plain-summary">${a.summary}</p><small class="source-note">來源：${a.sourceFile}</small></article>`,We("[data-plain-type]").forEach(s=>s.addEventListener("click",()=>{Oe.plainType=s.dataset.plainType,Qs(e)}))}function Xs(e){let t=Oe.quick.groupI,a=Oe.verbs.find(f=>f.id==="eat"),n=Oe.verbs.find(f=>f.id==="come"),r=Oe.verbs.find(f=>f.id==="do"),s=[["あ段",[["ない形","nai"],["なかった形","nakatta"],["受身形","passive"],["使役形","causative"]]],["い段",[["ます形","masu"]]],["う段",[["辞書形","dictionary"],["禁止形","prohibitive"]]],["え段",[["可能形","potential"],["条件形","conditional"],["命令形","imperative"]]],["お段",[["意向形","volitional"]]],["音便",[["て形","te"],["た形","ta"]]]],i=(f,S)=>S==="masu"?f.masu:S==="passive"||S==="causative"?`${f.forms[S+"Polite"]}／${f.forms[S]}`:f.forms[S],l=t.find(f=>f.masu===Oe.quickVerb)||t[0],b=`<div class="quick-table quick-desktop-table"><div class="quick-table-head"><span></span>${t.map(f=>`<b lang="ja">${f.masu}</b>`).join("")}</div>${s.map(([f,S])=>`<div class="quick-row"><h3>${f}</h3>${t.map(P=>`<div>${S.map(([Q,O])=>`<small>${Q}</small><strong lang="ja">${i(P,O)}</strong>`).join("")}</div>`).join("")}</div>`).join("")}</div>`,u=`<div class="quick-mobile-reference"><div class="quick-verb-selector" role="tablist" aria-label="I組代表動詞">${t.map(f=>`<button class="${f===l?"active":""}" data-quick-verb="${f.masu}" lang="ja">${f.masu}</button>`).join("")}</div><h3 class="quick-selected-verb" lang="ja">${l.masu}</h3><div class="quick-mobile-rows">${s.map(([f,S])=>`<section class="quick-vowel-section"><h3>${f}</h3>${S.map(([P,Q])=>`<div class="quick-form-line"><small>${P}</small><strong lang="ja">${i(l,Q)}</strong></div>`).join("")}</section>`).join("")}</div></div>`,A=`<section class="quick-card"><div class="quick-heading"><p class="eyebrow">I組 · 五段動詞</p><h2>あ・い・う・え・お段 ＋ 音便</h2><p>五つの代表動詞で、ます形からの動きを一目で確認。</p></div>${b}${u}<small class="source-note">大家的日本語 · 第14／17／18／19／35／48課</small></section>`,T='<section class="quick-card sound-card"><p class="eyebrow">音便 · 第14課／第19課</p><h2>て形・た形の音の変化</h2><div class="sound-grid"><article><b>促音便</b><p>ち／り／い → って／った</p><strong>待って・待った<br>帰って・帰った</strong></article><article><b>鼻音便</b><p>び／み／に → んで／んだ</p><strong>遊んで・遊んだ<br>読んで・読んだ<br>死んで・死んだ</strong></article><article><b>イ音便</b><p>き → いて／いた<br>ぎ → いで／いだ</p><strong>書いて・書いた<br>泳いで・泳いだ</strong></article><article><b>し</b><p>し → して／した</p><strong>話して・話した</strong></article></div><p class="voiced-note">鼻音便・ぎの形では、て → で、た → だ。</p><p class="exception-note"><b>例外：</b>行きます → 行って／行った</p></section>',L=(f,S,P)=>`<section class="quick-card compact-reference"><p class="eyebrow">${f}</p><h2 lang="ja">${S.masu[0]}</h2><div>${P.map(([Q,O])=>{let C=O==="masu"?S.masu:S.forms[O];return`<span><small>${Q}</small><strong lang="ja">${C[0]}</strong>${C[0]!==C[1]?`<em lang="ja">${C[1]}</em>`:""}</span>`}).join("")}</div></section>`,v=[["ます形","masu"],["辞書形","dictionary"],["ない形","nai"],["なかった形","nakatta"],["て形","te"],["た形","ta"],["可能形","potential"],["条件形","conditional"],["命令形","imperative"],["意向形","volitional"],["受身形","passive"],["使役形","causative"],["禁止形","prohibitive"]],E=[["辞書形","dictionary"],["ない形","nai"],["なかった形","nakatta"],["て形","te"],["た形","ta"],["可能形","potential"],["条件形","conditional"],["条件形（否定）","conditionalNegative"],["命令形","imperative"],["意向形","volitional"],["受身形","passive"],["使役形","causative"]];e.innerHTML=`<div class="quick-reference"><div class="quick-intro"><p class="eyebrow">QUICK REFERENCE</p><h2>速查表</h2><p>基本詞形を横断して見る、活用の地図。</p></div>${A}${T}<section class="quick-card exception-card"><b>あります（有）</b><span>ない形 → <strong lang="ja">ない</strong></span><span>なかった形 → <strong lang="ja">なかった</strong></span><small>第17課のない形の特別な扱い。</small></section>${L("II組 · 一段動詞",a,v)}<section class="irregular-reference">${L("III組 · 不規則動詞",n,E)}${L("III組 · 不規則動詞",r,E)}</section></div>`,We("[data-quick-verb]").forEach(f=>f.addEventListener("click",()=>{Oe.quickVerb=f.dataset.quickVerb,Xs(e)}))}H("#conjugation-search").addEventListener("input",e=>{Oe.query=e.target.value,Qt()});We("[data-conjugation-group]").forEach(e=>e.addEventListener("click",()=>{Oe.group=e.dataset.conjugationGroup,We("[data-conjugation-group]").forEach(t=>t.classList.toggle("active",t===e)),Qt()}));H("#conjugation-answer-toggle").addEventListener("click",()=>{Oe.revealed=!Oe.revealed,Qt()});We("[data-conjugation-section]").forEach(e=>e.addEventListener("click",()=>{Oe.section=e.dataset.conjugationSection,Qt()}));function Tt(e){let t=H("#toast");t.textContent=e,t.classList.add("show"),clearTimeout(Tt.timer),Tt.timer=setTimeout(()=>t.classList.remove("show"),1800)}function ei(e){document.documentElement.dataset.theme=e,ut("jp-study-theme",e);let t=e==="dark";H("#theme-icon").textContent=t?"☀":"☾",H("#theme-toggle").setAttribute("aria-label",t?"切換至日間模式":"切換至夜間模式"),document.querySelector('meta[name="theme-color"]').content=t?"#11161f":"#faf8f4"}We(".nav-item").forEach(e=>e.addEventListener("click",()=>en(e.dataset.view)));document.addEventListener("click",e=>{let t=e.target.closest?.("[data-sub-view]");t&&en(t.dataset.subView)});var Kn=H("#tools-dialog");document.addEventListener("click",e=>{!e.target.closest?.("#tools-button,[data-intermediate-tools]")||Kn.open||(Kn.showModal(),window.dispatchEvent(new Event("jp-study-tools-opened")))});H("#install-app-button").addEventListener("click",()=>Kn.close());H("#theme-toggle").addEventListener("click",()=>ei(document.documentElement.dataset.theme==="dark"?"light":"dark"));H("#google-login-button").addEventListener("click",async()=>{let e=H("#google-login-button");e.disabled=!0;try{await yt?.login()}catch(t){Tt(t.message||"Google 登入失敗，請稍後再試。")}finally{e.disabled=!1}});H("#sync-now-button").addEventListener("click",async()=>{try{await yt?.retry(),await yt?.flush()}catch{Tt("同步失敗，請重試。")}});H("#logout-button").addEventListener("click",async()=>{try{await yt?.logout()}catch{Tt("尚有未同步進度，請連線後重試。")}});H("#deck-type").addEventListener("change",e=>{p.type=e.target.value,ut("jp-study-deck-type",p.type),zt()});H("#year-select").addEventListener("change",e=>{p.year=Number(e.target.value),va(null),zt()});H("#lesson-select").addEventListener("change",e=>{p.lesson=Number(e.target.value),ut("jp-study-deck-lesson",String(p.lesson)),zt()});Qa.addEventListener("change",()=>va(p.lesson));H("#card-direction").addEventListener("change",e=>{p.direction=e.target.value,ut("jp-study-card-direction",p.direction),zt()});We("[data-order-mode]").forEach(e=>e.addEventListener("click",()=>To(e.dataset.orderMode)));H("#reset-review-progress").addEventListener("click",()=>{p.scopeDeck.length&&window.confirm("重設目前卡組的答對／答錯紀錄？收藏會保留。")&&(p.reviewProgress=gr(p.reviewProgress,p.scopeDeck),Zn(p.scopeDeck.map(at)),ha(),p.revealed=!1,kt(),Tt("已重設目前卡組的溫習紀錄。"))});var dt={pointerId:null,startX:0,startY:0,ignoreClick:!1},ka=H("#flashcard");ka.addEventListener("pointerdown",e=>{e.pointerType!=="touch"||!e.isPrimary||e.target.closest("button,input,select,a")||(dt.ignoreClick=!1,dt.pointerId=e.pointerId,dt.startX=e.clientX,dt.startY=e.clientY)});ka.addEventListener("pointerup",e=>{if(e.pointerId!==dt.pointerId)return;let t=e.clientX-dt.startX,a=e.clientY-dt.startY;if(dt.pointerId=null,Math.abs(a)>10&&Math.abs(a)>Math.abs(t)){dt.ignoreClick=!0;return}Math.abs(t)<50||Math.abs(t)<=Math.abs(a)||(dt.ignoreClick=!0,t<0?Jn():Gn())});ka.addEventListener("pointercancel",()=>{dt.pointerId=null});ka.addEventListener("click",()=>{if(dt.ignoreClick){dt.ignoreClick=!1;return}p.revealed?Xn():Qn()});H("#flashcard").addEventListener("keydown",e=>{e.key==="Enter"&&e.target===ka&&(e.preventDefault(),p.revealed?Xn():Qn())});H("#card-jump").addEventListener("change",e=>{let t=Math.max(1,Math.min(p.deck.length,Number(e.target.value)||1));p.index=t-1,p.revealed=!1,kt()});function ti(e){e.isComposing||p.library.query===e.target.value||(p.library.query=e.target.value,Ft(),Dt(),$t())}H("#search-input").addEventListener("input",ti);H("#search-input").addEventListener("compositionend",ti);We(".library-filter").forEach(e=>{let t=e.querySelector(".filter-trigger"),a=e.querySelector(".filter-menu"),n=e.dataset.libraryFilter;t.addEventListener("click",()=>{let r=a.hidden;tr(e),a.hidden=!r,t.setAttribute("aria-expanded",String(r)),r&&a.querySelector("input,button")?.focus()}),e.querySelector(".filter-all").addEventListener("click",()=>zo(n)),e.querySelector(".filter-options").addEventListener("change",()=>{p.library[n]=[...e.querySelectorAll("input:checked")].map(r=>r.value),n==="years"&&Wt(),Ft(),Dt(),$t()})});H("#clear-filters").addEventListener("click",()=>{p.library={query:"",years:[],lessons:[],types:[]},H("#search-input").value="",We(".library-filter input").forEach(e=>e.checked=!1),Wt(),Ft(),Dt(),$t()});document.addEventListener("click",e=>{e.target.closest(".library-filter")||tr()});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!document.querySelector("dialog[open]")){let t=H(".library-filter .filter-menu:not([hidden])");if(t){let a=t.closest(".library-filter");tr(),a.querySelector(".filter-trigger").focus()}}});document.addEventListener("keydown",e=>{if(!(p.view!=="review"||e.ctrlKey||e.metaKey||e.altKey||e.repeat||document.querySelector("dialog[open]")||!H("#install-modal").hidden||document.activeElement.isContentEditable||/INPUT|SELECT|TEXTAREA|BUTTON|A/.test(document.activeElement.tagName))){if(e.key==="ArrowRight"){e.preventDefault(),Jn();return}if(e.key==="ArrowLeft"){e.preventDefault(),Gn();return}if(e.key.toLowerCase()==="x"){e.preventDefault(),Ga("incorrect");return}if(e.key.toLowerCase()==="c"){e.preventDefault(),Ga("correct");return}if(e.key.toLowerCase()==="s"){e.preventDefault(),Ks();return}e.code==="Space"&&(e.preventDefault(),p.revealed?Xn():Qn())}});var Wa=H("#deck-dialog"),Yn=H("#study-dialog");function Os(e){let t=Number(H("#draft-year").value),a=aa(p.lessons.filter(n=>n.schoolYear===t),t);H("#draft-lesson").innerHTML=a.map(n=>`<option value="${n.lesson}">${Ze(n.book)} · 第 ${n.lesson} 課</option>`).join(""),a.some(n=>n.lesson===e)&&(H("#draft-lesson").value=String(e))}H("#edit-deck").addEventListener("click",()=>{H("#deck-draft").innerHTML=[["year","學年","#year-select"],["lesson","課堂","#lesson-select"],["type","內容","#deck-type"],["direction","卡片方向","#card-direction"]].map(([e,t,a])=>`<label for="draft-${e}">${t}<select id="draft-${e}">${H(a).innerHTML}</select></label>`).join(""),H("#draft-year").value=String(p.year),Os(p.lesson),H("#draft-type").value=p.type,H("#draft-direction").value=p.direction,H("#draft-year").addEventListener("change",()=>Os(null)),Wa.returnValue="cancel",Wa.showModal()});Wa.addEventListener("close",()=>{Wa.returnValue==="apply"&&(p.year=Number(H("#draft-year").value),p.lesson=Number(H("#draft-lesson").value),p.type=H("#draft-type").value,p.direction=H("#draft-direction").value,H("#year-select").value=String(p.year),va(p.lesson),H("#deck-type").value=p.type,H("#card-direction").value=p.direction,ut("jp-study-deck-type",p.type),ut("jp-study-card-direction",p.direction),zt())});function Ko(e){H("#study-dialog-content").innerHTML=`<h3 lang="ja">${Ze(Ua(e))}</h3>${e.kana?`<p lang="ja">${Ze(e.kana)}</p>`:""}${e.meaningZh?`<p>${Ze(e.meaningZh)}</p>`:""}${e.explanationZh?`<p>${Ze(e.explanationZh)}</p>`:""}${vt(e)}`;let t=H("#study-dialog-content .library-details");t&&(t.open=!0),Yn.showModal(),Yn.scrollTop=0}H("#close-study").addEventListener("click",()=>Yn.close());function Yo(){let e=[];p.library.query&&e.push({key:"query",value:p.library.query,label:`搜尋：${p.library.query}`});for(let t of["years","lessons","types"])for(let a of p.library[t]){let n=t==="years"?`第 ${a} 學年`:t==="lessons"?`第 ${a} 課`:{vocabulary:"生字",grammar:"文法",reference:"學校補充資料"}[a];e.push({key:t,value:a,label:n})}H("#active-library-filters").innerHTML=e.map((t,a)=>`<button type="button" data-chip="${a}" aria-label="移除${Ze(t.label)}">${Ze(t.label)} <span aria-hidden="true">×</span></button>`).join(""),We("[data-chip]").forEach(t=>t.addEventListener("click",()=>{let{key:a,value:n}=e[Number(t.dataset.chip)];a==="query"?(p.library.query="",H("#search-input").value=""):(p.library[a]=p.library[a].filter(r=>r!==n),H(`[data-library-filter="${a}"]`).querySelectorAll("input").forEach(r=>r.checked=p.library[a].includes(r.value)),a==="years"&&Wt()),Ft(),Dt(),$t(),H("#search-input").focus({preventScroll:!0})}))}function sr(){let e=H("#conjugation-selector"),t=e.querySelector(".active");if(!t||p.view!=="conjugation"||Oe.section!=="basic")return;let a=e.getBoundingClientRect(),n=t.getBoundingClientRect();(n.left<a.left||n.right>a.right)&&(e.scrollLeft+=n.left-a.left-(a.width-n.width)/2)}window.addEventListener("resize",sr);function ir(){let e=document.activeElement?.matches('input,textarea,select,[contenteditable="true"]');document.body.classList.toggle("mobile-editing",!!e)}document.addEventListener("focusin",ir);document.addEventListener("focusout",()=>requestAnimationFrame(ir));window.visualViewport?.addEventListener("resize",ir);var ai=new ResizeObserver(e=>{if(Qa.matches)for(let{target:t}of e){let a=t.getBoundingClientRect().height;a>0&&document.documentElement.style.setProperty(t.id==="answer-actions"?"--mobile-controls-height":"--mobile-nav-height",`${a}px`)}});ai.observe(H(".primary-nav"));ai.observe(H("#answer-actions"));ba||(yt=Ns({getProgress:()=>p.reviewProgress,setProgress:jo,onStatus:e=>Dn(yt?.user,e),onUser:e=>Dn(e,e?{state:"syncing",message:"正在讀取雲端進度…"}:void 0),onMigration:xo,onError:e=>console.warn("Progress sync:",e)}));window.addEventListener("online",async()=>{try{await yt?.retry(),await yt?.flush()}catch(e){console.warn("Progress sync:",e)}});var Vo=ms(ba,()=>ma,ba?null:{load:(e,t)=>yt.readLessonPage(e,t),signIn:()=>yt.login()});Dn();ei(document.documentElement.dataset.theme||"light");Js();As();Ts();ba?(H("#google-login-button").disabled=!0,H("#account-guest-state p").textContent="本機預覽：帳戶同步已停用"):yt.initialise();$o();
