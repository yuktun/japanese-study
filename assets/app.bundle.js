var li={1:[{book:"初級 I",lessons:Array.from({length:20},(e,t)=>t+1)}],2:[{book:"初級 I",lessons:[21,22,23,24,25]},{book:"初級 II",lessons:Array.from({length:15},(e,t)=>t+26)}],3:[{book:"初級 II",lessons:Array.from({length:10},(e,t)=>t+41)},{book:"中級 I",lessons:[1,2,3,4]}],4:[{book:"中級 I",lessons:[5,6,7,8,9,10,11,12]}],5:[{book:"中級 II",lessons:[13,14,15,16,17,18,19,20]}]};function ia(e,t){let a=li[t]||[],n=new Map(a.flatMap((r,s)=>r.lessons.map((i,l)=>[`${r.book}|${i}`,[s,l]])));return e.map((r,s)=>({lesson:r,index:s,rank:n.get(`${r.book}|${r.lesson}`)})).sort((r,s)=>r.rank&&s.rank?r.rank[0]-s.rank[0]||r.rank[1]-s.rank[1]||r.index-s.index:r.rank?-1:s.rank?1:r.index-s.index).map(r=>r.lesson)}var an=e=>`y${e<5?3:4}-intermediate-1-l${String(e).padStart(2,"0")}`,dr=[{title:"地図",titleTokens:[{text:"地図",reading:"ちず"}],printedPages:[68],track:"202406121718176293",audioId:"y4l05-reading-narration-v1",duration:105.1645625,publicReader:"https://japanese-study-sync-readers.web.app/lesson-05.json",listening:{title:"どう行ったらいいでしょうか",titleTokens:["どう",{text:"行",reading:"い"},"ったらいいでしょうか"],goal:"行き方・道順を尋ねる、教える",track:"202406121718176170",trackLabel:"MP3 18",publicListening:"https://japanese-study-sync-readers.web.app/lesson-05-listening.json"},paragraphAudio:{textHash:"5538705db85b86b67202a3547ec404dbef87413c6e7dc52c324afe6842e41aff",ranges:[[6.46,50.98],[52.8,69.22],[70.2,99.46]],sentenceHash:"0dfac4ae6f54075f727f4e7883867c66d8839a969c5801d9a5ef9c8d5b40de94",sentences:[[6.46,15.74],[17,22.62],[23.8,27.02],[28.26,34.52],[35.46,39.14],[40.02,45.88],[46.6,50.98],[52.8,55.78],[56.76,59.92],[61.18,69.22],[70.2,77.86],[79.32,84.66],[86.04,91.66],[92.96,96.54],[97.5,99.46]]}},{title:"メンタルトレーニング",titleTokens:["メンタルトレーニング"],printedPages:[82],track:"202406121718176737",audioId:"y4l06-reading-narration-v1",duration:128.9418125,listening:{title:"行かせていただきたいんですが",titleTokens:[{text:"行",reading:"い"},"かせていただきたいんですが"],goal:"許可を求める、交渉する",track:"202406121718176659",trackLabel:"MP3 23",publicListening:"https://japanese-study-sync-readers.web.app/lesson-06-listening.json"},paragraphAudio:{textHash:"23af0e4e90694edaec79dc4f6cc54dddd52ddb7334db16fc15c35bc38f55aae5",ranges:[[7.56,10.06],[12.56,63.56],[66.28,106.38],[108.14,123.04]],sentenceHash:"5e749532433f248f91024bf46b48541587a3732d6d52fc9b61a82cb681d87092",sentences:[[7.56,10.06],[12.56,20.16],[21.54,25.6],[27.24,37.06],[38.92,44],[45.16,53.16],[54.36,59.08],[59.96,63.56],[66.28,73.14],[74.5,83.74],[84.9,86.38],[87.32,97.48],[98.44,106.38],[108.14,114.46],[115.54,117.78],[118.66,123.04]]}},{title:"まんじゅう、怖い",titleTokens:["まんじゅう、",{text:"怖",reading:"こわ"},"い"],printedPages:[96],track:"202406121718177082",audioId:"y4l07-reading-narration-v1",duration:112.2234375,listening:{title:"楽しみにしてます・遠慮させてください",titleTokens:[{text:"楽",reading:"たの"},"しみにしてます・",{text:"遠慮",reading:"えんりょ"},"させてください"],goal:"誘いを受ける、丁寧に断る",track:"202406121718176991",trackLabel:"MP3 27",publicListening:"https://japanese-study-sync-readers.web.app/lesson-07-listening.json"},paragraphAudio:{textHash:"7b4c4bcffa8c9d87a839acc486658cae48407a25e511a6c27e1ca88016720d55",ranges:[[7.64,20.28],[21.34,28.38],[29.28,33.04],[33.38,34.2],[34.84,37.1],[37.56,40.58],[41.14,43.04],[43.6,48.38],[48.38,52.96],[54.6,57.62],[57.9,61.56],[61.82,68.22],[68.22,75.14],[76.08,78.56],[79.32,81.62],[82.98,86.22],[87.3,91.62],[92.28,96],[97.8,102.14],[103.52,106.4]],sentenceHash:"cc514f0572f6a783ef7bc3fd679d035b7be5c7ace5f47b8f7947d296a217189f",sentences:[[7.64,10.84],[11.84,15.52],[15.92,20.28],[21.34,24.8],[25.1,28.38],[29.28,33.04],[33.38,34.2],[34.84,35.66],[35.66,37.1],[37.56,40.58],[41.14,43.04],[43.6,45.46],[46.54,48.38],[48.38,52.96],[54.6,55.46],[55.46,57.62],[57.9,59.38],[59.7,61.56],[61.82,64.2],[64.72,65.64],[65.86,68.22],[68.22,75.14],[76.08,78.56],[79.32,80.74],[81,81.62],[82.98,86.22],[87.3,88.62],[88.62,91.62],[92.28,92.82],[92.88,93.34],[93.48,96],[97.8,102.14],[103.52,106.4]]}},{title:"科学者ってどう見える？",titleTokens:[{text:"科学者",reading:"かがくしゃ"},"ってどう",{text:"見",reading:"み"},"える？"],printedPages:[110],track:"202406121718177430",audioId:"y4l08-reading-narration-v1",duration:113.5701875,listening:{title:"迷子になっちゃったんです",titleTokens:[{text:"迷子",reading:"まいご"},"になっちゃったんです"],goal:"人の外見や特徴を説明する",track:"202406121718177333",trackLabel:"MP3 31",publicListening:"https://japanese-study-sync-readers.web.app/lesson-08-listening.json"},paragraphAudio:{textHash:"a9ea8f325b68be6eaba16f4be365a80a99c55f18af24d5eabf04b7cf177ca62c",ranges:[[7.9,21.62],[23.68,45.78],[47.64,57.62],[58.78,78.86],[80.84,107.66]],sentenceHash:"187e894d1b5bd7c75a13f4e1a611f0d4167530e4f03c5a4c6134085a2e6cce7f",sentences:[[7.9,12],[13.38,21.62],[23.68,27.88],[29.68,34.62],[35.54,45.78],[47.64,57.62],[58.78,63.06],[63.98,78.86],[80.84,95.12],[96.16,107.66]]}},{title:"カラオケ",titleTokens:["カラオケ"],printedPages:[124],track:"202406121718177750",audioId:"y4-intermediate-1-l09-narration-v1",duration:121.6971875,listening:{title:"どこが違うんですか",titleTokens:["どこが",{text:"違",reading:"ちが"},"うんですか"],goal:"商品の違いを聞き、希望を伝えて選ぶ",track:"202406121718177676",trackLabel:"MP3 35",publicListening:"https://japanese-study-sync-readers.web.app/lesson-09-listening.json"},paragraphAudio:{textHash:"89bc32c7bca2dbf1642d476dea978efd77c4e045d57b66ba5fb7f34e9d547600",ranges:[[6.5,12.56],[13.86,33.9],[35.12,69.06],[70.58,85.06],[86.58,115.8]],sentenceHash:"4a930fede5ffcece2dfe8fe7134d8f59f1fec31c33f36bfabed5e9d268297ee9",sentences:[[6.5,12.56],[13.86,22.12],[22.92,31.4],[31.8,33.9],[35.12,40.4],[41.5,48.18],[48.28,54.62],[54.62,67.48],[67.48,69.06],[70.58,73.88],[74.78,80.28],[81.36,85.06],[86.58,92.08],[93.1,100.44],[101.22,103.84],[104.7,108.74],[109.82,115.8]]}},{title:"記憶型と注意型",titleTokens:[{text:"記憶型",reading:"きおくがた"},"と",{text:"注意型",reading:"ちゅういがた"}],printedPages:[138],track:"202406121718178242",audioId:"y4-intermediate-1-l10-narration-v1",duration:153.833625,listening:{title:"そんなはずはありません",titleTokens:["そんなはずはありません"],goal:"誤解を解く、弁解する",track:"202406121718178093",trackLabel:"MP3 39",publicListening:"https://japanese-study-sync-readers.web.app/lesson-10-listening.json"},paragraphAudio:{textHash:"ef330f0ed2d5a0493411a0dc2a5b6c683a6a2c4d40a38eceac181ad5412148d0",ranges:[[8.26,56.72],[58.52,77.94],[79.5,106.16],[106.16,124.6],[126.44,147.96]],sentenceHash:"9054d2154c3ebd5eccfc154ee4e1afadc897735b70da6c857a766d430118a0c0",sentences:[[8.26,12.16],[13.26,19.56],[20.32,23.08],[24.66,32.84],[34.14,43.92],[45.38,49.36],[50.74,52.8],[52.8,56.72],[58.52,69.66],[70.98,77.94],[79.5,84.64],[84.64,95.46],[95.46,106.16],[106.16,115.92],[115.92,124.6],[126.44,133.12],[134.14,137.9],[137.9,147.96]]}},{title:"白川郷の黄金伝説",titleTokens:[{text:"白川郷",reading:"しらかわごう"},"の",{text:"黄金伝説",reading:"おうごんでんせつ"}],printedPages:[152],track:"202406121718178584",audioId:"y4-intermediate-1-l11-narration-v1",duration:172.5024375,listening:{title:"お勧めのところ、ありませんか",titleTokens:["お",{text:"勧",reading:"すす"},"めのところ、ありませんか"],goal:"アドバイスを求める、提案する",track:"202406121718178521",trackLabel:"MP3 44",publicListening:"https://japanese-study-sync-readers.web.app/lesson-11-listening.json"},paragraphAudio:{textHash:"09ccc5bbfa5833162853bced3949c497c85e320241d79d46a642dc158f8cb92c",ranges:[[8.88,14.26],[15.5,31.58],[33.12,59.92],[61.56,85.36],[86.82,100.04],[102.08,126.18],[127.36,144.12],[145.92,166.66]],sentenceHash:"fb6dd24ba784afc558e0fc704f7683d107f45e97076f66512a0f13a2c711a6f2",sentences:[[8.88,14.26],[15.5,21],[22.38,31.58],[33.12,36.06],[37.38,41.86],[42.2,47.14],[48.28,52.96],[53.92,59.92],[61.56,71.1],[72.74,78.5],[79.78,85.36],[86.82,94.3],[94.3,100.04],[102.08,108.4],[109.58,114.34],[115.56,126.18],[127.36,133.08],[135.06,139.96],[140.96,144.12],[145.92,153.32],[154.82,156.96],[156.96,161.56],[163.42,166.66]]}},{title:"【座談会】日本で暮らす",titleTokens:["【",{text:"座談会",reading:"ざだんかい"},"】",{text:"日本",reading:"にほん"},"で",{text:"暮",reading:"く"},"らす"],printedPages:[166,167],track:"202406121718178942",audioId:"y4-intermediate-1-l12-narration-v1",duration:187.73475,listening:{title:"ご迷惑をかけてすみませんでした",titleTokens:["ご",{text:"迷惑",reading:"めいわく"},"をかけてすみませんでした"],goal:"苦情を受け、丁寧に謝って解決策を伝える",track:"202406121718178854",trackLabel:"MP3 49",publicListening:"https://japanese-study-sync-readers.web.app/lesson-12-listening.json"},paragraphAudio:{textHash:"e1ce08c8372a44b7afc0fe8bdd5b2183e12d026a2c8bd12b00cab657812bedb1",ranges:[null,[12.44,23.36],[25.1,40.2],null,[42.5,45.92],[47.76,50.1],[50.46,85.78],[86.22,96.96],[97.84,110.74],[111.36,112.7],[113.3,121.34],[121.92,128.44],[129.02,150.56],[150.94,154.9],[155.88,165.28],[165.82,175.26],[175.8,181.66]],sentenceHash:"8c1afac82eae81f0645790fe604e7ad13efe344e3d7e307f6fbb6f5b7aa51968",sentences:[null,[12.44,23.36],[25.1,29.68],[30.44,35.92],[36.92,40.2],null,[42.5,45.92],[47.76,50.1],[50.46,51.76],[52.36,54.76],[55.34,64.34],[64.34,77.5],[78.06,82],[82.76,85.78],[86.22,88.62],[89.04,91.88],[92.28,94.02],[94.5,96.96],[97.84,101.16],[102.02,110.74],[111.36,112.7],[113.3,121.34],[121.92,128.44],[129.02,132.96],[133.32,136.72],[137.16,140.48],[141.34,150.56],[150.94,154.9],[155.88,158.5],[159.22,165.28],[165.82,166.48],[167.16,169.22],[169.9,175.26],[175.8,176.6],[176.6,177.26],[177.76,181.66]]}}],pt=dr.map((e,t)=>{let{title:a,titleTokens:n,printedPages:r,publicReader:s,sharedListening:i,track:l,audioId:b,duration:u,paragraphAudio:E,listening:x}=e,L=5+t,m=an(L);return{key:m,year:4,course:"中級 I",lesson:L,title:a,titleTokens:n,pages:r.map((j,y)=>{let S=11+y;return{page:S,printedPage:j,assetId:`${m}-p-${S}`}}),recording:{url:`https://ttrw.jp/static/sound/sound${l}.mp3`,track:l,audioId:b,duration:u,paragraphAudio:E},listening:x?{...x,url:`https://ttrw.jp/static/sound/sound${x.track}.mp3`}:void 0,publicReader:s,sharedListening:!!i,extension:`./data/reading/${m}.json`,previousKey:an(L-1),nextKey:t+1<dr.length?an(L+1):void 0}}),ci=new Map(pt.map(e=>[e.key,e]));function ot(e){return ci.get(e)}function $t(e){let t=ot(e?.key);return!!(t&&(e.module==="reading"||t.sharedListening&&e.module==="listening"))}var el=pt.filter(e=>e.publicReader).map(e=>({url:e.publicReader,sourcePageIds:e.pages.map(t=>t.assetId)}));var Qe={vocabulary:"生字",grammar:"文法",reading:"閱讀",listening:"聽力",exercises:"練習"},di={"初級 I":"beginner-1","初級 II":"beginner-2","中級 I":"intermediate-1"};function tt(e){return`y${e.schoolYear}-${di[e.book]}-l${String(e.lesson).padStart(2,"0")}`}function at(e,t){return e?`#/courses?year=${e}${t?`&lesson=${encodeURIComponent(t)}`:""}`:"#/courses"}function we(e,t,a){return`#/lesson/${e}/${t}${a?`?item=${encodeURIComponent(a)}`:""}`}function ur(e){return we(tt(e),e.type==="vocabulary"?"vocabulary":"grammar",e.id)}function mt(e){let[t,a]=(e.replace(/^#/,"")||"/courses").split("?"),n=new URLSearchParams(a);if(["/courses","/remedial","/review","/library","/conjugation"].includes(t)){let i={view:t.slice(1)};return t==="/courses"&&/^[1-4]$/.test(n.get("year"))&&(i.year=Number(n.get("year")),n.has("lesson")&&(i.lesson=n.get("lesson"))),t==="/library"&&n.get("search")==="1"&&(i.focusSearch=!0),i}let r=/^\/lesson\/(y[1-4]-(?:beginner-[12]|intermediate-1)-l\d{2})\/(vocabulary|grammar|reading|listening|exercises)$/.exec(t);if(!r)return{view:"missing"};let s=n.get("mode");return{view:"lesson",key:r[1],module:r[2],itemId:n.get("item"),...s?{mode:s}:{}}}function ui(e){let t=ot(e);return t?{reading:{pages:t.pages,requiresAccount:!t.publicReader},listening:{url:t.recording.url,shared:t.sharedListening,dedicated:!!t.listening}}:{}}function nn(e,t,a={}){let n=[1,2,3,4].flatMap(s=>ia(e.lessons.filter(i=>i.schoolYear===s),s)),r=new Map;for(let s of t){let l=`${tt(s)}/${s.type}`;r.set(l,(r.get(l)||0)+1)}return n.map(s=>{let i=tt(s),l=a?.[i]||{},b=ui(i),u=Object.fromEntries(Object.keys(Qe).map(E=>{let x=["reading","listening"].includes(E)?l[E]:null,L=E==="vocabulary"||E==="grammar",m=L?r.get(`${i}/${E}`)||0:x?.pages?.length||0,j=m>0||!!(x?.assetId||x?.audioId),y=j&&x?.review==="verified"?"verified":j?"unverified":"missing",S=x?.evidence||(L&&j?"沿用學校 PDF 的遷移資料。":""),R=!!(s.reading&&(E==="reading"||E==="listening"&&!b.listening?.shared&&!b.listening?.dedicated));return[E,{...x,count:m,available:j||!!b[E]||R,review:y,evidence:S,online:b[E],practice:R}]}));return{...s,key:i,modules:u,local:l}})}var Vt=e=>e.review==="missing"&&e.practice?"practice":e.review==="missing"&&e.online?"online":e.review,oa=e=>({verified:"已核對",unverified:"未核對",practice:"原創練習",online:e.online?.requiresAccount?"登入閱讀":"線上可用",missing:"未有資料"})[Vt(e)];function pr(e){return pt.some(t=>t.pages.some(a=>a.assetId===e))}function Ht(e,t){if(e?.sourcePageId!==t.assetId||!Array.isArray(e.blocks)||!e.blocks.length)return null;let a=new Set;for(let n of e.blocks){if(typeof n?.id!="string"||!/^[a-z0-9-]+$/.test(n.id)||a.has(n.id)||typeof n.text!="string"||!n.text.trim()||n.speaker!==void 0&&typeof n.speaker!="string")return null;a.add(n.id)}return e.blocks}var pi=["all","incorrect","correct","bookmarked"];function nt(e){return e?.id?String(e.id):[e?.schoolYear,e?.book,e?.lesson,e?.type,e?.kana||e?.pattern||e?.kanji].map(t=>String(t??"")).join("::")}function xt(e){let t=e&&typeof e=="object"&&!Array.isArray(e)&&e.cards&&typeof e.cards=="object"&&!Array.isArray(e.cards)?e.cards:{},a={};for(let[n,r]of Object.entries(t)){if(!r||typeof r!="object"||Array.isArray(r))continue;let s=["correct","incorrect"].includes(r.status)?r.status:null,i=r.bookmarked===!0;(s||i||typeof r.lastReviewed=="string")&&(a[n]={...s?{status:s}:{},...i?{bookmarked:!0}:{},...typeof r.lastReviewed=="string"?{lastReviewed:r.lastReviewed}:{}})}return{version:1,cards:a}}function Zt(e,t){return e.cards[nt(t)]||{}}function gr(e,t,a,n=new Date().toISOString()){if(!["correct","incorrect"].includes(a))throw new Error("Review status must be correct or incorrect");let r=nt(t),s=Zt(e,t);return{version:1,cards:{...e.cards,[r]:{...s,status:a,lastReviewed:n}}}}function fr(e,t,a=new Date().toISOString()){let n=nt(t),r=Zt(e,t),s=!r.bookmarked,i={...r,...s?{bookmarked:!0}:{},lastReviewed:a};return s||delete i.bookmarked,{version:1,cards:{...e.cards,[n]:i}}}function rn(e,t,a="all"){return pi.includes(a)?e.filter(n=>{let r=Zt(t,n);return a==="all"?!0:a==="bookmarked"?r.bookmarked===!0:r.status===a}):[...e]}function sn(e,t){return e.reduce((a,n)=>{let r=Zt(t,n);return a.all++,r.status==="incorrect"&&a.incorrect++,r.status==="correct"&&a.correct++,r.bookmarked&&a.bookmarked++,a},{all:0,incorrect:0,correct:0,bookmarked:0})}function yr(e,t,a=new Date().toISOString()){let n=new Set(t.map(nt)),r={};for(let[s,i]of Object.entries(e.cards)){if(!n.has(s)){r[s]=i;continue}r[s]={...i.bookmarked?{bookmarked:!0}:{},lastReviewed:a}}return{version:1,cards:r}}function on(e,t=Math.random){let a=[...e];for(let n=a.length-1;n>0;n--){let r=Math.floor(t()*(n+1));[a[n],a[r]]=[a[r],a[n]]}return a.length>1&&a.every((n,r)=>nt(n)===nt(e[r]))&&([a[0],a[1]]=[a[1],a[0]]),a}function ln(e,t="sequential",a=Math.random){return t==="random"?on(e,a):[...e]}var un="jp-study-remedial-v1",gt=e=>String(e??"").normalize("NFKC").replace(/\s+/g," ").trim(),rt=e=>gt(e).replace(/ /g,""),cn=e=>e&&typeof e=="object"&&!Array.isArray(e)?Object.entries(e):[],Ea=e=>typeof e=="string"&&/^[a-z0-9-]+$/i.test(e);function Aa(e){return/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(e?.ja??"")&&/[。?!]$/.test(gt(e.ja))&&new RegExp("\\p{Script=Han}","u").test(e?.zh??"")}var gi=[["y1-l01-g003","わたしは教師じゃありません。","じゃありません","でした","です","でしょう","否定自己的職業時用「じゃありません」。"],["y1-l15-g002","教室に入ってもいいです。","って","った","る","らない","許可的句型用て形。「入る」變成「入って」。"],["y1-l19-g002","スキーをしたことがあります。","した","する","して","します","談過往經驗，用動詞た形＋ことがあります。"],["y2-l25-g001","雨が降ったら、出かけません。","降ったら","降りますら","降るら","降ってら","假設條件用た形＋ら。「降る」變成「降ったら」。"],["y2-l25-g003","雨が降っても、釣りに行きます。","降っても","降りも","降るも","降ったも","讓步用て形＋も，表示即使下雨仍會去釣魚。"],["y2-l29-g004","どこかで財布を落としてしまいました。","落として","落ちて","落とした","落とす","「財布を」接他動詞「落とす」，用て形接しまいました。"],["y2-l30-g001","カレンダーに今月の予定が書いてあります。","書いて","書く","書き","書いた","他動詞て形＋あります，表示有意做過的動作留下的狀態。"],["y2-l32-g001","毎日運動したほうがいいです。","した","して","します","しよう","正面建議用た形＋ほうがいいです。"],["y2-l35-g002","このひもを引けば、カーテンが閉まります。","引けば","引くば","引きば","引いてば","「引く」的條件形是「引けば」。"],["y2-l39-g001","地震のニュースを聞いて、びっくりしました。","聞いて","聞くて","聞きて","聞いたて","「聞く」的て形是「聞いて」，後句表示自然產生的感受。"],["y2-l40-g002","田中さんは今うちにいるかどうか、わかりません。","かどうか","だかどうか","のどうか","かどうだ","沒有疑問詞的間接疑問句，可用普通形＋かどうか。"],["y3-l43-g001","今にも雨が降りそうです。","降り","降って","降ると","降ったと","從眼前狀況推測快要下雨，用「降ります」去ます再加そうです。"],["y3-l48-g004","ちょっとこのパソコンを使わせていただけませんか。","使わせて","使わせた","使わさせて","使わせる","請求准許自己使用，用使役て形「使わせて」接いただけませんか。"],["y3-l49-g002","先生はもう帰られました。","帰られました","帰りられました","帰らせました","帰りされました","老師是動作的主體，這裡用尊敬語「帰られました」。"],["y3-l50-g001","先生にはもうお話ししました。","お話ししました","ご話ししました","お話しになりました","お話すしました","自己向老師說話，用謙譲語「お＋話し＋します」。"],["y3-l50-g001","私ができるだけ早くご連絡します。","ご連絡します","ご連絡になります","連絡なさいます","お連絡します","自己向對方聯絡，謙譲語用「ご連絡します」。"],["y3-l50-g002","私はミラーと申します。","申します","おっしゃいます","召し上がります","いらっしゃいます","自我介紹用「言います」的謙譲語Ⅱ「申します」。"]],la=e=>rt(e.ja).replace(/^\d+\)/,""),dn=e=>[...e.examples||[],...(e.subpatterns||[]).flatMap(dn),...(e.children||[]).flatMap(dn)];function br(e){let t=2166136261;for(let a of e)t=Math.imul(t^a.codePointAt(0),16777619);return(t>>>0).toString(36)}function fi(e){return!!(e?.id&&e.lessonKey&&e.sourceId&&e.exampleSourceId&&e.explanationZh&&(e.evidenceType==="word"?e.module==="vocabulary"&&e.exampleSourceId===e.sourceId&&gt(e.example?.ja)&&gt(e.example?.zh):Aa(e.example))&&e.options?.length>=3&&new Set(e.options.map(t=>gt(t.text))).size===e.options.length&&e.options.filter(t=>t.id===e.answerId).length===1)}function ca(e,t){let a=new Map;for(let n of[e,...t])gt(n)&&!a.has(gt(n))&&a.set(gt(n),n);return[...a.values()].slice(0,4).map((n,r)=>({id:`o${r}`,text:n}))}function mr(e,t){let a=[];for(let n of e){let m=function(y,S,{id:R,prompt:ee,options:H,explanationZh:C}){let re={id:R,lessonKey:n.key,schoolYear:n.schoolYear,sourceId:y.id,exampleSourceId:S.source.id,exampleModule:S.source.type,module:y.type,contentSource:"ai_derived",prompt:ee,options:H,answerId:"o0",explanationZh:S.ja.includes("×")?"例句中的 × 是錯誤示範，請對照正確說法。"+C:C,evidenceType:S.word?"word":"sentence",example:{ja:S.ja,zh:S.zh}};if(!fi(re))return;let M=[...R].reduce((F,Q)=>F+Q.charCodeAt(0),0)%H.length;re.options=[...H.slice(M),...H.slice(0,M)],a.push(re)},r=t.filter(y=>tt(y)===n.key),s=r.filter(y=>y.type==="vocabulary"&&y.meaningZh&&(y.kanji||y.kana)),i=r.filter(y=>y.type==="grammar"),l=r.flatMap(y=>(y.examples??[]).map(S=>({...S,source:y}))),b=n.book.startsWith("初級"),u=l.length,E=new Set(l.map(la));for(let y of b?i:[])for(let S of dn(y))!Aa(S)||E.has(la(S))||S.ja.includes("×")||(E.add(la(S)),l.push({...S,source:y}));let x=l.filter(Aa),L=a.length;for(let y of s){let S=y.kanji||y.kana,R=gt(y.meaningZh),ee=s.filter(M=>gt(M.meaningZh)===R),H=s.filter(M=>rt(M.kanji||M.kana)===rt(S));if(ee.length!==1||H.length!==1||!b&&!x.some(M=>M.source===y||rt(M.ja).includes(rt(S))))continue;let C=rt(S)===rt(R)&&y.kana?y.kana:S,re=x.find(M=>M.source===y&&!M.ja.includes("×"))||y.id==="y2-l30-v040"&&x.find(M=>M.source.id==="y2-l30-g004"&&M.ja==="雨がまだ降っています。")||{word:!0,source:y,ja:S,zh:y.meaningZh};m(y,re,{id:`original-v1-${y.id}`,prompt:`「${C}」在本課詞彙表中的中文意思是甚麼？`,options:ca(y.meaningZh,s.slice(s.indexOf(y)+1).concat(s).map(M=>M.meaningZh)),explanationZh:`本課詞彙表把「${S}」列作「${y.meaningZh}」。`+(y.kana&&y.kana!==S?`讀作「${y.kana}」。`:"")+(y.id==="y2-l30-v040"?"例句是肯定句，意思是雨還在下。":"")})}for(let[y,S]of l.entries()){if(!Aa(S))continue;let R=S.source;x.filter(ee=>rt(ee.ja)===rt(S.ja)).length!==1||x.filter(ee=>rt(ee.zh)===rt(S.zh)).length!==1||m(R,S,{id:y<u?`original-example-v1-${R.id}-${y}`:`nested-v1-${R.id}-${br(la(S))}`,prompt:`依本課例句${S.ja.includes("×")?"（× 為錯誤示範，只看正確說法）":""}，「${S.ja}」的中文意思是甚麼？`,options:ca(S.zh,x.map(ee=>ee.zh)),explanationZh:R.explanationZh||`本課用這句示範「${R.pattern||R.kanji||R.kana}」。${R.meaningZh??""}請對照日文和教材譯文。`})}for(let y of i){if(!y.meaningZh||i.filter(R=>gt(R.pattern)===gt(y.pattern)).length!==1)continue;let S=x.find(R=>R.source===y&&!R.ja.includes("×"))||x.find(R=>R.source===y);S&&m(y,S,{id:`original-v1-${y.id}`,prompt:`依本課文法說明，「${y.pattern}」應配對哪個意思或用法？`,options:ca(y.meaningZh,i.map(R=>R.meaningZh)),explanationZh:y.explanationZh||`本課將此句型用於「${y.meaningZh}」。請對照下方例句。`})}if(!b)continue;for(let[y,S,R,ee,H,C,re]of gi){let M=x.find(F=>F.source.id===y&&la(F)===rt(S));M&&m(M.source,M,{id:`cloze-v1-${y}-${br(S)}`,prompt:`依教材原句填空。${S.replace(R,"（　）")}
${M.zh}`,options:ca(R,[ee,H,C]),explanationZh:re})}let j=s.filter(y=>new RegExp("\\p{Script=Han}","u").test(y.kanji||"")&&/^[\p{Script=Hiragana}ー]+$/u.test(rt(y.kana))&&s.filter(S=>rt(S.kanji)===rt(y.kanji)).length===1);for(let[y,S]of j.entries()){if(y>=5&&a.length-L>=50)break;let R=rt(S.kana);m(S,{source:S,word:!0,ja:S.kanji,zh:S.meaningZh},{id:`kana-v1-${S.id}`,prompt:`「${S.kanji}」${S.kanji===S.meaningZh?"":`（${S.meaningZh}）`}在本課怎樣讀？`,options:ca(R,j.slice(y+1).concat(j).map(ee=>rt(ee.kana))),explanationZh:`「${S.kanji}」讀作「${R}」。`})}}return a}function Ut(e){let t={version:1,wrong:{},correctedCards:{},session:null,completed:0};if(e?.version!==1)return t;t.wrong=Object.fromEntries(cn(e.wrong).filter(([s,i])=>Ea(s)&&i===!0)),t.correctedCards=Object.fromEntries(cn(e.correctedCards).filter(([s,i])=>Ea(s)&&typeof i=="string")),t.completed=Number.isSafeInteger(e.completed)&&e.completed>=0?e.completed:0;let a=e.session;if(!Array.isArray(a?.ids)||a.ids.length!==5||!a.ids.every(Ea)||new Set(a.ids).size!==5||!Number.isInteger(a.index)||a.index<0||a.index>5||a.index===5!=(a.finished===!0))return t;let n=a.ids.slice(0,a.index+1),r=Object.fromEntries(cn(a.answers).filter(([s,i])=>n.includes(s)&&/^o[0-3]$/.test(i?.answerId)&&typeof i.correct=="boolean"));return a.ids.slice(0,a.index).every(s=>Object.hasOwn(r,s))&&(t.session={ids:[...a.ids],index:a.index,answers:r,finished:a.index===5,lessonKey:Ea(a.lessonKey)?a.lessonKey:null,wrongOnly:a.wrongOnly===!0,supplementIds:Array.isArray(a.supplementIds)?a.supplementIds.filter(s=>a.ids.includes(s)):[]}),t}function yi(e,t){let a=on(e,t),r=[...new Set(a.map(i=>i.schoolYear))].map(i=>a.filter(l=>l.schoolYear===i)),s=[];for(let i=0;s.length<a.length;i++)for(let l of r)l[i]&&s.push(l[i]);return s}function hr(e,t,{lessonKey:a=null,wrongOnly:n=!1,reviewCards:r={},random:s=Math.random}={}){let i=Ut(e),l=t.filter(y=>!a||y.lessonKey===a);if(l.length<5)throw new Error("可核實的題目不足五題，暫不能開始。");let b=yi(l,s),u=n?b.filter(y=>i.wrong[y.id]):[];if(n){let y=new Set(u.map(S=>S.sourceId));for(let S of b){let R=S.sourceId,ee=r[R];ee?.status!=="incorrect"||y.has(R)||i.correctedCards[R]===(ee.lastReviewed||"")||(u.push(S),y.add(R))}}let E=new Set(u.map(y=>y.id)),x=new Set(i.session?.ids),L=b.filter(y=>!E.has(y.id)&&!x.has(y.id)),m=[...u].slice(0,5);if(a&&!n)for(let y of["grammar","vocabulary"]){let S=L.find(R=>R.module===y);S&&m.push(S)}let j=new Set(m.map(y=>y.example.ja));for(let y of[L,b])for(let S of y){if(m.length===5)break;m.includes(S)||y===L&&j.has(S.example.ja)||(m.push(S),j.add(S.example.ja))}return{...i,session:{ids:m.map(y=>y.id),index:0,answers:{},lessonKey:a,wrongOnly:n,supplementIds:n?m.filter(y=>!E.has(y.id)).map(y=>y.id):[],finished:!1}}}function vr(e,t,a,n={}){let r=Ut(e),s=r.session,i=s&&t.find(b=>b.id===s.ids[s.index]);if(!i||s.answers[i.id]||!i.options.some(b=>b.id===a))return r;let l=a===i.answerId;if(l){delete r.wrong[i.id];let b=n[i.sourceId];b?.status==="incorrect"&&(r.correctedCards[i.sourceId]=b.lastReviewed||"")}else r.wrong[i.id]=!0;return s.answers[i.id]={answerId:a,correct:l},r}function kr(e){let t=Ut(e),a=t.session;return!a||!a.answers[a.ids[a.index]]||(a.index++,a.finished=a.index===5,a.finished&&t.completed++),t}var o=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),$r={category:"分類",ko:"こ",so:"そ",a:"あ",do:"ど",counter:"量詞",question:"疑問詞",usage:"用法",notes:"注意",ja:"日文",zh:"中文",title:"標題",content:"內容",pattern:"句型",meaningZh:"中文意思",explanationZh:"解說",examples:"例句",headers:"欄目",rows:"內容",kind:"類別",scale:"程度",affirmative:"肯定",negative:"否定",table:"表格",sections:"分類",subpatterns:"相關句型",comparison:"比較",transformations:"變化",reference:"參考",section:"分類",from:"原形",to:"變化後",note:"注意",form:"詞形"};Object.assign($r,{explanation:"解說",reading:"讀音",group:"組別",masu:"ます形",te:"て形",example:"例子",exampleTe:"例子的て形",verbs:"動詞",illustrations:"圖例",children:"細項",number:"編號"});var gn=e=>$r[e]||e;function ct(e){if(e==null)return"";if(typeof e!="object")return o(e);if(Array.isArray(e)){if(!e.length)return"";if(e.every(t=>Array.isArray(t)))return pn([],e);if(e.every(t=>t&&typeof t=="object"&&!Array.isArray(t))&&!e.some(t=>t.headers||t.rows||t.table||t.sections)){let t=[...new Set(e.flatMap(a=>Object.keys(a)))];return pn(t.map(gn),e.map(a=>t.map(n=>a[n])))}return`<ul class="study-list">${e.map(t=>`<li>${ct(t)}</li>`).join("")}</ul>`}return Array.isArray(e.headers)&&Array.isArray(e.rows)?pn(e.headers,e.rows):`<dl class="study-fields">${Object.entries(e).map(([t,a])=>`<dt>${o(gn(t))}</dt><dd>${ct(a)}</dd>`).join("")}</dl>`}function pn(e,t){return`<div class="study-table-wrap" tabindex="0" aria-label="教材表格"><table>${e.length?`<thead><tr>${e.map(a=>`<th scope="col">${o(a)}</th>`).join("")}</tr></thead>`:""}<tbody>${t.map(a=>`<tr>${a.map(n=>`<td>${ct(n)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}function ht(e){let a=["notes","examples","table","subpatterns","comparison","transformations","reference","sections","content"].filter(i=>e[i]?.length||e[i]&&typeof e[i]=="object").map(i=>`<section><h3>${o(gn(i))}</h3>${ct(e[i])}</section>`).join(""),n=e.source?.filename?`<p class="source-note">來源：${o(e.source.filename)}${e.source.page?` · 第 ${o(e.source.page)} 頁`:""}</p>`:"",r=e.sourceText?`<details class="study-original"><summary>學校教材原文</summary><p>${o(e.sourceText)}</p></details>`:"",s=e.supplementary?`<section><h3>AI 補充說明</h3>${ct(Object.fromEntries(Object.entries(e.supplementary).filter(([i])=>i!=="contentSource")))}</section>`:"";return a||r||s?`<details class="library-details"><summary>查看完整內容</summary>${a}${r}${s}${n}</details>`:n}function wr(e){let t=["kana","kanji","title","meaningZh","pattern","explanationZh","sourceText","notes","supplementary","category","examples","table","subpatterns","comparison","transformations","reference","sections","content","book","schoolYear","lesson"],a=n=>n&&typeof n=="object"?Object.values(n).flatMap(a):[n??""];return t.flatMap(n=>a(e[n])).join(" ")}function fn(e){let t=history.state?.jpStudy;return t?.url===location.href&&t.view===e?t.position:null}function da(e,t){try{history.replaceState({...history.state,jpStudy:{url:location.href,view:e,position:t}},"")}catch{}}function yn(e,t=()=>localStorage){let a=()=>{let s=e();return`jp-study-recent-lessons-v1:${s?`account:${s}`:"guest"}`},n=()=>{try{let s=JSON.parse(t().getItem(a()));return Array.isArray(s)?s.filter(i=>i&&typeof i.key=="string").slice(0,5):[]}catch{return[]}};function r(s){let i=[s,...n().filter(l=>l.key!==s.key)].slice(0,5);try{t().setItem(a(),JSON.stringify(i))}catch{}}return{read:n,remember:r}}var Sr="jp-study-reader-furigana-v1",bi=/^[a-z0-9-]{1,80}$/,mi=/^[ぁ-ゖァ-ヺー]+$/u,hi=new RegExp("\\p{Script=Han}","u");function Et(e){return e.normalize("NFD").replace(/[ァ-ヶ]/gu,t=>String.fromCharCode(t.charCodeAt(0)-96)).normalize("NFC")}function jr(e){if(!Array.isArray(e)||!e.length)return null;let t="";for(let a of e)if(typeof a=="string"&&a.length)t+=a;else if(typeof a?.text=="string"&&hi.test(a.text)&&!/\s/.test(a.text)&&typeof a.reading=="string"&&mi.test(a.reading))t+=a.text;else return null;return t}function Gt(e,t,a){if(e?.version!==1||typeof e.sourcePageId!="string"||e.sourcePageId!==t?.assetId||!Array.isArray(e.blocks)||!Array.isArray(a)||!a.length||e.blocks.length!==a.length)return null;let n=new Set,r=[];for(let[s,i]of a.entries()){let l=e.blocks[s];if(l?.blockId!==i.id||!Array.isArray(l.sentences)||!l.sentences.length||l.speakerTokens!==void 0&&(!i.speaker||jr(l.speakerTokens)!==i.speaker))return null;let b="";for(let u of l.sentences){if(typeof u?.id!="string"||!bi.test(u.id)||n.has(u.id))return null;let E=jr(u.tokens);if(!E?.trim())return null;n.add(u.id),b+=E}if(b!==i.text)return null;r.push({...i,speakerTokens:l.speakerTokens,sentences:l.sentences})}return{version:1,sourcePageId:e.sourcePageId,blocks:r}}function xr(e,t,a){let n=e.ownerDocument,r=n.createDocumentFragment();for(let s of t){let i=n.createElement("div");if(i.className="reader-block",i.dataset.blockId=s.id,s.speaker){let b=n.createElement("b");s.speakerTokens&&a?a(b,s.speakerTokens):b.textContent=s.speaker,i.append(b)}let l=n.createElement("p");if(a&&s.sentences)for(let b of s.sentences){let u=n.createElement("span");u.className="reader-sentence",u.dataset.sentenceId=b.id,a(u,b.tokens),l.append(u)}else l.textContent=s.text;i.append(l),r.append(i)}e.replaceChildren(r)}function Ta(e,t){e.querySelector(".reader-annotation-controls")?.remove();let a=e.querySelector(".reader-body");delete a.dataset.furiganaMode,xr(a,t)}function La(e,t,{storage:a,toggle:n,onFuriganaChange:r,signal:s}={}){let i=e.ownerDocument,l=e.querySelector(".reader-body");e.querySelector(".reader-annotation-controls")?.remove();let b=!!n;if(!b){let L=i.createElement("div");L.className="reader-annotation-controls";let m=i.createElement("div");m.className="reader-controls reader-furigana-controls",m.setAttribute("role","group"),m.setAttribute("aria-label","假名註音"),n=i.createElement("button"),n.type="button",m.append(n),L.append(m),l.before(L)}let u=!0;try{a===void 0&&(a=i.defaultView.localStorage),u=a?.getItem(Sr)!=="hide"}catch{}let E=[...e.querySelectorAll(".official-reader-title rt")];xr(l,t.blocks,(L,m)=>{for(let j of m){if(typeof j=="string"){L.append(j);continue}let y=i.createElement("ruby"),S=i.createElement("rt");y.append(j.text,S),L.append(y),S.textContent=Et(j.reading),E.push(S)}});let x=()=>{l.dataset.furiganaMode=u?"show":"hide",b?n.setAttribute("aria-pressed",String(u)):n.textContent=u?"隱藏平假名":"顯示平假名";for(let L of E)L.hidden=!u;r?.(u)};n.addEventListener("click",()=>{u=!u,x();try{a?.setItem(Sr,u?"show":"hide")}catch{}},{signal:s}),x()}async function bn(e,t,a){if(t?.length!==e.length||!globalThis.crypto?.subtle)return[];let n=new TextEncoder().encode(JSON.stringify(e.map(i=>i.text.normalize("NFC").trim()))),r=await crypto.subtle.digest("SHA-256",n);return Array.from(new Uint8Array(r),i=>i.toString(16).padStart(2,"0")).join("")!==a?[]:t.flatMap((i,l)=>Array.isArray(i)&&i.length===2?[{id:e[l].id,start:i[0],end:i[1]}]:[])}function Er(e,t){let a=t.blocks.flatMap(n=>n.sentences.map(r=>({id:r.id,text:r.tokens.map(s=>typeof s=="string"?s:s.text).join("")})));return bn(a,e.sentences,e.sentenceHash)}var It=e=>typeof e=="string"&&/^y4-intermediate-1-l(?:0[5-9]|1[0-2])$/.test(e),Ar="jp-study-intermediate-reader-text-size-v1",mn="jp-study-theme",Jt=["①","②","③","④","⑤","⑥","⑦","⑧","⑨","⑩","⑪","⑫","⑬","⑭","⑮","⑯","⑰","⑱","⑲","⑳"],vi='<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 10.5 12 2.5l9.5 8M5 8.5V20a1 1 0 0 0 1 1h3.5v-7h5v7H18a1 1 0 0 0 1-1V8.5"/></svg>',Ia='<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',hn='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';function Bt(e=1.15){try{let t=Number(localStorage.getItem(Ar)??localStorage.getItem("jp-study-lesson5-text-size-v1"));return t>=.95&&t<=1.9?t:e}catch{return e}}function ki(e){try{localStorage.setItem(Ar,String(e))}catch{}}function $i(){try{let e=localStorage.getItem(mn);if(e==="light"||e==="dark")return e}catch{}return"auto"}function wi(e){let t=e==="light"||e==="dark"?e:window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t;try{e==="auto"?localStorage.removeItem(mn):localStorage.setItem(mn,e)}catch{}let a=document.getElementById("theme-icon");a&&(a.textContent=t==="dark"?"☀":"☾")}function Wt(e,t,{includeSourcesAction:a=!1}={}){let{key:n,year:r,course:s,lesson:i,title:l}=e,b=pt.filter(u=>u.year===r);return`<header class="jpy5-study-header" data-jpy5-header${t==="reading"?" data-reader-only":""}>
    <div class="jpy5-study-top">
      <a class="jpy5-home-link" href="#/courses" aria-label="返回首頁" title="返回首頁">${vi}</a>
      <details class="jpy5-lesson-picker" data-jpy5-disclosure>
        <summary aria-label="第 ${i} 課 ${o(l)}，切換課次">
          <span class="jpy5-lesson-num">第 ${i} 課</span>
          <span class="jpy5-current-title" lang="ja">${o(l)}</span>
        </summary>
        <nav class="jpy5-popover jpy5-lesson-menu" aria-label="切換課次">
          <a class="jpy5-hub-link" href="${at(r,n)}">第 ${r} 學年 · ${o(s)} 課程目錄</a>
          ${b.map(u=>`<a href="${we(u.key,t)}"${u.key===n?' aria-current="page"':""}>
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
              <a href="${at(r,n)}">課程</a>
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
        ${Object.entries(Qe).map(([u,E])=>`<a href="${we(n,u)}"${u===t?' class="active" aria-current="page"':""}>${E}</a>`).join("")}
      </div>
    </nav>
  </header>`}function Si(e,t){let a=()=>[...e.querySelectorAll("details[data-jpy5-disclosure]")];e.addEventListener("toggle",r=>{let s=r.target;if(!(!(s instanceof HTMLDetailsElement)||!s.hasAttribute("data-jpy5-disclosure")||!s.open))for(let i of a())i!==s&&i.open&&(i.open=!1)},{capture:!0,signal:t});let n=e.ownerDocument;n.addEventListener("pointerdown",r=>{if(!(r.target instanceof Element&&r.target.closest("dialog[open]")))for(let s of a())s.open&&!s.contains(r.target)&&(s.open=!1)},{signal:t}),n.addEventListener("keydown",r=>{if(r.defaultPrevented||r.key!=="Escape"||n.querySelector("dialog[open]"))return;let s=a().find(i=>i.open);s&&(r.preventDefault(),s.open=!1,s.querySelector("summary")?.focus({preventScroll:!0}))},{signal:t})}function qt(e,{signal:t,initialSize:a=Bt(1.15),onSizeChange:n,onOpenTools:r,onOpenSources:s}={}){Si(e,t);let i=a,l=e.querySelector("[data-reader-smaller]"),b=e.querySelector("[data-reader-larger]"),u=[...e.querySelectorAll("[data-jpy5-size-preset]")],E=e.querySelector("[data-jpy5-theme-select]"),x=e.querySelector("[data-intermediate-tools]"),L=e.querySelector("[data-jpy5-open-sources]");function m(j,y=!1){i=Math.min(1.8,Math.max(.95,Math.round(j*100)/100)),e.style.setProperty("--intermediate-text-size",`${i}rem`),e.style.setProperty("--jpy5-font-size",`${i}rem`);let S=Math.round(i/1.15*1e3)/1e3;e.style.setProperty("--jpy5-scale",String(S)),l&&(l.disabled=i<=.96),b&&(b.disabled=i>=1.79);for(let R of u){let ee=Number(R.dataset.jpy5SizePreset),H=Math.abs(i-ee)<=.06;R.setAttribute("aria-pressed",String(H))}y&&ki(i),n?.(i)}l?.addEventListener("click",()=>m(i-.1,!0),{signal:t}),b?.addEventListener("click",()=>m(i+.1,!0),{signal:t});for(let j of u)j.addEventListener("click",()=>m(Number(j.dataset.jpy5SizePreset),!0),{signal:t});return E&&(E.value=$i(),E.addEventListener("change",()=>{wi(E.value)},{signal:t})),x?.addEventListener("click",()=>{let j=x.closest("details");j&&(j.open=!1),r?r():e.ownerDocument.querySelector("#tools-button")?.click()||e.ownerDocument.querySelector("#tools-dialog")?.showModal?.()},{signal:t}),L?.addEventListener("click",()=>{let j=L.closest("details");j&&(j.open=!1),s?.()},{signal:t}),m(i,!1),{getSize:()=>i,setSize:(j,y=!0)=>m(j,y),closeMenus:()=>{e.querySelectorAll("details[data-jpy5-disclosure][open]").forEach(j=>{j.open=!1})}}}function qa({host:e,sidebarMount:t,items:a,title:n="目錄",ariaLabel:r="本頁目錄",idPrefix:s="jpy5-toc",signal:i}){if(!e||!Array.isArray(a)||!a.length)return null;let l=e.ownerDocument,b=l.defaultView,u=b.matchMedia("(max-width: 680px)"),E=l.createElement("nav");E.className="jpy5-dir-sidebar",E.setAttribute("aria-label",r),E.innerHTML=`<h2 class="jpy5-dir-title">${o(n)}</h2><div class="jpy5-dir-links"></div>`;let x=E.querySelector(".jpy5-dir-links"),L=l.createElement("button");L.type="button",L.className="jpy5-toc-trigger",L.textContent="目錄",L.setAttribute("aria-haspopup","dialog"),L.setAttribute("aria-controls",`${s}-sheet`),L.setAttribute("aria-expanded","false");let m=l.createElement("dialog");m.id=`${s}-sheet`,m.className="jpy5-toc-sheet",m.setAttribute("aria-labelledby",`${s}-heading`),m.innerHTML=`<div class="jpy5-toc-head">
    <h2 id="${s}-heading">${o(n)}</h2>
    <button type="button" class="jpy5-toc-close" aria-label="關閉${o(n)}">×</button>
  </div>
  <nav class="jpy5-toc-list" aria-label="${o(r)}"></nav>`;let j=m.querySelector(".jpy5-toc-list"),y=[],S=[],R=null,ee=null;a.forEach((d,D)=>{if(d.group&&d.group!==ee){ee=d.group;let z=l.createElement("div");z.className="jpy5-dir-group-label",z.textContent=d.group,x.append(z);let A=l.createElement("div");A.className="jpy5-toc-group-label",A.textContent=d.group,j.append(A)}let X=d.badge??(Jt[D]||String(D+1)),O=l.createElement("a");O.href=`#${d.targetId}`,O.className="jpy5-dir-link",O.innerHTML=`<span class="jpy5-dir-num">${o(X)}</span><span class="jpy5-dir-text"${d.lang?` lang="${o(d.lang)}"`:""}>${o(d.label)}</span>${d.meta?`<small class="jpy5-dir-meta">${o(d.meta)}</small>`:""}`,O.addEventListener("click",z=>{z.preventDefault(),re(D)},{signal:i}),x.append(O),y.push(O);let v=l.createElement("a");v.href=`#${d.targetId}`,v.className="jpy5-toc-item",v.innerHTML=`<span class="jpy5-toc-num">${o(X)}</span><span class="jpy5-toc-text"${d.lang?` lang="${o(d.lang)}"`:""}>${o(d.label)}</span><span class="jpy5-toc-current">${d.meta?o(d.meta):"目前"}</span>`,v.addEventListener("click",z=>{z.preventDefault(),H(!1),re(D)},{signal:i}),j.append(v),S.push(v)}),t?t.before(E):e.prepend(E),e.append(L,m);function H(d=!0){m.open&&(m.close(),L.setAttribute("aria-expanded","false"),d&&L.focus({preventScroll:!0}))}function C(){if(m.open)return;Q(),m.showModal?.(),L.setAttribute("aria-expanded","true"),j.querySelector('[aria-current="location"]')?.scrollIntoView({block:"nearest"})}function re(d){let D=e.querySelector(`#${CSS.escape(a[d].targetId)}`)||l.getElementById(a[d].targetId);if(!D)return;D.focus?.({preventScroll:!0});let X=b.scrollY+D.getBoundingClientRect().top-16;b.scrollTo({top:Math.max(0,X),behavior:"auto"}),F(d)}let M=-1;function F(d){if(!(d<0||d>=a.length)){if(y.forEach((D,X)=>{X===d?D.setAttribute("aria-current","location"):D.removeAttribute("aria-current")}),S.forEach((D,X)=>{X===d?D.setAttribute("aria-current","location"):D.removeAttribute("aria-current")}),!u.matches&&M!==d&&y[d]){let D=E.getBoundingClientRect(),X=y[d].getBoundingClientRect();(X.top<D.top||X.bottom>D.bottom)&&(E.scrollTop+=X.top-D.top-(D.height-X.height)/2)}M=d}}function Q(){let d=0;a.forEach((D,X)=>{let O=e.querySelector(`#${CSS.escape(D.targetId)}`)||l.getElementById(D.targetId);O&&O.getBoundingClientRect().top<=72&&(d=X)}),b.scrollY+b.innerHeight>=l.documentElement.scrollHeight-4&&(d=a.length-1),F(d)}return L.addEventListener("click",()=>{m.open?H(!0):C()},{signal:i}),m.querySelector(".jpy5-toc-close")?.addEventListener("click",()=>H(!0),{signal:i}),m.addEventListener("click",d=>{d.target===m&&H(!0)},{signal:i}),m.addEventListener("close",()=>{L.setAttribute("aria-expanded","false")},{signal:i}),b.addEventListener("scroll",Q,{passive:!0,signal:i}),b.addEventListener("resize",Q,{passive:!0,signal:i}),b.requestAnimationFrame(Q),{updateActive:Q,closeSheet:H,dispose(){m.open&&m.close(),E.remove(),L.remove(),m.remove()}}}function Tr(e,t){let a=e.ownerDocument,n=a.createElement("dialog");n.className="jpy5-reader-preview",n.setAttribute("aria-labelledby","jpy5-preview-title"),n.innerHTML=`<div class="jpy5-preview-head">
    <h2 id="jpy5-preview-title">課文原文</h2>
    <div class="jpy5-preview-actions">
      <button type="button" class="jpy5-preview-furi" data-preview-furigana aria-pressed="true">假名</button>
      <button type="button" class="jpy5-preview-close" data-preview-close aria-label="關閉原文視窗">✕</button>
    </div>
  </div>
  <div class="jpy5-preview-body" data-preview-body lang="ja"></div>`,e.append(n);let r=n.querySelector("[data-preview-body]"),s=n.querySelector("[data-preview-furigana]"),i=n.querySelector("[data-preview-close]"),l=null,b=0;function u(x){n.dataset.furigana=x?"show":"hide",s.setAttribute("aria-pressed",String(x))}s.addEventListener("click",()=>{u(n.dataset.furigana==="hide")},{signal:t});function E(){n.open&&n.close()}return i.addEventListener("click",E,{signal:t}),n.addEventListener("click",x=>{x.target===n&&E()},{signal:t}),n.addEventListener("close",()=>{let x=a.defaultView;x&&Math.abs(x.scrollY-b)>2&&x.scrollTo({top:b,behavior:"instant"}),l?.isConnected&&l.focus({preventScroll:!0}),l=null},{signal:t}),{dialog:n,setFurigana:u,open({paragraphsHtml:x,targetParagraphIndex:L=null,furigana:m=!0,trigger:j=null}={}){b=a.defaultView?.scrollY??0,l=j instanceof HTMLElement?j:a.activeElement instanceof HTMLElement?a.activeElement:null,u(m),r.innerHTML=x||"",r.querySelectorAll("[data-preview-paragraph]").forEach(R=>{let ee=L!==null&&Number(R.dataset.previewParagraph)===Number(L);R.classList.toggle("is-evidence-target",ee)}),n.open||n.showModal?.();let S=L!==null?r.querySelector(`[data-preview-paragraph="${L}"]`):null;S?S.scrollIntoView({block:"center",behavior:"instant"}):r.scrollTop=0,i.focus({preventScroll:!0})},close:E}}function Ma(e,t,a,n,r=[],{sharedAudio:s,shouldLoopSentence:i,onActiveChange:l}={}){let b=e.ownerDocument,u=s||b.createElement("audio"),E=new AbortController,x={signal:E.signal};s||(u.hidden=!0,u.preload="none",u.src=a,e.append(u));let L=b.createElement("p");L.className="paragraph-audio-status",L.setAttribute("role","status"),e.append(L);let m,j,y=[],S=[];function R(d){d.button.setAttribute("aria-pressed","false"),d.label&&(d.button.textContent=d.compact?"▶ 朗讀":"播放本段",d.button.setAttribute("aria-label",d.label))}function ee(){clearTimeout(j);let d=m;return m=void 0,d&&R(d),d&&l?.(null),d}function H(){let d=ee();!u.paused&&(d||!s)&&u.pause(),d&&(u.muted=d.muted)}function C(){if(m){if(m.pendingSeek!==null){if(u.readyState>=1){let d=m.pendingSeek;m.pendingSeek=null,m.seekingToTarget=!0;try{u.currentTime=d}catch{}}clearTimeout(j),j=setTimeout(C,25);return}if(m.seekingToTarget){let d=u.currentTime>=m.range.start-1.2&&u.currentTime<=m.range.end+.25;if(!u.seeking&&(d||Date.now()-m.startedAt>1200))m.seekingToTarget=!1,u.muted=m.muted;else{clearTimeout(j),j=setTimeout(C,25);return}}if(!u.seeking&&u.currentTime>=m.range.end-.018){if(!m.label&&i?.()){m.seekingToTarget=!0,m.startedAt=Date.now();try{u.currentTime=m.range.start}catch{}clearTimeout(j),j=setTimeout(C,25);return}H();return}!u.paused&&!u.seeking&&(u.muted=m.muted),clearTimeout(j),j=setTimeout(C,25)}}function re(d){m===d&&(H(),L.textContent="暫時未能播放原聲，請再試。")}u.addEventListener("pause",()=>{u.paused&&m&&m.pendingSeek===null&&!m.seekingToTarget&&H()},x),u.addEventListener("ended",H,x),u.addEventListener("error",()=>{m&&re(m)},x),u.addEventListener("timeupdate",()=>{m&&C()},x);let M=()=>{if(m){if(Number.isFinite(u.duration)&&m.range.end>u.duration+.5){re(m);return}if(m.pendingSeek!==null&&u.readyState>=1){let d=m.pendingSeek;m.pendingSeek=null,m.seekingToTarget=!0,m.startedAt=Date.now();try{u.currentTime=d}catch{}}}};u.addEventListener("loadedmetadata",M,x),u.addEventListener("canplay",M,x),u.addEventListener("seeked",()=>{if(m){if(m.pendingSeek!==null){M();return}if(u.currentTime>=m.range.start-1.2&&u.currentTime<=m.range.end+.25)m.seekingToTarget=!1,u.muted=m.muted;else if(Date.now()-m.startedAt<1200)try{u.currentTime=m.range.start}catch{}else m.seekingToTarget=!1,u.muted=m.muted;C()}},x);function F(d){let{button:D,range:X}=d;if(m?.button===D&&d.label)return H();m&&R(m),clearTimeout(j);let O={...d,muted:m?.muted??u.muted,pendingSeek:X.start,seekingToTarget:!0,startedAt:Date.now()};if(m=O,L.textContent="",D.setAttribute("aria-pressed","true"),d.label&&(D.textContent=d.compact?"⏹ 停止":"停止播放",D.setAttribute("aria-label",d.stopLabel)),l?.(d),u.muted=!0,u.error&&u.load(),u.defaultPlaybackRate=n(),u.playbackRate=n(),u.readyState>=1)try{u.currentTime=X.start,O.pendingSeek=null}catch{}u.play().then(()=>{if(m===O){if(O.pendingSeek!==null&&u.readyState>=1){let v=O.pendingSeek;O.pendingSeek=null,O.seekingToTarget=!0,O.startedAt=Date.now();try{u.currentTime=v}catch{}}C()}}).catch(()=>re(O))}for(let[d,D]of[...e.querySelectorAll("[data-block-id]")].entries()){let X=t.find(K=>K.id===D.dataset.blockId);if(!X)continue;let O=D.querySelector(".reader-block-actions"),v=!!O,z=b.createElement("button");z.className="paragraph-audio-button",z.type="button";let A={button:z,range:X,compact:v,index:d,label:`播放第 ${d+1} 段原聲`,stopLabel:`停止播放第 ${d+1} 段原聲`};R(A),z.addEventListener("click",()=>F(A),x),O?O.prepend(z):D.append(z),y.push(z)}let Q=new Map(r.map(d=>[d.id,d]));for(let[d,D]of[...e.querySelectorAll("[data-sentence-id]")].entries()){let X=Q.get(D.dataset.sentenceId);if(!X)continue;let O=()=>{D.getAttribute("role")==="button"&&F({button:D,range:X,sentenceIndex:d})};D.addEventListener("click",O,x),D.addEventListener("keydown",v=>{D.getAttribute("role")==="button"&&["Enter"," "].includes(v.key)&&(v.preventDefault(),O())},x),S.push(D)}return{stop:H,release(){let d=ee();d&&(u.muted=d.muted)},dispose(){H(),E.abort(),L.remove(),y.forEach(d=>d.remove());for(let d of S)d.removeAttribute("role"),d.removeAttribute("aria-pressed"),d.removeAttribute("tabindex");s||u.remove()},showSentenceControls(d,{keepParagraphs:D=!1}={}){H(),L.textContent="",y.forEach(X=>{X.hidden=!D&&d&&S.length>0});for(let X of S)d?(X.setAttribute("role","button"),X.setAttribute("aria-pressed","false"),X.tabIndex=0):(X.removeAttribute("role"),X.removeAttribute("aria-pressed"),X.removeAttribute("tabindex"))}}}var qr={original:"原文",translation:"繁中翻譯",questions:"閱讀問題",evidence:"原文找答案",vocabulary:"單字練習",exam:"模擬考試",wrong:"錯題重溫"},ji={original:"分段聆聽",evidence:"聽音找答案",wrong:"錯題重溫"},xi={...qr,questions:"課後練習"},Mr=new Set(["questions","evidence","vocabulary","exam","wrong"]),Ei=Mr,Ai=/^[ぁ-ゖゝゞー]+$/u,Ti=new RegExp("\\p{Script=Han}","u"),lt=e=>typeof e=="string"&&e.trim().length>0,ua=e=>`第 ${e+1} 段`;function Lr(e){if(!Array.isArray(e)||!e.length)return null;let t="";for(let a of e)if(typeof a=="string"&&a.length)t+=a;else if(typeof a?.text=="string"&&Ti.test(a.text)&&!/\s/u.test(a.text)&&typeof a.reading=="string"&&Ai.test(a.reading))t+=a.text;else return null;return t}function Cr(e){return e.id===void 0?["source",e.prompt,e.evidence]:["id",e.id]}function Mt(e,t){if(!lt(t)||e?.key!==t||!lt(e.title)||!lt(e.guide)||!Array.isArray(e.paragraphs)||e.paragraphs.length<2||e.paragraphs.length>64||!Array.isArray(e.questions)||e.questions.length<3||e.titleTokens!==void 0&&Lr(e.titleTokens)!==e.title)return null;let a=new Set;for(let r of e.paragraphs){if(!lt(r?.ja)||!lt(r.zh)||r.tokens!==void 0&&Lr(r.tokens)!==r.ja)return null;if(r.id!==void 0){if(!lt(r.id)||a.has(r.id))return null;a.add(r.id)}}let n=new Set;for(let r of e.questions){if(!lt(r?.prompt)||!Array.isArray(r.choices)||r.choices.length!==3||![...r.choices].every(lt)||new Set(r.choices.map(i=>i.trim())).size!==3||!Number.isInteger(r.answer)||r.answer<0||r.answer>=r.choices.length||!Number.isInteger(r.evidence)||r.evidence<0||r.evidence>=e.paragraphs.length||r.id!==void 0&&!lt(r.id))return null;let s=JSON.stringify(Cr(r));if(n.has(s))return null;n.add(s)}return e}function vn(e,t){return e?e.map(a=>typeof a=="string"?o(a):`<ruby>${o(a.text)}<rt>${o(a.reading)}</rt></ruby>`).join(""):o(t)}function Li(e,t,a,n,r){let i=`jp-study-reading-practice-v1:${lt(t)?`account:${encodeURIComponent(t)}`:"guest"}:${encodeURIComponent(a)}:${n?"listening":"reading"}${r?":official":""}`,l=new Map;return{read(b){if(l.has(b))return l.get(b);try{return JSON.parse(e?.getItem(`${i}:${b}`)??"null")}catch{return null}},write(b,u){try{if(!e){l.set(b,u);return}e.setItem(`${i}:${b}`,JSON.stringify(u)),l.delete(b)}catch{l.set(b,u)}}}}function Ii(e){let t=new Map,a=e.paragraphs.map((n,r)=>({label:ua(r),value:n.id||JSON.stringify([n.ja,e.paragraphs.slice(0,r).filter(s=>s.ja===n.ja).length])}));for(let n of["questions","evidence"])for(let r of e.questions){let s=JSON.stringify([n,...Cr(r)]),i=n==="evidence"?a:r.choices.map(b=>({label:b,value:b})),l=i[n==="evidence"?r.evidence:r.answer];t.set(s,{id:s,kind:n,question:r,options:i,correct:l})}return t}function qi(e,t,a){if(!Array.isArray(e?.steps))return null;let n=[...new Set(e.steps.filter(l=>a.has(l)))];if(!n.length)return null;let r={};for(let l of n){let b=e.answers?.[l];t.get(l).options.some(u=>u.value===b)&&(r[l]=b)}let s=n.find(l=>!Object.hasOwn(r,l)),i=n.includes(e.current)?e.current:s??n.at(-1);return s&&n.indexOf(s)<n.indexOf(i)&&(i=s),{steps:n,answers:r,current:i,complete:!s&&e.complete===!0}}function Ir(e,t){if(!Array.isArray(t))return[];let a=t.filter(r=>(lt(r?.kanji)||lt(r?.kana))&&lt(r.meaningZh)),n=a.filter(r=>[r.kanji,r.kana].some(s=>lt(s)&&e.paragraphs.some(i=>i.ja.includes(s))));return n.length?n:a}function Ct(e,t,a={}){if(!Mt(t,t?.key))return null;let{vocabulary:n=[],accountId:r,listening:s=!1,official:i=!1,jpy5Pilot:l=!1,onOpenSourcePreview:b,speak:u,onModeChange:E}=a,x=a.embedded&&i&&!s,L=s?ji:l?xi:qr,m=Ii(t),j=s?[]:Ir(t,n),y=e.ownerDocument.createElement("section"),S=new AbortController,R={signal:S.signal};y.className="reading-practice",y.dataset.readingPractice=t.key,y.dataset.practiceActivity=s?"listening":"reading",y.toggleAttribute("data-practice-embedded",x),y.toggleAttribute("data-jpy5-embedded",!!(x&&l));let ee=i?"課本原文 · App 譯文及練習":s?"App 原創聆聽 · 合成朗讀":"App 原創閱讀";y.setAttribute("aria-label",ee);let H=a.storage;if(H===void 0)try{H=e.ownerDocument.defaultView?.localStorage}catch{}let C=Li(H,r,t.key,s,i),re=a.furigana??C.read("furigana")!==!1;y.dataset.furigana=re?"show":"hide";let M=new Set([...m.values()].filter(g=>!s||g.kind==="evidence").map(g=>g.id)),F=l?Ei:Mr,Q=g=>Object.hasOwn(L,g)&&(!x||F.has(g)),d=Q(a.mode)?a.mode:x?"questions":"original",D=0,X=!s,O=0,v=!1,z,A,K=`<div class="rp-modes" role="group" aria-label="${s?"聆聽練習模式":"閱讀練習模式"}">
    ${Object.entries(L).filter(([g])=>Q(g)).map(([g,I])=>`<button type="button" data-practice-mode="${g}" aria-pressed="false">${I}</button>`).join("")}
  </div>`;y.innerHTML=`${x?K:`<header class="rp-header">
    <p class="rp-origin">${ee}</p>
    <h3 data-practice-title></h3>
    <p class="rp-guide">${o(t.guide)}</p>
  </header>
  <div class="rp-toolbar">
    ${K}
    <label class="rp-toggle"><input type="checkbox" data-furigana-toggle${re?" checked":""}> 顯示平假名</label>
  </div>`}
  <div class="rp-workspace" data-practice-workspace></div>
  <p class="rp-speech-status" role="status"></p>`,e.replaceChildren(y);let h=y.querySelector("[data-practice-title]"),k=y.querySelector(".rp-modes"),pe=y.querySelector("[data-practice-workspace]"),ie=y.querySelector(".rp-speech-status");function de(){z?.(),z=void 0,ie.textContent=""}function V(){if(de(),typeof u=="function")try{let g=u(t.paragraphs[D].ja);if(g===!1){ie.textContent="這個瀏覽器暫時未能合成朗讀。";return}z=typeof g=="function"?g:()=>e.ownerDocument.defaultView?.speechSynthesis?.cancel(),ie.textContent=`已要求合成朗讀${ua(D)}。`}catch{ie.textContent="目前未能合成朗讀，請重試。"}}function Ce(){let g=C.read("mistakes");return new Set(Array.isArray(g)?g.filter(I=>M.has(I)):[])}function je(g){let I=Ce();for(let B of g)A.answers[B]===m.get(B).correct.value?I.delete(B):I.add(B);C.write("mistakes",[...I])}function He(){let g=d==="wrong"?Ce():null,I=d==="exam"?"questions":d,B=[...m.values()].filter(ce=>g?g.has(ce.id):ce.kind===I).map(ce=>ce.id);return B.length?{steps:B,answers:{},current:B[0],complete:!1}:null}function ge(){C.write(d,A)}function se({translation:g=!1,withPlayback:I=!1,evidenceTask:B,answered:ce}={}){return`<ol class="rp-paragraphs">${t.paragraphs.map((Se,ue)=>{let Te=ua(ue),Le=vn(Se.tokens,Se.ja);if(B){let Y=ce&&ue===B.question.evidence,U=ce&&!Y&&A.answers[B.id]===B.options[ue].value;return`<li><button type="button" class="rp-evidence-option" data-practice-answer-option="${ue}"${ce?' aria-disabled="true"':""}${Y?" data-correct":""}${U?" data-incorrect":""}>
          <span class="rp-paragraph-label">${Te}${Y?" · 正確段落":U?" · 你選的段落":""}</span>
          <span lang="ja">${Le}</span>
        </button></li>`}return`<li${!s&&!i?` data-reading-position="practice-p${ue+1}"`:""}${I?` data-practice-paragraph="${ue}"${ue===D?" data-selected":""}`:""}>
        <span class="rp-paragraph-label">${Te}</span>
        ${g?`<p lang="zh-Hant">${o(Se.zh)}</p>`:""}
        ${!g||a.bilingualTranslation?`<p lang="ja">${Le}</p>`:""}
      </li>`}).join("")}</ol>`}function Ae(){return'<button type="button" class="rp-jump" data-practice-action="show-task">返回練習</button>'}function qe(g=null){return`<button type="button" class="rp-jump" data-practice-action="show-source"${Number.isInteger(g)?` data-evidence-paragraph="${g}"`:""}>查看原文</button>`}function ke(g,I,B){return l&&x&&!I?`<div class="rp-assessment rp-assessment-compact">${g}</div>`:`<div class="rp-assessment">
      ${g}
      <section class="rp-panel rp-source">
        <div class="rp-panel-heading"><h4 tabindex="-1">${l&&I?"點擊答案所在的段落":"原文"}</h4>${b?"":Ae()}</div>
        ${se({evidenceTask:I,answered:B})}
        ${b?"":`<div class="rp-source-end">${Ae()}</div>`}
      </section>
    </div>`}function Z(){return`<div class="rp-playback">
      <label>朗讀段落 <select data-practice-select>${t.paragraphs.map((g,I)=>`<option value="${I}"${D===I?" selected":""}>${ua(I)}</option>`).join("")}</select></label>
      <button type="button" class="rp-primary" data-practice-action="play"${typeof u=="function"?"":" disabled"}>合成朗讀</button>
      <button type="button" data-practice-action="stop"${typeof u=="function"?"":" disabled"}>停止朗讀</button>
      ${s?Re():""}
    </div>`}function Re(){return`<button type="button" data-practice-action="transcript" aria-expanded="${X}">${X?"隱藏原文":"顯示原文"}</button>`}function me(){return`<section class="rp-panel">
      <h4 tabindex="-1">${L[d]}</h4>
      ${d==="translation"?se({translation:!0}):`${i||a.hideSpeech?"":Z()}
        ${X?se({withPlayback:!0}):'<p class="rp-muted">選擇一段聆聽，可以隨時顯示原文核對。</p>'}`}
    </section>`}function Pe(){let g=j[O];return`<section class="rp-panel">
      <div class="rp-panel-heading"><h4 tabindex="-1">單字練習</h4>${x?qe():""}</div>
      ${g?`
        <p class="rp-muted" aria-live="polite">第 ${O+1} 張，共 ${j.length} 張</p>
        <button type="button" class="rp-flashcard" data-practice-action="flip" aria-pressed="${v}">
          <b lang="ja">${o(g.kanji||g.kana)}</b>
          ${v&&g.kanji&&g.kana&&g.kana!==g.kanji?`<span lang="ja">${o(g.kana)}</span>`:""}
          ${v?`<span>${o(g.meaningZh)}</span>`:""}
          <small>${v?"翻回單字":"翻卡顯示意思"}</small>
        </button>
        <div class="rp-actions">
          <button type="button" data-practice-action="card-previous"${O===0?" disabled":""}>上一張</button>
          <button type="button" data-practice-action="card-next"${O+1===j.length?" disabled":""}>下一張</button>
        </div>`:'<p class="rp-muted">這課暫時未有單字可供練習。</p>'}
    </section>`}function Ne(g){let I=g.question.evidence,B=t.paragraphs[I];return`<figure class="rp-evidence"><figcaption>依據 · ${ua(I)}</figcaption>
      ${X?`<blockquote><p lang="ja">${vn(B.tokens,B.ja)}</p>${s||x?"":`<p>${o(B.zh)}</p>`}</blockquote>`:""}
    </figure>`}function T(){let g=A.steps.filter(I=>A.answers[I]===m.get(I).correct.value).length;return`<section class="rp-panel">
      <div class="rp-panel-heading"><h4 tabindex="-1">${L[d]}結果</h4>${x?qe():""}</div>
      <p class="rp-score">答對 <strong>${g}</strong> / ${A.steps.length} 題</p>
      <div class="rp-actions">
        <button type="button" class="rp-primary" data-practice-action="restart"${d==="wrong"&&!Ce().size?" disabled":""}>${d==="wrong"?"再練未答對的題目":"再做一次"}</button>
        ${d!=="wrong"&&Ce().size?'<button type="button" data-practice-action="wrong">重溫錯題</button>':""}
        ${s?Re():""}
      </div>
      <ol class="rp-results">${A.steps.map(I=>{let B=m.get(I),ce=A.answers[I]===B.correct.value,Se=B.options.find(ue=>ue.value===A.answers[I]);return`<li><details><summary>${ce?"答對":"答錯"} · ${o(B.question.prompt)}</summary>
          ${ce?"":`<p>你的答案 · ${o(Se?.label)}</p>`}
          <p>正確答案 · ${o(B.correct.label)}</p>${x&&B.kind==="evidence"?`<p>${o(B.question.choices[B.question.answer])}</p>`:""}${Ne(B)}</details></li>`}).join("")}</ol>
    </section>`}function w(){if(!A||A.complete){let Y=A?T():`<section class="rp-panel">
        <div class="rp-panel-heading"><h4 tabindex="-1">${L[d]}</h4>${x?qe():""}</div>
        ${d==="exam"?`<p>共 ${t.questions.length} 題，完成後查看答案和原文依據。</p><button type="button" class="rp-primary" data-practice-action="restart">開始模擬考試</button>`:'<p class="rp-muted">暫時未有錯題。完成練習後，可以在這裏重做答錯的題目。</p>'}
      </section>`;return x?ke(Y):Y}let g=m.get(A.current),I=A.steps.indexOf(g.id),B=Object.hasOwn(A.answers,g.id)&&d!=="exam",ce=A.answers[g.id]===g.correct.value,Se=g.kind==="evidence"?s?"聽完各段後，選出有答案的一段。":"從原文選出有答案的一段。":"",ue=x&&g.kind==="evidence",Te=`<section class="rp-panel rp-question">
      <div class="rp-panel-heading"><h4 tabindex="-1">${L[d]}</h4>${x?qe(B?g.question.evidence:null):""}</div>
      <p class="rp-muted">第 ${I+1} 題，共 ${A.steps.length} 題</p>
      ${ue?`<p class="rp-paragraph-prompt">${o(g.question.prompt)}</p>`:""}
      ${Se?`<p class="rp-muted">${Se}</p>`:""}
      ${ue?"":`<form data-practice-answer>
        <fieldset${B?" disabled":""}>
          <legend>${o(g.question.prompt)}</legend>
          ${g.options.map((Y,U)=>`<label class="rp-choice"${B&&Y.value===g.correct.value?" data-correct":""}>
            <input type="radio" required name="answer" value="${U}"${B&&A.answers[g.id]===Y.value?" checked":""}>
            <span>${o(Y.label)}</span></label>`).join("")}
        </fieldset>
        ${B?"":`<button type="submit" class="rp-primary">${d==="exam"&&I+1===A.steps.length?"交卷":"確定答案"}</button>`}
      </form>`}
      ${B?`<div class="rp-feedback" data-correct="${ce}"><h5 tabindex="-1">${ce?"答對了":"答錯了"} · ${o(g.correct.label)}</h5>
        ${ue?`<p>${o(g.question.choices[g.question.answer])}</p>`:Ne(g)}
        <div class="rp-actions"><button type="button" class="rp-primary" data-practice-action="next">${I+1===A.steps.length?"查看結果":"下一題"}</button>
        ${ue?'<button type="button" data-practice-action="show-evidence">查看正確段落</button>':""}</div></div>`:""}
    </section>`;if(x)return ke(Te,ue?g:void 0,B);let Le=s?`<section class="rp-panel rp-source"><h4>聆聽原文</h4>${Z()}${X?se({withPlayback:!0}):""}</section>`:`<details class="rp-panel rp-source"${d==="evidence"||d==="exam"||g.kind==="evidence"?" open":""}>
        <summary>查看原文</summary>${se()}</details>`;return`<div class="rp-assessment">${s?Le+Te:Te+Le}</div>`}function p(){if(!x)return;let g=e.ownerDocument.defaultView;function I(){if(k.scrollWidth<=k.clientWidth)return;let B=k.querySelector('[aria-pressed="true"]'),ce=k.getBoundingClientRect(),Se=B.getBoundingClientRect(),ue=Number.parseFloat(g.getComputedStyle(k).paddingInlineStart);Se.left<ce.left+ue?k.scrollLeft+=Math.floor(Se.left-ce.left-ue):Se.right>ce.right-ue&&(k.scrollLeft+=Math.ceil(Se.right-ce.right+ue))}k.clientWidth?I():g.requestAnimationFrame(I)}function $(g){y.dataset.practiceActiveMode=d,h&&(h.lang=X?"ja":"",h.innerHTML=X?vn(t.titleTokens,t.title):"聆聽練習");for(let I of k.querySelectorAll("[data-practice-mode]"))I.setAttribute("aria-pressed",String(I.dataset.practiceMode===d));d==="original"||d==="translation"?pe.innerHTML=me():d==="vocabulary"?pe.innerHTML=x?ke(Pe()):Pe():pe.innerHTML=w(),g&&pe.querySelector(g)?.focus()}function G(g,I){if(!Q(g))return;let B=d!==g;if(de(),d=g,["questions","evidence","exam","wrong"].includes(d)){let ce=d==="exam"?"questions":d,Se=d==="wrong"?M:new Set([...m.values()].filter(ue=>ue.kind===ce).map(ue=>ue.id));if(A=qi(C.read(d),m,Se),!A&&d!=="exam"&&(A=He()),d==="exam"&&A){let ue=A.steps.find(Te=>!Object.hasOwn(A.answers,Te));ue?A.current=ue:A.complete=!0}if(d==="wrong"&&A?.complete){let ue=Ce();ue.size&&!A.steps.some(Te=>ue.has(Te))&&(A=He())}}$(I),p(),B&&E?.(d)}function be(){let g=d==="exam"?A.steps.find(I=>!Object.hasOwn(A.answers,I)):A.steps[A.steps.indexOf(A.current)+1];g?A.current=g:A.complete=!0,ge(),$("h4[tabindex]")}function $e(g){if(!A||A.complete)return;let I=m.get(A.current),B=I.options[g];!B||Object.hasOwn(A.answers,I.id)||(A.answers[I.id]=B.value,d==="exam"?(A.steps.every(ce=>Object.hasOwn(A.answers,ce))&&je(A.steps),be()):(je([I.id]),ge(),$("h5")))}return y.addEventListener("change",g=>{if(g.target.matches("[data-furigana-toggle]"))y.dataset.furigana=g.target.checked?"show":"hide",C.write("furigana",g.target.checked);else if(g.target.matches("[data-practice-select]")){de(),D=Number(g.target.value);for(let I of y.querySelectorAll("[data-practice-paragraph]"))I.toggleAttribute("data-selected",Number(I.dataset.practiceParagraph)===D)}},R),y.addEventListener("click",g=>{let I=g.target.closest("button");I?.hasAttribute("data-practice-answer-option")&&I.getAttribute("aria-disabled")!=="true"&&$e(Number(I.dataset.practiceAnswerOption));let B=I?.dataset.practiceMode;B&&B!==d&&G(B,x?void 0:"h4[tabindex]");let ce=I?.dataset.practiceAction;if(ce==="play"&&V(),ce==="stop"&&de(),ce==="transcript"){let ue=pe.querySelector("input:checked:not(:disabled)")?.value,Te=[...pe.querySelectorAll(".rp-results details")].map(Le=>Le.open);X=!X,$('[data-practice-action="transcript"]');for(let Le of pe.querySelectorAll('input[type="radio"]:not(:disabled)'))Le.checked=Le.value===ue;pe.querySelectorAll(".rp-results details").forEach((Le,Y)=>{Le.open=Te[Y]})}if(ce==="flip"&&(v=!v,$('[data-practice-action="flip"]')),(ce==="card-previous"||ce==="card-next")&&(O+=ce==="card-next"?1:-1,v=!1,$('[data-practice-action="flip"]')),ce==="wrong"&&G("wrong","h4[tabindex]"),ce==="restart"&&(A=He(),ge(),$("h4[tabindex]")),ce==="next"&&be(),b&&(ce==="show-source"||ce==="show-evidence")){let ue=A&&!A.complete?m.get(A.current):null,Te=I?.hasAttribute("data-evidence-paragraph")?Number(I.dataset.evidenceParagraph):null,Le=ce==="show-evidence"&&ue?ue.question.evidence:Te;b({targetParagraphIndex:Le,trigger:I});return}let Se={"show-source":".rp-source h4","show-task":".rp-assessment > :first-child h4","show-evidence":".rp-evidence-option[data-correct]"}[ce];if(Se){let ue=pe.querySelector(Se);ue?.focus({preventScroll:!0}),ue?.scrollIntoView({block:"start"})}},R),y.addEventListener("submit",g=>{if(!g.target.matches("[data-practice-answer]"))return;g.preventDefault();let I=g.target.querySelector("input:checked");I&&$e(Number(I.value))},R),G(d),{stop:de,dispose(){de(),S.abort(),y.remove()},openMode:g=>{g===d?p():G(g)},setFurigana:g=>{y.dataset.furigana=g?"show":"hide"},setVocabulary(g){s||(j=Ir(t,g),O=0,v=!1,d==="vocabulary"&&$())}}}function Ca(e,t,a){if(!e)return"";let[,n,r]=/^y(\d)-intermediate-1-l(\d{2})$/.exec(e);return`<a href="${we(e,"reading")}">${t}<small>第 ${n} 學年 · ${o(a)} · 第 ${Number(r)} 課</small></a>`}function Rr({title:e,titleTokens:t}){return t?.length?t.map(a=>typeof a=="string"?o(a):`<ruby>${o(a.text)}<rt>${o(Et(a.reading))}</rt></ruby>`).join(""):o(e)}function Pr(e,t,a){let n=e.querySelector("#intermediate-reader-entry");if(n?.dataset.lessonKey===t.key)return n.dataset.view=a,n;n&&Ra(n);let{key:r,year:s,course:i,lesson:l,title:b,pages:u,recording:E,previousKey:x,nextKey:L}=t,m=It(r),j=e.ownerDocument.createElement("section");return j.id="intermediate-reader-entry",j.dataset.lessonKey=r,j.dataset.view=a,j.dataset.readerModeState="original",j.dataset.companionTab="practice",m?(j.dataset.jpy5Pilot="true",j.className="jpy5-pilot-shell",j.innerHTML=`${Wt(t,"reading")}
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
        <h1 class="official-reader-title" lang="ja" tabindex="-1">${Rr(t)}</h1>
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
      <p>大家的日本語 ${o(i)}，第 ${l} 課，印刷第 ${u.map(y=>y.printedPage).join("、")} 頁。${E?.url?"課本原聲由天天日文提供。":""}</p>
      <div data-intermediate-source></div>
    </details>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${Ca(x,"← 上一課",i)}${Ca(L,"下一課 →",i)}
    </nav>
  </footer>

  <div id="intermediate-audio-entry" class="intermediate-audio-dock jpy5-audio-dock"${E?.url?"":" hidden"}>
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
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">${Ia}<span>句</span></button>
    </div>
    <p data-audio-status role="status"></p>
  </div>`,e.querySelector("#lesson-route-content").before(j),j):(j.innerHTML=`<header class="intermediate-header" data-reader-only>
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${at(s,r)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="intermediate-lesson-menu">
            <span>第 ${l} 課 · ${o(b)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="intermediate-lesson-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${s} 學年 · ${o(i)}</p>
            ${pt.map(y=>`<a href="${we(y.key,"reading")}"${y.key===r?' aria-current="page"':""}>
              <span>第 ${y.lesson} 課 · ${o(y.title)}</span>${y.key===r?"<small>目前</small>":""}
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
      ${Object.entries(Qe).map(([y,S])=>`<a href="${we(r,y)}"${y==="reading"?' aria-current="page"':""}>${S}</a>`).join("")}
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
        <h1 class="official-reader-title" lang="ja" tabindex="-1">${Rr(t)}</h1>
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
        <p>大家的日本語 ${o(i)}，第 ${l} 課，印刷第 ${u.map(y=>y.printedPage).join("、")} 頁。${E?.url?"課本原聲由天天日文提供。":""}</p>
        <div data-intermediate-source></div>
      </details>
      <nav class="lesson-neighbours" aria-label="按教材次序轉課">
        ${Ca(x,"← 上一課",i)}${Ca(L,"下一課 →",i)}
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

  <div id="intermediate-audio-entry" class="intermediate-audio-dock"${E?.url?"":" hidden"}>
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
  </div>`,e.querySelector("#lesson-route-content").before(j),j)}function zr(e,t,a="metadata"){let n=e.querySelector("#intermediate-audio-entry"),r=n.querySelector("[data-audio-status]"),s=n.querySelector("audio");return s||(s=n.ownerDocument.createElement("audio"),s.controls=!0,s.setAttribute("aria-label","課本原聲"),s.textContent="此瀏覽器未支援音訊播放。",s.onerror=()=>{r.textContent="暫時播唔到原聲，請檢查連線後重試。"},s.onplaying=()=>{r.textContent=""},n.querySelector(".intermediate-player").append(s)),s.preload=a,t&&s.getAttribute("src")!==t&&(r.textContent="",s.setAttribute("src",t)),s}function Ra(e){let t=e.querySelector("audio");t&&(t.pause(),t.onerror=null,t.onplaying=null,t.removeAttribute("src"),t.load()),e.remove()}async function Nr(e,t){let a=new AbortController,n=()=>a.abort();t?.aborted&&n(),t?.addEventListener("abort",n,{once:!0});let r=setTimeout(n,12e3);try{let s=await fetch(e,{cache:"no-cache",mode:"cors",credentials:"omit",signal:a.signal});return s.ok?await s.json():null}finally{clearTimeout(r),t?.removeEventListener("abort",n)}}var Mi=new Set(["questions","wrong"]),Ci=new Set(["questions","wrong","evidence","vocabulary","exam"]),Hr="jp-study-intermediate-reader-text-size-v1",Br="jp-study-intermediate-reader-shadowing-v1";function Or(e,t){try{return localStorage.getItem(e)??localStorage.getItem(t)}catch{return null}}function kn(e,t,a){if(!e?.translations||!Array.isArray(e.questions))return null;let n=t.flatMap(({study:r,blocks:s})=>s.map((i,l)=>{let b=r?.blocks[l],u=i.speaker?`${i.speaker}：`:"",E=b?[...u?[...b.speakerTokens||[i.speaker],"："]:[],...b.sentences.flatMap(x=>x.tokens)].map(x=>typeof x=="string"?x:{...x,reading:Et(x.reading)}):void 0;return{id:i.id,ja:u+i.text,zh:e.translations[i.id],tokens:E}}));return Mt({key:a.key,title:e.title,titleTokens:e.titleTokens,guide:e.guide,paragraphs:n,questions:e.questions.map((r,s)=>({...r,id:`textbook-reading-${s+1}`,evidence:n.findIndex(i=>i.id===r.evidence)}))},a.key)}function Ri(e,t){if(e?.version!==1)return null;let a=Array.isArray(e.pages)?e.pages:[e];if(a.length!==t.pages.length)return null;let n=[];for(let[r,s]of t.pages.entries()){let i=a[r],l=Ht(i?.reader,s);if(!l)return null;let b=Gt(i.study,s,l);n.push({...s,blocks:l,study:b})}return{pages:n,activities:e}}function Pi(e,t,a,n){let r=c=>e.querySelector(c),s=r("#intermediate-audio-entry"),i=r(".reader-body"),l=r("[data-intermediate-practice]"),b=r(".intermediate-reader-status"),u=r("[data-reader-retry]"),E=r("[data-reader-sign-in]"),x=r("[data-reader-display]"),L=r("[data-reader-display-group]"),m=r("[data-reader-display-settings]"),j=r("[data-reader-theme]"),y=r("[data-lesson-picker]"),S=r("[data-lesson-picker-group]"),R=r("[data-lesson-picker-menu]"),ee=r("[data-reader-translation]"),H=r("[data-reader-furigana]"),C=r("[data-reader-sentences]"),re=[...e.querySelectorAll("[data-reader-mode]")],M=[...e.querySelectorAll("[data-companion-tab]")],F=r("[data-intermediate-bilingual]"),Q=r("[data-reader-next-cta]"),d=r("[data-reader-go-practice]"),D=r("[data-dock-play]"),X=r("[data-dock-label]"),O=r("[data-dock-time]"),v=r("[data-dock-track]"),z=r("[data-dock-fill]"),A=r("[data-dock-speed]"),K=r("[data-dock-loop]"),h=r("[data-intermediate-controls]"),k=r(".intermediate-content"),pe=r("[data-reader-smaller]"),ie=r("[data-reader-larger]"),de=It(t.key),V=r("[data-reader-more]"),Ce=[...e.querySelectorAll("[data-jpy5-practice-mode]")],je=window.matchMedia("(min-width: 960px)"),He=new AbortController,ge=(c,P,ae)=>c?.addEventListener(P,ae,{signal:He.signal}),se=!a.local&&!t.publicReader,Ae=Jt,qe=[.25,.5,.75,1,1.25,1.5,1.75,2],ke=a.getAccountId(),Z,Re=!1,me,Pe,Ne=[],T=new Set,w=!1,p="practice",$,G,be,$e,g,I="original",B,ce="questions",Se=0,ue=!1,Te=!1,Le,Y=Or(Br,"jp-study-lesson5-shadowing-v1")!=="off",U=Number(Or(Hr,"jp-study-lesson5-text-size-v1")),fe=U>=.95&&U<=1.9?U:1.15,Ke=de?Tr(e,He.signal):null,q=de?qt(e,{signal:He.signal,initialSize:fe,onSizeChange:c=>{fe=c}}):null;function _(){return Z?.paragraphs?.length?Z.paragraphs.map((c,P)=>{let ae=Array.isArray(c.tokens)?c.tokens.map(ye=>typeof ye=="string"?o(ye):`<ruby>${o(ye.text)}<rt>${o(ye.reading)}</rt></ruby>`).join(""):o(c.ja);return`<article class="jpy5-preview-paragraph" data-preview-paragraph="${P}">
        <span class="jpy5-preview-num">${Ae[P]||`第 ${P+1} 段`}</span>
        <p lang="ja">${ae}</p>
      </article>`}).join(""):""}function ve(){if(de){for(let c of Ce)c.setAttribute("aria-pressed",String(c.dataset.jpy5PracticeMode===ce));V&&V.classList.toggle("is-active",I==="practice")}}function le(c){if(!Number.isFinite(c)||c<0)return"0:00";let P=Math.floor(c/60),ae=Math.floor(c%60).toString().padStart(2,"0");return`${P}:${ae}`}function W(c){if(!c)return;let P=Number.isFinite(c.duration)&&c.duration>0?c.duration:t.recording?.duration||0,ae=Number.isFinite(c.currentTime)?c.currentTime:0,ye=P>0?Math.min(100,Math.max(0,ae/P*100)):0;if(D&&(D.textContent=c.paused?"▶":"⏸"),O&&(O.textContent=`${le(ae)} / ${le(P)}`),z&&(z.style.width=`${ye}%`),v&&v.setAttribute("aria-valuenow",String(Math.round(ye))),A){let Ie=Number(c.playbackRate||1);qe.includes(Ie)&&(A.value=String(Ie))}}function ne(){if(!j)return;let c=document.documentElement.dataset.theme==="dark";j.textContent=c?"切換紙張模式":"切換夜間模式"}function xe(){return t.recording?.url?(G??(G=(async()=>{let c=a.local&&await a.getAudio(t,He.signal).catch(()=>null);if(He.signal.aborted)return null;let P=c?.source,ae=P||t.recording.url,ye=zr(e,ae,a.local&&!P?"none":"metadata");a.applyRate(s,ye),$=ye;for(let Ie of["play","pause","ended","timeupdate","loadedmetadata","ratechange"])ge(ye,Ie,()=>W(ye));return W(ye),{audio:ye,matchesRecording:!P||!!c?.matchesRecording}})().catch(()=>null)),G):null}function oe(c){x?.setAttribute("aria-expanded",String(c)),m&&(m.hidden=!c),c&&ne()}function De(c){y?.setAttribute("aria-expanded",String(c)),R&&(R.hidden=!c)}function Ee(){Z&&(me?me.openMode(ce):me=Ct(l,Z,{official:!0,embedded:!0,jpy5Pilot:de,mode:ce,vocabulary:a.getVocabulary(t.key),accountId:ke,furigana:H.getAttribute("aria-pressed")==="true",onOpenSourcePreview:de?({targetParagraphIndex:c,trigger:P})=>{Ke?.open({paragraphsHtml:_(),targetParagraphIndex:c,furigana:H.getAttribute("aria-pressed")==="true",trigger:P})}:void 0,onModeChange:c=>{ce=c,ve()}}),ve())}function Ye(c){p=c==="bilingual"?"bilingual":"practice",e.dataset.companionTab=p;for(let Ie of M)Ie.setAttribute("aria-selected",String(Ie.dataset.companionTab===p));let P=je.matches,ae=Re&&!!Z&&(P?p==="practice":I==="practice"),ye=Re&&P&&p==="bilingual";l.hidden=!ae,F&&(F.hidden=!ye),ae&&Ee()}function Ve(c){let P=c==="practice"&&!!Z,ae=je.matches;I=P?"practice":"original",e.dataset.readerModeState=I,i.hidden=!Re||!ae&&P,Q&&(Q.hidden=!Re||!Z||ae||P);for(let ye of re)ye.setAttribute("aria-pressed",String(ye.dataset.readerMode===I));x&&(x.disabled=!Re),ve(),!P&&!ae&&me?.stop(),P&&!ae&&(Pe?.stop(),p="practice"),Ye(p)}function J(){ee.setAttribute("aria-pressed",String(ue&&!ee.disabled));for(let c of Ne){let P=ue||T.has(c.blockId);c.line.hidden=!P,c.peekBtn&&c.peekBtn.setAttribute("aria-pressed",String(P))}}function ze(c){ue=c,c||T.clear(),J()}function _e(){let c=h.getBoundingClientRect().bottom,P=[...i.querySelectorAll(".reader-block > p:not(.reader-translation)")].find(ye=>ye.getBoundingClientRect().bottom>c),ae=P?.getBoundingClientRect().top;if(ze(!ue),P){let ye=P.getBoundingClientRect().top-ae;ye&&window.scrollBy({top:ye,behavior:"instant"})}}function Me(c){if(de){q?.setSize(fe+c,!!c);return}if(fe=Math.min(1.9,Math.max(.95,Math.round((fe+c)*100)/100)),e.style.setProperty("--intermediate-text-size",`${fe}rem`),pe.disabled=fe<=.95,ie.disabled=fe>=1.9,c)try{localStorage.setItem(Hr,String(fe))}catch{}}function Xe(c){if(oe(!1),q?.closeMenus(),c===I)return;if(de&&!je.matches){I==="original"&&c==="practice"&&(Se=window.scrollY),Ve(c),c==="original"?window.scrollTo({top:Se,behavior:"instant"}):k.getBoundingClientRect().top<0&&k.scrollIntoView({block:"start"});return}let P=k.getBoundingClientRect().top<h.getBoundingClientRect().bottom-1;Ve(c),P&&k.scrollIntoView({block:"start"})}function it({pages:c,activities:P},ae){let ye=c.flatMap(Be=>Be.blocks);Z=kn(P,c,t);let Ie=c.some(Be=>Be.study)||!!r(".official-reader-title rt");if(Ie){let Be=c.flatMap(Ue=>Ue.study?.blocks||Ue.blocks);La(e,{blocks:Be},{toggle:H,signal:ae,onFuriganaChange:Ue=>{me?.setFurigana(Ue),Ke?.setFurigana(Ue)}})}else Ta(e,ye);let Ge=[...i.querySelectorAll("[data-block-id]")],yt=0;for(let Be of c)Ge[yt].dataset.readingPosition=`p-${Be.page}`,yt+=Be.blocks.length;if(T.clear(),Ne=Ge.flatMap((Be,Ue)=>{let Je=Be.dataset.blockId,bt=document.createElement("div");bt.className="reader-block-head";let na=document.createElement("span");na.className="reader-block-badge",na.textContent=Ae[Ue]||`第 ${Ue+1} 段`;let ra=document.createElement("div");ra.className="reader-block-actions",bt.append(na,ra),Be.prepend(bt);let xa=P?.translations?.[Je];if(typeof xa!="string"||!xa.trim())return[];let Lt=document.createElement("button");Lt.type="button",Lt.className="paragraph-peek-button",Lt.textContent="譯",Lt.setAttribute("aria-pressed","false"),Lt.setAttribute("aria-label",`顯示或隱藏第 ${Ue+1} 段繁中翻譯`),ge(Lt,"click",()=>{if(ue){ue=!1;for(let cr of Ne)cr.blockId!==Je&&T.add(cr.blockId)}else T.has(Je)?T.delete(Je):T.add(Je);J()}),ra.append(Lt);let sa=document.createElement("p");return sa.className="reader-translation",sa.lang="zh-Hant",sa.textContent=xa,Be.append(sa),[{blockId:Je,index:Ue,text:xa,line:sa,peekBtn:Lt}]}),F)if(F.replaceChildren(),Ne.length)for(let Be of Ne){let Ue=document.createElement("article");Ue.className="bilingual-card";let Je=document.createElement("h3");Je.textContent=`第 ${Ae[Be.index]||Be.index+1} 段翻譯`;let bt=document.createElement("p");bt.lang="zh-Hant",bt.textContent=Be.text,Ue.append(Je,bt),F.append(Ue)}else{let Be=document.createElement("p");Be.className="bilingual-empty",Be.textContent="本課暫未提供逐段繁體中文翻譯。",F.append(Be)}Re=!0;for(let Be of re)Be.disabled=Be.dataset.readerMode==="practice"&&!Z;ee.disabled=!Ne.length,H.disabled=!Ie,Me(0),ze(ue),Ve(B?"practice":I),b.textContent="",u.hidden=!0}async function et(c,P){let ae=t.recording?.paragraphAudio,ye=c.flatMap(Je=>Je.blocks),Ie=c.every(Je=>Je.study)&&{blocks:c.flatMap(Je=>Je.study.blocks)},Ge=c.flatMap(Je=>Je.ranges||[]),[yt,Be,Ue]=await Promise.all([xe(),ae?bn(ye,ae.ranges,ae.textHash).catch(()=>[]):[],ae&&Ie?Er(ae,Ie).catch(()=>[]):[]]);P.aborted||!yt?.matchesRecording||!Be.length&&!Ue.length&&!Ge.length||(Pe=Ma(i,Be.length?Be:Ge,"",a.getRate,Ue,{sharedAudio:yt.audio,shouldLoopSentence:()=>w,onActiveChange:Je=>{if(!X)return;let bt=de?"課本原聲":"課本原聲 · 點擊句子或播放全文";Je?Je.label?X.textContent=`正在朗讀第 ${Ae[Je.index]||Je.index+1} 段`:X.textContent=`逐句點讀 · 第 ${(Je.sentenceIndex??0)+1} 句${w?"（重播中）":""}`:X.textContent=bt}}),C.disabled=!Ue.length,C.setAttribute("aria-pressed",String(Y&&!!Ue.length)),Pe.showSentenceControls(Y,{keepParagraphs:!0}))}function jt(){if(be)return be;let c=new AbortController;$e=c;let{signal:P}=c,ae=n;return n=void 0,ae&&P.addEventListener("abort",ae.cancel,{once:!0}),b.textContent="正在載入課文…",u.hidden=!0,E.hidden=!0,be=(async()=>{try{if(se&&!ke){b.textContent=a.signIn?"用你的 Google 帳戶登入即可閱讀全文。":"網站文字版需連線並登入。",E.hidden=!a.signIn;return}let Ie=!a.local&&t.publicReader?Ri(await(ae?.promise||Nr(t.publicReader,P)),t):await a.loadReader?.(t,P);if(P.aborted)return;let Ge=Ie?.pages?.filter(yt=>yt.blocks?.length);if(!Ge?.length){if(se){b.textContent="目前登入嘅帳戶未有本課文字版。";return}throw new Error("Missing reader")}it({pages:Ge,activities:Ie.activities},P),await et(Ge,P).catch(()=>{})}catch{if(P.aborted)return;b.textContent="暫時未能載入課文，請重試。",u.hidden=!1,be=void 0}finally{ae&&P.removeEventListener("abort",ae.cancel)}})(),be}function te(){oe(!1),De(!1),q?.closeMenus(),Ke?.close(),Pe?.stop(),s.querySelector("audio")?.pause(),me?.stop()}function he(){me?.dispose(),l.replaceChildren(),me=void 0}function Fe(){let c=a.getAccountId();if(c!==ke){if(ke=c,oe(!1),he(),se){$e?.abort(),be=void 0,Pe?.dispose(),Pe=void 0,Z=void 0,Ne=[],Re=!1,i.replaceChildren();for(let P of[...re,H,C,ee])P.disabled=!0;C.setAttribute("aria-pressed","false")}Ve(I),e.dataset.view==="reading"&&se&&jt()}}ge(u,"click",()=>void jt()),ge(E,"click",async()=>{E.disabled=!0;let c=ke;try{await a.signIn()}catch(P){!He.signal.aborted&&c===ke&&(b.textContent=P.message)}finally{E.disabled=!1}});for(let c of re)ge(c,"click",()=>Xe(c.dataset.readerMode));for(let c of Ce)ge(c,"click",()=>{ce=c.dataset.jpy5PracticeMode||"questions",V&&(V.open=!1),Ee(),je.matches?(ve(),l.scrollIntoView({block:"nearest"})):Xe("practice")});for(let c of M)ge(c,"click",()=>Ye(c.dataset.companionTab));if(ge(d,"click",()=>Xe("practice")),de||(ge(x,"click",()=>{De(!1),oe(m.hidden)}),ge(y,"click",()=>{oe(!1),De(R.hidden)}),ge(j,"click",()=>{document.getElementById("theme-toggle")?.click(),ne()})),ge(ee,"click",_e),ge(je,"change",()=>{Re&&Ve(I)}),ge(D,"click",async()=>{let P=(await xe())?.audio||$;P&&(Pe?.release?.(),P.paused?P.play().catch(()=>{}):P.pause())}),ge(A,"change",async()=>{let P=(await xe())?.audio||$;if(!P)return;let ae=Number(A.value)||1;P.defaultPlaybackRate=ae,P.playbackRate=ae;for(let Ie of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])Ie in P&&(P[Ie]=!0);let ye=s.querySelector(".narration-rate select");ye&&(ye.value=String(ae),ye.dispatchEvent(new Event("change"))),W(P)}),ge(K,"click",()=>{w=!w,K.setAttribute("aria-pressed",String(w))}),ge(v,"click",async c=>{let ae=(await xe())?.audio||$;if(!ae)return;Pe?.release?.();let ye=Number.isFinite(ae.duration)&&ae.duration>0?ae.duration:t.recording?.duration||0;if(!ye)return;let Ie=v.getBoundingClientRect(),Ge=Math.min(1,Math.max(0,(c.clientX-Ie.left)/Ie.width));ae.currentTime=Ge*ye,W(ae)}),!de){let c=function(P){m&&!m.hidden&&!L.contains(P.target)&&oe(!1),R&&!R.hidden&&!S.contains(P.target)&&De(!1)};ge(document,"click",c),ge(document,"focusin",c),ge(document,"keydown",P=>{P.key==="Escape"&&(m&&!m.hidden?(P.preventDefault(),oe(!1),x.focus({preventScroll:!0})):R&&!R.hidden&&(P.preventDefault(),De(!1),y.focus({preventScroll:!0})))}),ge(pe,"click",()=>Me(-.15)),ge(ie,"click",()=>Me(.15))}return ge(C,"click",()=>{Y=!Y;try{localStorage.setItem(Br,Y?"on":"off")}catch{}C.setAttribute("aria-pressed",String(Y)),Pe?.showSentenceControls(Y,{keepParagraphs:!0})}),{root:e,metadata:t,stop:te,refreshAccount:Fe,show(c){let P=e.dataset.view!==c.module;return(P||g!==location.hash)&&(oe(!1),De(!1)),P&&(Pe?.stop(),me?.stop()),e.dataset.view=c.module,c.module==="listening"?xe():(Te||(Te=!0,Le=a.mountSourceDetails?.(r("[data-intermediate-source]"),t)),xe(),(P||g!==location.hash)&&(B=(de?Ci:Mi).has(c.mode)?c.mode:void 0,B&&(ce=B),ze(c.mode==="translation"),Ve(B?"practice":"original")),g=location.hash,jt())},updateVocabulary(){let c=a.getVocabulary(t.key);me?.setVocabulary(c)},dispose(){te(),He.abort(),$e?.abort(),n?.cancel(),he(),Pe?.dispose(),Le?.(),Ra(e)}}}function Dr({local:e,loadReader:t,getAudio:a,applyRate:n,getRate:r,getAccountId:s,signIn:i,mountSourceDetails:l}){let b=document.querySelector("#lesson-view"),u=window.intermediateReaderStartup?.claim(),E,x=!1,L=()=>[],m,j={local:e,loadReader:t,getAudio:a,applyRate:n,getRate:r,getAccountId:s,signIn:i,mountSourceDetails:l,getVocabulary:ee=>L(ee),getReading:ee=>m?.(ee)};function y(ee){let H=$t(ee)&&ot(ee.key);if(E&&E.metadata!==H&&(E.dispose(),E=void 0),u&&u.key!==H?.key&&(u.cancel(),u=void 0),!H){let C=b.querySelector("#intermediate-reader-entry");C&&Ra(C);return}if(!E){let C=Pr(b,H,ee.module);E=Pi(C,H,j,u),u=void 0}return E.show(ee)}function S(){if(x)return;let ee=mt(location.hash),H=$t(ee),C=!!b.querySelector("#intermediate-reader-entry");y(ee),!(!H&&!C)&&(b.classList.toggle("active",!!H),document.querySelector("#courses-view").classList.toggle("active",!H),H||delete document.documentElement.dataset.intermediateFirstPaint)}let R=()=>E?.refreshAccount();return window.addEventListener("jp-study-account-changed",R),window.addEventListener("hashchange",S),window.addEventListener("pagehide",()=>{!x&&!e&&E&&!E.metadata.publicReader?(E.dispose(),E=void 0):E?.stop()}),window.addEventListener("pageshow",ee=>{ee.persisted&&S()}),S(),{get root(){return E?.root||null},get documentTitle(){return E?.root.querySelector("h1")},show:y,stop:()=>E?.stop(),refreshAccount:R,useCourse({vocabulary:ee,getReading:H,loadReader:C}){x=!0,window.removeEventListener("hashchange",S),L=typeof ee=="function"?ee:()=>ee||[],m=H,C&&(j.loadReader=C),E?.updateVocabulary()}}}var $n=Object.freeze({"y1-beginner-1-l01":{v:31,g:7,s:"NはNです／NのN",title:"初めまして"},"y1-beginner-1-l02":{v:48,g:6,s:"これ・それ・あれ／この・その・あの",title:"これから お世話に なります"},"y1-beginner-1-l03":{v:44,g:4,s:"ここ/そこ/あそこ",title:"これを ください"},"y1-beginner-1-l04":{v:53,g:6,s:"名詞句 ＶＳ 動詞句",title:"そちらは 何時までですか"},"y1-beginner-1-l05":{v:60,g:7,s:"[場所]へ行きます/来ます/帰ります",title:"この 電車は 甲子園へ 行きますか"},"y1-beginner-1-l06":{v:51,g:7,s:"[目的語]をＶます",title:"いっしょに 行きませんか"},"y1-beginner-1-l07":{v:45,g:5,s:"[道具]でＶます",title:"いらっしゃい"},"y1-beginner-1-l08":{v:56,g:7,s:"形容詞文",title:"そろそろ 失礼します"},"y1-beginner-1-l09":{v:54,g:6,s:"Ｎが好きです/嫌いです",title:"残念ですが"},"y1-beginner-1-l10":{v:47,g:6,s:"[場所]にＮがあります/います",title:"ナンプラー、ありますか"},"y1-beginner-1-l11":{v:61,g:5,s:"Ｎが/を[助数詞]Ｖ",title:"これを お願いします"},"y1-beginner-1-l12":{v:49,g:4,s:"形容詞文と名詞文の過去時制",title:"祇園祭は どうでしたか"},"y1-beginner-1-l13":{v:31,g:5,s:"Ｎが欲しいです",title:"別々に お願いします"},"y1-beginner-1-l14":{v:45,g:5,s:"動詞の分類",title:"みどり町まで お願いします"},"y1-beginner-1-l15":{v:22,g:4,s:"Vて形＋います",title:"ご家族は？"},"y1-beginner-1-l16":{v:51,g:6,s:"Vて、Vて、それから～",title:"使い方を 教えて ください"},"y1-beginner-1-l17":{v:35,g:5,s:"動詞の｢ない形｣",title:"どう しましたか"},"y1-beginner-1-l18":{v:27,g:6,s:"動詞の｢辞書形｣",title:"趣味は 何ですか"},"y1-beginner-1-l19":{v:24,g:4,s:"動詞の｢た形｣",title:"ダイエットは あしたから します"},"y1-beginner-1-l20":{v:22,g:1,s:"丁寧形 ＶＳ 普通形",title:"いっしょに 行かない？"},"y2-beginner-1-l21":{v:50,g:4,s:"普通形＋と思います",title:"わたしも そう 思います"},"y2-beginner-1-l22":{v:30,g:4,s:"名詞修飾",title:"どんな 部屋を お探しですか"},"y2-beginner-1-l23":{v:25,g:4,s:"～とき、～",title:"どうやって 行きますか"},"y2-beginner-1-l24":{v:18,g:2,s:"授受動詞：物の授受",title:"手伝いに 行きましょうか"},"y2-beginner-1-l25":{v:15,g:3,s:"～たら（條件）／～ても・～でも（讓步）",title:"いろいろ お世話に なりました"},"y2-beginner-2-l26":{v:46,g:3,s:"～んです",title:"ごみは どこに 出したら いいですか"},"y2-beginner-2-l27":{v:44,g:6,s:"可能動詞の作り方",title:"何でも 作れるんですね"},"y2-beginner-2-l28":{v:53,g:3,s:"Vます形去ます＋ながら",title:"出張も 多いし、試験も あるし……"},"y2-beginner-2-l29":{v:48,g:5,s:"自動詞 ＶＳ 他動詞",title:"忘れ物を して しまったんです"},"y2-beginner-2-l30":{v:48,g:4,s:"他動詞て形＋あります",title:"非常袋を 準備して おかないと"},"y2-beginner-2-l31":{v:39,g:6,s:"動詞の｢意向形｣",title:"料理を 習おうと 思って います"},"y2-beginner-2-l32":{v:55,g:6,s:"Vた／Vない＋ほうがいいです",title:"無理を しない ほうが いいですよ"},"y2-beginner-2-l33":{v:50,g:6,s:"動詞の｢命令形｣と｢禁止形｣",title:"これは どういう 意味ですか"},"y2-beginner-2-l34":{v:50,g:4,s:"Vた／Nの＋とおりに",title:"わたしが した とおりに、して ください"},"y2-beginner-2-l35":{v:49,g:5,s:"｢条件形｣の作り方",title:"どこか いい 所、ありませんか"},"y2-beginner-2-l36":{v:39,g:5,s:"V辭書形／Vない＋ように",title:"毎日 運動するように して います"},"y2-beginner-2-l37":{v:60,g:5,s:"受身動詞",title:"金閣寺は 14世紀に 建てられました"},"y2-beginner-2-l38":{v:57,g:2,s:"名詞化的｢の｣",title:"片づけるのが 好きなんです"},"y2-beginner-2-l39":{v:48,g:3,s:"～て／～で（原因）",title:"遅れて、すみません"},"y2-beginner-2-l40":{v:61,g:5,s:"～か／～かどうか",title:"友達が できたか どうか、心配です"},"y3-beginner-2-l41":{v:58,g:4,s:"授受動詞：物の授受",title:"ご結婚 おめでとう ございます"},"y3-beginner-2-l42":{v:53,g:3,s:"～ために、Ｖ2",title:"ボーナスは 何に 使いますか"},"y3-beginner-2-l43":{v:25,g:3,s:"～そうです（看起來／快要）",title:"毎日 楽しそうです"},"y3-beginner-2-l44":{v:43,g:4,s:"～すぎます",title:"この 写真みたいに して ください"},"y3-beginner-2-l45":{v:28,g:2,s:"～場合は、～",title:"コースを まちがえた 場合は、どう したら いいですか"},"y3-beginner-2-l46":{v:32,g:3,s:"～ところです",title:"先週 直して もらった ばかりなのに、また……"},"y3-beginner-2-l47":{v:34,g:3,s:"～そうです（聽說）",title:"婚約したそうです"},"y3-beginner-2-l48":{v:22,g:4,s:"使役動詞",title:"休ませて いただけませんか"},"y3-beginner-2-l49":{v:34,g:5,s:"敬語・尊敬語",title:"よろしく お伝え ください"},"y3-beginner-2-l50":{v:33,g:2,s:"謙譲語 I・II",title:"心から 感謝いたします"},"y3-intermediate-1-l01":{v:98,g:9,s:"畳"},"y3-intermediate-1-l02":{v:78,g:6,s:"外来語"},"y3-intermediate-1-l03":{v:78,g:6,s:"時間よ、止まれ！"},"y3-intermediate-1-l04":{v:93,g:10,s:"電話嫌い"}});var Ur="jp-study-y13-vocab-view-v1",zi=Object.freeze({"y3-intermediate-1-l01":"畳","y3-intermediate-1-l02":"外来語","y3-intermediate-1-l03":"時間よ、止まれ！","y3-intermediate-1-l04":"電話嫌い"}),Ni=Object.freeze({"y3-intermediate-1-l01":{key:"y3-intermediate-1-l01",year:3,course:"中級 I",lesson:1,title:"畳",previousKey:"y3-beginner-2-l50",nextKey:"y3-intermediate-1-l02",listening:{title:"お願いがあるんですが",titleTokens:["お",{text:"願",reading:"ねが"},"いがあるんですが"],goal:"理由を言って頼む、もう一度頼む、お礼を言う",url:"https://ttrw.jp/static/sound/sound202406111718092665.mp3",trackLabel:"MP3 1",publicListening:"https://japanese-study-sync-readers.web.app/lesson-01-listening.json"}},"y3-intermediate-1-l02":{key:"y3-intermediate-1-l02",year:3,course:"中級 I",lesson:2,title:"外来語",previousKey:"y3-intermediate-1-l01",nextKey:"y3-intermediate-1-l03",listening:{title:"何のことですか",titleTokens:[{text:"何",reading:"なん"},"のことですか"],goal:"わからないことばの意味を質問する、対処法を確かめる",url:"https://ttrw.jp/static/sound/sound202406111718098329.mp3",trackLabel:"MP3 5",publicListening:"https://japanese-study-sync-readers.web.app/lesson-02-listening.json"}},"y3-intermediate-1-l03":{key:"y3-intermediate-1-l03",year:3,course:"中級 I",lesson:3,title:"時間よ、止まれ！",previousKey:"y3-intermediate-1-l02",nextKey:"y3-intermediate-1-l04",listening:{title:"遅れそうなんです",titleTokens:[{text:"遅",reading:"おく"},"れそうなんです"],goal:"遅れる理由を伝えて謝る、約束の日の変更を頼む",url:"https://ttrw.jp/static/sound/sound202406111718099240.mp3",trackLabel:"MP3 10",publicListening:"https://japanese-study-sync-readers.web.app/lesson-03-listening.json"}},"y3-intermediate-1-l04":{key:"y3-intermediate-1-l04",year:3,course:"中級 I",lesson:4,title:"電話嫌い",previousKey:"y3-intermediate-1-l03",nextKey:"y4-intermediate-1-l05",listening:{title:"伝言、お願いできますか",titleTokens:[{text:"伝言",reading:"でんごん"},"、お",{text:"願",reading:"ねが"},"いできますか"],goal:"電話で伝言を頼む・確認する、留守番電話にメッセージを入れる",url:"https://ttrw.jp/static/sound/sound202406121718175638.mp3",trackLabel:"MP3 14",publicListening:"https://japanese-study-sync-readers.web.app/lesson-04-listening.json"}}}),Gr=e=>Ni[e]||null,Hi=e=>{let t=/^y[123]-beginner-[12]-l(\d{2})$/.exec(e||"");return t?`https://japanese-study-sync-readers.web.app/lesson-${t[1]}-dialogue.json`:""};function za(e,t){return`<nav class="y13-dialogue-nav" aria-label="會話與延伸練習">
    ${[["dialogue","課本會話",we(e.key,"listening")],["reading","延伸閱讀",we(e.key,"reading")],["practice","原創聆聽",we(e.key,"listening","practice")]].map(([n,r,s])=>`<a href="${s}"${t===n?' aria-current="page"':""}>${r}</a>`).join("")}
  </nav>`}function Fr(e,t){return Array.isArray(e)?e.map(a=>typeof a=="string"?o(a):a&&typeof a=="object"&&typeof a.text=="string"?!t||!a.reading?o(a.text):`<ruby>${o(a.text)}<rt>${o(a.reading)}</rt></ruby>`:"").join(""):""}function Bi(e){return Array.isArray(e)?e.map(t=>typeof t=="string"?t:t?.text||"").join("").replace(/\s+/g,""):""}var wn='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',fa=e=>!!(e&&e.schoolYear>=1&&e.schoolYear<=3),wt=e=>!!e?.book?.startsWith("中級");function ga(e){return e&&($n[e.key]?.title||zi[e.key]||ot(e.key)?.title)||""}function jn(e,t){if(!e)return"";let a=ga(e),n=`${e.book} 第 ${e.lesson} 課${a?`・${a}`:""}`;return t&&e.schoolYear!==t.schoolYear?`第 ${e.schoolYear} 學年 · ${n}`:n}function Jr(e){return wt(e)?Object.entries(Qe):[["vocabulary","生字"],["grammar","文法"],["listening","會話"],["exercises","練習"]]}function Oi(){try{let e=localStorage.getItem(Ur);if(e==="cards"||e==="list")return e}catch{}return"list"}function Di(e){try{localStorage.setItem(Ur,e)}catch{}}function Ot(e){return String(e||"").replace(/[\s\u3000・、。,.()（）「」『』\[\]]/g,"").trim()}var Fi={"y1-l15-g001":"Vて形＋います","y1-l16-g001":"Vて、Vて、それから～","y2-l28-g001":"Vます形去ます＋ながら","y2-l30-g001":"他動詞て形＋あります","y2-l32-g001":"Vた／Vない＋ほうがいいです","y2-l34-g001":"Vた／Nの＋とおりに","y2-l36-g001":"V辭書形／Vない＋ように","y2-l39-g001":"～て／～で（原因）","y3-l43-g001":"～そうです（看起來／快要）","y3-l47-g001":"～そうです（聽說）","y2-l25-g001":"～たら（條件）","y2-l25-g003":"～ても・～でも（讓步）"};function _r(e,t){let a=String(e||"").trim(),n=Fi[t];return{shortTitle:n||a,formation:n&&n!==a?a:""}}function Wr(e){return[...e.examples||[],...(e.children||[]).flatMap(Wr)]}var Kr=e=>Ot(typeof e=="string"?e:e.ja||e.text),Yr=e=>String(e||"").normalize("NFKC").replace(/\s+/g,"").toLowerCase();function Vr(e,t){let a=String(e||"").trim(),n=String(t||"").trim();if(!a)return{lead:n,detail:""};if(!n)return{lead:a,detail:""};let r=Ot(a),s=Ot(n);return s===r||s.startsWith(r)?{lead:n,detail:""}:r.startsWith(s)?{lead:a,detail:""}:{lead:a,detail:n}}function _i(e){if(Array.isArray(e.subpatterns)&&e.subpatterns.length)for(let t of e.subpatterns){if(Array.isArray(t.examples)&&t.examples.length)return{example:t.examples[0],fromSubpattern:!0};if(Array.isArray(t.children)){for(let a of t.children)if(Array.isArray(a.examples)&&a.examples.length)return{example:a.examples[0],fromSubpattern:!0}}}return Array.isArray(e.examples)&&e.examples.length?{example:e.examples[0],fromSubpattern:!1}:null}function pa(e,t=!1){if(!e)return"";if(typeof e=="string")return`<div class="y13-example"><p class="y13-example-ja" lang="ja">${o(e)}</p></div>`;let a=e.ja||e.text||"",n=e.zh||e.meaningZh||"";return`<div class="y13-example">
    ${a?`<p class="y13-example-ja" lang="ja">${o(a)}</p>`:""}
    ${n?`<p class="y13-example-zh"${t?" hidden":""}>${o(n)}</p>`:""}
  </div>`}function Sn(e){return e?typeof e=="string"?`<div class="y13-note-box"><p>${o(e)}</p></div>`:Array.isArray(e)&&e.length?`<div class="y13-note-box"><ul>${e.map(t=>`<li>${typeof t=="string"?o(t):ct(t)}</li>`).join("")}</ul></div>`:typeof e=="object"?`<div class="y13-note-box">${ct(e)}</div>`:"":""}function Qr(e,{depth:t=0,openByDefault:a=!1,hideZh:n=!1}={}){let r=[];e.number&&r.push(e.number),e.pattern?r.push(e.pattern):e.title&&r.push(e.title);let s=r.join(" ").trim()||"用法細項",i=Array.isArray(e.examples)?e.examples:[],l=Array.isArray(e.children)?e.children:[],b=l.length>0,u=i.length,E=`
    ${e.explanationZh?`<p class="y13-sub-explain">${o(e.explanationZh)}</p>`:""}
    ${e.meaningZh&&e.meaningZh!==e.explanationZh?`<p class="y13-sub-explain">${o(e.meaningZh)}</p>`:""}
    ${e.notes?Sn(e.notes):""}
    ${e.table?`<div class="y13-sub-extra">${ct(e.table)}</div>`:""}
    ${i.length?`<div class="y13-example-list">${i.map(x=>pa(x,n)).join("")}</div>`:""}
    ${b?`<div class="y13-sub-children">${l.map(x=>Qr(x,{depth:t+1,openByDefault:!0,hideZh:n})).join("")}</div>`:""}
  `;return t>0?`<div class="y13-child-group">
      <h4 class="y13-child-title" lang="ja">${o(s)}</h4>
      ${E}
    </div>`:`<details class="y13-subpattern"${a?" open":""}>
    <summary>
      <span class="y13-sub-heading" lang="ja">${o(s)}</span>
      ${u?`<span class="y13-sub-count">${u} 例句</span>`:b?`<span class="y13-sub-count">${l.length} 細項</span>`:""}
    </summary>
    <div class="y13-sub-body">${E}</div>
  </details>`}function ya(e,t,a,{title:n,section:r}={}){let s=(t||[]).filter(E=>E.schoolYear===e.schoolYear),i=[...new Set(s.map(E=>E.book))],l=n||ga(e),b=Jr(e),u=E=>{if(a==="reading"&&!wt(E))return we(E.key,"listening");if(a==="listening"&&!wt(E)){if(r==="reading")return we(E.key,"reading");if(r==="practice")return we(E.key,"listening","practice")}return we(E.key,a)};return`<header class="y13-study-header" data-y13-header>
    <div class="y13-header-top">
      <a class="y13-back-course" href="${at(e.schoolYear,e.key)}">← 課程</a>
      <details class="y13-lesson-picker" data-jpy5-disclosure>
        <summary aria-label="第 ${e.schoolYear} 學年 ${o(e.book)} 第 ${e.lesson} 課，切換課次">
          <span class="y13-picker-text">
            <span class="y13-picker-meta">第 ${e.schoolYear} 學年 · ${o(e.book)}</span>
            <span class="y13-picker-lesson">第 ${e.lesson} 課${l?`<span lang="ja">・${o(l)}</span>`:""}</span>
          </span>
        </summary>
        <nav class="jpy5-popover y13-lesson-menu" aria-label="切換課次">
          <a class="jpy5-hub-link" href="${at(e.schoolYear,e.key)}">第 ${e.schoolYear} 學年課程目錄</a>
          ${i.map(E=>{let x=s.filter(L=>L.book===E);return`<p class="y13-menu-book">${o(E)}</p>
              ${x.map(L=>{let m=ga(L);return`<a href="${u(L)}"${L.key===e.key?' aria-current="page"':""}>
                  <span>第 ${L.lesson} 課</span>
                  ${m?`<span lang="ja">${o(m)}</span>`:`<span class="y13-menu-book-sub">${o(L.book)}</span>`}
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
              <a href="${at(e.schoolYear,e.key)}">課程</a>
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
        ${b.map(([E,x])=>`<a href="${we(e.key,E)}"${E===a?' class="active" aria-current="page"':""}>${x}</a>`).join("")}
      </div>
    </nav>
  </header>`}function xn(e,{signal:t,onOpenTools:a,onSizeChange:n}={}){return qt(e,{signal:t,initialSize:Bt(1.15),onOpenTools:a,onSizeChange:n})}function Pa(e,t,a,n,r){let s=(i,l)=>{if(!i)return"";let b=n==="reading"&&!wt(i)?"listening":n;return`<a class="y13-neighbour-link" href="${we(i.key,b,!wt(i)&&r==="practice"?r:null)}">
      <span class="y13-neighbour-dir">${l}</span>
      <span class="y13-neighbour-title">${o(jn(i,e))}</span>
    </a>`};return!t&&!a?"":`<nav class="y13-neighbours" aria-label="按教材次序轉課">
    ${s(t,"← 上一課")}
    ${s(a,"下一課 →")}
  </nav>`}function Zr(e,t){let a=[...new Set(e.map(i=>i.source?.filename).filter(Boolean))],n=[...new Set(e.map(i=>i.source?.page).filter(i=>i!=null&&i!==""))],r=t?Vt(t):"unverified",s=t?oa(t):"未核對";return!a.length&&!t?.evidence?"":`<details class="y13-source-disclosure">
    <summary>資料來源與核對狀態</summary>
    <div class="y13-source-body">
      <p><span class="y13-status-pill status-${r}">${o(s)}</span></p>
      ${a.length?`<p>教材檔案：${o(a.join("、"))}${n.length?`（第 ${o(n.join(", "))} 頁）`:""}</p>`:""}
      ${t?.evidence?`<p>${o(t.evidence)}</p>`:""}
    </div>
  </details>`}function Xr(e,{lesson:t,catalog:a,previousLesson:n,nextLesson:r,type:s,records:i=[],references:l=[],itemId:b=null,openReview:u,openTools:E,savePosition:x,speak:L,startLessonExercises:m,localPreview:j,mountListening:y}){let S=new AbortController,{signal:R}=S,ee=t.modules[s],H=e.ownerDocument.createElement("section");H.id="y13-study-entry",H.tabIndex=-1,H.dataset.y13Study="true",H.dataset.lessonKey=t.key,H.dataset.module=s,H.innerHTML=`${ya(t,a,s,{section:b})}
    <div class="y13-main">
      <div class="y13-prose" data-y13-body></div>
      <div class="y13-prose y13-bottom-block" data-y13-bottom></div>
    </div>`,e.replaceChildren(H),xn(H,{signal:R,onOpenTools:E});let C=H.querySelector("[data-y13-body]"),re=H.querySelector("[data-y13-bottom]"),M=H;if(s==="vocabulary"){let F=b?"list":Oi(),Q="",d=0,D=!1,X=()=>{let v=Yr(Q),z=v?i.filter(K=>[K.kanji,K.kana,K.meaningZh,K.category].some(h=>Yr(h).includes(v))):i,A=`<div class="y13-segmented" role="tablist" aria-label="生字檢視方式">
        <button type="button" role="tab" data-vocab-view="cards" aria-selected="${F==="cards"}">生字卡</button>
        <button type="button" role="tab" data-vocab-view="list" aria-selected="${F==="list"}">詞表與搜尋</button>
      </div>`;if(F==="list"){let K=z.length?`<ul class="y13-vocab-list">${z.map(h=>{let k=!!(h.kanji&&h.kanji.trim()),pe=k?h.kanji:h.kana||"",ie=!!(k&&h.kana&&Ot(h.kanji)!==Ot(h.kana)),de=!!(h.notes||Array.isArray(h.examples)&&h.examples.length||h.supplementary);return`<li class="y13-vocab-row" id="source-${o(h.id)}" tabindex="-1">
                <div class="y13-vocab-main">
                  <div class="y13-vocab-head">
                    <span class="y13-vocab-term" lang="ja">${o(pe)}</span>
                    ${ie?`<span class="y13-vocab-kana" lang="ja">${o(h.kana)}</span>`:""}
                  </div>
                  <p class="y13-vocab-meaning">${o(h.meaningZh||"")}</p>
                  ${de?`<details class="y13-vocab-more">
                    <summary>補充</summary>
                    <div class="y13-vocab-more-body">
                      ${h.category?`<p class="y13-meta-line">分類：${o(h.category)}</p>`:""}
                      ${h.notes?Sn(h.notes):""}
                      ${Array.isArray(h.examples)&&h.examples.length?`<div class="y13-example-list">${h.examples.map(V=>pa(V,!1)).join("")}</div>`:""}
                      ${h.supplementary?`<div class="y13-sub-extra">${ct(Object.fromEntries(Object.entries(h.supplementary).filter(([V])=>V!=="contentSource")))}</div>`:""}
                      ${h.sourceText?`<p class="y13-source-raw">教材原文：${o(h.sourceText)}</p>`:""}
                    </div>
                  </details>`:""}
                </div>
                <div class="y13-vocab-actions">
                  ${L?`<button type="button" class="y13-icon-btn" data-speak="${o(h.kana||pe)}" aria-label="朗讀 ${o(pe)}" title="朗讀">${wn}</button>`:""}
                  <button type="button" class="y13-mini-btn" data-material-review="${o(h.id)}">溫習</button>
                </div>
              </li>`}).join("")}</ul>`:'<p class="y13-empty">找不到符合搜尋條件的生字。</p>';C.querySelector("[data-vocab-search]")||(C.innerHTML=`${A}
            <div class="y13-search-bar">
              <input type="search" data-vocab-search value="${o(Q)}" placeholder="搜尋假名、漢字或中文（共 ${i.length} 詞）" aria-label="搜尋本課生字">
              <button type="button" class="y13-clear-btn" data-vocab-clear aria-label="清除搜尋">清除</button>
            </div>
            <div data-vocab-results></div>`),C.querySelector("[data-vocab-clear]").hidden=!Q,C.querySelector("[data-vocab-results]").innerHTML=K}else{let K=i.length,h=i[d]||null,k=!!(h?.kanji&&h.kanji.trim()),pe=h?k?h.kanji:h.kana||"":"",ie=!!(h&&k&&h.kana&&Ot(h.kanji)!==Ot(h.kana));C.innerHTML=`${A}
          ${h?`<div class="y13-card-stage">
            <div class="y13-card-meta">
              <span>${d+1} / ${K}</span>
              ${h.category?`<span>${o(h.category)}</span>`:""}
            </div>
            <div class="y13-flashcard${D?" is-flipped":""}" data-vocab-card role="button" tabindex="0" aria-label="點擊翻面查看意思">
              ${L?`<button type="button" class="y13-card-speak" data-speak="${o(h.kana||pe)}" aria-label="朗讀 ${o(pe)}">${wn}</button>`:""}
              <div class="y13-card-front">
                <p class="y13-card-word" lang="ja">${o(pe)}</p>
                ${D?"":'<p class="y13-card-hint">點擊卡片顯示讀音與中文</p>'}
              </div>
              ${D?`<div class="y13-card-back">
                ${ie?`<p class="y13-card-reading" lang="ja">${o(h.kana)}</p>`:""}
                <p class="y13-card-meaning">${o(h.meaningZh||"")}</p>
              </div>`:""}
            </div>
            <div class="y13-card-controls">
              <button type="button" data-card-prev ${d<=0?"disabled":""}>上一張</button>
              <button type="button" class="y13-primary-btn" data-card-flip>${D?"隱藏答案":"顯示答案"}</button>
              <button type="button" data-card-next ${d>=K-1?"disabled":""}>下一張</button>
            </div>
            <div class="y13-card-footer-actions">
              <button type="button" class="y13-secondary-btn" data-material-review="${o(h.id)}">溫習這張卡</button>
              <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
            </div>
          </div>`:'<p class="y13-empty">本課暫無生字卡片。</p>'}`}},O=v=>{!v.target.matches("[data-vocab-search]")||v.isComposing||(Q=v.target.value,X())};if(C.addEventListener("input",O,{signal:R}),C.addEventListener("compositionend",O,{signal:R}),C.addEventListener("click",v=>{let z=v.target.closest("[data-vocab-view]");if(z){let h=z.dataset.vocabView;h&&h!==F&&(F=h,Di(F),X());return}if(v.target.closest("[data-vocab-clear]")){Q="";let h=C.querySelector("[data-vocab-search]");h.value="",h.focus(),X();return}let A=v.target.closest("[data-speak]");if(A){v.stopPropagation(),L?.(A.dataset.speak);return}let K=v.target.closest("[data-material-review]");if(K){v.stopPropagation(),x?.(),u(t,"vocabulary",K.dataset.materialReview);return}if(v.target.closest("[data-open-lesson-cards]")){x?.(),u(t,"vocabulary");return}if(v.target.closest("[data-card-prev]")){d>0&&(d-=1,D=!1,X());return}if(v.target.closest("[data-card-next]")){d<i.length-1&&(d+=1,D=!1,X());return}(v.target.closest("[data-card-flip]")||v.target.closest("[data-vocab-card]"))&&(D=!D,X())},{signal:R}),C.addEventListener("keydown",v=>{(v.key==="Enter"||v.key===" ")&&v.target.closest("[data-vocab-card]")&&(v.preventDefault(),D=!D,X())},{signal:R}),X(),re.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
        ${t.modules.exercises?.available?`<a class="y13-link-btn" href="${we(t.key,"exercises")}">用五題重溫這課 →</a>`:""}
      </div>
      ${Zr(i,ee)}
      ${Pa(t,n,r,"vocabulary")}`,re.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{x?.(),u(t,"vocabulary")},{signal:R}),b){let v=H.querySelector(`#source-${CSS.escape(b)}`);v?(v.classList.add("is-highlighted"),M=v):C.insertAdjacentHTML("afterbegin",'<p class="y13-notice" role="status" data-missing-source>這課暫未找到指定項目，可查看下方教材。</p>')}}else if(s==="grammar"){let F="notes",Q=!1,d=0,D=!1,X=Vt(ee),O=()=>{let v=`<div class="y13-segmented" role="tablist" aria-label="文法檢視方式">
        <button type="button" role="tab" data-grammar-view="notes" aria-selected="${F==="notes"}">文法筆記</button>
        <button type="button" role="tab" data-grammar-view="cards" aria-selected="${F==="cards"}">記憶卡</button>
      </div>`;if(F==="notes"){let z=`<div class="y13-grammar-toolbar">
          <div class="y13-grammar-meta">
            <span class="y13-count-label">共 ${i.length} 項句型</span>
            ${X!=="verified"?`<span class="y13-status-pill status-${X}">${o(oa(ee))}</span>`:""}
          </div>
          <button type="button" class="y13-toggle-pill" data-toggle-zh aria-pressed="${Q}">${Q?"顯示例句翻譯":"隱藏例句翻譯"}</button>
        </div>`,A=i.map((h,k)=>{let{shortTitle:pe,formation:ie}=_r(h.pattern,h.id),{lead:de,detail:V}=Vr(h.meaningZh,h.explanationZh),Ce=Array.isArray(h.subpatterns)&&h.subpatterns.length>0,je=new Set((h.subpatterns||[]).flatMap(Wr).map(Kr)),He=(h.examples||[]).filter(ke=>!je.has(Kr(ke))),ge=Ce?null:He.shift(),se=He,Ae=Ce&&h.subpatterns.some(ke=>Array.isArray(ke.children)&&ke.children.length),qe=["table","comparison","transformations","reference","sections","content"].filter(ke=>h[ke]?.length||h[ke]&&typeof h[ke]=="object");return`<article class="y13-grammar-card" id="source-${o(h.id)}" tabindex="-1">
            <div class="y13-grammar-head">
              <span class="y13-grammar-num">${String(k+1).padStart(2,"0")}</span>
              <h2 class="y13-grammar-title" lang="ja">${o(pe)}</h2>
            </div>
            ${ie?`<div class="y13-formation" lang="ja">${o(ie)}</div>`:""}
            ${de?`<p class="y13-grammar-explain">${o(de)}</p>`:""}
            ${V?`<p class="y13-grammar-explain y13-grammar-explain-sub">${o(V)}</p>`:""}
            ${ge?`<div class="y13-lead-example">${pa(ge,Q)}</div>`:""}
            ${h.notes?Sn(h.notes):""}
            ${Ce?`<div class="y13-subpattern-list">
              ${h.subpatterns.map((ke,Z)=>Qr(ke,{depth:0,openByDefault:Ae&&Z===0,hideZh:Q})).join("")}
            </div>`:""}
            ${se.length?`<details class="y13-subpattern">
              <summary><span class="y13-sub-heading">更多例句</span><span class="y13-sub-count">${se.length} 句</span></summary>
              <div class="y13-sub-body"><div class="y13-example-list">${se.map(ke=>pa(ke,Q)).join("")}</div></div>
            </details>`:""}
            ${qe.length?`<details class="y13-subpattern">
              <summary><span class="y13-sub-heading">補充表格與比較</span></summary>
              <div class="y13-sub-body">${qe.map(ke=>`<div class="y13-sub-extra">${ct(h[ke])}</div>`).join("")}</div>
            </details>`:""}
            ${h.supplementary?`<details class="y13-subpattern">
              <summary><span class="y13-sub-heading">補充說明</span></summary>
              <div class="y13-sub-body">${ct(Object.fromEntries(Object.entries(h.supplementary).filter(([ke])=>ke!=="contentSource")))}</div>
            </details>`:""}
            <div class="y13-card-foot">
              <button type="button" class="y13-mini-btn" data-material-review="${o(h.id)}">溫習這張卡</button>
              ${h.source?.filename||h.sourceText?`<details class="y13-inline-source">
                <summary>資料來源</summary>
                <div class="y13-inline-source-body">
                  ${h.source?.filename?`<p>來源：${o(h.source.filename)}${h.source.page?` · 第 ${o(h.source.page)} 頁`:""}</p>`:""}
                  ${h.sourceText?`<p class="y13-source-raw">${o(h.sourceText)}</p>`:""}
                </div>
              </details>`:""}
            </div>
          </article>`}).join(""),K=l.length?`<section class="y13-references lesson-references">
              <details class="y13-source-disclosure">
                <summary>學校補充資料（${l.length}）</summary>
                <div class="y13-source-body">${l.map(h=>`<article class="y13-ref-item" id="source-${o(h.id)}" tabindex="-1">
                  <h3>${o(h.title||h.category||"補充資料")}</h3>
                  ${h.explanationZh?`<p>${o(h.explanationZh)}</p>`:""}
                  ${ct(h.table||h.sections||h.content)}
                </article>`).join("")}</div>
              </details>
            </section>`:'<div class="lesson-references"></div>';C.innerHTML=`${v}${z}<div class="y13-grammar-list">${A}</div>${K}`}else{let z=i.length,A=i[d]||null,K=A?_r(A.pattern,A.id):{shortTitle:"",formation:""},{lead:h}=A?Vr(A.meaningZh,A.explanationZh):{lead:""},k=A?_i(A)?.example:null;C.innerHTML=`${v}
          ${A?`<div class="y13-card-stage">
            <div class="y13-card-meta">
              <span>${d+1} / ${z}</span>
              <span>文法記憶卡</span>
            </div>
            <div class="y13-flashcard y13-flashcard-grammar${D?" is-flipped":""}" data-grammar-card role="button" tabindex="0" aria-label="點擊翻面查看解說">
              <div class="y13-card-front">
                <p class="y13-card-word y13-card-pattern" lang="ja">${o(K.shortTitle)}</p>
                ${K.formation?`<p class="y13-card-formation" lang="ja">${o(K.formation)}</p>`:""}
                ${D?"":'<p class="y13-card-hint">點擊卡片顯示解說與例句</p>'}
              </div>
              ${D?`<div class="y13-card-back">
                ${h?`<p class="y13-card-meaning">${o(h)}</p>`:""}
                ${k?pa(k,!1):""}
              </div>`:""}
            </div>
            <div class="y13-card-controls">
              <button type="button" data-card-prev ${d<=0?"disabled":""}>上一張</button>
              <button type="button" class="y13-primary-btn" data-card-flip>${D?"隱藏答案":"顯示答案"}</button>
              <button type="button" data-card-next ${d>=z-1?"disabled":""}>下一張</button>
            </div>
            <div class="y13-card-footer-actions">
              <button type="button" class="y13-secondary-btn" data-material-review="${o(A.id)}">溫習這張卡</button>
              <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
            </div>
          </div>`:'<p class="y13-empty">本課暫無文法記憶卡。</p>'}`}};if(C.addEventListener("click",v=>{let z=v.target.closest("[data-grammar-view]");if(z){let K=z.dataset.grammarView;K&&K!==F&&(F=K,O());return}if(v.target.closest("[data-toggle-zh]")){Q=!Q,O();return}let A=v.target.closest("[data-material-review]");if(A){v.stopPropagation(),x?.(),u(t,"grammar",A.dataset.materialReview);return}if(v.target.closest("[data-open-lesson-cards]")){x?.(),u(t,"grammar");return}if(v.target.closest("[data-card-prev]")){d>0&&(d-=1,D=!1,O());return}if(v.target.closest("[data-card-next]")){d<i.length-1&&(d+=1,D=!1,O());return}(v.target.closest("[data-card-flip]")||v.target.closest("[data-grammar-card]"))&&(D=!D,O())},{signal:R}),O(),re.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
        ${t.modules.exercises?.available?`<a class="y13-link-btn" href="${we(t.key,"exercises")}">用五題重溫這課 →</a>`:""}
      </div>
      ${Zr(i,ee)}
      ${Pa(t,n,r,"grammar")}`,re.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{x?.(),u(t,"grammar")},{signal:R}),b){let v=H.querySelector(`#source-${CSS.escape(b)}`);v?(v.classList.add("is-highlighted"),M=v):C.insertAdjacentHTML("afterbegin",'<p class="y13-notice" role="status" data-missing-source>這課暫未找到指定項目，可查看下方教材。</p>')}}else if(s==="listening"){let F=!!(ee?.audioId||ee?.online),Q=Hi(t.key),d=!wt(t)&&!!t.reading;if(Q&&b==="practice")C.innerHTML=`${za(t,"practice")}
        <div id="lesson-module-content" class="y13-listening-mount" data-audio-origin="tts"></div>`;else if(Q){C.innerHTML=`${za(t,"dialogue")}<div class="y13-source-banner" data-audio-origin="textbook-text-tts">
          <p>課本原文 · 點按喇叭使用合成朗讀</p>
        </div>
        <div class="y13-dialogue-stage" data-y13-dialogue-stage>
          <p class="y13-notice" role="status">正在載入課本會話…</p>
        </div>`;let X=C.querySelector("[data-y13-dialogue-stage]"),O=!0,v=!1,z=new Set,A=null,K=()=>{if(!A||!X)return;let k=Array.isArray(A.lines)?A.lines:[];X.innerHTML=`<div class="y13-dialogue-head">
            <h2 class="y13-dialogue-title" lang="ja">${Fr(A.titleTokens,O)||o(A.title)}</h2>
            <div class="y13-dialogue-pills">
              <button type="button" class="y13-toggle-pill" data-dlg-furigana aria-pressed="${O}">假名</button>
              <button type="button" class="y13-toggle-pill" data-dlg-zh aria-pressed="${v}">全文翻譯</button>
            </div>
          </div>
          <div class="y13-dialogue-cards">
            ${k.map((pe,ie)=>{let de=v!==z.has(ie),V=O&&pe.speakerReading?`<ruby>${o(pe.speaker)}<rt>${o(pe.speakerReading)}</rt></ruby>`:o(pe.speaker),Ce=Bi(pe.tokens);return`<article class="y13-dialogue-card">
                <div class="y13-dialogue-card-top">
                  <span class="y13-speaker-pill" lang="ja">${V}</span>
                  <div class="y13-vocab-actions">
                    ${L?`<button type="button" class="y13-icon-btn" data-dlg-speak="${o(Ce)}" aria-label="朗讀此句" title="合成朗讀">${wn}</button>`:""}
                    ${pe.zh?`<button type="button" class="y13-mini-btn" data-dlg-peek="${ie}" aria-pressed="${de}">譯</button>`:""}
                  </div>
                </div>
                <p class="y13-dialogue-ja" lang="ja">${Fr(pe.tokens,O)}</p>
                ${pe.zh?`<p class="y13-dialogue-zh"${de?"":" hidden"}>${o(pe.zh)}</p>`:""}
              </article>`}).join("")}
          </div>
          ${A.printedPage?`<p class="y13-dialogue-page-note">來源：大家的日本語 ${o(A.book||t.book)}（第二版）第 ${A.lesson} 課「会話」・原書第 ${A.printedPage} 頁</p>`:""}`};X?.addEventListener("click",k=>{if(k.target.closest("[data-dlg-furigana]")){O=!O,K();return}if(k.target.closest("[data-dlg-zh]")){v=!v,z.clear(),K();return}let pe=k.target.closest("[data-dlg-peek]");if(pe){let de=Number(pe.dataset.dlgPeek);z.has(de)?z.delete(de):z.add(de);let V=v!==z.has(de);pe.setAttribute("aria-pressed",String(V)),pe.closest("article").querySelector(".y13-dialogue-zh").hidden=!V;return}let ie=k.target.closest("[data-dlg-speak]");ie&&L?.(ie.dataset.dlgSpeak)},{signal:R}),(async()=>{if(j){let pe=await fetch(`/__local/dialogue/${t.key}.json`,{cache:"no-store",signal:R});if(pe.ok)return pe.json()}let k=await fetch(Q,{cache:"no-cache",mode:"cors",credentials:"omit",signal:R});return k.ok?k.json():null})().then(k=>{if(!R.aborted){if(k?.key!==t.key||!Array.isArray(k.lines)||!k.lines.length){X.innerHTML='<p class="y13-notice">未能載入課本會話，可先選上方的延伸閱讀或原創聆聽。</p>';return}A=k,K()}}).catch(()=>{!R.aborted&&X&&(X.innerHTML='<p class="y13-notice">暫未能載入課本會話（需連線），可先選上方的延伸閱讀或原創聆聽。</p>')})}else{let X=F?"課本原聲":"合成朗讀（原創練習）",O=F?"本課提供課本原聲錄音，可配合下方練習重溫。":"本課暫無課本會話原聲，以下為系統合成朗讀與原創聆聽練習，並非課本原聲會話。";C.innerHTML=`<div class="y13-source-banner" data-audio-origin="${F?"textbook":"tts"}">
          <span class="y13-status-pill ${F?"status-verified":"status-online"}">${X}</span>
          <p>${O}</p>
        </div>
        ${d?`<div class="y13-extended-card">
          <div>
            <strong>延伸閱讀</strong>
            <p>以本課句型與生字編寫的原創閱讀短文與理解題。</p>
          </div>
          <a class="y13-link-btn" href="${we(t.key,"reading")}">前往延伸閱讀 →</a>
        </div>`:""}
        <div id="lesson-module-content" class="y13-listening-mount"></div>`}re.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
        ${t.modules.exercises?.available?`<a class="y13-link-btn" href="${we(t.key,"exercises")}">用五題重溫這課 →</a>`:""}
      </div>
      ${Pa(t,n,r,"listening",b)}`,re.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{x?.(),u(t,"listening")},{signal:R});let D=C.querySelector("#lesson-module-content");D&&typeof y=="function"&&y(D)}else s==="exercises"&&(C.innerHTML=`<article class="y13-exercise-card">
        <p class="y13-exercise-meta">原創練習 · 可選題目 ${ee?.count??0} 題</p>
        <p class="y13-exercise-desc">作答後可查看繁中解說、詞表或例句，再返回原課重溫。</p>
        <div class="y13-exercise-actions">
          <button type="button" class="y13-primary-btn" id="start-lesson-exercises" ${ee?.available?"":"disabled"}>開始本課五題</button>
          ${wt(t)&&t.reading?`<a class="y13-link-btn" href="${we(t.key,"reading")}?mode=questions">做本課閱讀理解 →</a>`:""}
        </div>
      </article>`,C.querySelector("#start-lesson-exercises")?.addEventListener("click",()=>{m?.()},{signal:R}),re.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
      </div>
      ${Pa(t,n,r,"exercises")}`,re.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{x?.(),u(t,"exercises")},{signal:R}));return{focusTarget:M,dispose(){S.abort()}}}var es="jp-study-y13-home-pick-y";function Ki(e){try{return localStorage.getItem(`${es}${e}`)||""}catch{return""}}function Yi(e,t){try{localStorage.setItem(`${es}${e}`,t)}catch{}}var Vi={vocabulary:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16v12H4z M7 4h14v12 M8 11h8 M8 15h5"/></svg>',grammar:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14v16H5z M8 8h8 M8 12h8 M8 16h5"/></svg>',reading:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h6a3 3 0 0 1 3 3v12a4 4 0 0 0-3-2H3z M21 5h-6a3 3 0 0 0-3 3v12a4 4 0 0 1 3-2h6z"/></svg>',listening:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-3a8 8 0 0 1 16 0v3 M4 12h3v7H5a1 1 0 0 1-1-1z M20 12h-3v7h2a1 1 0 0 0 1-1z"/></svg>',exercises:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 15-1 5 5-1L20 8l-4-4z M13 7l4 4 M13 20h7"/></svg>'};function En(e,{catalog:t,activeYear:a,recentEntries:n=[],byKey:r}){let s=t.filter(F=>F.schoolYear===a),i=[...new Set(s.map(F=>F.book))],l=n.find(F=>r.get(F.key)?.schoolYear===a),b=Ki(a),u=s.find(F=>F.key===b)||l&&r.get(l.key)||s[0],E=F=>{let Q=$n[F.key];return{v:F.modules?.vocabulary?.count||Q?.v||0,g:F.modules?.grammar?.count||Q?.g||0,hint:Q?.title?Q.s:"",s:ga(F)||Q?.s||""}},x=F=>wt(F)?"reading":"vocabulary",L=(F,Q,d)=>!wt(F)&&Q==="listening"?d==="practice"?"原創聆聽":"課本會話":!wt(F)&&Q==="reading"?"延伸閱讀":Qe[Q]||Q,m=F=>{let Q=E(F),d=Jr(F),D=x(F);return{enterHref:we(F.key,D),titleHtml:`<span class="y13-home-sub-ja" lang="ja">${o(Q.s)}</span>
        ${Q.hint?`<span class="y13-home-book-tag">${o(Q.hint)}</span>`:""}`,modulesHtml:d.map(([X,O])=>`<a class="y13-home-mod-link" href="${we(F.key,X)}" data-module="${X}">
        ${Vi[X]||""}<span>${O}</span><span class="y13-home-mod-arrow" aria-hidden="true">→</span>
      </a>`).join(""),tabCount:d.length}},j=m(u),y=n[0]||null,S=y?r.get(y.key):null,R=S?ga(S):"",ee=!!(S&&S.schoolYear!==a);e.innerHTML=`<div class="y13-home-shell" data-y13-home="true" data-active-year="${a}">
    <header class="y13-home-header">
      <div class="y13-home-brand">
        <p class="y13-home-eyebrow">大家的日本語 · 第 1–4 學年</p>
        <h1>日本語溫習室</h1>
      </div>
      <nav class="course-year-cards y13-year-pills" data-course-nav="years" aria-label="按學年瀏覽">
        ${[1,2,3,4].map(F=>`<a class="course-year-card" data-course-year="${F}" href="${at(F)}"
          aria-expanded="${a===F}" aria-controls="course-list"><b>第 ${F} 學年</b><span>${t.filter(Q=>Q.schoolYear===F).length} 課</span></a>`).join("")}
      </nav>
    </header>

    <section class="y13-home-picker" aria-labelledby="y13-picker-heading">
      <div class="y13-home-picker-head">
        <select class="y13-home-select" data-y13-home-select aria-label="選擇課次">
          ${i.map(F=>{let Q=s.filter(d=>d.book===F);return`<optgroup label="${o(F)}">${Q.map(d=>{let D=`${d.book} · 第 ${d.lesson} 課`;return`<option value="${o(d.key)}"${d.key===u.key?" selected":""}>${o(D)}</option>`}).join("")}</optgroup>`}).join("")}
        </select>
        <a class="y13-home-enter" data-y13-home-enter href="${j.enterHref}">進入本課 <span aria-hidden="true">→</span></a>
      </div>
      <h2 id="y13-picker-heading" class="y13-home-lesson-title" data-y13-home-title>${j.titleHtml}</h2>
      <nav class="y13-home-modules" data-y13-home-modules data-count="${j.tabCount}" aria-label="本課學習功能">
        ${j.modulesHtml}
      </nav>
    </section>

    ${S?`<section class="y13-resume-bar" data-course-nav="recent" aria-label="繼續上次學習">
      <a class="y13-resume-link" href="${we(y.key,y.module,y.itemId)}" data-resume-reader="${o(y.readerPosition||"")}">
        <span class="y13-resume-tag">繼續上次${ee?` · 第 ${S.schoolYear} 學年`:""}</span>
        <strong class="y13-resume-text">${o(S.book)} 第 ${S.lesson} 課${R?`・${o(R)}`:""} · ${L(S,y.module,y.itemId)}</strong>
        <span class="y13-resume-arrow" aria-hidden="true">→</span>
      </a>
    </section>`:""}

    <section id="course-list" class="y13-dir-groups" data-course-nav="directory" tabindex="-1" aria-label="第 ${a} 學年全部課次">
      ${i.map(F=>{let Q=s.filter(O=>O.book===F),d=Q[0]?.lesson,D=Q[Q.length-1]?.lesson,X=d&&D?`第 ${d}–${D} 課`:`${Q.length} 課`;return`<section class="y13-dir-group">
          <div class="y13-dir-group-head">
            <h3>${o(F)}</h3>
            <span>${X}</span>
          </div>
          <ul class="y13-dir-list">
            ${Q.map(O=>{let v=E(O);return`<li>
                <a class="y13-dir-row" href="${we(O.key,x(O))}" data-lesson-key="${o(O.key)}">
                  <span class="y13-dir-num">第 ${O.lesson} 課</span>
                  <span class="y13-dir-sub" lang="ja">${o(v.s||O.book)}${v.hint?`<small>${o(v.hint)}</small>`:""}</span>
                  <span class="y13-dir-counts">${v.v} 詞 · ${v.g} 文法</span>
                  <span class="y13-dir-arrow" aria-hidden="true">→</span>
                </a>
              </li>`}).join("")}
          </ul>
        </section>`}).join("")}
    </section>
  </div>`;let H=e.querySelector("[data-y13-home-select]"),C=e.querySelector("[data-y13-home-enter]"),re=e.querySelector("[data-y13-home-title]"),M=e.querySelector("[data-y13-home-modules]");H?.addEventListener("change",()=>{let F=r.get(H.value);if(!F)return;Yi(a,F.key);let Q=m(F);C&&(C.href=Q.enterHref),re&&(re.innerHTML=Q.titleHtml),M&&(M.dataset.count=String(Q.tabCount),M.innerHTML=Q.modulesHtml)})}var rs="jp-study-intermediate-reader-text-size-v1",ss="jp-study-listening-stars-v1:",is="jp-study-listening-answers-v1:",Na=[.25,.5,.75,1,1.25,1.5,1.75,2],ts={池田:"<ruby>池田<rt>いけだ</rt></ruby>",通行人:"<ruby>通行人<rt>つうこうにん</rt></ruby>",課長:"<ruby>課長<rt>かちょう</rt></ruby>",渡辺:"<ruby>渡辺<rt>わたなべ</rt></ruby>",広田:"<ruby>広田<rt>ひろた</rt></ruby>",係員:"<ruby>係員<rt>かかりいん</rt></ruby>",店員:"<ruby>店員<rt>てんいん</rt></ruby>",管理人:"<ruby>管理人<rt>かんりにん</rt></ruby>",山田一郎:"<ruby>山田一郎<rt>やまだいちろう</rt></ruby>",山田友子:"<ruby>山田友子<rt>やまだともこ</rt></ruby>",野村:"<ruby>野村<rt>のむら</rt></ruby>",佐野:"<ruby>佐野<rt>さの</rt></ruby>",山田:"<ruby>山田<rt>やまだ</rt></ruby>",秘書:"<ruby>秘書<rt>ひしょ</rt></ruby>",森教授:"<ruby>森教授<rt>もりきょうじゅ</rt></ruby>",佐藤:"<ruby>佐藤<rt>さとう</rt></ruby>",留守番電話サービス:"<ruby>留守番電話<rt>るすばんでんわ</rt></ruby>サービス"};function os(e,t){return t&&ts[e]?ts[e]:o(e)}function An(e){if(!Array.isArray(e))return null;for(let t of e)if(t&&typeof t=="object"&&t.focusId)return t.focusId;return null}function ls(e){let t=Na.includes(Number(e))?Number(e):1;return Na.map(a=>`<option value="${a}"${Math.abs(a-t)<.01?" selected":""}>${a}×</option>`).join("")}function Zi(){try{let e=Number(localStorage.getItem(rs));return e>=.95&&e<=1.9?e:1.15}catch{return 1.15}}function as(e){try{localStorage.setItem(rs,String(e))}catch{}}function cs(e){try{let t=JSON.parse(localStorage.getItem(ss+e)||"[]");return new Set(Array.isArray(t)?t.filter(a=>typeof a=="string"):[])}catch{return new Set}}function Ha(e,t){try{localStorage.setItem(ss+e,JSON.stringify([...t]))}catch{}}function Ui(e){try{let t=JSON.parse(localStorage.getItem(is+e)||"{}"),a=new Map;if(t&&typeof t=="object")for(let[n,r]of Object.entries(t))Number.isInteger(r)&&a.set(n,r);return a}catch{return new Map}}function ns(e,t){try{localStorage.setItem(is+e,JSON.stringify(Object.fromEntries(t)))}catch{}}function Ba(e){if(!Number.isFinite(e)||e<0)return"0:00";let t=Math.floor(e/60),a=Math.floor(e%60);return`${t}:${String(a).padStart(2,"0")}`}function ba(e,t,a="listening-focus-phrase"){return Array.isArray(e)?e.map(n=>{if(typeof n=="string")return o(n);if(n&&typeof n=="object"&&n.focusId&&Array.isArray(n.tokens)){let r=ba(n.tokens,t,a);return`<button type="button" class="${a}" data-focus-id="${o(n.focusId)}" aria-label="查看重點表現解說">${r}</button>`}return n&&typeof n=="object"&&typeof n.text=="string"?!t||!n.reading?o(n.text):`<ruby>${o(n.text)}<rt>${o(Et(n.reading))}</rt></ruby>`:""}).join(""):""}function Qt(e,t,a){return!Array.isArray(t)||!t.length?o(e):ba(t,a)}function Oa(e,t,a){if(!e)return"";let n=/^y(\d)-intermediate-1-l(\d{2})$/.exec(e);if(!n)return"";let[,r,s]=n;return`<a href="${we(e,"listening")}">${t}<small>第 ${r} 學年 · ${o(a)} · 第 ${Number(s)} 課</small></a>`}function Tn(e,t){if(It(t?.metadata?.key)||t?.useY13Header)return Gi(e,t);let{lesson:a,metadata:n,module:r,assetUrl:s,privateFetch:i,openTools:l,applyRate:b,getRate:u}=t,{key:E,year:x,course:L,lesson:m,previousKey:j,nextKey:y}=n,S=n.listening,R=S?.url||n.recording?.url||"",ee=S?.trackLabel?`課本原聲 · ${S.trackLabel}`:"課本原聲（ttrw.jp）",H=S?.title||`${n.title} · 聆聽`,C=S?.titleTokens||n.titleTokens,re=new AbortController,M=(te,he,Fe)=>te?.addEventListener(he,Fe,{signal:re.signal}),F=!0,Q=!1,d=!1,D="dialogue",X="part2",O=Zi(),v=new Set,z=cs(E),A=new Map,K=null,h=e.ownerDocument.createElement("section");h.id="intermediate-listening-entry",h.className="intermediate-listening-shell",h.dataset.lessonKey=E,h.dataset.view="listening",h.dataset.listeningModeState=D,h.dataset.companionTab=X,h.innerHTML=`<header class="intermediate-header">
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${at(x,E)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="intermediate-listening-menu">
            <span>第 ${m} 課 · ${o(S?.title||n.title)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="intermediate-listening-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${x} 學年 · ${o(L)}（聽力）</p>
            ${pt.map(te=>`<a href="${we(te.key,"listening")}"${te.key===E?' aria-current="page"':""}>
              <span>第 ${te.lesson} 課 · ${o(te.listening?.title||te.title)}</span>${te.key===E?"<small>目前</small>":""}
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
      ${Object.entries(Qe).map(([te,he])=>`<a href="${we(E,te)}"${te==="listening"?' aria-current="page"':""}>${he}</a>`).join("")}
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
        <p class="intermediate-kicker">第 ${x} 學年 · ${o(L)} · 第 ${m} 課 · 話す・聞く</p>
        <h1 class="official-reader-title" lang="ja" tabindex="-1" data-listening-title>${Qt(H,C,!0)}</h1>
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
        <p data-listening-source-note>大家的日本語 ${o(L)}，第 ${m} 課。設計階段原聲由天天日文（ttrw.jp）提供。</p>
      </details>

      <nav class="lesson-neighbours" aria-label="按教材次序轉課">
        ${Oa(j,"← 上一課",L)}${Oa(y,"下一課 →",L)}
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

  <div id="intermediate-listening-audio-dock" class="intermediate-audio-dock"${R?"":" hidden"}>
    <div class="intermediate-player"></div>
    <div class="audio-dock-bar">
      <button type="button" class="dock-play-btn" data-dock-play aria-label="播放或暫停課本原聲">▶</button>
      <div class="dock-center">
        <div class="dock-meta">
          <span class="dock-label" data-dock-label>${o(ee)}</span>
          <span class="dock-time" data-dock-time>0:00 / 0:00</span>
        </div>
        <div class="dock-track" data-dock-track role="slider" tabindex="0" aria-label="音訊進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="dock-fill" data-dock-fill></div>
        </div>
      </div>
      <button type="button" class="dock-pill" data-dock-rewind title="倒退 5 秒">-5s</button>
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">${ls(u?u():1)}</select>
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
  </div>`,e.replaceChildren(h);let k=te=>h.querySelector(te),pe=k("[data-listening-title]"),ie=k("[data-listening-pills]"),de=k("[data-listening-status]"),V=k("[data-listening-dialogue]"),Ce=k("[data-listening-next-cta]"),je=k("[data-listening-source-note]"),He=k('[data-panel="part2"]'),ge=k('[data-panel="focus"]'),se=k('[data-panel="bilingual"]'),Ae=k("[data-lesson-picker]"),qe=k("[data-lesson-picker-group]"),ke=k("[data-lesson-picker-menu]"),Z=k("[data-reader-display]"),Re=k("[data-reader-display-group]"),me=k("[data-reader-display-settings]"),Pe=k("[data-reader-theme]"),Ne=k("[data-reader-smaller]"),T=k("[data-reader-larger]"),w=k("[data-intermediate-tools]"),p=k("[data-focus-modal]"),$=k("[data-modal-star]"),G=null,be=k("#intermediate-listening-audio-dock"),$e=k("[data-dock-play]"),g=k("[data-dock-label]"),I=k("[data-dock-time]"),B=k("[data-dock-track]"),ce=k("[data-dock-fill]"),Se=k("[data-dock-speed]"),ue=k("[data-dock-rewind]"),Te=k("[data-dock-loop]"),Le=k("[data-audio-status]"),Y=null,U=null,fe=null,Ke=!1;function q(){fe!==null&&(clearTimeout(fe),fe=null)}function _(){V.querySelectorAll("[data-play-line]").forEach(te=>{let he=U?.kind==="line"&&U.id===te.dataset.playLine;te.setAttribute("aria-pressed",String(he)),te.textContent=he?"⏹":"▶"}),V.querySelectorAll(".listening-line-card").forEach(te=>{te.classList.toggle("is-playing",U?.kind==="line"&&U.id===te.dataset.lineId)}),V.querySelectorAll("[data-play-scene]").forEach(te=>{let he=U?.kind==="scene"&&U.id===te.dataset.playScene;te.setAttribute("aria-pressed",String(he)),te.textContent=he?"⏹ 停止":"▶ 播放本段"}),g&&(U?U.kind==="scene"?g.textContent=`正在播放：${U.label}`:g.textContent=`單句跟讀：${U.label}${Ke?"（重播中）":""}`:g.textContent=ee)}function ve(){if(q(),!(!U||!Y)){if(U.pendingSeek!==null){if(Y.readyState>=1){let te=U.pendingSeek;U.pendingSeek=null,U.seekingToTarget=!0,U.startedAt=Date.now();try{Y.currentTime=te}catch{}}fe=setTimeout(ve,25);return}if(U.seekingToTarget){let te=Y.currentTime>=U.start-1.2&&Y.currentTime<=U.end+.25;if(!Y.seeking&&(te||Date.now()-U.startedAt>1200))U.seekingToTarget=!1,Y.muted=!1;else{fe=setTimeout(ve,25);return}}if(!Y.seeking&&Y.currentTime>=U.end-.02){if(U.kind==="line"&&Ke){U.seekingToTarget=!0,U.startedAt=Date.now();try{Y.currentTime=U.start}catch{}fe=setTimeout(ve,25);return}U=null,Y.pause(),_();return}!Y.paused&&!Y.seeking&&(Y.muted=!1),Y.paused||(fe=setTimeout(ve,25))}}function le(te,he,Fe,c,P){if(!Y||!Number.isFinite(c)||!Number.isFinite(P))return;if(!Y.paused&&U?.kind===te&&U.id===he){U=null,q(),Y.muted=!1,Y.pause(),_();return}q();let ae={kind:te,id:he,label:Fe,start:c,end:P,pendingSeek:c,seekingToTarget:!0,startedAt:Date.now()};if(U=ae,Y.muted=!0,Y.readyState>=1)try{Y.currentTime=c,ae.pendingSeek=null}catch{}_(),Y.play().then(()=>{if(U===ae){if(ae.pendingSeek!==null&&Y.readyState>=1){let ye=ae.pendingSeek;ae.pendingSeek=null,ae.seekingToTarget=!0,ae.startedAt=Date.now();try{Y.currentTime=ye}catch{}}ve()}}).catch(()=>{U===ae&&(U=null,q(),Y.muted=!1,_())})}function W(){if(!Y)return;let te=!Y.paused&&!Y.ended;$e.textContent=te?"⏸":"▶";let he=Y.currentTime||0,Fe=Number.isFinite(Y.duration)?Y.duration:0;I.textContent=`${Ba(he)} / ${Ba(Fe)}`;let c=Fe>0?Math.min(100,he/Fe*100):0;ce.style.width=`${c}%`,B.setAttribute("aria-valuenow",String(Math.round(c)));let P=Y.playbackRate||1;Se&&Na.includes(Number(P))&&(Se.value=String(P))}if(R){Y=e.ownerDocument.createElement("audio"),Y.preload="metadata",Y.controls=!0,Y.src=R;for(let he of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])he in Y&&(Y[he]=!0);Y.setAttribute("aria-label",ee),k(".intermediate-player").append(Y),u&&b?.(Y),M(Y,"play",W),M(Y,"pause",()=>{W(),U&&U.pendingSeek===null&&!U.seekingToTarget&&(U=null,q(),Y.muted=!1,_())}),M(Y,"ended",()=>{U=null,q(),Y.muted=!1,_(),W()}),M(Y,"timeupdate",()=>{W(),U&&ve()});let te=()=>{if(W(),U?.pendingSeek!==null&&U&&Y.readyState>=1){let he=U.pendingSeek;U.pendingSeek=null,U.seekingToTarget=!0,U.startedAt=Date.now();try{Y.currentTime=he}catch{}}};M(Y,"loadedmetadata",te),M(Y,"canplay",te),M(Y,"seeked",()=>{if(U){if(U.pendingSeek!==null){te();return}if(Y.currentTime>=U.start-1.2&&Y.currentTime<=U.end+.25)U.seekingToTarget=!1,Y.muted=!1;else if(Date.now()-U.startedAt<1200)try{Y.currentTime=U.start}catch{}else U.seekingToTarget=!1,Y.muted=!1;ve()}}),M(Y,"ratechange",W),M(Y,"playing",()=>{Le.textContent=""}),M(Y,"error",()=>{Le.textContent="暫時播唔到原聲，請檢查連線後重試。"}),W()}M($e,"click",()=>{Y&&(U=null,q(),Y.muted=!1,_(),Y.paused?Y.play().catch(()=>{}):Y.pause())}),M(ue,"click",()=>{Y&&(U=null,q(),Y.muted=!1,_(),Y.currentTime=Math.max(0,(Y.currentTime||0)-5),W())}),M(Te,"click",()=>{Ke=!Ke,Te.setAttribute("aria-pressed",String(Ke)),_()}),M(Se,"change",()=>{if(!Y)return;let te=Number(Se.value)||1;Y.defaultPlaybackRate=te,Y.playbackRate=te;try{localStorage.setItem("jp-study-narration-rate-v1",String(te))}catch{}W()}),M(B,"click",te=>{if(!Y||!Number.isFinite(Y.duration)||Y.duration<=0)return;U=null,q(),Y.muted=!1,_();let he=B.getBoundingClientRect(),Fe=Math.max(0,Math.min(1,(te.clientX-he.left)/he.width));Y.currentTime=Fe*Y.duration,W()});function ne(){V.style.fontSize=`${O}rem`,Ne.disabled=O<=.96,T.disabled=O>=1.89}function xe(){if(!Pe)return;let te=document.documentElement.dataset.theme==="dark";Pe.textContent=te?"切換日間模式":"切換夜間模式"}ne(),xe(),M(Ne,"click",()=>{O=Math.max(.95,Math.round((O-.1)*100)/100),as(O),ne()}),M(T,"click",()=>{O=Math.min(1.9,Math.round((O+.1)*100)/100),as(O),ne()}),M(Pe,"click",()=>{let te=document.querySelector("#theme-toggle");te&&te.click(),xe()}),M(w,"click",()=>l?.()),M(Ae,"click",()=>{let te=ke.hidden;ke.hidden=!te,Ae.setAttribute("aria-expanded",String(te))}),M(Z,"click",()=>{let te=me.hidden;me.hidden=!te,Z.setAttribute("aria-expanded",String(te))}),M(document,"pointerdown",te=>{!ke.hidden&&!qe.contains(te.target)&&(ke.hidden=!0,Ae.setAttribute("aria-expanded","false")),!me.hidden&&!Re.contains(te.target)&&(me.hidden=!0,Z.setAttribute("aria-expanded","false"))}),M(document,"keydown",te=>{te.key==="Escape"&&(p.hidden||J(),ke.hidden=!0,Ae.setAttribute("aria-expanded","false"),me.hidden=!0,Z.setAttribute("aria-expanded","false"))});function oe(){h.dataset.listeningModeState=D,h.dataset.companionTab=X,h.querySelectorAll("[data-listening-mode]").forEach(te=>{te.setAttribute("aria-pressed",String(te.dataset.listeningMode===D))}),h.querySelectorAll("[data-companion-tab]").forEach(te=>{te.setAttribute("aria-selected",String(te.dataset.companionTab===X))}),He.hidden=X!=="part2",ge.hidden=X!=="focus",se.hidden=X!=="bilingual"}h.querySelectorAll("[data-listening-mode]").forEach(te=>{M(te,"click",()=>{D=te.dataset.listeningMode,oe(),window.scrollTo({top:0,behavior:"smooth"})})}),h.querySelectorAll("[data-companion-tab]").forEach(te=>{M(te,"click",()=>{X=te.dataset.companionTab,oe()})}),M(k("[data-go-study]"),"click",()=>{D="study",X="part2",oe(),He.scrollIntoView({behavior:"smooth",block:"start"})});let De=k("[data-toggle-furigana]"),Ee=k("[data-toggle-translation]"),Ye=k("[data-toggle-blanks]");M(De,"click",()=>{F=!F,De.setAttribute("aria-pressed",String(F)),_e(),K?.title&&(pe.innerHTML=Qt(K.title,K.titleTokens,F))}),M(Ee,"click",()=>{Q=!Q,Ee.setAttribute("aria-pressed",String(Q)),_e()}),M(Ye,"click",()=>{d=!d,Ye.setAttribute("aria-pressed",String(d)),V.classList.toggle("is-hiding-blanks",d)});function Ve(te){let he=K?.focusExpressions?.find(Fe=>Fe.id===te);he&&(G=he.id,k("[data-modal-badge]").textContent=`重點表現 ${he.num}`,k("[data-modal-jp]").textContent=he.jp,k("[data-modal-kana]").textContent=he.kana,k("[data-modal-zh]").textContent=he.zh,k("[data-modal-use]").textContent=he.use,k("[data-modal-point]").textContent=he.point,ze(),p.hidden=!1)}function J(){p.hidden=!0,G=null}function ze(){if(!G)return;let te=z.has(G);$.textContent=te?"★ 已收藏":"☆ 收藏這句",$.setAttribute("aria-pressed",String(te))}M(k("[data-modal-close]"),"click",J),M(k("[data-modal-done]"),"click",J),M(p,"click",te=>{te.target===p&&J()}),M($,"click",()=>{G&&(z.has(G)?z.delete(G):z.add(G),Ha(E,z),ze(),Xe())});function _e(){if(!K?.scenes?.length)return;V.classList.toggle("is-hiding-blanks",d);let te=new Map;for(let he of K.scenes)for(let Fe of he.lines)te.has(Fe.speaker)||te.set(Fe.speaker,te.size%3);V.innerHTML=K.scenes.map((he,Fe)=>`<section class="listening-scene">
      <header class="listening-scene-head">
        <div class="listening-scene-titles">
          <span class="listening-scene-jp" lang="ja">[${o(he.label)}]</span>
          ${he.zhLabel?`<span class="listening-scene-zh">${o(he.zhLabel)}</span>`:""}
        </div>
        ${R&&Number.isFinite(he.start)&&Number.isFinite(he.end)?`<button type="button" class="paragraph-audio-button" data-play-scene="${o(he.id)}" aria-pressed="${U?.kind==="scene"&&U.id===he.id}" aria-label="播放場景 ${Fe+1}">▶ 播放本段</button>`:""}
      </header>
      <div class="listening-lines">
        ${he.lines.map(c=>{let P=Q||v.has(c.id),ae=U?.kind==="line"&&U.id===c.id,ye=R&&Number.isFinite(c.start)&&Number.isFinite(c.end),Ie=An(c.tokens),Ge=te.get(c.speaker)??0;return`<article class="listening-line-card${ae?" is-playing":""}" data-line-id="${o(c.id)}">
            <div class="listening-line-head">
              <span class="listening-speaker" data-speaker-tone="${Ge}" lang="ja">${os(c.speaker,F)}</span>
              <div class="listening-line-actions">
                ${ye?`<button type="button" class="listening-action-btn listening-line-play" data-play-line="${o(c.id)}" aria-pressed="${ae}" title="只播放這一句" aria-label="播放這一句">${ae?"⏹":"▶"}</button>`:""}
                <button type="button" class="listening-action-btn" data-peek-line="${o(c.id)}" aria-pressed="${P}" title="查看中文翻譯">譯</button>
                ${Ie?`<button type="button" class="listening-action-btn" data-focus-id="${o(Ie)}" title="查看重點表現筆記" aria-label="查看重點表現筆記">筆</button>`:""}
              </div>
            </div>
            <div class="listening-utterance" lang="ja">${ba(c.tokens,F)}</div>
            ${P&&c.zh?`<p class="listening-line-zh">${o(c.zh)}</p>`:""}
          </article>`}).join("")}
      </div>
    </section>`).join("")}M(V,"click",te=>{let he=te.target.closest("[data-focus-id]");if(he){Ve(he.dataset.focusId);return}let Fe=te.target.closest("[data-play-scene]");if(Fe){let ae=K?.scenes?.find(ye=>ye.id===Fe.dataset.playScene);ae&&le("scene",ae.id,ae.label,ae.start,ae.end);return}let c=te.target.closest("[data-play-line]");if(c){for(let ae of K?.scenes||[]){let ye=ae.lines.find(Ie=>Ie.id===c.dataset.playLine);if(ye){le("line",ye.id,`${ye.speaker}`,ye.start,ye.end);return}}return}let P=te.target.closest("[data-peek-line]");if(P){let ae=P.dataset.peekLine;v.has(ae)?v.delete(ae):v.add(ae),_e()}});function Me(){if(!K?.part2?.sections?.length){He.innerHTML='<p class="course-note">本課暫未加入「聞いてみましょう」互動理解題。</p>';return}let te=K.part2.sections.reduce((Fe,c)=>Fe+c.questions.length,0),he=K.part2.sections.reduce((Fe,c)=>Fe+c.questions.filter(P=>A.get(P.id)===P.answer).length,0);He.innerHTML=`<div class="listening-part2-head">
      <p class="listening-part2-intro">${o(K.part2.intro||"")}</p>
      <div class="listening-part2-score">
        <span>答對 ${he} / ${te} 題</span>
        ${A.size?'<button type="button" class="listening-reset-btn" data-reset-part2>重新作答</button>':""}
      </div>
    </div>
    ${K.part2.sections.map(Fe=>`<section class="listening-quiz-section">
      <h3 class="listening-quiz-heading">${o(Fe.title)}</h3>
      ${Fe.questions.map(c=>{let P=A.has(c.id)?A.get(c.id):null;return`<article class="listening-quiz-card">
          <p class="listening-quiz-prompt">${o(c.prompt)}</p>
          <div class="listening-quiz-options">
            ${c.options.map((ae,ye)=>{let Ie="listening-quiz-opt";return P!==null&&(ye===c.answer?Ie+=" is-correct":ye===P&&(Ie+=" is-wrong")),`<button type="button" class="${Ie}" data-quiz-q="${o(c.id)}" data-quiz-opt="${ye}"${P!==null?" disabled":""}>${o(ae)}</button>`}).join("")}
          </div>
          ${P!==null?`<p class="listening-quiz-explain ${P===c.answer?"is-ok":"is-bad"}">
            <strong>${P===c.answer?"✓ 答對了！":"✕ 再看看原對話："}</strong>${o(c.explain)}
          </p>`:""}
        </article>`}).join("")}
    </section>`).join("")}`}M(He,"click",te=>{if(te.target.closest("[data-reset-part2]")){A.clear(),Me();return}let he=te.target.closest("[data-quiz-q]");he&&(A.set(he.dataset.quizQ,Number(he.dataset.quizOpt)),Me())});function Xe(){let te=K?.focusExpressions||[];if(!te.length){ge.innerHTML='<p class="course-note">本課暫未加入重點句子清單。</p>';return}ge.innerHTML=`<div class="listening-focus-list">
      ${te.map(he=>{let Fe=z.has(he.id);return`<article class="listening-focus-card">
          <div class="listening-focus-card-top">
            <span class="listening-focus-num">${o(he.num)}</span>
            <button type="button" class="listening-star-icon" data-star-id="${o(he.id)}" aria-pressed="${Fe}" title="收藏重點句">${Fe?"★":"☆"}</button>
          </div>
          <p class="listening-focus-jp" lang="ja">${o(he.jp)}</p>
          <p class="listening-focus-zh">${o(he.zh)}</p>
          <p class="listening-focus-use">${o(he.use)}</p>
          <button type="button" class="listening-focus-more" data-open-focus="${o(he.id)}">查看詳細用法 →</button>
        </article>`}).join("")}
    </div>`}M(ge,"click",te=>{let he=te.target.closest("[data-star-id]");if(he){let c=he.dataset.starId;z.has(c)?z.delete(c):z.add(c),Ha(E,z),Xe();return}let Fe=te.target.closest("[data-open-focus]");Fe&&Ve(Fe.dataset.openFocus)});function it(){if(!K?.scenes?.length){se.innerHTML='<p class="course-note">本課暫未加入雙語對照。</p>';return}se.innerHTML=K.scenes.map(te=>`<section class="bilingual-block">
      <div class="bilingual-scene-title">[${o(te.label)}] ${te.zhLabel?`· ${o(te.zhLabel)}`:""}</div>
      ${te.lines.map(he=>`<div class="bilingual-pair">
        <p class="bilingual-ja" lang="ja"><strong>${o(he.speaker)}：</strong>${ba(he.tokens,!1)}</p>
        <p class="bilingual-zh">${o(he.zh||"")}</p>
      </div>`).join("")}
    </section>`).join("")}function et(){de.hidden=!0,ie.hidden=!0,V.hidden=!1,Ce.hidden=!0,V.innerHTML=`<div class="listening-fallback-card">
      <h2>本課「話す・聞く」腳本整理中</h2>
      <p>目前 <strong>第 5 課（どう行ったらいいでしょうか）</strong> 已完成完整會話、底線重點句解說與「聞いてみましょう」互動理解練習。</p>
      <p>${R?"你仍可使用下方音訊播放器先聆聽本課原聲。":"本課音訊整理中。"}</p>
      <div class="listening-fallback-actions">
        <a class="course-primary" href="${we("y4-intermediate-1-l05","listening")}">前往第 5 課聆聽</a>
        <a class="course-hero-sub" href="${we(E,"reading")}">切換至本課閱讀</a>
      </div>
    </div>`,He.innerHTML='<p class="course-note">本課聆聽理解題尚未加入，請先使用下方音訊或切換至第 5 課體驗完整功能。</p>',ge.innerHTML='<p class="course-note">本課重點表現尚未加入。</p>',se.innerHTML='<p class="course-note">本課雙語對照尚未加入。</p>'}async function jt(){let te=r?.dialogueId||a?.local?.listening?.dialogueId,he=S?.publicListening,Fe=null;if(te)try{Fe=await(await i(s(te),"application/json")).json()}catch{Fe=null}if((!Fe||Fe.version!==1)&&he&&!re.signal.aborted)try{let c=await fetch(he,{cache:"no-cache",mode:"cors",credentials:"omit",signal:re.signal});c.ok&&(Fe=await c.json())}catch{Fe=null}if(!re.signal.aborted){if(Fe?.version!==1||!Array.isArray(Fe.scenes)){et();return}K=Fe,de.hidden=!0,ie.hidden=!1,V.hidden=!1,Ce.hidden=!1,K.title&&(pe.innerHTML=Qt(K.title,K.titleTokens,F)),K.printedPages?.length&&(je.textContent=`大家的日本語 ${L}，第 ${m} 課「話す・聞く」（印刷第 ${K.printedPages.join("、")} 頁）。原聲（${K.trackLabel||"ttrw.jp"}）由天天日文提供。`),_e(),Me(),Xe(),it()}}return oe(),jt(),{focusTarget:pe,dispose(){re.abort(),q(),Y&&(Y.pause(),Y.removeAttribute("src"),Y.load())}}}function Gi(e,{lesson:t,metadata:a,module:n,assetUrl:r,privateFetch:s,openTools:i,applyRate:l,getRate:b,useY13Header:u=!1,catalog:E=[]}){let{key:x,course:L,lesson:m,previousKey:j,nextKey:y}=a,S=a.listening,R=S?.url||a.recording?.url||"",ee=S?.trackLabel?`課本原聲 · ${S.trackLabel}`:"課本原聲",H=S?.title||a.title,C=S?.titleTokens||a.titleTokens,re=new AbortController,M=(W,ne,xe)=>W?.addEventListener(ne,xe,{signal:re.signal}),F=!0,Q=!1,d=!0,D="dialogue",X=new Set,O=cs(x),v=Ui(x),z=null,A=null,K=null,h=e.ownerDocument.createElement("section");h.id="intermediate-listening-entry",h.className="intermediate-listening-shell jpy5-pilot-shell",h.dataset.lessonKey=x,h.dataset.view="listening",u?h.dataset.y13Study="true":h.dataset.jpy5Pilot="true",h.innerHTML=`${u?ya(t,E,"listening"):Wt(a,"listening")}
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
      <h2 class="jpy5-dialogue-heading" lang="ja" tabindex="-1" data-listening-title style="margin:.22em auto .42em;color:var(--book-ink);font:600 clamp(1.75rem,3.6vw,2.75rem)/1.4 var(--book-ja)">${Qt(H,C,!0)}</h2>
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
      <p data-listening-source-note>大家的日本語 ${o(L)}，第 ${m} 課「話す・聞く」。課本原聲由天天日文提供。</p>
    </details>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${Oa(j,"← 上一課",L)}${Oa(y,"下一課 →",L)}
    </nav>
  </footer>

  <div id="intermediate-listening-audio-dock" class="intermediate-audio-dock jpy5-audio-dock"${R?"":" hidden"}>
    <div class="intermediate-player"></div>
    <div class="audio-dock-bar">
      <button type="button" class="dock-play-btn" data-dock-play aria-label="播放或暫停課本原聲">▶</button>
      <div class="dock-center">
        <div class="dock-meta">
          <span class="dock-label" data-dock-label>${o(ee)}</span>
          <span class="dock-time" data-dock-time>0:00 / 0:00</span>
        </div>
        <div class="dock-track" data-dock-track role="slider" tabindex="0" aria-label="音訊進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="dock-fill" data-dock-fill></div>
        </div>
      </div>
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">${ls(b?b():1)}</select>
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">${Ia}<span>句</span></button>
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
  </dialog>`,e.replaceChildren(h);let k=W=>h.querySelector(W),pe=k("[data-listening-title]"),ie=k("[data-listening-pills]"),de=k("[data-listening-status]"),V=k("[data-listening-dialogue]"),Ce=k('[data-listen-pane="activities"]'),je=k("[data-listen-activities]"),He=k("[data-listen-focus]"),ge=k("[data-listen-more]"),se=k("[data-listening-source-note]"),Ae=k("[data-focus-dialog]"),qe=k("[data-modal-star]");qt(h,{signal:re.signal,initialSize:Bt(1.15),onOpenTools:i});let ke=k("[data-dock-play]"),Z=k("[data-dock-label]"),Re=k("[data-dock-time]"),me=k("[data-dock-track]"),Pe=k("[data-dock-fill]"),Ne=k("[data-dock-speed]"),T=k("[data-dock-loop]"),w=k("[data-audio-status]"),p=null,$=null,G=null,be=!1;function $e(){G!==null&&(clearTimeout(G),G=null)}function g(){h.querySelectorAll("[data-play-line]").forEach(W=>{let ne=$?.kind==="line"&&$.id===W.dataset.playLine;W.setAttribute("aria-pressed",String(ne)),W.textContent=W.hasAttribute("data-focus-play")?ne?"⏹ 停止":"▶ 聽原句":ne?"⏹":"▶"}),V.querySelectorAll(".jpy5-dialogue-card").forEach(W=>{W.classList.toggle("is-playing",$?.kind==="line"&&$.id===W.dataset.lineId)}),V.querySelectorAll("[data-play-scene]").forEach(W=>{let ne=$?.kind==="scene"&&$.id===W.dataset.playScene;W.setAttribute("aria-pressed",String(ne)),W.textContent=ne?"⏹ 停止":"▶ 播放本段"}),Z&&($?$.kind==="scene"?Z.textContent=`正在播放：${$.label}`:Z.textContent=`單句播放：${$.label}${be?"（重播中）":""}`:Z.textContent=ee)}function I(){if($e(),!(!$||!p)){if($.pendingSeek!==null){if(p.readyState>=1){let W=$.pendingSeek;$.pendingSeek=null,$.seekingToTarget=!0,$.startedAt=Date.now();try{p.currentTime=W}catch{}}G=setTimeout(I,25);return}if($.seekingToTarget){let W=p.currentTime>=$.start-1.2&&p.currentTime<=$.end+.25;if(!p.seeking&&(W||Date.now()-$.startedAt>1200))$.seekingToTarget=!1,p.muted=!1;else{G=setTimeout(I,25);return}}if(!p.seeking&&p.currentTime>=$.end-.02){if($.kind==="line"&&be){$.seekingToTarget=!0,$.startedAt=Date.now();try{p.currentTime=$.start}catch{}G=setTimeout(I,25);return}$=null,p.pause(),g();return}!p.paused&&!p.seeking&&(p.muted=!1),p.paused||(G=setTimeout(I,25))}}function B(W,ne,xe,oe,De){if(!p||!Number.isFinite(oe)||!Number.isFinite(De))return;if(!p.paused&&$?.kind===W&&$.id===ne){$=null,$e(),p.muted=!1,p.pause(),g();return}$e();let Ee={kind:W,id:ne,label:xe,start:oe,end:De,pendingSeek:oe,seekingToTarget:!0,startedAt:Date.now()};if($=Ee,p.muted=!0,p.readyState>=1)try{p.currentTime=oe,Ee.pendingSeek=null}catch{}g(),p.play().then(()=>{if($===Ee){if(Ee.pendingSeek!==null&&p.readyState>=1){let Ye=Ee.pendingSeek;Ee.pendingSeek=null,Ee.seekingToTarget=!0,Ee.startedAt=Date.now();try{p.currentTime=Ye}catch{}}I()}}).catch(()=>{$===Ee&&($=null,$e(),p.muted=!1,g())})}function ce(){if(!p)return;let W=!p.paused&&!p.ended;ke.textContent=W?"⏸":"▶";let ne=p.currentTime||0,xe=Number.isFinite(p.duration)&&p.duration>0?p.duration:z?.duration||0;Re.textContent=`${Ba(ne)} / ${Ba(xe)}`;let oe=xe>0?Math.min(100,ne/xe*100):0;Pe.style.width=`${oe}%`,me.setAttribute("aria-valuenow",String(Math.round(oe)));let De=p.playbackRate||1;Ne&&Na.includes(Number(De))&&(Ne.value=String(De))}if(R){p=e.ownerDocument.createElement("audio"),p.preload="metadata",p.controls=!0,p.src=R;for(let ne of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])ne in p&&(p[ne]=!0);p.setAttribute("aria-label",ee),k(".intermediate-player").append(p),b&&l?.(p),M(p,"play",ce),M(p,"pause",()=>{ce(),$&&$.pendingSeek===null&&!$.seekingToTarget&&($=null,$e(),p.muted=!1,g())}),M(p,"ended",()=>{$=null,$e(),p.muted=!1,g(),ce()}),M(p,"timeupdate",()=>{ce(),$&&I()});let W=()=>{if(ce(),$?.pendingSeek!==null&&$&&p.readyState>=1){let ne=$.pendingSeek;$.pendingSeek=null,$.seekingToTarget=!0,$.startedAt=Date.now();try{p.currentTime=ne}catch{}}};M(p,"loadedmetadata",W),M(p,"canplay",W),M(p,"seeked",()=>{if($){if($.pendingSeek!==null){W();return}if(p.currentTime>=$.start-1.2&&p.currentTime<=$.end+.25)$.seekingToTarget=!1,p.muted=!1;else if(Date.now()-$.startedAt<1200)try{p.currentTime=$.start}catch{}else $.seekingToTarget=!1,p.muted=!1;I()}}),M(p,"ratechange",ce),M(p,"playing",()=>{w.textContent=""}),M(p,"error",()=>{w.textContent="暫時播唔到原聲，請檢查連線後重試。"}),ce()}M(ke,"click",()=>{p&&($=null,$e(),p.muted=!1,g(),p.paused?p.play().catch(()=>{}):p.pause())}),M(T,"click",()=>{be=!be,T.setAttribute("aria-pressed",String(be)),g()}),M(Ne,"change",()=>{if(!p)return;let W=Number(Ne.value)||1;p.defaultPlaybackRate=W,p.playbackRate=W;for(let ne of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])ne in p&&(p[ne]=!0);try{localStorage.setItem("jp-study-narration-rate-v1",String(W))}catch{}ce()}),M(me,"click",W=>{if(!p)return;let ne=Number.isFinite(p.duration)&&p.duration>0?p.duration:z?.duration||0;if(!ne)return;$=null,$e(),p.muted=!1,g();let xe=me.getBoundingClientRect(),oe=Math.max(0,Math.min(1,(W.clientX-xe.left)/xe.width));p.currentTime=oe*ne,ce()});function Se(W){D=["dialogue","activities","focus"].includes(W)?W:"dialogue",h.querySelectorAll("[data-listen-pane]").forEach(ne=>{ne.hidden=ne.dataset.listenPane!==D}),h.querySelectorAll("[data-listen-tab]").forEach(ne=>{ne.setAttribute("aria-pressed",String(ne.dataset.listenTab===D))}),ge&&(ge.classList.toggle("is-active",D==="focus"),ge.open=!1),D==="activities"?A?.updateActive():A?.closeSheet(!1)}h.querySelectorAll("[data-listen-tab]").forEach(W=>{M(W,"click",()=>Se(W.dataset.listenTab))});let ue=k("[data-toggle-furigana]"),Te=k("[data-toggle-translation]"),Le=k("[data-toggle-underlines]");M(ue,"click",()=>{F=!F,ue.setAttribute("aria-pressed",String(F)),q(),z?.title&&(pe.innerHTML=Qt(z.title,z.titleTokens,F))}),M(Te,"click",()=>{Q=!Q,Te.setAttribute("aria-pressed",String(Q)),Q||X.clear(),q()}),M(Le,"click",()=>{d=!d,Le.setAttribute("aria-pressed",String(d)),V.classList.toggle("is-hiding-underlines",!d)});function Y(){if(!K)return;let W=O.has(K);qe.textContent=W?"★ 已收藏":"☆ 收藏這句",qe.setAttribute("aria-pressed",String(W))}function U(W){let ne=z?.focusExpressions?.find(xe=>xe.id===W);ne&&(K=ne.id,k("[data-modal-badge]").textContent=`重點表現 ${ne.num}`,k("[data-modal-jp]").textContent=ne.jp,k("[data-modal-kana]").textContent=ne.kana,k("[data-modal-zh]").textContent=ne.zh,k("[data-modal-use]").textContent=ne.use,k("[data-modal-point]").textContent=ne.point,Y(),Ae.open||Ae.showModal?.())}function fe(){Ae.open&&Ae.close(),K=null}M(k("[data-modal-close]"),"click",fe),M(k("[data-modal-done]"),"click",fe),M(Ae,"click",W=>{W.target===Ae&&fe()}),M(qe,"click",()=>{K&&(O.has(K)?O.delete(K):O.add(K),Ha(x,O),Y(),ve())});function Ke(W){for(let ne of z?.scenes||[])for(let xe of ne.lines||[])if(An(xe.tokens)===W)return xe;return null}function q(){if(!z?.scenes?.length)return;V.classList.toggle("is-hiding-underlines",!d);let W=new Map;for(let ne of z.scenes)for(let xe of ne.lines)W.has(xe.speaker)||W.set(xe.speaker,W.size%3);V.innerHTML=z.scenes.map((ne,xe)=>`<section class="jpy5-scene-block">
      <header class="jpy5-scene-head">
        <div class="jpy5-scene-title"><span lang="ja">${o(ne.label)}</span>${ne.zhLabel?` · ${o(ne.zhLabel)}`:""}</div>
        ${R&&Number.isFinite(ne.start)&&Number.isFinite(ne.end)?`<button type="button" class="jpy5-scene-play" data-play-scene="${o(ne.id)}" aria-pressed="${$?.kind==="scene"&&$.id===ne.id}" aria-label="播放場景 ${xe+1}">▶ 播放本段</button>`:""}
      </header>
      <div class="jpy5-dialogue-list">
        ${ne.lines.map(oe=>{let De=Q||X.has(oe.id),Ee=$?.kind==="line"&&$.id===oe.id,Ye=R&&Number.isFinite(oe.start)&&Number.isFinite(oe.end),Ve=An(oe.tokens),J=W.get(oe.speaker)??0;return`<article class="jpy5-dialogue-card${Ee?" is-playing":""}" data-line-id="${o(oe.id)}">
            <div class="jpy5-dialogue-head">
              <span class="jpy5-speaker-badge" data-speaker-tone="${J}" lang="ja">${os(oe.speaker,F)}</span>
              <div class="jpy5-line-tools">
                ${Ye?`<button type="button" class="jpy5-line-btn" data-play-line="${o(oe.id)}" aria-pressed="${Ee}" title="播放這一句" aria-label="播放這一句">${Ee?"⏹":"▶"}</button>`:""}
                <button type="button" class="jpy5-line-btn" data-peek-line="${o(oe.id)}" aria-pressed="${De}" title="查看翻譯">譯</button>
                ${Ve?`<button type="button" class="jpy5-line-btn" data-focus-id="${o(Ve)}" title="表現筆記" aria-label="查看表現筆記">筆</button>`:""}
              </div>
            </div>
            <p class="jpy5-utterance" lang="ja">${ba(oe.tokens,F,"jpy5-focus-phrase")}</p>
            ${De&&oe.zh?`<p class="jpy5-line-zh">${o(oe.zh)}</p>`:""}
          </article>`}).join("")}
      </div>
    </section>`).join("")}M(V,"click",W=>{let ne=W.target.closest("[data-focus-id]");if(ne){U(ne.dataset.focusId);return}let xe=W.target.closest("[data-play-scene]");if(xe){let Ee=z?.scenes?.find(Ye=>Ye.id===xe.dataset.playScene);Ee&&B("scene",Ee.id,Ee.label,Ee.start,Ee.end);return}let oe=W.target.closest("[data-play-line]");if(oe){for(let Ee of z?.scenes||[]){let Ye=Ee.lines.find(Ve=>Ve.id===oe.dataset.playLine);if(Ye){B("line",Ye.id,Ye.speaker,Ye.start,Ye.end);return}}return}let De=W.target.closest("[data-peek-line]");if(De){let Ee=De.dataset.peekLine;if(Q){Q=!1,Te.setAttribute("aria-pressed","false");for(let Ye of z?.scenes||[])for(let Ve of Ye.lines)Ve.id!==Ee&&X.add(Ve.id)}else X.has(Ee)?X.delete(Ee):X.add(Ee);q()}});function _(){let W=z?.part2?.sections||[];if(!W.length){je.innerHTML='<div class="jpy5-empty-card"><p>本課暫未加入課本活動。</p></div>';return}let ne=W.reduce((oe,De)=>oe+De.questions.length,0),xe=W.reduce((oe,De)=>oe+De.questions.filter(Ee=>v.get(Ee.id)===Ee.answer).length,0);je.innerHTML=`<div class="jpy5-activity-banner">
      <p>${o(z.part2.intro||"2. 聞いてみましょう")}</p>
      <div class="jpy5-activity-score">
        <span>答對 ${xe} / ${ne} 題</span>
        ${v.size?'<button type="button" class="jpy5-secondary-btn" data-reset-activities>重新作答</button>':""}
      </div>
    </div>
    ${W.map(oe=>{let De=oe.id==="content"?"內容理解":oe.id==="expression"?"表現理解":oe.title;return`<section class="jpy5-activity-section" id="l05-listen-sec-${o(oe.id)}" tabindex="-1">
        <h2>2. 聞いてみましょう · ${o(De)}</h2>
        ${oe.questions.map(Ee=>{let Ye=v.has(Ee.id)?v.get(Ee.id):null,Ve=Ee.options.length===2;return`<article class="jpy5-question-card">
            <p class="jpy5-question-prompt">${o(Ee.prompt)}</p>
            <div class="jpy5-choice-grid${Ve?" is-binary":""}">
              ${Ee.options.map((J,ze)=>{let _e="jpy5-choice-btn";return Ye!==null&&(ze===Ee.answer?_e+=" is-correct":ze===Ye&&(_e+=" is-wrong")),`<button type="button" class="${_e}" data-quiz-q="${o(Ee.id)}" data-quiz-opt="${ze}"${Ye!==null?" disabled":""}>
                  ${Ve?"":`<span class="jpy5-choice-letter">${String.fromCharCode(65+ze)}</span>`}
                  <span>${o(J)}</span>
                </button>`}).join("")}
            </div>
            ${Ye!==null?`<div class="jpy5-feedback-box${Ye===Ee.answer?"":" is-wrong"}">
              <strong>${Ye===Ee.answer?"答對了":"再核對原對話"}：</strong>${o(Ee.explain)}
            </div>`:""}
          </article>`}).join("")}
      </section>`}).join("")}`,A?A.updateActive():A=qa({host:Ce,sidebarMount:je,title:"課本活動目錄",ariaLabel:"課本活動目錄",idPrefix:"l05-listen-toc",signal:re.signal,items:W.map((oe,De)=>({targetId:`l05-listen-sec-${oe.id}`,group:"2. 聞いてみましょう",badge:`${De+1}`,label:oe.id==="content"?"內容理解":oe.id==="expression"?"表現理解":oe.title,meta:`${oe.questions.length} 題`}))})}M(je,"click",W=>{if(W.target.closest("[data-reset-activities]")){v.clear(),ns(x,v),_();return}let ne=W.target.closest("[data-quiz-q]");ne&&(v.set(ne.dataset.quizQ,Number(ne.dataset.quizOpt)),ns(x,v),_())});function ve(){let W=z?.focusExpressions||[];if(!W.length){He.innerHTML='<div class="jpy5-empty-card"><p>本課暫未加入重點句子。</p></div>';return}He.innerHTML=`<div class="jpy5-grammar-main">
      ${W.map(ne=>{let xe=O.has(ne.id),oe=Ke(ne.id),De=oe&&R&&Number.isFinite(oe.start)&&Number.isFinite(oe.end),Ee=oe&&$?.kind==="line"&&$.id===oe.id;return`<article class="jpy5-note-card">
          <div class="jpy5-note-topline">
            <span class="jpy5-note-num">重點表現 ${o(ne.num)}</span>
            <div style="display:flex;gap:6px;align-items:center">
              ${De?`<button type="button" class="jpy5-secondary-btn" data-play-line="${o(oe.id)}" data-focus-play aria-pressed="${Ee}">${Ee?"⏹ 停止":"▶ 聽原句"}</button>`:""}
              <button type="button" class="jpy5-secondary-btn" data-star-id="${o(ne.id)}" aria-pressed="${xe}" aria-label="收藏重點句">${xe?"★ 已收藏":"☆ 收藏"}</button>
            </div>
          </div>
          <h2 class="jpy5-note-pattern" lang="ja">${o(ne.jp)}</h2>
          <p class="jpy5-note-meaning">${o(ne.zh)}</p>
          <div class="jpy5-note-formation"><strong>使用情境</strong>${o(ne.use)}</div>
          <p style="margin:0;line-height:1.75;font-size:.92rem">${o(ne.point)}</p>
        </article>`}).join("")}
    </div>`}M(He,"click",W=>{let ne=W.target.closest("[data-star-id]");if(ne){let oe=ne.dataset.starId;O.has(oe)?O.delete(oe):O.add(oe),Ha(x,O),ve();return}let xe=W.target.closest("[data-play-line]");if(xe)for(let oe of z?.scenes||[]){let De=oe.lines.find(Ee=>Ee.id===xe.dataset.playLine);if(De){B("line",De.id,De.speaker,De.start,De.end);return}}});async function le(){let W=n?.dialogueId||t?.local?.listening?.dialogueId,ne=S?.publicListening,xe=null;if(W)try{xe=await(await s(r(W),"application/json")).json()}catch{xe=null}if((!xe||xe.version!==1)&&ne&&!re.signal.aborted)try{let oe=await fetch(ne,{cache:"no-cache",mode:"cors",credentials:"omit",signal:re.signal});oe.ok&&(xe=await oe.json())}catch{xe=null}if(!re.signal.aborted){if(xe?.version!==1||!Array.isArray(xe.scenes)){de.hidden=!0,ie.hidden=!0,V.hidden=!1;let oe=h.querySelector('[data-listen-tab="activities"]');oe&&(oe.hidden=!0),ge&&(ge.hidden=!0),V.innerHTML=`<article class="jpy5-empty-card">
        <h2 style="margin:0 0 8px;font-size:1.1rem">第 ${m} 課「話す・聞く」腳本整理中</h2>
        <p style="margin:0 0 14px;color:var(--book-muted)">${R?"你可先使用下方播放器聆聽本課課本原聲，或切換至本課閱讀、生字、文法與練習。":"本課音訊整理中。"}</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <a class="jpy5-primary-btn" href="${we(x,"reading")}">前往本課閱讀 →</a>
          <a class="jpy5-secondary-btn" href="${we("y4-intermediate-1-l05","listening")}">查看第 5 課完整聽力範例</a>
        </div>
      </article>`;return}z=xe,de.hidden=!0,ie.hidden=!1,V.hidden=!1,z.title&&(pe.innerHTML=Qt(z.title,z.titleTokens,F)),z.printedPages?.length&&(se.textContent=`大家的日本語 ${L}，第 ${m} 課「話す・聞く」（印刷第 ${z.printedPages.join("、")} 頁）。原聲（${z.trackLabel||"MP3 18"}）由天天日文提供。`),ce(),q(),_(),ve()}}return Se("dialogue"),le(),{focusTarget:pe,dispose(){A?.dispose(),re.abort(),$e(),p&&(p.pause(),p.removeAttribute("src"),p.load())}}}var us="jp-study-intermediate-reader-text-size-v1",Ji="jp-study-theme";function Wi(){try{let e=Number(localStorage.getItem(us));return e>=.95&&e<=1.9?e:1.05}catch{return 1.05}}function Qi(e){try{localStorage.setItem(us,String(e))}catch{}}function Da(e,t,a,n){if(!e)return"";let r=/^y(\d)-intermediate-1-l(\d{2})$/.exec(e);if(!r)return"";let[,s,i]=r;return`<a href="${we(e,n)}">${t}<small>第 ${s} 學年 · ${o(a)} · 第 ${Number(i)} 課</small></a>`}function Xt(e){let t=[...e];for(let a=t.length-1;a>0;a-=1){let n=Math.floor(Math.random()*(a+1));[t[a],t[n]]=[t[n],t[a]]}return t}function Xi(e){if(!e)return"";let t=[];return e.bookmarked&&t.push('<span class="study-badge is-star">★</span>'),e.status==="known"?t.push('<span class="study-badge is-known">已熟</span>'):e.status==="hard"&&t.push('<span class="study-badge is-hard">待溫</span>'),t.join("")}function ps(e,t){if(It(t?.metadata?.key))return eo(e,t);let{lesson:a,metadata:n,type:r,records:s=[],references:i=[],lessonQuestions:l=[],reviewProgress:b={cards:{}},itemId:u=null,openReview:E,openTools:x,savePosition:L,speak:m}=t,{key:j,year:y,course:S,lesson:R,title:ee,previousKey:H,nextKey:C}=n,re=new AbortController,M=(se,Ae,qe)=>se?.addEventListener(Ae,qe,{signal:re.signal}),F=Wi(),Q=e.ownerDocument.createElement("section");Q.id="intermediate-study-entry",Q.className="intermediate-study-shell",Q.dataset.lessonKey=j,Q.dataset.view=r,Q.style.setProperty("--intermediate-text-size",`${F}rem`);let d=r==="vocabulary"?`生字表 · ${s.length} 詞`:r==="grammar"?`文法重點 · ${s.length} 項`:"本課綜合練習";Q.innerHTML=`<header class="intermediate-header">
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${at(y,j)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="intermediate-study-menu">
            <span>第 ${R} 課 · ${o(ee)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="intermediate-study-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${y} 學年 · ${o(S)}</p>
            ${pt.map(se=>`<a href="${we(se.key,r)}"${se.key===j?' aria-current="page"':""}>
              <span>第 ${se.lesson} 課 · ${o(se.title)}</span>${se.key===j?"<small>目前</small>":""}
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
      ${Object.entries(Qe).map(([se,Ae])=>`<a href="${we(j,se)}"${se===r?' aria-current="page"':""}>${Ae}</a>`).join("")}
    </nav>
  </header>

  <div class="intermediate-study-body" data-study-body>
    <div class="intermediate-title-block">
      <p class="intermediate-kicker">第 ${y} 學年 · ${o(S)} · 第 ${R} 課</p>
      <h1 class="official-reader-title" tabindex="-1">${o(d)}</h1>
    </div>
    <div data-study-main></div>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${Da(H,"← 上一課",S,r)}${Da(C,"下一課 →",S,r)}
    </nav>
  </div>`,e.replaceChildren(Q);let D=se=>Q.querySelector(se),X=D(".official-reader-title"),O=D("[data-study-main]"),v=D("[data-lesson-picker-group]"),z=D("[data-lesson-picker]"),A=D("[data-lesson-picker-menu]"),K=D("[data-reader-display-group]"),h=D("[data-reader-display]"),k=D("[data-reader-display-settings]"),pe=D("[data-reader-smaller]"),ie=D("[data-reader-larger]"),de=D("[data-reader-theme]"),V=D("[data-intermediate-tools]");function Ce(){de.textContent=document.documentElement.dataset.theme==="dark"?"切換米白模式":"切換夜間模式"}function je(se){F=Math.min(1.6,Math.max(.95,Math.round((F+se)*100)/100)),Q.style.setProperty("--intermediate-text-size",`${F}rem`),pe.disabled=F<=.95,ie.disabled=F>=1.6,se&&Qi(F)}je(0),Ce(),M(z,"click",()=>{let se=z.getAttribute("aria-expanded")==="true";z.setAttribute("aria-expanded",String(!se)),A.hidden=se,h.setAttribute("aria-expanded","false"),k.hidden=!0}),M(h,"click",()=>{let se=h.getAttribute("aria-expanded")==="true";h.setAttribute("aria-expanded",String(!se)),k.hidden=se,z.setAttribute("aria-expanded","false"),A.hidden=!0}),M(document,"click",se=>{!k.hidden&&!K.contains(se.target)&&(h.setAttribute("aria-expanded","false"),k.hidden=!0),!A.hidden&&!v.contains(se.target)&&(z.setAttribute("aria-expanded","false"),A.hidden=!0)}),M(pe,"click",()=>je(-.1)),M(ie,"click",()=>je(.1)),M(de,"click",()=>{let se=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=se;try{localStorage.setItem(Ji,se)}catch{}Ce()}),M(V,"click",()=>x?.());let He=b?.cards||{};if(r==="vocabulary"){let oe=function(J=null){let ze=me.find(Me=>Me.id===Pe)||me[0],_e=s.filter(ze.match);if(Ne==="wrong"?_e=_e.filter(Me=>Z.status[Me.id]==="wrong"):Ne==="right"?_e=_e.filter(Me=>Z.status[Me.id]==="right"):Ne==="starred"&&(_e=_e.filter(Me=>Z.stars.has(Me.id))),T=Z.shuffled?Xt(_e):_e,J){let Me=T.findIndex(Xe=>Xe.id===J);w=Me>=0?Me:0}else w=Math.min(w,Math.max(0,T.length-1));p=!1,Ee(),De()},De=function(){let J=s.filter(Me=>Z.status[Me.id]==="right").length,ze=s.filter(Me=>Z.status[Me.id]==="wrong").length,_e=Z.stars.size;W.innerHTML=`<span><strong>${s.length}</strong> 全部詞彙</span>
        <span><strong>${J}</strong> 答對</span>
        <span><strong>${ze}</strong> 答錯</span>
        <span><strong>${_e}</strong> 收藏</span>`,Te.textContent=T.length?`第 ${w+1} / ${T.length} 張 · 答對 ${J} · 答錯 ${ze} · 收藏 ${_e}`:`目前篩選無符合詞彙（共 ${s.length} 詞）`,ne.max=String(Math.max(1,T.length)),ne.value=T.length?String(w+1):"",xe.textContent=`/ ${T.length}`},Ee=function(){let J=T[w];if(!J){B.textContent="沒有符合條件的卡片",ce.innerHTML='<p class="vocab-wb-empty">請在「設定」切換回「全部」或其他分類。</p>',Se.hidden=!0,ue.hidden=!0,g.disabled=!0,Le.setAttribute("aria-pressed","false"),Y.textContent="☆",De();return}g.disabled=!1,ue.hidden=!1;let ze=Z.status[J.id],_e=ze==="right"?" · ✓ 已答對":ze==="wrong"?" · ✕ 待重溫":"";B.textContent=`${w+1} / ${T.length}${J.section?` · ${J.section}`:""}${J.category?` · ${J.category}`:""}${_e}`;let Me=Z.direction==="reverse"&&J.kanji,Xe=Me?J.kanji:J.kana||J.kanji,it=Me?J.kana:J.kanji&&J.kanji!==J.kana?J.kanji:"";ce.innerHTML=`<div class="vocab-front-main" lang="ja">${o(Xe)}</div>`,Se.innerHTML=`${it?`<div class="vocab-back-alt" lang="ja">${o(it)}</div>`:""}
        <div class="vocab-back-zh">${o(J.meaningZh||"")}</div>
        ${ht(J)}`,Se.hidden=!p,g.setAttribute("aria-expanded",String(p)),ue.textContent=p?"點擊或按 Space 回到正面":"點擊或按 Space 翻面";let et=Z.stars.has(J.id);Le.setAttribute("aria-pressed",String(et)),Y.textContent=et?"★":"☆",De()},Ye=function(){let J=me.find(Me=>Me.id===$)||me[0],ze=G.trim().toLowerCase(),_e=s.filter(Me=>J.match(Me)?ze?[Me.kanji,Me.kana,Me.meaningZh,Me.category].some(Xe=>typeof Xe=="string"&&Xe.toLowerCase().includes(ze)):!0:!1);if(q.textContent=`顯示 ${_e.length} / ${s.length} 詞`,!_e.length){Ke.innerHTML='<p class="study-empty">找不到符合條件的詞彙。</p>';return}Ke.innerHTML=_e.map((Me,Xe)=>{let it=Z.status[Me.id],et=Z.stars.has(Me.id);return`<div class="vocab-list-item${T[w]?.id===Me.id?" is-current":""}" id="source-${o(Me.id)}">
          <button type="button" class="vocab-list-row" data-pick-word="${o(Me.id)}">
            <span class="vocab-list-num">${Me.sourceOrder||Xe+1}</span>
            <div class="vocab-list-info">
              <strong class="vocab-list-jp-main" lang="ja">${o(Me.kanji||Me.kana)}</strong>
              ${Me.kanji&&Me.kana&&Me.kanji!==Me.kana?`<span class="vocab-list-kana" lang="ja">${o(Me.kana)}</span>`:""}
              <span class="vocab-list-zh">${o(Me.meaningZh||"")}</span>
              <span class="vocab-list-meta">
                ${Me.category?`<span>${o(Me.category)}</span>`:""}
                ${Me.section?`<span>${o(Me.section)}</span>`:""}
                ${et?'<span class="is-star">★</span>':""}
                ${it==="right"?'<span class="is-ok">✓</span>':it==="wrong"?'<span class="is-err">✕</span>':""}
              </span>
            </div>
          </button>
          <button type="button" class="vocab-wb-speak-btn" data-speak-word="${o(Me.id)}" aria-label="朗讀 ${o(Me.kanji||Me.kana)}" title="朗讀發音">${Ae}</button>
        </div>`}).join("")},Ve=function(J){T.length&&(w=(w+J+T.length)%T.length,p=!1,Ee(),fe.hidden||Ye())},se=`jp-study-vocab-wb-v2:${j}`,Ae='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>',qe=J=>{if(!J)return;let ze=J.kana||J.kanji||"";if(ze){if(typeof m=="function"){m(ze);return}try{window.speechSynthesis?.cancel();let _e=new SpeechSynthesisUtterance(ze);_e.lang="ja-JP",window.speechSynthesis?.speak(_e)}catch{}}},Z=(()=>{try{let J=JSON.parse(localStorage.getItem(se)||"{}");return{status:J.status&&typeof J.status=="object"?J.status:{},stars:new Set(Array.isArray(J.stars)?J.stars:[]),direction:J.direction==="normal"?"normal":"reverse",shuffled:!!J.shuffled}}catch{return{status:{},stars:new Set,direction:"reverse",shuffled:!1}}})(),Re=()=>{try{localStorage.setItem(se,JSON.stringify({status:Z.status,stars:[...Z.stars],direction:Z.direction,shuffled:Z.shuffled}))}catch{}},me=[{id:"all",label:"全部",match:()=>!0},{id:"grammar",label:"文法",match:J=>J.section==="文法・練習"},{id:"speaking",label:"會話",match:J=>J.section==="話す・聞く"},{id:"reading",label:"閱讀",match:J=>J.section==="読む・書く"},{id:"proper",label:"固有名詞",match:J=>J.section==="固有名詞"}].filter(J=>J.id==="all"||s.some(J.match)),Pe="all",Ne="all",T=[...s],w=0,p=!1,$="all",G="",be=Q.querySelector(".intermediate-title-block");be&&(be.hidden=!0),O.innerHTML=`<div class="vocab-wb">
      <header class="vocab-wb-heading">
        <div>
          <p class="vocab-wb-kicker">第 ${y} 學年 · ${o(S)} · 第 ${R} 課</p>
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
            <button type="button" class="vocab-wb-speak-btn vocab-wb-card-speak" data-card-speak aria-label="朗讀這個生字" title="朗讀發音">${Ae}</button>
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
              ${me.map(J=>`<option value="${J.id}">${J.id==="all"?"全部分類":o(J.label)}</option>`).join("")}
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
            ${me.map(J=>{let ze=s.filter(J.match).length;return`<button type="button" data-vocab-section="${J.id}" aria-pressed="${J.id==="all"}">${o(J.label)} ${ze}</button>`}).join("")}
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
    </div>`;let $e=O.querySelector("[data-vocab-card-col]"),g=O.querySelector("[data-vocab-card]"),I=O.querySelector("[data-card-speak]"),B=O.querySelector("[data-card-kicker]"),ce=O.querySelector("[data-card-front]"),Se=O.querySelector("[data-card-back]"),ue=O.querySelector("[data-flip-hint]"),Te=O.querySelector("[data-vocab-progress]"),Le=O.querySelector('[data-act="star"]'),Y=O.querySelector("[data-star-icon]"),U=O.querySelector("[data-vocab-list-toggle]"),fe=O.querySelector("#vocab-wb-list-panel"),Ke=O.querySelector("[data-vocab-list]"),q=O.querySelector("[data-list-count]"),_=O.querySelector("[data-list-section]"),ve=O.querySelector("[data-list-search]"),le=O.querySelector("#vocab-wb-settings"),W=O.querySelector("[data-vocab-summary]"),ne=O.querySelector("[data-vocab-jump]"),xe=O.querySelector("[data-vocab-jump-total]");M(g,"click",()=>{T.length&&(p=!p,Ee())}),M(I,"click",J=>{J.stopPropagation(),qe(T[w])}),O.querySelectorAll("[data-act]").forEach(J=>{M(J,"click",()=>{let ze=T[w],_e=J.dataset.act;if(_e==="prev")return Ve(-1);if(_e==="next")return Ve(1);ze&&(_e==="star"?(Z.stars.has(ze.id)?Z.stars.delete(ze.id):Z.stars.add(ze.id),Re(),Ee(),fe.hidden||Ye()):(_e==="right"||_e==="wrong")&&(Z.status[ze.id]=_e,Re(),T.length>1?Ve(1):Ee(),fe.hidden||Ye()))})}),M(document,"keydown",J=>{if(le.open)return;let ze=J.target?.tagName;["INPUT","TEXTAREA","SELECT"].includes(ze)||(J.code==="Space"?(J.preventDefault(),T.length&&(p=!p,Ee())):J.key==="ArrowLeft"?Ve(-1):J.key==="ArrowRight"&&Ve(1))}),M(U,"click",()=>{let J=fe.hidden;fe.hidden=!J,$e.hidden=J,U.setAttribute("aria-expanded",String(J)),U.textContent=J?"返回記憶卡":"詞表與搜尋",J&&Ye()}),M(_,"change",()=>{$=_.value,Ye()}),M(ve,"input",()=>{G=ve.value,Ye()}),M(Ke,"click",J=>{let ze=J.target.closest("[data-speak-word]");if(ze){J.stopPropagation();let it=s.find(et=>et.id===ze.dataset.speakWord);it&&qe(it);return}let _e=J.target.closest("[data-pick-word]");if(!_e)return;let Me=_e.dataset.pickWord,Xe=T.findIndex(it=>it.id===Me);Xe>=0?(w=Xe,p=!1,Ee()):(Pe="all",Ne="all",oe(Me)),fe.hidden=!0,$e.hidden=!1,U.setAttribute("aria-expanded","false"),U.textContent="詞表與搜尋"}),M(O.querySelector("[data-vocab-settings-open]"),"click",()=>le.showModal?.()),M(O.querySelector("[data-open-global-deck]"),"click",()=>{L?.(),E?.(a,"vocabulary")}),le.querySelectorAll("[data-vocab-section]").forEach(J=>{M(J,"click",()=>{Pe=J.dataset.vocabSection,le.querySelectorAll("[data-vocab-section]").forEach(ze=>ze.setAttribute("aria-pressed",String(ze===J))),oe()})}),le.querySelectorAll("[data-vocab-dir]").forEach(J=>{M(J,"click",()=>{Z.direction=J.dataset.vocabDir,Re(),le.querySelectorAll("[data-vocab-dir]").forEach(ze=>ze.setAttribute("aria-pressed",String(ze===J))),p=!1,Ee()})}),M(le.querySelector("[data-vocab-shuffle]"),"click",J=>{Z.shuffled=!Z.shuffled,Re(),J.currentTarget.setAttribute("aria-pressed",String(Z.shuffled)),J.currentTarget.textContent=Z.shuffled?"隨機模式":"循序模式",oe()}),le.querySelectorAll("[data-vocab-filter]").forEach(J=>{M(J,"click",()=>{Ne=J.dataset.vocabFilter,le.querySelectorAll("[data-vocab-filter]").forEach(ze=>ze.setAttribute("aria-pressed",String(ze===J))),oe()})}),M(ne,"change",()=>{let J=Number(ne.value);Number.isInteger(J)&&J>=1&&J<=T.length&&(w=J-1,p=!1,Ee())}),M(le.querySelector("[data-vocab-reset]"),"click",()=>{Z.status={},Z.stars.clear(),Re(),Ne="all",le.querySelectorAll("[data-vocab-filter]").forEach(J=>J.setAttribute("aria-pressed",String(J.dataset.vocabFilter==="all"))),oe(),fe.hidden||Ye()}),u?oe(u):oe()}if(r==="grammar"){let ke=function(){let Z=s.map((me,Pe)=>{let Ne=He[`grammar:${me.id}`]||He[me.id],T=Array.isArray(me.examples)?me.examples:[];return`<article class="study-grammar-card" id="source-${o(me.id)}" tabindex="-1">
          <div class="study-grammar-head">
            <span class="study-grammar-num">文法 ${String(Pe+1).padStart(2,"0")}</span>
            <span class="study-badges">${Xi(Ne)}</span>
          </div>
          <h2 class="study-grammar-pattern" lang="ja">${o(me.pattern||me.title||"")}</h2>
          ${me.meaningZh?`<p class="study-grammar-meaning">${o(me.meaningZh)}</p>`:""}
          ${me.explanationZh?`<p class="study-grammar-explain">${o(me.explanationZh)}</p>`:""}
          ${T.length?`<div class="study-grammar-examples">
            ${T.map(w=>`<div class="study-example-row">
              <p class="study-ex-ja" lang="ja">${o(w.ja||"")}</p>
              ${w.zh?`<p class="study-ex-zh"${se?" hidden":""}>${o(w.zh)}</p>`:""}
            </div>`).join("")}
          </div>`:""}
          ${T.length?"":ht(me)}
          <div class="study-card-foot">
            <button type="button" class="study-mini-action" data-material-review="${o(me.id)}">溫習這張卡 →</button>
          </div>
        </article>`}).join(""),Re=i.length?`<section class="study-ref-section">
        <h3>學校補充資料</h3>
        ${i.map(me=>`<article class="study-grammar-card" id="source-${o(me.id)}" tabindex="-1">
          <h4 lang="ja">${o(me.title||me.pattern||"")}</h4>
          ${me.meaningZh?`<p class="study-grammar-meaning">${o(me.meaningZh)}</p>`:""}
          ${me.explanationZh?`<p class="study-grammar-explain">${o(me.explanationZh)}</p>`:""}
          ${ht(me)}
        </article>`).join("")}
      </section>`:"";Ae.innerHTML=Z+Re},se=!1;O.innerHTML=`<div class="study-toolbar">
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
    </div>`;let Ae=O.querySelector("[data-grammar-list]"),qe=O.querySelector("[data-toggle-ex-zh]");M(qe,"click",()=>{se=!se,qe.setAttribute("aria-pressed",String(se)),ke()}),M(O.querySelector("[data-open-deck]"),"click",()=>{L?.(),E?.(a,"grammar")}),O.querySelectorAll("[data-jump-grammar]").forEach(Z=>{M(Z,"click",()=>{Q.querySelector(`#${CSS.escape(Z.dataset.jumpGrammar)}`)?.scrollIntoView({behavior:"smooth",block:"start"})})}),M(Ae,"click",Z=>{let Re=Z.target.closest("[data-material-review]");Re&&(L?.(),E?.(a,"grammar",Re.dataset.materialReview))}),ke()}if(r==="exercises"){let Pe=function(w,p=null){qe=w;let $=p||(w==="vocab"?se:w==="grammar"?Ae:l),G=p?p.length:w==="all10"?10:5;ke=Xt($).slice(0,Math.min(G,$.length)),Z=0,Re=null,me=[],T()},T=function(){if(!ke.length){Ne.innerHTML='<p class="study-empty">本課暫時沒有可用練習題。</p>';return}if(Z>=ke.length){let $e=me.filter(B=>B.correct).length,g=me.filter(B=>!B.correct).map(B=>B.q),I=Math.round($e/ke.length*100);Ne.innerHTML=`<article class="study-quiz-summary">
          <p class="study-summary-score">${$e} / ${ke.length}</p>
          <h2>${I>=80?"太棒了！掌握得非常穩固":I>=60?"不錯！再重溫錯題就更穩了":"繼續加油！先看看錯題解說"}</h2>
          <p class="study-summary-pct">正確率 ${I}%</p>
          <div class="study-summary-actions">
            ${g.length?`<button type="button" class="course-primary" data-retry-wrong>重做錯題 (${g.length} 題)</button>`:""}
            <button type="button" class="${g.length?"study-pill-btn":"course-primary"}" data-restart-quiz>再來一組新題目</button>
          </div>
          <ol class="study-summary-list">
            ${me.map((B,ce)=>`<li class="${B.correct?"is-ok":"is-err"}">
              <span>${B.correct?"✓":"✗"} 第 ${ce+1} 題：${o(B.q.prompt)}</span>
              <small>正確答案：${o(B.q.options.find(Se=>Se.id===B.q.answerId)?.text||"")}</small>
            </li>`).join("")}
          </ol>
        </article>`,Ne.querySelector("[data-retry-wrong]")?.addEventListener("click",()=>Pe(qe,g),{signal:re.signal}),Ne.querySelector("[data-restart-quiz]")?.addEventListener("click",()=>Pe(qe),{signal:re.signal});return}let w=ke[Z],p=Re!==null,$=p&&Re===w.answerId,G=Math.round((Z+(p?1:0))/ke.length*100),be=we(j,w.module,w.sourceId);Ne.innerHTML=`<article class="study-quiz-card">
        <div class="study-quiz-head">
          <span>第 ${Z+1} / ${ke.length} 題 · ${Qe[w.module]||"綜合"}</span>
          <span>答對 ${me.filter($e=>$e.correct).length} 題</span>
        </div>
        <div class="study-quiz-bar"><span style="width:${G}%"></span></div>
        <h2 class="study-quiz-prompt" lang="ja">${o(w.prompt)}</h2>
        <div class="study-quiz-options">
          ${w.options.map(($e,g)=>{let I="study-quiz-opt";return p&&($e.id===w.answerId?I+=" is-correct":$e.id===Re&&(I+=" is-wrong")),`<button type="button" class="${I}" data-opt-id="${o($e.id)}" ${p?"disabled":""}>
              <span class="opt-letter">${String.fromCharCode(65+g)}</span>
              <span>${o($e.text)}</span>
            </button>`}).join("")}
        </div>
        ${p?`<div class="study-quiz-feedback ${$?"is-ok":"is-err"}">
          <strong>${$?"✓ 答對了！":`✗ 正確答案：${o(w.options.find($e=>$e.id===w.answerId)?.text||"")}`}</strong>
          ${w.explanationZh?`<p>${o(w.explanationZh)}</p>`:""}
          ${w.example?.ja?`<blockquote><p lang="ja">${o(w.example.ja)}</p><p>${o(w.example.zh||"")}</p></blockquote>`:""}
          <div class="study-feedback-foot">
            <a href="${be}">回看本課${Qe[w.module]||"教材"}來源 →</a>
            <button type="button" class="course-primary" data-next-q>${Z+1===ke.length?"查看練習成績 →":"下一題 →"}</button>
          </div>
        </div>`:""}
      </article>`,Ne.querySelectorAll("[data-opt-id]").forEach($e=>{$e.addEventListener("click",()=>{Re=$e.dataset.optId,me.push({q:w,answerId:Re,correct:Re===w.answerId}),T()},{signal:re.signal})}),Ne.querySelector("[data-next-q]")?.addEventListener("click",()=>{Z+=1,Re=null,T()},{signal:re.signal})},se=l.filter(w=>w.module==="vocabulary"),Ae=l.filter(w=>w.module==="grammar"),qe="quick5",ke=[],Z=0,Re=null,me=[];O.innerHTML=`<div class="study-quiz-layout">
      <div class="study-quiz-main">
        <div class="study-filter-chips" data-quiz-modes role="group" aria-label="選擇練習模式">
          <button type="button" data-qmode="quick5" aria-pressed="true">⚡ 快速 5 題</button>
          <button type="button" data-qmode="vocab" aria-pressed="false" ${se.length?"":"disabled"}>生字測驗 (${se.length})</button>
          <button type="button" data-qmode="grammar" aria-pressed="false" ${Ae.length?"":"disabled"}>文法測驗 (${Ae.length})</button>
          <button type="button" data-qmode="all10" aria-pressed="false">🔥 進階 10 題</button>
        </div>
        <div class="study-quiz-stage" data-quiz-stage></div>
      </div>
      <aside class="study-quiz-aside" aria-label="本課其他練習入口">
        <div class="study-aside-card">
          <h3>本課更多練習</h3>
          <p>結合課文閱讀與課本原聲對話，完整鞏固第 ${R} 課。</p>
          <div class="study-aside-links">
            <a href="${we(j,"reading")}?mode=questions">📖 閱讀理解練習（${o(ee)}）→</a>
            <a href="${we(j,"listening")}">🎧 聆聽理解練習（話す・聞く）→</a>
            <button type="button" data-aside-cards>🃏 開啟本課全部閃卡</button>
          </div>
        </div>
      </aside>
    </div>`;let Ne=O.querySelector("[data-quiz-stage]");O.querySelectorAll("[data-qmode]").forEach(w=>{M(w,"click",()=>{O.querySelectorAll("[data-qmode]").forEach(p=>p.setAttribute("aria-pressed",String(p===w))),Pe(w.dataset.qmode)})}),M(O.querySelector("[data-aside-cards]"),"click",()=>{L?.(),E?.(a,"all")}),Pe("quick5")}let ge=X;if(u){let se=Q.querySelector(`#source-${CSS.escape(u)}`);se&&(ge=se,requestAnimationFrame(()=>se.scrollIntoView({behavior:"smooth",block:"center"})))}return{focusTarget:ge,dispose(){re.abort()}}}function ds(e){let t=(e.meaningZh||"").trim(),a=Array.isArray(e.notes)?e.notes.filter(u=>typeof u=="string"&&u.trim()):[],n="",r=t,s=t.split("；").map(u=>u.trim()).filter(Boolean);if(s.length>=2&&/(普通形|た形|意向形|禮貌形|格助詞|＋)/.test(s[0]))s.length>=3&&/(普通形|＋)/.test(s[1])?(n=`${s[0]}；${s[1]}`,r=s.slice(2).join("；")):(n=s[0],r=s.slice(1).join("；"));else{let u=/^(移動動詞た形＋ところ|意向形＋とする／しない)，(.+)$/.exec(t);if(u)n=u[1],r=u[2];else{let E=/^(意向形＋とする／しない)：(.+)$/.exec(t);E&&(n=E[1],r=E[2])}}let i=a.filter(u=>u!==n&&u!==t),l=[];for(let u of i)u.includes("初級I第21課")?l.push({text:u,href:we("y2-beginner-1-l21","grammar"),linkLabel:"初級 I 第 21 課"}):u.includes("初級II第32課")&&l.push({text:u,href:we("y3-beginner-2-l32","grammar"),linkLabel:"初級 II 第 32 課"});e.id==="y4-l5-g002"?l.push({text:"同課相關句型：比較「05 …のだろうか」（疑問／委婉詢問）與「07 …だろう・…だろうと思う」（推量）。",anchorId:"source-y4-l5-g007"}):e.id==="y4-l5-g007"?l.push({text:"同課相關句型：比較「02 …んじゃない？」（口語確認想法）與「07 …だろう・…だろうと思う」（推量）。",anchorId:"source-y4-l5-g006"}):e.id==="y4-l5-g006"&&l.push({text:"同課相關句型：比較「02 …んじゃない？」與「05 …のだろうか」。",anchorId:"source-y4-l5-g002"});let b=i.filter(u=>!u.includes("初級I第21課")&&!u.includes("初級II第32課"));return{formation:n,meaning:r||t,notes:b,comparisons:l}}function eo(e,{lesson:t,metadata:a,type:n,records:r=[],grammarRecords:s=[],references:i=[],lessonQuestions:l=[],itemId:b=null,openReview:u,openTools:E,savePosition:x,speak:L}){let{key:m,course:j,lesson:y,title:S,previousKey:R,nextKey:ee}=a,H=new AbortController,C=(z,A,K)=>z?.addEventListener(A,K,{signal:H.signal}),re=e.ownerDocument.createElement("section");re.id="intermediate-study-entry",re.className="intermediate-study-shell jpy5-pilot-shell",re.dataset.lessonKey=m,re.dataset.view=n,re.dataset.jpy5Pilot="true";let M='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>',F=n==="vocabulary"?"生字":n==="grammar"?"文法":"練習",Q="";n==="vocabulary"?Q=`<nav class="jpy5-secondary-nav" aria-label="生字工具">
      <button type="button" data-vocab-tab="cards" aria-pressed="true">生字卡</button>
      <button type="button" data-vocab-tab="list" aria-pressed="false">詞表與搜尋</button>
    </nav>`:n==="grammar"?Q=`<nav class="jpy5-secondary-nav" aria-label="文法工具">
      <button type="button" data-grammar-tab="notes" aria-pressed="true">文法筆記</button>
      <button type="button" data-grammar-tab="cards" aria-pressed="false">記憶卡</button>
    </nav>`:Q=`<nav class="jpy5-secondary-nav" aria-label="練習工具">
      <button type="button" data-ex-tab="practice" aria-pressed="true">本課練習</button>
      <button type="button" data-ex-tab="quiz" aria-pressed="false">文法測驗</button>
      <button type="button" data-ex-tab="history" aria-pressed="false">測驗紀錄</button>
    </nav>`,re.innerHTML=`${Wt(a,n)}
  ${Q}
  <h1 class="book-sr-only" tabindex="-1">${F}</h1>
  <div data-jpy5-study-slot></div>
  <footer class="jpy5-bottom-footer" data-jpy5-study-footer>
    <div class="jpy5-bottom-shortcuts" data-jpy5-footer-shortcuts></div>
    <details class="jpy5-source-remarks">
      <summary>教材來源與說明</summary>
      <p data-jpy5-source-text></p>
    </details>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${Da(R,"← 上一課",j,n)}${Da(ee,"下一課 →",j,n)}
    </nav>
  </footer>`,e.replaceChildren(re),qt(re,{signal:H.signal,initialSize:Bt(1.15),onOpenTools:E});let d=re.querySelector("[data-jpy5-study-slot]"),D=re.querySelector("[data-jpy5-footer-shortcuts]"),X=re.querySelector("[data-jpy5-source-text]"),O=null;if(n==="vocabulary"){let Te=function(){let q=A.matches,_=je==="list";re.querySelectorAll("[data-vocab-tab]").forEach(ve=>{ve.setAttribute("aria-pressed",String(ve.dataset.vocabTab===je))}),qe.classList.toggle("is-split-list",q&&_),ke.hidden=!q&&_,G.hidden=!_,_&&fe()},Le=function(){let q=r.filter(ne=>k.status[ne.id]==="right").length,_=r.filter(ne=>k.status[ne.id]==="wrong").length,ve=q+_,le=ve>0?Math.round(q/ve*100):0,W=k.stars.size;w.textContent=`已完成 ${ve} / ${r.length} ｜ 正確率 ${le}%`,ce.innerHTML=`<span><strong>${r.length}</strong> 全部詞彙</span>
        <span><strong>${q}</strong> 答對</span>
        <span><strong>${_}</strong> 答錯</span>
        <span><strong>${W}</strong> 收藏</span>`,Se.max=String(Math.max(1,de.length)),Se.value=de.length?String(V+1):"",ue.textContent=`/ ${de.length}`},Y=function(){let q=de[V];if(!q){me.textContent="沒有符合條件的卡片",Pe.innerHTML='<p style="color:var(--book-muted)">請在「設定」切換回「全部」或其他分類。</p>',Ne.hidden=!0,T.hidden=!0,Z.disabled=!0,Re.hidden=!0,p.setAttribute("aria-pressed","false"),$.textContent="☆",Le();return}Z.disabled=!1,Re.hidden=!1,T.hidden=!1;let _=k.status[q.id],ve=_==="right"?" · ✓ 已答對":_==="wrong"?" · ✕ 待重溫":"";me.textContent=`${V+1} / ${de.length}${q.section?` · ${q.section}`:""}${q.category?` · ${q.category}`:""}${ve}`;let le=k.direction==="reverse"&&q.kanji,W=le?q.kanji:q.kana||q.kanji,ne=le?q.kana:q.kanji&&q.kanji!==q.kana?q.kanji:"";Pe.innerHTML=`<div class="jpy5-card-front-main" lang="ja">${o(W)}</div>`,Ne.innerHTML=`${ne?`<div class="jpy5-card-back-kana" lang="ja">${o(ne)}</div>`:""}
        <div class="jpy5-card-back-zh">${o(q.meaningZh||"")}</div>
        ${ht(q)}`,Ne.hidden=!Ce,Z.setAttribute("aria-expanded",String(Ce)),T.textContent=Ce?"點擊或按 Space 回到正面":"點擊或按 Space 翻面";let xe=k.stars.has(q.id);p.setAttribute("aria-pressed",String(xe)),$.textContent=xe?"★":"☆",Le()},U=function(q=null){let _=Ae.find(le=>le.id===pe)||Ae[0],ve=r.filter(_.match);if(ie==="wrong"?ve=ve.filter(le=>k.status[le.id]==="wrong"):ie==="right"?ve=ve.filter(le=>k.status[le.id]==="right"):ie==="starred"&&(ve=ve.filter(le=>k.stars.has(le.id))),de=k.shuffled?Xt(ve):ve,q){let le=de.findIndex(W=>W.id===q);V=le>=0?le:0}else V=Math.min(V,Math.max(0,de.length-1));Ce=!1,se(),Y(),G.hidden||fe()},fe=function(){let q=Ae.find(le=>le.id===ge)||Ae[0],_=He.trim().toLowerCase(),ve=r.filter(le=>q.match(le)?_?[le.kanji,le.kana,le.meaningZh,le.category].some(W=>typeof W=="string"&&W.toLowerCase().includes(_)):!0:!1);if($e.textContent=`顯示 ${ve.length} / ${r.length}`,!ve.length){be.innerHTML='<p style="padding:18px;margin:0;color:var(--book-muted)">找不到符合條件的詞彙。</p>';return}be.innerHTML=ve.map((le,W)=>{let ne=k.status[le.id],xe=k.stars.has(le.id);return`<div class="jpy5-vocab-row${de[V]?.id===le.id?" is-current":""}" id="source-${o(le.id)}">
          <button type="button" class="jpy5-vocab-pick" data-pick-word="${o(le.id)}">
            <span class="jpy5-vocab-num">${le.sourceOrder||W+1}</span>
            <span class="jpy5-vocab-info">
              <strong class="jpy5-vocab-jp" lang="ja">${o(le.kanji||le.kana)}</strong>
              ${le.kanji&&le.kana&&le.kanji!==le.kana?`<span class="jpy5-vocab-kana" lang="ja">${o(le.kana)}</span>`:""}
              <span class="jpy5-vocab-zh">${o(le.meaningZh||"")}</span>
              <span class="jpy5-vocab-meta">
                ${le.category?`<span>${o(le.category)}</span>`:""}
                ${le.section?`<span>${o(le.section)}</span>`:""}
                ${xe?"<span>★ 收藏</span>":""}
                ${ne==="right"?"<span>✓ 已答對</span>":ne==="wrong"?"<span>✕ 待重溫</span>":""}
              </span>
            </span>
          </button>
          <button type="button" class="jpy5-row-speak" data-speak-word="${o(le.id)}" aria-label="朗讀 ${o(le.kanji||le.kana)}" title="朗讀發音">${M}</button>
        </div>`}).join("")},Ke=function(q){de.length&&(V=(V+q+de.length)%de.length,Ce=!1,se(),Y(),G.hidden||fe())},z=`jp-study-vocab-wb-v2:${m}`,A=window.matchMedia("(min-width: 960px)");X.textContent=`大家的日本語 ${j}，第 ${y} 課學校詞彙表（共 ${r.length} 詞）。翻卡進度與收藏儲存在本機瀏覽器。`,D.innerHTML='<button type="button" data-open-global-deck>開啟跨課閃卡 →</button>',C(D.querySelector("[data-open-global-deck]"),"click",()=>{x?.(),u?.(t,"vocabulary")});let K=q=>{if(!q)return;let _=q.kana||q.kanji||"";if(_){if(typeof L=="function"){L(_);return}try{window.speechSynthesis?.cancel();let ve=new SpeechSynthesisUtterance(_);ve.lang="ja-JP",window.speechSynthesis?.speak(ve)}catch{}}},k=(()=>{try{let q=JSON.parse(localStorage.getItem(z)||"{}");return{status:q.status&&typeof q.status=="object"?q.status:{},stars:new Set(Array.isArray(q.stars)?q.stars:[]),direction:q.direction==="normal"?"normal":"reverse",shuffled:!!q.shuffled,cardIdx:Number.isInteger(q.cardIdx)?q.cardIdx:0,listQuery:typeof q.listQuery=="string"?q.listQuery:"",listSection:typeof q.listSection=="string"?q.listSection:"all"}}catch{return{status:{},stars:new Set,direction:"reverse",shuffled:!1,cardIdx:0,listQuery:"",listSection:"all"}}})(),pe="all",ie="all",de=[...r],V=Math.min(Math.max(0,k.cardIdx),Math.max(0,r.length-1)),Ce=!1,je="cards",He=k.listQuery,ge=k.listSection,se=()=>{try{localStorage.setItem(z,JSON.stringify({status:k.status,stars:[...k.stars],direction:k.direction,shuffled:k.shuffled,cardIdx:V,listQuery:He,listSection:ge}))}catch{}},Ae=[{id:"all",label:"全部",match:()=>!0},{id:"grammar",label:"文法",match:q=>q.section==="文法・練習"},{id:"speaking",label:"會話",match:q=>q.section==="話す・聞く"},{id:"reading",label:"閱讀",match:q=>q.section==="読む・書く"},{id:"proper",label:"固有名詞",match:q=>q.section==="固有名詞"}].filter(q=>q.id==="all"||r.some(q.match));d.innerHTML=`<main class="jpy5-workbook" data-vocab-wb>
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
            <button type="button" class="jpy5-settings-btn" data-vocab-settings-open aria-haspopup="dialog" aria-controls="l05-vocab-settings">${hn}<span>設定</span></button>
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
              ${Ae.map(q=>`<option value="${q.id}"${ge===q.id?" selected":""}>${q.id==="all"?"全部分類":o(q.label)}</option>`).join("")}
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
            ${Ae.map(q=>`<button type="button" data-vocab-section="${q.id}" aria-pressed="${q.id==="all"}">${o(q.label)} ${r.filter(q.match).length}</button>`).join("")}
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
    </main>`;let qe=d.querySelector("[data-vocab-wb]"),ke=d.querySelector("[data-vocab-card-col]"),Z=d.querySelector("[data-vocab-card]"),Re=d.querySelector("[data-card-speak]"),me=d.querySelector("[data-card-kicker]"),Pe=d.querySelector("[data-card-front]"),Ne=d.querySelector("[data-card-back]"),T=d.querySelector("[data-flip-hint]"),w=d.querySelector("[data-vocab-stats]"),p=d.querySelector('[data-act="star"]'),$=d.querySelector("[data-star-icon]"),G=d.querySelector("#l05-vocab-list-panel"),be=d.querySelector("[data-vocab-list]"),$e=d.querySelector("[data-list-count]"),g=d.querySelector("[data-list-search]"),I=d.querySelector("[data-list-section]"),B=d.querySelector("#l05-vocab-settings"),ce=d.querySelector("[data-vocab-summary]"),Se=d.querySelector("[data-vocab-jump]"),ue=d.querySelector("[data-vocab-jump-total]");re.querySelectorAll("[data-vocab-tab]").forEach(q=>{C(q,"click",()=>{je=q.dataset.vocabTab==="list"?"list":"cards",Te()})}),C(A,"change",Te),C(Z,"click",()=>{de.length&&(Ce=!Ce,Y())}),C(Re,"click",q=>{q.stopPropagation(),K(de[V])}),d.querySelectorAll("[data-act]").forEach(q=>{C(q,"click",()=>{let _=de[V],ve=q.dataset.act;if(ve==="prev")return Ke(-1);if(ve==="next")return Ke(1);_&&(ve==="star"?(k.stars.has(_.id)?k.stars.delete(_.id):k.stars.add(_.id),se(),Y(),G.hidden||fe()):(ve==="right"||ve==="wrong")&&(k.status[_.id]=ve,se(),de.length>1?Ke(1):Y(),G.hidden||fe()))})}),C(re.ownerDocument,"keydown",q=>{if(B.open)return;let _=q.target?.tagName;["INPUT","TEXTAREA","SELECT"].includes(_)||(q.code==="Space"?(q.preventDefault(),de.length&&(Ce=!Ce,Y())):q.key==="ArrowLeft"?Ke(-1):q.key==="ArrowRight"&&Ke(1))}),C(I,"change",()=>{ge=I.value,se(),fe()}),C(g,"input",()=>{He=g.value,se(),fe()}),C(be,"click",q=>{let _=q.target.closest("[data-speak-word]");if(_){q.stopPropagation();let ne=r.find(xe=>xe.id===_.dataset.speakWord);ne&&K(ne);return}let ve=q.target.closest("[data-pick-word]");if(!ve)return;let le=ve.dataset.pickWord,W=de.findIndex(ne=>ne.id===le);W>=0?(V=W,Ce=!1,se(),Y()):(pe="all",ie="all",U(le)),A.matches?fe():(je="cards",Te())}),C(d.querySelector("[data-vocab-settings-open]"),"click",()=>B.showModal?.()),B.querySelectorAll("[data-vocab-section]").forEach(q=>{C(q,"click",()=>{pe=q.dataset.vocabSection,B.querySelectorAll("[data-vocab-section]").forEach(_=>_.setAttribute("aria-pressed",String(_===q))),U()})}),B.querySelectorAll("[data-vocab-dir]").forEach(q=>{C(q,"click",()=>{k.direction=q.dataset.vocabDir,se(),B.querySelectorAll("[data-vocab-dir]").forEach(_=>_.setAttribute("aria-pressed",String(_===q))),Ce=!1,Y()})}),C(B.querySelector("[data-vocab-shuffle]"),"click",q=>{k.shuffled=!k.shuffled,se(),q.currentTarget.setAttribute("aria-pressed",String(k.shuffled)),q.currentTarget.textContent=k.shuffled?"隨機模式":"循序模式",U()}),B.querySelectorAll("[data-vocab-filter]").forEach(q=>{C(q,"click",()=>{ie=q.dataset.vocabFilter,B.querySelectorAll("[data-vocab-filter]").forEach(_=>_.setAttribute("aria-pressed",String(_===q))),U()})}),C(Se,"change",()=>{let q=Number(Se.value);Number.isInteger(q)&&q>=1&&q<=de.length&&(V=q-1,Ce=!1,se(),Y())}),C(B.querySelector("[data-vocab-reset]"),"click",()=>{k.status={},k.stars.clear(),V=0,ie="all",B.querySelectorAll("[data-vocab-filter]").forEach(q=>q.setAttribute("aria-pressed",String(q.dataset.vocabFilter==="all"))),U()}),U(b||r[V]?.id),Te()}if(n==="grammar"){let V=function(){let g=r.map((B,ce)=>{let Se=Array.isArray(B.examples)?B.examples:[],ue=ds(B);return`<article class="jpy5-note-card" id="source-${o(B.id)}" tabindex="-1">
          <div class="jpy5-note-topline">
            <span class="jpy5-note-num">${String(ce+1).padStart(2,"0")}</span>
            <span>${o(B.section||"文法・練習")}</span>
          </div>
          <h2 class="jpy5-note-pattern" lang="ja">${o(B.pattern||B.title||"")}</h2>
          <p class="jpy5-note-meaning">${o(ue.meaning)}</p>
          ${ue.formation?`<div class="jpy5-note-formation"><strong>接續</strong>${o(ue.formation)}</div>`:""}
          ${B.explanationZh?`<p style="margin:0 0 12px;line-height:1.75">${o(B.explanationZh)}</p>`:""}
          ${Se.length?`<div class="jpy5-note-examples">
            ${Se.map(Te=>`<div class="jpy5-note-example">
              <p class="jpy5-note-ex-ja" lang="ja">${o(Te.ja||"")}</p>
              ${Te.zh?`<p class="jpy5-note-ex-zh"${K?" hidden":""}>${o(Te.zh)}</p>`:""}
            </div>`).join("")}
          </div>`:""}
          ${ue.notes.length?`<div class="jpy5-note-extra">
            <ul>${ue.notes.map(Te=>`<li>${o(Te)}</li>`).join("")}</ul>
          </div>`:""}
          ${ue.comparisons.length?`<div class="jpy5-note-extra">
            <strong>相關句型對照</strong>
            <ul style="margin-top:4px">${ue.comparisons.map(Te=>`<li>${o(Te.text)}${Te.href?` <a href="${Te.href}">${o(Te.linkLabel)} →</a>`:Te.anchorId?` <a href="#${o(Te.anchorId)}" data-jump-note="${o(Te.anchorId)}">查看對照 →</a>`:""}</li>`).join("")}</ul>
          </div>`:""}
        </article>`}).join(""),I=i.length?i.map(B=>`<article class="jpy5-note-card" id="source-${o(B.id)}" tabindex="-1">
        <div class="jpy5-note-topline"><span class="jpy5-note-num">補充</span><span>學校補充資料</span></div>
        <h2 class="jpy5-note-pattern" lang="ja">${o(B.title||B.pattern||"")}</h2>
        ${B.meaningZh?`<p class="jpy5-note-meaning">${o(B.meaningZh)}</p>`:""}
        ${ht(B)}
      </article>`).join(""):"";ie.innerHTML=g+I},$=function(){let g=r.filter(fe=>je.status[fe.id]==="right").length,I=r.filter(fe=>je.status[fe.id]==="wrong").length,B=g+I,ce=B>0?Math.round(g/B*100):0;Ne.textContent=`已完成 ${B} / ${r.length} ｜ 正確率 ${ce}%`;let Se=ge[se];if(!Se){Z.textContent="沒有符合條件的句型卡",Re.innerHTML='<p style="color:var(--book-muted)">請在「設定」切換回「全部」。</p>',me.hidden=!0,Pe.hidden=!0,ke.disabled=!0;return}ke.disabled=!1,Pe.hidden=!1;let ue=ds(Se),Te=Array.isArray(Se.examples)&&Se.examples[0]?Se.examples[0]:null,Le=je.status[Se.id],Y=Le==="right"?" · ✓ 已答對":Le==="wrong"?" · ✕ 待重溫":"";Z.textContent=`${se+1} / ${ge.length} · ${Se.section||"文法・練習"}${Y}`,je.dir==="ja-zh"?(Re.innerHTML=`<div class="jpy5-card-front-main is-grammar" lang="ja">${o(Se.pattern||"")}</div>`,me.innerHTML=`<div class="jpy5-card-back-zh">${o(ue.meaning)}</div>
          ${ue.formation?`<div class="jpy5-note-formation" style="width:100%;text-align:left"><strong>接續</strong>${o(ue.formation)}</div>`:""}
          ${Te?`<div class="jpy5-note-extra" style="width:100%;text-align:left"><p lang="ja" style="margin:0;font-family:var(--book-ja)">${o(Te.ja)}</p>${Te.zh?`<p style="margin:4px 0 0;color:var(--book-muted)">${o(Te.zh)}</p>`:""}</div>`:""}`):(Re.innerHTML=`<div class="jpy5-card-back-zh">${o(ue.meaning)}</div>`,me.innerHTML=`<div class="jpy5-card-back-kana" lang="ja">${o(Se.pattern||"")}</div>
          ${ue.formation?`<div class="jpy5-note-formation" style="width:100%;text-align:left"><strong>接續</strong>${o(ue.formation)}</div>`:""}
          ${Te?`<div class="jpy5-note-extra" style="width:100%;text-align:left"><p lang="ja" style="margin:0;font-family:var(--book-ja)">${o(Te.ja)}</p></div>`:""}`),me.hidden=!Ae,ke.setAttribute("aria-expanded",String(Ae)),Pe.textContent=Ae?"點擊或按 Space 回到正面":"點擊或按 Space 翻面";let U=je.stars.has(Se.id);T.setAttribute("aria-pressed",String(U)),w.textContent=U?"★":"☆"},G=function(){let g=[...r];He==="wrong"?g=g.filter(I=>je.status[I.id]==="wrong"):He==="right"?g=g.filter(I=>je.status[I.id]==="right"):He==="starred"&&(g=g.filter(I=>je.stars.has(I.id))),ge=je.shuffled?Xt(g):g,se=Math.min(se,Math.max(0,ge.length-1)),Ae=!1,qe(),$()},be=function(g){ge.length&&(se=(se+g+ge.length)%ge.length,Ae=!1,qe(),$())},z=`jp-study-grammar-wb-v1:${m}`;X.textContent=`大家的日本語 ${j}，第 ${y} 課學校文法講義（g_2_${String(y).padStart(2,"0")}.pdf，共 ${r.length} 項句型）。`,D.innerHTML=`<a href="${we(m,"exercises")}">開始本課文法測驗 →</a>
      <button type="button" data-open-global-grammar>開啟跨課文法閃卡 →</button>`,C(D.querySelector("[data-open-global-grammar]"),"click",()=>{x?.(),u?.(t,"grammar")});let A="notes",K=!1;d.innerHTML=`<div class="jpy5-dir-layout" data-grammar-pane="notes">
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
        <button type="button" class="jpy5-settings-btn" data-gcard-settings-open aria-haspopup="dialog" aria-controls="l05-grammar-settings">${hn}<span>設定</span></button>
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
    </div>`;let h=d.querySelector('[data-grammar-pane="notes"]'),k=d.querySelector('[data-grammar-pane="cards"]'),pe=d.querySelector("[data-grammar-notes-main]"),ie=d.querySelector("[data-grammar-cards-list]"),de=d.querySelector("[data-toggle-ex-zh]");V(),O=qa({host:h,sidebarMount:pe,title:"句型目錄",ariaLabel:"本課句型目錄",idPrefix:"l05-grammar-toc",signal:H.signal,items:r.map((g,I)=>({targetId:`source-${g.id}`,badge:Jt[I]||String(I+1),label:g.pattern||g.title||"",lang:"ja"}))}),C(de,"click",()=>{K=!K,de.setAttribute("aria-pressed",String(K)),V()}),C(ie,"click",g=>{let I=g.target.closest("[data-jump-note]");if(!I)return;g.preventDefault(),re.querySelector(`#${CSS.escape(I.dataset.jumpNote)}`)?.scrollIntoView({behavior:"smooth",block:"start"})});let je=(()=>{try{let g=JSON.parse(localStorage.getItem(z)||"{}");return{status:g.status&&typeof g.status=="object"?g.status:{},stars:new Set(Array.isArray(g.stars)?g.stars:[]),dir:g.dir==="zh-ja"?"zh-ja":"ja-zh",shuffled:!!g.shuffled,idx:Number.isInteger(g.idx)?g.idx:0}}catch{return{status:{},stars:new Set,dir:"ja-zh",shuffled:!1,idx:0}}})(),He="all",ge=[...r],se=Math.min(Math.max(0,je.idx),Math.max(0,r.length-1)),Ae=!1,qe=()=>{try{localStorage.setItem(z,JSON.stringify({status:je.status,stars:[...je.stars],dir:je.dir,shuffled:je.shuffled,idx:se}))}catch{}},ke=d.querySelector("[data-gcard]"),Z=d.querySelector("[data-gcard-kicker]"),Re=d.querySelector("[data-gcard-front]"),me=d.querySelector("[data-gcard-back]"),Pe=d.querySelector("[data-gcard-hint]"),Ne=d.querySelector("[data-gcard-stats]"),T=d.querySelector('[data-gact="star"]'),w=d.querySelector("[data-gstar-icon]"),p=d.querySelector("#l05-grammar-settings");C(ke,"click",()=>{ge.length&&(Ae=!Ae,$())}),d.querySelectorAll("[data-gact]").forEach(g=>{C(g,"click",()=>{let I=ge[se],B=g.dataset.gact;if(B==="prev")return be(-1);if(B==="next")return be(1);I&&(B==="star"?(je.stars.has(I.id)?je.stars.delete(I.id):je.stars.add(I.id),qe(),$()):(B==="right"||B==="wrong")&&(je.status[I.id]=B,qe(),ge.length>1?be(1):$()))})}),C(d.querySelector("[data-gcard-settings-open]"),"click",()=>p.showModal?.()),p.querySelectorAll("[data-gdir]").forEach(g=>{g.setAttribute("aria-pressed",String(g.dataset.gdir===je.dir)),C(g,"click",()=>{je.dir=g.dataset.gdir,p.querySelectorAll("[data-gdir]").forEach(I=>I.setAttribute("aria-pressed",String(I===g))),Ae=!1,qe(),$()})});let $e=p.querySelector("[data-gshuffle]");$e.setAttribute("aria-pressed",String(je.shuffled)),$e.textContent=je.shuffled?"隨機模式":"循序模式",C($e,"click",()=>{je.shuffled=!je.shuffled,$e.setAttribute("aria-pressed",String(je.shuffled)),$e.textContent=je.shuffled?"隨機模式":"循序模式",G()}),p.querySelectorAll("[data-gfilter]").forEach(g=>{C(g,"click",()=>{He=g.dataset.gfilter,p.querySelectorAll("[data-gfilter]").forEach(I=>I.setAttribute("aria-pressed",String(I===g))),G()})}),C(p.querySelector("[data-greset]"),"click",()=>{je.status={},je.stars.clear(),se=0,He="all",p.querySelectorAll("[data-gfilter]").forEach(g=>g.setAttribute("aria-pressed",String(g.dataset.gfilter==="all"))),G()}),C(re.ownerDocument,"keydown",g=>{if(A!=="cards"||p.open)return;let I=g.target?.tagName;["INPUT","TEXTAREA","SELECT"].includes(I)||(g.code==="Space"?(g.preventDefault(),ge.length&&(Ae=!Ae,$())):g.key==="ArrowLeft"?be(-1):g.key==="ArrowRight"&&be(1))}),re.querySelectorAll("[data-grammar-tab]").forEach(g=>{C(g,"click",()=>{A=g.dataset.grammarTab==="cards"?"cards":"notes",re.querySelectorAll("[data-grammar-tab]").forEach(I=>I.setAttribute("aria-pressed",String(I.dataset.grammarTab===A))),h.hidden=A!=="notes",k.hidden=A!=="cards",A==="notes"?O?.updateActive():O?.closeSheet(!1)})}),G()}if(n==="exercises"){let V=function(p,$){if(!$.length)return;let G=ie();for(let g of $)g.correct?G.delete(g.q.id):G.add(g.q.id);de(G);let be=k(),$e=$.filter(g=>g.correct).length;be.unshift({id:`${Date.now()}`,at:new Date().toISOString(),label:p,score:$e,total:$.length,items:$.map(g=>({prompt:g.q.prompt,chosen:g.q.options.find(I=>I.id===g.answerId)?.text||"",correctText:g.q.options.find(I=>I.id===g.q.answerId)?.text||"",correct:g.correct}))}),pe(be)},Ae=function(p){Ce=["practice","quiz","history"].includes(p)?p:"practice",re.querySelectorAll("[data-ex-tab]").forEach($=>{$.setAttribute("aria-pressed",String($.dataset.exTab===Ce))}),je.forEach($=>{$.hidden=$.dataset.exPane!==Ce}),Ce==="history"&&w(),Ce==="quiz"&&!ge.hasChildNodes()&&Ne()},qe=function(p,{label:$,questions:G,examMode:be=!1,onRestart:$e,onRetryWrong:g,onBackToSetup:I}){let B=0,ce=null,Se=[],ue=!1;function Te(){if(!G.length){p.innerHTML=`<div class="jpy5-empty-card"><p>目前篩選條件下沒有符合的題目。</p>${I?'<button type="button" class="jpy5-secondary-btn" data-back-setup>返回測驗設定</button>':""}</div>`,p.querySelector("[data-back-setup]")?.addEventListener("click",I,{signal:H.signal});return}if(B>=G.length){ue||(ue=!0,V($,Se));let q=Se.filter(le=>le.correct).length,_=Se.filter(le=>!le.correct).map(le=>le.q),ve=Math.round(q/G.length*100);p.innerHTML=`<article class="jpy5-quiz-setup">
            <p style="margin:0;color:var(--book-muted);font-size:.88rem">${o($)}完成</p>
            <p style="margin:4px 0 6px;color:var(--book-primary);font:750 2.2rem/1.2 var(--book-sans);font-variant-numeric:tabular-nums">${q} / ${G.length}</p>
            <p style="margin:0 0 16px;color:var(--book-muted);font-size:.9rem">正確率 ${ve}%</p>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px">
              ${_.length?`<button type="button" class="jpy5-primary-btn" data-run-wrong>重做錯題（${_.length} 題）</button>`:""}
              <button type="button" class="${_.length?"jpy5-secondary-btn":"jpy5-primary-btn"}" data-run-again>再做一組</button>
              ${I?'<button type="button" class="jpy5-secondary-btn" data-back-setup>調整測驗設定</button>':""}
            </div>
            <div class="jpy5-history-list">
              ${Se.map((le,W)=>{let ne=le.q.options.find(oe=>oe.id===le.q.answerId)?.text||"",xe=le.q.options.find(oe=>oe.id===le.answerId)?.text||"";return`<div class="jpy5-feedback-box${le.correct?"":" is-wrong"}" style="margin:0">
                  <strong>${le.correct?"答對":"答錯"} · 第 ${W+1} 題：</strong><span lang="ja" style="font-family:var(--book-ja)">${o(le.q.prompt)}</span>
                  ${le.correct?"":`<div style="margin-top:4px;color:var(--book-accent)">你的答案：${o(xe)}</div>`}
                  <div style="margin-top:2px;color:var(--book-muted)">正確答案：${o(ne)}</div>
                </div>`}).join("")}
            </div>
          </article>`,p.querySelector("[data-run-wrong]")?.addEventListener("click",()=>g(_),{signal:H.signal}),p.querySelector("[data-run-again]")?.addEventListener("click",()=>$e(),{signal:H.signal}),p.querySelector("[data-back-setup]")?.addEventListener("click",()=>I?.(),{signal:H.signal});return}let Le=G[B],Y=ce!==null&&!be,U=Y&&ce===Le.answerId,fe=Math.round((B+(Y?1:0))/G.length*100),Ke=we(m,Le.module,Le.sourceId);p.innerHTML=`<article class="jpy5-question-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;color:var(--book-muted);font-size:.85rem">
            <span>第 ${B+1} / ${G.length} 題 · ${o($)}</span>
            <div style="display:flex;align-items:center;gap:10px">
              ${be?"":`<span>答對 ${Se.filter(q=>q.correct).length} 題</span>`}
              ${I?'<button type="button" class="jpy5-secondary-btn" data-back-setup style="min-height:36px;padding:4px 10px;font-size:.8rem">設定</button>':""}
            </div>
          </div>
          <div class="jpy5-progress-bar"><span style="width:${fe}%"></span></div>
          <h2 class="jpy5-question-prompt" lang="ja">${o(Le.prompt)}</h2>
          <div class="jpy5-choice-grid${Le.options.length===2?" is-binary":""}">
            ${Le.options.map((q,_)=>{let ve="jpy5-choice-btn";return Y&&(q.id===Le.answerId?ve+=" is-correct":q.id===ce&&(ve+=" is-wrong")),`<button type="button" class="${ve}" data-opt-id="${o(q.id)}"${Y?" disabled":""}>
                ${Le.options.length===2?"":`<span class="jpy5-choice-letter">${String.fromCharCode(65+_)}</span>`}
                <span>${o(q.text)}</span>
              </button>`}).join("")}
          </div>
          ${Y?`<div class="jpy5-feedback-box${U?"":" is-wrong"}">
            <strong>${U?"答對了":`正確答案：${o(Le.options.find(q=>q.id===Le.answerId)?.text||"")}`}</strong>
            ${Le.explanationZh?`<p style="margin:6px 0 0">${o(Le.explanationZh)}</p>`:""}
            ${Le.example?.ja?`<blockquote><p lang="ja" style="margin:0">${o(Le.example.ja)}</p>${Le.example.zh?`<p style="margin:2px 0 0">${o(Le.example.zh)}</p>`:""}</blockquote>`:""}
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:12px">
              <a href="${Ke}" style="color:var(--book-primary);font-weight:650;font-size:.86rem">回看本課${Qe[Le.module]||"文法"}來源 →</a>
              <button type="button" class="jpy5-primary-btn" data-next-q>${B+1===G.length?"查看練習結果":"下一題"}</button>
            </div>
          </div>`:""}
        </article>`,p.querySelectorAll("[data-opt-id]").forEach(q=>{q.addEventListener("click",()=>{ce=q.dataset.optId,Se.push({q:Le,answerId:ce,correct:ce===Le.answerId}),be&&(B+=1,ce=null),Te()},{signal:H.signal})}),p.querySelector("[data-next-q]")?.addEventListener("click",()=>{B+=1,ce=null,Te()},{signal:H.signal}),p.querySelector("[data-back-setup]")?.addEventListener("click",()=>I?.(),{signal:H.signal})}Te()},Z=function(p=null){let $=p||Xt(h).slice(0,Math.min(ke,h.length)),G=p?`錯題重溫（${$.length} 題）`:ke===10?"本課進階 10 題":"本課快速 5 題";qe(He,{label:G,questions:$,examMode:!1,onRestart:()=>Z(),onRetryWrong:be=>Z(be)})},Ne=function(){let p=ie(),$=K.filter(G=>p.has(G.id)).length;ge.innerHTML=`<div class="jpy5-quiz-setup">
        <h2>第 ${y} 課文法測驗（共 ${K.length} 題）</h2>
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
            ${[10,20,K.length].filter((G,be,$e)=>G>0&&$e.indexOf(G)===be).map(G=>`<button type="button" class="jpy5-setup-chip" data-qsetup-limit="${G}" aria-pressed="${me===G}">${G===K.length?`全部 ${G} 題`:`${G} 題`}</button>`).join("")}
          </div>
        </div>
        <div class="jpy5-setup-group">
          <span class="jpy5-setup-label">句型範圍</span>
          <div class="jpy5-setup-options">
            <button type="button" class="jpy5-setup-chip" data-qsetup-scope="all" aria-pressed="${Pe==="all"}">全部句型（${K.length}）</button>
            ${$?`<button type="button" class="jpy5-setup-chip" data-qsetup-scope="wrong" aria-pressed="${Pe==="wrong"}">曾答錯題目（${$}）</button>`:""}
            ${s.map((G,be)=>{let $e=K.filter(g=>g.sourceId===G.id).length;return $e?`<button type="button" class="jpy5-setup-chip" data-qsetup-scope="${o(G.id)}" aria-pressed="${Pe===G.id}" lang="ja">${Jt[be]||be+1} ${o(G.pattern)}（${$e}）</button>`:""}).join("")}
          </div>
        </div>
        <button type="button" class="jpy5-primary-btn" data-start-full-quiz>開始文法測驗</button>
      </div>`,ge.querySelectorAll("[data-qsetup-exam]").forEach(G=>{G.addEventListener("click",()=>{Re=G.dataset.qsetupExam==="true",Ne()},{signal:H.signal})}),ge.querySelectorAll("[data-qsetup-limit]").forEach(G=>{G.addEventListener("click",()=>{me=Number(G.dataset.qsetupLimit)||10,Ne()},{signal:H.signal})}),ge.querySelectorAll("[data-qsetup-scope]").forEach(G=>{G.addEventListener("click",()=>{Pe=G.dataset.qsetupScope,Ne()},{signal:H.signal})}),ge.querySelector("[data-start-full-quiz]")?.addEventListener("click",()=>T(),{signal:H.signal})},T=function(p=null){let $=[...K];if(p)$=p;else{if(Pe==="wrong"){let be=ie();$=$.filter($e=>be.has($e.id))}else Pe!=="all"&&($=$.filter(be=>be.sourceId===Pe));$=Xt($).slice(0,Math.min(me,$.length))}let G=Re?`文法模擬測驗（${$.length} 題）`:`文法測驗（${$.length} 題）`;qe(ge,{label:G,questions:$,examMode:Re,onRestart:()=>T(),onRetryWrong:be=>T(be),onBackToSetup:()=>Ne()})},w=function(){let p=k();if(!p.length){se.innerHTML=`<div class="jpy5-empty-card">
          <h2 style="margin:0 0 8px;font-size:1.12rem">暫時未有測驗紀錄</h2>
          <p style="margin:0 0 16px;color:var(--book-muted)">完成「本課練習」或「文法測驗」後，成績與答題明細會自動儲存在這裏。</p>
          <button type="button" class="jpy5-primary-btn" data-go-quiz>前往文法測驗</button>
        </div>`,se.querySelector("[data-go-quiz]")?.addEventListener("click",()=>Ae("quiz"),{signal:H.signal});return}se.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;color:var(--book-muted);font-size:.85rem">
        <span>共 ${p.length} 次測驗紀錄</span>
        <button type="button" class="jpy5-secondary-btn" data-clear-history style="color:var(--book-accent)">清除紀錄</button>
      </div>
      <div class="jpy5-history-list">
        ${p.map($=>{let G=$.total>0?Math.round($.score/$.total*100):0,be=new Date($.at).toLocaleString("zh-HK",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"});return`<article class="jpy5-history-card">
            <div class="jpy5-history-head">
              <div>
                <span class="jpy5-history-score">${$.score} / ${$.total}</span>
                <span class="jpy5-history-meta" style="margin-left:8px">${G}% · ${o($.label)}</span>
              </div>
              <span class="jpy5-history-meta">${o(be)}</span>
            </div>
            ${Array.isArray($.items)&&$.items.length?`<details>
              <summary>查看題目明細（${$.items.length} 題）</summary>
              <div style="display:grid;gap:6px;margin-top:8px;font-size:.86rem">
                ${$.items.map(($e,g)=>`<div>
                  <strong>${$e.correct?"✓":"✕"} ${g+1}.</strong> <span lang="ja" style="font-family:var(--book-ja)">${o($e.prompt)}</span>
                  <div style="color:var(--book-muted)">${$e.correct?`答案：${o($e.correctText)}`:`你的答案：${o($e.chosen)} ｜ 正確：${o($e.correctText)}`}</div>
                </div>`).join("")}
              </div>
            </details>`:""}
          </article>`}).join("")}
      </div>`,se.querySelector("[data-clear-history]")?.addEventListener("click",()=>{try{localStorage.removeItem(z)}catch{}w()},{signal:H.signal})},z=`jp-study-quiz-history-v1:${m}`,A=`jp-study-quiz-wrong-v1:${m}`,K=l.filter(p=>p.module==="grammar"),h=K.length?K:l;X.textContent=`依據第 ${y} 課學校文法與例句編製（共 ${K.length} 道文法題；本課生字測驗題庫建立前暫不顯示）。`,D.innerHTML=`<a href="${we(m,"reading")}?mode=questions">閱讀課後練習（${o(S)}）→</a>
      <a href="${we(m,"listening")}">聽力課本活動（話す・聞く）→</a>
      <button type="button" data-footer-all-cards>開啟跨課閃卡 →</button>`,C(D.querySelector("[data-footer-all-cards]"),"click",()=>{x?.(),u?.(t,"all")});let k=()=>{try{let p=JSON.parse(localStorage.getItem(z)||"[]");return Array.isArray(p)?p:[]}catch{return[]}},pe=p=>{try{localStorage.setItem(z,JSON.stringify(p.slice(0,30)))}catch{}},ie=()=>{try{let p=JSON.parse(localStorage.getItem(A)||"[]");return new Set(Array.isArray(p)?p:[])}catch{return new Set}},de=p=>{try{localStorage.setItem(A,JSON.stringify([...p]))}catch{}};d.innerHTML=`<main class="jpy5-workbook">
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
    </main>`;let Ce="practice",je=[...d.querySelectorAll("[data-ex-pane]")],He=d.querySelector("[data-quick-stage]"),ge=d.querySelector("[data-full-quiz-stage]"),se=d.querySelector("[data-history-stage]");re.querySelectorAll("[data-ex-tab]").forEach(p=>{C(p,"click",()=>Ae(p.dataset.exTab))});let ke=5;d.querySelectorAll("[data-quick-count]").forEach(p=>{C(p,"click",()=>{ke=Number(p.dataset.quickCount)||5,d.querySelectorAll("[data-quick-count]").forEach($=>$.setAttribute("aria-pressed",String($===p))),Z()})}),Z();let Re=!1,me=10,Pe="all"}let v=re.querySelector("h1");if(b){let z=re.querySelector(`#source-${CSS.escape(b)}`);z&&(v=z,requestAnimationFrame(()=>z.scrollIntoView({behavior:"smooth",block:"center"})))}return{focusTarget:v,dispose(){O?.dispose(),H.abort()}}}var fs="jp-study-intermediate-reader-text-size-v1",to="jp-study-theme",ao=[.25,.5,.75,1,1.25,1.5,1.75,2],Ln=["①","②","③","④","⑤","⑥","⑦","⑧","⑨","⑩","⑪","⑫","⑬","⑭","⑮","⑯","⑰","⑱","⑲","⑳"],no={"y3-intermediate-1-l01":"畳","y3-intermediate-1-l02":"外来語","y3-intermediate-1-l03":"時間よ、止まれ！","y3-intermediate-1-l04":"電話嫌い"},qn=Object.freeze({"y3-intermediate-1-l01":{url:"https://ttrw.jp/static/sound/sound202406111718097792.mp3",label:"課本原聲 · MP3 2（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-01.json",ranges:[[7.94,31.6],[33.7,66.3],[68.62,90.22],[92.66,118.3]],sentences:[[7.94,14.14],[14.9,19.04],[20.16,31.6],[33.7,38.5],[39.18,45.94],[47.16,50.62],[52.12,58.46],[60.24,66.3],[68.62,84.76],[86.66,90.22],[92.66,101.26],[103.48,109.18],[110.24,118.3]]},"y3-intermediate-1-l02":{url:"https://ttrw.jp/static/sound/sound202406111718098447.mp3",label:"課本原聲 · MP3 6（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-02.json",ranges:[[5.74,24.24],[24.24,42.76],[42.76,73.08],[75.26,98.58],[100.58,111.64],[111.64,122.56]],sentences:[[5.74,10.7],[11.8,15.38],[15.88,21.44],[21.44,24.24],[24.24,28.24],[29.48,34.62],[36.32,42.76],[42.76,47.68],[48.96,54.5],[56.02,60.56],[62.62,66.08],[67.78,73.08],[75.26,79.52],[80.7,83.52],[84.84,88.12],[90.44,98.58],[100.58,104.2],[105.5,111.64],[111.64,117.06],[118.02,122.56]]},"y3-intermediate-1-l03":{url:"https://ttrw.jp/static/sound/sound202406111718099311.mp3",label:"課本原聲 · MP3 11（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-03.json",ranges:[[10.08,26.04],[27.74,68.42],[70.3,88.2]],sentences:[[10.08,26.04],[27.74,31.3],[32.4,41.94],[42.22,56.24],[57.88,68.42],[70.3,78.06],[78.92,88.2]]},"y3-intermediate-1-l04":{url:"https://ttrw.jp/static/sound/sound202406121718175868.mp3",label:"課本原聲 · MP3 15（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-04.json",ranges:[[4.8,28.88],[30.62,46.84],[48.4,61.8],[64.34,90.7],[92.76,113.9]],sentences:[[4.8,9.12],[10.28,20.92],[22.46,28.88],[30.62,37.68],[38.66,44.58],[44.58,46.84],[48.4,54.4],[54.4,61.8],[64.34,72.08],[72.08,83.62],[84.88,90.7],[92.76,102.38],[104.04,113.9]]}});function ro(){try{let e=Number(localStorage.getItem(fs));return e>=.95&&e<=1.9?e:1.15}catch{return 1.15}}function Fa(e){if(!Number.isFinite(e)||e<0)return"0:00";let t=Math.floor(e/60),a=Math.floor(e%60);return`${t}:${String(a).padStart(2,"0")}`}function In(e,t,a){return!Array.isArray(e)||!e.length?o(t||""):e.map(n=>typeof n=="string"?o(n):n&&typeof n=="object"&&typeof n.text=="string"?!a||!n.reading?o(n.text):`<ruby>${o(n.text)}<rt>${o(Et(n.reading))}</rt></ruby>`:"").join("")}function so(e){if(!e||!Array.isArray(e.sentences))return null;let t=[];for(let a of e.sentences)Array.isArray(a?.tokens)&&t.push(...a.tokens);return t.length?t:null}function gs(e,t,a,n,r){let s=Array.isArray(e?.blocks)?e.blocks:[];if(!s.length)return null;let i=new Map((Array.isArray(t?.blocks)?t.blocks:[]).map(H=>[H.blockId,H])),l=a?.translations&&typeof a.translations=="object"?a.translations:{},b=a?.audio?.pages&&typeof a.audio.pages=="object"?a.audio.pages:{},u=n?.assetId&&Array.isArray(b[n.assetId])?b[n.assetId]:Object.values(b).find(Array.isArray)||[],E=new Map(u.map(H=>[H.id,H])),x=qn[r.key]?.ranges||[],L=qn[r.key]?.sentences||[],m=0,j=s.map((H,C)=>{let re=H.id||`paragraph${C+1}`,M=E.get(re),F=Array.isArray(x[C])?x[C]:null,Q=typeof H.speaker=="string"&&H.speaker?H.speaker:"",d=typeof H.text=="string"?H.text:"",D=i.get(re),X=so(D),O=Array.isArray(D?.sentences)?D.sentences.map(v=>{let z=m++,A=Array.isArray(L[z])?L[z]:null;return{id:v.id||`s-${z}`,index:z,tokens:Array.isArray(v.tokens)?v.tokens:[],start:A?A[0]:null,end:A?A[1]:null}}):[];return{id:re,index:C,speaker:Q,ja:d,zh:typeof l[re]=="string"?l[re]:"",tokens:X,sentences:O,start:Number.isFinite(M?.start)?M.start:F?F[0]:null,end:Number.isFinite(M?.end)?M.end:F?F[1]:null}}),y=new Map(j.map((H,C)=>[H.id,C])),R=(Array.isArray(a?.questions)?a.questions:[]).map(H=>{let C=0;return typeof H.evidence=="number"&&H.evidence>=0&&H.evidence<j.length?C=H.evidence:typeof H.evidence=="string"&&y.has(H.evidence)&&(C=y.get(H.evidence)),{prompt:H.prompt||"",choices:Array.isArray(H.choices)?H.choices:[],answer:Number.isInteger(H.answer)?H.answer:0,evidence:C}}),ee=a?.title||n?.label||`第 ${r.lesson} 課 閱讀`;return{key:r.key,sourceType:"textbook",title:ee,titleTokens:Array.isArray(a?.titleTokens)?a.titleTokens:null,guide:a?.guide||"",printedPage:n?.printedPage||null,paragraphs:j,questions:R}}function io(e,t){let n=(Array.isArray(e?.paragraphs)?e.paragraphs:[]).map((i,l)=>({id:`paragraph${l+1}`,index:l,speaker:"",ja:i.ja||"",zh:i.zh||"",tokens:Array.isArray(i.tokens)?i.tokens:null,start:null,end:null})),s=(Array.isArray(e?.questions)?e.questions:[]).map(i=>({prompt:i.prompt||"",choices:Array.isArray(i.choices)?i.choices:[],answer:Number.isInteger(i.answer)?i.answer:0,evidence:Number.isInteger(i.evidence)&&i.evidence>=0&&i.evidence<n.length?i.evidence:0}));return{key:t.key,sourceType:"practice",title:e?.title||`第 ${t.lesson} 課 閱讀`,titleTokens:null,guide:e?.guide||"",printedPage:null,paragraphs:n,questions:s}}function oo(e){return!e?.paragraphs?.length||!e?.questions?.length?null:{key:e.key,title:e.title,guide:e.guide||"閱讀課文後回答理解問題。",paragraphs:e.paragraphs.map(t=>({ja:t.ja,zh:t.zh,...Array.isArray(t.tokens)?{tokens:t.tokens}:{}})),questions:e.questions}}function ys(e,{lesson:t,catalog:a,previousLesson:n,nextLesson:r,assetUrl:s,privateFetch:i,fetchPublicReading:l,openTools:b,getVocabulary:u,getAccountId:E,getRate:x,setRate:L}){let m=new AbortController,j=(c,P,ae)=>c?.addEventListener(P,ae,{signal:m.signal}),y=window.matchMedia("(min-width: 960px)"),S=!!t.book?.startsWith("中級"),R=S?a.filter(c=>c.schoolYear===t.schoolYear&&c.book?.startsWith("中級")):a.filter(c=>c.schoolYear===t.schoolYear),ee=S&&n&&!n.book?.startsWith("中級")?null:n,H=r,C=qn[t.key]||null,re=S?t.local?.listening?.audioId:null,M=C?.url||(re?s(re):""),F=C?.label||(re?"課本原聲 · 點擊段落或播放全文":""),Q=!!M,d=!0,D=!1,X=!0,O=!1,v="original",z="practice",A="questions",K=ro(),h=null,k=null,pe=null,ie=!1,de=typeof x=="function"?x():1,V=null,Ce=null,je=new Set,He=fa(t),ge=t.local?.reading?.assetId?s(t.local.reading.assetId):"",se=t.local?.guide?.assetId?s(t.local.guide.assetId):"",Ae=(c,P)=>c?`<a href="${we(c.key,"reading")}">${P}<small>${o(jn(c,t))}</small></a>`:"",qe=e.ownerDocument.createElement("section");qe.id="unified-reading-entry",He&&(qe.dataset.y13Study="true"),qe.dataset.lessonKey=t.key,qe.dataset.view="reading",qe.dataset.readerModeState=v,qe.dataset.companionTab=z,qe.style.setProperty("--intermediate-text-size",`${K}rem`);let ke=He?ya(t,a,S?"reading":"listening",{section:"reading"}):`<header class="intermediate-header" data-reader-only>
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${at(t.schoolYear,t.key)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="unified-lesson-menu">
            <span data-picker-label>第 ${t.lesson} 課 · ${o(t.book)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="unified-lesson-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${t.schoolYear} 學年 · ${o(t.book)}</p>
            ${R.map(c=>`<a href="${we(c.key,"reading")}"${c.key===t.key?' aria-current="page"':""}>
              <span>第 ${c.lesson} 課 · ${o(no[c.key]||c.book)}</span>${c.key===t.key?"<small>目前</small>":""}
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
      ${Object.entries(Qe).map(([c,P])=>`<a href="${we(t.key,c)}"${c==="reading"?' aria-current="page"':""}>${P}</a>`).join("")}
    </nav>
  </header>`;qe.innerHTML=`${ke}
  ${He&&!S?za(t,"reading"):""}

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
        ${ge||se?`<div class="private-source-actions">
          ${ge?`<a class="original-reference" href="${o(ge)}" target="_blank" rel="noopener">課本全課 PDF ↗</a>`:""}
          ${se?`<a href="${o(se)}" target="_blank" rel="noopener">學習輔導用書 PDF ↗</a>`:""}
        </div>`:""}
      </details>
      <nav class="lesson-neighbours" aria-label="按教材次序轉課">
        ${Ae(ee,"← 上一課")}${Ae(H,"下一課 →")}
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

  <div class="intermediate-audio-dock"${Q?"":" hidden"}>
    <div class="intermediate-player">
      ${Q?`<audio preload="metadata" src="${o(M)}" data-dock-audio></audio>`:""}
    </div>
    <div class="audio-dock-bar" data-reader-only>
      <button type="button" class="dock-play-btn" data-dock-play aria-label="播放或暫停課本原聲">▶</button>
      <div class="dock-center">
        <div class="dock-meta">
          <span class="dock-label" data-dock-label>${o(F)}</span>
          <span class="dock-time" data-dock-time>0:00 / 0:00</span>
        </div>
        <div class="dock-track" data-dock-track role="slider" tabindex="0" aria-label="朗讀進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="dock-fill" data-dock-fill></div>
        </div>
      </div>
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">
        ${ao.map(c=>`<option value="${c}"${Math.abs(c-de)<.01?" selected":""}>${c}×</option>`).join("")}
      </select>
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">🔁 句</button>
    </div>
  </div>`,e.replaceChildren(qe);let Z=c=>qe.querySelector(c),Re=Z("[data-lesson-picker-group]"),me=Z("[data-lesson-picker]"),Pe=Z("[data-lesson-picker-menu]"),Ne=Z("[data-picker-label]"),T=Z("[data-reader-display-group]"),w=Z("[data-reader-display]"),p=Z("[data-reader-display-settings]"),$=Z("[data-reader-smaller]"),G=Z("[data-reader-larger]"),be=Z("[data-reader-theme]"),$e=Z("[data-intermediate-tools]"),g=[...qe.querySelectorAll("[data-reader-mode]")],I=[...qe.querySelectorAll("[data-companion-tab]")],B=Z(".official-reader-title"),ce=Z("[data-reader-furigana]"),Se=Z("[data-reader-translation]"),ue=Z("[data-reader-sentences]"),Te=Z("[data-audio-loading]"),Le=Z("#unified-reading-text"),Y=Z("[data-reader-next-cta]"),U=Z("[data-reader-go-practice]"),fe=Z("[data-source-note]"),Ke=Z("[data-intermediate-practice]"),q=Z("[data-intermediate-bilingual]"),_=Z("[data-dock-audio]"),ve=Z("[data-dock-play]"),le=Z("[data-dock-label]"),W=Z("[data-dock-time]"),ne=Z("[data-dock-track]"),xe=Z("[data-dock-fill]"),oe=Z("[data-dock-speed]"),De=Z("[data-dock-loop]");function Ee(){if(!be)return;let c=document.documentElement.dataset.theme==="dark";be.textContent=c?"切換米白模式":"切換夜間模式"}function Ye(c){if(K=Math.min(1.9,Math.max(.95,Math.round((K+c)*100)/100)),qe.style.setProperty("--intermediate-text-size",`${K}rem`),$&&($.disabled=K<=.95),G&&(G.disabled=K>=1.9),c)try{localStorage.setItem(fs,String(K))}catch{}}function Ve(){if(k){if(pe){pe.openMode(A);return}pe=Ct(Ke,k,{official:h?.sourceType==="textbook",embedded:!0,mode:A,vocabulary:typeof u=="function"?u(t.key):[],accountId:typeof E=="function"?E():"",furigana:d,onModeChange:c=>{A=c}})}}function J(c){z=c==="bilingual"?"bilingual":"practice",qe.dataset.companionTab=z;for(let Ie of I)Ie.setAttribute("aria-selected",String(Ie.dataset.companionTab===z));let P=y.matches,ae=ie&&!!k&&(P?z==="practice":v==="practice"),ye=ie&&P&&z==="bilingual";Ke.hidden=!ae,q.hidden=!ye,ae&&Ve()}function ze(c){let P=c==="practice"&&!!k,ae=y.matches;v=P?"practice":"original",qe.dataset.readerModeState=v,Le.hidden=!ie||!ae&&P,Y.hidden=!ie||!k||ae||P;for(let ye of g)ye.setAttribute("aria-pressed",String(ye.dataset.readerMode===v));P&&!ae&&(z="practice"),J(z)}function _e(){Se.setAttribute("aria-pressed",String(D&&!Se.disabled)),Le.querySelectorAll(".reader-block").forEach(c=>{let P=c.dataset.blockId,ae=c.querySelector(".reader-translation"),ye=c.querySelector(".paragraph-peek-button");if(!ae)return;let Ie=D!==je.has(P);ae.hidden=!Ie,ye&&ye.setAttribute("aria-pressed",String(Ie))})}function Me(c){return Array.isArray(c.sentences)&&c.sentences.length?c.sentences.map(P=>{let ae=Q&&X&&Number.isFinite(P.start)&&Number.isFinite(P.end),ye=In(P.tokens,"",d);if(!ae)return`<span class="reader-sentence" data-sentence-index="${P.index}">${ye}</span>`;let Ie=V?.kind==="sentence"&&V.index===P.index;return`<span class="reader-sentence" data-sentence-index="${P.index}" role="button" tabindex="0" aria-pressed="${Ie}" aria-label="播放第 ${P.index+1} 句">${ye}</span>`}).join(""):In(c.tokens,c.ja,d)}function Xe(){h&&(B.innerHTML=In(h.titleTokens,h.title,d),Ne&&(Ne.textContent=`第 ${t.lesson} 課 · ${h.title}`),Le.setAttribute("aria-label",h.title),Le.innerHTML=h.paragraphs.map(c=>{let P=Ln[c.index]||`第 ${c.index+1} 段`,ae=D!==je.has(c.id),ye=V?.kind==="paragraph"&&V.index===c.index;return`<div class="reader-block" data-block-id="${o(c.id)}">
        <div class="reader-block-head">
          <span class="reader-block-badge">${o(P)}${c.speaker?` · ${o(c.speaker)}`:""}</span>
          <div class="reader-block-actions">
            ${c.zh?`<button type="button" class="paragraph-peek-button" data-peek-block="${o(c.id)}" aria-pressed="${ae}" aria-label="顯示或隱藏第 ${c.index+1} 段繁中翻譯">譯</button>`:""}
            ${Q&&Number.isFinite(c.start)?`<button type="button" class="paragraph-audio-button" data-speak-para="${c.index}" aria-pressed="${ye}" aria-label="播放第 ${c.index+1} 段">${ye?"⏸ 朗讀中":"▶ 朗讀"}</button>`:""}
          </div>
        </div>
        <p>${Me(c)}</p>
        ${c.zh?`<p class="reader-translation" lang="zh-Hant"${ae?"":" hidden"}>${o(c.zh)}</p>`:""}
      </div>`}).join(""))}function it(){if(!h)return;let c=h.paragraphs.filter(P=>P.zh);if(q.replaceChildren(),c.length)for(let P of c){let ae=document.createElement("article");ae.className="bilingual-card";let ye=document.createElement("h3");ye.textContent=`第 ${Ln[P.index]||P.index+1} 段翻譯`;let Ie=document.createElement("p");Ie.lang="zh-Hant",Ie.textContent=P.zh,ae.append(ye,Ie),q.append(ae)}else{let P=document.createElement("p");P.className="bilingual-empty",P.textContent="本課暫未提供逐段繁體中文翻譯。",q.append(P)}}He?xn(qe,{signal:m.signal,onOpenTools:b}):(j(me,"click",()=>{let c=me.getAttribute("aria-expanded")==="true";me.setAttribute("aria-expanded",String(!c)),Pe.hidden=c,w.setAttribute("aria-expanded","false"),p.hidden=!0}),j(w,"click",()=>{let c=w.getAttribute("aria-expanded")==="true";w.setAttribute("aria-expanded",String(!c)),p.hidden=c,me.setAttribute("aria-expanded","false"),Pe.hidden=!0}),j(document,"click",c=>{!p.hidden&&!T.contains(c.target)&&(w.setAttribute("aria-expanded","false"),p.hidden=!0),!Pe.hidden&&!Re.contains(c.target)&&(me.setAttribute("aria-expanded","false"),Pe.hidden=!0)}),j($,"click",()=>Ye(-.1)),j(G,"click",()=>Ye(.1)),j(be,"click",()=>{let c=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=c;try{localStorage.setItem(to,c)}catch{}Ee()}),j($e,"click",()=>b?.())),j(ce,"click",()=>{d=!d,ce.setAttribute("aria-pressed",String(d)),Xe(),pe?.setFurigana?.(d)}),j(Se,"click",()=>{D=!D,je.clear(),_e()}),j(ue,"click",()=>{X=!X,ue.setAttribute("aria-pressed",String(X)),!X&&V?.kind==="sentence"&&(V=null,_?.pause()),Xe()}),j(De,"click",()=>{O=!O,De.setAttribute("aria-pressed",String(O)),V?.kind==="sentence"&&le&&(le.textContent=`逐句點讀 · 第 ${V.index+1} 句${O?"（重播中）":""}`)});for(let c of g)j(c,"click",()=>ze(c.dataset.readerMode));for(let c of I)j(c,"click",()=>J(c.dataset.companionTab));j(U,"click",()=>{ze("practice"),qe.querySelector(".intermediate-workspace")?.scrollIntoView({block:"start"})}),j(y,"change",()=>ze(v));function et(){Le.querySelectorAll(".paragraph-audio-button").forEach(c=>{let P=V?.kind==="paragraph"&&Number(c.dataset.speakPara)===V.index;c.setAttribute("aria-pressed",String(P)),c.textContent=P?"⏸ 朗讀中":"▶ 朗讀"}),Le.querySelectorAll('.reader-sentence[role="button"]').forEach(c=>{let P=V?.kind==="sentence"&&Number(c.dataset.sentenceIndex)===V.index;c.setAttribute("aria-pressed",String(P))}),le&&(V?V.kind==="paragraph"?le.textContent=`正在朗讀第 ${Ln[V.index]||V.index+1} 段`:le.textContent=`逐句點讀 · 第 ${V.index+1} 句${O?"（重播中）":""}`:le.textContent=F||"課本原聲 · 點擊句子或播放全文")}function jt(c){for(let P of h?.paragraphs||[]){let ae=(P.sentences||[]).find(ye=>ye.index===c);if(ae)return ae}return null}function te(){Ce!==null&&(clearTimeout(Ce),Ce=null)}function he(){if(te(),!(!V||!_)){if(V.pendingSeek!==null){if(_.readyState>=1){let c=V.pendingSeek;V.pendingSeek=null;try{_.currentTime=c}catch{}}Ce=setTimeout(he,25);return}if(!_.seeking&&V.end!==null&&_.currentTime>=V.end-.025){if(V.kind==="sentence"&&O){try{_.currentTime=V.start}catch{}Ce=setTimeout(he,25);return}V=null,_.pause(),et();return}_.paused||(Ce=setTimeout(he,25))}}function Fe(c,P,ae,ye){if(!Q||!_||!Number.isFinite(ae))return;if(!_.paused&&V?.kind===c&&V.index===P){V=null,te(),_.pause(),et();return}te();let Ie={kind:c,index:P,start:ae,end:Number.isFinite(ye)?ye:null,pendingSeek:ae};if(V=Ie,_.playbackRate=de,_.readyState>=1)try{_.currentTime=ae,Ie.pendingSeek=null}catch{}et(),_.play().then(()=>{if(V===Ie){if(Ie.pendingSeek!==null&&_.readyState>=1){let Ge=Ie.pendingSeek;Ie.pendingSeek=null;try{_.currentTime=Ge}catch{}}he()}}).catch(()=>{V===Ie&&(V=null,te(),et())})}return j(Le,"click",c=>{let P=c.target.closest("[data-peek-block]");if(P){let Ie=P.dataset.peekBlock;je.has(Ie)?je.delete(Ie):je.add(Ie),_e();return}let ae=c.target.closest("[data-speak-para]");if(ae){let Ie=Number(ae.dataset.speakPara),Ge=h?.paragraphs?.[Ie];Ge&&Fe("paragraph",Ie,Ge.start,Ge.end);return}let ye=c.target.closest('.reader-sentence[role="button"]');if(ye){let Ie=Number(ye.dataset.sentenceIndex),Ge=jt(Ie);Ge&&Fe("sentence",Ie,Ge.start,Ge.end)}}),j(Le,"keydown",c=>{if(c.key!=="Enter"&&c.key!==" ")return;let P=c.target.closest('.reader-sentence[role="button"]');if(!P)return;c.preventDefault();let ae=Number(P.dataset.sentenceIndex),ye=jt(ae);ye&&Fe("sentence",ae,ye.start,ye.end)}),Q&&_&&(_.playbackRate=de,j(ve,"click",()=>{_.paused?(V=null,_.playbackRate=de,et(),_.play().catch(()=>{})):(V=null,_.pause(),et())}),j(_,"play",()=>{ve.textContent="⏸"}),j(_,"pause",()=>{ve.textContent="▶",V||et()}),j(_,"ended",()=>{V=null,ve.textContent="▶",xe.style.width="0%",et()}),j(_,"loadedmetadata",()=>{if(W.textContent=`${Fa(_.currentTime)} / ${Fa(_.duration)}`,V?.pendingSeek!==null&&V&&_.readyState>=1){let c=V.pendingSeek;V.pendingSeek=null;try{_.currentTime=c}catch{}}}),j(_,"canplay",()=>{if(V?.pendingSeek!==null&&V&&_.readyState>=1){let c=V.pendingSeek;V.pendingSeek=null;try{_.currentTime=c}catch{}}}),j(_,"timeupdate",()=>{if(V&&V.pendingSeek===null&&!_.seeking&&V.end!==null&&_.currentTime>=V.end-.03){if(V.kind==="sentence"&&O){try{_.currentTime=V.start}catch{}return}V=null,te(),_.pause(),et();return}if(_.duration>0){let c=Math.min(100,_.currentTime/_.duration*100);xe.style.width=`${c}%`,ne.setAttribute("aria-valuenow",String(Math.round(c))),W.textContent=`${Fa(_.currentTime)} / ${Fa(_.duration)}`}}),j(ne,"click",c=>{if(!(_.duration>0))return;let P=ne.getBoundingClientRect(),ae=Math.min(1,Math.max(0,(c.clientX-P.left)/P.width));_.currentTime=ae*_.duration}),j(_,"error",()=>{C&&re&&_.src!==s(re)&&(_.src=s(re),le.textContent="本機離線原聲")})),j(oe,"change",()=>{if(de=Number(oe.value)||1,_){_.defaultPlaybackRate=de,_.playbackRate=de;for(let c of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])c in _&&(_[c]=!0)}L?.(de)}),Ye(0),Ee(),(async()=>{try{let c=S?t.local?.reading:null,P=Array.isArray(c?.pages)?c.pages.find(Be=>Be.readerId):null;if(P&&typeof i=="function")try{let[Be,Ue,Je]=await Promise.all([i(s(P.readerId),"application/json"),P.studyId?i(s(P.studyId),"application/json").catch(()=>null):null,c.learningId?i(s(c.learningId),"application/json").catch(()=>null):null]),bt=await Be.json(),na=Ue?await Ue.json():null,ra=Je?await Je.json():null;m.signal.aborted||(h=gs(bt,na,ra,P,t))}catch{h=null}if(!h&&C?.publicReader&&!m.signal.aborted)try{let Be=await fetch(C.publicReader,{cache:"no-cache",mode:"cors",credentials:"omit",signal:m.signal});if(Be.ok){let Ue=await Be.json();!m.signal.aborted&&Ue?.version===1&&(h=gs(Ue.reader,Ue.study,Ue,{printedPage:Ue.printedPage,label:Ue.title},t))}}catch{h=null}if(!h&&!m.signal.aborted){let Be=await l(t.key);!m.signal.aborted&&Be&&(h=io(Be,t))}if(m.signal.aborted)return;if(!h){Te.textContent="本課閱讀資料暫未能載入。";return}k=oo(h);let ae=h.questions.length,ye=g.find(Be=>Be.dataset.readerMode==="practice");ye&&ae&&(ye.textContent=`✏️ 課後練習 (${ae})`);let Ie=I.find(Be=>Be.dataset.companionTab==="practice");Ie&&ae&&(Ie.textContent=`課後練習 (${ae})`);let Ge=h.sourceType==="practice";Z("[data-reading-origin]").textContent=Ge?"App 原創延伸閱讀":"課本原文",Ge?(g.find(Be=>Be.dataset.readerMode==="original").textContent="📖 短文",fe.textContent=`App 原創延伸閱讀，按${t.book}第 ${t.lesson} 課的詞彙和文法編寫。${S?"":"可切換至「原創聆聽」使用合成朗讀。"}`):h.printedPage&&(fe.textContent=`大家的日本語 ${t.book}，第 ${t.lesson} 課，印刷第 ${h.printedPage} 頁。${C?"課本原聲由天天日文提供。":""}`),Xe(),it(),ie=!0,Te.textContent="",ce.disabled=!h.paragraphs.some(Be=>Array.isArray(Be.tokens)&&Be.tokens.length),Se.disabled=!h.paragraphs.some(Be=>!!Be.zh);let yt=Q&&h.paragraphs.some(Be=>(Be.sentences||[]).some(Ue=>Number.isFinite(Ue.start)&&Number.isFinite(Ue.end)));ue.hidden=!yt,ue.disabled=!yt,ue.setAttribute("aria-pressed",String(X&&yt));for(let Be of g)Be.disabled=Be.dataset.readerMode==="practice"&&!k;_e(),ze(v)}catch{m.signal.aborted||(Te.textContent="載入本課閱讀時發生錯誤，請稍後重試。")}})(),{focusTarget:B,dispose(){m.abort(),te(),pe?.stop?.(),_&&(_.pause(),_.removeAttribute("src"))}}}var ma="jp-study-private-v1",lo="/__local/catalog.json",st=e=>`/__local/asset/${encodeURIComponent(e)}`,Rt=e=>`第 ${e.schoolYear} 學年 · ${e.book} · 第 ${e.lesson} 課`;var bs='<a class="back-link" href="#/courses">← 課程目錄</a>',ms='<p id="remedial-storage-status" role="status"></p>',Rn=[.25,.5,.75,1,1.25,1.5,1.75,2],Pt="jp-study-narration-rate-v1",Pn={"y3-intermediate-1-l01":"畳","y3-intermediate-1-l02":"外来語","y3-intermediate-1-l03":"時間よ、止まれ！","y3-intermediate-1-l04":"電話嫌い"},Ft=e=>!!e?.book?.startsWith("中級"),vs=e=>Ft(e)?Object.entries(Qe):[["vocabulary","生字"],["grammar","文法"],["listening","會話"],["exercises","練習"]],Dt=(e,t)=>!Ft(e)&&t==="listening"?"會話":Qe[t];function co(){try{return Ut(JSON.parse(localStorage.getItem(un)))}catch{return Ut(null)}}async function Ka(e){try{return await caches.match(e,{cacheName:ma})}catch{return}}async function St(e,t,a){try{let n=await fetch(e,{cache:"no-store",signal:a});if(!n.ok||!n.headers.get("Content-Type")?.startsWith(t))throw new Error("私人教材未能載入");try{let r=await caches.open(ma);a?.aborted||await r.put(e,n.clone())}catch{}return n}catch(n){a?.throwIfAborted();let r=await Ka(e);if(r?.headers.get("Content-Type")?.startsWith(t))return r;throw n}}function ks(e,t,a){return t?St(st(t),"application/json",a).then(n=>n.json()).then(n=>n?.key===e&&n.version===1?n:null).catch(()=>null):Promise.resolve(null)}function uo(e,t){let a=e.translations;if(!a&&typeof e.translationsJson=="string")try{a=JSON.parse(e.translationsJson)}catch{return[]}if(!a||typeof a!="object")return[];if(Array.isArray(a))if(a.every(n=>typeof n=="string")){if(a.length!==t.length)return[];a=Object.fromEntries(t.map((n,r)=>[n.id,a[r]]))}else a=Object.fromEntries(a.filter(n=>n&&(n.blockId||n.id)).map(n=>[n.blockId||n.id,n.zh??n.text]));return t.flatMap(({id:n})=>typeof a[n]=="string"&&a[n].trim()?[[n,a[n]]]:[])}function $s(e,t,a){let n,r=()=>{if(e)return n??(n=St(lo,"application/json").then(l=>l.json()).catch(()=>{n=void 0})),n},s=async l=>(await r())?.lessons?.[l];return{reader:Dr({local:e,async loadReader(l,b){if(!e){let S=t();if(!S||!a)return null;let R=await Promise.all(l.pages.map(C=>a.load(S,C.assetId)));if(b?.aborted||t()!==S)return null;let ee=[],H=R.flatMap((C,re)=>{if(!C)return[];let M=l.pages[re],F=C.version===1&&Ht(JSON.parse(C.readerJson),M),Q=F&&Gt(JSON.parse(C.studyJson),M,F);if(!Q)throw new Error("Invalid account reader");return ee.push(...uo(C,F)),{...M,blocks:F,study:Q}});return H.length?{pages:H,activities:{translations:Object.fromEntries(ee)}}:null}let u=await s(l.key);b?.throwIfAborted();let E=u?.reading,x=l.pages.map(S=>E?.pages?.find(R=>R.page===S.page));if(x.some(S=>!S?.readerId))return null;let[L,m]=await Promise.all([Promise.all(x.map(S=>Cn(S,b))),ks(l.key,E.learningId,b)]),j=u.listening?.audioId;return{pages:L.map(({blocks:S,study:R},ee)=>({...l.pages[ee],blocks:S,study:R,ranges:j===l.recording.audioId?Ss(m?.audio,x[ee],S,j):[]})),activities:m}},async getAudio(l){let b=(await s(l.key))?.listening?.audioId;if(b)return{source:st(b),matchesRecording:b===l.recording.audioId}},mountSourceDetails(l,b){if(e&&!b.publicReader)return ko(l,s(b.key))},applyRate(l,b){b.after(document.createRange().createContextualFragment(Ts("reader-narration-rate"))),zn(l,b)},getRate:Ya,getAccountId:t,signIn:a?.signIn}),loadMetadata:r}}function po(e){let t=document.querySelector("#private-tools");if(!Object.values(e||{}).some(s=>s.reading?.assetId||s.listening?.audioId))return;t.hidden=!1;let a=t.querySelector("#private-cache-summary"),n=t.querySelector("#clear-private-cache");async function r(){try{let i=(await caches.has(ma)?await(await caches.open(ma)).keys():[]).filter(l=>new URL(l.url).pathname.startsWith("/__local/asset/")).length;a.textContent=i?`已儲存 ${i} 個私人教材檔案。`:"未有私人教材檔案下載。",n.disabled=i===0}catch{a.textContent="目前未能檢查私人教材副本。",n.disabled=!0}}window.addEventListener("jp-study-tools-opened",r),n.addEventListener("click",async()=>{n.disabled=!0;try{await caches.delete(ma),await r(),a.textContent="已移除私人教材副本。";let s=document.querySelector("#private-offline-status");s&&(s.textContent="本課閱讀尚未準備離線副本。");let i=document.querySelector("#audio-status");i&&document.querySelector("#private-audio audio")&&(i.textContent="音訊已載入，已移除離線副本。")}catch{a.textContent="未能移除私人教材副本，請重試。",n.disabled=!1}}),r()}function go(e,t){if(t.review==="missing"&&["vocabulary","grammar","exercises"].includes(e))return"";let a=Vt(t),n=oa(t);return e==="vocabulary"||e==="grammar"?t.count&&(n=`${t.count} ${e==="vocabulary"?"詞":"項"} · ${n}`):a!=="verified"&&e==="reading"&&t.online&&!t.assetId&&!t.pages?.length?(a="online",n=t.online.requiresAccount?"登入閱讀":"線上可用"):e==="listening"&&a==="online"?n="課本原聲 · 線上可用":e==="listening"&&t.audioId?n=`本機錄音 · ${n}`:e==="reading"&&(t.pages?.length||t.assetId)?n=`本機課文 · ${n}`:e==="exercises"&&t.available&&a!=="verified"&&(a="practice",n="原創練習"),`<span class="module-status status-${a}">${o(n)}</span>`}function fo(e){let t=ot(e.key),a=Ft(e),n=t?.title||Pn[e.key],r=a?"reading":"vocabulary";return`<article class="lesson-tile" data-lesson-key="${e.key}">
    <div class="lesson-tile-head">
      <p>${o(e.book)} · 第 ${e.lesson} 課</p>
      ${a?'<span class="lesson-tile-tag">原聲閱讀</span>':""}
    </div>
    <h3><a href="${we(e.key,r)}" data-course-focus="lesson-title">${n?`<span lang="ja">${o(n)}</span>`:`第 ${e.lesson} 課`} <span aria-hidden="true">→</span></a></h3>
    <div class="module-links">${vs(e).map(([s,i])=>{let l=e.modules[s];return`<a href="${we(e.key,s)}"><span>${i}</span>${go(s,l)}</a>`}).join("")}</div>
  </article>`}function ws(e,t){if(!t)return"";let a=e.filter(r=>r.schoolYear===t),n=[...new Set(a.map(r=>r.book))];return`<section class="course-year-section" aria-labelledby="year-lessons-title">
    <h2 id="year-lessons-title" tabindex="-1">第 ${t} 學年 <small>${a.length} 課</small></h2>
    ${n.map(r=>`<h3 class="course-book-heading">${o(r)}</h3>
    <div class="lesson-directory">${a.filter(s=>s.book===r).map(fo).join("")}</div>`).join("")}
  </section>`}function hs(e){return`<article class="course-material" id="source-${o(e.id)}" tabindex="-1">
    <h3 lang="ja">${o(e.title||e.pattern||e.kanji||e.kana)}</h3>
    ${e.kanji&&e.kana?`<p lang="ja">${o(e.kana)}</p>`:""}
    ${e.meaningZh?`<p>${o(e.meaningZh)}</p>`:""}
    ${e.explanationZh?`<p>${o(e.explanationZh)}</p>`:""}
    ${ht(e)}
    ${["vocabulary","grammar"].includes(e.type)?`<button type="button" data-material-review="${o(e.id)}">溫習這張卡</button>`:""}
  </article>`}function yo(e){return`${e.readerId?'<div id="reader-view"><p role="status">正在載入正文…</p></div>':""}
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
  </details>`}async function Cn(e,t){let a=await St(st(e.readerId),"application/json",t),n=Ht(await a.json(),e);if(!n)throw new Error("Invalid reader");let r;if(e.studyId)try{let s=await St(st(e.studyId),"application/json",t);r=Gt(await s.json(),e,n)}catch{}return{blocks:n,study:r}}async function bo(e,t,a,n,r,s,i){let l=e.querySelector("#page-view"),b=e.querySelector("#reader-view"),u=e.querySelector("#show-reader"),E=e.querySelector("#show-page"),x=L=>{b&&(b.hidden=!L,l.hidden=L,L||(b.querySelector("audio")?.pause(),e.querySelector(".reader-scan").open=!0,i()),u.setAttribute("aria-pressed",String(L)),E.setAttribute("aria-pressed",String(!L)))};if(u?.addEventListener("click",()=>x(!0)),E?.addEventListener("click",()=>x(!1)),!!b)try{let[{blocks:L,study:m},j]=await Promise.all([s,n]);if(!a())return;ho(b,L,m,m?"正文及註音已對照原頁。圖像及附註可在「原頁」查看。":"此處顯示已核對的日文正文。註音、圖像及附註可在「原頁」查看。",j);let y=Ss(j?.audio,t,L,r);y.length&&Ma(b.querySelector(".reader-body"),y,st(r),Ya)}catch{if(!a())return;x(!1),u.disabled=!0,e.querySelector(".reader-switch").insertAdjacentHTML("afterend",'<p class="content-origin" role="status">文字版暫未能載入，可查看原頁。</p>')}}function mo(e){if(typeof e?.title!="string"||!e.title.trim())return"";let t=e.titleTokens;return`<h3 class="official-reader-title" lang="ja">${Array.isArray(t)&&t.map(n=>typeof n=="string"?n:n?.text).join("")===e.title&&t.every(n=>typeof n=="string"||typeof n?.reading=="string"&&/^[ぁ-ゖー]+$/u.test(n.reading))?t.map(n=>typeof n=="string"?o(n):`<ruby>${o(n.text)}<rt>${o(n.reading)}</rt></ruby>`).join(""):o(e.title)}</h3>
    ${typeof e.guide=="string"?`<p class="official-reading-guide">${o(e.guide)}</p>`:""}`}function Ss(e,t,a,n){if(!n||e?.audioId!==n||!Number.isFinite(e.duration)||!Array.isArray(e.pages?.[t.assetId]))return[];let r=new Map(a.map((i,l)=>[i.id,l])),s=e.pages[t.assetId];return s.every((i,l)=>i&&r.has(i.id)&&Number.isFinite(i.start)&&Number.isFinite(i.end)&&i.start>=0&&i.end>i.start&&i.end<=e.duration&&(l===0||r.get(s[l-1].id)<r.get(i.id)&&s[l-1].end<=i.start))?s:[]}function ho(e,t,a,n,r){e.innerHTML=`${mo(r)}<div class="reader-controls" role="group" aria-label="正文文字大小">
    <button type="button" id="reader-smaller" aria-label="縮小正文字體">A−</button>
    <button type="button" id="reader-larger" aria-label="放大正文字體">A＋</button>
  </div>
  <div class="reader-body" lang="ja"></div>
  <p class="content-origin">${o(n)}</p>`,a?La(e,a):Ta(e,t);let s=1.2,i=l=>{s=Math.min(2.4,Math.max(1,s+l)),e.querySelector(".reader-body").style.fontSize=`${s}rem`};e.querySelector("#reader-smaller").addEventListener("click",()=>i(-.2)),e.querySelector("#reader-larger").addEventListener("click",()=>i(.2))}async function vo(e,t,a){let n=e.querySelector("#source-page-frame"),r=100,s=i=>{r=Math.max(50,Math.min(250,r+i));let l=n.querySelector("img");l&&(l.style.width=`${r}%`)};e.querySelector("#page-zoom-in").addEventListener("click",()=>s(25)),e.querySelector("#page-zoom-out").addEventListener("click",()=>s(-25));try{let i=await a.load(t.assetId,"image/");if(!i)return;let l=`${t.label}原文，PDF 第 ${t.page} 頁，印刷頁 ${t.printedPage}`;n.innerHTML=`<img src="${i}" alt="${o(l)}" id="original-page-image">`,s(0)}catch{a.isCurrent()&&(n.innerHTML="<p>原頁尚未下載，請連線本機服務後重試。</p>")}}async function Mn(e,t,a,n){let r=t.modules.reading;if(!r.available){e.innerHTML='<div class="course-empty"><h3>未有閱讀資料</h3><p>可先使用本課生字、文法與原創練習。</p></div>';return}let s=r.pages||[],i=s.find(R=>`p-${R.page}`===n),l=i||s[0],b=st(r.assetId)+(l?`#page=${encodeURIComponent(l.page)}`:""),u=t.modules.listening,E=r.kind==="dialogue",x=ks(t.key,r.learningId),L=l?.readerId?Cn(l):null;e.innerHTML=`<section class="original-section">
    <p class="content-origin">${E?"原課本會話":"原課本"} · 私人本機來源</p>
    ${l&&(u.audioId||u.online)?`<details class="reading-narration"><summary>${E?"會話原聲":"課文朗讀"}</summary><div class="narration-content"></div></details>`:""}
    ${s.length>1?`<nav class="reader-pages" aria-label="本篇閱讀頁">
      ${s.map(R=>`<a href="${we(t.key,"reading",`p-${R.page}`)}"
        ${R===l?'aria-current="page"':""}>原書第 ${o(R.printedPage)} 頁</a>`).join("")}
      </nav>`:""}
    ${n&&!i&&l?'<p class="course-note" role="status">找不到指定閱讀頁，已開啟本篇第一頁。</p>':""}
    ${l?yo(l):"<p>原文尚待核對。</p>"}
    ${r.learningId?'<details class="official-learning"><summary>課文繁中翻譯同理解練習</summary><div></div></details>':""}
    ${js}
    ${Es(t,b)}
  </section>`;let m=e.querySelector(".official-learning");m?.addEventListener("toggle",async()=>{let R=m.querySelector("div");if(!(!m.open||R.hasChildNodes())){R.textContent="正在載入課文練習…";try{let ee=await Promise.all(s.filter(C=>C.readerId).map(C=>C===l?L:Cn(C))),H=kn(await x,ee,t);if(!H)throw new Error("Unavailable textbook practice");if(!a.isCurrent())return;Ct(R,H,{official:!0,mode:"translation",vocabulary:a.vocabulary,accountId:a.getAccountId()})}catch{a.isCurrent()&&(R.textContent="課文譯文及練習暫未能載入。")}}});let j=e.querySelector(".reading-narration");j?.addEventListener("toggle",()=>{if(!j.open){j.querySelector("audio")?.pause();return}let R=j.querySelector(".narration-content");R.hasChildNodes()||(u.audioId?Nn(R,u,a):Ls(R,u.online))});let y=[[r.assetId,"application/pdf"]];r.learningId&&y.push([r.learningId,"application/json"]),r.learningId&&u.audioId&&y.push([u.audioId,"audio/"]);for(let R of r.pages||[])y.push([R.assetId,"image/"]),R.readerId&&y.push([R.readerId,"application/json",R]),R.studyId&&y.push([R.studyId,"application/json",R]);let S=xs(e,y,a.isCurrent);if(l){let R,ee=()=>R??(R=vo(e,l,a)),H=e.querySelector(".reader-scan");H.addEventListener("toggle",()=>{!H.open||l.readerId||ee()}),await bo(e,l,a.isCurrent,x,u.audioId,L,ee)}a.isCurrent()&&await S()}var js=`<div class="private-source-actions">
  <button type="button" id="download-private">準備本課閱讀離線副本</button></div>
  <p class="private-offline-status" id="private-offline-status" role="status">正在檢查閱讀離線副本…</p>`;function xs(e,t,a){let n=e.querySelector("#private-offline-status"),r=async()=>{let i=await Promise.all(t.map(async([l,b,u])=>{let E=await Ka(st(l));if(!E?.headers.get("Content-Type")?.startsWith(b))return!1;if(!u)return!0;try{let x=await E.json();if(l!==u.studyId)return!!Ht(x,u);let L=await Ka(st(u.readerId)),m=L&&Ht(await L.json(),u);return!!Gt(x,u,m)}catch{return!1}}));a()&&(n.textContent=i.every(Boolean)?"本課閱讀副本已可離線使用。":i.some(Boolean)?"已儲存部分閱讀資料，整課閱讀副本尚未完成。":"本課閱讀尚未準備離線副本。")},s=e.querySelector("#download-private");return s.addEventListener("click",async()=>{s.disabled=!0,n.textContent="正在準備本課閱讀離線副本…";try{for(let[i,l]of t)await St(st(i),l);await r()}catch{a()&&(n.textContent="離線下載未完成，請保持本機服務連線後重試。")}finally{s.disabled=!1}}),r}function ko(e,t){let a=!0,n=()=>a&&e.isConnected;return t.then(r=>{let s=r?.reading;if(!n()||!s?.pages?.length)return;let i=[];s.learningId&&i.push([s.learningId,"application/json"]),r.listening?.audioId&&i.push([r.listening.audioId,"audio/"]);for(let l of s.pages)l.readerId&&i.push([l.readerId,"application/json",l]),l.studyId&&i.push([l.studyId,"application/json",l]);i.length&&(e.innerHTML=js,xs(e,i,n)())}),()=>{a=!1}}function Es(e,t){let a=e.local.guide;return!t&&!a?"":`<details class="course-references"><summary>資料來源</summary>
    <div class="private-source-actions">
      ${t?`<a class="original-reference" href="${o(t)}" target="_blank" rel="noopener">課本原頁 ↗</a>`:""}
      ${a?`<a href="${st(a.assetId)}" target="_blank" rel="noopener">學習輔導用書 · 未核對 ↗</a>`:""}
    </div>
  </details>`}function Ya(){let e=1;try{let t=Number(localStorage.getItem(Pt));Rn.includes(t)&&(e=t)}catch{}return e}function zn(e,t){let a=e.querySelector(".narration-rate select"),n=Ya();a.value=String(n),t.defaultPlaybackRate=n,t.playbackRate=n,t.preservesPitch=!0,a.addEventListener("change",()=>{let r=Number(a.value);t.defaultPlaybackRate=r,t.playbackRate=r;try{localStorage.setItem(Pt,String(r))}catch{}}),t.addEventListener("ratechange",()=>{if(Rn.includes(t.playbackRate)){a.value=String(t.playbackRate);try{localStorage.setItem(Pt,a.value)}catch{}}})}function As(e,t){return`<audio controls preload="${t}" src="${o(e)}">此瀏覽器未支援音訊播放。</audio>
    ${Ts()}`}function Ts(e="narration-rate"){return`<label class="narration-rate" for="${e}">播放速度
      <select id="${e}">${Rn.map(t=>`<option value="${t}">${t}×</option>`).join("")}</select>
    </label>`}function Ls(e,t){let a=o(t.url);e.innerHTML=`<div class="online-narration">
    <p class="content-origin">課文朗讀 · 天天日文 · 需連線 · 未逐句核對</p>
    ${As(t.url,"none")}
    <p class="course-note" role="status"></p>
    <a href="${a}" target="_blank" rel="noopener noreferrer">另開錄音 ↗</a>
  </div>`;let n=e.querySelector("audio");zn(e,n);let r=e.querySelector('[role="status"]');n.addEventListener("error",()=>{r.textContent="暫時未能播放，請檢查網絡連線後再試，或另開錄音。"}),n.addEventListener("playing",()=>{r.textContent=""})}async function Nn(e,t,a){let n=t.kind==="dialogue"?"原課本會話原聲":"原課本朗讀";e.innerHTML=`<p class="content-origin">${n} · 整段播放 · 未逐句核對</p>
    <p id="audio-status" role="status">正在載入音訊…</p><div id="private-audio"></div>`;let r=e.querySelector("#audio-status");try{let s=await a.load(t.audioId,"audio/");if(!s)return;let i=e.querySelector("#private-audio");i.innerHTML=As(s,"metadata");let l=i.querySelector("audio");zn(i,l);let b=()=>{a.isCurrent()&&(r.textContent="此錄音暫未能播放。")};l.addEventListener("error",b,{once:!0});let u=await Ka(st(t.audioId));l.error?b():a.isCurrent()&&(r.textContent=u?"朗讀副本已可離線播放。":"朗讀已載入，尚未儲存離線副本。")}catch{if(!a.isCurrent())return;r.textContent="音訊尚未下載，請連線本機服務後重試。";let s=document.createElement("button");s.type="button",s.textContent="重新載入錄音",s.addEventListener("click",()=>Nn(e,t,a),{once:!0}),r.after(s)}}async function _a(e,t,a){if(!t.audioId&&t.online){e.innerHTML='<section class="original-section online-material"></section>',Ls(e.firstElementChild,t.online);return}if(!t.audioId){e.innerHTML='<div class="course-empty"><h3>未有可確認的聽力音訊</h3><p>可先閱讀本課教材。</p></div>';return}await Nn(e,t,a)}function Is(e,{year:t,getAccountId:a}={}){let n=document.querySelector("#courses-view");if(!n||!Array.isArray(e?.lessons))return;let r=nn(e,[],null),s=new Map(r.map(m=>[m.key,m])),l=yn(a||(()=>"")).read().filter(m=>s.has(m.key)&&Object.hasOwn(Qe,m.module)),b=l[0]||(s.has("y4-intermediate-1-l05")?{key:"y4-intermediate-1-l05",module:"reading",itemId:null,readerPosition:null}:null),u=b?s.get(b.key):null,E=b?ot(b.key)?.title||Pn[b.key]:null,x=t||u?.schoolYear||4;if(x>=1&&x<=3){En(n,{catalog:r,activeYear:x,recentEntries:l,byKey:s});return}let L=m=>{let j=s.get(m.key);return`<a href="${we(m.key,m.module,m.itemId)}" data-resume-reader="${o(m.readerPosition||"")}">
      ${o(Rt(j))} · ${Dt(j,m.module)}</a>`};n.innerHTML=`<header class="course-heading">
    <p class="eyebrow">大家的日本語 · 第 1–4 學年</p>
    <h1>日本語溫習室</h1>
  </header>
  ${u?`<section class="course-hero course-resume" data-course-nav="recent" aria-labelledby="course-resume-title">
    <div class="course-hero-top">
      <span class="course-hero-pill" id="course-resume-title">${l.length?"繼續上次學習":"學習起點"}</span>
      <span class="course-hero-meta">${o(Rt(u))}</span>
    </div>
    <h2 class="course-hero-title" lang="ja">${E?`第 ${u.lesson} 課 · ${o(E)}`:`第 ${u.lesson} 課 · ${Dt(u,b.module)}`}</h2>
    <div class="course-hero-actions">
      <a class="course-primary course-hero-cta" href="${we(b.key,b.module,b.itemId)}" data-resume-reader="${o(b.readerPosition||"")}">
        ▶ ${l.length?`繼續${Dt(u,b.module)}`:"開始閱讀第 5 課"}
      </a>
      <a class="course-hero-sub" href="${we(b.key,"vocabulary")}">生字</a>
      <a class="course-hero-sub" href="${we(b.key,"grammar")}">文法</a>
      <a class="course-hero-sub" href="${we(b.key,"listening")}">${Ft(u)?"聆聽":"會話"}</a>
    </div>
    ${l.length>1?`<details class="course-recent-more"><summary>其他最近課堂</summary><ul>${l.slice(1).map(m=>`<li>${L(m)}</li>`).join("")}</ul></details>`:""}
  </section>`:""}
  <section class="course-browse" aria-label="瀏覽全部課程">
    <div class="course-browse-head">
      <h2>全部課程</h2>
      <nav class="course-year-cards" data-course-nav="years" aria-label="按學年瀏覽">
        ${[1,2,3,4].map(m=>`<a class="course-year-card" data-course-year="${m}" href="${at(m)}"
          aria-expanded="${x===m}" aria-controls="course-list"><b>第 ${m} 學年</b><span>${r.filter(j=>j.schoolYear===m).length} 課</span></a>`).join("")}
      </nav>
    </div>
    <div id="course-list" data-course-nav="directory" tabindex="-1">${ws(r,x)}</div>
  </section>`}async function qs({manifest:e,items:t,references:a,switchView:n,openReview:r,getReviewProgress:s,getAccountId:i,restoreLibrary:l,localPreview:b,speak:u,getReading:E,intermediateReader:x}){let L=document.querySelector("#courses-view"),m=document.querySelector("#lesson-view"),j=document.querySelector("#lesson-route-heading"),y=document.querySelector("#lesson-route-content"),{reader:S,loadMetadata:R}=x,ee=T=>t.filter(w=>w.type==="vocabulary"&&tt(w)===T);S.useCourse({vocabulary:ee,getReading:E});let H,C,re,M;m.addEventListener("play",T=>{if(T.target.tagName==="AUDIO"){H?.stop();for(let w of m.querySelectorAll("audio"))w!==T.target&&w.pause()}},!0);let F=document.querySelector("#remedial-view"),Q=await R();b&&po(Q?.lessons);let d=nn(e,t,Q?.lessons),D=new Map(d.map(T=>[T.key,T])),X=new Map(d.map((T,w)=>[T.key,w])),O=yn(i),v=null,z=null;function A(){if(v)return v;v=mr(d,t),z=new Map(v.map(w=>[w.id,w]));let T=new Map;for(let w of v)T.set(w.lessonKey,(T.get(w.lessonKey)||0)+1);for(let w of d){let p=T.get(w.key)||0;Object.assign(w.modules.exercises,{available:p>=5,count:p,review:p>=5?"unverified":"missing",evidence:"原創練習（AI 輔助），依據本課的學校詞彙、文法與例句編製。"})}return v}for(let T of d){let w=T.modules.vocabulary.count+T.modules.grammar.count;Object.assign(T.modules.exercises,{available:w>=5,count:w,review:w>=5?"unverified":"missing",evidence:"原創練習（AI 輔助），依據本課的學校詞彙、文法與例句編製。"})}let K=co(),h=[],k=0,pe=!0,ie,de,V,Ce;function je(){let T=[...m.querySelectorAll(".reader-body")].find(p=>p.getClientRects().length);if(T?.getClientRects().length&&T.getBoundingClientRect().top<window.innerHeight){let p=T.querySelector("[data-sentence-id]")?"[data-sentence-id]":"[data-block-id]",$=[...T.querySelectorAll(p)].find(G=>G.getBoundingClientRect().bottom>100);if($)return $.dataset.sentenceId||$.dataset.blockId}return[...m.querySelectorAll("[data-reading-position]")].find(p=>{let $=p.getBoundingClientRect();return $.top<window.innerHeight&&$.bottom>100})?.dataset.readingPosition||null}function He(T,w=null){D.has(T.key)&&O.remember({key:T.key,module:T.module,itemId:T.itemId,readerPosition:w})}function ge(T){if(de===location.href){if(ie.view==="courses"){let w=fn("courses");da("courses",{scroll:window.scrollY,link:T?.getAttribute("href")||w?.link,linkSection:T?T.closest("[data-course-nav]")?.dataset.courseNav:w?.linkSection,linkKind:T?T.dataset.courseFocus:w?.linkKind})}if(ie.view==="lesson"){let w=ie.module==="reading"?je():null;da("lesson",{scroll:window.scrollY,readerPosition:w}),w&&O.read()[0]?.readerPosition!==w&&He(ie,w)}}}L.addEventListener("click",T=>{let w=T.target.closest("a");!w||T.defaultPrevented||T.button!==0||T.ctrlKey||T.metaKey||T.shiftKey||T.altKey||(V=w.dataset.resumeReader||null,ge(w))}),m.addEventListener("click",T=>{T.target.closest('a[href^="#/"]')&&ge()}),window.addEventListener("scroll",()=>{clearTimeout(Ce);let T=location.href;Ce=setTimeout(()=>{T===location.href&&ge()},100)},{passive:!0});let se=()=>{let T=ot(ie?.key);return!b&&T&&!T.publicReader&&ie.module==="reading"};window.addEventListener("pagehide",()=>{ge(),H?.stop(),C?.dispose(),C=void 0,re?.dispose(),re=void 0,M?.dispose(),M=void 0,S.stop(),se()&&(++k,S.show({view:"courses"}))}),window.addEventListener("pageshow",T=>{T.persisted&&se()&&Ne()}),window.addEventListener("jp-study-account-changed",()=>{ie?.view==="courses"&&qe(ie.year),(se()||!b&&!$t(ie)&&["reading","listening"].includes(ie?.module))&&Ne()}),window.addEventListener("jp-study-reference-loaded",T=>{if(ie?.module!=="grammar"||ie.key!==T.detail)return;let w=m.querySelector(".lesson-references");if(!w)return;Z(w,ie.key);let p=m.querySelector("[data-missing-source]"),$=p&&document.getElementById(`source-${ie.itemId}`);$&&w.contains($)&&(p.remove(),$.focus())});function Ae(){try{localStorage.setItem(un,JSON.stringify(K))}catch{pe=!1}}function qe(T){let w=O.read().filter(g=>D.has(g.key)&&Object.hasOwn(Qe,g.module)),p=w[0]||(D.has("y4-intermediate-1-l05")?{key:"y4-intermediate-1-l05",module:"reading",itemId:null,readerPosition:null}:null),$=p?D.get(p.key):null,G=p?ot(p.key)?.title||Pn[p.key]:null,be=T||$?.schoolYear||4;if(be>=1&&be<=3){En(L,{catalog:d,activeYear:be,recentEntries:w,byKey:D});return}let $e=g=>{let I=D.get(g.key);return`<a href="${we(g.key,g.module,g.itemId)}" data-resume-reader="${o(g.readerPosition||"")}">
        ${o(Rt(I))} · ${Dt(I,g.module)}</a>`};L.innerHTML=`<header class="course-heading">
      <p class="eyebrow">大家的日本語 · 第 1–4 學年</p>
      <h1>日本語溫習室</h1>
    </header>
    ${$?`<section class="course-hero course-resume" data-course-nav="recent" aria-labelledby="course-resume-title">
      <div class="course-hero-top">
        <span class="course-hero-pill" id="course-resume-title">${w.length?"繼續上次學習":"學習起點"}</span>
        <span class="course-hero-meta">${o(Rt($))}</span>
      </div>
      <h2 class="course-hero-title" lang="ja">${G?`第 ${$.lesson} 課 · ${o(G)}`:`第 ${$.lesson} 課 · ${Dt($,p.module)}`}</h2>
      <div class="course-hero-actions">
        <a class="course-primary course-hero-cta" href="${we(p.key,p.module,p.itemId)}" data-resume-reader="${o(p.readerPosition||"")}">
          ▶ ${w.length?`繼續${Dt($,p.module)}`:"開始閱讀第 5 課"}
        </a>
        <a class="course-hero-sub" href="${we(p.key,"vocabulary")}">生字</a>
        <a class="course-hero-sub" href="${we(p.key,"grammar")}">文法</a>
        <a class="course-hero-sub" href="${we(p.key,"listening")}">${Ft($)?"聆聽":"會話"}</a>
      </div>
      ${w.length>1?`<details class="course-recent-more"><summary>其他最近課堂</summary><ul>${w.slice(1).map(g=>`<li>${$e(g)}</li>`).join("")}</ul></details>`:""}
    </section>`:""}
    <section class="course-browse" aria-label="瀏覽全部課程">
      <div class="course-browse-head">
        <h2>全部課程</h2>
        <nav class="course-year-cards" data-course-nav="years" aria-label="按學年瀏覽">
          ${[1,2,3,4].map(g=>`<a class="course-year-card" data-course-year="${g}" href="${at(g)}"
            aria-expanded="${be===g}" aria-controls="course-list"><b>第 ${g} 學年</b><span>${d.filter(I=>I.schoolYear===g).length} 課</span></a>`).join("")}
        </nav>
      </div>
      <div id="course-list" data-course-nav="directory" tabindex="-1">${ws(d,be)}</div>
    </section>`}function ke(T={}){K=hr(K,A(),{...T,reviewCards:s().cards}),Ae(),mt(location.hash).view!=="remedial"?location.hash="/remedial":(Pe(),F.querySelector("#question-prompt")?.focus())}function Z(T,w){let p=a.filter($=>tt($)===w);T.innerHTML=p.length?`<h3>學校補充資料</h3>
      <div class="course-material-list">${p.map(hs).join("")}</div>`:""}async function Re(T){let w=D.get(T.key),p=T.module;if(!w){j.replaceChildren(),y.innerHTML=`<h1>找不到這課</h1>${bs}`;return}if($t(T)&&p==="reading")return j.replaceChildren(),y.replaceChildren(),S.documentTitle;let $=ot(w.key);if($&&p==="listening")return j.replaceChildren(),C=Tn(y,{lesson:w,metadata:$,module:w.modules.listening,assetUrl:st,privateFetch:St,openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),applyRate:U=>{try{let fe=Number(localStorage.getItem(Pt));fe>=.5&&fe<=2&&(U.playbackRate=fe)}catch{}},getRate:()=>{try{return Number(localStorage.getItem(Pt))||1}catch{return 1}}}),C.focusTarget;if($&&["vocabulary","grammar","exercises"].includes(p)){j.replaceChildren();let U=p==="exercises"?[]:t.filter(_=>_.type===p&&tt(_)===w.key),fe=p==="exercises"?t.filter(_=>_.type==="grammar"&&tt(_)===w.key):[],Ke=p==="grammar"?a.filter(_=>tt(_)===w.key):[],q=p==="exercises"?A().filter(_=>_.lessonKey===w.key):[];return M=ps(y,{lesson:w,metadata:$,type:p,records:U,grammarRecords:fe,references:Ke,lessonQuestions:q,reviewProgress:s(),itemId:T.itemId,openReview:r,openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),savePosition:()=>ge(),speak:u}),M.focusTarget}if(p==="reading"){j.replaceChildren();let U=X.get(w.key);return re=ys(y,{lesson:w,catalog:d,previousLesson:d[U-1]||null,nextLesson:d[U+1]||null,assetUrl:st,privateFetch:St,fetchPublicReading:async fe=>{let Ke=E?.(`./data/reading/${fe}.json`);if(Ke?.key===fe)return Ke;let q=await fetch(`data/reading/${encodeURIComponent(fe)}.json`);return q.ok?q.json():null},openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),getVocabulary:fe=>ee(fe),getAccountId:i,getRate:()=>Ya(),setRate:fe=>{try{localStorage.setItem(Pt,String(fe))}catch{}}}),re.focusTarget}if(fa(w)&&p==="listening"){let U=Gr(w.key);if(U)return j.replaceChildren(),C=Tn(y,{lesson:w,metadata:U,module:w.modules.listening,useY13Header:!0,catalog:d,assetUrl:st,privateFetch:St,openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),applyRate:fe=>{try{let Ke=Number(localStorage.getItem(Pt));Ke>=.5&&Ke<=2&&(fe.playbackRate=Ke)}catch{}},getRate:()=>{try{return Number(localStorage.getItem(Pt))||1}catch{return 1}}}),C.focusTarget}if(fa(w)&&["vocabulary","grammar","listening","exercises"].includes(p)){j.replaceChildren();let U=X.get(w.key),fe=p==="vocabulary"||p==="grammar"?t.filter(ve=>ve.type===p&&tt(ve)===w.key):[],Ke=p==="grammar"?a.filter(ve=>tt(ve)===w.key):[],q=w.modules[p],_=p==="listening"?async ve=>{let le=k,W={isCurrent:()=>le===k,getAccountId:i,vocabulary:ee(w.key),async load(Ve,J){let _e=await(await St(st(Ve),J)).blob();if(!W.isCurrent())return null;let Me=URL.createObjectURL(_e);return h.push(Me),Me}};if(q.online?.shared){W.isCurrent()&&ve.insertAdjacentHTML("beforeend",`<p><a class="y13-link-btn" href="${we(w.key,"reading")}">睇課文及播放本段 →</a></p>`);return}if(!w.reading){await _a(ve,q,W);return}let ne=w.local.reading?.kind==="dialogue"&&w.local.reading.pages.some(Ve=>Ve.readerId),xe=Ft(w)&&!!(q.audioId||q.online||ne),oe='<div class="lesson-reading-practice"><p role="status">正在載入本課練習…</p></div>';ve.innerHTML=`${xe?'<div class="lesson-original"></div>':""}${oe}`;let De=ve.querySelector(".lesson-original"),Ee=ve.querySelector(".lesson-reading-practice"),Ye=async()=>{try{let Ve=Mt(E?.(w.reading),w.key);if(!Ve){let J=await fetch(w.reading,{cache:"no-cache"});if(!J.ok)throw new Error("Missing reading lesson");Ve=Mt(await J.json(),w.key)}if(!Ve)throw new Error("Invalid reading lesson");if(!W.isCurrent())return;H=Ct(Ee,Ve,{mode:T.mode,listening:!0,vocabulary:W.vocabulary,accountId:i(),speak:u&&(J=>(ve.querySelectorAll("audio").forEach(ze=>ze.pause()),u(J)))})}catch{W.isCurrent()&&(Ee.innerHTML='<p class="course-note" role="status">暫時未能載入本課練習。</p>')}};await Promise.all([Ye(),De&&(ne?Mn(De,w,W,T.itemId):_a(De,q,W))])}:void 0;return p==="exercises"&&A(),M=Xr(y,{lesson:w,catalog:d,previousLesson:d[U-1]||null,nextLesson:d[U+1]||null,type:p,records:fe,references:Ke,itemId:T.itemId,openReview:r,openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),savePosition:()=>ge(),speak:u,startLessonExercises:()=>ke({lessonKey:w.key}),localPreview:b,mountListening:_}),M.focusTarget}let G=w.modules[p],be=X.get(w.key),$e=(U,fe)=>U?`<a href="${we(U.key,p)}">${fe}<small>${o(Rt(U))}</small></a>`:"";j.innerHTML=`<a class="back-link" href="${at(w.schoolYear,w.key)}">← 第 ${w.schoolYear} 學年</a>
      <header class="course-heading"><p class="eyebrow">${o(w.book)} · 第 ${w.schoolYear} 學年</p>
      <h1>第 ${w.lesson} 課</h1></header>
    <nav class="lesson-modules" aria-label="本課學習活動">
      ${vs(w).map(([U,fe])=>`<a href="${we(w.key,U)}" ${U===p?'aria-current="page"':""}>
        ${fe}</a>`).join("")}
    </nav>
    <div class="module-heading"><h2>${o(G.title||Dt(w,p))}</h2></div>
    ${G.evidence?`<p class="course-note">${o(G.evidence)}</p>`:""}`,y.innerHTML=`<div id="lesson-module-content"></div>
    <footer class="lesson-footer">
      ${p!=="exercises"&&w.modules.exercises.available?`<a href="${we(w.key,"exercises")}">用五題重溫這課 →</a>`:""}
      <button type="button" id="open-lesson-cards">本課溫習卡</button>
    </footer>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${$e(d[be-1],"← 上一課")}${$e(d[be+1],"下一課 →")}
    </nav>`,m.querySelector("#open-lesson-cards").addEventListener("click",()=>r(w,p));let g=m.querySelector("#lesson-module-content");if(p==="vocabulary"||p==="grammar"){let U=t.filter(fe=>fe.type===p&&tt(fe)===w.key);if(g.innerHTML=`<p class="content-origin">學校教材 · ${G.count} 項</p>
        <div class="course-material-list">${U.map(hs).join("")}</div>
        ${p==="grammar"?'<div class="lesson-references"></div>':""}`,p==="grammar"&&Z(g.querySelector(".lesson-references"),w.key),g.addEventListener("click",fe=>{let Ke=fe.target.closest("[data-material-review]");Ke&&(ge(),r(w,p,Ke.dataset.materialReview))}),T.itemId){let fe=document.getElementById(`source-${T.itemId}`);if(fe&&g.contains(fe))return fe;g.insertAdjacentHTML("afterbegin",'<p class="course-note" role="status" data-missing-source>這課暫未找到指定項目，可查看下方教材。</p>')}return}if(p==="exercises"){A(),g.innerHTML=`<article class="exercise-intro"><p class="content-origin">原創練習 · 可選題目 ${G.count} 題</p>
        <p>作答後可查看繁中解說、教材例句與原課連結。</p>
        <button class="course-primary" id="start-lesson-exercises" ${G.available?"":"disabled"}>開始本課五題</button>
        ${Ft(w)&&w.reading?`<p><a href="${we(w.key,"reading")}?mode=questions">做本課閱讀理解 →</a></p>`:""}</article>`,g.querySelector("button").addEventListener("click",()=>ke({lessonKey:w.key}));return}let I=k,B={isCurrent:()=>I===k,getAccountId:i,vocabulary:ee(w.key),async load(U,fe){let q=await(await St(st(U),fe)).blob();if(!B.isCurrent())return null;let _=URL.createObjectURL(q);return h.push(_),_}};if(p==="listening"&&G.online?.shared){B.isCurrent()&&g.insertAdjacentHTML("beforeend",`<p><a href="${we(w.key,"reading")}">睇課文及播放本段 →</a></p>`);return}if(!w.reading){p==="reading"&&await Mn(g,w,B,T.itemId),p==="listening"&&await _a(g,G,B);return}let ce=p==="listening"&&w.local.reading?.kind==="dialogue"&&w.local.reading.pages.some(U=>U.readerId),Se=p==="reading"?!!G.pages?.some(U=>U.readerId):!!(G.audioId||G.online||ce),ue='<div class="lesson-reading-practice"><p role="status">正在載入本課練習…</p></div>';g.innerHTML=`${Se?'<div class="lesson-original"></div>':""}
      ${ue}
      ${p==="reading"&&!Se?Es(w,G.assetId&&st(G.assetId)):""}`;let Te=g.querySelector(".lesson-original"),Le=g.querySelector(".lesson-reading-practice"),Y=async()=>{try{let U=Mt(E?.(w.reading),w.key);if(!U){let fe=await fetch(w.reading,{cache:"no-cache"});if(!fe.ok)throw new Error("Missing reading lesson");U=Mt(await fe.json(),w.key)}if(!U)throw new Error("Invalid reading lesson");if(!B.isCurrent())return;H=Ct(Le,U,{mode:T.mode,listening:p==="listening",vocabulary:B.vocabulary,accountId:i(),speak:u&&(fe=>(g.querySelectorAll("audio").forEach(Ke=>Ke.pause()),u(fe)))})}catch{B.isCurrent()&&(Le.innerHTML='<p class="course-note" role="status">暫時未能載入本課練習。</p>')}};await Promise.all([Y(),Te&&(p==="reading"||ce?Mn(Te,w,B,T.itemId):_a(Te,G,B))])}function me(T,w,p){let $=D.get(T.lessonKey),G=we(T.lessonKey,T.module,T.sourceId),be=we(T.lessonKey,T.exampleModule,T.exampleSourceId);return`<div class="question-feedback" ${w.correct?"":"data-incorrect"}>
      <h3 id="question-feedback-title" tabindex="-1">${w.correct?"答對了":"正確答案"} · ${o(T.options.find($e=>$e.id===T.answerId).text)}</h3>
      <p>${o(T.explanationZh)}</p>
      <blockquote class="feedback-example"><p lang="ja">${o(T.example.ja)}</p><p>${o(T.example.zh)}</p></blockquote>
      <div class="feedback-links"><a href="${G}">回看 ${o(Rt($))} · ${Qe[T.module]} →</a>
      ${be===G?"":`<a href="${be}">查看教材例句 →</a>`}</div>
      <button type="button" class="course-primary" id="next-question">${p===4?"查看五題結果":"下一題"}</button>
    </div>`}function Pe(){A();let T=K.session;T&&!T.ids.every($=>z.has($))&&(K={...K,session:null},Ae(),T=null);let w=`<div class="pillar-switcher" role="navigation" aria-label="溫習功能切換">
      <button type="button" data-sub-view="review">閃卡溫習</button>
      <button type="button" class="active" data-sub-view="remedial" aria-current="page">五題補弱</button>
    </div><header class="course-heading"><p class="eyebrow">原創練習 · AI 輔助</p>
      <h1>五題快速補弱</h1></header>`,p=Object.keys(K.wrong).filter($=>z.has($)).length;if(!T||T.finished){let $=T?.finished?`<article class="remedial-result"><h2 tabindex="-1">完成五題</h2>
        <p><b>${Object.values(T.answers).filter(G=>G.correct).length} / 5</b> 答對</p>
        <ol>${T.ids.map(G=>{let be=z.get(G);return`<li>${T.answers[G].correct?"答對":"答錯"} · ${o(be.prompt)}
          <a href="${we(be.lessonKey,be.module,be.sourceId)}">${o(Rt(D.get(be.lessonKey)))}</a></li>`}).join("")}</ol></article>`:"";F.innerHTML=`${w}${$}<div class="remedial-start">
        <h2>選擇練習方式</h2>
        <button type="button" class="course-primary" id="start-quick">開始跨學年五題</button>
        <button type="button" id="start-wrong">跨學年錯題優先</button>
        <p>原創錯題 ${p} 題 · 已完成 ${K.completed} 組</p>
        <p class="course-note">錯題優先會參考溫習卡及原創題的答錯紀錄。少於五題時會加入標示為「補充溫習」的題目。</p>
      </div>${ms}`,F.querySelector("#start-quick").addEventListener("click",()=>ke()),F.querySelector("#start-wrong").addEventListener("click",()=>ke({wrongOnly:!0}))}else{let $=z.get(T.ids[T.index]),G=T.answers[$.id],be=D.get($.lessonKey),$e=T.supplementIds.includes($.id)?"補充溫習":T.wrongOnly?"錯題重試":"原創題";F.innerHTML=`${w}<article class="remedial-card">
        <div class="remedial-meta"><b>第 ${T.index+1} / 5 題</b><span>${$e}</span></div>
        <p>${o(Rt(be))} · ${Qe[$.module]}</p>
        <h2 id="question-prompt" tabindex="-1">${o($.prompt)}</h2>
        <div class="question-options" role="group" aria-labelledby="question-prompt">${$.options.map(g=>{let I=G?g.id===$.answerId?"option-correct":g.id===G.answerId?"option-wrong":"":"";return`<button type="button" data-answer="${g.id}" ${G?"disabled":""} class="${I}">${o(g.text)}
            ${I==="option-correct"?" ✓":""}</button>`}).join("")}</div>
        ${G?me($,G,T.index):""}
      </article>
      <button type="button" id="new-remedial-session">另開一組跨年五題</button>${ms}`,F.querySelectorAll("[data-answer]").forEach(g=>g.addEventListener("click",()=>{K=vr(K,A(),g.dataset.answer,s().cards),Ae(),Pe(),F.querySelector("#question-feedback-title")?.focus()})),F.querySelector("#next-question")?.addEventListener("click",()=>{K=kr(K),Ae(),Pe(),F.querySelector("#question-prompt, .remedial-result h2")?.focus()}),F.querySelector("#new-remedial-session").addEventListener("click",()=>ke())}F.querySelector("#remedial-storage-status").textContent=pe?"補弱練習進度儲存在此瀏覽器。":"瀏覽器未能儲存補弱進度，重新載入後可能遺失。"}async function Ne(){let T=mt(location.hash),w=ie,p=++k;H?.stop(),H=void 0,C?.dispose(),C=void 0,re?.dispose(),re=void 0,M?.dispose(),M=void 0,ie=T,de=location.href;let $=fn(T.view),G=V;V=null;let be=!w&&S.root&&!S.root.hidden&&$t(T)&&T.module==="reading",$e=S.show(T);m.querySelectorAll("audio").forEach(I=>{S.root?.contains(I)||I.pause()}),h.forEach(I=>URL.revokeObjectURL(I)),h=[];let g=T.view==="missing"?"lesson":T.view;if(n(g,{route:!1,lesson:D.get(T.key),preserveScroll:be}),g==="courses")if(qe(T.year),$){let I=[...L.querySelectorAll("a")].find(ce=>ce.getAttribute("href")===$.link&&ce.closest("[data-course-nav]")?.dataset.courseNav===$.linkSection&&ce.dataset.courseFocus===$.linkKind),B=I?.closest("details");B&&(B.open=!0),I?.focus({preventScroll:!0}),window.scrollTo(0,$.scroll)}else T.lesson?[...L.querySelectorAll(".lesson-tile")].find(I=>I.dataset.lessonKey===T.lesson)?.querySelector("h3 a").focus():T.year&&w?.view==="courses"&&L.querySelector("#year-lessons-title")?.focus();if(g==="library"&&l(T,$),g==="remedial"&&Pe(),T.view==="lesson"){let I=T.module==="reading"&&ot(T.key)?.pages.some(Se=>`p-${Se.page}`===T.itemId)?T.itemId:null,B=G||$?.readerPosition||I;He(T,B||null);let ce=await Re(T);if(B&&await $e,p!==k||be&&!$&&!B)return;if(B){let Se=[...m.querySelectorAll("[data-sentence-id], [data-block-id], [data-reading-position]")].find(ue=>ue.getClientRects().length&&(ue.dataset.sentenceId===B||ue.dataset.blockId===B||ue.dataset.readingPosition===B));Se?Se.scrollIntoView({block:"start"}):$&&window.scrollTo(0,$.scroll)}else $?(ce?.focus({preventScroll:!0}),window.scrollTo(0,$.scroll)):ce?.focus()}T.view==="missing"&&(j.replaceChildren(),y.innerHTML=`<h1>找不到這個頁面</h1>${bs}`)}history.scrollRestoration="manual",window.addEventListener("hashchange",Ne),await Ne()}var $o=300*1e3;function Ms(){let e=document.querySelector("#offline-status"),t=document.querySelector("#pwa-update"),a=document.querySelector("#pwa-update-now"),n=document.querySelector("#pwa-update-later"),r=document.querySelector("#check-for-update-button"),s=document.querySelector("#update-check-status"),i=document.querySelector("#offline-download"),l=document.querySelector("#offline-cancel"),b=document.querySelector("#offline-remove"),u=document.querySelector("#offline-progress"),E=document.querySelector("#offline-size"),x=document.querySelector("#offline-connection");if(!e||!t||!r||!s)return;if(!("serviceWorker"in navigator)){e.textContent="此瀏覽器未能儲存基本教材副本。",e.dataset.state="incomplete",r.disabled=!0;return}let L,m=0,j=!1,y=!1,S=!1,R=!1,ee,H=!1,C=()=>navigator.serviceWorker.controller||L?.active,re={online:"未下載基本教材。",ready:"基本教材已可離線使用。",incomplete:"基本教材副本未完整，請連線後重新下載。",removed:"已移除基本教材副本。"},M={quota:"儲存空間不足，下載未完成。",network:"下載未完成，請檢查連線後重試。",storage:"目前無法讀寫離線儲存，請稍後重試。"};function F(){let h=navigator.onLine;x.hidden=h;let{ready:k,state:pe,downloading:ie,updateAvailable:de,readerMissing:V,completed:Ce=0,total:je=0,bytes:He,estimatedBytes:ge,error:se,cancelled:Ae}=ee||{},qe=k?"舊版基本教材仍可離線使用。":"",ke=re[pe]||"正在檢查基本教材的離線狀態…";V&&k&&(ke="基本教材已可離線使用。公開課文尚未下載。"),de&&k&&(ke="有新版基本教材可下載，現有副本仍可離線使用。"),Ae&&(ke=`已取消下載。${qe}`),se&&(ke=`${M[se]||M.storage}${qe}`),ie&&(ke=`正在下載基本教材${je?`（${Ce}／${je} 個檔案）`:""}。${qe}`),e.textContent=ke,e.dataset.state=k&&!h&&!ie?"offline":pe||"checking";let Z=k&&He?He:ge,Re=k&&He&&de&&ge?`，新版本約 ${(ge/1024/1024).toFixed(1)} MB`:"";E.textContent=Z?`${k&&He?"現有副本":"預計下載"}約 ${(Z/1024/1024).toFixed(1)} MB${Re}。`:"",u.hidden=!ie,ie&&je?(u.max=je,u.value=Ce):u.removeAttribute("value"),i.textContent=de?"下載離線更新":pe==="incomplete"||V?"重新下載基本教材":"下載基本教材",i.hidden=!!(k&&!de&&!V&&!ie),i.disabled=!C()||!ee||!h||!!ie||H,l.hidden=!ie,l.disabled=H,b.hidden=!(k||pe==="incomplete")||!!ie,b.disabled=H}function Q(h){let k=C();!k||H||(H=!0,F(),k.postMessage({type:h}))}let d=(h,k="")=>{s.textContent=h,s.dataset.state=k,s.hidden=!h},D=()=>{let h=mt(location.hash),k=h.module==="reading"&&$t(h),pe=!!(L?.waiting&&navigator.serviceWorker.controller);t.hidden=!pe||k||S,!R&&(pe&&k?d("發現新版本，可在這裡更新。","available"):s.dataset.state==="available"&&d(""))},X=()=>C()?.postMessage({type:"GET_OFFLINE_STATUS"}),O=()=>{if(!(!j||y)){try{if(sessionStorage.getItem("jp-study-update-reload")==="1")return;sessionStorage.setItem("jp-study-update-reload","1")}catch{}y=!0,window.location.reload()}},v=()=>{let h=L?.waiting;return h?(j=!0,h.postMessage({type:"SKIP_WAITING"}),!0):!1},z=()=>{!L||!navigator.onLine||Date.now()-m<$o||(m=Date.now(),L.update().catch(()=>{}))},A=h=>{R=!1,r.disabled=!1,h&&d(h)},K=h=>{h&&h.addEventListener("statechange",()=>{let k=navigator.serviceWorker.controller;h.state==="installed"&&L?.waiting===h&&k&&k!==h&&(R?(d("正在套用新版本…"),v()):D()),h.state==="redundant"&&R&&A("更新檢查未完成")})};navigator.serviceWorker.addEventListener("message",h=>{let k=h.data||{};if(k.type==="OFFLINE_STATUS"){let pe=ee?.ready;ee=k,H=!1,F(),!pe&&ee.ready&&navigator.storage?.persist?.().catch(()=>{})}k.type==="UPDATE_ACTIVATED"&&O()}),navigator.serviceWorker.addEventListener("controllerchange",()=>{O(),X(),D()}),window.addEventListener("online",()=>{F(),z(),X()}),window.addEventListener("offline",()=>{F(),X()}),window.addEventListener("jp-study-tools-opened",X),window.addEventListener("hashchange",D),i.addEventListener("click",()=>Q("DOWNLOAD_OFFLINE")),l.addEventListener("click",()=>Q("CANCEL_OFFLINE")),b.addEventListener("click",()=>Q("REMOVE_OFFLINE")),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&z()}),a.addEventListener("click",()=>{L?.waiting&&(a.disabled=!0,v())}),n.addEventListener("click",()=>{S=!0,D()}),r.addEventListener("click",async()=>{if(!(!L||R)){if(!navigator.onLine){d("目前離線，無法檢查更新","error");return}R=!0,r.disabled=!0,d("正在檢查更新…");try{await L.update(),L.waiting?(d("正在套用新版本…"),v()):L.installing||A("已是最新版本")}catch{A("暫時無法檢查更新","error")}}}),F(),navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"}).then(h=>{L=h;try{sessionStorage.removeItem("jp-study-update-reload")}catch{}K(h.installing),h.addEventListener("updatefound",()=>K(h.installing)),D(),navigator.serviceWorker.ready.then(X),z()}).catch(()=>{ee={state:"incomplete",error:"storage"},F()})}function Hn(e=globalThis.navigator){let t=e?.audioSession;if(!t)return!1;try{return t.type="playback",t.type==="playback"}catch{return!1}}function wo(e=globalThis.navigator,t=globalThis.matchMedia){let a=e?.userAgent||"",n=/iPad|iPhone|iPod/.test(a)||e?.platform==="MacIntel"&&(e?.maxTouchPoints||0)>1,r=n&&/Safari/.test(a)&&!/CriOS|FxiOS|EdgiOS|OPiOS/.test(a),s=!!(t?.("(display-mode: standalone)")?.matches||e?.standalone===!0),i=/Edg\//.test(a)?"edge":/Chrome\//.test(a)?"chrome":"other";return{isIOS:n,isSafari:r,isStandalone:s,browser:i}}function So(e){return e.isIOS&&e.isSafari?{title:"將 Japanese Study 加入主畫面",content:"<ol><li>按 Safari 的「分享」按鈕。</li><li>選擇「加入主畫面」。</li><li>如有「開啟為網頁 App」選項，請啟用。</li><li>按「加入」。</li></ol>"}:e.isIOS?{title:"請使用 Safari 安裝",content:"<p>請先在 Safari 開啟這個網站，再按「分享」→「加入主畫面」。</p>"}:e.browser==="edge"?{title:"安裝 Japanese Study",content:"<p>此瀏覽器目前未提供原生安裝提示。請按右上角「⋯」→「應用程式」→「安裝此網站為應用程式」。</p>"}:e.browser==="chrome"?{title:"安裝 Japanese Study",content:"<p>此瀏覽器目前未提供原生安裝提示。請按右上角「⋮」→「投放、儲存及分享」→「安裝頁面為應用程式」。</p>"}:{title:"安裝 Japanese Study",content:"<p>此瀏覽器目前未提供原生安裝提示。請使用瀏覽器選單中的「安裝」或「加入主畫面」功能。</p>"}}function Cs(){let e=document.querySelector("#install-app-button"),t=document.querySelector("#install-modal"),a=document.querySelector("#install-modal-dialog"),n=document.querySelector("#install-modal-title"),r=document.querySelector("#install-modal-content"),s=document.querySelector("#install-modal-close"),i=document.querySelector("#install-modal-confirm");if(!e||!t||!a||!n||!r||!s||!i)return;let l=null,b=null,u=()=>wo(),E=()=>{e.hidden=u().isStandalone},x=()=>{t.hidden=!0,b?.isConnected&&b.focus()},L=()=>{let j=So(u());n.textContent=j.title,r.innerHTML=j.content,b=document.activeElement,t.hidden=!1,a.focus()},m=async()=>{if(!l){L();return}let j=l;l=null;try{await j.prompt(),(await j.userChoice)?.outcome==="accepted"&&(e.hidden=!0)}catch{}};window.addEventListener("beforeinstallprompt",j=>{j.preventDefault(),l=j}),window.addEventListener("appinstalled",()=>{l=null,e.hidden=!0,x()}),window.matchMedia?.("(display-mode: standalone)").addEventListener?.("change",E),e.addEventListener("click",m),s.addEventListener("click",x),i.addEventListener("click",x),t.addEventListener("click",j=>{j.target===t&&x()}),document.addEventListener("keydown",j=>{j.key==="Escape"&&!t.hidden&&(j.stopPropagation(),x())}),E()}var Rs={apiKey:"AIzaSyCSdO3u3tKY2r4iCoyz43PJB_GzRur2K3Q",authDomain:"japanese-study-sync.firebaseapp.com",projectId:"japanese-study-sync",storageBucket:"japanese-study-sync.firebasestorage.app",messagingSenderId:"702979152344",appId:"1:702979152344:web:b47bb163030d4f88557aad"};var Bn="https://www.gstatic.com/firebasejs/10.14.1";async function Ps(e){let[t,a,n]=await Promise.all([import(`${Bn}/firebase-app.js`),import(`${Bn}/firebase-auth.js`),import(`${Bn}/firebase-firestore.js`)]),r=t.getApps().length?t.getApp():t.initializeApp(Rs),s=a.getAuth(r),i=n.getFirestore(r);return await a.setPersistence(s,a.browserLocalPersistence),a.onAuthStateChanged(s,e),{auth:s,db:i,firestoreSdk:n,async signIn(){let l=new a.GoogleAuthProvider;l.setCustomParameters({prompt:"select_account"});try{return await a.signInWithPopup(s,l)}catch(b){throw["auth/popup-closed-by-user","auth/cancelled-popup-request"].includes(b.code)?new Error("已取消 Google 登入。"):b.code==="auth/popup-blocked"?new Error("登入視窗被封鎖，請允許彈出視窗後重試。"):new Error("Google 登入失敗，請稍後再試。")}},signOut:()=>a.signOut(s)}}var Va="jp-study-flashcard-review-progress",ha="jp-study-guest-review-progress",Hs=1;function Bs(e){return Object.values(xt(e).cards).some(t=>t.status||t.bookmarked)}function At(e){return xt(JSON.parse(JSON.stringify(xt(e))))}function zs(e){let t=Date.parse(e);return Number.isFinite(t)?t:null}function ea(e,t,{preserveBookmarks:a=!0}={}){let n=xt(e),r=xt(t),s={},i=[];for(let l of new Set([...Object.keys(n.cards),...Object.keys(r.cards)])){let b=n.cards[l],u=r.cards[l];if(!b){s[l]=u;continue}if(!u){s[l]=b;continue}let E=zs(b.lastReviewed),x=zs(u.lastReviewed),L=b;b.status!==u.status?E!==null&&x!==null&&E!==x?L=E>x?b:u:i.push(l):x!==null&&(E===null||x>E)&&(L=u),a||(L=x!==null&&(E===null||x>E)?u:b);let m=L.lastReviewed,j=a?b.bookmarked||u.bookmarked:L.bookmarked;s[l]={...L.status?{status:L.status}:{},...j?{bookmarked:!0}:{},...m?{lastReviewed:m}:{}}}return{progress:{version:1,cards:s},conflicts:i}}function Os(e,t,a){return{schemaVersion:Hs,cardId:e,status:t.status||null,bookmarked:t.bookmarked===!0,lastReviewed:t.lastReviewed||null,updatedAt:a}}function Ds(e){let t={};for(let a of e){if(!a||a.schemaVersion!==Hs||typeof a.cardId!="string")continue;let n={};["correct","incorrect"].includes(a.status)&&(n.status=a.status),a.bookmarked===!0&&(n.bookmarked=!0),typeof a.lastReviewed=="string"&&(n.lastReviewed=a.lastReviewed),(n.status||n.bookmarked||n.lastReviewed)&&(t[a.cardId]=n)}return{version:1,cards:t}}var va=e=>`jp-study-sync-migration-${e}`,On=e=>`jp-study-sync-account-${e}`,Dn="jp-study-progress-owner",jo=e=>encodeURIComponent(e);function Fs({getProgress:e,setProgress:t,onStatus:a,onUser:n,onMigration:r,onError:s,authFactory:i=Ps,storage:l}){if(!l)try{l=globalThis.localStorage}catch{l={getItem:()=>null,removeItem:()=>{},setItem:()=>{throw new Error("本機儲存不可用")}}}let b,u=null,E=null,x=null,L=0,m,j=null,y=(v,z)=>a?.({state:v,message:z}),S=(v,z=null)=>{try{return JSON.parse(l.getItem(v)||"null")??z}catch{return z}},R=(v,z)=>l.setItem(v,JSON.stringify(z)),ee=v=>E===v&&v.generation===L,H=()=>`已同步 · ${new Intl.DateTimeFormat("zh-HK",{dateStyle:"short",timeStyle:"short"}).format(new Date)}`;function C(v){R(On(v.uid),{progress:v.progress,pending:[...v.pending]})}async function re(v){let{collection:z,getDocs:A}=b.firestoreSdk,K=await A(z(b.db,"users",v.uid,"progress"));return Ds(K.docs.map(h=>h.data()))}async function M(v,z,A){let{doc:K,writeBatch:h,serverTimestamp:k}=b.firestoreSdk;for(let pe=0;pe<A.length;pe+=450){let ie=h(b.db);for(let de of A.slice(pe,pe+450))ie.set(K(b.db,"users",v.uid,"progress",jo(de)),Os(de,z.cards[de]||{},k()));if(await ie.commit(),!ee(v))return}}async function F(){let v=E;if(!v?.active||!v.pending.size)return!0;if(v.inFlight)return v.inFlight;let z=[...v.pending],A=At(v.progress);y("syncing","同步中…");let K=!1;return v.inFlight=(async()=>{try{if(await M(v,A,z),!ee(v))return!1;for(let h of z)JSON.stringify(v.progress.cards[h])===JSON.stringify(A.cards[h])&&v.pending.delete(h);return C(v),y(v.pending.size?"pending":"synced",v.pending.size?"尚未同步":H()),K=!0,!0}catch(h){return ee(v)&&(y(globalThis.navigator?.onLine===!1?"offline":"error",globalThis.navigator?.onLine===!1?"等待網絡連線":"同步失敗，請重試"),s?.(h)),!1}finally{v.inFlight=null,K&&ee(v)&&v.pending.size&&(clearTimeout(x),x=setTimeout(()=>void F(),1200))}})(),v.inFlight}function Q(v,z=Object.keys(v.cards)){let A=E;if(A){A.progress=At(v),z.forEach(K=>A.pending.add(K));try{C(A)}catch(K){y("error","無法保存待同步進度"),s?.(K);return}A.active&&(y("pending","尚未同步"),clearTimeout(x),x=setTimeout(()=>void F(),1200))}}function d(v,z,A){return v.migration||(v.migration=D(v,z,A).finally(()=>{v.migration=null})),v.migration}async function D(v,z,A){R(`jp-study-sync-backup-${v.uid}`,{createdAt:new Date().toISOString(),local:z,cloud:A}),y("pending","請選擇進度處理方式");let K=await r({local:At(z),cloud:At(A),merge:ea(z,A)});if(ee(v)){if(K!=="merge"&&K!=="cloud"){l.setItem(va(v.uid),"deferred"),C(v),y("pending","尚未同步");return}v.progress=K==="cloud"?At(A):ea(v.progress,A).progress,v.pending.clear(),v.active=!0,t(v.progress),l.setItem(va(v.uid),K==="cloud"?"cloud":"merged"),K==="merge"?Q(v.progress,Object.keys(v.progress.cards)):C(v),v.pending.size?await F():y("synced","已同步")}}async function X(v){let z=E;if(z){z.progress=At(e());try{C(z)}catch(h){s?.(h)}}let A=S(Dn);clearTimeout(x);let K=++L;E=null,u=v;try{if(!u){A&&t(S(ha,{})),l.removeItem(Dn),y("guest","進度保存在此裝置"),n?.(null);return}let h=!A&&!S(On(u.uid))&&l.getItem(va(u.uid))&&S(ha);!A&&!h&&R(ha,At(e()));let k=S(On(u.uid)),pe=A===u.uid?ea(e(),k?.progress||{},{preserveBookmarks:!1}).progress:At(h?e():k?.progress||S(ha,{})),ie={uid:u.uid,generation:L,progress:pe,pending:new Set(Array.isArray(k?.pending)?k.pending.filter(Ce=>typeof Ce=="string"):[]),active:!1,inFlight:null};E=ie,R(Dn,u.uid),t(pe),n?.(u),y("syncing","正在讀取雲端進度…");let de=await re(ie);if(!ee(ie))return;let V=l.getItem(va(ie.uid));if(V==="deferred"||!V&&Bs(pe))await d(ie,ie.progress,de);else{ie.progress=ea(ie.progress,de,{preserveBookmarks:!1}).progress,ie.active=!0,t(ie.progress),C(ie);for(let[Ce,je]of Object.entries(ie.progress.cards))JSON.stringify(je)!==JSON.stringify(de.cards[Ce])&&ie.pending.add(Ce);C(ie),ie.pending.size?await F():y("synced","已同步")}}catch(h){K===L&&y("error","同步失敗，請重試"),s?.(h)}}function O(){return b?Promise.resolve():j||(j=(async()=>{try{if(b=await i(v=>{if(!b){m=v;return}return X(v)}),m!==void 0){let v=m;m=void 0,await X(v)}}catch(v){y("unavailable","同步服務暫時不可用"),s?.(v)}})().finally(()=>{j=null}),j)}return{initialise:O,async login(){if(b||await O(),!b)throw new Error("登入服務尚未準備好，請連線後再試。");return b.signIn()},async readLessonPage(v,z){if(!b||!v||u?.uid!==v||!pr(z))return null;let A=L,{doc:K,getDocFromServer:h}=b.firestoreSdk,k=await h(K(b.db,"users",v,"lessonReaders",z));return L===A&&k.exists()?k.data():null},async logout(){if(E?.active){for(;E.pending.size;)if(!await F())throw new Error("尚有未同步進度。")}return b?.signOut()},queue:Q,flush:F,async retry(){b||await O();let v=E;if(!v)return;let z=await re(v);if(!ee(v))return;let A=l.getItem(va(v.uid));if(!A||A==="deferred"){await d(v,v.progress,z);return}v.progress=ea(v.progress,z,{preserveBookmarks:!1}).progress,v.active=!0,t(v.progress);let K=Object.keys(v.progress.cards).filter(h=>JSON.stringify(v.progress.cards[h])!==JSON.stringify(z.cards[h]));K.length||v.pending.size?Q(v.progress,K):(C(v),y("synced","已同步"))},get user(){return u},get active(){return E?.active===!0}}}var ka=["127.0.0.1","localhost","[::1]"].includes(location.hostname),f={all:[],references:[],lessons:[],scopeDeck:[],deck:[],index:0,revealed:!1,quickSeen:0,seenKeys:new Set,type:["all","vocabulary","grammar"].includes(_t("jp-study-deck-type"))?_t("jp-study-deck-type"):"all",direction:_t("jp-study-card-direction")==="zh-ja"?"zh-ja":"ja-zh",year:null,lesson:null,orderMode:_t("jp-study-card-order-mode")==="random"?"random":"sequential",reviewFilter:"all",reviewProgress:xt(ar(Va,{})),view:"courses",library:{query:"",years:[],lessons:[],types:[]}},N=e=>document.querySelector(e),We=e=>[...document.querySelectorAll(e)],Ze=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Xa=window.matchMedia("(max-width:780px)");async function Ua(e,t){let a=await fetch(e,{cache:"default",signal:t});if(!a.ok)throw new Error(`${e} 載入失敗 (${a.status})`);return a.json()}async function xo(){let e=new AbortController,t=setTimeout(()=>e.abort(),16e3);try{let a=await Ua("./data/course-boot.json?v=beginner-review-2",e.signal);if(a?.version!==1||!Array.isArray(a.manifest?.lessons)||!a.manifest.lessons.length||!a.groups)throw new Error("課程資料格式無效");for(let n of a.manifest.lessons){for(let r of["vocabulary","grammar","reference"])if(n[r]&&!Array.isArray(a.groups[n[r]]))throw new Error("課程資料不完整");if(n.reading&&a.groups[n.reading]?.key!==tt(n))throw new Error("閱讀資料不完整")}return a}finally{clearTimeout(t)}}async function Eo(e){try{let t=await fetch(`${e.reference}?v=year1-complete`,{cache:"no-cache"});if(!t.ok)throw new Error(`${e.reference} 載入失敗 (${t.status})`);let a=await t.json();if(!Array.isArray(a))throw new Error(`${e.reference} 格式無效`);f.references.push(...a);let n=new Map(f.lessons.map((r,s)=>[tt(r),s]));if(f.references.sort((r,s)=>n.get(tt(r))-n.get(tt(s))||r.sourceOrder-s.sourceOrder),f.view==="library"){let r=document.activeElement?.dataset.librarySource;kt(!1,{limit:zt,open:en()}),r&&We("#library-grid [data-library-source]").find(s=>s.dataset.librarySource===r)?.focus({preventScroll:!0})}window.dispatchEvent(new CustomEvent("jp-study-reference-loaded",{detail:tt(e)}))}catch(t){console.warn(t)}}var Fn=!1;async function Ao(){try{let e=xo().catch(()=>null),t=mt(location.hash),a=null;t.view==="courses"&&(a=await Ua("./data/manifest.json?v=course-reading-2").catch(()=>null),Array.isArray(a?.lessons)&&Is(a,{year:t.year,getAccountId:()=>$a}));let n=await e,r=n?.manifest??a??await Ua("./data/manifest.json?v=course-reading-2");if(!Array.isArray(r.lessons))throw new Error("教材清單格式無效");f.lessons=r.lessons;let s=await Promise.all(r.lessons.flatMap(i=>["vocabulary","grammar"].filter(l=>i[l]).map(async l=>{let b=n?n.groups[i[l]]:await Ua(`${i[l]}?v=year1-complete`);if(!Array.isArray(b))throw new Error(`${i[l]} 格式無效`);return b.map(u=>({...u,type:l}))})));f.all=s.flat(),n&&(f.references=r.lessons.flatMap(i=>i.reference?n.groups[i.reference]:[])),Oo(),Nt(),f.view==="library"&&(kt(),Fn=!0),N("#edit-deck").disabled=!1,await qs({manifest:r,items:f.all,references:f.references,switchView:tn,localPreview:ka,intermediateReader:Qo,getReviewProgress:()=>f.reviewProgress,openReview:To,getAccountId:()=>$a,restoreLibrary:Ko,speak:Xn,getReading:i=>n?.groups[i]}),n||r.lessons.filter(i=>i.reference).forEach(i=>void Eo(i))}catch(e){console.error(e),N("#card-content").innerHTML='<p class="card-prompt">資料暫時載入唔到</p><h2 style="font-size:1.5rem">請重新整理頁面</h2>',N("#answer-actions").innerHTML="",N("#courses-view").textContent="課程資料暫時載入唔到，請重新整理頁面。",Tt(e.message||"教材載入失敗，請稍後再試。")}}function To(e,t,a){f.year=e.schoolYear,f.lesson=e.lesson,f.type=["vocabulary","grammar"].includes(t)?t:"all",f.reviewFilter="all",N("#year-select").value=String(f.year),Sa(f.lesson),N("#deck-type").value=f.type,a&&f.direction==="zh-ja"&&!f.all.find(n=>n.id===a)?.meaningZh?.trim()&&(f.direction="ja-zh",N("#card-direction").value=f.direction),Nt(a),tn("review")}function Vs(){return f.all.filter(e=>(f.type==="all"||e.type===f.type)&&e.schoolYear===f.year&&e.lesson===f.lesson&&(f.direction!=="zh-ja"||e.meaningZh?.trim()))}function Zs(e){return e.type==="reference"?"學校補充資料":e.type==="grammar"?"文法 Grammar":`生字 · ${e.category||"Vocabulary"}`}function Ga(e){return e.title||e.pattern||e.kanji||e.kana}function Un(){return f.lessons.find(e=>e.schoolYear===f.year&&e.lesson===f.lesson)||f.all.find(e=>e.schoolYear===f.year&&e.lesson===f.lesson)}function Lo(){let e=Un(),t=f.all.filter(l=>l.schoolYear===f.year&&l.lesson===f.lesson),a=t.filter(l=>l.type==="vocabulary").length,n=t.filter(l=>l.type==="grammar").length;ai(),N("#deck-summary").textContent=`第 ${f.year} 學年 · ${e?.book||""} 第 ${f.lesson} 課 · ${{all:"生字＋文法",vocabulary:"生字",grammar:"文法"}[f.type]} · ${f.direction==="ja-zh"?"日→中":"中→日"}`,f.view==="review"&&ir(e);let r=N(".deck-info span"),s=N(".deck-info p");r&&(r.textContent=e?.book||""),s&&(s.textContent=`現有 Lesson ${f.lesson}：${a} 個生字、${n} 項文法。`);let i=f.direction==="zh-ja"?t.filter(l=>(f.type==="all"||l.type===f.type)&&!l.meaningZh?.trim()).length:0;N("#direction-note").hidden=!i,N("#direction-note").textContent=i?`${i} 項教材未提供中文意思，今次中文 → 日文模式暫不顯示。`:"",N("#mobile-direction-note").hidden=!i,N("#mobile-direction-note").textContent=N("#direction-note").textContent}var ft,$a;function Gn(e){ut(Va,JSON.stringify(f.reviewProgress)),ft?.queue(f.reviewProgress,e)}function Io(e){let t=f.deck[f.index];f.reviewProgress=xt(e),ut(Va,JSON.stringify(f.reviewProgress)),f.scopeDeck.length&&(wa(t?nt(t):null),f.revealed=!1,vt())}function _n(e=null,t={state:"guest",message:"進度保存在此裝置"}){let a=N("#account-guest-state"),n=N("#account-user-state");a.hidden=!!e,n.hidden=!e,e&&(N("#account-name").textContent=e.displayName||"Google 帳戶",N("#account-email").textContent=e.email||"",N("#sync-status").textContent=t.message,N("#sync-status").dataset.state=t.state),$a!==e?.uid&&($a=e?.uid,window.dispatchEvent(new Event("jp-study-account-changed")))}function qo({merge:e}){let t=N("#migration-dialog"),a=N("#migration-conflict");return a.hidden=!e.conflicts.length,a.textContent=e.conflicts.length?`有 ${e.conflicts.length} 張卡片的答題狀態沒有可比較的時間；合併時會保留此裝置目前的狀態。`:"",new Promise(n=>{t.addEventListener("close",()=>n(t.returnValue||"later"),{once:!0}),t.showModal()})}function wa(e=null){f.deck=rn(f.scopeDeck,f.reviewProgress,f.reviewFilter);let t=e?f.deck.findIndex(a=>nt(a)===e):-1;f.index=t>=0?t:0}function Nt(e){f.scopeDeck=ln(Vs(),f.orderMode),wa(e),f.revealed=!1,f.quickSeen=0,f.seenKeys.clear(),ir(),Lo(),vt()}function vt(){let e=f.deck.length,t=sn(f.scopeDeck,f.reviewProgress);if(Mo(t),N("#deck-total").textContent=`${e} 張`,N("#card-position").textContent=e?f.index>=e?`已到本輪最後 · ${e} 張`:`第 ${f.index+1}／${e} 張`:"目前沒有卡片",N("#session-type").textContent=f.orderMode==="random"?"隨機溫習":"循序溫習",N("#progress-fill").style.width=`${e?Math.min(f.index/e*100,100):0}%`,N("#session-numbers").innerHTML=`<span><i class="number-dot good"></i><b>${f.quickSeen}</b> 已瀏覽</span><span>可直接按 → 換下一張</span>`,Co(),N("#card-jump-row").hidden=!e,!e){let u={incorrect:"目前沒有答錯的卡片。",correct:"目前沒有答對的卡片。",bookmarked:"目前沒有收藏的卡片。"}[f.reviewFilter]||"呢個卡組未有內容";N("#flashcard").className="flashcard finished",N("#flashcard").innerHTML=`<h2>${u}</h2>${f.reviewFilter!=="all"?"<p>可返回全部卡片繼續溫習。</p>":""}`,N("#answer-actions").innerHTML=f.reviewFilter==="all"?"":'<button class="reveal-button" id="show-all-review-button">返回全部</button>',N("#show-all-review-button")?.addEventListener("click",()=>Us("all"));return}if(f.index>=e){No();return}N("#card-jump").max=e,N("#card-jump").value=f.index+1,N("#card-total-label").textContent=`/ ${e}`;let a=f.deck[f.index],n=Ga(a),r=f.direction==="zh-ja",s=a.meaningZh||"（學校教材未提供中文意思）",i=r?s:n,l=!r&&a.type==="vocabulary"&&a.kanji?`<p class="answer-reading" lang="ja">${Ze(a.kana)}</p>`:"",b=r?"中文意思":a.type==="grammar"?"文法句型":a.kanji?"漢字表記":"平假名／片假名";N("#flashcard").className=`flashcard${a.type==="grammar"?" grammar-card":""}${f.revealed?" is-flipped":""}`,N("#flashcard").setAttribute("aria-label",f.revealed?"答案已顯示":"溫習卡，按下顯示答案"),N("#flashcard").innerHTML=`<div class="card-inner"><section class="card-face card-front" aria-hidden="${f.revealed}" ${f.revealed?"inert":""}><div class="card-topline"><span class="type-badge">${Ze(Zs(a))}</span><span>${f.index+1} / ${e}</span></div>${_s()}<div class="card-content"><p class="face-label">${b}</p><h2 lang="${r?"zh-HK":"ja"}">${Ze(i)}</h2>${l}<p class="flip-hint">↻ 點擊翻面查看答案</p></div></section><section class="card-face card-back" aria-hidden="${!f.revealed}" ${f.revealed?"":"inert"}><div class="card-topline"><span class="back-badge">答案與內容</span><span>${f.index+1} / ${e}</span></div>${_s()}<div class="card-content">${Po(a,n,r)}<p class="flip-hint">↻ 點擊返回題目</p></div></section></div>`,zo(n),N("#view-study")?.addEventListener("click",u=>{u.stopPropagation(),Jo(a)}),Jn(e)}function Jn(e=f.deck.length){let t=f.deck[f.index],a=Zt(f.reviewProgress,t);N("#answer-actions").innerHTML=`<button class="card-nav-button" id="previous-button" ${f.index===0?"disabled":""} aria-label="上一張" title="上一張">←<small>上一張</small></button><button class="review-mark-button incorrect ${a.status==="incorrect"?"selected":""}" id="mark-incorrect-button" aria-pressed="${a.status==="incorrect"}" aria-label="標記答錯" title="答錯（X）">✕<small>答錯</small></button><button class="review-mark-button bookmark ${a.bookmarked?"selected":""}" id="bookmark-button" aria-pressed="${!!a.bookmarked}" aria-label="${a.bookmarked?"取消收藏":"收藏"}" title="收藏（S）">${a.bookmarked?"★":"☆"}<small>收藏</small></button><button class="review-mark-button correct ${a.status==="correct"?"selected":""}" id="mark-correct-button" aria-pressed="${a.status==="correct"}" aria-label="標記答對" title="答對（C）">✓<small>答對</small></button><button class="card-nav-button" id="next-button" aria-label="${f.index===e-1?"完成今次溫習":"下一張"}" title="${f.index===e-1?"完成今次溫習":"下一張"}">→<small>${f.index===e-1?"完成":"下一張"}</small></button>`,N("#previous-button").addEventListener("click",Wn),N("#next-button").addEventListener("click",Qn),N("#mark-incorrect-button").addEventListener("click",()=>Ja("incorrect")),N("#mark-correct-button").addEventListener("click",()=>Ja("correct")),N("#bookmark-button").addEventListener("click",Gs)}function Mo(e=sn(f.scopeDeck,f.reviewProgress)){let t={all:"全部",incorrect:"答錯",correct:"答對",bookmarked:"收藏"};N("#review-filter-bar").innerHTML=Object.entries(t).map(([a,n])=>`<button type="button" class="review-filter ${f.reviewFilter===a?"active":""}" data-review-filter="${a}" aria-pressed="${f.reviewFilter===a}"><span>${n}</span><b>${e[a]}</b></button>`).join(""),We("[data-review-filter]").forEach(a=>a.addEventListener("click",()=>Us(a.dataset.reviewFilter)))}function Us(e){if(!["all","incorrect","correct","bookmarked"].includes(e)||e===f.reviewFilter)return;let t=f.deck[f.index];f.reviewFilter=e,wa(t?nt(t):null),f.revealed=!1,vt()}function Co(){We("[data-order-mode]").forEach(e=>{let t=e.dataset.orderMode===f.orderMode;e.classList.toggle("active",t),e.setAttribute("aria-pressed",String(t))})}function Ro(e){!["sequential","random"].includes(e)||e===f.orderMode||(f.orderMode=e,ut("jp-study-card-order-mode",e),f.scopeDeck=ln(Vs(),e),wa(),f.index=0,f.revealed=!1,f.quickSeen=0,f.seenKeys.clear(),vt())}function Ja(e){let t=f.deck[f.index];t&&(f.reviewProgress=gr(f.reviewProgress,t,e),Gn([nt(t)]),vt())}function Gs(){let e=f.deck[f.index];e&&(f.reviewProgress=fr(f.reviewProgress,e),Gn([nt(e)]),vt())}function Js(e){let t=f.deck[f.index];if(!t)return!1;let a=f.scopeDeck.findIndex(s=>nt(s)===nt(t)),n=rn(f.scopeDeck,f.reviewProgress,f.reviewFilter),r=e>0?n.findIndex(s=>f.scopeDeck.findIndex(i=>nt(i)===nt(s))>a):[...n].reverse().findIndex(s=>f.scopeDeck.findIndex(i=>nt(i)===nt(s))<a);return f.deck=n,r<0?e<0&&n.length?(f.index=0,!0):(f.index=n.length,!1):(f.index=e>0?r:n.length-1-r,!0)}function Wn(){!f.deck.length||f.index===0&&f.reviewFilter==="all"||!Js(-1)||(f.revealed=!1,vt())}function Qn(){if(!f.deck.length||f.index>=f.deck.length)return;let e=nt(f.deck[f.index]);if(f.seenKeys.has(e)||(f.seenKeys.add(e),Ho()),f.quickSeen=f.seenKeys.size,!Js(1)){vt();return}f.revealed=!1,vt()}function Po(e,t,a){let n=e.type==="vocabulary"&&e.kanji?`<p class="answer-reading" lang="ja">${Ze(e.kana)}</p>`:"",r=e.explanationZh||e.notes||"",s=e.supplementary?.contentSource==="ai_derived"?e.supplementary.meaningZh:"",i=e.examples?.[0],l=e.type==="grammar"?"文法":e.category||"生字",b=a?"日文答案":"中文意思",u=e.meaningZh||"（學校教材未提供中文意思）",E=a?u:t,x=a?"zh-HK":"ja",L=!a&&e.type==="vocabulary"&&e.kanji?`<p class="answer-reading" lang="ja">${Ze(e.kana)}</p>`:"",m=a?`<p class="face-label">${b}</p><h2 lang="ja" class="back-main">${Ze(t)}</h2>${n}`:`<p class="face-label">${b}</p><h2 class="back-main" lang="zh-HK">${Ze(u)}</h2><div class="back-term"><b lang="ja">${Ze(t)}</b>${n}</div>`;return`<div class="card-retained-block"><small>題目</small><h3 class="retained-main" lang="${x}">${Ze(E)}</h3>${L}</div><div class="card-revealed-details"><small>答案與內容</small>${m}<span class="back-category">${Ze(l)}</span>${r?`<p class="answer-explain">${Ze(r)}</p>`:""}${s?`<div class="answer-supplementary"><b>AI 補充摘要</b><p>${Ze(s)}</p></div>`:""}${i?`<div class="answer-example"><span lang="ja">${Ze(i.ja)}</span><small>${Ze(i.zh)}</small></div>`:""}<button type="button" id="view-study" class="study-detail-button">查看完整教材</button></div>`}function _s(){return'<button class="speak-button" data-speak type="button" aria-label="播放日文發音" title="播放日文發音"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.5 4.5 0 0 0 16.5 12zm-2.5-8.7v2.06a7 7 0 0 1 0 13.28v2.06a9 9 0 0 0 0-17.4z"/></svg></button>'}function zo(e){We("#flashcard [data-speak]").forEach(t=>t.addEventListener("click",a=>{a.stopPropagation(),Xn(e)}))}function Xn(e){if(!("speechSynthesis"in window)||!("SpeechSynthesisUtterance"in window))return Tt("呢個瀏覽器未支援日文語音。"),!1;Hn(),window.speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(e);t.lang="ja-JP",t.rate=.86,t.onstart=()=>Hn();let a=window.speechSynthesis.getVoices().find(n=>n.lang.toLowerCase().startsWith("ja"));return a&&(t.voice=a),window.speechSynthesis.speak(t),!0}function Ws(){for(let e of We(".card-face")){let t=e.classList.contains("card-front")?f.revealed:!f.revealed;e.inert=t,e.setAttribute("aria-hidden",String(t))}}function er(){f.revealed||f.index>=f.deck.length||(f.revealed=!0,N("#flashcard").classList.add("is-flipped"),N("#flashcard").setAttribute("aria-label","答案已顯示"),Ws(),Jn())}function tr(){f.revealed&&(f.revealed=!1,N("#flashcard").classList.remove("is-flipped"),N("#flashcard").setAttribute("aria-label","溫習卡，按下顯示答案"),Ws(),Jn())}function No(){N("#progress-fill").style.width="100%",N("#flashcard").className="flashcard finished",N("#card-jump-row").hidden=!0,N("#flashcard").innerHTML=`<div class="finished-mark">✓</div><p class="eyebrow">SESSION COMPLETE</p><h2>已到本輪最後。</h2><p>今次已瀏覽 ${f.quickSeen} 張卡片。</p>`,N("#flashcard").setAttribute("aria-label","已到本輪最後"),N("#answer-actions").innerHTML='<button class="reveal-button" id="restart-button">再溫一次</button>',N("#restart-button").addEventListener("click",()=>Nt())}function Qs(e=new Date){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function Xs(){let e=ar("jp-study-today",{});return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}function ei(e,t){return Number.isSafeInteger(e[t])&&e[t]>=0?e[t]:0}function Ho(){let e=Qs(),t=Xs();t[e]=ei(t,e)+1,ut("jp-study-today",JSON.stringify(t)),ti()}function ti(){N("#today-count").textContent=`${ei(Xs(),Qs())} 張`}function Wa(e){return String(e??"").normalize("NFKC").replace(/\s+/g,"").toLocaleLowerCase()}function Bo(e){return Wa(wr(e))}function Kn(e){return[...new Set(e)].sort((t,a)=>String(t).localeCompare(String(a),void 0,{numeric:!0}))}function _t(e){try{return localStorage.getItem(e)}catch{return null}}function ut(e,t){try{return localStorage.setItem(e,t),!0}catch{return Tt("無法保存本機紀錄，請檢查瀏覽器儲存空間或私隱設定。"),!1}}function ar(e,t){try{return JSON.parse(_t(e)||"null")??t}catch{return t}}function Oo(){N("#deck-type").value=f.type,N("#card-direction").value=f.direction;let e=Kn(f.all.map(s=>s.schoolYear)),t=Number(_t("jp-study-deck-year"));f.year=e.includes(t)?t:e[0],Do(e),Sa(Number(_t("jp-study-deck-lesson")));let a=ar("jp-study-library-filters",{}),n=a&&typeof a=="object"?a:{},r={years:new Set(e.map(String)),lessons:new Set(Kn(f.all.map(s=>s.lesson)).map(String)),types:new Set(["vocabulary","grammar","reference"])};f.library.query=typeof n.query=="string"?n.query:"";for(let s of["years","lessons","types"])f.library[s]=Array.isArray(n[s])?n[s].map(String).filter(i=>r[s].has(i)):[];N("#search-input").value=f.library.query,Yn("years",e.map(s=>({value:String(s),label:`第 ${s} 學年`}))),ta(),Yn("types",[{value:"vocabulary",label:"生字 Vocabulary"},{value:"grammar",label:"文法 Grammar"},{value:"reference",label:"學校補充資料"}].filter(s=>r.types.has(s.value))),Yt(),Kt()}function Do(e){N("#year-select").innerHTML=e.map(t=>`<option value="${t}">第 ${t} 學年</option>`).join(""),N("#year-select").value=String(f.year)}function Sa(e){let t=ia(f.lessons.filter(s=>s.schoolYear===f.year),f.year).filter(s=>f.all.some(i=>i.schoolYear===s.schoolYear&&i.book===s.book&&i.lesson===s.lesson)).map(s=>({lesson:s.lesson,meta:s})),a=t.map(s=>s.lesson);f.lesson=a.includes(e)?e:a[0];let n=t.reduce((s,i)=>{let l=i.meta?.book||"教材";return s.has(l)||s.set(l,[]),s.get(l).push(i),s},new Map),r=s=>`<option value="${s.lesson}">${Xa.matches?`第 ${s.lesson} 課`:`${Ze(s.meta?.book||"")} · 第 ${s.lesson} 課`}</option>`;N("#lesson-select").innerHTML=n.size>1?[...n].map(([s,i])=>`<optgroup label="${Ze(s)}">${i.map(r).join("")}</optgroup>`).join(""):t.map(r).join(""),N("#lesson-select").value=String(f.lesson),ai(),ut("jp-study-deck-year",String(f.year)),ut("jp-study-deck-lesson",String(f.lesson))}function ai(){let e=Un(),t=e?.book||"",a=N("#lesson-book-context"),n=N("#lesson-select");a&&(a.textContent=t,a.hidden=!Xa.matches),n&&n.setAttribute("aria-label",t?`選擇課堂：${t}`:"選擇課堂")}function Yn(e,t){let a=N(`[data-library-filter="${e}"] .filter-options`);a.innerHTML=t.map(n=>`<label><input type="checkbox" value="${Ze(n.value)}" ${f.library[e].includes(n.value)?"checked":""}><span>${Ze(n.label)}</span></label>`).join("")}function ta(){let e=Kn(f.all.filter(a=>!f.library.years.length||f.library.years.includes(String(a.schoolYear))).map(a=>a.lesson)),t=new Set(e.map(String));f.library.lessons=f.library.lessons.filter(a=>t.has(a)),Yn("lessons",e.map(a=>({value:String(a),label:`第 ${a} 課`})))}function Kt(){ut("jp-study-library-filters",JSON.stringify(f.library))}function Yt(){for(let e of["years","lessons","types"]){let t=N(`[data-library-filter="${e}"]`),a=f.library[e].length,n=t.querySelector("b"),r=t.querySelector(".filter-trigger"),s=r.querySelector("span").textContent;n.textContent=String(a),n.hidden=!a,r.classList.toggle("active",!!a),r.setAttribute("aria-label",a?`${s}，已選 ${a} 項`:`${s}，全部`)}N("#clear-filters").hidden=!f.library.query&&!["years","lessons","types"].some(e=>f.library[e].length)}function nr(e=null){We(".library-filter").forEach(t=>{t!==e&&(t.querySelector(".filter-menu").hidden=!0,t.querySelector(".filter-trigger").setAttribute("aria-expanded","false"))})}function Fo(e){f.library[e]=[],N(`[data-library-filter="${e}"]`).querySelectorAll("input").forEach(t=>t.checked=!1),e==="years"&&ta(),Yt(),Kt(),kt()}var zt=60,Ks;function en(){return We("#library-grid .library-card").flatMap(e=>[...e.querySelectorAll("details")].flatMap((t,a)=>t.open?[[e.dataset.itemId,a]]:[]))}function _o(e){let t=new Map;for(let[a,n]of e)t.has(a)||t.set(a,[]),t.get(a).push(n);We("#library-grid .library-card").forEach(a=>{let n=a.querySelectorAll("details");for(let r of t.get(a.dataset.itemId)||[])n[r]&&(n[r].open=!0)})}function rr(e){f.view!=="library"||mt(location.hash).view!=="library"||da("library",{filters:f.library,limit:zt,open:en(),scroll:window.scrollY,focusedItem:e})}function sr(){if(f.view!=="library")return;clearTimeout(Ks);let e=location.href;Ks=setTimeout(()=>{location.href===e&&rr(document.activeElement?.dataset.librarySource)},150)}N("#library-grid").addEventListener("click",e=>{let t=e.target.closest("[data-library-source]");t&&e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&rr(t.dataset.librarySource)});N("#library-grid").addEventListener("toggle",sr,!0);window.addEventListener("scroll",sr,{passive:!0});function Ko(e,t){if(t){f.library=t.filters,N("#search-input").value=f.library.query,ta();for(let n of["years","lessons","types"])We('[data-library-filter="'+n+'"] input').forEach(r=>r.checked=f.library[n].includes(r.value));Yt(),Kt(),kt(!1,t);let a=location.href;requestAnimationFrame(()=>{a===location.href&&(We("#library-grid [data-library-source]").find(n=>n.dataset.librarySource===t.focusedItem)?.focus({preventScroll:!0}),window.scrollTo(0,t.scroll))})}else kt(!1,{limit:zt,open:en()}),e.focusSearch&&requestAnimationFrame(()=>{f.view==="library"&&N("#search-input").focus()})}function kt(e=!1,t=null){Wo();let a=t?.open||(e?en():[]);zt=t?.limit||(e?zt+60:60);let n=Wa(f.library.query.trim()),r=[...f.all,...f.references],s=r.filter(l=>(!f.library.years.length||f.library.years.includes(String(l.schoolYear)))&&(!f.library.lessons.length||f.library.lessons.includes(String(l.lesson)))&&(!f.library.types.length||f.library.types.includes(l.type))&&(!n||Bo(l).includes(n)));N("#result-count").textContent=`${s.length} 項內容`;let i=["years","lessons","types"].filter(l=>f.library[l].length).length+(n?1:0);N(".result-summary span").textContent=i?`已套用 ${i} 組條件`:`全部 ${r.length} 項內容`,N("#library-grid").innerHTML=s.length?s.slice(0,zt).map(l=>{let b=Ga(l);return`<article class="library-card" data-item-id="${Ze(l.id)}"><div class="library-card-top"><span class="type-badge">${Ze(Zs(l))}</span><button class="library-speak" data-library-speak="${Ze(l.id)}" aria-label="播放 ${Ze(b)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.5 4.5 0 0 0 16.5 12zm-2.5-8.7v2.06a7 7 0 0 1 0 13.28v2.06a9 9 0 0 0 0-17.4z"/></svg></button><span>${Ze(l.book)} · Year ${l.schoolYear} · Lesson ${String(l.lesson).padStart(2,"0")}</span></div><h2 lang="ja">${Ze(b)}</h2>${l.kanji?`<div class="library-reading" lang="ja">${Ze(l.kana)}</div>`:""}${l.meaningZh?`<div class="library-meaning">${Ze(l.meaningZh)}</div>`:""}${l.explanationZh?`<p class="library-explain">${Ze(l.explanationZh)}</p>`:""}${ht(l)}<a class="library-source" data-library-source="${Ze(l.id)}" href="${ur(l)}">回原課 <span aria-hidden="true">→</span></a></article>`}).join(""):'<div class="empty-state"><b>搵唔到相符內容</b><br>試吓其他日文、假名、中文關鍵字或者篩選條件。</div>',_o(a),s.length>zt&&(N("#library-grid").insertAdjacentHTML("beforeend",`<button type="button" class="library-more" id="library-more">顯示更多（已顯示 ${Math.min(zt,s.length)} / ${s.length}）</button>`),N("#library-more").addEventListener("click",()=>kt(!0))),We("[data-library-speak]").forEach(l=>l.addEventListener("click",()=>{let b=r.find(u=>u.id===l.dataset.librarySpeak);b&&Xn(Ga(b))})),t||sr()}var Za={review:0,library:0,conjugation:0};function ir(e){if(N(".crumb span").textContent=e?`第 ${e.schoolYear} 學年`:"教材",N(".crumb b").textContent=e?`${e.book} 第 ${e.lesson} 課`:{library:"資料庫",conjugation:"詞形",courses:"課程目錄",lesson:"課堂學習",review:"溫習卡",remedial:"五題補弱"}[f.view],N("#active-course-context").hidden=!e,!e)return;let t=f.all.filter(r=>r.schoolYear===e.schoolYear&&r.book===e.book&&r.lesson===e.lesson),a=t.filter(r=>r.type==="vocabulary").length,n=t.length-a;N("#course-year").textContent=`第 ${e.schoolYear} 學年`,N("#course-book").textContent=e.book,N("#course-lesson").textContent=`第 ${e.lesson} 課`,N("#course-inventory").textContent=`${a} 個生字 · ${n} 項文法`}async function tn(e,{route:t=!0,lesson:a,preserveScroll:n=!1}={}){if(!["review","library","conjugation","courses","lesson","remedial"].includes(e))return;t&&location.hash!==`#/${e}`&&e!=="lesson"&&(rr(),location.hash=`/${e}`);let r=f.view;r!==e&&Object.hasOwn(Za,r)&&(Za[r]=window.scrollY),f.view=e,We(".view").forEach(i=>i.classList.toggle("active",i.id===`${e}-view`));let s=e==="lesson"?"courses":e==="remedial"?"review":e==="conjugation"?"library":e;We(".nav-item").forEach(i=>{let l=i.dataset.view===s;i.classList.toggle("active",l),l?i.setAttribute("aria-current",e==="lesson"?"location":"page"):i.removeAttribute("aria-current")}),ir(e==="review"?Un():a),e==="library"&&!Fn&&f.all.length&&(kt(),Fn=!0),e==="conjugation"&&await Yo(),n||(Object.hasOwn(Za,e)?r!==e&&f.view===e&&requestAnimationFrame(()=>{f.view===e&&(window.scrollTo(0,Za[e]),e==="conjugation"&&or())}):window.scrollTo(0,0))}var Oe={forms:[],verbs:[],keigo:null,quick:null,plain:null,derived:null,quickVerb:"待ちます",plainType:"verb",formId:"dictionary",section:"basic",group:"ALL",query:"",revealed:!1,loaded:!1};async function Yo(){if(!Oe.loaded)try{let[e,t,a,n,r,s]=await Promise.all(["./data/conjugation/forms.json","./data/conjugation/verbs.json","./data/conjugation/keigo.json","./data/conjugation/quick-reference.json","./data/conjugation/plain-forms.json","./data/conjugation/derived-forms.json"].map(async i=>{let l=await fetch(i,{cache:"no-cache"});if(!l.ok)throw new Error(i);return l.json()}));Oe.forms=e,Oe.verbs=t,Oe.keigo=a,Oe.quick=n,Oe.plain=r,Oe.derived=s,Oe.loaded=!0,aa()}catch(e){N("#conjugation-rule-card").textContent="詞形資料暫時載入唔到。",console.error(e)}}function Vo(){return Oe.forms.find(e=>e.id===Oe.formId)}function aa(){let e=Vo();if(!e)return;if(N("#conjugation-basic").hidden=Oe.section!=="basic",N("#conjugation-reference").hidden=Oe.section==="basic",N("#derived-forms-reference").hidden=Oe.section!=="basic",We("[data-conjugation-section]").forEach(n=>n.classList.toggle("active",n.dataset.conjugationSection===Oe.section)),Oe.section!=="basic"){Uo();return}N("#conjugation-selector").innerHTML=Oe.forms.map(n=>`<button class="${n.id===e.id?"active":""}" data-conjugation-form="${n.id}"><b lang="ja">${n.japaneseName}</b><small>第${n.lesson}課</small></button>`).join(""),N("#conjugation-rule-card").innerHTML=`<div><p class="eyebrow">大家的日本語${e.course?` ${e.course}`:""} · 第${e.lesson}課</p><h2 lang="ja">${e.japaneseName}</h2><p>${e.description}</p></div><div class="conjugation-rules">${e.rules.map(n=>`<section><b>${n[0]}</b><span>${n[1]}</span><em lang="ja">${n[2]}</em></section>`).join("")}</div>${e.relatedNote?`<p class="related-note">${e.relatedNote}</p>`:""}<small class="source-note">來源：${e.sourceFile}</small>`,N("#conjugation-answer-toggle").textContent=Oe.revealed?"🙈 隱藏答案":"👀 顯示答案";let t=Wa(Oe.query),a=Oe.verbs.filter(n=>{let r=[...n.masu,...Object.values(n.forms).flat(),n.meaning,n.group].join(" ");return(Oe.group==="ALL"||n.group===Oe.group)&&(!t||Wa(r).includes(t))});N("#conjugation-summary").textContent=`${a.length} 個例子 · ${Oe.revealed?"答案已顯示":"先諗答案，再揭曉"}`,N("#conjugation-list").innerHTML=a.length?a.map(n=>{let r=n.forms[e.id],s=n.forms.conditionalNegative,i=e.id==="conditional"?`<div class="conjugation-answer ${Oe.revealed?"revealed":""}"><small>肯定</small><h2 lang="ja">${Oe.revealed?r[0]:"？"}</h2><p lang="ja">${Oe.revealed?r[1]:"答えを隠しています"}</p></div><div class="conjugation-answer ${Oe.revealed?"revealed":""}"><small>否定</small><h2 lang="ja">${Oe.revealed?s[0]:"？"}</h2><p lang="ja">${Oe.revealed?s[1]:"答えを隠しています"}</p></div>`:`<div class="conjugation-answer ${Oe.revealed?"revealed":""}"><h2 lang="ja">${Oe.revealed?r[0]:"？"}</h2><p lang="ja">${Oe.revealed?r[1]:"答えを隠しています"}</p></div>`;return`<article class="conjugation-verb ${e.id==="conditional"?"conditional-verb":""}"><div><span class="type-badge">${n.group}組</span><h2 lang="ja">${n.masu[0]}</h2><p lang="ja">${n.masu[1]}</p><small>${n.meaning}</small></div><div class="conjugation-arrow">→</div><div class="conjugation-results">${i}</div></article>`}).join(""):'<div class="empty-state"><b>搵唔到相符動詞</b><br>試吓日文、假名、ます形、辭書形或英文意思。</div>',Go(),requestAnimationFrame(or),We("[data-conjugation-form]").forEach(n=>n.addEventListener("click",()=>{Oe.formId=n.dataset.conjugationForm,aa()}))}function Zo(e){let[t,a]=e.masu;return{present:[t,a],past:[t.replace("ます","ました"),a.replace("ます","ました")],negative:[t.replace("ます","ません"),a.replace("ます","ません")],negativePast:[t.replace("ます","ませんでした"),a.replace("ます","ませんでした")]}}function Uo(){let e=N("#conjugation-reference");if(Oe.section==="plain"){ni(e);return}if(Oe.section==="quick"){ri(e);return}let t=(a,n,r)=>{let s=Oe.keigo[a];return`<section class="keigo-group"><div class="keigo-heading"><p class="eyebrow">ADVANCED REFERENCE · 大家的日本語${s.course?` ${s.course}`:""} · 第${s.lesson}課</p><h2>${n}</h2><p>${r}</p></div><div class="keigo-cards">${s.cards.map(i=>`<article><h3>${i.title}</h3><p class="keigo-pattern" lang="ja">${i.pattern}</p><p>${i.note}</p><ul>${i.examples.map(l=>`<li lang="ja">${l}</li>`).join("")}</ul></article>`).join("")}</div><small class="source-note">來源：${s.sourceFile}</small></section>`};e.innerHTML=t("honorific","尊敬語","動作の主体に敬意を表す表現。")+t("intermediateHonorific","中級Ⅰ・第9課","～している・状態などに使う尊他敬語。")+t("humble","謙譲語","自分の動作をへりくだって表す表現。")}function Go(){let e=Oe.derived.zuni;N("#derived-forms-reference").innerHTML=`<div class="derived-heading"><p class="eyebrow">ADVANCED DERIVED FORMS · 大家的日本語 中級Ⅰ · 第${e.lesson}課</p><h2>派生形</h2><p>${e.description}</p></div><article class="derived-card"><h3 lang="ja">${e.title}</h3><p>${e.steps.join(" → ")}</p><div class="derived-rows">${e.examples.map(([t,a,n])=>`<div><span lang="ja">${t}</span><strong lang="ja">${a}</strong><strong lang="ja">${n}</strong></div>`).join("")}</div><p class="derived-exception" lang="ja"><b>例外：</b>${e.exception}</p><small class="source-note">來源：${e.sourceFile}</small></article>`}function ni(e){let t=Oe.plainType,a=Oe.plain[t],n=t==="verb"?(()=>{let s=Oe.verbs.find(b=>b.id===a.verbId),i=Zo(s),l=s.forms;return{politePresentAffirmative:i.present[0],plainPresentAffirmative:l.dictionary[0],politePresentNegative:i.negative[0],plainPresentNegative:l.nai[0],politePastAffirmative:i.past[0],plainPastAffirmative:l.ta[0],politePastNegative:i.negativePast[0],plainPastNegative:l.nakatta[0]}})():a,r=[["肯定","非過去","politePresentAffirmative","plainPresentAffirmative"],["肯定","過去","politePastAffirmative","plainPastAffirmative"],["否定","非過去","politePresentNegative","plainPresentNegative"],["否定","過去","politePastNegative","plainPastNegative"]];e.innerHTML=`<article class="plain-card"><p class="eyebrow">大家的日本語 · 第${a.lesson}課</p><h2>普通形整理</h2><p>品詞ごとに、非過去／過去・肯定／否定の四つで整理します。</p><div class="plain-type-selector" role="tablist" aria-label="品詞を選ぶ">${Object.entries(Oe.plain).map(([s,i])=>`<button class="${s===t?"active":""}" data-plain-type="${s}">${i.label}</button>`).join("")}</div><div class="plain-grid"><div></div><b>非過去</b><b>過去</b><b>肯定</b>${r.slice(0,2).map(([,,s,i])=>`<section><small>丁寧形</small><strong lang="ja">${n[s]}</strong><small>普通形</small><strong lang="ja">${n[i]}</strong></section>`).join("")}<b>否定</b>${r.slice(2).map(([,,s,i])=>`<section><small>丁寧形</small><strong lang="ja">${n[s]}</strong><small>普通形</small><strong lang="ja">${n[i]}</strong></section>`).join("")}</div><p class="plain-summary">${a.summary}</p><small class="source-note">來源：${a.sourceFile}</small></article>`,We("[data-plain-type]").forEach(s=>s.addEventListener("click",()=>{Oe.plainType=s.dataset.plainType,ni(e)}))}function ri(e){let t=Oe.quick.groupI,a=Oe.verbs.find(y=>y.id==="eat"),n=Oe.verbs.find(y=>y.id==="come"),r=Oe.verbs.find(y=>y.id==="do"),s=[["あ段",[["ない形","nai"],["なかった形","nakatta"],["受身形","passive"],["使役形","causative"]]],["い段",[["ます形","masu"]]],["う段",[["辞書形","dictionary"],["禁止形","prohibitive"]]],["え段",[["可能形","potential"],["条件形","conditional"],["命令形","imperative"]]],["お段",[["意向形","volitional"]]],["音便",[["て形","te"],["た形","ta"]]]],i=(y,S)=>S==="masu"?y.masu:S==="passive"||S==="causative"?`${y.forms[S+"Polite"]}／${y.forms[S]}`:y.forms[S],l=t.find(y=>y.masu===Oe.quickVerb)||t[0],b=`<div class="quick-table quick-desktop-table"><div class="quick-table-head"><span></span>${t.map(y=>`<b lang="ja">${y.masu}</b>`).join("")}</div>${s.map(([y,S])=>`<div class="quick-row"><h3>${y}</h3>${t.map(R=>`<div>${S.map(([ee,H])=>`<small>${ee}</small><strong lang="ja">${i(R,H)}</strong>`).join("")}</div>`).join("")}</div>`).join("")}</div>`,u=`<div class="quick-mobile-reference"><div class="quick-verb-selector" role="tablist" aria-label="I組代表動詞">${t.map(y=>`<button class="${y===l?"active":""}" data-quick-verb="${y.masu}" lang="ja">${y.masu}</button>`).join("")}</div><h3 class="quick-selected-verb" lang="ja">${l.masu}</h3><div class="quick-mobile-rows">${s.map(([y,S])=>`<section class="quick-vowel-section"><h3>${y}</h3>${S.map(([R,ee])=>`<div class="quick-form-line"><small>${R}</small><strong lang="ja">${i(l,ee)}</strong></div>`).join("")}</section>`).join("")}</div></div>`,E=`<section class="quick-card"><div class="quick-heading"><p class="eyebrow">I組 · 五段動詞</p><h2>あ・い・う・え・お段 ＋ 音便</h2><p>五つの代表動詞で、ます形からの動きを一目で確認。</p></div>${b}${u}<small class="source-note">大家的日本語 · 第14／17／18／19／35／48課</small></section>`,x='<section class="quick-card sound-card"><p class="eyebrow">音便 · 第14課／第19課</p><h2>て形・た形の音の変化</h2><div class="sound-grid"><article><b>促音便</b><p>ち／り／い → って／った</p><strong>待って・待った<br>帰って・帰った</strong></article><article><b>鼻音便</b><p>び／み／に → んで／んだ</p><strong>遊んで・遊んだ<br>読んで・読んだ<br>死んで・死んだ</strong></article><article><b>イ音便</b><p>き → いて／いた<br>ぎ → いで／いだ</p><strong>書いて・書いた<br>泳いで・泳いだ</strong></article><article><b>し</b><p>し → して／した</p><strong>話して・話した</strong></article></div><p class="voiced-note">鼻音便・ぎの形では、て → で、た → だ。</p><p class="exception-note"><b>例外：</b>行きます → 行って／行った</p></section>',L=(y,S,R)=>`<section class="quick-card compact-reference"><p class="eyebrow">${y}</p><h2 lang="ja">${S.masu[0]}</h2><div>${R.map(([ee,H])=>{let C=H==="masu"?S.masu:S.forms[H];return`<span><small>${ee}</small><strong lang="ja">${C[0]}</strong>${C[0]!==C[1]?`<em lang="ja">${C[1]}</em>`:""}</span>`}).join("")}</div></section>`,m=[["ます形","masu"],["辞書形","dictionary"],["ない形","nai"],["なかった形","nakatta"],["て形","te"],["た形","ta"],["可能形","potential"],["条件形","conditional"],["命令形","imperative"],["意向形","volitional"],["受身形","passive"],["使役形","causative"],["禁止形","prohibitive"]],j=[["辞書形","dictionary"],["ない形","nai"],["なかった形","nakatta"],["て形","te"],["た形","ta"],["可能形","potential"],["条件形","conditional"],["条件形（否定）","conditionalNegative"],["命令形","imperative"],["意向形","volitional"],["受身形","passive"],["使役形","causative"]];e.innerHTML=`<div class="quick-reference"><div class="quick-intro"><p class="eyebrow">QUICK REFERENCE</p><h2>速查表</h2><p>基本詞形を横断して見る、活用の地図。</p></div>${E}${x}<section class="quick-card exception-card"><b>あります（有）</b><span>ない形 → <strong lang="ja">ない</strong></span><span>なかった形 → <strong lang="ja">なかった</strong></span><small>第17課のない形の特別な扱い。</small></section>${L("II組 · 一段動詞",a,m)}<section class="irregular-reference">${L("III組 · 不規則動詞",n,j)}${L("III組 · 不規則動詞",r,j)}</section></div>`,We("[data-quick-verb]").forEach(y=>y.addEventListener("click",()=>{Oe.quickVerb=y.dataset.quickVerb,ri(e)}))}N("#conjugation-search").addEventListener("input",e=>{Oe.query=e.target.value,aa()});We("[data-conjugation-group]").forEach(e=>e.addEventListener("click",()=>{Oe.group=e.dataset.conjugationGroup,We("[data-conjugation-group]").forEach(t=>t.classList.toggle("active",t===e)),aa()}));N("#conjugation-answer-toggle").addEventListener("click",()=>{Oe.revealed=!Oe.revealed,aa()});We("[data-conjugation-section]").forEach(e=>e.addEventListener("click",()=>{Oe.section=e.dataset.conjugationSection,aa()}));function Tt(e){let t=N("#toast");t.textContent=e,t.classList.add("show"),clearTimeout(Tt.timer),Tt.timer=setTimeout(()=>t.classList.remove("show"),1800)}function si(e){document.documentElement.dataset.theme=e,ut("jp-study-theme",e);let t=e==="dark";N("#theme-icon").textContent=t?"☀":"☾",N("#theme-toggle").setAttribute("aria-label",t?"切換至日間模式":"切換至夜間模式"),document.querySelector('meta[name="theme-color"]').content=t?"#11161f":"#faf8f4"}We(".nav-item").forEach(e=>e.addEventListener("click",()=>tn(e.dataset.view)));document.addEventListener("click",e=>{let t=e.target.closest?.("[data-sub-view]");t&&tn(t.dataset.subView)});var Vn=N("#tools-dialog");document.addEventListener("click",e=>{!e.target.closest?.("#tools-button,[data-intermediate-tools]")||Vn.open||(Vn.showModal(),window.dispatchEvent(new Event("jp-study-tools-opened")))});N("#install-app-button").addEventListener("click",()=>Vn.close());N("#theme-toggle").addEventListener("click",()=>si(document.documentElement.dataset.theme==="dark"?"light":"dark"));N("#google-login-button").addEventListener("click",async()=>{let e=N("#google-login-button");e.disabled=!0;try{await ft?.login()}catch(t){Tt(t.message||"Google 登入失敗，請稍後再試。")}finally{e.disabled=!1}});N("#sync-now-button").addEventListener("click",async()=>{try{await ft?.retry(),await ft?.flush()}catch{Tt("同步失敗，請重試。")}});N("#logout-button").addEventListener("click",async()=>{try{await ft?.logout()}catch{Tt("尚有未同步進度，請連線後重試。")}});N("#deck-type").addEventListener("change",e=>{f.type=e.target.value,ut("jp-study-deck-type",f.type),Nt()});N("#year-select").addEventListener("change",e=>{f.year=Number(e.target.value),Sa(null),Nt()});N("#lesson-select").addEventListener("change",e=>{f.lesson=Number(e.target.value),ut("jp-study-deck-lesson",String(f.lesson)),Nt()});Xa.addEventListener("change",()=>Sa(f.lesson));N("#card-direction").addEventListener("change",e=>{f.direction=e.target.value,ut("jp-study-card-direction",f.direction),Nt()});We("[data-order-mode]").forEach(e=>e.addEventListener("click",()=>Ro(e.dataset.orderMode)));N("#reset-review-progress").addEventListener("click",()=>{f.scopeDeck.length&&window.confirm("重設目前卡組的答對／答錯紀錄？收藏會保留。")&&(f.reviewProgress=yr(f.reviewProgress,f.scopeDeck),Gn(f.scopeDeck.map(nt)),wa(),f.revealed=!1,vt(),Tt("已重設目前卡組的溫習紀錄。"))});var dt={pointerId:null,startX:0,startY:0,ignoreClick:!1},ja=N("#flashcard");ja.addEventListener("pointerdown",e=>{e.pointerType!=="touch"||!e.isPrimary||e.target.closest("button,input,select,a")||(dt.ignoreClick=!1,dt.pointerId=e.pointerId,dt.startX=e.clientX,dt.startY=e.clientY)});ja.addEventListener("pointerup",e=>{if(e.pointerId!==dt.pointerId)return;let t=e.clientX-dt.startX,a=e.clientY-dt.startY;if(dt.pointerId=null,Math.abs(a)>10&&Math.abs(a)>Math.abs(t)){dt.ignoreClick=!0;return}Math.abs(t)<50||Math.abs(t)<=Math.abs(a)||(dt.ignoreClick=!0,t<0?Qn():Wn())});ja.addEventListener("pointercancel",()=>{dt.pointerId=null});ja.addEventListener("click",()=>{if(dt.ignoreClick){dt.ignoreClick=!1;return}f.revealed?tr():er()});N("#flashcard").addEventListener("keydown",e=>{e.key==="Enter"&&e.target===ja&&(e.preventDefault(),f.revealed?tr():er())});N("#card-jump").addEventListener("change",e=>{let t=Math.max(1,Math.min(f.deck.length,Number(e.target.value)||1));f.index=t-1,f.revealed=!1,vt()});function ii(e){e.isComposing||f.library.query===e.target.value||(f.library.query=e.target.value,Yt(),Kt(),kt())}N("#search-input").addEventListener("input",ii);N("#search-input").addEventListener("compositionend",ii);We(".library-filter").forEach(e=>{let t=e.querySelector(".filter-trigger"),a=e.querySelector(".filter-menu"),n=e.dataset.libraryFilter;t.addEventListener("click",()=>{let r=a.hidden;nr(e),a.hidden=!r,t.setAttribute("aria-expanded",String(r)),r&&a.querySelector("input,button")?.focus()}),e.querySelector(".filter-all").addEventListener("click",()=>Fo(n)),e.querySelector(".filter-options").addEventListener("change",()=>{f.library[n]=[...e.querySelectorAll("input:checked")].map(r=>r.value),n==="years"&&ta(),Yt(),Kt(),kt()})});N("#clear-filters").addEventListener("click",()=>{f.library={query:"",years:[],lessons:[],types:[]},N("#search-input").value="",We(".library-filter input").forEach(e=>e.checked=!1),ta(),Yt(),Kt(),kt()});document.addEventListener("click",e=>{e.target.closest(".library-filter")||nr()});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!document.querySelector("dialog[open]")){let t=N(".library-filter .filter-menu:not([hidden])");if(t){let a=t.closest(".library-filter");nr(),a.querySelector(".filter-trigger").focus()}}});document.addEventListener("keydown",e=>{if(!(f.view!=="review"||e.ctrlKey||e.metaKey||e.altKey||e.repeat||document.querySelector("dialog[open]")||!N("#install-modal").hidden||document.activeElement.isContentEditable||/INPUT|SELECT|TEXTAREA|BUTTON|A/.test(document.activeElement.tagName))){if(e.key==="ArrowRight"){e.preventDefault(),Qn();return}if(e.key==="ArrowLeft"){e.preventDefault(),Wn();return}if(e.key.toLowerCase()==="x"){e.preventDefault(),Ja("incorrect");return}if(e.key.toLowerCase()==="c"){e.preventDefault(),Ja("correct");return}if(e.key.toLowerCase()==="s"){e.preventDefault(),Gs();return}e.code==="Space"&&(e.preventDefault(),f.revealed?tr():er())}});var Qa=N("#deck-dialog"),Zn=N("#study-dialog");function Ys(e){let t=Number(N("#draft-year").value),a=ia(f.lessons.filter(n=>n.schoolYear===t),t);N("#draft-lesson").innerHTML=a.map(n=>`<option value="${n.lesson}">${Ze(n.book)} · 第 ${n.lesson} 課</option>`).join(""),a.some(n=>n.lesson===e)&&(N("#draft-lesson").value=String(e))}N("#edit-deck").addEventListener("click",()=>{N("#deck-draft").innerHTML=[["year","學年","#year-select"],["lesson","課堂","#lesson-select"],["type","內容","#deck-type"],["direction","卡片方向","#card-direction"]].map(([e,t,a])=>`<label for="draft-${e}">${t}<select id="draft-${e}">${N(a).innerHTML}</select></label>`).join(""),N("#draft-year").value=String(f.year),Ys(f.lesson),N("#draft-type").value=f.type,N("#draft-direction").value=f.direction,N("#draft-year").addEventListener("change",()=>Ys(null)),Qa.returnValue="cancel",Qa.showModal()});Qa.addEventListener("close",()=>{Qa.returnValue==="apply"&&(f.year=Number(N("#draft-year").value),f.lesson=Number(N("#draft-lesson").value),f.type=N("#draft-type").value,f.direction=N("#draft-direction").value,N("#year-select").value=String(f.year),Sa(f.lesson),N("#deck-type").value=f.type,N("#card-direction").value=f.direction,ut("jp-study-deck-type",f.type),ut("jp-study-card-direction",f.direction),Nt())});function Jo(e){N("#study-dialog-content").innerHTML=`<h3 lang="ja">${Ze(Ga(e))}</h3>${e.kana?`<p lang="ja">${Ze(e.kana)}</p>`:""}${e.meaningZh?`<p>${Ze(e.meaningZh)}</p>`:""}${e.explanationZh?`<p>${Ze(e.explanationZh)}</p>`:""}${ht(e)}`;let t=N("#study-dialog-content .library-details");t&&(t.open=!0),Zn.showModal(),Zn.scrollTop=0}N("#close-study").addEventListener("click",()=>Zn.close());function Wo(){let e=[];f.library.query&&e.push({key:"query",value:f.library.query,label:`搜尋：${f.library.query}`});for(let t of["years","lessons","types"])for(let a of f.library[t]){let n=t==="years"?`第 ${a} 學年`:t==="lessons"?`第 ${a} 課`:{vocabulary:"生字",grammar:"文法",reference:"學校補充資料"}[a];e.push({key:t,value:a,label:n})}N("#active-library-filters").innerHTML=e.map((t,a)=>`<button type="button" data-chip="${a}" aria-label="移除${Ze(t.label)}">${Ze(t.label)} <span aria-hidden="true">×</span></button>`).join(""),We("[data-chip]").forEach(t=>t.addEventListener("click",()=>{let{key:a,value:n}=e[Number(t.dataset.chip)];a==="query"?(f.library.query="",N("#search-input").value=""):(f.library[a]=f.library[a].filter(r=>r!==n),N(`[data-library-filter="${a}"]`).querySelectorAll("input").forEach(r=>r.checked=f.library[a].includes(r.value)),a==="years"&&ta()),Yt(),Kt(),kt(),N("#search-input").focus({preventScroll:!0})}))}function or(){let e=N("#conjugation-selector"),t=e.querySelector(".active");if(!t||f.view!=="conjugation"||Oe.section!=="basic")return;let a=e.getBoundingClientRect(),n=t.getBoundingClientRect();(n.left<a.left||n.right>a.right)&&(e.scrollLeft+=n.left-a.left-(a.width-n.width)/2)}window.addEventListener("resize",or);function lr(){let e=document.activeElement?.matches('input,textarea,select,[contenteditable="true"]');document.body.classList.toggle("mobile-editing",!!e)}document.addEventListener("focusin",lr);document.addEventListener("focusout",()=>requestAnimationFrame(lr));window.visualViewport?.addEventListener("resize",lr);var oi=new ResizeObserver(e=>{if(Xa.matches)for(let{target:t}of e){let a=t.getBoundingClientRect().height;a>0&&document.documentElement.style.setProperty(t.id==="answer-actions"?"--mobile-controls-height":"--mobile-nav-height",`${a}px`)}});oi.observe(N(".primary-nav"));oi.observe(N("#answer-actions"));ka||(ft=Fs({getProgress:()=>f.reviewProgress,setProgress:Io,onStatus:e=>_n(ft?.user,e),onUser:e=>_n(e,e?{state:"syncing",message:"正在讀取雲端進度…"}:void 0),onMigration:qo,onError:e=>console.warn("Progress sync:",e)}));window.addEventListener("online",async()=>{try{await ft?.retry(),await ft?.flush()}catch(e){console.warn("Progress sync:",e)}});var Qo=$s(ka,()=>$a,ka?null:{load:(e,t)=>ft.readLessonPage(e,t),signIn:()=>ft.login()});_n();si(document.documentElement.dataset.theme||"light");ti();Ms();Cs();ka?(N("#google-login-button").disabled=!0,N("#account-guest-state p").textContent="本機預覽：帳戶同步已停用"):ft.initialise();Ao();
