var ti={1:[{book:"初級 I",lessons:Array.from({length:20},(e,t)=>t+1)}],2:[{book:"初級 I",lessons:[21,22,23,24,25]},{book:"初級 II",lessons:Array.from({length:15},(e,t)=>t+26)}],3:[{book:"初級 II",lessons:Array.from({length:10},(e,t)=>t+41)},{book:"中級 I",lessons:[1,2,3,4]}],4:[{book:"中級 I",lessons:[5,6,7,8,9,10,11,12]}],5:[{book:"中級 II",lessons:[13,14,15,16,17,18,19,20]}]};function ra(e,t){let a=ti[t]||[],n=new Map(a.flatMap((r,s)=>r.lessons.map((i,l)=>[`${r.book}|${i}`,[s,l]])));return e.map((r,s)=>({lesson:r,index:s,rank:n.get(`${r.book}|${r.lesson}`)})).sort((r,s)=>r.rank&&s.rank?r.rank[0]-s.rank[0]||r.rank[1]-s.rank[1]||r.index-s.index:r.rank?-1:s.rank?1:r.index-s.index).map(r=>r.lesson)}var Qa=e=>`y${e<5?3:4}-intermediate-1-l${String(e).padStart(2,"0")}`,ir=[{title:"地図",titleTokens:[{text:"地図",reading:"ちず"}],printedPages:[68],track:"202406121718176293",audioId:"y4l05-reading-narration-v1",duration:105.1645625,publicReader:"https://japanese-study-sync-readers.web.app/lesson-05.json",listening:{title:"どう行ったらいいでしょうか",titleTokens:["どう",{text:"行",reading:"い"},"ったらいいでしょうか"],goal:"行き方・道順を尋ねる、教える",track:"202406121718176170",trackLabel:"MP3 18",publicListening:"https://japanese-study-sync-readers.web.app/lesson-05-listening.json"},paragraphAudio:{textHash:"5538705db85b86b67202a3547ec404dbef87413c6e7dc52c324afe6842e41aff",ranges:[[6.46,50.98],[52.8,69.22],[70.2,99.46]],sentenceHash:"0dfac4ae6f54075f727f4e7883867c66d8839a969c5801d9a5ef9c8d5b40de94",sentences:[[6.46,15.74],[17,22.62],[23.8,27.02],[28.26,34.52],[35.46,39.14],[40.02,45.88],[46.6,50.98],[52.8,55.78],[56.76,59.92],[61.18,69.22],[70.2,77.86],[79.32,84.66],[86.04,91.66],[92.96,96.54],[97.5,99.46]]}},{title:"メンタルトレーニング",titleTokens:["メンタルトレーニング"],printedPages:[82],track:"202406121718176737",audioId:"y4l06-reading-narration-v1",duration:128.9418125,listening:{title:"行かせていただきたいんですが",titleTokens:[{text:"行",reading:"い"},"かせていただきたいんですが"],goal:"許可を求める、交渉する",track:"202406121718176659",trackLabel:"MP3 23",publicListening:"https://japanese-study-sync-readers.web.app/lesson-06-listening.json"},paragraphAudio:{textHash:"23af0e4e90694edaec79dc4f6cc54dddd52ddb7334db16fc15c35bc38f55aae5",ranges:[[7.56,10.06],[12.56,63.56],[66.28,106.38],[108.14,123.04]],sentenceHash:"5e749532433f248f91024bf46b48541587a3732d6d52fc9b61a82cb681d87092",sentences:[[7.56,10.06],[12.56,20.16],[21.54,25.6],[27.24,37.06],[38.92,44],[45.16,53.16],[54.36,59.08],[59.96,63.56],[66.28,73.14],[74.5,83.74],[84.9,86.38],[87.32,97.48],[98.44,106.38],[108.14,114.46],[115.54,117.78],[118.66,123.04]]}},{title:"まんじゅう、怖い",titleTokens:["まんじゅう、",{text:"怖",reading:"こわ"},"い"],printedPages:[96],track:"202406121718177082",audioId:"y4l07-reading-narration-v1",duration:112.2234375,listening:{title:"楽しみにしてます・遠慮させてください",titleTokens:[{text:"楽",reading:"たの"},"しみにしてます・",{text:"遠慮",reading:"えんりょ"},"させてください"],goal:"誘いを受ける、丁寧に断る",track:"202406121718176991",trackLabel:"MP3 27",publicListening:"https://japanese-study-sync-readers.web.app/lesson-07-listening.json"},paragraphAudio:{textHash:"7b4c4bcffa8c9d87a839acc486658cae48407a25e511a6c27e1ca88016720d55",ranges:[[7.64,20.28],[21.34,28.38],[29.28,33.04],[33.38,34.2],[34.84,37.1],[37.56,40.58],[41.14,43.04],[43.6,48.38],[48.38,52.96],[54.6,57.62],[57.9,61.56],[61.82,68.22],[68.22,75.14],[76.08,78.56],[79.32,81.62],[82.98,86.22],[87.3,91.62],[92.28,96],[97.8,102.14],[103.52,106.4]],sentenceHash:"cc514f0572f6a783ef7bc3fd679d035b7be5c7ace5f47b8f7947d296a217189f",sentences:[[7.64,10.84],[11.84,15.52],[15.92,20.28],[21.34,24.8],[25.1,28.38],[29.28,33.04],[33.38,34.2],[34.84,35.66],[35.66,37.1],[37.56,40.58],[41.14,43.04],[43.6,45.46],[46.54,48.38],[48.38,52.96],[54.6,55.46],[55.46,57.62],[57.9,59.38],[59.7,61.56],[61.82,64.2],[64.72,65.64],[65.86,68.22],[68.22,75.14],[76.08,78.56],[79.32,80.74],[81,81.62],[82.98,86.22],[87.3,88.62],[88.62,91.62],[92.28,92.82],[92.88,93.34],[93.48,96],[97.8,102.14],[103.52,106.4]]}},{title:"科学者ってどう見える？",titleTokens:[{text:"科学者",reading:"かがくしゃ"},"ってどう",{text:"見",reading:"み"},"える？"],printedPages:[110],track:"202406121718177430",audioId:"y4l08-reading-narration-v1",duration:113.5701875,listening:{title:"迷子になっちゃったんです",titleTokens:[{text:"迷子",reading:"まいご"},"になっちゃったんです"],goal:"人の外見や特徴を説明する",track:"202406121718177333",trackLabel:"MP3 31",publicListening:"https://japanese-study-sync-readers.web.app/lesson-08-listening.json"},paragraphAudio:{textHash:"a9ea8f325b68be6eaba16f4be365a80a99c55f18af24d5eabf04b7cf177ca62c",ranges:[[7.9,21.62],[23.68,45.78],[47.64,57.62],[58.78,78.86],[80.84,107.66]],sentenceHash:"187e894d1b5bd7c75a13f4e1a611f0d4167530e4f03c5a4c6134085a2e6cce7f",sentences:[[7.9,12],[13.38,21.62],[23.68,27.88],[29.68,34.62],[35.54,45.78],[47.64,57.62],[58.78,63.06],[63.98,78.86],[80.84,95.12],[96.16,107.66]]}},{title:"カラオケ",titleTokens:["カラオケ"],printedPages:[124],track:"202406121718177750",audioId:"y4-intermediate-1-l09-narration-v1",duration:121.6971875,listening:{title:"どこが違うんですか",titleTokens:["どこが",{text:"違",reading:"ちが"},"うんですか"],goal:"商品の違いを聞き、希望を伝えて選ぶ",track:"202406121718177676",trackLabel:"MP3 35",publicListening:"https://japanese-study-sync-readers.web.app/lesson-09-listening.json"},paragraphAudio:{textHash:"89bc32c7bca2dbf1642d476dea978efd77c4e045d57b66ba5fb7f34e9d547600",ranges:[[6.5,12.56],[13.86,33.9],[35.12,69.06],[70.58,85.06],[86.58,115.8]],sentenceHash:"4a930fede5ffcece2dfe8fe7134d8f59f1fec31c33f36bfabed5e9d268297ee9",sentences:[[6.5,12.56],[13.86,22.12],[22.92,31.4],[31.8,33.9],[35.12,40.4],[41.5,48.18],[48.28,54.62],[54.62,67.48],[67.48,69.06],[70.58,73.88],[74.78,80.28],[81.36,85.06],[86.58,92.08],[93.1,100.44],[101.22,103.84],[104.7,108.74],[109.82,115.8]]}},{title:"記憶型と注意型",titleTokens:[{text:"記憶型",reading:"きおくがた"},"と",{text:"注意型",reading:"ちゅういがた"}],printedPages:[138],track:"202406121718178242",audioId:"y4-intermediate-1-l10-narration-v1",duration:153.833625,listening:{title:"そんなはずはありません",titleTokens:["そんなはずはありません"],goal:"誤解を解く、弁解する",track:"202406121718178093",trackLabel:"MP3 39",publicListening:"https://japanese-study-sync-readers.web.app/lesson-10-listening.json"},paragraphAudio:{textHash:"ef330f0ed2d5a0493411a0dc2a5b6c683a6a2c4d40a38eceac181ad5412148d0",ranges:[[8.26,56.72],[58.52,77.94],[79.5,106.16],[106.16,124.6],[126.44,147.96]],sentenceHash:"9054d2154c3ebd5eccfc154ee4e1afadc897735b70da6c857a766d430118a0c0",sentences:[[8.26,12.16],[13.26,19.56],[20.32,23.08],[24.66,32.84],[34.14,43.92],[45.38,49.36],[50.74,52.8],[52.8,56.72],[58.52,69.66],[70.98,77.94],[79.5,84.64],[84.64,95.46],[95.46,106.16],[106.16,115.92],[115.92,124.6],[126.44,133.12],[134.14,137.9],[137.9,147.96]]}},{title:"白川郷の黄金伝説",titleTokens:[{text:"白川郷",reading:"しらかわごう"},"の",{text:"黄金伝説",reading:"おうごんでんせつ"}],printedPages:[152],track:"202406121718178584",audioId:"y4-intermediate-1-l11-narration-v1",duration:172.5024375,listening:{title:"お勧めのところ、ありませんか",titleTokens:["お",{text:"勧",reading:"すす"},"めのところ、ありませんか"],goal:"アドバイスを求める、提案する",track:"202406121718178521",trackLabel:"MP3 44",publicListening:"https://japanese-study-sync-readers.web.app/lesson-11-listening.json"},paragraphAudio:{textHash:"09ccc5bbfa5833162853bced3949c497c85e320241d79d46a642dc158f8cb92c",ranges:[[8.88,14.26],[15.5,31.58],[33.12,59.92],[61.56,85.36],[86.82,100.04],[102.08,126.18],[127.36,144.12],[145.92,166.66]],sentenceHash:"fb6dd24ba784afc558e0fc704f7683d107f45e97076f66512a0f13a2c711a6f2",sentences:[[8.88,14.26],[15.5,21],[22.38,31.58],[33.12,36.06],[37.38,41.86],[42.2,47.14],[48.28,52.96],[53.92,59.92],[61.56,71.1],[72.74,78.5],[79.78,85.36],[86.82,94.3],[94.3,100.04],[102.08,108.4],[109.58,114.34],[115.56,126.18],[127.36,133.08],[135.06,139.96],[140.96,144.12],[145.92,153.32],[154.82,156.96],[156.96,161.56],[163.42,166.66]]}},{title:"【座談会】日本で暮らす",titleTokens:["【",{text:"座談会",reading:"ざだんかい"},"】",{text:"日本",reading:"にほん"},"で",{text:"暮",reading:"く"},"らす"],printedPages:[166,167],track:"202406121718178942",audioId:"y4-intermediate-1-l12-narration-v1",duration:187.73475,listening:{title:"ご迷惑をかけてすみませんでした",titleTokens:["ご",{text:"迷惑",reading:"めいわく"},"をかけてすみませんでした"],goal:"苦情を受け、丁寧に謝って解決策を伝える",track:"202406121718178854",trackLabel:"MP3 49",publicListening:"https://japanese-study-sync-readers.web.app/lesson-12-listening.json"},paragraphAudio:{textHash:"e1ce08c8372a44b7afc0fe8bdd5b2183e12d026a2c8bd12b00cab657812bedb1",ranges:[null,[12.44,23.36],[25.1,40.2],null,[42.5,45.92],[47.76,50.1],[50.46,85.78],[86.22,96.96],[97.84,110.74],[111.36,112.7],[113.3,121.34],[121.92,128.44],[129.02,150.56],[150.94,154.9],[155.88,165.28],[165.82,175.26],[175.8,181.66]],sentenceHash:"8c1afac82eae81f0645790fe604e7ad13efe344e3d7e307f6fbb6f5b7aa51968",sentences:[null,[12.44,23.36],[25.1,29.68],[30.44,35.92],[36.92,40.2],null,[42.5,45.92],[47.76,50.1],[50.46,51.76],[52.36,54.76],[55.34,64.34],[64.34,77.5],[78.06,82],[82.76,85.78],[86.22,88.62],[89.04,91.88],[92.28,94.02],[94.5,96.96],[97.84,101.16],[102.02,110.74],[111.36,112.7],[113.3,121.34],[121.92,128.44],[129.02,132.96],[133.32,136.72],[137.16,140.48],[141.34,150.56],[150.94,154.9],[155.88,158.5],[159.22,165.28],[165.82,166.48],[167.16,169.22],[169.9,175.26],[175.8,176.6],[176.6,177.26],[177.76,181.66]]}}],pt=ir.map((e,t)=>{let{title:a,titleTokens:n,printedPages:r,publicReader:s,sharedListening:i,track:l,audioId:y,duration:d,paragraphAudio:v,listening:k}=e,S=5+t,b=Qa(S);return{key:b,year:4,course:"中級 I",lesson:S,title:a,titleTokens:n,pages:r.map((j,T)=>{let N=11+T;return{page:N,printedPage:j,assetId:`${b}-p-${N}`}}),recording:{url:`https://ttrw.jp/static/sound/sound${l}.mp3`,track:l,audioId:y,duration:d,paragraphAudio:v},listening:k?{...k,url:`https://ttrw.jp/static/sound/sound${k.track}.mp3`}:void 0,publicReader:s,sharedListening:!!i,extension:`./data/reading/${b}.json`,previousKey:Qa(S-1),nextKey:t+1<ir.length?Qa(S+1):void 0}}),ai=new Map(pt.map(e=>[e.key,e]));function ot(e){return ai.get(e)}function kt(e){let t=ot(e?.key);return!!(t&&(e.module==="reading"||t.sharedListening&&e.module==="listening"))}var Yo=pt.filter(e=>e.publicReader).map(e=>({url:e.publicReader,sourcePageIds:e.pages.map(t=>t.assetId)}));var Qe={vocabulary:"生字",grammar:"文法",reading:"閱讀",listening:"聽力",exercises:"練習"},ni={"初級 I":"beginner-1","初級 II":"beginner-2","中級 I":"intermediate-1"};function at(e){return`y${e.schoolYear}-${ni[e.book]}-l${String(e.lesson).padStart(2,"0")}`}function nt(e,t){return e?`#/courses?year=${e}${t?`&lesson=${encodeURIComponent(t)}`:""}`:"#/courses"}function we(e,t,a){return`#/lesson/${e}/${t}${a?`?item=${encodeURIComponent(a)}`:""}`}function or(e){return we(at(e),e.type==="vocabulary"?"vocabulary":"grammar",e.id)}function yt(e){let[t,a]=(e.replace(/^#/,"")||"/courses").split("?"),n=new URLSearchParams(a);if(["/courses","/remedial","/review","/library","/conjugation"].includes(t)){let i={view:t.slice(1)};return t==="/courses"&&/^[1-4]$/.test(n.get("year"))&&(i.year=Number(n.get("year")),n.has("lesson")&&(i.lesson=n.get("lesson"))),t==="/library"&&n.get("search")==="1"&&(i.focusSearch=!0),i}let r=/^\/lesson\/(y[1-4]-(?:beginner-[12]|intermediate-1)-l\d{2})\/(vocabulary|grammar|reading|listening|exercises)$/.exec(t);if(!r)return{view:"missing"};let s=n.get("mode");return{view:"lesson",key:r[1],module:r[2],itemId:n.get("item"),...s?{mode:s}:{}}}function ri(e){let t=ot(e);return t?{reading:{pages:t.pages,requiresAccount:!t.publicReader},listening:{url:t.recording.url,shared:t.sharedListening,dedicated:!!t.listening}}:{}}function Xa(e,t,a={}){let n=[1,2,3,4].flatMap(s=>ra(e.lessons.filter(i=>i.schoolYear===s),s)),r=new Map;for(let s of t){let l=`${at(s)}/${s.type}`;r.set(l,(r.get(l)||0)+1)}return n.map(s=>{let i=at(s),l=a?.[i]||{},y=ri(i),d=Object.fromEntries(Object.keys(Qe).map(v=>{let k=["reading","listening"].includes(v)?l[v]:null,S=v==="vocabulary"||v==="grammar",b=S?r.get(`${i}/${v}`)||0:k?.pages?.length||0,j=b>0||!!(k?.assetId||k?.audioId),T=j&&k?.review==="verified"?"verified":j?"unverified":"missing",N=k?.evidence||(S&&j?"沿用學校 PDF 的遷移資料。":""),W=!!(s.reading&&(v==="reading"||v==="listening"&&!y.listening?.shared&&!y.listening?.dedicated));return[v,{...k,count:b,available:j||!!y[v]||W,review:T,evidence:N,online:y[v],practice:W}]}));return{...s,key:i,modules:d,local:l}})}var sa=e=>e.review==="missing"&&e.practice?"practice":e.review==="missing"&&e.online?"online":e.review,wa=e=>({verified:"已核對",unverified:"未核對",practice:"原創練習",online:e.online?.requiresAccount?"登入閱讀":"線上可用",missing:"未有資料"})[sa(e)];function lr(e){return pt.some(t=>t.pages.some(a=>a.assetId===e))}function Ht(e,t){if(e?.sourcePageId!==t.assetId||!Array.isArray(e.blocks)||!e.blocks.length)return null;let a=new Set;for(let n of e.blocks){if(typeof n?.id!="string"||!/^[a-z0-9-]+$/.test(n.id)||a.has(n.id)||typeof n.text!="string"||!n.text.trim()||n.speaker!==void 0&&typeof n.speaker!="string")return null;a.add(n.id)}return e.blocks}var si=["all","incorrect","correct","bookmarked"];function rt(e){return e?.id?String(e.id):[e?.schoolYear,e?.book,e?.lesson,e?.type,e?.kana||e?.pattern||e?.kanji].map(t=>String(t??"")).join("::")}function jt(e){let t=e&&typeof e=="object"&&!Array.isArray(e)&&e.cards&&typeof e.cards=="object"&&!Array.isArray(e.cards)?e.cards:{},a={};for(let[n,r]of Object.entries(t)){if(!r||typeof r!="object"||Array.isArray(r))continue;let s=["correct","incorrect"].includes(r.status)?r.status:null,i=r.bookmarked===!0;(s||i||typeof r.lastReviewed=="string")&&(a[n]={...s?{status:s}:{},...i?{bookmarked:!0}:{},...typeof r.lastReviewed=="string"?{lastReviewed:r.lastReviewed}:{}})}return{version:1,cards:a}}function Kt(e,t){return e.cards[rt(t)]||{}}function cr(e,t,a,n=new Date().toISOString()){if(!["correct","incorrect"].includes(a))throw new Error("Review status must be correct or incorrect");let r=rt(t),s=Kt(e,t);return{version:1,cards:{...e.cards,[r]:{...s,status:a,lastReviewed:n}}}}function dr(e,t,a=new Date().toISOString()){let n=rt(t),r=Kt(e,t),s=!r.bookmarked,i={...r,...s?{bookmarked:!0}:{},lastReviewed:a};return s||delete i.bookmarked,{version:1,cards:{...e.cards,[n]:i}}}function en(e,t,a="all"){return si.includes(a)?e.filter(n=>{let r=Kt(t,n);return a==="all"?!0:a==="bookmarked"?r.bookmarked===!0:r.status===a}):[...e]}function tn(e,t){return e.reduce((a,n)=>{let r=Kt(t,n);return a.all++,r.status==="incorrect"&&a.incorrect++,r.status==="correct"&&a.correct++,r.bookmarked&&a.bookmarked++,a},{all:0,incorrect:0,correct:0,bookmarked:0})}function ur(e,t,a=new Date().toISOString()){let n=new Set(t.map(rt)),r={};for(let[s,i]of Object.entries(e.cards)){if(!n.has(s)){r[s]=i;continue}r[s]={...i.bookmarked?{bookmarked:!0}:{},lastReviewed:a}}return{version:1,cards:r}}function an(e,t=Math.random){let a=[...e];for(let n=a.length-1;n>0;n--){let r=Math.floor(t()*(n+1));[a[n],a[r]]=[a[r],a[n]]}return a.length>1&&a.every((n,r)=>rt(n)===rt(e[r]))&&([a[0],a[1]]=[a[1],a[0]]),a}function nn(e,t="sequential",a=Math.random){return t==="random"?an(e,a):[...e]}var ln="jp-study-remedial-v1",$t=e=>String(e??"").normalize("NFKC").replace(/\s+/g," ").trim(),Lt=e=>$t(e).replace(/ /g,""),rn=e=>e&&typeof e=="object"&&!Array.isArray(e)?Object.entries(e):[],Sa=e=>typeof e=="string"&&/^[a-z0-9-]+$/i.test(e);function on(e){return/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(e?.ja??"")&&/[。?!]$/.test($t(e.ja))&&new RegExp("\\p{Script=Han}","u").test(e?.zh??"")}function ii(e){return!!(e?.id&&e.lessonKey&&e.sourceId&&e.exampleSourceId&&e.explanationZh&&on(e.example)&&e.options?.length>=3&&new Set(e.options.map(t=>$t(t.text))).size===e.options.length&&e.options.filter(t=>t.id===e.answerId).length===1)}function sn(e,t){let a=new Map;for(let n of[e,...t])$t(n)&&!a.has($t(n))&&a.set($t(n),n);return[...a.values()].slice(0,4).map((n,r)=>({id:`o${r}`,text:n}))}function pr(e,t){let a=[];for(let n of e){let d=function(v,k,{id:S,prompt:b,options:j,explanationZh:T}){let N={id:S,lessonKey:n.key,schoolYear:n.schoolYear,sourceId:v.id,exampleSourceId:k.source.id,exampleModule:k.source.type,module:v.type,contentSource:"ai_derived",prompt:b,options:j,answerId:"o0",explanationZh:T,example:{ja:k.ja,zh:k.zh}};if(!ii(N))return;let W=[...S].reduce((re,B)=>re+B.charCodeAt(0),0)%j.length;N.options=[...j.slice(W),...j.slice(0,W)],a.push(N)},r=t.filter(v=>at(v)===n.key),s=r.filter(v=>v.type==="vocabulary"&&v.meaningZh&&(v.kanji||v.kana)),i=r.filter(v=>v.type==="grammar"),l=r.flatMap(v=>(v.examples??[]).map(k=>({...k,source:v}))),y=l.filter(on);for(let v of s){let k=v.kanji||v.kana,S=$t(v.meaningZh),b=s.filter(N=>$t(N.meaningZh)===S),j=s.filter(N=>Lt(N.kanji||N.kana)===Lt(k));if(b.length!==1||j.length!==1)continue;let T=y.find(N=>N.source===v)||y.find(N=>Lt(N.ja).includes(Lt(k)));T&&d(v,T,{id:`original-v1-${v.id}`,prompt:`「${k}」在本課詞彙表中的中文意思是甚麼？`,options:sn(v.meaningZh,s.map(N=>N.meaningZh)),explanationZh:`本課詞彙表把「${k}」列作「${v.meaningZh}」。`+(v.kana&&v.kana!==k?`讀作「${v.kana}」。`:"")})}for(let[v,k]of l.entries()){if(!on(k))continue;let S=k.source;y.filter(b=>Lt(b.ja)===Lt(k.ja)).length!==1||y.filter(b=>Lt(b.zh)===Lt(k.zh)).length!==1||d(S,k,{id:`original-example-v1-${S.id}-${v}`,prompt:`依本課例句，「${k.ja}」的中文意思是甚麼？`,options:sn(k.zh,y.map(b=>b.zh)),explanationZh:S.explanationZh||`本課用這句示範「${S.pattern||S.kanji||S.kana}」。${S.meaningZh??""}請對照日文和教材譯文。`})}for(let v of i){if(!v.meaningZh||i.filter(S=>$t(S.pattern)===$t(v.pattern)).length!==1)continue;let k=y.find(S=>S.source===v);k&&d(v,k,{id:`original-v1-${v.id}`,prompt:`依本課文法說明，「${v.pattern}」應配對哪個意思或用法？`,options:sn(v.meaningZh,i.map(S=>S.meaningZh)),explanationZh:v.explanationZh||`本課將此句型用於「${v.meaningZh}」。請對照下方例句。`})}}return a}function Yt(e){let t={version:1,wrong:{},correctedCards:{},session:null,completed:0};if(e?.version!==1)return t;t.wrong=Object.fromEntries(rn(e.wrong).filter(([s,i])=>Sa(s)&&i===!0)),t.correctedCards=Object.fromEntries(rn(e.correctedCards).filter(([s,i])=>Sa(s)&&typeof i=="string")),t.completed=Number.isSafeInteger(e.completed)&&e.completed>=0?e.completed:0;let a=e.session;if(!Array.isArray(a?.ids)||a.ids.length!==5||!a.ids.every(Sa)||new Set(a.ids).size!==5||!Number.isInteger(a.index)||a.index<0||a.index>5||a.index===5!=(a.finished===!0))return t;let n=a.ids.slice(0,a.index+1),r=Object.fromEntries(rn(a.answers).filter(([s,i])=>n.includes(s)&&/^o[0-3]$/.test(i?.answerId)&&typeof i.correct=="boolean"));return a.ids.slice(0,a.index).every(s=>Object.hasOwn(r,s))&&(t.session={ids:[...a.ids],index:a.index,answers:r,finished:a.index===5,lessonKey:Sa(a.lessonKey)?a.lessonKey:null,wrongOnly:a.wrongOnly===!0,supplementIds:Array.isArray(a.supplementIds)?a.supplementIds.filter(s=>a.ids.includes(s)):[]}),t}function oi(e,t){let a=an(e,t),r=[...new Set(a.map(i=>i.schoolYear))].map(i=>a.filter(l=>l.schoolYear===i)),s=[];for(let i=0;s.length<a.length;i++)for(let l of r)l[i]&&s.push(l[i]);return s}function gr(e,t,{lessonKey:a=null,wrongOnly:n=!1,reviewCards:r={},random:s=Math.random}={}){let i=Yt(e),l=t.filter(S=>!a||S.lessonKey===a);if(l.length<5)throw new Error("可核實的題目不足五題，暫不能開始。");let y=oi(l,s),d=n?y.filter(S=>i.wrong[S.id]):[];if(n){let S=new Set(d.map(b=>b.sourceId));for(let b of y){let j=b.sourceId,T=r[j];T?.status!=="incorrect"||S.has(j)||i.correctedCards[j]===(T.lastReviewed||"")||(d.push(b),S.add(j))}}let v=new Set(d.map(S=>S.id)),k=[...d,...y.filter(S=>!v.has(S.id))].slice(0,5);return{...i,session:{ids:k.map(S=>S.id),index:0,answers:{},lessonKey:a,wrongOnly:n,supplementIds:n?k.filter(S=>!v.has(S.id)).map(S=>S.id):[],finished:!1}}}function fr(e,t,a,n={}){let r=Yt(e),s=r.session,i=s&&t.find(y=>y.id===s.ids[s.index]);if(!i||s.answers[i.id]||!i.options.some(y=>y.id===a))return r;let l=a===i.answerId;if(l){delete r.wrong[i.id];let y=n[i.sourceId];y?.status==="incorrect"&&(r.correctedCards[i.sourceId]=y.lastReviewed||"")}else r.wrong[i.id]=!0;return s.answers[i.id]={answerId:a,correct:l},r}function yr(e){let t=Yt(e),a=t.session;return!a||!a.answers[a.ids[a.index]]||(a.index++,a.finished=a.index===5,a.finished&&t.completed++),t}var o=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),br={category:"分類",ko:"こ",so:"そ",a:"あ",do:"ど",counter:"量詞",question:"疑問詞",usage:"用法",notes:"注意",ja:"日文",zh:"中文",title:"標題",content:"內容",pattern:"句型",meaningZh:"中文意思",explanationZh:"解說",examples:"例句",headers:"欄目",rows:"內容",kind:"類別",scale:"程度",affirmative:"肯定",negative:"否定",table:"表格",sections:"分類",subpatterns:"相關句型",comparison:"比較",transformations:"變化",reference:"參考",section:"分類",from:"原形",to:"變化後",note:"注意",form:"詞形"};Object.assign(br,{explanation:"解說",reading:"讀音",group:"組別",masu:"ます形",te:"て形",example:"例子",exampleTe:"例子的て形",verbs:"動詞",illustrations:"圖例",children:"細項",number:"編號"});var dn=e=>br[e]||e;function ct(e){if(e==null)return"";if(typeof e!="object")return o(e);if(Array.isArray(e)){if(!e.length)return"";if(e.every(t=>Array.isArray(t)))return cn([],e);if(e.every(t=>t&&typeof t=="object"&&!Array.isArray(t))&&!e.some(t=>t.headers||t.rows||t.table||t.sections)){let t=[...new Set(e.flatMap(a=>Object.keys(a)))];return cn(t.map(dn),e.map(a=>t.map(n=>a[n])))}return`<ul class="study-list">${e.map(t=>`<li>${ct(t)}</li>`).join("")}</ul>`}return Array.isArray(e.headers)&&Array.isArray(e.rows)?cn(e.headers,e.rows):`<dl class="study-fields">${Object.entries(e).map(([t,a])=>`<dt>${o(dn(t))}</dt><dd>${ct(a)}</dd>`).join("")}</dl>`}function cn(e,t){return`<div class="study-table-wrap" tabindex="0" aria-label="教材表格"><table>${e.length?`<thead><tr>${e.map(a=>`<th scope="col">${o(a)}</th>`).join("")}</tr></thead>`:""}<tbody>${t.map(a=>`<tr>${a.map(n=>`<td>${ct(n)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}function bt(e){let a=["notes","examples","table","subpatterns","comparison","transformations","reference","sections","content"].filter(i=>e[i]?.length||e[i]&&typeof e[i]=="object").map(i=>`<section><h3>${o(dn(i))}</h3>${ct(e[i])}</section>`).join(""),n=e.source?.filename?`<p class="source-note">來源：${o(e.source.filename)}${e.source.page?` · 第 ${o(e.source.page)} 頁`:""}</p>`:"",r=e.sourceText?`<details class="study-original"><summary>學校教材原文</summary><p>${o(e.sourceText)}</p></details>`:"",s=e.supplementary?`<section><h3>AI 補充說明</h3>${ct(Object.fromEntries(Object.entries(e.supplementary).filter(([i])=>i!=="contentSource")))}</section>`:"";return a||r||s?`<details class="library-details"><summary>查看完整內容</summary>${a}${r}${s}${n}</details>`:n}function mr(e){let t=["kana","kanji","title","meaningZh","pattern","explanationZh","sourceText","notes","supplementary","category","examples","table","subpatterns","comparison","transformations","reference","sections","content","book","schoolYear","lesson"],a=n=>n&&typeof n=="object"?Object.values(n).flatMap(a):[n??""];return t.flatMap(n=>a(e[n])).join(" ")}function un(e){let t=history.state?.jpStudy;return t?.url===location.href&&t.view===e?t.position:null}function ia(e,t){try{history.replaceState({...history.state,jpStudy:{url:location.href,view:e,position:t}},"")}catch{}}function pn(e,t=()=>localStorage){let a=()=>{let s=e();return`jp-study-recent-lessons-v1:${s?`account:${s}`:"guest"}`},n=()=>{try{let s=JSON.parse(t().getItem(a()));return Array.isArray(s)?s.filter(i=>i&&typeof i.key=="string").slice(0,5):[]}catch{return[]}};function r(s){let i=[s,...n().filter(l=>l.key!==s.key)].slice(0,5);try{t().setItem(a(),JSON.stringify(i))}catch{}}return{read:n,remember:r}}var hr="jp-study-reader-furigana-v1",li=/^[a-z0-9-]{1,80}$/,ci=/^[ぁ-ゖァ-ヺー]+$/u,di=new RegExp("\\p{Script=Han}","u");function xt(e){return e.normalize("NFD").replace(/[ァ-ヶ]/gu,t=>String.fromCharCode(t.charCodeAt(0)-96)).normalize("NFC")}function vr(e){if(!Array.isArray(e)||!e.length)return null;let t="";for(let a of e)if(typeof a=="string"&&a.length)t+=a;else if(typeof a?.text=="string"&&di.test(a.text)&&!/\s/.test(a.text)&&typeof a.reading=="string"&&ci.test(a.reading))t+=a.text;else return null;return t}function Vt(e,t,a){if(e?.version!==1||typeof e.sourcePageId!="string"||e.sourcePageId!==t?.assetId||!Array.isArray(e.blocks)||!Array.isArray(a)||!a.length||e.blocks.length!==a.length)return null;let n=new Set,r=[];for(let[s,i]of a.entries()){let l=e.blocks[s];if(l?.blockId!==i.id||!Array.isArray(l.sentences)||!l.sentences.length||l.speakerTokens!==void 0&&(!i.speaker||vr(l.speakerTokens)!==i.speaker))return null;let y="";for(let d of l.sentences){if(typeof d?.id!="string"||!li.test(d.id)||n.has(d.id))return null;let v=vr(d.tokens);if(!v?.trim())return null;n.add(d.id),y+=v}if(y!==i.text)return null;r.push({...i,speakerTokens:l.speakerTokens,sentences:l.sentences})}return{version:1,sourcePageId:e.sourcePageId,blocks:r}}function kr(e,t,a){let n=e.ownerDocument,r=n.createDocumentFragment();for(let s of t){let i=n.createElement("div");if(i.className="reader-block",i.dataset.blockId=s.id,s.speaker){let y=n.createElement("b");s.speakerTokens&&a?a(y,s.speakerTokens):y.textContent=s.speaker,i.append(y)}let l=n.createElement("p");if(a&&s.sentences)for(let y of s.sentences){let d=n.createElement("span");d.className="reader-sentence",d.dataset.sentenceId=y.id,a(d,y.tokens),l.append(d)}else l.textContent=s.text;i.append(l),r.append(i)}e.replaceChildren(r)}function ja(e,t){e.querySelector(".reader-annotation-controls")?.remove();let a=e.querySelector(".reader-body");delete a.dataset.furiganaMode,kr(a,t)}function xa(e,t,{storage:a,toggle:n,onFuriganaChange:r,signal:s}={}){let i=e.ownerDocument,l=e.querySelector(".reader-body");e.querySelector(".reader-annotation-controls")?.remove();let y=!!n;if(!y){let S=i.createElement("div");S.className="reader-annotation-controls";let b=i.createElement("div");b.className="reader-controls reader-furigana-controls",b.setAttribute("role","group"),b.setAttribute("aria-label","假名註音"),n=i.createElement("button"),n.type="button",b.append(n),S.append(b),l.before(S)}let d=!0;try{a===void 0&&(a=i.defaultView.localStorage),d=a?.getItem(hr)!=="hide"}catch{}let v=[...e.querySelectorAll(".official-reader-title rt")];kr(l,t.blocks,(S,b)=>{for(let j of b){if(typeof j=="string"){S.append(j);continue}let T=i.createElement("ruby"),N=i.createElement("rt");T.append(j.text,N),S.append(T),N.textContent=xt(j.reading),v.push(N)}});let k=()=>{l.dataset.furiganaMode=d?"show":"hide",y?n.setAttribute("aria-pressed",String(d)):n.textContent=d?"隱藏平假名":"顯示平假名";for(let S of v)S.hidden=!d;r?.(d)};n.addEventListener("click",()=>{d=!d,k();try{a?.setItem(hr,d?"show":"hide")}catch{}},{signal:s}),k()}async function gn(e,t,a){if(t?.length!==e.length||!globalThis.crypto?.subtle)return[];let n=new TextEncoder().encode(JSON.stringify(e.map(i=>i.text.normalize("NFC").trim()))),r=await crypto.subtle.digest("SHA-256",n);return Array.from(new Uint8Array(r),i=>i.toString(16).padStart(2,"0")).join("")!==a?[]:t.flatMap((i,l)=>Array.isArray(i)&&i.length===2?[{id:e[l].id,start:i[0],end:i[1]}]:[])}function $r(e,t){let a=t.blocks.flatMap(n=>n.sentences.map(r=>({id:r.id,text:r.tokens.map(s=>typeof s=="string"?s:s.text).join("")})));return gn(a,e.sentences,e.sentenceHash)}var It=e=>typeof e=="string"&&/^y4-intermediate-1-l(?:0[5-9]|1[0-2])$/.test(e),wr="jp-study-intermediate-reader-text-size-v1",fn="jp-study-theme",Zt=["①","②","③","④","⑤","⑥","⑦","⑧","⑨","⑩","⑪","⑫","⑬","⑭","⑮","⑯","⑰","⑱","⑲","⑳"],ui='<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 10.5 12 2.5l9.5 8M5 8.5V20a1 1 0 0 0 1 1h3.5v-7h5v7H18a1 1 0 0 0 1-1V8.5"/></svg>',Ea='<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',yn='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';function Bt(e=1.15){try{let t=Number(localStorage.getItem(wr)??localStorage.getItem("jp-study-lesson5-text-size-v1"));return t>=.95&&t<=1.9?t:e}catch{return e}}function pi(e){try{localStorage.setItem(wr,String(e))}catch{}}function gi(){try{let e=localStorage.getItem(fn);if(e==="light"||e==="dark")return e}catch{}return"auto"}function fi(e){let t=e==="light"||e==="dark"?e:window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t;try{e==="auto"?localStorage.removeItem(fn):localStorage.setItem(fn,e)}catch{}let a=document.getElementById("theme-icon");a&&(a.textContent=t==="dark"?"☀":"☾")}function Ut(e,t,{includeSourcesAction:a=!1}={}){let{key:n,year:r,course:s,lesson:i,title:l}=e,y=pt.filter(d=>d.year===r);return`<header class="jpy5-study-header" data-jpy5-header${t==="reading"?" data-reader-only":""}>
    <div class="jpy5-study-top">
      <a class="jpy5-home-link" href="#/courses" aria-label="返回首頁" title="返回首頁">${ui}</a>
      <details class="jpy5-lesson-picker" data-jpy5-disclosure>
        <summary aria-label="第 ${i} 課 ${o(l)}，切換課次">
          <span class="jpy5-lesson-num">第 ${i} 課</span>
          <span class="jpy5-current-title" lang="ja">${o(l)}</span>
        </summary>
        <nav class="jpy5-popover jpy5-lesson-menu" aria-label="切換課次">
          <a class="jpy5-hub-link" href="${nt(r,n)}">第 ${r} 學年 · ${o(s)} 課程目錄</a>
          ${y.map(d=>`<a href="${we(d.key,t)}"${d.key===n?' aria-current="page"':""}>
            <span>第 ${d.lesson} 課</span>
            <span lang="ja">${o(d.title)}</span>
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
        ${Object.entries(Qe).map(([d,v])=>`<a href="${we(n,d)}"${d===t?' class="active" aria-current="page"':""}>${v}</a>`).join("")}
      </div>
    </nav>
  </header>`}function yi(e,t){let a=()=>[...e.querySelectorAll("details[data-jpy5-disclosure]")];e.addEventListener("toggle",r=>{let s=r.target;if(!(!(s instanceof HTMLDetailsElement)||!s.hasAttribute("data-jpy5-disclosure")||!s.open))for(let i of a())i!==s&&i.open&&(i.open=!1)},{capture:!0,signal:t});let n=e.ownerDocument;n.addEventListener("pointerdown",r=>{if(!(r.target instanceof Element&&r.target.closest("dialog[open]")))for(let s of a())s.open&&!s.contains(r.target)&&(s.open=!1)},{signal:t}),n.addEventListener("keydown",r=>{if(r.defaultPrevented||r.key!=="Escape"||n.querySelector("dialog[open]"))return;let s=a().find(i=>i.open);s&&(r.preventDefault(),s.open=!1,s.querySelector("summary")?.focus({preventScroll:!0}))},{signal:t})}function qt(e,{signal:t,initialSize:a=Bt(1.15),onSizeChange:n,onOpenTools:r,onOpenSources:s}={}){yi(e,t);let i=a,l=e.querySelector("[data-reader-smaller]"),y=e.querySelector("[data-reader-larger]"),d=[...e.querySelectorAll("[data-jpy5-size-preset]")],v=e.querySelector("[data-jpy5-theme-select]"),k=e.querySelector("[data-intermediate-tools]"),S=e.querySelector("[data-jpy5-open-sources]");function b(j,T=!1){i=Math.min(1.8,Math.max(.95,Math.round(j*100)/100)),e.style.setProperty("--intermediate-text-size",`${i}rem`),e.style.setProperty("--jpy5-font-size",`${i}rem`);let N=Math.round(i/1.15*1e3)/1e3;e.style.setProperty("--jpy5-scale",String(N)),l&&(l.disabled=i<=.96),y&&(y.disabled=i>=1.79);for(let W of d){let re=Number(W.dataset.jpy5SizePreset),B=Math.abs(i-re)<=.06;W.setAttribute("aria-pressed",String(B))}T&&pi(i),n?.(i)}l?.addEventListener("click",()=>b(i-.1,!0),{signal:t}),y?.addEventListener("click",()=>b(i+.1,!0),{signal:t});for(let j of d)j.addEventListener("click",()=>b(Number(j.dataset.jpy5SizePreset),!0),{signal:t});return v&&(v.value=gi(),v.addEventListener("change",()=>{fi(v.value)},{signal:t})),k?.addEventListener("click",()=>{let j=k.closest("details");j&&(j.open=!1),r?r():e.ownerDocument.querySelector("#tools-button")?.click()||e.ownerDocument.querySelector("#tools-dialog")?.showModal?.()},{signal:t}),S?.addEventListener("click",()=>{let j=S.closest("details");j&&(j.open=!1),s?.()},{signal:t}),b(i,!1),{getSize:()=>i,setSize:(j,T=!0)=>b(j,T),closeMenus:()=>{e.querySelectorAll("details[data-jpy5-disclosure][open]").forEach(j=>{j.open=!1})}}}function Aa({host:e,sidebarMount:t,items:a,title:n="目錄",ariaLabel:r="本頁目錄",idPrefix:s="jpy5-toc",signal:i}){if(!e||!Array.isArray(a)||!a.length)return null;let l=e.ownerDocument,y=l.defaultView,d=y.matchMedia("(max-width: 680px)"),v=l.createElement("nav");v.className="jpy5-dir-sidebar",v.setAttribute("aria-label",r),v.innerHTML=`<h2 class="jpy5-dir-title">${o(n)}</h2><div class="jpy5-dir-links"></div>`;let k=v.querySelector(".jpy5-dir-links"),S=l.createElement("button");S.type="button",S.className="jpy5-toc-trigger",S.textContent="目錄",S.setAttribute("aria-haspopup","dialog"),S.setAttribute("aria-controls",`${s}-sheet`),S.setAttribute("aria-expanded","false");let b=l.createElement("dialog");b.id=`${s}-sheet`,b.className="jpy5-toc-sheet",b.setAttribute("aria-labelledby",`${s}-heading`),b.innerHTML=`<div class="jpy5-toc-head">
    <h2 id="${s}-heading">${o(n)}</h2>
    <button type="button" class="jpy5-toc-close" aria-label="關閉${o(n)}">×</button>
  </div>
  <nav class="jpy5-toc-list" aria-label="${o(r)}"></nav>`;let j=b.querySelector(".jpy5-toc-list"),T=[],N=[],W=null,re=null;a.forEach((u,O)=>{if(u.group&&u.group!==re){re=u.group;let q=l.createElement("div");q.className="jpy5-dir-group-label",q.textContent=u.group,k.append(q);let E=l.createElement("div");E.className="jpy5-toc-group-label",E.textContent=u.group,j.append(E)}let _=u.badge??(Zt[O]||String(O+1)),R=l.createElement("a");R.href=`#${u.targetId}`,R.className="jpy5-dir-link",R.innerHTML=`<span class="jpy5-dir-num">${o(_)}</span><span class="jpy5-dir-text"${u.lang?` lang="${o(u.lang)}"`:""}>${o(u.label)}</span>${u.meta?`<small class="jpy5-dir-meta">${o(u.meta)}</small>`:""}`,R.addEventListener("click",q=>{q.preventDefault(),oe(O)},{signal:i}),k.append(R),T.push(R);let x=l.createElement("a");x.href=`#${u.targetId}`,x.className="jpy5-toc-item",x.innerHTML=`<span class="jpy5-toc-num">${o(_)}</span><span class="jpy5-toc-text"${u.lang?` lang="${o(u.lang)}"`:""}>${o(u.label)}</span><span class="jpy5-toc-current">${u.meta?o(u.meta):"目前"}</span>`,x.addEventListener("click",q=>{q.preventDefault(),B(!1),oe(O)},{signal:i}),j.append(x),N.push(x)}),t?t.before(v):e.prepend(v),e.append(S,b);function B(u=!0){b.open&&(b.close(),S.setAttribute("aria-expanded","false"),u&&S.focus({preventScroll:!0}))}function D(){if(b.open)return;te(),b.showModal?.(),S.setAttribute("aria-expanded","true"),j.querySelector('[aria-current="location"]')?.scrollIntoView({block:"nearest"})}function oe(u){let O=e.querySelector(`#${CSS.escape(a[u].targetId)}`)||l.getElementById(a[u].targetId);if(!O)return;O.focus?.({preventScroll:!0});let _=y.scrollY+O.getBoundingClientRect().top-16;y.scrollTo({top:Math.max(0,_),behavior:"auto"}),K(u)}let P=-1;function K(u){if(!(u<0||u>=a.length)){if(T.forEach((O,_)=>{_===u?O.setAttribute("aria-current","location"):O.removeAttribute("aria-current")}),N.forEach((O,_)=>{_===u?O.setAttribute("aria-current","location"):O.removeAttribute("aria-current")}),!d.matches&&P!==u&&T[u]){let O=v.getBoundingClientRect(),_=T[u].getBoundingClientRect();(_.top<O.top||_.bottom>O.bottom)&&(v.scrollTop+=_.top-O.top-(O.height-_.height)/2)}P=u}}function te(){let u=0;a.forEach((O,_)=>{let R=e.querySelector(`#${CSS.escape(O.targetId)}`)||l.getElementById(O.targetId);R&&R.getBoundingClientRect().top<=72&&(u=_)}),y.scrollY+y.innerHeight>=l.documentElement.scrollHeight-4&&(u=a.length-1),K(u)}return S.addEventListener("click",()=>{b.open?B(!0):D()},{signal:i}),b.querySelector(".jpy5-toc-close")?.addEventListener("click",()=>B(!0),{signal:i}),b.addEventListener("click",u=>{u.target===b&&B(!0)},{signal:i}),b.addEventListener("close",()=>{S.setAttribute("aria-expanded","false")},{signal:i}),y.addEventListener("scroll",te,{passive:!0,signal:i}),y.addEventListener("resize",te,{passive:!0,signal:i}),y.requestAnimationFrame(te),{updateActive:te,closeSheet:B,dispose(){b.open&&b.close(),v.remove(),S.remove(),b.remove()}}}function Sr(e,t){let a=e.ownerDocument,n=a.createElement("dialog");n.className="jpy5-reader-preview",n.setAttribute("aria-labelledby","jpy5-preview-title"),n.innerHTML=`<div class="jpy5-preview-head">
    <h2 id="jpy5-preview-title">課文原文</h2>
    <div class="jpy5-preview-actions">
      <button type="button" class="jpy5-preview-furi" data-preview-furigana aria-pressed="true">假名</button>
      <button type="button" class="jpy5-preview-close" data-preview-close aria-label="關閉原文視窗">✕</button>
    </div>
  </div>
  <div class="jpy5-preview-body" data-preview-body lang="ja"></div>`,e.append(n);let r=n.querySelector("[data-preview-body]"),s=n.querySelector("[data-preview-furigana]"),i=n.querySelector("[data-preview-close]"),l=null,y=0;function d(k){n.dataset.furigana=k?"show":"hide",s.setAttribute("aria-pressed",String(k))}s.addEventListener("click",()=>{d(n.dataset.furigana==="hide")},{signal:t});function v(){n.open&&n.close()}return i.addEventListener("click",v,{signal:t}),n.addEventListener("click",k=>{k.target===n&&v()},{signal:t}),n.addEventListener("close",()=>{let k=a.defaultView;k&&Math.abs(k.scrollY-y)>2&&k.scrollTo({top:y,behavior:"instant"}),l?.isConnected&&l.focus({preventScroll:!0}),l=null},{signal:t}),{dialog:n,setFurigana:d,open({paragraphsHtml:k,targetParagraphIndex:S=null,furigana:b=!0,trigger:j=null}={}){y=a.defaultView?.scrollY??0,l=j instanceof HTMLElement?j:a.activeElement instanceof HTMLElement?a.activeElement:null,d(b),r.innerHTML=k||"",r.querySelectorAll("[data-preview-paragraph]").forEach(W=>{let re=S!==null&&Number(W.dataset.previewParagraph)===Number(S);W.classList.toggle("is-evidence-target",re)}),n.open||n.showModal?.();let N=S!==null?r.querySelector(`[data-preview-paragraph="${S}"]`):null;N?N.scrollIntoView({block:"center",behavior:"instant"}):r.scrollTop=0,i.focus({preventScroll:!0})},close:v}}function Ta(e,t,a,n,r=[],{sharedAudio:s,shouldLoopSentence:i,onActiveChange:l}={}){let y=e.ownerDocument,d=s||y.createElement("audio"),v=new AbortController,k={signal:v.signal};s||(d.hidden=!0,d.preload="none",d.src=a,e.append(d));let S=y.createElement("p");S.className="paragraph-audio-status",S.setAttribute("role","status"),e.append(S);let b,j,T=[],N=[];function W(u){u.button.setAttribute("aria-pressed","false"),u.label&&(u.button.textContent=u.compact?"▶ 朗讀":"播放本段",u.button.setAttribute("aria-label",u.label))}function re(){clearTimeout(j);let u=b;return b=void 0,u&&W(u),u&&l?.(null),u}function B(){let u=re();!d.paused&&(u||!s)&&d.pause(),u&&(d.muted=u.muted)}function D(){if(b){if(b.pendingSeek!==null){if(d.readyState>=1){let u=b.pendingSeek;b.pendingSeek=null,b.seekingToTarget=!0;try{d.currentTime=u}catch{}}clearTimeout(j),j=setTimeout(D,25);return}if(b.seekingToTarget){let u=d.currentTime>=b.range.start-1.2&&d.currentTime<=b.range.end+.25;if(!d.seeking&&(u||Date.now()-b.startedAt>1200))b.seekingToTarget=!1,d.muted=b.muted;else{clearTimeout(j),j=setTimeout(D,25);return}}if(!d.seeking&&d.currentTime>=b.range.end-.018){if(!b.label&&i?.()){b.seekingToTarget=!0,b.startedAt=Date.now();try{d.currentTime=b.range.start}catch{}clearTimeout(j),j=setTimeout(D,25);return}B();return}!d.paused&&!d.seeking&&(d.muted=b.muted),clearTimeout(j),j=setTimeout(D,25)}}function oe(u){b===u&&(B(),S.textContent="暫時未能播放原聲，請再試。")}d.addEventListener("pause",()=>{d.paused&&b&&b.pendingSeek===null&&!b.seekingToTarget&&B()},k),d.addEventListener("ended",B,k),d.addEventListener("error",()=>{b&&oe(b)},k),d.addEventListener("timeupdate",()=>{b&&D()},k);let P=()=>{if(b){if(Number.isFinite(d.duration)&&b.range.end>d.duration+.5){oe(b);return}if(b.pendingSeek!==null&&d.readyState>=1){let u=b.pendingSeek;b.pendingSeek=null,b.seekingToTarget=!0,b.startedAt=Date.now();try{d.currentTime=u}catch{}}}};d.addEventListener("loadedmetadata",P,k),d.addEventListener("canplay",P,k),d.addEventListener("seeked",()=>{if(b){if(b.pendingSeek!==null){P();return}if(d.currentTime>=b.range.start-1.2&&d.currentTime<=b.range.end+.25)b.seekingToTarget=!1,d.muted=b.muted;else if(Date.now()-b.startedAt<1200)try{d.currentTime=b.range.start}catch{}else b.seekingToTarget=!1,d.muted=b.muted;D()}},k);function K(u){let{button:O,range:_}=u;if(b?.button===O&&u.label)return B();b&&W(b),clearTimeout(j);let R={...u,muted:b?.muted??d.muted,pendingSeek:_.start,seekingToTarget:!0,startedAt:Date.now()};if(b=R,S.textContent="",O.setAttribute("aria-pressed","true"),u.label&&(O.textContent=u.compact?"⏹ 停止":"停止播放",O.setAttribute("aria-label",u.stopLabel)),l?.(u),d.muted=!0,d.error&&d.load(),d.defaultPlaybackRate=n(),d.playbackRate=n(),d.readyState>=1)try{d.currentTime=_.start,R.pendingSeek=null}catch{}d.play().then(()=>{if(b===R){if(R.pendingSeek!==null&&d.readyState>=1){let x=R.pendingSeek;R.pendingSeek=null,R.seekingToTarget=!0,R.startedAt=Date.now();try{d.currentTime=x}catch{}}D()}}).catch(()=>oe(R))}for(let[u,O]of[...e.querySelectorAll("[data-block-id]")].entries()){let _=t.find(m=>m.id===O.dataset.blockId);if(!_)continue;let R=O.querySelector(".reader-block-actions"),x=!!R,q=y.createElement("button");q.className="paragraph-audio-button",q.type="button";let E={button:q,range:_,compact:x,index:u,label:`播放第 ${u+1} 段原聲`,stopLabel:`停止播放第 ${u+1} 段原聲`};W(E),q.addEventListener("click",()=>K(E),k),R?R.prepend(q):O.append(q),T.push(q)}let te=new Map(r.map(u=>[u.id,u]));for(let[u,O]of[...e.querySelectorAll("[data-sentence-id]")].entries()){let _=te.get(O.dataset.sentenceId);if(!_)continue;let R=()=>{O.getAttribute("role")==="button"&&K({button:O,range:_,sentenceIndex:u})};O.addEventListener("click",R,k),O.addEventListener("keydown",x=>{O.getAttribute("role")==="button"&&["Enter"," "].includes(x.key)&&(x.preventDefault(),R())},k),N.push(O)}return{stop:B,release(){let u=re();u&&(d.muted=u.muted)},dispose(){B(),v.abort(),S.remove(),T.forEach(u=>u.remove());for(let u of N)u.removeAttribute("role"),u.removeAttribute("aria-pressed"),u.removeAttribute("tabindex");s||d.remove()},showSentenceControls(u,{keepParagraphs:O=!1}={}){B(),S.textContent="",T.forEach(_=>{_.hidden=!O&&u&&N.length>0});for(let _ of N)u?(_.setAttribute("role","button"),_.setAttribute("aria-pressed","false"),_.tabIndex=0):(_.removeAttribute("role"),_.removeAttribute("aria-pressed"),_.removeAttribute("tabindex"))}}}var Er={original:"原文",translation:"繁中翻譯",questions:"閱讀問題",evidence:"原文找答案",vocabulary:"單字練習",exam:"模擬考試",wrong:"錯題重溫"},bi={original:"分段聆聽",evidence:"聽音找答案",wrong:"錯題重溫"},mi={...Er,questions:"課後練習"},Ar=new Set(["questions","evidence","vocabulary","exam","wrong"]),hi=Ar,vi=/^[ぁ-ゖゝゞー]+$/u,ki=new RegExp("\\p{Script=Han}","u"),lt=e=>typeof e=="string"&&e.trim().length>0,oa=e=>`第 ${e+1} 段`;function jr(e){if(!Array.isArray(e)||!e.length)return null;let t="";for(let a of e)if(typeof a=="string"&&a.length)t+=a;else if(typeof a?.text=="string"&&ki.test(a.text)&&!/\s/u.test(a.text)&&typeof a.reading=="string"&&vi.test(a.reading))t+=a.text;else return null;return t}function Tr(e){return e.id===void 0?["source",e.prompt,e.evidence]:["id",e.id]}function Mt(e,t){if(!lt(t)||e?.key!==t||!lt(e.title)||!lt(e.guide)||!Array.isArray(e.paragraphs)||e.paragraphs.length<2||e.paragraphs.length>64||!Array.isArray(e.questions)||e.questions.length<3||e.titleTokens!==void 0&&jr(e.titleTokens)!==e.title)return null;let a=new Set;for(let r of e.paragraphs){if(!lt(r?.ja)||!lt(r.zh)||r.tokens!==void 0&&jr(r.tokens)!==r.ja)return null;if(r.id!==void 0){if(!lt(r.id)||a.has(r.id))return null;a.add(r.id)}}let n=new Set;for(let r of e.questions){if(!lt(r?.prompt)||!Array.isArray(r.choices)||r.choices.length!==3||![...r.choices].every(lt)||new Set(r.choices.map(i=>i.trim())).size!==3||!Number.isInteger(r.answer)||r.answer<0||r.answer>=r.choices.length||!Number.isInteger(r.evidence)||r.evidence<0||r.evidence>=e.paragraphs.length||r.id!==void 0&&!lt(r.id))return null;let s=JSON.stringify(Tr(r));if(n.has(s))return null;n.add(s)}return e}function bn(e,t){return e?e.map(a=>typeof a=="string"?o(a):`<ruby>${o(a.text)}<rt>${o(a.reading)}</rt></ruby>`).join(""):o(t)}function $i(e,t,a,n,r){let i=`jp-study-reading-practice-v1:${lt(t)?`account:${encodeURIComponent(t)}`:"guest"}:${encodeURIComponent(a)}:${n?"listening":"reading"}${r?":official":""}`,l=new Map;return{read(y){if(l.has(y))return l.get(y);try{return JSON.parse(e?.getItem(`${i}:${y}`)??"null")}catch{return null}},write(y,d){try{if(!e){l.set(y,d);return}e.setItem(`${i}:${y}`,JSON.stringify(d)),l.delete(y)}catch{l.set(y,d)}}}}function wi(e){let t=new Map,a=e.paragraphs.map((n,r)=>({label:oa(r),value:n.id||JSON.stringify([n.ja,e.paragraphs.slice(0,r).filter(s=>s.ja===n.ja).length])}));for(let n of["questions","evidence"])for(let r of e.questions){let s=JSON.stringify([n,...Tr(r)]),i=n==="evidence"?a:r.choices.map(y=>({label:y,value:y})),l=i[n==="evidence"?r.evidence:r.answer];t.set(s,{id:s,kind:n,question:r,options:i,correct:l})}return t}function Si(e,t,a){if(!Array.isArray(e?.steps))return null;let n=[...new Set(e.steps.filter(l=>a.has(l)))];if(!n.length)return null;let r={};for(let l of n){let y=e.answers?.[l];t.get(l).options.some(d=>d.value===y)&&(r[l]=y)}let s=n.find(l=>!Object.hasOwn(r,l)),i=n.includes(e.current)?e.current:s??n.at(-1);return s&&n.indexOf(s)<n.indexOf(i)&&(i=s),{steps:n,answers:r,current:i,complete:!s&&e.complete===!0}}function xr(e,t){if(!Array.isArray(t))return[];let a=t.filter(r=>(lt(r?.kanji)||lt(r?.kana))&&lt(r.meaningZh)),n=a.filter(r=>[r.kanji,r.kana].some(s=>lt(s)&&e.paragraphs.some(i=>i.ja.includes(s))));return n.length?n:a}function Ct(e,t,a={}){if(!Mt(t,t?.key))return null;let{vocabulary:n=[],accountId:r,listening:s=!1,official:i=!1,jpy5Pilot:l=!1,onOpenSourcePreview:y,speak:d,onModeChange:v}=a,k=a.embedded&&i&&!s,S=s?bi:l?mi:Er,b=wi(t),j=s?[]:xr(t,n),T=e.ownerDocument.createElement("section"),N=new AbortController,W={signal:N.signal};T.className="reading-practice",T.dataset.readingPractice=t.key,T.dataset.practiceActivity=s?"listening":"reading",T.toggleAttribute("data-practice-embedded",k),T.toggleAttribute("data-jpy5-embedded",!!(k&&l));let re=i?"課本原文 · App 譯文及練習":s?"App 原創閱讀 · 合成朗讀聆聽練習":"App 原創閱讀";T.setAttribute("aria-label",re);let B=a.storage;if(B===void 0)try{B=e.ownerDocument.defaultView?.localStorage}catch{}let D=$i(B,r,t.key,s,i),oe=a.furigana??D.read("furigana")!==!1;T.dataset.furigana=oe?"show":"hide";let P=new Set([...b.values()].filter(g=>!s||g.kind==="evidence").map(g=>g.id)),K=l?hi:Ar,te=g=>Object.hasOwn(S,g)&&(!k||K.has(g)),u=te(a.mode)?a.mode:k?"questions":"original",O=0,_=!s,R=0,x=!1,q,E,m=`<div class="rp-modes" role="group" aria-label="${s?"聆聽練習模式":"閱讀練習模式"}">
    ${Object.entries(S).filter(([g])=>te(g)).map(([g,L])=>`<button type="button" data-practice-mode="${g}" aria-pressed="false">${L}</button>`).join("")}
  </div>`;T.innerHTML=`${k?m:`<header class="rp-header">
    <p class="rp-origin">${re}</p>
    <h3 data-practice-title></h3>
    <p class="rp-guide">${o(t.guide)}</p>
  </header>
  <div class="rp-toolbar">
    ${m}
    <label class="rp-toggle"><input type="checkbox" data-furigana-toggle${oe?" checked":""}> 顯示平假名</label>
  </div>`}
  <div class="rp-workspace" data-practice-workspace></div>
  <p class="rp-speech-status" role="status"></p>`,e.replaceChildren(T);let C=T.querySelector("[data-practice-title]"),$=T.querySelector(".rp-modes"),Se=T.querySelector("[data-practice-workspace]"),ce=T.querySelector(".rp-speech-status");function pe(){q?.(),q=void 0,ce.textContent=""}function Q(){if(pe(),typeof d=="function")try{let g=d(t.paragraphs[O].ja);if(g===!1){ce.textContent="這個瀏覽器暫時未能合成朗讀。";return}q=typeof g=="function"?g:()=>e.ownerDocument.defaultView?.speechSynthesis?.cancel(),ce.textContent=`已要求合成朗讀${oa(O)}。`}catch{ce.textContent="目前未能合成朗讀，請重試。"}}function Ce(){let g=D.read("mistakes");return new Set(Array.isArray(g)?g.filter(L=>P.has(L)):[])}function ve(g){let L=Ce();for(let H of g)E.answers[H]===b.get(H).correct.value?L.delete(H):L.add(H);D.write("mistakes",[...L])}function He(){let g=u==="wrong"?Ce():null,L=u==="exam"?"questions":u,H=[...b.values()].filter(le=>g?g.has(le.id):le.kind===L).map(le=>le.id);return H.length?{steps:H,answers:{},current:H[0],complete:!1}:null}function ue(){D.write(u,E)}function ae({translation:g=!1,withPlayback:L=!1,evidenceTask:H,answered:le}={}){return`<ol class="rp-paragraphs">${t.paragraphs.map(($e,de)=>{let Te=oa(de),Le=bn($e.tokens,$e.ja);if(H){let Y=le&&de===H.question.evidence,V=le&&!Y&&E.answers[H.id]===H.options[de].value;return`<li><button type="button" class="rp-evidence-option" data-practice-answer-option="${de}"${le?' aria-disabled="true"':""}${Y?" data-correct":""}${V?" data-incorrect":""}>
          <span class="rp-paragraph-label">${Te}${Y?" · 正確段落":V?" · 你選的段落":""}</span>
          <span lang="ja">${Le}</span>
        </button></li>`}return`<li${!s&&!i?` data-reading-position="practice-p${de+1}"`:""}${L?` data-practice-paragraph="${de}"${de===O?" data-selected":""}`:""}>
        <span class="rp-paragraph-label">${Te}</span>
        ${g?`<p lang="zh-Hant">${o($e.zh)}</p>`:""}
        ${!g||a.bilingualTranslation?`<p lang="ja">${Le}</p>`:""}
      </li>`}).join("")}</ol>`}function Ee(){return'<button type="button" class="rp-jump" data-practice-action="show-task">返回練習</button>'}function qe(g=null){return`<button type="button" class="rp-jump" data-practice-action="show-source"${Number.isInteger(g)?` data-evidence-paragraph="${g}"`:""}>查看原文</button>`}function Me(g,L,H){return l&&k&&!L?`<div class="rp-assessment rp-assessment-compact">${g}</div>`:`<div class="rp-assessment">
      ${g}
      <section class="rp-panel rp-source">
        <div class="rp-panel-heading"><h4 tabindex="-1">${l&&L?"點擊答案所在的段落":"原文"}</h4>${y?"":Ee()}</div>
        ${ae({evidenceTask:L,answered:H})}
        ${y?"":`<div class="rp-source-end">${Ee()}</div>`}
      </section>
    </div>`}function G(){return`<div class="rp-playback">
      <label>朗讀段落 <select data-practice-select>${t.paragraphs.map((g,L)=>`<option value="${L}"${O===L?" selected":""}>${oa(L)}</option>`).join("")}</select></label>
      <button type="button" class="rp-primary" data-practice-action="play"${typeof d=="function"?"":" disabled"}>合成朗讀</button>
      <button type="button" data-practice-action="stop"${typeof d=="function"?"":" disabled"}>停止朗讀</button>
      ${s?Re():""}
    </div>`}function Re(){return`<button type="button" data-practice-action="transcript" aria-expanded="${_}">${_?"隱藏原文":"顯示原文"}</button>`}function be(){return`<section class="rp-panel">
      <h4 tabindex="-1">${S[u]}</h4>
      ${u==="translation"?ae({translation:!0}):`${i||a.hideSpeech?"":G()}
        ${_?ae({withPlayback:!0}):'<p class="rp-muted">選擇一段聆聽，可以隨時顯示原文核對。</p>'}`}
    </section>`}function Pe(){let g=j[R];return`<section class="rp-panel">
      <div class="rp-panel-heading"><h4 tabindex="-1">單字練習</h4>${k?qe():""}</div>
      ${g?`
        <p class="rp-muted" aria-live="polite">第 ${R+1} 張，共 ${j.length} 張</p>
        <button type="button" class="rp-flashcard" data-practice-action="flip" aria-pressed="${x}">
          <b lang="ja">${o(g.kanji||g.kana)}</b>
          ${x&&g.kanji&&g.kana&&g.kana!==g.kanji?`<span lang="ja">${o(g.kana)}</span>`:""}
          ${x?`<span>${o(g.meaningZh)}</span>`:""}
          <small>${x?"翻回單字":"翻卡顯示意思"}</small>
        </button>
        <div class="rp-actions">
          <button type="button" data-practice-action="card-previous"${R===0?" disabled":""}>上一張</button>
          <button type="button" data-practice-action="card-next"${R+1===j.length?" disabled":""}>下一張</button>
        </div>`:'<p class="rp-muted">這課暫時未有單字可供練習。</p>'}
    </section>`}function Ne(g){let L=g.question.evidence,H=t.paragraphs[L];return`<figure class="rp-evidence"><figcaption>依據 · ${oa(L)}</figcaption>
      ${_?`<blockquote><p lang="ja">${bn(H.tokens,H.ja)}</p>${s||k?"":`<p>${o(H.zh)}</p>`}</blockquote>`:""}
    </figure>`}function A(){let g=E.steps.filter(L=>E.answers[L]===b.get(L).correct.value).length;return`<section class="rp-panel">
      <div class="rp-panel-heading"><h4 tabindex="-1">${S[u]}結果</h4>${k?qe():""}</div>
      <p class="rp-score">答對 <strong>${g}</strong> / ${E.steps.length} 題</p>
      <div class="rp-actions">
        <button type="button" class="rp-primary" data-practice-action="restart"${u==="wrong"&&!Ce().size?" disabled":""}>${u==="wrong"?"再練未答對的題目":"再做一次"}</button>
        ${u!=="wrong"&&Ce().size?'<button type="button" data-practice-action="wrong">重溫錯題</button>':""}
        ${s?Re():""}
      </div>
      <ol class="rp-results">${E.steps.map(L=>{let H=b.get(L),le=E.answers[L]===H.correct.value,$e=H.options.find(de=>de.value===E.answers[L]);return`<li><details><summary>${le?"答對":"答錯"} · ${o(H.question.prompt)}</summary>
          ${le?"":`<p>你的答案 · ${o($e?.label)}</p>`}
          <p>正確答案 · ${o(H.correct.label)}</p>${k&&H.kind==="evidence"?`<p>${o(H.question.choices[H.question.answer])}</p>`:""}${Ne(H)}</details></li>`}).join("")}</ol>
    </section>`}function w(){if(!E||E.complete){let Y=E?A():`<section class="rp-panel">
        <div class="rp-panel-heading"><h4 tabindex="-1">${S[u]}</h4>${k?qe():""}</div>
        ${u==="exam"?`<p>共 ${t.questions.length} 題，完成後查看答案和原文依據。</p><button type="button" class="rp-primary" data-practice-action="restart">開始模擬考試</button>`:'<p class="rp-muted">暫時未有錯題。完成練習後，可以在這裏重做答錯的題目。</p>'}
      </section>`;return k?Me(Y):Y}let g=b.get(E.current),L=E.steps.indexOf(g.id),H=Object.hasOwn(E.answers,g.id)&&u!=="exam",le=E.answers[g.id]===g.correct.value,$e=g.kind==="evidence"?s?"聽完各段後，選出有答案的一段。":"從原文選出有答案的一段。":"",de=k&&g.kind==="evidence",Te=`<section class="rp-panel rp-question">
      <div class="rp-panel-heading"><h4 tabindex="-1">${S[u]}</h4>${k?qe(H?g.question.evidence:null):""}</div>
      <p class="rp-muted">第 ${L+1} 題，共 ${E.steps.length} 題</p>
      ${de?`<p class="rp-paragraph-prompt">${o(g.question.prompt)}</p>`:""}
      ${$e?`<p class="rp-muted">${$e}</p>`:""}
      ${de?"":`<form data-practice-answer>
        <fieldset${H?" disabled":""}>
          <legend>${o(g.question.prompt)}</legend>
          ${g.options.map((Y,V)=>`<label class="rp-choice"${H&&Y.value===g.correct.value?" data-correct":""}>
            <input type="radio" required name="answer" value="${V}"${H&&E.answers[g.id]===Y.value?" checked":""}>
            <span>${o(Y.label)}</span></label>`).join("")}
        </fieldset>
        ${H?"":`<button type="submit" class="rp-primary">${u==="exam"&&L+1===E.steps.length?"交卷":"確定答案"}</button>`}
      </form>`}
      ${H?`<div class="rp-feedback" data-correct="${le}"><h5 tabindex="-1">${le?"答對了":"答錯了"} · ${o(g.correct.label)}</h5>
        ${de?`<p>${o(g.question.choices[g.question.answer])}</p>`:Ne(g)}
        <div class="rp-actions"><button type="button" class="rp-primary" data-practice-action="next">${L+1===E.steps.length?"查看結果":"下一題"}</button>
        ${de?'<button type="button" data-practice-action="show-evidence">查看正確段落</button>':""}</div></div>`:""}
    </section>`;if(k)return Me(Te,de?g:void 0,H);let Le=s?`<section class="rp-panel rp-source"><h4>聆聽原文</h4>${G()}${_?ae({withPlayback:!0}):""}</section>`:`<details class="rp-panel rp-source"${u==="evidence"||u==="exam"||g.kind==="evidence"?" open":""}>
        <summary>查看原文</summary>${ae()}</details>`;return`<div class="rp-assessment">${s?Le+Te:Te+Le}</div>`}function p(){if(!k)return;let g=e.ownerDocument.defaultView;function L(){if($.scrollWidth<=$.clientWidth)return;let H=$.querySelector('[aria-pressed="true"]'),le=$.getBoundingClientRect(),$e=H.getBoundingClientRect(),de=Number.parseFloat(g.getComputedStyle($).paddingInlineStart);$e.left<le.left+de?$.scrollLeft+=Math.floor($e.left-le.left-de):$e.right>le.right-de&&($.scrollLeft+=Math.ceil($e.right-le.right+de))}$.clientWidth?L():g.requestAnimationFrame(L)}function h(g){T.dataset.practiceActiveMode=u,C&&(C.lang=_?"ja":"",C.innerHTML=_?bn(t.titleTokens,t.title):"聆聽練習");for(let L of $.querySelectorAll("[data-practice-mode]"))L.setAttribute("aria-pressed",String(L.dataset.practiceMode===u));u==="original"||u==="translation"?Se.innerHTML=be():u==="vocabulary"?Se.innerHTML=k?Me(Pe()):Pe():Se.innerHTML=w(),g&&Se.querySelector(g)?.focus()}function Z(g,L){if(!te(g))return;let H=u!==g;if(pe(),u=g,["questions","evidence","exam","wrong"].includes(u)){let le=u==="exam"?"questions":u,$e=u==="wrong"?P:new Set([...b.values()].filter(de=>de.kind===le).map(de=>de.id));if(E=Si(D.read(u),b,$e),!E&&u!=="exam"&&(E=He()),u==="exam"&&E){let de=E.steps.find(Te=>!Object.hasOwn(E.answers,Te));de?E.current=de:E.complete=!0}if(u==="wrong"&&E?.complete){let de=Ce();de.size&&!E.steps.some(Te=>de.has(Te))&&(E=He())}}h(L),p(),H&&v?.(u)}function ye(){let g=u==="exam"?E.steps.find(L=>!Object.hasOwn(E.answers,L)):E.steps[E.steps.indexOf(E.current)+1];g?E.current=g:E.complete=!0,ue(),h("h4[tabindex]")}function ke(g){if(!E||E.complete)return;let L=b.get(E.current),H=L.options[g];!H||Object.hasOwn(E.answers,L.id)||(E.answers[L.id]=H.value,u==="exam"?(E.steps.every(le=>Object.hasOwn(E.answers,le))&&ve(E.steps),ye()):(ve([L.id]),ue(),h("h5")))}return T.addEventListener("change",g=>{if(g.target.matches("[data-furigana-toggle]"))T.dataset.furigana=g.target.checked?"show":"hide",D.write("furigana",g.target.checked);else if(g.target.matches("[data-practice-select]")){pe(),O=Number(g.target.value);for(let L of T.querySelectorAll("[data-practice-paragraph]"))L.toggleAttribute("data-selected",Number(L.dataset.practiceParagraph)===O)}},W),T.addEventListener("click",g=>{let L=g.target.closest("button");L?.hasAttribute("data-practice-answer-option")&&L.getAttribute("aria-disabled")!=="true"&&ke(Number(L.dataset.practiceAnswerOption));let H=L?.dataset.practiceMode;H&&H!==u&&Z(H,k?void 0:"h4[tabindex]");let le=L?.dataset.practiceAction;if(le==="play"&&Q(),le==="stop"&&pe(),le==="transcript"){let de=Se.querySelector("input:checked:not(:disabled)")?.value,Te=[...Se.querySelectorAll(".rp-results details")].map(Le=>Le.open);_=!_,h('[data-practice-action="transcript"]');for(let Le of Se.querySelectorAll('input[type="radio"]:not(:disabled)'))Le.checked=Le.value===de;Se.querySelectorAll(".rp-results details").forEach((Le,Y)=>{Le.open=Te[Y]})}if(le==="flip"&&(x=!x,h('[data-practice-action="flip"]')),(le==="card-previous"||le==="card-next")&&(R+=le==="card-next"?1:-1,x=!1,h('[data-practice-action="flip"]')),le==="wrong"&&Z("wrong","h4[tabindex]"),le==="restart"&&(E=He(),ue(),h("h4[tabindex]")),le==="next"&&ye(),y&&(le==="show-source"||le==="show-evidence")){let de=E&&!E.complete?b.get(E.current):null,Te=L?.hasAttribute("data-evidence-paragraph")?Number(L.dataset.evidenceParagraph):null,Le=le==="show-evidence"&&de?de.question.evidence:Te;y({targetParagraphIndex:Le,trigger:L});return}let $e={"show-source":".rp-source h4","show-task":".rp-assessment > :first-child h4","show-evidence":".rp-evidence-option[data-correct]"}[le];if($e){let de=Se.querySelector($e);de?.focus({preventScroll:!0}),de?.scrollIntoView({block:"start"})}},W),T.addEventListener("submit",g=>{if(!g.target.matches("[data-practice-answer]"))return;g.preventDefault();let L=g.target.querySelector("input:checked");L&&ke(Number(L.value))},W),Z(u),{stop:pe,dispose(){pe(),N.abort(),T.remove()},openMode:g=>{g===u?p():Z(g)},setFurigana:g=>{T.dataset.furigana=g?"show":"hide"},setVocabulary(g){s||(j=xr(t,g),R=0,x=!1,u==="vocabulary"&&h())}}}function La(e,t,a){if(!e)return"";let[,n,r]=/^y(\d)-intermediate-1-l(\d{2})$/.exec(e);return`<a href="${we(e,"reading")}">${t}<small>第 ${n} 學年 · ${o(a)} · 第 ${Number(r)} 課</small></a>`}function Lr({title:e,titleTokens:t}){return t?.length?t.map(a=>typeof a=="string"?o(a):`<ruby>${o(a.text)}<rt>${o(xt(a.reading))}</rt></ruby>`).join(""):o(e)}function Ir(e,t,a){let n=e.querySelector("#intermediate-reader-entry");if(n?.dataset.lessonKey===t.key)return n.dataset.view=a,n;n&&Ia(n);let{key:r,year:s,course:i,lesson:l,title:y,pages:d,recording:v,previousKey:k,nextKey:S}=t,b=It(r),j=e.ownerDocument.createElement("section");return j.id="intermediate-reader-entry",j.dataset.lessonKey=r,j.dataset.view=a,j.dataset.readerModeState="original",j.dataset.companionTab="practice",b?(j.dataset.jpy5Pilot="true",j.className="jpy5-pilot-shell",j.innerHTML=`${Ut(t,"reading")}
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
        <h1 class="official-reader-title" lang="ja" tabindex="-1">${Lr(t)}</h1>
        <div class="jpy5-aids" data-reader-mode-controls role="group" aria-label="閱讀輔助開關">
          <button type="button" data-reader-furigana aria-pressed="true" disabled>假名</button>
          <button type="button" data-reader-translation aria-pressed="false" disabled>全文翻譯</button>
          <button type="button" data-reader-sentences aria-pressed="false" disabled>逐句點讀</button>
        </div>
      </div>
      <p class="intermediate-reader-status" data-audio-loading role="status">正在載入課文…</p>
      <button type="button" class="jpy5-secondary-btn" data-reader-retry hidden>重新載入課文</button>
      <button type="button" class="jpy5-primary-btn" data-reader-sign-in hidden>用 Google 登入</button>
      <article id="intermediate-reading-text" class="reader-body" lang="ja" aria-label="${o(y)}" hidden></article>
    </div>

    <aside class="jpy5-reading-companion" aria-label="閱讀練習">
      <div id="intermediate-reading-practice" data-intermediate-practice hidden></div>
    </aside>
  </div>

  <footer data-reader-only class="jpy5-bottom-footer">
    <details class="jpy5-source-remarks">
      <summary>資料來源與離線副本</summary>
      <p>大家的日本語 ${o(i)}，第 ${l} 課，印刷第 ${d.map(T=>T.printedPage).join("、")} 頁。${v?.url?"課本原聲由天天日文提供。":""}</p>
      <div data-intermediate-source></div>
    </details>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${La(k,"← 上一課",i)}${La(S,"下一課 →",i)}
    </nav>
  </footer>

  <div id="intermediate-audio-entry" class="intermediate-audio-dock jpy5-audio-dock"${v?.url?"":" hidden"}>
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
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">${Ea}<span>句</span></button>
    </div>
    <p data-audio-status role="status"></p>
  </div>`,e.querySelector("#lesson-route-content").before(j),j):(j.innerHTML=`<header class="intermediate-header" data-reader-only>
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${nt(s,r)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="intermediate-lesson-menu">
            <span>第 ${l} 課 · ${o(y)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="intermediate-lesson-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${s} 學年 · ${o(i)}</p>
            ${pt.map(T=>`<a href="${we(T.key,"reading")}"${T.key===r?' aria-current="page"':""}>
              <span>第 ${T.lesson} 課 · ${o(T.title)}</span>${T.key===r?"<small>目前</small>":""}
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
      ${Object.entries(Qe).map(([T,N])=>`<a href="${we(r,T)}"${T==="reading"?' aria-current="page"':""}>${N}</a>`).join("")}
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
        <h1 class="official-reader-title" lang="ja" tabindex="-1">${Lr(t)}</h1>
      </div>
      <div class="intermediate-quick-pills" data-reader-mode-controls role="group" aria-label="閱讀輔助開關">
        <button type="button" data-reader-furigana aria-pressed="true" disabled>假名</button>
        <button type="button" data-reader-translation aria-pressed="false" disabled>全文翻譯</button>
        <button type="button" data-reader-sentences aria-pressed="false" disabled>逐句點讀</button>
      </div>
      <p class="intermediate-reader-status" data-audio-loading role="status">正在載入課文…</p>
      <button type="button" data-reader-retry hidden>重新載入課文</button>
      <button type="button" class="course-primary" data-reader-sign-in hidden>用 Google 登入</button>
      <article id="intermediate-reading-text" class="reader-body" lang="ja" aria-label="${o(y)}" hidden></article>
      <div class="intermediate-next-cta" data-reader-next-cta hidden>
        <p>讀完課文了嗎？試試課後理解練習鞏固記憶。</p>
        <button type="button" class="course-primary" data-reader-go-practice>完成閱讀 → 開始課後練習</button>
      </div>
      <details class="intermediate-source-features">
        <summary>資料來源與離線副本</summary>
        <p>大家的日本語 ${o(i)}，第 ${l} 課，印刷第 ${d.map(T=>T.printedPage).join("、")} 頁。${v?.url?"課本原聲由天天日文提供。":""}</p>
        <div data-intermediate-source></div>
      </details>
      <nav class="lesson-neighbours" aria-label="按教材次序轉課">
        ${La(k,"← 上一課",i)}${La(S,"下一課 →",i)}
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

  <div id="intermediate-audio-entry" class="intermediate-audio-dock"${v?.url?"":" hidden"}>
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
  </div>`,e.querySelector("#lesson-route-content").before(j),j)}function qr(e,t,a="metadata"){let n=e.querySelector("#intermediate-audio-entry"),r=n.querySelector("[data-audio-status]"),s=n.querySelector("audio");return s||(s=n.ownerDocument.createElement("audio"),s.controls=!0,s.setAttribute("aria-label","課本原聲"),s.textContent="此瀏覽器未支援音訊播放。",s.onerror=()=>{r.textContent="暫時播唔到原聲，請檢查連線後重試。"},s.onplaying=()=>{r.textContent=""},n.querySelector(".intermediate-player").append(s)),s.preload=a,t&&s.getAttribute("src")!==t&&(r.textContent="",s.setAttribute("src",t)),s}function Ia(e){let t=e.querySelector("audio");t&&(t.pause(),t.onerror=null,t.onplaying=null,t.removeAttribute("src"),t.load()),e.remove()}async function Mr(e,t){let a=new AbortController,n=()=>a.abort();t?.aborted&&n(),t?.addEventListener("abort",n,{once:!0});let r=setTimeout(n,12e3);try{let s=await fetch(e,{cache:"no-cache",mode:"cors",credentials:"omit",signal:a.signal});return s.ok?await s.json():null}finally{clearTimeout(r),t?.removeEventListener("abort",n)}}var ji=new Set(["questions","wrong"]),xi=new Set(["questions","wrong","evidence","vocabulary","exam"]),Cr="jp-study-intermediate-reader-text-size-v1",Rr="jp-study-intermediate-reader-shadowing-v1";function Pr(e,t){try{return localStorage.getItem(e)??localStorage.getItem(t)}catch{return null}}function mn(e,t,a){if(!e?.translations||!Array.isArray(e.questions))return null;let n=t.flatMap(({study:r,blocks:s})=>s.map((i,l)=>{let y=r?.blocks[l],d=i.speaker?`${i.speaker}：`:"",v=y?[...d?[...y.speakerTokens||[i.speaker],"："]:[],...y.sentences.flatMap(k=>k.tokens)].map(k=>typeof k=="string"?k:{...k,reading:xt(k.reading)}):void 0;return{id:i.id,ja:d+i.text,zh:e.translations[i.id],tokens:v}}));return Mt({key:a.key,title:e.title,titleTokens:e.titleTokens,guide:e.guide,paragraphs:n,questions:e.questions.map((r,s)=>({...r,id:`textbook-reading-${s+1}`,evidence:n.findIndex(i=>i.id===r.evidence)}))},a.key)}function Ei(e,t){if(e?.version!==1)return null;let a=Array.isArray(e.pages)?e.pages:[e];if(a.length!==t.pages.length)return null;let n=[];for(let[r,s]of t.pages.entries()){let i=a[r],l=Ht(i?.reader,s);if(!l)return null;let y=Vt(i.study,s,l);n.push({...s,blocks:l,study:y})}return{pages:n,activities:e}}function Ai(e,t,a,n){let r=c=>e.querySelector(c),s=r("#intermediate-audio-entry"),i=r(".reader-body"),l=r("[data-intermediate-practice]"),y=r(".intermediate-reader-status"),d=r("[data-reader-retry]"),v=r("[data-reader-sign-in]"),k=r("[data-reader-display]"),S=r("[data-reader-display-group]"),b=r("[data-reader-display-settings]"),j=r("[data-reader-theme]"),T=r("[data-lesson-picker]"),N=r("[data-lesson-picker-group]"),W=r("[data-lesson-picker-menu]"),re=r("[data-reader-translation]"),B=r("[data-reader-furigana]"),D=r("[data-reader-sentences]"),oe=[...e.querySelectorAll("[data-reader-mode]")],P=[...e.querySelectorAll("[data-companion-tab]")],K=r("[data-intermediate-bilingual]"),te=r("[data-reader-next-cta]"),u=r("[data-reader-go-practice]"),O=r("[data-dock-play]"),_=r("[data-dock-label]"),R=r("[data-dock-time]"),x=r("[data-dock-track]"),q=r("[data-dock-fill]"),E=r("[data-dock-speed]"),m=r("[data-dock-loop]"),C=r("[data-intermediate-controls]"),$=r(".intermediate-content"),Se=r("[data-reader-smaller]"),ce=r("[data-reader-larger]"),pe=It(t.key),Q=r("[data-reader-more]"),Ce=[...e.querySelectorAll("[data-jpy5-practice-mode]")],ve=window.matchMedia("(min-width: 960px)"),He=new AbortController,ue=(c,M,ee)=>c?.addEventListener(M,ee,{signal:He.signal}),ae=!a.local&&!t.publicReader,Ee=Zt,qe=[.25,.5,.75,1,1.25,1.5,1.75,2],Me=a.getAccountId(),G,Re=!1,be,Pe,Ne=[],A=new Set,w=!1,p="practice",h,Z,ye,ke,g,L="original",H,le="questions",$e=0,de=!1,Te=!1,Le,Y=Pr(Rr,"jp-study-lesson5-shadowing-v1")!=="off",V=Number(Pr(Cr,"jp-study-lesson5-text-size-v1")),fe=V>=.95&&V<=1.9?V:1.15,_e=pe?Sr(e,He.signal):null,I=pe?qt(e,{signal:He.signal,initialSize:fe,onSizeChange:c=>{fe=c}}):null;function F(){return G?.paragraphs?.length?G.paragraphs.map((c,M)=>{let ee=Array.isArray(c.tokens)?c.tokens.map(ge=>typeof ge=="string"?o(ge):`<ruby>${o(ge.text)}<rt>${o(ge.reading)}</rt></ruby>`).join(""):o(c.ja);return`<article class="jpy5-preview-paragraph" data-preview-paragraph="${M}">
        <span class="jpy5-preview-num">${Ee[M]||`第 ${M+1} 段`}</span>
        <p lang="ja">${ee}</p>
      </article>`}).join(""):""}function he(){if(pe){for(let c of Ce)c.setAttribute("aria-pressed",String(c.dataset.jpy5PracticeMode===le));Q&&Q.classList.toggle("is-active",L==="practice")}}function ie(c){if(!Number.isFinite(c)||c<0)return"0:00";let M=Math.floor(c/60),ee=Math.floor(c%60).toString().padStart(2,"0");return`${M}:${ee}`}function J(c){if(!c)return;let M=Number.isFinite(c.duration)&&c.duration>0?c.duration:t.recording?.duration||0,ee=Number.isFinite(c.currentTime)?c.currentTime:0,ge=M>0?Math.min(100,Math.max(0,ee/M*100)):0;if(O&&(O.textContent=c.paused?"▶":"⏸"),R&&(R.textContent=`${ie(ee)} / ${ie(M)}`),q&&(q.style.width=`${ge}%`),x&&x.setAttribute("aria-valuenow",String(Math.round(ge))),E){let Ae=Number(c.playbackRate||1);qe.includes(Ae)&&(E.value=String(Ae))}}function ne(){if(!j)return;let c=document.documentElement.dataset.theme==="dark";j.textContent=c?"切換紙張模式":"切換夜間模式"}function je(){return t.recording?.url?(Z??(Z=(async()=>{let c=a.local&&await a.getAudio(t,He.signal).catch(()=>null);if(He.signal.aborted)return null;let M=c?.source,ee=M||t.recording.url,ge=qr(e,ee,a.local&&!M?"none":"metadata");a.applyRate(s,ge),h=ge;for(let Ae of["play","pause","ended","timeupdate","loadedmetadata","ratechange"])ue(ge,Ae,()=>J(ge));return J(ge),{audio:ge,matchesRecording:!M||!!c?.matchesRecording}})().catch(()=>null)),Z):null}function se(c){k?.setAttribute("aria-expanded",String(c)),b&&(b.hidden=!c),c&&ne()}function Oe(c){T?.setAttribute("aria-expanded",String(c)),W&&(W.hidden=!c)}function xe(){G&&(be?be.openMode(le):be=Ct(l,G,{official:!0,embedded:!0,jpy5Pilot:pe,mode:le,vocabulary:a.getVocabulary(t.key),accountId:Me,furigana:B.getAttribute("aria-pressed")==="true",onOpenSourcePreview:pe?({targetParagraphIndex:c,trigger:M})=>{_e?.open({paragraphsHtml:F(),targetParagraphIndex:c,furigana:B.getAttribute("aria-pressed")==="true",trigger:M})}:void 0,onModeChange:c=>{le=c,he()}}),he())}function Ke(c){p=c==="bilingual"?"bilingual":"practice",e.dataset.companionTab=p;for(let Ae of P)Ae.setAttribute("aria-selected",String(Ae.dataset.companionTab===p));let M=ve.matches,ee=Re&&!!G&&(M?p==="practice":L==="practice"),ge=Re&&M&&p==="bilingual";l.hidden=!ee,K&&(K.hidden=!ge),ee&&xe()}function Ve(c){let M=c==="practice"&&!!G,ee=ve.matches;L=M?"practice":"original",e.dataset.readerModeState=L,i.hidden=!Re||!ee&&M,te&&(te.hidden=!Re||!G||ee||M);for(let ge of oe)ge.setAttribute("aria-pressed",String(ge.dataset.readerMode===L));k&&(k.disabled=!Re),he(),!M&&!ee&&be?.stop(),M&&!ee&&(Pe?.stop(),p="practice"),Ke(p)}function U(){re.setAttribute("aria-pressed",String(de&&!re.disabled));for(let c of Ne){let M=de||A.has(c.blockId);c.line.hidden=!M,c.peekBtn&&c.peekBtn.setAttribute("aria-pressed",String(M))}}function ze(c){de=c,c||A.clear(),U()}function Fe(){let c=C.getBoundingClientRect().bottom,M=[...i.querySelectorAll(".reader-block > p:not(.reader-translation)")].find(ge=>ge.getBoundingClientRect().bottom>c),ee=M?.getBoundingClientRect().top;if(ze(!de),M){let ge=M.getBoundingClientRect().top-ee;ge&&window.scrollBy({top:ge,behavior:"instant"})}}function Ie(c){if(pe){I?.setSize(fe+c,!!c);return}if(fe=Math.min(1.9,Math.max(.95,Math.round((fe+c)*100)/100)),e.style.setProperty("--intermediate-text-size",`${fe}rem`),Se.disabled=fe<=.95,ce.disabled=fe>=1.9,c)try{localStorage.setItem(Cr,String(fe))}catch{}}function Xe(c){if(se(!1),I?.closeMenus(),c===L)return;if(pe&&!ve.matches){L==="original"&&c==="practice"&&($e=window.scrollY),Ve(c),c==="original"?window.scrollTo({top:$e,behavior:"instant"}):$.getBoundingClientRect().top<0&&$.scrollIntoView({block:"start"});return}let M=$.getBoundingClientRect().top<C.getBoundingClientRect().bottom-1;Ve(c),M&&$.scrollIntoView({block:"start"})}function it({pages:c,activities:M},ee){let ge=c.flatMap(Ye=>Ye.blocks);G=mn(M,c,t);let Ae=c.some(Ye=>Ye.study)||!!r(".official-reader-title rt");if(Ae){let Ye=c.flatMap(et=>et.study?.blocks||et.blocks);xa(e,{blocks:Ye},{toggle:B,signal:ee,onFuriganaChange:et=>{be?.setFurigana(et),_e?.setFurigana(et)}})}else ja(e,ge);let Ge=[...i.querySelectorAll("[data-block-id]")],Ue=0;for(let Ye of c)Ge[Ue].dataset.readingPosition=`p-${Ye.page}`,Ue+=Ye.blocks.length;if(A.clear(),Ne=Ge.flatMap((Ye,et)=>{let Je=Ye.dataset.blockId,ft=document.createElement("div");ft.className="reader-block-head";let aa=document.createElement("span");aa.className="reader-block-badge",aa.textContent=Ee[et]||`第 ${et+1} 段`;let Wa=document.createElement("div");Wa.className="reader-block-actions",ft.append(aa,Wa),Ye.prepend(ft);let $a=M?.translations?.[Je];if(typeof $a!="string"||!$a.trim())return[];let Tt=document.createElement("button");Tt.type="button",Tt.className="paragraph-peek-button",Tt.textContent="譯",Tt.setAttribute("aria-pressed","false"),Tt.setAttribute("aria-label",`顯示或隱藏第 ${et+1} 段繁中翻譯`),ue(Tt,"click",()=>{if(de){de=!1;for(let sr of Ne)sr.blockId!==Je&&A.add(sr.blockId)}else A.has(Je)?A.delete(Je):A.add(Je);U()}),Wa.append(Tt);let na=document.createElement("p");return na.className="reader-translation",na.lang="zh-Hant",na.textContent=$a,Ye.append(na),[{blockId:Je,index:et,text:$a,line:na,peekBtn:Tt}]}),K)if(K.replaceChildren(),Ne.length)for(let Ye of Ne){let et=document.createElement("article");et.className="bilingual-card";let Je=document.createElement("h3");Je.textContent=`第 ${Ee[Ye.index]||Ye.index+1} 段翻譯`;let ft=document.createElement("p");ft.lang="zh-Hant",ft.textContent=Ye.text,et.append(Je,ft),K.append(et)}else{let Ye=document.createElement("p");Ye.className="bilingual-empty",Ye.textContent="本課暫未提供逐段繁體中文翻譯。",K.append(Ye)}Re=!0;for(let Ye of oe)Ye.disabled=Ye.dataset.readerMode==="practice"&&!G;re.disabled=!Ne.length,B.disabled=!Ae,Ie(0),ze(de),Ve(H?"practice":L),y.textContent="",d.hidden=!0}async function tt(c,M){let ee=t.recording?.paragraphAudio,ge=c.flatMap(Je=>Je.blocks),Ae=c.every(Je=>Je.study)&&{blocks:c.flatMap(Je=>Je.study.blocks)},Ge=c.flatMap(Je=>Je.ranges||[]),[Ue,Ye,et]=await Promise.all([je(),ee?gn(ge,ee.ranges,ee.textHash).catch(()=>[]):[],ee&&Ae?$r(ee,Ae).catch(()=>[]):[]]);M.aborted||!Ue?.matchesRecording||!Ye.length&&!et.length&&!Ge.length||(Pe=Ta(i,Ye.length?Ye:Ge,"",a.getRate,et,{sharedAudio:Ue.audio,shouldLoopSentence:()=>w,onActiveChange:Je=>{if(!_)return;let ft=pe?"課本原聲":"課本原聲 · 點擊句子或播放全文";Je?Je.label?_.textContent=`正在朗讀第 ${Ee[Je.index]||Je.index+1} 段`:_.textContent=`逐句點讀 · 第 ${(Je.sentenceIndex??0)+1} 句${w?"（重播中）":""}`:_.textContent=ft}}),D.disabled=!et.length,D.setAttribute("aria-pressed",String(Y&&!!et.length)),Pe.showSentenceControls(Y,{keepParagraphs:!0}))}function St(){if(ye)return ye;let c=new AbortController;ke=c;let{signal:M}=c,ee=n;return n=void 0,ee&&M.addEventListener("abort",ee.cancel,{once:!0}),y.textContent="正在載入課文…",d.hidden=!0,v.hidden=!0,ye=(async()=>{try{if(ae&&!Me){y.textContent=a.signIn?"用你的 Google 帳戶登入即可閱讀全文。":"網站文字版需連線並登入。",v.hidden=!a.signIn;return}let Ae=!a.local&&t.publicReader?Ei(await(ee?.promise||Mr(t.publicReader,M)),t):await a.loadReader?.(t,M);if(M.aborted)return;let Ge=Ae?.pages?.filter(Ue=>Ue.blocks?.length);if(!Ge?.length){if(ae){y.textContent="目前登入嘅帳戶未有本課文字版。";return}throw new Error("Missing reader")}it({pages:Ge,activities:Ae.activities},M),await tt(Ge,M).catch(()=>{})}catch{if(M.aborted)return;y.textContent="暫時未能載入課文，請重試。",d.hidden=!1,ye=void 0}finally{ee&&M.removeEventListener("abort",ee.cancel)}})(),ye}function X(){se(!1),Oe(!1),I?.closeMenus(),_e?.close(),Pe?.stop(),s.querySelector("audio")?.pause(),be?.stop()}function me(){be?.dispose(),l.replaceChildren(),be=void 0}function De(){let c=a.getAccountId();if(c!==Me){if(Me=c,se(!1),me(),ae){ke?.abort(),ye=void 0,Pe?.dispose(),Pe=void 0,G=void 0,Ne=[],Re=!1,i.replaceChildren();for(let M of[...oe,B,D,re])M.disabled=!0;D.setAttribute("aria-pressed","false")}Ve(L),e.dataset.view==="reading"&&ae&&St()}}ue(d,"click",()=>void St()),ue(v,"click",async()=>{v.disabled=!0;let c=Me;try{await a.signIn()}catch(M){!He.signal.aborted&&c===Me&&(y.textContent=M.message)}finally{v.disabled=!1}});for(let c of oe)ue(c,"click",()=>Xe(c.dataset.readerMode));for(let c of Ce)ue(c,"click",()=>{le=c.dataset.jpy5PracticeMode||"questions",Q&&(Q.open=!1),xe(),ve.matches?(he(),l.scrollIntoView({block:"nearest"})):Xe("practice")});for(let c of P)ue(c,"click",()=>Ke(c.dataset.companionTab));if(ue(u,"click",()=>Xe("practice")),pe||(ue(k,"click",()=>{Oe(!1),se(b.hidden)}),ue(T,"click",()=>{se(!1),Oe(W.hidden)}),ue(j,"click",()=>{document.getElementById("theme-toggle")?.click(),ne()})),ue(re,"click",Fe),ue(ve,"change",()=>{Re&&Ve(L)}),ue(O,"click",async()=>{let M=(await je())?.audio||h;M&&(Pe?.release?.(),M.paused?M.play().catch(()=>{}):M.pause())}),ue(E,"change",async()=>{let M=(await je())?.audio||h;if(!M)return;let ee=Number(E.value)||1;M.defaultPlaybackRate=ee,M.playbackRate=ee;for(let Ae of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])Ae in M&&(M[Ae]=!0);let ge=s.querySelector(".narration-rate select");ge&&(ge.value=String(ee),ge.dispatchEvent(new Event("change"))),J(M)}),ue(m,"click",()=>{w=!w,m.setAttribute("aria-pressed",String(w))}),ue(x,"click",async c=>{let ee=(await je())?.audio||h;if(!ee)return;Pe?.release?.();let ge=Number.isFinite(ee.duration)&&ee.duration>0?ee.duration:t.recording?.duration||0;if(!ge)return;let Ae=x.getBoundingClientRect(),Ge=Math.min(1,Math.max(0,(c.clientX-Ae.left)/Ae.width));ee.currentTime=Ge*ge,J(ee)}),!pe){let c=function(M){b&&!b.hidden&&!S.contains(M.target)&&se(!1),W&&!W.hidden&&!N.contains(M.target)&&Oe(!1)};ue(document,"click",c),ue(document,"focusin",c),ue(document,"keydown",M=>{M.key==="Escape"&&(b&&!b.hidden?(M.preventDefault(),se(!1),k.focus({preventScroll:!0})):W&&!W.hidden&&(M.preventDefault(),Oe(!1),T.focus({preventScroll:!0})))}),ue(Se,"click",()=>Ie(-.15)),ue(ce,"click",()=>Ie(.15))}return ue(D,"click",()=>{Y=!Y;try{localStorage.setItem(Rr,Y?"on":"off")}catch{}D.setAttribute("aria-pressed",String(Y)),Pe?.showSentenceControls(Y,{keepParagraphs:!0})}),{root:e,metadata:t,stop:X,refreshAccount:De,show(c){let M=e.dataset.view!==c.module;return(M||g!==location.hash)&&(se(!1),Oe(!1)),M&&(Pe?.stop(),be?.stop()),e.dataset.view=c.module,c.module==="listening"?je():(Te||(Te=!0,Le=a.mountSourceDetails?.(r("[data-intermediate-source]"),t)),je(),(M||g!==location.hash)&&(H=(pe?xi:ji).has(c.mode)?c.mode:void 0,H&&(le=H),ze(c.mode==="translation"),Ve(H?"practice":"original")),g=location.hash,St())},updateVocabulary(){let c=a.getVocabulary(t.key);be?.setVocabulary(c)},dispose(){X(),He.abort(),ke?.abort(),n?.cancel(),me(),Pe?.dispose(),Le?.(),Ia(e)}}}function zr({local:e,loadReader:t,getAudio:a,applyRate:n,getRate:r,getAccountId:s,signIn:i,mountSourceDetails:l}){let y=document.querySelector("#lesson-view"),d=window.intermediateReaderStartup?.claim(),v,k=!1,S=()=>[],b,j={local:e,loadReader:t,getAudio:a,applyRate:n,getRate:r,getAccountId:s,signIn:i,mountSourceDetails:l,getVocabulary:re=>S(re),getReading:re=>b?.(re)};function T(re){let B=kt(re)&&ot(re.key);if(v&&v.metadata!==B&&(v.dispose(),v=void 0),d&&d.key!==B?.key&&(d.cancel(),d=void 0),!B){let D=y.querySelector("#intermediate-reader-entry");D&&Ia(D);return}if(!v){let D=Ir(y,B,re.module);v=Ai(D,B,j,d),d=void 0}return v.show(re)}function N(){if(k)return;let re=yt(location.hash),B=kt(re),D=!!y.querySelector("#intermediate-reader-entry");T(re),!(!B&&!D)&&(y.classList.toggle("active",!!B),document.querySelector("#courses-view").classList.toggle("active",!B),B||delete document.documentElement.dataset.intermediateFirstPaint)}let W=()=>v?.refreshAccount();return window.addEventListener("jp-study-account-changed",W),window.addEventListener("hashchange",N),window.addEventListener("pagehide",()=>{!k&&!e&&v&&!v.metadata.publicReader?(v.dispose(),v=void 0):v?.stop()}),window.addEventListener("pageshow",re=>{re.persisted&&N()}),N(),{get root(){return v?.root||null},get documentTitle(){return v?.root.querySelector("h1")},show:T,stop:()=>v?.stop(),refreshAccount:W,useCourse({vocabulary:re,getReading:B,loadReader:D}){k=!0,window.removeEventListener("hashchange",N),S=typeof re=="function"?re:()=>re||[],b=B,D&&(j.loadReader=D),v?.updateVocabulary()}}}var Nr=Object.freeze({"y1-beginner-1-l01":{v:31,g:7,s:"名詞 1の名詞 2"},"y1-beginner-1-l02":{v:48,g:6,s:"はい、そうです。 いいえ、そうじゃありません。 / いいえ、違います"},"y1-beginner-1-l03":{v:44,g:4,s:"ここ/そこ/あそこ"},"y1-beginner-1-l04":{v:53,g:6,s:"名詞句 ＶＳ 動詞句"},"y1-beginner-1-l05":{v:60,g:7,s:"[場所]へ行きます/来ます/帰ります"},"y1-beginner-1-l06":{v:51,g:7,s:"[目的語]をＶます"},"y1-beginner-1-l07":{v:45,g:5,s:"[道具]でＶます"},"y1-beginner-1-l08":{v:56,g:7,s:"形容詞文"},"y1-beginner-1-l09":{v:54,g:6,s:"Ｎが好きです/嫌いです"},"y1-beginner-1-l10":{v:47,g:6,s:"[場所]にＮがあります/います"},"y1-beginner-1-l11":{v:61,g:5,s:"Ｎが/を[助数詞]Ｖ"},"y1-beginner-1-l12":{v:49,g:4,s:"形容詞文と名詞文の過去時制"},"y1-beginner-1-l13":{v:31,g:5,s:"Ｎが欲しいです"},"y1-beginner-1-l14":{v:45,g:5,s:"動詞の分類"},"y1-beginner-1-l15":{v:22,g:4,s:"Ｖいます"},"y1-beginner-1-l16":{v:51,g:6,s:"Ｖ1、Ｖ2、それから、～"},"y1-beginner-1-l17":{v:35,g:5,s:"動詞の｢ない形｣"},"y1-beginner-1-l18":{v:27,g:6,s:"動詞の｢辞書形｣"},"y1-beginner-1-l19":{v:24,g:4,s:"動詞の｢た形｣"},"y1-beginner-1-l20":{v:22,g:1,s:"丁寧形 ＶＳ 普通形"},"y2-beginner-1-l21":{v:50,g:4,s:"普通形＋と思います"},"y2-beginner-1-l22":{v:30,g:4,s:"名詞修飾"},"y2-beginner-1-l23":{v:25,g:4,s:"～とき、～"},"y2-beginner-1-l24":{v:18,g:2,s:"授受動詞：物の授受"},"y2-beginner-1-l25":{v:15,g:3,s:"～ら、～"},"y2-beginner-2-l26":{v:46,g:3,s:"～んです"},"y2-beginner-2-l27":{v:44,g:6,s:"可能動詞の作り方"},"y2-beginner-2-l28":{v:53,g:3,s:"Ｖ1ながらＶ2"},"y2-beginner-2-l29":{v:48,g:5,s:"自動詞 ＶＳ 他動詞"},"y2-beginner-2-l30":{v:48,g:4,s:"Ｖあります"},"y2-beginner-2-l31":{v:39,g:6,s:"動詞の｢意向形｣"},"y2-beginner-2-l32":{v:55,g:6,s:"Ｖ／Ｖない＋ほうがいいです"},"y2-beginner-2-l33":{v:50,g:6,s:"動詞の｢命令形｣と｢禁止形｣"},"y2-beginner-2-l34":{v:50,g:4,s:"Ｖ1／Ｎの＋とおりに、Ｖ2"},"y2-beginner-2-l35":{v:49,g:5,s:"｢条件形｣の作り方"},"y2-beginner-2-l36":{v:39,g:5,s:"Ｖ1／Ｖ1ない＋ように、Ｖ2"},"y2-beginner-2-l37":{v:60,g:5,s:"受身動詞"},"y2-beginner-2-l38":{v:57,g:2,s:"名詞化的｢の｣"},"y2-beginner-2-l39":{v:48,g:3,s:"～て、～"},"y2-beginner-2-l40":{v:61,g:5,s:"～か、～"},"y3-beginner-2-l41":{v:58,g:4,s:"授受動詞：物の授受"},"y3-beginner-2-l42":{v:53,g:3,s:"～ために、Ｖ2"},"y3-beginner-2-l43":{v:25,g:3,s:"～そうです"},"y3-beginner-2-l44":{v:43,g:4,s:"～すぎます"},"y3-beginner-2-l45":{v:28,g:2,s:"～場合は、～"},"y3-beginner-2-l46":{v:32,g:3,s:"～ところです"},"y3-beginner-2-l47":{v:34,g:3,s:"～そうです"},"y3-beginner-2-l48":{v:22,g:4,s:"使役動詞"},"y3-beginner-2-l49":{v:34,g:5,s:"敬語"},"y3-beginner-2-l50":{v:33,g:2,s:"｢謙譲語 I｣"},"y3-intermediate-1-l01":{v:98,g:9,s:"畳"},"y3-intermediate-1-l02":{v:78,g:6,s:"外来語"},"y3-intermediate-1-l03":{v:78,g:6,s:"時間よ、止まれ！"},"y3-intermediate-1-l04":{v:93,g:10,s:"電話嫌い"}});var _r="jp-study-y13-vocab-view-v1",Ti=Object.freeze({"y3-intermediate-1-l01":"畳","y3-intermediate-1-l02":"外来語","y3-intermediate-1-l03":"時間よ、止まれ！","y3-intermediate-1-l04":"電話嫌い"}),Li=Object.freeze({"y3-intermediate-1-l01":{key:"y3-intermediate-1-l01",year:3,course:"中級 I",lesson:1,title:"畳",previousKey:"y3-beginner-2-l50",nextKey:"y3-intermediate-1-l02",listening:{title:"お願いがあるんですが",titleTokens:["お",{text:"願",reading:"ねが"},"いがあるんですが"],goal:"理由を言って頼む、もう一度頼む、お礼を言う",url:"https://ttrw.jp/static/sound/sound202406111718092665.mp3",trackLabel:"MP3 1",publicListening:"https://japanese-study-sync-readers.web.app/lesson-01-listening.json"}},"y3-intermediate-1-l02":{key:"y3-intermediate-1-l02",year:3,course:"中級 I",lesson:2,title:"外来語",previousKey:"y3-intermediate-1-l01",nextKey:"y3-intermediate-1-l03",listening:{title:"何のことですか",titleTokens:[{text:"何",reading:"なん"},"のことですか"],goal:"わからないことばの意味を質問する、対処法を確かめる",url:"https://ttrw.jp/static/sound/sound202406111718098329.mp3",trackLabel:"MP3 5",publicListening:"https://japanese-study-sync-readers.web.app/lesson-02-listening.json"}},"y3-intermediate-1-l03":{key:"y3-intermediate-1-l03",year:3,course:"中級 I",lesson:3,title:"時間よ、止まれ！",previousKey:"y3-intermediate-1-l02",nextKey:"y3-intermediate-1-l04",listening:{title:"遅れそうなんです",titleTokens:[{text:"遅",reading:"おく"},"れそうなんです"],goal:"遅れる理由を伝えて謝る、約束の日の変更を頼む",url:"https://ttrw.jp/static/sound/sound202406111718099240.mp3",trackLabel:"MP3 10",publicListening:"https://japanese-study-sync-readers.web.app/lesson-03-listening.json"}},"y3-intermediate-1-l04":{key:"y3-intermediate-1-l04",year:3,course:"中級 I",lesson:4,title:"電話嫌い",previousKey:"y3-intermediate-1-l03",nextKey:"y4-intermediate-1-l05",listening:{title:"伝言、お願いできますか",titleTokens:[{text:"伝言",reading:"でんごん"},"、お",{text:"願",reading:"ねが"},"いできますか"],goal:"電話で伝言を頼む・確認する、留守番電話にメッセージを入れる",url:"https://ttrw.jp/static/sound/sound202406121718175638.mp3",trackLabel:"MP3 14",publicListening:"https://japanese-study-sync-readers.web.app/lesson-04-listening.json"}}}),Kr=e=>Li[e]||null,Ii=e=>{let t=/^y[23]-beginner-[12]-l(2[1-9]|3[0-9]|4[0-9]|50)$/.exec(e||"");return t?`https://japanese-study-sync-readers.web.app/lesson-${t[1]}-dialogue.json`:""};function Hr(e,t){return Array.isArray(e)?e.map(a=>typeof a=="string"?o(a):a&&typeof a=="object"&&typeof a.text=="string"?!t||!a.reading?o(a.text):`<ruby>${o(a.text)}<rt>${o(a.reading)}</rt></ruby>`:"").join(""):""}function qi(e){return Array.isArray(e)?e.map(t=>typeof t=="string"?t:t?.text||"").join("").replace(/\s+/g,""):""}var hn='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',da=e=>!!(e&&e.schoolYear>=1&&e.schoolYear<=3),mt=e=>!!e?.book?.startsWith("中級");function ca(e){return e&&(Ti[e.key]||ot(e.key)?.title)||""}function kn(e,t){if(!e)return"";let a=ca(e),n=`${e.book} 第 ${e.lesson} 課${a?`・${a}`:""}`;return t&&e.schoolYear!==t.schoolYear?`第 ${e.schoolYear} 學年 · ${n}`:n}function Yr(e){return mt(e)?Object.entries(Qe):[["vocabulary","生字"],["grammar","文法"],["listening","會話"],["exercises","練習"]]}function Mi(){try{let e=localStorage.getItem(_r);if(e==="cards"||e==="list")return e}catch{}return"list"}function Ci(e){try{localStorage.setItem(_r,e)}catch{}}function Gt(e){return String(e||"").replace(/[\s\u3000・、。,.()（）「」『』\[\]]/g,"").trim()}function Br(e){let t=String(e||"").trim(),a=t.match(/^[｛{][^｝}]+[｝}]\s*[＋+]\s*(.+?)[。．]?$/);if(a&&a[1]){let n=a[1].trim();if(n.length>=1&&n.length<=18)return{shortTitle:/^[～〜…・]/.test(n)?n:`～${n}`,formation:t}}return{shortTitle:t,formation:""}}function Or(e,t){let a=String(e||"").trim(),n=String(t||"").trim();if(!a)return{lead:n,detail:""};if(!n)return{lead:a,detail:""};let r=Gt(a),s=Gt(n);return s===r||s.startsWith(r)?{lead:n,detail:""}:r.startsWith(s)?{lead:a,detail:""}:{lead:a,detail:n}}function Dr(e){if(Array.isArray(e.subpatterns)&&e.subpatterns.length)for(let t of e.subpatterns){if(Array.isArray(t.examples)&&t.examples.length)return{example:t.examples[0],fromSubpattern:!0};if(Array.isArray(t.children)){for(let a of t.children)if(Array.isArray(a.examples)&&a.examples.length)return{example:a.examples[0],fromSubpattern:!0}}}return Array.isArray(e.examples)&&e.examples.length?{example:e.examples[0],fromSubpattern:!1}:null}function la(e,t=!1){if(!e)return"";if(typeof e=="string")return`<div class="y13-example"><p class="y13-example-ja" lang="ja">${o(e)}</p></div>`;let a=e.ja||e.text||"",n=e.zh||e.meaningZh||"";return`<div class="y13-example">
    ${a?`<p class="y13-example-ja" lang="ja">${o(a)}</p>`:""}
    ${n?`<p class="y13-example-zh"${t?" hidden":""}>${o(n)}</p>`:""}
  </div>`}function vn(e){return e?typeof e=="string"?`<div class="y13-note-box"><p>${o(e)}</p></div>`:Array.isArray(e)&&e.length?`<div class="y13-note-box"><ul>${e.map(t=>`<li>${typeof t=="string"?o(t):ct(t)}</li>`).join("")}</ul></div>`:typeof e=="object"?`<div class="y13-note-box">${ct(e)}</div>`:"":""}function Vr(e,{depth:t=0,openByDefault:a=!1,hideZh:n=!1}={}){let r=[];e.number&&r.push(e.number),e.pattern?r.push(e.pattern):e.title&&r.push(e.title);let s=r.join(" ").trim()||"用法細項",i=Array.isArray(e.examples)?e.examples:[],l=Array.isArray(e.children)?e.children:[],y=l.length>0,d=i.length,v=`
    ${e.explanationZh?`<p class="y13-sub-explain">${o(e.explanationZh)}</p>`:""}
    ${e.meaningZh&&e.meaningZh!==e.explanationZh?`<p class="y13-sub-explain">${o(e.meaningZh)}</p>`:""}
    ${e.notes?vn(e.notes):""}
    ${e.table?`<div class="y13-sub-extra">${ct(e.table)}</div>`:""}
    ${i.length?`<div class="y13-example-list">${i.map(k=>la(k,n)).join("")}</div>`:""}
    ${y?`<div class="y13-sub-children">${l.map(k=>Vr(k,{depth:t+1,openByDefault:!0,hideZh:n})).join("")}</div>`:""}
  `;return t>0?`<div class="y13-child-group">
      <h4 class="y13-child-title" lang="ja">${o(s)}</h4>
      ${v}
    </div>`:`<details class="y13-subpattern"${a?" open":""}>
    <summary>
      <span class="y13-sub-heading" lang="ja">${o(s)}</span>
      ${d?`<span class="y13-sub-count">${d} 例句</span>`:y?`<span class="y13-sub-count">${l.length} 細項</span>`:""}
    </summary>
    <div class="y13-sub-body">${v}</div>
  </details>`}function ua(e,t,a,{title:n}={}){let r=(t||[]).filter(d=>d.schoolYear===e.schoolYear),s=[...new Set(r.map(d=>d.book))],i=n||ca(e),l=Yr(e),y=d=>a==="reading"&&!mt(d)?"listening":a;return`<header class="y13-study-header" data-y13-header>
    <div class="y13-header-top">
      <a class="y13-back-course" href="${nt(e.schoolYear,e.key)}">← 課程</a>
      <details class="y13-lesson-picker" data-jpy5-disclosure>
        <summary aria-label="第 ${e.schoolYear} 學年 ${o(e.book)} 第 ${e.lesson} 課，切換課次">
          <span class="y13-picker-text">
            <span class="y13-picker-meta">第 ${e.schoolYear} 學年 · ${o(e.book)}</span>
            <span class="y13-picker-lesson">第 ${e.lesson} 課${i?`<span lang="ja">・${o(i)}</span>`:""}</span>
          </span>
        </summary>
        <nav class="jpy5-popover y13-lesson-menu" aria-label="切換課次">
          <a class="jpy5-hub-link" href="${nt(e.schoolYear,e.key)}">第 ${e.schoolYear} 學年課程目錄</a>
          ${s.map(d=>{let v=r.filter(k=>k.book===d);return`<p class="y13-menu-book">${o(d)}</p>
              ${v.map(k=>{let S=ca(k);return`<a href="${we(k.key,y(k))}"${k.key===e.key?' aria-current="page"':""}>
                  <span>第 ${k.lesson} 課</span>
                  ${S?`<span lang="ja">${o(S)}</span>`:`<span class="y13-menu-book-sub">${o(k.book)}</span>`}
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
      <div class="y13-primary-tabs" data-tab-count="${l.length}">
        ${l.map(([d,v])=>`<a href="${we(e.key,d)}"${d===a?' class="active" aria-current="page"':""}>${v}</a>`).join("")}
      </div>
    </nav>
  </header>`}function $n(e,{signal:t,onOpenTools:a,onSizeChange:n}={}){return qt(e,{signal:t,initialSize:Bt(1.15),onOpenTools:a,onSizeChange:n})}function qa(e,t,a,n){let r=(s,i)=>{if(!s)return"";let l=n==="reading"&&!mt(s)?"listening":n;return`<a class="y13-neighbour-link" href="${we(s.key,l)}">
      <span class="y13-neighbour-dir">${i}</span>
      <span class="y13-neighbour-title">${o(kn(s,e))}</span>
    </a>`};return!t&&!a?"":`<nav class="y13-neighbours" aria-label="按教材次序轉課">
    ${r(t,"← 上一課")}
    ${r(a,"下一課 →")}
  </nav>`}function Fr(e,t){let a=[...new Set(e.map(i=>i.source?.filename).filter(Boolean))],n=[...new Set(e.map(i=>i.source?.page).filter(i=>i!=null&&i!==""))],r=t?sa(t):"unverified",s=t?wa(t):"未核對";return!a.length&&!t?.evidence?"":`<details class="y13-source-disclosure">
    <summary>資料來源與核對狀態</summary>
    <div class="y13-source-body">
      <p><span class="y13-status-pill status-${r}">${o(s)}</span></p>
      ${a.length?`<p>教材檔案：${o(a.join("、"))}${n.length?`（第 ${o(n.join(", "))} 頁）`:""}</p>`:""}
      ${t?.evidence?`<p>${o(t.evidence)}</p>`:""}
    </div>
  </details>`}function Zr(e,{lesson:t,catalog:a,previousLesson:n,nextLesson:r,type:s,records:i=[],references:l=[],itemId:y=null,openReview:d,openTools:v,savePosition:k,speak:S,startLessonExercises:b,mountListening:j}){let T=new AbortController,{signal:N}=T,W=t.modules[s],re=e.ownerDocument.createElement("section");re.id="y13-study-entry",re.tabIndex=-1,re.dataset.y13Study="true",re.dataset.lessonKey=t.key,re.dataset.module=s,re.innerHTML=`${ua(t,a,s)}
    <div class="y13-main">
      <div class="y13-prose" data-y13-body></div>
      <div class="y13-prose y13-bottom-block" data-y13-bottom></div>
    </div>`,e.replaceChildren(re),$n(re,{signal:N,onOpenTools:v});let B=re.querySelector("[data-y13-body]"),D=re.querySelector("[data-y13-bottom]"),oe=re;if(s==="vocabulary"){let P=y?"list":Mi(),K="",te=0,u=!1,O=()=>{let _=K.trim().toLowerCase(),R=_?i.filter(E=>String(E.kanji||"").toLowerCase().includes(_)||String(E.kana||"").toLowerCase().includes(_)||String(E.meaningZh||"").toLowerCase().includes(_)||String(E.category||"").toLowerCase().includes(_)):i,x=`<div class="y13-segmented" role="tablist" aria-label="生字檢視方式">
        <button type="button" role="tab" data-vocab-view="cards" aria-selected="${P==="cards"}">生字卡</button>
        <button type="button" role="tab" data-vocab-view="list" aria-selected="${P==="list"}">詞表與搜尋</button>
      </div>`;if(P==="list"){let E=R.length?`<ul class="y13-vocab-list">${R.map(m=>{let C=!!(m.kanji&&m.kanji.trim()),$=C?m.kanji:m.kana||"",Se=!!(C&&m.kana&&Gt(m.kanji)!==Gt(m.kana)),ce=!!(m.notes||Array.isArray(m.examples)&&m.examples.length||m.supplementary);return`<li class="y13-vocab-row" id="source-${o(m.id)}" tabindex="-1">
                <div class="y13-vocab-main">
                  <div class="y13-vocab-head">
                    <span class="y13-vocab-term" lang="ja">${o($)}</span>
                    ${Se?`<span class="y13-vocab-kana" lang="ja">${o(m.kana)}</span>`:""}
                  </div>
                  <p class="y13-vocab-meaning">${o(m.meaningZh||"")}</p>
                  ${ce?`<details class="y13-vocab-more">
                    <summary>補充</summary>
                    <div class="y13-vocab-more-body">
                      ${m.category?`<p class="y13-meta-line">分類：${o(m.category)}</p>`:""}
                      ${m.notes?vn(m.notes):""}
                      ${Array.isArray(m.examples)&&m.examples.length?`<div class="y13-example-list">${m.examples.map(pe=>la(pe,!1)).join("")}</div>`:""}
                      ${m.supplementary?`<div class="y13-sub-extra">${ct(Object.fromEntries(Object.entries(m.supplementary).filter(([pe])=>pe!=="contentSource")))}</div>`:""}
                      ${m.sourceText?`<p class="y13-source-raw">教材原文：${o(m.sourceText)}</p>`:""}
                    </div>
                  </details>`:""}
                </div>
                <div class="y13-vocab-actions">
                  ${S?`<button type="button" class="y13-icon-btn" data-speak="${o(m.kana||$)}" aria-label="朗讀 ${o($)}" title="朗讀">${hn}</button>`:""}
                  <button type="button" class="y13-mini-btn" data-material-review="${o(m.id)}">溫習</button>
                </div>
              </li>`}).join("")}</ul>`:'<p class="y13-empty">找不到符合搜尋條件的生字。</p>';B.innerHTML=`${x}
          <div class="y13-search-bar">
            <input type="search" data-vocab-search value="${o(K)}" placeholder="搜尋假名、漢字或中文（共 ${i.length} 詞）" aria-label="搜尋本課生字">
            ${K?'<button type="button" class="y13-clear-btn" data-vocab-clear aria-label="清除搜尋">清除</button>':""}
          </div>
          ${E}`}else{let E=i.length,m=i[te]||null,C=!!(m?.kanji&&m.kanji.trim()),$=m?C?m.kanji:m.kana||"":"",Se=!!(m&&C&&m.kana&&Gt(m.kanji)!==Gt(m.kana));B.innerHTML=`${x}
          ${m?`<div class="y13-card-stage">
            <div class="y13-card-meta">
              <span>${te+1} / ${E}</span>
              ${m.category?`<span>${o(m.category)}</span>`:""}
            </div>
            <div class="y13-flashcard${u?" is-flipped":""}" data-vocab-card role="button" tabindex="0" aria-label="點擊翻面查看意思">
              ${S?`<button type="button" class="y13-card-speak" data-speak="${o(m.kana||$)}" aria-label="朗讀 ${o($)}">${hn}</button>`:""}
              <div class="y13-card-front">
                <p class="y13-card-word" lang="ja">${o($)}</p>
                ${u?"":'<p class="y13-card-hint">點擊卡片顯示讀音與中文</p>'}
              </div>
              ${u?`<div class="y13-card-back">
                ${Se?`<p class="y13-card-reading" lang="ja">${o(m.kana)}</p>`:""}
                <p class="y13-card-meaning">${o(m.meaningZh||"")}</p>
              </div>`:""}
            </div>
            <div class="y13-card-controls">
              <button type="button" data-card-prev ${te<=0?"disabled":""}>上一張</button>
              <button type="button" class="y13-primary-btn" data-card-flip>${u?"隱藏答案":"顯示答案"}</button>
              <button type="button" data-card-next ${te>=E-1?"disabled":""}>下一張</button>
            </div>
            <div class="y13-card-footer-actions">
              <button type="button" class="y13-secondary-btn" data-material-review="${o(m.id)}">溫習這張卡</button>
              <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
            </div>
          </div>`:'<p class="y13-empty">本課暫無生字卡片。</p>'}`}B.querySelector("[data-vocab-search]")?.addEventListener("input",E=>{K=E.target.value;let m=E.target.selectionStart;O();let C=B.querySelector("[data-vocab-search]");C&&(C.focus(),typeof m=="number"&&C.setSelectionRange(m,m))})};if(B.addEventListener("click",_=>{let R=_.target.closest("[data-vocab-view]");if(R){let E=R.dataset.vocabView;E&&E!==P&&(P=E,Ci(P),O());return}if(_.target.closest("[data-vocab-clear]")){K="",O();return}let x=_.target.closest("[data-speak]");if(x){_.stopPropagation(),S?.(x.dataset.speak);return}let q=_.target.closest("[data-material-review]");if(q){_.stopPropagation(),k?.(),d(t,"vocabulary",q.dataset.materialReview);return}if(_.target.closest("[data-open-lesson-cards]")){k?.(),d(t,"vocabulary");return}if(_.target.closest("[data-card-prev]")){te>0&&(te-=1,u=!1,O());return}if(_.target.closest("[data-card-next]")){te<i.length-1&&(te+=1,u=!1,O());return}(_.target.closest("[data-card-flip]")||_.target.closest("[data-vocab-card]"))&&(u=!u,O())},{signal:N}),B.addEventListener("keydown",_=>{(_.key==="Enter"||_.key===" ")&&_.target.closest("[data-vocab-card]")&&(_.preventDefault(),u=!u,O())},{signal:N}),O(),D.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
        ${t.modules.exercises?.available?`<a class="y13-link-btn" href="${we(t.key,"exercises")}">用五題重溫這課 →</a>`:""}
      </div>
      ${Fr(i,W)}
      ${qa(t,n,r,"vocabulary")}`,D.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{k?.(),d(t,"vocabulary")},{signal:N}),y){let _=re.querySelector(`#source-${CSS.escape(y)}`);_?(_.classList.add("is-highlighted"),oe=_):B.insertAdjacentHTML("afterbegin",'<p class="y13-notice" role="status" data-missing-source>這課暫未找到指定項目，可查看下方教材。</p>')}}else if(s==="grammar"){let P="notes",K=!1,te=0,u=!1,O=sa(W),_=()=>{let R=`<div class="y13-segmented" role="tablist" aria-label="文法檢視方式">
        <button type="button" role="tab" data-grammar-view="notes" aria-selected="${P==="notes"}">文法筆記</button>
        <button type="button" role="tab" data-grammar-view="cards" aria-selected="${P==="cards"}">記憶卡</button>
      </div>`;if(P==="notes"){let x=`<div class="y13-grammar-toolbar">
          <div class="y13-grammar-meta">
            <span class="y13-count-label">共 ${i.length} 項句型</span>
            ${O!=="verified"?`<span class="y13-status-pill status-${O}">${o(wa(W))}</span>`:""}
          </div>
          <button type="button" class="y13-toggle-pill" data-toggle-zh aria-pressed="${K}">${K?"顯示例句翻譯":"隱藏例句翻譯"}</button>
        </div>`,q=i.map((m,C)=>{let{shortTitle:$,formation:Se}=Br(m.pattern),{lead:ce,detail:pe}=Or(m.meaningZh,m.explanationZh),Q=Dr(m),Ce=Array.isArray(m.subpatterns)&&m.subpatterns.length>0,ve=!Ce&&Array.isArray(m.examples)?m.examples.slice(1):[],He=Ce&&m.subpatterns.some(ae=>Array.isArray(ae.children)&&ae.children.length),ue=["table","comparison","transformations","reference","sections","content"].filter(ae=>m[ae]?.length||m[ae]&&typeof m[ae]=="object");return`<article class="y13-grammar-card" id="source-${o(m.id)}" tabindex="-1">
            <div class="y13-grammar-head">
              <span class="y13-grammar-num">${String(C+1).padStart(2,"0")}</span>
              <h2 class="y13-grammar-title" lang="ja">${o($)}</h2>
            </div>
            ${Se?`<div class="y13-formation" lang="ja">${o(Se)}</div>`:""}
            ${ce?`<p class="y13-grammar-explain">${o(ce)}</p>`:""}
            ${pe?`<p class="y13-grammar-explain y13-grammar-explain-sub">${o(pe)}</p>`:""}
            ${Q?`<div class="y13-lead-example">${la(Q.example,K)}</div>`:""}
            ${m.notes?vn(m.notes):""}
            ${Ce?`<div class="y13-subpattern-list">
              ${m.subpatterns.map((ae,Ee)=>Vr(ae,{depth:0,openByDefault:He&&Ee===0,hideZh:K})).join("")}
            </div>`:""}
            ${ve.length?`<details class="y13-subpattern">
              <summary><span class="y13-sub-heading">更多例句</span><span class="y13-sub-count">${ve.length} 句</span></summary>
              <div class="y13-sub-body"><div class="y13-example-list">${ve.map(ae=>la(ae,K)).join("")}</div></div>
            </details>`:""}
            ${ue.length?`<details class="y13-subpattern">
              <summary><span class="y13-sub-heading">補充表格與比較</span></summary>
              <div class="y13-sub-body">${ue.map(ae=>`<div class="y13-sub-extra">${ct(m[ae])}</div>`).join("")}</div>
            </details>`:""}
            ${m.supplementary?`<details class="y13-subpattern">
              <summary><span class="y13-sub-heading">補充說明</span></summary>
              <div class="y13-sub-body">${ct(Object.fromEntries(Object.entries(m.supplementary).filter(([ae])=>ae!=="contentSource")))}</div>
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
          </article>`}).join(""),E=l.length?`<section class="y13-references lesson-references">
              <details class="y13-source-disclosure">
                <summary>學校補充資料（${l.length}）</summary>
                <div class="y13-source-body">${l.map(m=>`<article class="y13-ref-item" id="source-${o(m.id)}" tabindex="-1">
                  <h3>${o(m.title||m.category||"補充資料")}</h3>
                  ${m.explanationZh?`<p>${o(m.explanationZh)}</p>`:""}
                  ${ct(m.table||m.sections||m.content)}
                </article>`).join("")}</div>
              </details>
            </section>`:'<div class="lesson-references"></div>';B.innerHTML=`${R}${x}<div class="y13-grammar-list">${q}</div>${E}`}else{let x=i.length,q=i[te]||null,E=q?Br(q.pattern):{shortTitle:"",formation:""},{lead:m}=q?Or(q.meaningZh,q.explanationZh):{lead:""},C=q?Dr(q)?.example:null;B.innerHTML=`${R}
          ${q?`<div class="y13-card-stage">
            <div class="y13-card-meta">
              <span>${te+1} / ${x}</span>
              <span>文法記憶卡</span>
            </div>
            <div class="y13-flashcard y13-flashcard-grammar${u?" is-flipped":""}" data-grammar-card role="button" tabindex="0" aria-label="點擊翻面查看解說">
              <div class="y13-card-front">
                <p class="y13-card-word y13-card-pattern" lang="ja">${o(E.shortTitle)}</p>
                ${E.formation?`<p class="y13-card-formation" lang="ja">${o(E.formation)}</p>`:""}
                ${u?"":'<p class="y13-card-hint">點擊卡片顯示解說與例句</p>'}
              </div>
              ${u?`<div class="y13-card-back">
                ${m?`<p class="y13-card-meaning">${o(m)}</p>`:""}
                ${C?la(C,!1):""}
              </div>`:""}
            </div>
            <div class="y13-card-controls">
              <button type="button" data-card-prev ${te<=0?"disabled":""}>上一張</button>
              <button type="button" class="y13-primary-btn" data-card-flip>${u?"隱藏答案":"顯示答案"}</button>
              <button type="button" data-card-next ${te>=x-1?"disabled":""}>下一張</button>
            </div>
            <div class="y13-card-footer-actions">
              <button type="button" class="y13-secondary-btn" data-material-review="${o(q.id)}">溫習這張卡</button>
              <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
            </div>
          </div>`:'<p class="y13-empty">本課暫無文法記憶卡。</p>'}`}};if(B.addEventListener("click",R=>{let x=R.target.closest("[data-grammar-view]");if(x){let E=x.dataset.grammarView;E&&E!==P&&(P=E,_());return}if(R.target.closest("[data-toggle-zh]")){K=!K,_();return}let q=R.target.closest("[data-material-review]");if(q){R.stopPropagation(),k?.(),d(t,"grammar",q.dataset.materialReview);return}if(R.target.closest("[data-open-lesson-cards]")){k?.(),d(t,"grammar");return}if(R.target.closest("[data-card-prev]")){te>0&&(te-=1,u=!1,_());return}if(R.target.closest("[data-card-next]")){te<i.length-1&&(te+=1,u=!1,_());return}(R.target.closest("[data-card-flip]")||R.target.closest("[data-grammar-card]"))&&(u=!u,_())},{signal:N}),_(),D.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
        ${t.modules.exercises?.available?`<a class="y13-link-btn" href="${we(t.key,"exercises")}">用五題重溫這課 →</a>`:""}
      </div>
      ${Fr(i,W)}
      ${qa(t,n,r,"grammar")}`,D.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{k?.(),d(t,"grammar")},{signal:N}),y){let R=re.querySelector(`#source-${CSS.escape(y)}`);R?(R.classList.add("is-highlighted"),oe=R):B.insertAdjacentHTML("afterbegin",'<p class="y13-notice" role="status" data-missing-source>這課暫未找到指定項目，可查看下方教材。</p>')}}else if(s==="listening"){let P=!!(W?.audioId||W?.online),K=Ii(t.key),te=!mt(t)&&!!t.reading;if(K){B.innerHTML=`<div class="y13-source-banner" data-audio-origin="textbook-text-tts">
          <span class="y13-status-pill status-verified">課本會話</span>
          <span class="y13-status-pill status-online">合成朗讀</span>
          <p>收錄原課本「会話」全文、假名與繁中翻譯；點按每句喇叭以系統語音朗讀。</p>
        </div>
        <div class="y13-dialogue-stage" data-y13-dialogue-stage>
          <p class="y13-notice" role="status">正在載入課本會話…</p>
        </div>
        ${te?`<div class="y13-extended-card">
          <div>
            <strong>延伸閱讀</strong>
            <p>以本課句型與生字編寫的原創閱讀短文與理解題。</p>
          </div>
          <a class="y13-link-btn" href="${we(t.key,"reading")}">前往延伸閱讀 →</a>
        </div>`:""}
        <details class="y13-source-disclosure">
          <summary>原創聆聽練習</summary>
          <div id="lesson-module-content" class="y13-listening-mount" style="margin-top:10px"></div>
        </details>`;let u=B.querySelector("[data-y13-dialogue-stage]"),O=!0,_=!1,R=new Set,x=null,q=()=>{if(!x||!u)return;let E=Array.isArray(x.lines)?x.lines:[];u.innerHTML=`<div class="y13-dialogue-head">
            <h2 class="y13-dialogue-title" lang="ja">${Hr(x.titleTokens,O)||o(x.title)}</h2>
            <div class="y13-dialogue-pills">
              <button type="button" class="y13-toggle-pill" data-dlg-furigana aria-pressed="${O}">假名</button>
              <button type="button" class="y13-toggle-pill" data-dlg-zh aria-pressed="${_}">全文翻譯</button>
            </div>
          </div>
          <div class="y13-dialogue-cards">
            ${E.map((m,C)=>{let $=_||R.has(C),Se=O&&m.speakerReading?`<ruby>${o(m.speaker)}<rt>${o(m.speakerReading)}</rt></ruby>`:o(m.speaker),ce=qi(m.tokens);return`<article class="y13-dialogue-card">
                <div class="y13-dialogue-card-top">
                  <span class="y13-speaker-pill" lang="ja">${Se}</span>
                  <div class="y13-vocab-actions">
                    ${S?`<button type="button" class="y13-icon-btn" data-dlg-speak="${o(ce)}" aria-label="朗讀此句" title="合成朗讀">${hn}</button>`:""}
                    ${m.zh?`<button type="button" class="y13-mini-btn" data-dlg-peek="${C}" aria-pressed="${$}">譯</button>`:""}
                  </div>
                </div>
                <p class="y13-dialogue-ja" lang="ja">${Hr(m.tokens,O)}</p>
                ${m.zh?`<p class="y13-dialogue-zh"${$?"":" hidden"}>${o(m.zh)}</p>`:""}
              </article>`}).join("")}
          </div>
          ${x.printedPage?`<p class="y13-dialogue-page-note">來源：大家的日本語 ${o(x.book||t.book)}（第二版）第 ${x.lesson} 課「会話」・原書第 ${x.printedPage} 頁</p>`:""}`};u?.addEventListener("click",E=>{if(E.target.closest("[data-dlg-furigana]")){O=!O,q();return}if(E.target.closest("[data-dlg-zh]")){_=!_,_||R.clear(),q();return}let m=E.target.closest("[data-dlg-peek]");if(m){let $=Number(m.dataset.dlgPeek);R.has($)?R.delete($):R.add($),q();return}let C=E.target.closest("[data-dlg-speak]");C&&S?.(C.dataset.dlgSpeak)},{signal:N}),fetch(K,{cache:"no-cache",mode:"cors",credentials:"omit",signal:N}).then(E=>E.ok?E.json():null).then(E=>{if(!N.aborted){if(!E||!Array.isArray(E.lines)){u.innerHTML='<p class="y13-notice">暫未能載入課本會話，請稍後重試。</p>';return}x=E,q()}}).catch(()=>{!N.aborted&&u&&(u.innerHTML='<p class="y13-notice">暫未能載入課本會話（需連線），可先使用下方原創練習。</p>')})}else{let u=P?"課本原聲":"合成朗讀（原創練習）",O=P?"本課提供課本原聲錄音，可配合下方練習重溫。":"本課暫無課本會話原聲，以下為系統合成朗讀與原創聆聽練習，並非課本原聲會話。";B.innerHTML=`<div class="y13-source-banner" data-audio-origin="${P?"textbook":"tts"}">
          <span class="y13-status-pill ${P?"status-verified":"status-online"}">${u}</span>
          <p>${O}</p>
        </div>
        ${te?`<div class="y13-extended-card">
          <div>
            <strong>延伸閱讀</strong>
            <p>以本課句型與生字編寫的原創閱讀短文與理解題。</p>
          </div>
          <a class="y13-link-btn" href="${we(t.key,"reading")}">前往延伸閱讀 →</a>
        </div>`:""}
        <div id="lesson-module-content" class="y13-listening-mount"></div>`}D.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
        ${t.modules.exercises?.available?`<a class="y13-link-btn" href="${we(t.key,"exercises")}">用五題重溫這課 →</a>`:""}
      </div>
      ${qa(t,n,r,"listening")}`,D.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{k?.(),d(t,"listening")},{signal:N}),typeof j=="function"&&j(B.querySelector("#lesson-module-content"))}else s==="exercises"&&(B.innerHTML=`<article class="y13-exercise-card">
        <p class="y13-exercise-meta">原創練習 · 可選題目 ${W?.count??0} 題</p>
        <p class="y13-exercise-desc">作答後可查看繁中解說、教材例句與原課連結。</p>
        <div class="y13-exercise-actions">
          <button type="button" class="y13-primary-btn" id="start-lesson-exercises" ${W?.available?"":"disabled"}>開始本課五題</button>
          ${mt(t)&&t.reading?`<a class="y13-link-btn" href="${we(t.key,"reading")}?mode=questions">做本課閱讀理解 →</a>`:""}
        </div>
      </article>`,B.querySelector("#start-lesson-exercises")?.addEventListener("click",()=>{b?.()},{signal:N}),D.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
      </div>
      ${qa(t,n,r,"exercises")}`,D.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{k?.(),d(t,"exercises")},{signal:N}));return{focusTarget:oe,dispose(){T.abort()}}}var Ur="jp-study-y13-home-pick-y";function Ri(e){try{return localStorage.getItem(`${Ur}${e}`)||""}catch{return""}}function Pi(e,t){try{localStorage.setItem(`${Ur}${e}`,t)}catch{}}var zi={vocabulary:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16v12H4z M7 4h14v12 M8 11h8 M8 15h5"/></svg>',grammar:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14v16H5z M8 8h8 M8 12h8 M8 16h5"/></svg>',reading:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h6a3 3 0 0 1 3 3v12a4 4 0 0 0-3-2H3z M21 5h-6a3 3 0 0 0-3 3v12a4 4 0 0 1 3-2h6z"/></svg>',listening:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-3a8 8 0 0 1 16 0v3 M4 12h3v7H5a1 1 0 0 1-1-1z M20 12h-3v7h2a1 1 0 0 0 1-1z"/></svg>',exercises:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 15-1 5 5-1L20 8l-4-4z M13 7l4 4 M13 20h7"/></svg>'};function wn(e,{catalog:t,activeYear:a,recentEntries:n=[],byKey:r}){let s=t.filter(K=>K.schoolYear===a),i=[...new Set(s.map(K=>K.book))],l=n.find(K=>r.get(K.key)?.schoolYear===a),y=Ri(a),d=s.find(K=>K.key===y)||l&&r.get(l.key)||s[0],v=K=>{let te=Nr[K.key];return{v:K.modules?.vocabulary?.count||te?.v||0,g:K.modules?.grammar?.count||te?.g||0,s:ca(K)||te?.s||""}},k=K=>mt(K)?"reading":"vocabulary",S=(K,te)=>!mt(K)&&te==="listening"?"會話":Qe[te]||te,b=K=>{let te=v(K),u=Yr(K),O=k(K);return{enterHref:we(K.key,O),titleHtml:`<span class="y13-home-book-tag">${o(K.book)} · 第 ${K.lesson} 課</span>${te.s?`<span class="y13-home-sub-ja" lang="ja">${o(te.s)}</span>`:""}`,modulesHtml:u.map(([_,R])=>`<a class="y13-home-mod-link" href="${we(K.key,_)}" data-module="${_}">
        ${zi[_]||""}<span>${R}</span><span class="y13-home-mod-arrow" aria-hidden="true">→</span>
      </a>`).join(""),tabCount:u.length}},j=b(d),T=n[0]||null,N=T?r.get(T.key):null,W=N?ca(N):"",re=!!(N&&N.schoolYear!==a);e.innerHTML=`<div class="y13-home-shell" data-y13-home="true" data-active-year="${a}">
    <header class="y13-home-header">
      <div class="y13-home-brand">
        <p class="y13-home-eyebrow">大家的日本語 · 第 1–4 學年</p>
        <h1>日本語溫習室</h1>
      </div>
      <nav class="course-year-cards y13-year-pills" data-course-nav="years" aria-label="按學年瀏覽">
        ${[1,2,3,4].map(K=>`<a class="course-year-card" data-course-year="${K}" href="${nt(K)}"
          aria-expanded="${a===K}" aria-controls="course-list"><b>第 ${K} 學年</b><span>${t.filter(te=>te.schoolYear===K).length} 課</span></a>`).join("")}
      </nav>
    </header>

    <section class="y13-home-picker" aria-labelledby="y13-picker-heading">
      <div class="y13-home-picker-head">
        <select class="y13-home-select" data-y13-home-select aria-label="選擇課次">
          ${i.map(K=>{let te=s.filter(u=>u.book===K);return`<optgroup label="${o(K)}">${te.map(u=>{let O=v(u),_=`第 ${u.lesson} 課${O.s?` · ${O.s}`:""}`;return`<option value="${o(u.key)}"${u.key===d.key?" selected":""}>${o(_)}</option>`}).join("")}</optgroup>`}).join("")}
        </select>
        <a class="y13-home-enter" data-y13-home-enter href="${j.enterHref}">進入本課 <span aria-hidden="true">→</span></a>
      </div>
      <h2 id="y13-picker-heading" class="y13-home-lesson-title" data-y13-home-title>${j.titleHtml}</h2>
      <nav class="y13-home-modules" data-y13-home-modules data-count="${j.tabCount}" aria-label="本課學習功能">
        ${j.modulesHtml}
      </nav>
    </section>

    ${N?`<section class="y13-resume-bar" data-course-nav="recent" aria-label="繼續上次學習">
      <a class="y13-resume-link" href="${we(T.key,T.module,T.itemId)}" data-resume-reader="${o(T.readerPosition||"")}">
        <span class="y13-resume-tag">繼續上次${re?` · 第 ${N.schoolYear} 學年`:""}</span>
        <strong class="y13-resume-text">${o(N.book)} 第 ${N.lesson} 課${W?`・${o(W)}`:""} · ${S(N,T.module)}</strong>
        <span class="y13-resume-arrow" aria-hidden="true">→</span>
      </a>
    </section>`:""}

    <section id="course-list" class="y13-dir-groups" data-course-nav="directory" tabindex="-1" aria-label="第 ${a} 學年全部課次">
      ${i.map(K=>{let te=s.filter(R=>R.book===K),u=te[0]?.lesson,O=te[te.length-1]?.lesson,_=u&&O?`第 ${u}–${O} 課`:`${te.length} 課`;return`<section class="y13-dir-group">
          <div class="y13-dir-group-head">
            <h3>${o(K)}</h3>
            <span>${_}</span>
          </div>
          <ul class="y13-dir-list">
            ${te.map(R=>{let x=v(R);return`<li>
                <a class="y13-dir-row" href="${we(R.key,k(R))}" data-lesson-key="${o(R.key)}">
                  <span class="y13-dir-num">第 ${R.lesson} 課</span>
                  <span class="y13-dir-sub" lang="ja">${o(x.s||R.book)}</span>
                  <span class="y13-dir-counts">${x.v} 詞 · ${x.g} 文法</span>
                  <span class="y13-dir-arrow" aria-hidden="true">→</span>
                </a>
              </li>`}).join("")}
          </ul>
        </section>`}).join("")}
    </section>
  </div>`;let B=e.querySelector("[data-y13-home-select]"),D=e.querySelector("[data-y13-home-enter]"),oe=e.querySelector("[data-y13-home-title]"),P=e.querySelector("[data-y13-home-modules]");B?.addEventListener("change",()=>{let K=r.get(B.value);if(!K)return;Pi(a,K.key);let te=b(K);D&&(D.href=te.enterHref),oe&&(oe.innerHTML=te.titleHtml),P&&(P.dataset.count=String(te.tabCount),P.innerHTML=te.modulesHtml)})}var Qr="jp-study-intermediate-reader-text-size-v1",Xr="jp-study-listening-stars-v1:",es="jp-study-listening-answers-v1:",Ma=[.25,.5,.75,1,1.25,1.5,1.75,2],Gr={池田:"<ruby>池田<rt>いけだ</rt></ruby>",通行人:"<ruby>通行人<rt>つうこうにん</rt></ruby>",課長:"<ruby>課長<rt>かちょう</rt></ruby>",渡辺:"<ruby>渡辺<rt>わたなべ</rt></ruby>",広田:"<ruby>広田<rt>ひろた</rt></ruby>",係員:"<ruby>係員<rt>かかりいん</rt></ruby>",店員:"<ruby>店員<rt>てんいん</rt></ruby>",管理人:"<ruby>管理人<rt>かんりにん</rt></ruby>",山田一郎:"<ruby>山田一郎<rt>やまだいちろう</rt></ruby>",山田友子:"<ruby>山田友子<rt>やまだともこ</rt></ruby>",野村:"<ruby>野村<rt>のむら</rt></ruby>",佐野:"<ruby>佐野<rt>さの</rt></ruby>",山田:"<ruby>山田<rt>やまだ</rt></ruby>",秘書:"<ruby>秘書<rt>ひしょ</rt></ruby>",森教授:"<ruby>森教授<rt>もりきょうじゅ</rt></ruby>",佐藤:"<ruby>佐藤<rt>さとう</rt></ruby>",留守番電話サービス:"<ruby>留守番電話<rt>るすばんでんわ</rt></ruby>サービス"};function ts(e,t){return t&&Gr[e]?Gr[e]:o(e)}function Sn(e){if(!Array.isArray(e))return null;for(let t of e)if(t&&typeof t=="object"&&t.focusId)return t.focusId;return null}function as(e){let t=Ma.includes(Number(e))?Number(e):1;return Ma.map(a=>`<option value="${a}"${Math.abs(a-t)<.01?" selected":""}>${a}×</option>`).join("")}function Ni(){try{let e=Number(localStorage.getItem(Qr));return e>=.95&&e<=1.9?e:1.15}catch{return 1.15}}function Jr(e){try{localStorage.setItem(Qr,String(e))}catch{}}function ns(e){try{let t=JSON.parse(localStorage.getItem(Xr+e)||"[]");return new Set(Array.isArray(t)?t.filter(a=>typeof a=="string"):[])}catch{return new Set}}function Ca(e,t){try{localStorage.setItem(Xr+e,JSON.stringify([...t]))}catch{}}function Hi(e){try{let t=JSON.parse(localStorage.getItem(es+e)||"{}"),a=new Map;if(t&&typeof t=="object")for(let[n,r]of Object.entries(t))Number.isInteger(r)&&a.set(n,r);return a}catch{return new Map}}function Wr(e,t){try{localStorage.setItem(es+e,JSON.stringify(Object.fromEntries(t)))}catch{}}function Ra(e){if(!Number.isFinite(e)||e<0)return"0:00";let t=Math.floor(e/60),a=Math.floor(e%60);return`${t}:${String(a).padStart(2,"0")}`}function pa(e,t,a="listening-focus-phrase"){return Array.isArray(e)?e.map(n=>{if(typeof n=="string")return o(n);if(n&&typeof n=="object"&&n.focusId&&Array.isArray(n.tokens)){let r=pa(n.tokens,t,a);return`<button type="button" class="${a}" data-focus-id="${o(n.focusId)}" aria-label="查看重點表現解說">${r}</button>`}return n&&typeof n=="object"&&typeof n.text=="string"?!t||!n.reading?o(n.text):`<ruby>${o(n.text)}<rt>${o(xt(n.reading))}</rt></ruby>`:""}).join(""):""}function Jt(e,t,a){return!Array.isArray(t)||!t.length?o(e):pa(t,a)}function Pa(e,t,a){if(!e)return"";let n=/^y(\d)-intermediate-1-l(\d{2})$/.exec(e);if(!n)return"";let[,r,s]=n;return`<a href="${we(e,"listening")}">${t}<small>第 ${r} 學年 · ${o(a)} · 第 ${Number(s)} 課</small></a>`}function jn(e,t){if(It(t?.metadata?.key)||t?.useY13Header)return Bi(e,t);let{lesson:a,metadata:n,module:r,assetUrl:s,privateFetch:i,openTools:l,applyRate:y,getRate:d}=t,{key:v,year:k,course:S,lesson:b,previousKey:j,nextKey:T}=n,N=n.listening,W=N?.url||n.recording?.url||"",re=N?.trackLabel?`課本原聲 · ${N.trackLabel}`:"課本原聲（ttrw.jp）",B=N?.title||`${n.title} · 聆聽`,D=N?.titleTokens||n.titleTokens,oe=new AbortController,P=(X,me,De)=>X?.addEventListener(me,De,{signal:oe.signal}),K=!0,te=!1,u=!1,O="dialogue",_="part2",R=Ni(),x=new Set,q=ns(v),E=new Map,m=null,C=e.ownerDocument.createElement("section");C.id="intermediate-listening-entry",C.className="intermediate-listening-shell",C.dataset.lessonKey=v,C.dataset.view="listening",C.dataset.listeningModeState=O,C.dataset.companionTab=_,C.innerHTML=`<header class="intermediate-header">
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${nt(k,v)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="intermediate-listening-menu">
            <span>第 ${b} 課 · ${o(N?.title||n.title)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="intermediate-listening-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${k} 學年 · ${o(S)}（聽力）</p>
            ${pt.map(X=>`<a href="${we(X.key,"listening")}"${X.key===v?' aria-current="page"':""}>
              <span>第 ${X.lesson} 課 · ${o(X.listening?.title||X.title)}</span>${X.key===v?"<small>目前</small>":""}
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
      ${Object.entries(Qe).map(([X,me])=>`<a href="${we(v,X)}"${X==="listening"?' aria-current="page"':""}>${me}</a>`).join("")}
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
        <p class="intermediate-kicker">第 ${k} 學年 · ${o(S)} · 第 ${b} 課 · 話す・聞く</p>
        <h1 class="official-reader-title" lang="ja" tabindex="-1" data-listening-title>${Jt(B,D,!0)}</h1>
        ${N?.goal?`<p class="listening-goal-line">學習目標：${o(N.goal)}</p>`:""}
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
        <p data-listening-source-note>大家的日本語 ${o(S)}，第 ${b} 課。設計階段原聲由天天日文（ttrw.jp）提供。</p>
      </details>

      <nav class="lesson-neighbours" aria-label="按教材次序轉課">
        ${Pa(j,"← 上一課",S)}${Pa(T,"下一課 →",S)}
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

  <div id="intermediate-listening-audio-dock" class="intermediate-audio-dock"${W?"":" hidden"}>
    <div class="intermediate-player"></div>
    <div class="audio-dock-bar">
      <button type="button" class="dock-play-btn" data-dock-play aria-label="播放或暫停課本原聲">▶</button>
      <div class="dock-center">
        <div class="dock-meta">
          <span class="dock-label" data-dock-label>${o(re)}</span>
          <span class="dock-time" data-dock-time>0:00 / 0:00</span>
        </div>
        <div class="dock-track" data-dock-track role="slider" tabindex="0" aria-label="音訊進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="dock-fill" data-dock-fill></div>
        </div>
      </div>
      <button type="button" class="dock-pill" data-dock-rewind title="倒退 5 秒">-5s</button>
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">${as(d?d():1)}</select>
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
  </div>`,e.replaceChildren(C);let $=X=>C.querySelector(X),Se=$("[data-listening-title]"),ce=$("[data-listening-pills]"),pe=$("[data-listening-status]"),Q=$("[data-listening-dialogue]"),Ce=$("[data-listening-next-cta]"),ve=$("[data-listening-source-note]"),He=$('[data-panel="part2"]'),ue=$('[data-panel="focus"]'),ae=$('[data-panel="bilingual"]'),Ee=$("[data-lesson-picker]"),qe=$("[data-lesson-picker-group]"),Me=$("[data-lesson-picker-menu]"),G=$("[data-reader-display]"),Re=$("[data-reader-display-group]"),be=$("[data-reader-display-settings]"),Pe=$("[data-reader-theme]"),Ne=$("[data-reader-smaller]"),A=$("[data-reader-larger]"),w=$("[data-intermediate-tools]"),p=$("[data-focus-modal]"),h=$("[data-modal-star]"),Z=null,ye=$("#intermediate-listening-audio-dock"),ke=$("[data-dock-play]"),g=$("[data-dock-label]"),L=$("[data-dock-time]"),H=$("[data-dock-track]"),le=$("[data-dock-fill]"),$e=$("[data-dock-speed]"),de=$("[data-dock-rewind]"),Te=$("[data-dock-loop]"),Le=$("[data-audio-status]"),Y=null,V=null,fe=null,_e=!1;function I(){fe!==null&&(clearTimeout(fe),fe=null)}function F(){Q.querySelectorAll("[data-play-line]").forEach(X=>{let me=V?.kind==="line"&&V.id===X.dataset.playLine;X.setAttribute("aria-pressed",String(me)),X.textContent=me?"⏹":"▶"}),Q.querySelectorAll(".listening-line-card").forEach(X=>{X.classList.toggle("is-playing",V?.kind==="line"&&V.id===X.dataset.lineId)}),Q.querySelectorAll("[data-play-scene]").forEach(X=>{let me=V?.kind==="scene"&&V.id===X.dataset.playScene;X.setAttribute("aria-pressed",String(me)),X.textContent=me?"⏹ 停止":"▶ 播放本段"}),g&&(V?V.kind==="scene"?g.textContent=`正在播放：${V.label}`:g.textContent=`單句跟讀：${V.label}${_e?"（重播中）":""}`:g.textContent=re)}function he(){if(I(),!(!V||!Y)){if(V.pendingSeek!==null){if(Y.readyState>=1){let X=V.pendingSeek;V.pendingSeek=null,V.seekingToTarget=!0,V.startedAt=Date.now();try{Y.currentTime=X}catch{}}fe=setTimeout(he,25);return}if(V.seekingToTarget){let X=Y.currentTime>=V.start-1.2&&Y.currentTime<=V.end+.25;if(!Y.seeking&&(X||Date.now()-V.startedAt>1200))V.seekingToTarget=!1,Y.muted=!1;else{fe=setTimeout(he,25);return}}if(!Y.seeking&&Y.currentTime>=V.end-.02){if(V.kind==="line"&&_e){V.seekingToTarget=!0,V.startedAt=Date.now();try{Y.currentTime=V.start}catch{}fe=setTimeout(he,25);return}V=null,Y.pause(),F();return}!Y.paused&&!Y.seeking&&(Y.muted=!1),Y.paused||(fe=setTimeout(he,25))}}function ie(X,me,De,c,M){if(!Y||!Number.isFinite(c)||!Number.isFinite(M))return;if(!Y.paused&&V?.kind===X&&V.id===me){V=null,I(),Y.muted=!1,Y.pause(),F();return}I();let ee={kind:X,id:me,label:De,start:c,end:M,pendingSeek:c,seekingToTarget:!0,startedAt:Date.now()};if(V=ee,Y.muted=!0,Y.readyState>=1)try{Y.currentTime=c,ee.pendingSeek=null}catch{}F(),Y.play().then(()=>{if(V===ee){if(ee.pendingSeek!==null&&Y.readyState>=1){let ge=ee.pendingSeek;ee.pendingSeek=null,ee.seekingToTarget=!0,ee.startedAt=Date.now();try{Y.currentTime=ge}catch{}}he()}}).catch(()=>{V===ee&&(V=null,I(),Y.muted=!1,F())})}function J(){if(!Y)return;let X=!Y.paused&&!Y.ended;ke.textContent=X?"⏸":"▶";let me=Y.currentTime||0,De=Number.isFinite(Y.duration)?Y.duration:0;L.textContent=`${Ra(me)} / ${Ra(De)}`;let c=De>0?Math.min(100,me/De*100):0;le.style.width=`${c}%`,H.setAttribute("aria-valuenow",String(Math.round(c)));let M=Y.playbackRate||1;$e&&Ma.includes(Number(M))&&($e.value=String(M))}if(W){Y=e.ownerDocument.createElement("audio"),Y.preload="metadata",Y.controls=!0,Y.src=W;for(let me of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])me in Y&&(Y[me]=!0);Y.setAttribute("aria-label",re),$(".intermediate-player").append(Y),d&&y?.(Y),P(Y,"play",J),P(Y,"pause",()=>{J(),V&&V.pendingSeek===null&&!V.seekingToTarget&&(V=null,I(),Y.muted=!1,F())}),P(Y,"ended",()=>{V=null,I(),Y.muted=!1,F(),J()}),P(Y,"timeupdate",()=>{J(),V&&he()});let X=()=>{if(J(),V?.pendingSeek!==null&&V&&Y.readyState>=1){let me=V.pendingSeek;V.pendingSeek=null,V.seekingToTarget=!0,V.startedAt=Date.now();try{Y.currentTime=me}catch{}}};P(Y,"loadedmetadata",X),P(Y,"canplay",X),P(Y,"seeked",()=>{if(V){if(V.pendingSeek!==null){X();return}if(Y.currentTime>=V.start-1.2&&Y.currentTime<=V.end+.25)V.seekingToTarget=!1,Y.muted=!1;else if(Date.now()-V.startedAt<1200)try{Y.currentTime=V.start}catch{}else V.seekingToTarget=!1,Y.muted=!1;he()}}),P(Y,"ratechange",J),P(Y,"playing",()=>{Le.textContent=""}),P(Y,"error",()=>{Le.textContent="暫時播唔到原聲，請檢查連線後重試。"}),J()}P(ke,"click",()=>{Y&&(V=null,I(),Y.muted=!1,F(),Y.paused?Y.play().catch(()=>{}):Y.pause())}),P(de,"click",()=>{Y&&(V=null,I(),Y.muted=!1,F(),Y.currentTime=Math.max(0,(Y.currentTime||0)-5),J())}),P(Te,"click",()=>{_e=!_e,Te.setAttribute("aria-pressed",String(_e)),F()}),P($e,"change",()=>{if(!Y)return;let X=Number($e.value)||1;Y.defaultPlaybackRate=X,Y.playbackRate=X;try{localStorage.setItem("jp-study-narration-rate-v1",String(X))}catch{}J()}),P(H,"click",X=>{if(!Y||!Number.isFinite(Y.duration)||Y.duration<=0)return;V=null,I(),Y.muted=!1,F();let me=H.getBoundingClientRect(),De=Math.max(0,Math.min(1,(X.clientX-me.left)/me.width));Y.currentTime=De*Y.duration,J()});function ne(){Q.style.fontSize=`${R}rem`,Ne.disabled=R<=.96,A.disabled=R>=1.89}function je(){if(!Pe)return;let X=document.documentElement.dataset.theme==="dark";Pe.textContent=X?"切換日間模式":"切換夜間模式"}ne(),je(),P(Ne,"click",()=>{R=Math.max(.95,Math.round((R-.1)*100)/100),Jr(R),ne()}),P(A,"click",()=>{R=Math.min(1.9,Math.round((R+.1)*100)/100),Jr(R),ne()}),P(Pe,"click",()=>{let X=document.querySelector("#theme-toggle");X&&X.click(),je()}),P(w,"click",()=>l?.()),P(Ee,"click",()=>{let X=Me.hidden;Me.hidden=!X,Ee.setAttribute("aria-expanded",String(X))}),P(G,"click",()=>{let X=be.hidden;be.hidden=!X,G.setAttribute("aria-expanded",String(X))}),P(document,"pointerdown",X=>{!Me.hidden&&!qe.contains(X.target)&&(Me.hidden=!0,Ee.setAttribute("aria-expanded","false")),!be.hidden&&!Re.contains(X.target)&&(be.hidden=!0,G.setAttribute("aria-expanded","false"))}),P(document,"keydown",X=>{X.key==="Escape"&&(p.hidden||U(),Me.hidden=!0,Ee.setAttribute("aria-expanded","false"),be.hidden=!0,G.setAttribute("aria-expanded","false"))});function se(){C.dataset.listeningModeState=O,C.dataset.companionTab=_,C.querySelectorAll("[data-listening-mode]").forEach(X=>{X.setAttribute("aria-pressed",String(X.dataset.listeningMode===O))}),C.querySelectorAll("[data-companion-tab]").forEach(X=>{X.setAttribute("aria-selected",String(X.dataset.companionTab===_))}),He.hidden=_!=="part2",ue.hidden=_!=="focus",ae.hidden=_!=="bilingual"}C.querySelectorAll("[data-listening-mode]").forEach(X=>{P(X,"click",()=>{O=X.dataset.listeningMode,se(),window.scrollTo({top:0,behavior:"smooth"})})}),C.querySelectorAll("[data-companion-tab]").forEach(X=>{P(X,"click",()=>{_=X.dataset.companionTab,se()})}),P($("[data-go-study]"),"click",()=>{O="study",_="part2",se(),He.scrollIntoView({behavior:"smooth",block:"start"})});let Oe=$("[data-toggle-furigana]"),xe=$("[data-toggle-translation]"),Ke=$("[data-toggle-blanks]");P(Oe,"click",()=>{K=!K,Oe.setAttribute("aria-pressed",String(K)),Fe(),m?.title&&(Se.innerHTML=Jt(m.title,m.titleTokens,K))}),P(xe,"click",()=>{te=!te,xe.setAttribute("aria-pressed",String(te)),Fe()}),P(Ke,"click",()=>{u=!u,Ke.setAttribute("aria-pressed",String(u)),Q.classList.toggle("is-hiding-blanks",u)});function Ve(X){let me=m?.focusExpressions?.find(De=>De.id===X);me&&(Z=me.id,$("[data-modal-badge]").textContent=`重點表現 ${me.num}`,$("[data-modal-jp]").textContent=me.jp,$("[data-modal-kana]").textContent=me.kana,$("[data-modal-zh]").textContent=me.zh,$("[data-modal-use]").textContent=me.use,$("[data-modal-point]").textContent=me.point,ze(),p.hidden=!1)}function U(){p.hidden=!0,Z=null}function ze(){if(!Z)return;let X=q.has(Z);h.textContent=X?"★ 已收藏":"☆ 收藏這句",h.setAttribute("aria-pressed",String(X))}P($("[data-modal-close]"),"click",U),P($("[data-modal-done]"),"click",U),P(p,"click",X=>{X.target===p&&U()}),P(h,"click",()=>{Z&&(q.has(Z)?q.delete(Z):q.add(Z),Ca(v,q),ze(),Xe())});function Fe(){if(!m?.scenes?.length)return;Q.classList.toggle("is-hiding-blanks",u);let X=new Map;for(let me of m.scenes)for(let De of me.lines)X.has(De.speaker)||X.set(De.speaker,X.size%3);Q.innerHTML=m.scenes.map((me,De)=>`<section class="listening-scene">
      <header class="listening-scene-head">
        <div class="listening-scene-titles">
          <span class="listening-scene-jp" lang="ja">[${o(me.label)}]</span>
          ${me.zhLabel?`<span class="listening-scene-zh">${o(me.zhLabel)}</span>`:""}
        </div>
        ${W&&Number.isFinite(me.start)&&Number.isFinite(me.end)?`<button type="button" class="paragraph-audio-button" data-play-scene="${o(me.id)}" aria-pressed="${V?.kind==="scene"&&V.id===me.id}" aria-label="播放場景 ${De+1}">▶ 播放本段</button>`:""}
      </header>
      <div class="listening-lines">
        ${me.lines.map(c=>{let M=te||x.has(c.id),ee=V?.kind==="line"&&V.id===c.id,ge=W&&Number.isFinite(c.start)&&Number.isFinite(c.end),Ae=Sn(c.tokens),Ge=X.get(c.speaker)??0;return`<article class="listening-line-card${ee?" is-playing":""}" data-line-id="${o(c.id)}">
            <div class="listening-line-head">
              <span class="listening-speaker" data-speaker-tone="${Ge}" lang="ja">${ts(c.speaker,K)}</span>
              <div class="listening-line-actions">
                ${ge?`<button type="button" class="listening-action-btn listening-line-play" data-play-line="${o(c.id)}" aria-pressed="${ee}" title="只播放這一句" aria-label="播放這一句">${ee?"⏹":"▶"}</button>`:""}
                <button type="button" class="listening-action-btn" data-peek-line="${o(c.id)}" aria-pressed="${M}" title="查看中文翻譯">譯</button>
                ${Ae?`<button type="button" class="listening-action-btn" data-focus-id="${o(Ae)}" title="查看重點表現筆記" aria-label="查看重點表現筆記">筆</button>`:""}
              </div>
            </div>
            <div class="listening-utterance" lang="ja">${pa(c.tokens,K)}</div>
            ${M&&c.zh?`<p class="listening-line-zh">${o(c.zh)}</p>`:""}
          </article>`}).join("")}
      </div>
    </section>`).join("")}P(Q,"click",X=>{let me=X.target.closest("[data-focus-id]");if(me){Ve(me.dataset.focusId);return}let De=X.target.closest("[data-play-scene]");if(De){let ee=m?.scenes?.find(ge=>ge.id===De.dataset.playScene);ee&&ie("scene",ee.id,ee.label,ee.start,ee.end);return}let c=X.target.closest("[data-play-line]");if(c){for(let ee of m?.scenes||[]){let ge=ee.lines.find(Ae=>Ae.id===c.dataset.playLine);if(ge){ie("line",ge.id,`${ge.speaker}`,ge.start,ge.end);return}}return}let M=X.target.closest("[data-peek-line]");if(M){let ee=M.dataset.peekLine;x.has(ee)?x.delete(ee):x.add(ee),Fe()}});function Ie(){if(!m?.part2?.sections?.length){He.innerHTML='<p class="course-note">本課暫未加入「聞いてみましょう」互動理解題。</p>';return}let X=m.part2.sections.reduce((De,c)=>De+c.questions.length,0),me=m.part2.sections.reduce((De,c)=>De+c.questions.filter(M=>E.get(M.id)===M.answer).length,0);He.innerHTML=`<div class="listening-part2-head">
      <p class="listening-part2-intro">${o(m.part2.intro||"")}</p>
      <div class="listening-part2-score">
        <span>答對 ${me} / ${X} 題</span>
        ${E.size?'<button type="button" class="listening-reset-btn" data-reset-part2>重新作答</button>':""}
      </div>
    </div>
    ${m.part2.sections.map(De=>`<section class="listening-quiz-section">
      <h3 class="listening-quiz-heading">${o(De.title)}</h3>
      ${De.questions.map(c=>{let M=E.has(c.id)?E.get(c.id):null;return`<article class="listening-quiz-card">
          <p class="listening-quiz-prompt">${o(c.prompt)}</p>
          <div class="listening-quiz-options">
            ${c.options.map((ee,ge)=>{let Ae="listening-quiz-opt";return M!==null&&(ge===c.answer?Ae+=" is-correct":ge===M&&(Ae+=" is-wrong")),`<button type="button" class="${Ae}" data-quiz-q="${o(c.id)}" data-quiz-opt="${ge}"${M!==null?" disabled":""}>${o(ee)}</button>`}).join("")}
          </div>
          ${M!==null?`<p class="listening-quiz-explain ${M===c.answer?"is-ok":"is-bad"}">
            <strong>${M===c.answer?"✓ 答對了！":"✕ 再看看原對話："}</strong>${o(c.explain)}
          </p>`:""}
        </article>`}).join("")}
    </section>`).join("")}`}P(He,"click",X=>{if(X.target.closest("[data-reset-part2]")){E.clear(),Ie();return}let me=X.target.closest("[data-quiz-q]");me&&(E.set(me.dataset.quizQ,Number(me.dataset.quizOpt)),Ie())});function Xe(){let X=m?.focusExpressions||[];if(!X.length){ue.innerHTML='<p class="course-note">本課暫未加入重點句子清單。</p>';return}ue.innerHTML=`<div class="listening-focus-list">
      ${X.map(me=>{let De=q.has(me.id);return`<article class="listening-focus-card">
          <div class="listening-focus-card-top">
            <span class="listening-focus-num">${o(me.num)}</span>
            <button type="button" class="listening-star-icon" data-star-id="${o(me.id)}" aria-pressed="${De}" title="收藏重點句">${De?"★":"☆"}</button>
          </div>
          <p class="listening-focus-jp" lang="ja">${o(me.jp)}</p>
          <p class="listening-focus-zh">${o(me.zh)}</p>
          <p class="listening-focus-use">${o(me.use)}</p>
          <button type="button" class="listening-focus-more" data-open-focus="${o(me.id)}">查看詳細用法 →</button>
        </article>`}).join("")}
    </div>`}P(ue,"click",X=>{let me=X.target.closest("[data-star-id]");if(me){let c=me.dataset.starId;q.has(c)?q.delete(c):q.add(c),Ca(v,q),Xe();return}let De=X.target.closest("[data-open-focus]");De&&Ve(De.dataset.openFocus)});function it(){if(!m?.scenes?.length){ae.innerHTML='<p class="course-note">本課暫未加入雙語對照。</p>';return}ae.innerHTML=m.scenes.map(X=>`<section class="bilingual-block">
      <div class="bilingual-scene-title">[${o(X.label)}] ${X.zhLabel?`· ${o(X.zhLabel)}`:""}</div>
      ${X.lines.map(me=>`<div class="bilingual-pair">
        <p class="bilingual-ja" lang="ja"><strong>${o(me.speaker)}：</strong>${pa(me.tokens,!1)}</p>
        <p class="bilingual-zh">${o(me.zh||"")}</p>
      </div>`).join("")}
    </section>`).join("")}function tt(){pe.hidden=!0,ce.hidden=!0,Q.hidden=!1,Ce.hidden=!0,Q.innerHTML=`<div class="listening-fallback-card">
      <h2>本課「話す・聞く」腳本整理中</h2>
      <p>目前 <strong>第 5 課（どう行ったらいいでしょうか）</strong> 已完成完整會話、底線重點句解說與「聞いてみましょう」互動理解練習。</p>
      <p>${W?"你仍可使用下方音訊播放器先聆聽本課原聲。":"本課音訊整理中。"}</p>
      <div class="listening-fallback-actions">
        <a class="course-primary" href="${we("y4-intermediate-1-l05","listening")}">前往第 5 課聆聽</a>
        <a class="course-hero-sub" href="${we(v,"reading")}">切換至本課閱讀</a>
      </div>
    </div>`,He.innerHTML='<p class="course-note">本課聆聽理解題尚未加入，請先使用下方音訊或切換至第 5 課體驗完整功能。</p>',ue.innerHTML='<p class="course-note">本課重點表現尚未加入。</p>',ae.innerHTML='<p class="course-note">本課雙語對照尚未加入。</p>'}async function St(){let X=r?.dialogueId||a?.local?.listening?.dialogueId,me=N?.publicListening,De=null;if(X)try{De=await(await i(s(X),"application/json")).json()}catch{De=null}if((!De||De.version!==1)&&me&&!oe.signal.aborted)try{let c=await fetch(me,{cache:"no-cache",mode:"cors",credentials:"omit",signal:oe.signal});c.ok&&(De=await c.json())}catch{De=null}if(!oe.signal.aborted){if(De?.version!==1||!Array.isArray(De.scenes)){tt();return}m=De,pe.hidden=!0,ce.hidden=!1,Q.hidden=!1,Ce.hidden=!1,m.title&&(Se.innerHTML=Jt(m.title,m.titleTokens,K)),m.printedPages?.length&&(ve.textContent=`大家的日本語 ${S}，第 ${b} 課「話す・聞く」（印刷第 ${m.printedPages.join("、")} 頁）。原聲（${m.trackLabel||"ttrw.jp"}）由天天日文提供。`),Fe(),Ie(),Xe(),it()}}return se(),St(),{focusTarget:Se,dispose(){oe.abort(),I(),Y&&(Y.pause(),Y.removeAttribute("src"),Y.load())}}}function Bi(e,{lesson:t,metadata:a,module:n,assetUrl:r,privateFetch:s,openTools:i,applyRate:l,getRate:y,useY13Header:d=!1,catalog:v=[]}){let{key:k,course:S,lesson:b,previousKey:j,nextKey:T}=a,N=a.listening,W=N?.url||a.recording?.url||"",re=N?.trackLabel?`課本原聲 · ${N.trackLabel}`:"課本原聲",B=N?.title||a.title,D=N?.titleTokens||a.titleTokens,oe=new AbortController,P=(J,ne,je)=>J?.addEventListener(ne,je,{signal:oe.signal}),K=!0,te=!1,u=!0,O="dialogue",_=new Set,R=ns(k),x=Hi(k),q=null,E=null,m=null,C=e.ownerDocument.createElement("section");C.id="intermediate-listening-entry",C.className="intermediate-listening-shell jpy5-pilot-shell",C.dataset.lessonKey=k,C.dataset.view="listening",d?C.dataset.y13Study="true":C.dataset.jpy5Pilot="true",C.innerHTML=`${d?ua(t,v,"listening"):Ut(a,"listening")}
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
      <h2 class="jpy5-dialogue-heading" lang="ja" tabindex="-1" data-listening-title style="margin:.22em auto .42em;color:var(--book-ink);font:600 clamp(1.75rem,3.6vw,2.75rem)/1.4 var(--book-ja)">${Jt(B,D,!0)}</h2>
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
      ${N?.goal?`<p><strong>學習目標：</strong>${o(N.goal)}</p>`:""}
      <p data-listening-source-note>大家的日本語 ${o(S)}，第 ${b} 課「話す・聞く」。課本原聲由天天日文提供。</p>
    </details>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${Pa(j,"← 上一課",S)}${Pa(T,"下一課 →",S)}
    </nav>
  </footer>

  <div id="intermediate-listening-audio-dock" class="intermediate-audio-dock jpy5-audio-dock"${W?"":" hidden"}>
    <div class="intermediate-player"></div>
    <div class="audio-dock-bar">
      <button type="button" class="dock-play-btn" data-dock-play aria-label="播放或暫停課本原聲">▶</button>
      <div class="dock-center">
        <div class="dock-meta">
          <span class="dock-label" data-dock-label>${o(re)}</span>
          <span class="dock-time" data-dock-time>0:00 / 0:00</span>
        </div>
        <div class="dock-track" data-dock-track role="slider" tabindex="0" aria-label="音訊進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="dock-fill" data-dock-fill></div>
        </div>
      </div>
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">${as(y?y():1)}</select>
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">${Ea}<span>句</span></button>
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
  </dialog>`,e.replaceChildren(C);let $=J=>C.querySelector(J),Se=$("[data-listening-title]"),ce=$("[data-listening-pills]"),pe=$("[data-listening-status]"),Q=$("[data-listening-dialogue]"),Ce=$('[data-listen-pane="activities"]'),ve=$("[data-listen-activities]"),He=$("[data-listen-focus]"),ue=$("[data-listen-more]"),ae=$("[data-listening-source-note]"),Ee=$("[data-focus-dialog]"),qe=$("[data-modal-star]");qt(C,{signal:oe.signal,initialSize:Bt(1.15),onOpenTools:i});let Me=$("[data-dock-play]"),G=$("[data-dock-label]"),Re=$("[data-dock-time]"),be=$("[data-dock-track]"),Pe=$("[data-dock-fill]"),Ne=$("[data-dock-speed]"),A=$("[data-dock-loop]"),w=$("[data-audio-status]"),p=null,h=null,Z=null,ye=!1;function ke(){Z!==null&&(clearTimeout(Z),Z=null)}function g(){C.querySelectorAll("[data-play-line]").forEach(J=>{let ne=h?.kind==="line"&&h.id===J.dataset.playLine;J.setAttribute("aria-pressed",String(ne)),J.textContent=J.hasAttribute("data-focus-play")?ne?"⏹ 停止":"▶ 聽原句":ne?"⏹":"▶"}),Q.querySelectorAll(".jpy5-dialogue-card").forEach(J=>{J.classList.toggle("is-playing",h?.kind==="line"&&h.id===J.dataset.lineId)}),Q.querySelectorAll("[data-play-scene]").forEach(J=>{let ne=h?.kind==="scene"&&h.id===J.dataset.playScene;J.setAttribute("aria-pressed",String(ne)),J.textContent=ne?"⏹ 停止":"▶ 播放本段"}),G&&(h?h.kind==="scene"?G.textContent=`正在播放：${h.label}`:G.textContent=`單句播放：${h.label}${ye?"（重播中）":""}`:G.textContent=re)}function L(){if(ke(),!(!h||!p)){if(h.pendingSeek!==null){if(p.readyState>=1){let J=h.pendingSeek;h.pendingSeek=null,h.seekingToTarget=!0,h.startedAt=Date.now();try{p.currentTime=J}catch{}}Z=setTimeout(L,25);return}if(h.seekingToTarget){let J=p.currentTime>=h.start-1.2&&p.currentTime<=h.end+.25;if(!p.seeking&&(J||Date.now()-h.startedAt>1200))h.seekingToTarget=!1,p.muted=!1;else{Z=setTimeout(L,25);return}}if(!p.seeking&&p.currentTime>=h.end-.02){if(h.kind==="line"&&ye){h.seekingToTarget=!0,h.startedAt=Date.now();try{p.currentTime=h.start}catch{}Z=setTimeout(L,25);return}h=null,p.pause(),g();return}!p.paused&&!p.seeking&&(p.muted=!1),p.paused||(Z=setTimeout(L,25))}}function H(J,ne,je,se,Oe){if(!p||!Number.isFinite(se)||!Number.isFinite(Oe))return;if(!p.paused&&h?.kind===J&&h.id===ne){h=null,ke(),p.muted=!1,p.pause(),g();return}ke();let xe={kind:J,id:ne,label:je,start:se,end:Oe,pendingSeek:se,seekingToTarget:!0,startedAt:Date.now()};if(h=xe,p.muted=!0,p.readyState>=1)try{p.currentTime=se,xe.pendingSeek=null}catch{}g(),p.play().then(()=>{if(h===xe){if(xe.pendingSeek!==null&&p.readyState>=1){let Ke=xe.pendingSeek;xe.pendingSeek=null,xe.seekingToTarget=!0,xe.startedAt=Date.now();try{p.currentTime=Ke}catch{}}L()}}).catch(()=>{h===xe&&(h=null,ke(),p.muted=!1,g())})}function le(){if(!p)return;let J=!p.paused&&!p.ended;Me.textContent=J?"⏸":"▶";let ne=p.currentTime||0,je=Number.isFinite(p.duration)&&p.duration>0?p.duration:q?.duration||0;Re.textContent=`${Ra(ne)} / ${Ra(je)}`;let se=je>0?Math.min(100,ne/je*100):0;Pe.style.width=`${se}%`,be.setAttribute("aria-valuenow",String(Math.round(se)));let Oe=p.playbackRate||1;Ne&&Ma.includes(Number(Oe))&&(Ne.value=String(Oe))}if(W){p=e.ownerDocument.createElement("audio"),p.preload="metadata",p.controls=!0,p.src=W;for(let ne of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])ne in p&&(p[ne]=!0);p.setAttribute("aria-label",re),$(".intermediate-player").append(p),y&&l?.(p),P(p,"play",le),P(p,"pause",()=>{le(),h&&h.pendingSeek===null&&!h.seekingToTarget&&(h=null,ke(),p.muted=!1,g())}),P(p,"ended",()=>{h=null,ke(),p.muted=!1,g(),le()}),P(p,"timeupdate",()=>{le(),h&&L()});let J=()=>{if(le(),h?.pendingSeek!==null&&h&&p.readyState>=1){let ne=h.pendingSeek;h.pendingSeek=null,h.seekingToTarget=!0,h.startedAt=Date.now();try{p.currentTime=ne}catch{}}};P(p,"loadedmetadata",J),P(p,"canplay",J),P(p,"seeked",()=>{if(h){if(h.pendingSeek!==null){J();return}if(p.currentTime>=h.start-1.2&&p.currentTime<=h.end+.25)h.seekingToTarget=!1,p.muted=!1;else if(Date.now()-h.startedAt<1200)try{p.currentTime=h.start}catch{}else h.seekingToTarget=!1,p.muted=!1;L()}}),P(p,"ratechange",le),P(p,"playing",()=>{w.textContent=""}),P(p,"error",()=>{w.textContent="暫時播唔到原聲，請檢查連線後重試。"}),le()}P(Me,"click",()=>{p&&(h=null,ke(),p.muted=!1,g(),p.paused?p.play().catch(()=>{}):p.pause())}),P(A,"click",()=>{ye=!ye,A.setAttribute("aria-pressed",String(ye)),g()}),P(Ne,"change",()=>{if(!p)return;let J=Number(Ne.value)||1;p.defaultPlaybackRate=J,p.playbackRate=J;for(let ne of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])ne in p&&(p[ne]=!0);try{localStorage.setItem("jp-study-narration-rate-v1",String(J))}catch{}le()}),P(be,"click",J=>{if(!p)return;let ne=Number.isFinite(p.duration)&&p.duration>0?p.duration:q?.duration||0;if(!ne)return;h=null,ke(),p.muted=!1,g();let je=be.getBoundingClientRect(),se=Math.max(0,Math.min(1,(J.clientX-je.left)/je.width));p.currentTime=se*ne,le()});function $e(J){O=["dialogue","activities","focus"].includes(J)?J:"dialogue",C.querySelectorAll("[data-listen-pane]").forEach(ne=>{ne.hidden=ne.dataset.listenPane!==O}),C.querySelectorAll("[data-listen-tab]").forEach(ne=>{ne.setAttribute("aria-pressed",String(ne.dataset.listenTab===O))}),ue&&(ue.classList.toggle("is-active",O==="focus"),ue.open=!1),O==="activities"?E?.updateActive():E?.closeSheet(!1)}C.querySelectorAll("[data-listen-tab]").forEach(J=>{P(J,"click",()=>$e(J.dataset.listenTab))});let de=$("[data-toggle-furigana]"),Te=$("[data-toggle-translation]"),Le=$("[data-toggle-underlines]");P(de,"click",()=>{K=!K,de.setAttribute("aria-pressed",String(K)),I(),q?.title&&(Se.innerHTML=Jt(q.title,q.titleTokens,K))}),P(Te,"click",()=>{te=!te,Te.setAttribute("aria-pressed",String(te)),te||_.clear(),I()}),P(Le,"click",()=>{u=!u,Le.setAttribute("aria-pressed",String(u)),Q.classList.toggle("is-hiding-underlines",!u)});function Y(){if(!m)return;let J=R.has(m);qe.textContent=J?"★ 已收藏":"☆ 收藏這句",qe.setAttribute("aria-pressed",String(J))}function V(J){let ne=q?.focusExpressions?.find(je=>je.id===J);ne&&(m=ne.id,$("[data-modal-badge]").textContent=`重點表現 ${ne.num}`,$("[data-modal-jp]").textContent=ne.jp,$("[data-modal-kana]").textContent=ne.kana,$("[data-modal-zh]").textContent=ne.zh,$("[data-modal-use]").textContent=ne.use,$("[data-modal-point]").textContent=ne.point,Y(),Ee.open||Ee.showModal?.())}function fe(){Ee.open&&Ee.close(),m=null}P($("[data-modal-close]"),"click",fe),P($("[data-modal-done]"),"click",fe),P(Ee,"click",J=>{J.target===Ee&&fe()}),P(qe,"click",()=>{m&&(R.has(m)?R.delete(m):R.add(m),Ca(k,R),Y(),he())});function _e(J){for(let ne of q?.scenes||[])for(let je of ne.lines||[])if(Sn(je.tokens)===J)return je;return null}function I(){if(!q?.scenes?.length)return;Q.classList.toggle("is-hiding-underlines",!u);let J=new Map;for(let ne of q.scenes)for(let je of ne.lines)J.has(je.speaker)||J.set(je.speaker,J.size%3);Q.innerHTML=q.scenes.map((ne,je)=>`<section class="jpy5-scene-block">
      <header class="jpy5-scene-head">
        <div class="jpy5-scene-title"><span lang="ja">${o(ne.label)}</span>${ne.zhLabel?` · ${o(ne.zhLabel)}`:""}</div>
        ${W&&Number.isFinite(ne.start)&&Number.isFinite(ne.end)?`<button type="button" class="jpy5-scene-play" data-play-scene="${o(ne.id)}" aria-pressed="${h?.kind==="scene"&&h.id===ne.id}" aria-label="播放場景 ${je+1}">▶ 播放本段</button>`:""}
      </header>
      <div class="jpy5-dialogue-list">
        ${ne.lines.map(se=>{let Oe=te||_.has(se.id),xe=h?.kind==="line"&&h.id===se.id,Ke=W&&Number.isFinite(se.start)&&Number.isFinite(se.end),Ve=Sn(se.tokens),U=J.get(se.speaker)??0;return`<article class="jpy5-dialogue-card${xe?" is-playing":""}" data-line-id="${o(se.id)}">
            <div class="jpy5-dialogue-head">
              <span class="jpy5-speaker-badge" data-speaker-tone="${U}" lang="ja">${ts(se.speaker,K)}</span>
              <div class="jpy5-line-tools">
                ${Ke?`<button type="button" class="jpy5-line-btn" data-play-line="${o(se.id)}" aria-pressed="${xe}" title="播放這一句" aria-label="播放這一句">${xe?"⏹":"▶"}</button>`:""}
                <button type="button" class="jpy5-line-btn" data-peek-line="${o(se.id)}" aria-pressed="${Oe}" title="查看翻譯">譯</button>
                ${Ve?`<button type="button" class="jpy5-line-btn" data-focus-id="${o(Ve)}" title="表現筆記" aria-label="查看表現筆記">筆</button>`:""}
              </div>
            </div>
            <p class="jpy5-utterance" lang="ja">${pa(se.tokens,K,"jpy5-focus-phrase")}</p>
            ${Oe&&se.zh?`<p class="jpy5-line-zh">${o(se.zh)}</p>`:""}
          </article>`}).join("")}
      </div>
    </section>`).join("")}P(Q,"click",J=>{let ne=J.target.closest("[data-focus-id]");if(ne){V(ne.dataset.focusId);return}let je=J.target.closest("[data-play-scene]");if(je){let xe=q?.scenes?.find(Ke=>Ke.id===je.dataset.playScene);xe&&H("scene",xe.id,xe.label,xe.start,xe.end);return}let se=J.target.closest("[data-play-line]");if(se){for(let xe of q?.scenes||[]){let Ke=xe.lines.find(Ve=>Ve.id===se.dataset.playLine);if(Ke){H("line",Ke.id,Ke.speaker,Ke.start,Ke.end);return}}return}let Oe=J.target.closest("[data-peek-line]");if(Oe){let xe=Oe.dataset.peekLine;if(te){te=!1,Te.setAttribute("aria-pressed","false");for(let Ke of q?.scenes||[])for(let Ve of Ke.lines)Ve.id!==xe&&_.add(Ve.id)}else _.has(xe)?_.delete(xe):_.add(xe);I()}});function F(){let J=q?.part2?.sections||[];if(!J.length){ve.innerHTML='<div class="jpy5-empty-card"><p>本課暫未加入課本活動。</p></div>';return}let ne=J.reduce((se,Oe)=>se+Oe.questions.length,0),je=J.reduce((se,Oe)=>se+Oe.questions.filter(xe=>x.get(xe.id)===xe.answer).length,0);ve.innerHTML=`<div class="jpy5-activity-banner">
      <p>${o(q.part2.intro||"2. 聞いてみましょう")}</p>
      <div class="jpy5-activity-score">
        <span>答對 ${je} / ${ne} 題</span>
        ${x.size?'<button type="button" class="jpy5-secondary-btn" data-reset-activities>重新作答</button>':""}
      </div>
    </div>
    ${J.map(se=>{let Oe=se.id==="content"?"內容理解":se.id==="expression"?"表現理解":se.title;return`<section class="jpy5-activity-section" id="l05-listen-sec-${o(se.id)}" tabindex="-1">
        <h2>2. 聞いてみましょう · ${o(Oe)}</h2>
        ${se.questions.map(xe=>{let Ke=x.has(xe.id)?x.get(xe.id):null,Ve=xe.options.length===2;return`<article class="jpy5-question-card">
            <p class="jpy5-question-prompt">${o(xe.prompt)}</p>
            <div class="jpy5-choice-grid${Ve?" is-binary":""}">
              ${xe.options.map((U,ze)=>{let Fe="jpy5-choice-btn";return Ke!==null&&(ze===xe.answer?Fe+=" is-correct":ze===Ke&&(Fe+=" is-wrong")),`<button type="button" class="${Fe}" data-quiz-q="${o(xe.id)}" data-quiz-opt="${ze}"${Ke!==null?" disabled":""}>
                  ${Ve?"":`<span class="jpy5-choice-letter">${String.fromCharCode(65+ze)}</span>`}
                  <span>${o(U)}</span>
                </button>`}).join("")}
            </div>
            ${Ke!==null?`<div class="jpy5-feedback-box${Ke===xe.answer?"":" is-wrong"}">
              <strong>${Ke===xe.answer?"答對了":"再核對原對話"}：</strong>${o(xe.explain)}
            </div>`:""}
          </article>`}).join("")}
      </section>`}).join("")}`,E?E.updateActive():E=Aa({host:Ce,sidebarMount:ve,title:"課本活動目錄",ariaLabel:"課本活動目錄",idPrefix:"l05-listen-toc",signal:oe.signal,items:J.map((se,Oe)=>({targetId:`l05-listen-sec-${se.id}`,group:"2. 聞いてみましょう",badge:`${Oe+1}`,label:se.id==="content"?"內容理解":se.id==="expression"?"表現理解":se.title,meta:`${se.questions.length} 題`}))})}P(ve,"click",J=>{if(J.target.closest("[data-reset-activities]")){x.clear(),Wr(k,x),F();return}let ne=J.target.closest("[data-quiz-q]");ne&&(x.set(ne.dataset.quizQ,Number(ne.dataset.quizOpt)),Wr(k,x),F())});function he(){let J=q?.focusExpressions||[];if(!J.length){He.innerHTML='<div class="jpy5-empty-card"><p>本課暫未加入重點句子。</p></div>';return}He.innerHTML=`<div class="jpy5-grammar-main">
      ${J.map(ne=>{let je=R.has(ne.id),se=_e(ne.id),Oe=se&&W&&Number.isFinite(se.start)&&Number.isFinite(se.end),xe=se&&h?.kind==="line"&&h.id===se.id;return`<article class="jpy5-note-card">
          <div class="jpy5-note-topline">
            <span class="jpy5-note-num">重點表現 ${o(ne.num)}</span>
            <div style="display:flex;gap:6px;align-items:center">
              ${Oe?`<button type="button" class="jpy5-secondary-btn" data-play-line="${o(se.id)}" data-focus-play aria-pressed="${xe}">${xe?"⏹ 停止":"▶ 聽原句"}</button>`:""}
              <button type="button" class="jpy5-secondary-btn" data-star-id="${o(ne.id)}" aria-pressed="${je}" aria-label="收藏重點句">${je?"★ 已收藏":"☆ 收藏"}</button>
            </div>
          </div>
          <h2 class="jpy5-note-pattern" lang="ja">${o(ne.jp)}</h2>
          <p class="jpy5-note-meaning">${o(ne.zh)}</p>
          <div class="jpy5-note-formation"><strong>使用情境</strong>${o(ne.use)}</div>
          <p style="margin:0;line-height:1.75;font-size:.92rem">${o(ne.point)}</p>
        </article>`}).join("")}
    </div>`}P(He,"click",J=>{let ne=J.target.closest("[data-star-id]");if(ne){let se=ne.dataset.starId;R.has(se)?R.delete(se):R.add(se),Ca(k,R),he();return}let je=J.target.closest("[data-play-line]");if(je)for(let se of q?.scenes||[]){let Oe=se.lines.find(xe=>xe.id===je.dataset.playLine);if(Oe){H("line",Oe.id,Oe.speaker,Oe.start,Oe.end);return}}});async function ie(){let J=n?.dialogueId||t?.local?.listening?.dialogueId,ne=N?.publicListening,je=null;if(J)try{je=await(await s(r(J),"application/json")).json()}catch{je=null}if((!je||je.version!==1)&&ne&&!oe.signal.aborted)try{let se=await fetch(ne,{cache:"no-cache",mode:"cors",credentials:"omit",signal:oe.signal});se.ok&&(je=await se.json())}catch{je=null}if(!oe.signal.aborted){if(je?.version!==1||!Array.isArray(je.scenes)){pe.hidden=!0,ce.hidden=!0,Q.hidden=!1;let se=C.querySelector('[data-listen-tab="activities"]');se&&(se.hidden=!0),ue&&(ue.hidden=!0),Q.innerHTML=`<article class="jpy5-empty-card">
        <h2 style="margin:0 0 8px;font-size:1.1rem">第 ${b} 課「話す・聞く」腳本整理中</h2>
        <p style="margin:0 0 14px;color:var(--book-muted)">${W?"你可先使用下方播放器聆聽本課課本原聲，或切換至本課閱讀、生字、文法與練習。":"本課音訊整理中。"}</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <a class="jpy5-primary-btn" href="${we(k,"reading")}">前往本課閱讀 →</a>
          <a class="jpy5-secondary-btn" href="${we("y4-intermediate-1-l05","listening")}">查看第 5 課完整聽力範例</a>
        </div>
      </article>`;return}q=je,pe.hidden=!0,ce.hidden=!1,Q.hidden=!1,q.title&&(Se.innerHTML=Jt(q.title,q.titleTokens,K)),q.printedPages?.length&&(ae.textContent=`大家的日本語 ${S}，第 ${b} 課「話す・聞く」（印刷第 ${q.printedPages.join("、")} 頁）。原聲（${q.trackLabel||"MP3 18"}）由天天日文提供。`),le(),I(),F(),he()}}return $e("dialogue"),ie(),{focusTarget:Se,dispose(){E?.dispose(),oe.abort(),ke(),p&&(p.pause(),p.removeAttribute("src"),p.load())}}}var ss="jp-study-intermediate-reader-text-size-v1",Oi="jp-study-theme";function Di(){try{let e=Number(localStorage.getItem(ss));return e>=.95&&e<=1.9?e:1.05}catch{return 1.05}}function Fi(e){try{localStorage.setItem(ss,String(e))}catch{}}function za(e,t,a,n){if(!e)return"";let r=/^y(\d)-intermediate-1-l(\d{2})$/.exec(e);if(!r)return"";let[,s,i]=r;return`<a href="${we(e,n)}">${t}<small>第 ${s} 學年 · ${o(a)} · 第 ${Number(i)} 課</small></a>`}function Wt(e){let t=[...e];for(let a=t.length-1;a>0;a-=1){let n=Math.floor(Math.random()*(a+1));[t[a],t[n]]=[t[n],t[a]]}return t}function _i(e){if(!e)return"";let t=[];return e.bookmarked&&t.push('<span class="study-badge is-star">★</span>'),e.status==="known"?t.push('<span class="study-badge is-known">已熟</span>'):e.status==="hard"&&t.push('<span class="study-badge is-hard">待溫</span>'),t.join("")}function is(e,t){if(It(t?.metadata?.key))return Ki(e,t);let{lesson:a,metadata:n,type:r,records:s=[],references:i=[],lessonQuestions:l=[],reviewProgress:y={cards:{}},itemId:d=null,openReview:v,openTools:k,savePosition:S,speak:b}=t,{key:j,year:T,course:N,lesson:W,title:re,previousKey:B,nextKey:D}=n,oe=new AbortController,P=(ae,Ee,qe)=>ae?.addEventListener(Ee,qe,{signal:oe.signal}),K=Di(),te=e.ownerDocument.createElement("section");te.id="intermediate-study-entry",te.className="intermediate-study-shell",te.dataset.lessonKey=j,te.dataset.view=r,te.style.setProperty("--intermediate-text-size",`${K}rem`);let u=r==="vocabulary"?`生字表 · ${s.length} 詞`:r==="grammar"?`文法重點 · ${s.length} 項`:"本課綜合練習";te.innerHTML=`<header class="intermediate-header">
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${nt(T,j)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="intermediate-study-menu">
            <span>第 ${W} 課 · ${o(re)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="intermediate-study-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${T} 學年 · ${o(N)}</p>
            ${pt.map(ae=>`<a href="${we(ae.key,r)}"${ae.key===j?' aria-current="page"':""}>
              <span>第 ${ae.lesson} 課 · ${o(ae.title)}</span>${ae.key===j?"<small>目前</small>":""}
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
      ${Object.entries(Qe).map(([ae,Ee])=>`<a href="${we(j,ae)}"${ae===r?' aria-current="page"':""}>${Ee}</a>`).join("")}
    </nav>
  </header>

  <div class="intermediate-study-body" data-study-body>
    <div class="intermediate-title-block">
      <p class="intermediate-kicker">第 ${T} 學年 · ${o(N)} · 第 ${W} 課</p>
      <h1 class="official-reader-title" tabindex="-1">${o(u)}</h1>
    </div>
    <div data-study-main></div>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${za(B,"← 上一課",N,r)}${za(D,"下一課 →",N,r)}
    </nav>
  </div>`,e.replaceChildren(te);let O=ae=>te.querySelector(ae),_=O(".official-reader-title"),R=O("[data-study-main]"),x=O("[data-lesson-picker-group]"),q=O("[data-lesson-picker]"),E=O("[data-lesson-picker-menu]"),m=O("[data-reader-display-group]"),C=O("[data-reader-display]"),$=O("[data-reader-display-settings]"),Se=O("[data-reader-smaller]"),ce=O("[data-reader-larger]"),pe=O("[data-reader-theme]"),Q=O("[data-intermediate-tools]");function Ce(){pe.textContent=document.documentElement.dataset.theme==="dark"?"切換米白模式":"切換夜間模式"}function ve(ae){K=Math.min(1.6,Math.max(.95,Math.round((K+ae)*100)/100)),te.style.setProperty("--intermediate-text-size",`${K}rem`),Se.disabled=K<=.95,ce.disabled=K>=1.6,ae&&Fi(K)}ve(0),Ce(),P(q,"click",()=>{let ae=q.getAttribute("aria-expanded")==="true";q.setAttribute("aria-expanded",String(!ae)),E.hidden=ae,C.setAttribute("aria-expanded","false"),$.hidden=!0}),P(C,"click",()=>{let ae=C.getAttribute("aria-expanded")==="true";C.setAttribute("aria-expanded",String(!ae)),$.hidden=ae,q.setAttribute("aria-expanded","false"),E.hidden=!0}),P(document,"click",ae=>{!$.hidden&&!m.contains(ae.target)&&(C.setAttribute("aria-expanded","false"),$.hidden=!0),!E.hidden&&!x.contains(ae.target)&&(q.setAttribute("aria-expanded","false"),E.hidden=!0)}),P(Se,"click",()=>ve(-.1)),P(ce,"click",()=>ve(.1)),P(pe,"click",()=>{let ae=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=ae;try{localStorage.setItem(Oi,ae)}catch{}Ce()}),P(Q,"click",()=>k?.());let He=y?.cards||{};if(r==="vocabulary"){let se=function(U=null){let ze=be.find(Ie=>Ie.id===Pe)||be[0],Fe=s.filter(ze.match);if(Ne==="wrong"?Fe=Fe.filter(Ie=>G.status[Ie.id]==="wrong"):Ne==="right"?Fe=Fe.filter(Ie=>G.status[Ie.id]==="right"):Ne==="starred"&&(Fe=Fe.filter(Ie=>G.stars.has(Ie.id))),A=G.shuffled?Wt(Fe):Fe,U){let Ie=A.findIndex(Xe=>Xe.id===U);w=Ie>=0?Ie:0}else w=Math.min(w,Math.max(0,A.length-1));p=!1,xe(),Oe()},Oe=function(){let U=s.filter(Ie=>G.status[Ie.id]==="right").length,ze=s.filter(Ie=>G.status[Ie.id]==="wrong").length,Fe=G.stars.size;J.innerHTML=`<span><strong>${s.length}</strong> 全部詞彙</span>
        <span><strong>${U}</strong> 答對</span>
        <span><strong>${ze}</strong> 答錯</span>
        <span><strong>${Fe}</strong> 收藏</span>`,Te.textContent=A.length?`第 ${w+1} / ${A.length} 張 · 答對 ${U} · 答錯 ${ze} · 收藏 ${Fe}`:`目前篩選無符合詞彙（共 ${s.length} 詞）`,ne.max=String(Math.max(1,A.length)),ne.value=A.length?String(w+1):"",je.textContent=`/ ${A.length}`},xe=function(){let U=A[w];if(!U){H.textContent="沒有符合條件的卡片",le.innerHTML='<p class="vocab-wb-empty">請在「設定」切換回「全部」或其他分類。</p>',$e.hidden=!0,de.hidden=!0,g.disabled=!0,Le.setAttribute("aria-pressed","false"),Y.textContent="☆",Oe();return}g.disabled=!1,de.hidden=!1;let ze=G.status[U.id],Fe=ze==="right"?" · ✓ 已答對":ze==="wrong"?" · ✕ 待重溫":"";H.textContent=`${w+1} / ${A.length}${U.section?` · ${U.section}`:""}${U.category?` · ${U.category}`:""}${Fe}`;let Ie=G.direction==="reverse"&&U.kanji,Xe=Ie?U.kanji:U.kana||U.kanji,it=Ie?U.kana:U.kanji&&U.kanji!==U.kana?U.kanji:"";le.innerHTML=`<div class="vocab-front-main" lang="ja">${o(Xe)}</div>`,$e.innerHTML=`${it?`<div class="vocab-back-alt" lang="ja">${o(it)}</div>`:""}
        <div class="vocab-back-zh">${o(U.meaningZh||"")}</div>
        ${bt(U)}`,$e.hidden=!p,g.setAttribute("aria-expanded",String(p)),de.textContent=p?"點擊或按 Space 回到正面":"點擊或按 Space 翻面";let tt=G.stars.has(U.id);Le.setAttribute("aria-pressed",String(tt)),Y.textContent=tt?"★":"☆",Oe()},Ke=function(){let U=be.find(Ie=>Ie.id===h)||be[0],ze=Z.trim().toLowerCase(),Fe=s.filter(Ie=>U.match(Ie)?ze?[Ie.kanji,Ie.kana,Ie.meaningZh,Ie.category].some(Xe=>typeof Xe=="string"&&Xe.toLowerCase().includes(ze)):!0:!1);if(I.textContent=`顯示 ${Fe.length} / ${s.length} 詞`,!Fe.length){_e.innerHTML='<p class="study-empty">找不到符合條件的詞彙。</p>';return}_e.innerHTML=Fe.map((Ie,Xe)=>{let it=G.status[Ie.id],tt=G.stars.has(Ie.id);return`<div class="vocab-list-item${A[w]?.id===Ie.id?" is-current":""}" id="source-${o(Ie.id)}">
          <button type="button" class="vocab-list-row" data-pick-word="${o(Ie.id)}">
            <span class="vocab-list-num">${Ie.sourceOrder||Xe+1}</span>
            <div class="vocab-list-info">
              <strong class="vocab-list-jp-main" lang="ja">${o(Ie.kanji||Ie.kana)}</strong>
              ${Ie.kanji&&Ie.kana&&Ie.kanji!==Ie.kana?`<span class="vocab-list-kana" lang="ja">${o(Ie.kana)}</span>`:""}
              <span class="vocab-list-zh">${o(Ie.meaningZh||"")}</span>
              <span class="vocab-list-meta">
                ${Ie.category?`<span>${o(Ie.category)}</span>`:""}
                ${Ie.section?`<span>${o(Ie.section)}</span>`:""}
                ${tt?'<span class="is-star">★</span>':""}
                ${it==="right"?'<span class="is-ok">✓</span>':it==="wrong"?'<span class="is-err">✕</span>':""}
              </span>
            </div>
          </button>
          <button type="button" class="vocab-wb-speak-btn" data-speak-word="${o(Ie.id)}" aria-label="朗讀 ${o(Ie.kanji||Ie.kana)}" title="朗讀發音">${Ee}</button>
        </div>`}).join("")},Ve=function(U){A.length&&(w=(w+U+A.length)%A.length,p=!1,xe(),fe.hidden||Ke())},ae=`jp-study-vocab-wb-v2:${j}`,Ee='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>',qe=U=>{if(!U)return;let ze=U.kana||U.kanji||"";if(ze){if(typeof b=="function"){b(ze);return}try{window.speechSynthesis?.cancel();let Fe=new SpeechSynthesisUtterance(ze);Fe.lang="ja-JP",window.speechSynthesis?.speak(Fe)}catch{}}},G=(()=>{try{let U=JSON.parse(localStorage.getItem(ae)||"{}");return{status:U.status&&typeof U.status=="object"?U.status:{},stars:new Set(Array.isArray(U.stars)?U.stars:[]),direction:U.direction==="normal"?"normal":"reverse",shuffled:!!U.shuffled}}catch{return{status:{},stars:new Set,direction:"reverse",shuffled:!1}}})(),Re=()=>{try{localStorage.setItem(ae,JSON.stringify({status:G.status,stars:[...G.stars],direction:G.direction,shuffled:G.shuffled}))}catch{}},be=[{id:"all",label:"全部",match:()=>!0},{id:"grammar",label:"文法",match:U=>U.section==="文法・練習"},{id:"speaking",label:"會話",match:U=>U.section==="話す・聞く"},{id:"reading",label:"閱讀",match:U=>U.section==="読む・書く"},{id:"proper",label:"固有名詞",match:U=>U.section==="固有名詞"}].filter(U=>U.id==="all"||s.some(U.match)),Pe="all",Ne="all",A=[...s],w=0,p=!1,h="all",Z="",ye=te.querySelector(".intermediate-title-block");ye&&(ye.hidden=!0),R.innerHTML=`<div class="vocab-wb">
      <header class="vocab-wb-heading">
        <div>
          <p class="vocab-wb-kicker">第 ${T} 學年 · ${o(N)} · 第 ${W} 課</p>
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
              ${be.map(U=>`<option value="${U.id}">${U.id==="all"?"全部分類":o(U.label)}</option>`).join("")}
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
            ${be.map(U=>{let ze=s.filter(U.match).length;return`<button type="button" data-vocab-section="${U.id}" aria-pressed="${U.id==="all"}">${o(U.label)} ${ze}</button>`}).join("")}
          </div>
        </fieldset>
        <fieldset class="vocab-setting-field">
          <legend>翻卡方向與次序</legend>
          <div class="vocab-mode-row">
            <div class="vocab-segmented">
              <button type="button" data-vocab-dir="reverse" aria-pressed="${G.direction==="reverse"}">漢字 → 假名・中文</button>
              <button type="button" data-vocab-dir="normal" aria-pressed="${G.direction==="normal"}">假名 → 漢字・中文</button>
            </div>
            <button type="button" class="vocab-wb-btn" data-vocab-shuffle aria-pressed="${G.shuffled}">${G.shuffled?"隨機模式":"循序模式"}</button>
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
    </div>`;let ke=R.querySelector("[data-vocab-card-col]"),g=R.querySelector("[data-vocab-card]"),L=R.querySelector("[data-card-speak]"),H=R.querySelector("[data-card-kicker]"),le=R.querySelector("[data-card-front]"),$e=R.querySelector("[data-card-back]"),de=R.querySelector("[data-flip-hint]"),Te=R.querySelector("[data-vocab-progress]"),Le=R.querySelector('[data-act="star"]'),Y=R.querySelector("[data-star-icon]"),V=R.querySelector("[data-vocab-list-toggle]"),fe=R.querySelector("#vocab-wb-list-panel"),_e=R.querySelector("[data-vocab-list]"),I=R.querySelector("[data-list-count]"),F=R.querySelector("[data-list-section]"),he=R.querySelector("[data-list-search]"),ie=R.querySelector("#vocab-wb-settings"),J=R.querySelector("[data-vocab-summary]"),ne=R.querySelector("[data-vocab-jump]"),je=R.querySelector("[data-vocab-jump-total]");P(g,"click",()=>{A.length&&(p=!p,xe())}),P(L,"click",U=>{U.stopPropagation(),qe(A[w])}),R.querySelectorAll("[data-act]").forEach(U=>{P(U,"click",()=>{let ze=A[w],Fe=U.dataset.act;if(Fe==="prev")return Ve(-1);if(Fe==="next")return Ve(1);ze&&(Fe==="star"?(G.stars.has(ze.id)?G.stars.delete(ze.id):G.stars.add(ze.id),Re(),xe(),fe.hidden||Ke()):(Fe==="right"||Fe==="wrong")&&(G.status[ze.id]=Fe,Re(),A.length>1?Ve(1):xe(),fe.hidden||Ke()))})}),P(document,"keydown",U=>{if(ie.open)return;let ze=U.target?.tagName;["INPUT","TEXTAREA","SELECT"].includes(ze)||(U.code==="Space"?(U.preventDefault(),A.length&&(p=!p,xe())):U.key==="ArrowLeft"?Ve(-1):U.key==="ArrowRight"&&Ve(1))}),P(V,"click",()=>{let U=fe.hidden;fe.hidden=!U,ke.hidden=U,V.setAttribute("aria-expanded",String(U)),V.textContent=U?"返回記憶卡":"詞表與搜尋",U&&Ke()}),P(F,"change",()=>{h=F.value,Ke()}),P(he,"input",()=>{Z=he.value,Ke()}),P(_e,"click",U=>{let ze=U.target.closest("[data-speak-word]");if(ze){U.stopPropagation();let it=s.find(tt=>tt.id===ze.dataset.speakWord);it&&qe(it);return}let Fe=U.target.closest("[data-pick-word]");if(!Fe)return;let Ie=Fe.dataset.pickWord,Xe=A.findIndex(it=>it.id===Ie);Xe>=0?(w=Xe,p=!1,xe()):(Pe="all",Ne="all",se(Ie)),fe.hidden=!0,ke.hidden=!1,V.setAttribute("aria-expanded","false"),V.textContent="詞表與搜尋"}),P(R.querySelector("[data-vocab-settings-open]"),"click",()=>ie.showModal?.()),P(R.querySelector("[data-open-global-deck]"),"click",()=>{S?.(),v?.(a,"vocabulary")}),ie.querySelectorAll("[data-vocab-section]").forEach(U=>{P(U,"click",()=>{Pe=U.dataset.vocabSection,ie.querySelectorAll("[data-vocab-section]").forEach(ze=>ze.setAttribute("aria-pressed",String(ze===U))),se()})}),ie.querySelectorAll("[data-vocab-dir]").forEach(U=>{P(U,"click",()=>{G.direction=U.dataset.vocabDir,Re(),ie.querySelectorAll("[data-vocab-dir]").forEach(ze=>ze.setAttribute("aria-pressed",String(ze===U))),p=!1,xe()})}),P(ie.querySelector("[data-vocab-shuffle]"),"click",U=>{G.shuffled=!G.shuffled,Re(),U.currentTarget.setAttribute("aria-pressed",String(G.shuffled)),U.currentTarget.textContent=G.shuffled?"隨機模式":"循序模式",se()}),ie.querySelectorAll("[data-vocab-filter]").forEach(U=>{P(U,"click",()=>{Ne=U.dataset.vocabFilter,ie.querySelectorAll("[data-vocab-filter]").forEach(ze=>ze.setAttribute("aria-pressed",String(ze===U))),se()})}),P(ne,"change",()=>{let U=Number(ne.value);Number.isInteger(U)&&U>=1&&U<=A.length&&(w=U-1,p=!1,xe())}),P(ie.querySelector("[data-vocab-reset]"),"click",()=>{G.status={},G.stars.clear(),Re(),Ne="all",ie.querySelectorAll("[data-vocab-filter]").forEach(U=>U.setAttribute("aria-pressed",String(U.dataset.vocabFilter==="all"))),se(),fe.hidden||Ke()}),d?se(d):se()}if(r==="grammar"){let Me=function(){let G=s.map((be,Pe)=>{let Ne=He[`grammar:${be.id}`]||He[be.id],A=Array.isArray(be.examples)?be.examples:[];return`<article class="study-grammar-card" id="source-${o(be.id)}" tabindex="-1">
          <div class="study-grammar-head">
            <span class="study-grammar-num">文法 ${String(Pe+1).padStart(2,"0")}</span>
            <span class="study-badges">${_i(Ne)}</span>
          </div>
          <h2 class="study-grammar-pattern" lang="ja">${o(be.pattern||be.title||"")}</h2>
          ${be.meaningZh?`<p class="study-grammar-meaning">${o(be.meaningZh)}</p>`:""}
          ${be.explanationZh?`<p class="study-grammar-explain">${o(be.explanationZh)}</p>`:""}
          ${A.length?`<div class="study-grammar-examples">
            ${A.map(w=>`<div class="study-example-row">
              <p class="study-ex-ja" lang="ja">${o(w.ja||"")}</p>
              ${w.zh?`<p class="study-ex-zh"${ae?" hidden":""}>${o(w.zh)}</p>`:""}
            </div>`).join("")}
          </div>`:""}
          ${A.length?"":bt(be)}
          <div class="study-card-foot">
            <button type="button" class="study-mini-action" data-material-review="${o(be.id)}">溫習這張卡 →</button>
          </div>
        </article>`}).join(""),Re=i.length?`<section class="study-ref-section">
        <h3>學校補充資料</h3>
        ${i.map(be=>`<article class="study-grammar-card" id="source-${o(be.id)}" tabindex="-1">
          <h4 lang="ja">${o(be.title||be.pattern||"")}</h4>
          ${be.meaningZh?`<p class="study-grammar-meaning">${o(be.meaningZh)}</p>`:""}
          ${be.explanationZh?`<p class="study-grammar-explain">${o(be.explanationZh)}</p>`:""}
          ${bt(be)}
        </article>`).join("")}
      </section>`:"";Ee.innerHTML=G+Re},ae=!1;R.innerHTML=`<div class="study-toolbar">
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
          ${s.map((G,Re)=>`<li><button type="button" data-jump-grammar="source-${o(G.id)}">
            <span>${String(Re+1).padStart(2,"0")}</span>
            <span lang="ja">${o(G.pattern||G.title||"")}</span>
          </button></li>`).join("")}
        </ol>
      </aside>
    </div>`;let Ee=R.querySelector("[data-grammar-list]"),qe=R.querySelector("[data-toggle-ex-zh]");P(qe,"click",()=>{ae=!ae,qe.setAttribute("aria-pressed",String(ae)),Me()}),P(R.querySelector("[data-open-deck]"),"click",()=>{S?.(),v?.(a,"grammar")}),R.querySelectorAll("[data-jump-grammar]").forEach(G=>{P(G,"click",()=>{te.querySelector(`#${CSS.escape(G.dataset.jumpGrammar)}`)?.scrollIntoView({behavior:"smooth",block:"start"})})}),P(Ee,"click",G=>{let Re=G.target.closest("[data-material-review]");Re&&(S?.(),v?.(a,"grammar",Re.dataset.materialReview))}),Me()}if(r==="exercises"){let Pe=function(w,p=null){qe=w;let h=p||(w==="vocab"?ae:w==="grammar"?Ee:l),Z=p?p.length:w==="all10"?10:5;Me=Wt(h).slice(0,Math.min(Z,h.length)),G=0,Re=null,be=[],A()},A=function(){if(!Me.length){Ne.innerHTML='<p class="study-empty">本課暫時沒有可用練習題。</p>';return}if(G>=Me.length){let ke=be.filter(H=>H.correct).length,g=be.filter(H=>!H.correct).map(H=>H.q),L=Math.round(ke/Me.length*100);Ne.innerHTML=`<article class="study-quiz-summary">
          <p class="study-summary-score">${ke} / ${Me.length}</p>
          <h2>${L>=80?"太棒了！掌握得非常穩固":L>=60?"不錯！再重溫錯題就更穩了":"繼續加油！先看看錯題解說"}</h2>
          <p class="study-summary-pct">正確率 ${L}%</p>
          <div class="study-summary-actions">
            ${g.length?`<button type="button" class="course-primary" data-retry-wrong>重做錯題 (${g.length} 題)</button>`:""}
            <button type="button" class="${g.length?"study-pill-btn":"course-primary"}" data-restart-quiz>再來一組新題目</button>
          </div>
          <ol class="study-summary-list">
            ${be.map((H,le)=>`<li class="${H.correct?"is-ok":"is-err"}">
              <span>${H.correct?"✓":"✗"} 第 ${le+1} 題：${o(H.q.prompt)}</span>
              <small>正確答案：${o(H.q.options.find($e=>$e.id===H.q.answerId)?.text||"")}</small>
            </li>`).join("")}
          </ol>
        </article>`,Ne.querySelector("[data-retry-wrong]")?.addEventListener("click",()=>Pe(qe,g),{signal:oe.signal}),Ne.querySelector("[data-restart-quiz]")?.addEventListener("click",()=>Pe(qe),{signal:oe.signal});return}let w=Me[G],p=Re!==null,h=p&&Re===w.answerId,Z=Math.round((G+(p?1:0))/Me.length*100),ye=we(j,w.module,w.sourceId);Ne.innerHTML=`<article class="study-quiz-card">
        <div class="study-quiz-head">
          <span>第 ${G+1} / ${Me.length} 題 · ${Qe[w.module]||"綜合"}</span>
          <span>答對 ${be.filter(ke=>ke.correct).length} 題</span>
        </div>
        <div class="study-quiz-bar"><span style="width:${Z}%"></span></div>
        <h2 class="study-quiz-prompt" lang="ja">${o(w.prompt)}</h2>
        <div class="study-quiz-options">
          ${w.options.map((ke,g)=>{let L="study-quiz-opt";return p&&(ke.id===w.answerId?L+=" is-correct":ke.id===Re&&(L+=" is-wrong")),`<button type="button" class="${L}" data-opt-id="${o(ke.id)}" ${p?"disabled":""}>
              <span class="opt-letter">${String.fromCharCode(65+g)}</span>
              <span>${o(ke.text)}</span>
            </button>`}).join("")}
        </div>
        ${p?`<div class="study-quiz-feedback ${h?"is-ok":"is-err"}">
          <strong>${h?"✓ 答對了！":`✗ 正確答案：${o(w.options.find(ke=>ke.id===w.answerId)?.text||"")}`}</strong>
          ${w.explanationZh?`<p>${o(w.explanationZh)}</p>`:""}
          ${w.example?.ja?`<blockquote><p lang="ja">${o(w.example.ja)}</p><p>${o(w.example.zh||"")}</p></blockquote>`:""}
          <div class="study-feedback-foot">
            <a href="${ye}">回看本課${Qe[w.module]||"教材"}來源 →</a>
            <button type="button" class="course-primary" data-next-q>${G+1===Me.length?"查看練習成績 →":"下一題 →"}</button>
          </div>
        </div>`:""}
      </article>`,Ne.querySelectorAll("[data-opt-id]").forEach(ke=>{ke.addEventListener("click",()=>{Re=ke.dataset.optId,be.push({q:w,answerId:Re,correct:Re===w.answerId}),A()},{signal:oe.signal})}),Ne.querySelector("[data-next-q]")?.addEventListener("click",()=>{G+=1,Re=null,A()},{signal:oe.signal})},ae=l.filter(w=>w.module==="vocabulary"),Ee=l.filter(w=>w.module==="grammar"),qe="quick5",Me=[],G=0,Re=null,be=[];R.innerHTML=`<div class="study-quiz-layout">
      <div class="study-quiz-main">
        <div class="study-filter-chips" data-quiz-modes role="group" aria-label="選擇練習模式">
          <button type="button" data-qmode="quick5" aria-pressed="true">⚡ 快速 5 題</button>
          <button type="button" data-qmode="vocab" aria-pressed="false" ${ae.length?"":"disabled"}>生字測驗 (${ae.length})</button>
          <button type="button" data-qmode="grammar" aria-pressed="false" ${Ee.length?"":"disabled"}>文法測驗 (${Ee.length})</button>
          <button type="button" data-qmode="all10" aria-pressed="false">🔥 進階 10 題</button>
        </div>
        <div class="study-quiz-stage" data-quiz-stage></div>
      </div>
      <aside class="study-quiz-aside" aria-label="本課其他練習入口">
        <div class="study-aside-card">
          <h3>本課更多練習</h3>
          <p>結合課文閱讀與課本原聲對話，完整鞏固第 ${W} 課。</p>
          <div class="study-aside-links">
            <a href="${we(j,"reading")}?mode=questions">📖 閱讀理解練習（${o(re)}）→</a>
            <a href="${we(j,"listening")}">🎧 聆聽理解練習（話す・聞く）→</a>
            <button type="button" data-aside-cards>🃏 開啟本課全部閃卡</button>
          </div>
        </div>
      </aside>
    </div>`;let Ne=R.querySelector("[data-quiz-stage]");R.querySelectorAll("[data-qmode]").forEach(w=>{P(w,"click",()=>{R.querySelectorAll("[data-qmode]").forEach(p=>p.setAttribute("aria-pressed",String(p===w))),Pe(w.dataset.qmode)})}),P(R.querySelector("[data-aside-cards]"),"click",()=>{S?.(),v?.(a,"all")}),Pe("quick5")}let ue=_;if(d){let ae=te.querySelector(`#source-${CSS.escape(d)}`);ae&&(ue=ae,requestAnimationFrame(()=>ae.scrollIntoView({behavior:"smooth",block:"center"})))}return{focusTarget:ue,dispose(){oe.abort()}}}function rs(e){let t=(e.meaningZh||"").trim(),a=Array.isArray(e.notes)?e.notes.filter(d=>typeof d=="string"&&d.trim()):[],n="",r=t,s=t.split("；").map(d=>d.trim()).filter(Boolean);if(s.length>=2&&/(普通形|た形|意向形|禮貌形|格助詞|＋)/.test(s[0]))s.length>=3&&/(普通形|＋)/.test(s[1])?(n=`${s[0]}；${s[1]}`,r=s.slice(2).join("；")):(n=s[0],r=s.slice(1).join("；"));else{let d=/^(移動動詞た形＋ところ|意向形＋とする／しない)，(.+)$/.exec(t);if(d)n=d[1],r=d[2];else{let v=/^(意向形＋とする／しない)：(.+)$/.exec(t);v&&(n=v[1],r=v[2])}}let i=a.filter(d=>d!==n&&d!==t),l=[];for(let d of i)d.includes("初級I第21課")?l.push({text:d,href:we("y2-beginner-1-l21","grammar"),linkLabel:"初級 I 第 21 課"}):d.includes("初級II第32課")&&l.push({text:d,href:we("y3-beginner-2-l32","grammar"),linkLabel:"初級 II 第 32 課"});e.id==="y4-l5-g002"?l.push({text:"同課相關句型：比較「05 …のだろうか」（疑問／委婉詢問）與「07 …だろう・…だろうと思う」（推量）。",anchorId:"source-y4-l5-g007"}):e.id==="y4-l5-g007"?l.push({text:"同課相關句型：比較「02 …んじゃない？」（口語確認想法）與「07 …だろう・…だろうと思う」（推量）。",anchorId:"source-y4-l5-g006"}):e.id==="y4-l5-g006"&&l.push({text:"同課相關句型：比較「02 …んじゃない？」與「05 …のだろうか」。",anchorId:"source-y4-l5-g002"});let y=i.filter(d=>!d.includes("初級I第21課")&&!d.includes("初級II第32課"));return{formation:n,meaning:r||t,notes:y,comparisons:l}}function Ki(e,{lesson:t,metadata:a,type:n,records:r=[],grammarRecords:s=[],references:i=[],lessonQuestions:l=[],itemId:y=null,openReview:d,openTools:v,savePosition:k,speak:S}){let{key:b,course:j,lesson:T,title:N,previousKey:W,nextKey:re}=a,B=new AbortController,D=(q,E,m)=>q?.addEventListener(E,m,{signal:B.signal}),oe=e.ownerDocument.createElement("section");oe.id="intermediate-study-entry",oe.className="intermediate-study-shell jpy5-pilot-shell",oe.dataset.lessonKey=b,oe.dataset.view=n,oe.dataset.jpy5Pilot="true";let P='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>',K=n==="vocabulary"?"生字":n==="grammar"?"文法":"練習",te="";n==="vocabulary"?te=`<nav class="jpy5-secondary-nav" aria-label="生字工具">
      <button type="button" data-vocab-tab="cards" aria-pressed="true">生字卡</button>
      <button type="button" data-vocab-tab="list" aria-pressed="false">詞表與搜尋</button>
    </nav>`:n==="grammar"?te=`<nav class="jpy5-secondary-nav" aria-label="文法工具">
      <button type="button" data-grammar-tab="notes" aria-pressed="true">文法筆記</button>
      <button type="button" data-grammar-tab="cards" aria-pressed="false">記憶卡</button>
    </nav>`:te=`<nav class="jpy5-secondary-nav" aria-label="練習工具">
      <button type="button" data-ex-tab="practice" aria-pressed="true">本課練習</button>
      <button type="button" data-ex-tab="quiz" aria-pressed="false">文法測驗</button>
      <button type="button" data-ex-tab="history" aria-pressed="false">測驗紀錄</button>
    </nav>`,oe.innerHTML=`${Ut(a,n)}
  ${te}
  <h1 class="book-sr-only" tabindex="-1">${K}</h1>
  <div data-jpy5-study-slot></div>
  <footer class="jpy5-bottom-footer" data-jpy5-study-footer>
    <div class="jpy5-bottom-shortcuts" data-jpy5-footer-shortcuts></div>
    <details class="jpy5-source-remarks">
      <summary>教材來源與說明</summary>
      <p data-jpy5-source-text></p>
    </details>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${za(W,"← 上一課",j,n)}${za(re,"下一課 →",j,n)}
    </nav>
  </footer>`,e.replaceChildren(oe),qt(oe,{signal:B.signal,initialSize:Bt(1.15),onOpenTools:v});let u=oe.querySelector("[data-jpy5-study-slot]"),O=oe.querySelector("[data-jpy5-footer-shortcuts]"),_=oe.querySelector("[data-jpy5-source-text]"),R=null;if(n==="vocabulary"){let Te=function(){let I=E.matches,F=ve==="list";oe.querySelectorAll("[data-vocab-tab]").forEach(he=>{he.setAttribute("aria-pressed",String(he.dataset.vocabTab===ve))}),qe.classList.toggle("is-split-list",I&&F),Me.hidden=!I&&F,Z.hidden=!F,F&&fe()},Le=function(){let I=r.filter(ne=>$.status[ne.id]==="right").length,F=r.filter(ne=>$.status[ne.id]==="wrong").length,he=I+F,ie=he>0?Math.round(I/he*100):0,J=$.stars.size;w.textContent=`已完成 ${he} / ${r.length} ｜ 正確率 ${ie}%`,le.innerHTML=`<span><strong>${r.length}</strong> 全部詞彙</span>
        <span><strong>${I}</strong> 答對</span>
        <span><strong>${F}</strong> 答錯</span>
        <span><strong>${J}</strong> 收藏</span>`,$e.max=String(Math.max(1,pe.length)),$e.value=pe.length?String(Q+1):"",de.textContent=`/ ${pe.length}`},Y=function(){let I=pe[Q];if(!I){be.textContent="沒有符合條件的卡片",Pe.innerHTML='<p style="color:var(--book-muted)">請在「設定」切換回「全部」或其他分類。</p>',Ne.hidden=!0,A.hidden=!0,G.disabled=!0,Re.hidden=!0,p.setAttribute("aria-pressed","false"),h.textContent="☆",Le();return}G.disabled=!1,Re.hidden=!1,A.hidden=!1;let F=$.status[I.id],he=F==="right"?" · ✓ 已答對":F==="wrong"?" · ✕ 待重溫":"";be.textContent=`${Q+1} / ${pe.length}${I.section?` · ${I.section}`:""}${I.category?` · ${I.category}`:""}${he}`;let ie=$.direction==="reverse"&&I.kanji,J=ie?I.kanji:I.kana||I.kanji,ne=ie?I.kana:I.kanji&&I.kanji!==I.kana?I.kanji:"";Pe.innerHTML=`<div class="jpy5-card-front-main" lang="ja">${o(J)}</div>`,Ne.innerHTML=`${ne?`<div class="jpy5-card-back-kana" lang="ja">${o(ne)}</div>`:""}
        <div class="jpy5-card-back-zh">${o(I.meaningZh||"")}</div>
        ${bt(I)}`,Ne.hidden=!Ce,G.setAttribute("aria-expanded",String(Ce)),A.textContent=Ce?"點擊或按 Space 回到正面":"點擊或按 Space 翻面";let je=$.stars.has(I.id);p.setAttribute("aria-pressed",String(je)),h.textContent=je?"★":"☆",Le()},V=function(I=null){let F=Ee.find(ie=>ie.id===Se)||Ee[0],he=r.filter(F.match);if(ce==="wrong"?he=he.filter(ie=>$.status[ie.id]==="wrong"):ce==="right"?he=he.filter(ie=>$.status[ie.id]==="right"):ce==="starred"&&(he=he.filter(ie=>$.stars.has(ie.id))),pe=$.shuffled?Wt(he):he,I){let ie=pe.findIndex(J=>J.id===I);Q=ie>=0?ie:0}else Q=Math.min(Q,Math.max(0,pe.length-1));Ce=!1,ae(),Y(),Z.hidden||fe()},fe=function(){let I=Ee.find(ie=>ie.id===ue)||Ee[0],F=He.trim().toLowerCase(),he=r.filter(ie=>I.match(ie)?F?[ie.kanji,ie.kana,ie.meaningZh,ie.category].some(J=>typeof J=="string"&&J.toLowerCase().includes(F)):!0:!1);if(ke.textContent=`顯示 ${he.length} / ${r.length}`,!he.length){ye.innerHTML='<p style="padding:18px;margin:0;color:var(--book-muted)">找不到符合條件的詞彙。</p>';return}ye.innerHTML=he.map((ie,J)=>{let ne=$.status[ie.id],je=$.stars.has(ie.id);return`<div class="jpy5-vocab-row${pe[Q]?.id===ie.id?" is-current":""}" id="source-${o(ie.id)}">
          <button type="button" class="jpy5-vocab-pick" data-pick-word="${o(ie.id)}">
            <span class="jpy5-vocab-num">${ie.sourceOrder||J+1}</span>
            <span class="jpy5-vocab-info">
              <strong class="jpy5-vocab-jp" lang="ja">${o(ie.kanji||ie.kana)}</strong>
              ${ie.kanji&&ie.kana&&ie.kanji!==ie.kana?`<span class="jpy5-vocab-kana" lang="ja">${o(ie.kana)}</span>`:""}
              <span class="jpy5-vocab-zh">${o(ie.meaningZh||"")}</span>
              <span class="jpy5-vocab-meta">
                ${ie.category?`<span>${o(ie.category)}</span>`:""}
                ${ie.section?`<span>${o(ie.section)}</span>`:""}
                ${je?"<span>★ 收藏</span>":""}
                ${ne==="right"?"<span>✓ 已答對</span>":ne==="wrong"?"<span>✕ 待重溫</span>":""}
              </span>
            </span>
          </button>
          <button type="button" class="jpy5-row-speak" data-speak-word="${o(ie.id)}" aria-label="朗讀 ${o(ie.kanji||ie.kana)}" title="朗讀發音">${P}</button>
        </div>`}).join("")},_e=function(I){pe.length&&(Q=(Q+I+pe.length)%pe.length,Ce=!1,ae(),Y(),Z.hidden||fe())},q=`jp-study-vocab-wb-v2:${b}`,E=window.matchMedia("(min-width: 960px)");_.textContent=`大家的日本語 ${j}，第 ${T} 課學校詞彙表（共 ${r.length} 詞）。翻卡進度與收藏儲存在本機瀏覽器。`,O.innerHTML='<button type="button" data-open-global-deck>開啟跨課閃卡 →</button>',D(O.querySelector("[data-open-global-deck]"),"click",()=>{k?.(),d?.(t,"vocabulary")});let m=I=>{if(!I)return;let F=I.kana||I.kanji||"";if(F){if(typeof S=="function"){S(F);return}try{window.speechSynthesis?.cancel();let he=new SpeechSynthesisUtterance(F);he.lang="ja-JP",window.speechSynthesis?.speak(he)}catch{}}},$=(()=>{try{let I=JSON.parse(localStorage.getItem(q)||"{}");return{status:I.status&&typeof I.status=="object"?I.status:{},stars:new Set(Array.isArray(I.stars)?I.stars:[]),direction:I.direction==="normal"?"normal":"reverse",shuffled:!!I.shuffled,cardIdx:Number.isInteger(I.cardIdx)?I.cardIdx:0,listQuery:typeof I.listQuery=="string"?I.listQuery:"",listSection:typeof I.listSection=="string"?I.listSection:"all"}}catch{return{status:{},stars:new Set,direction:"reverse",shuffled:!1,cardIdx:0,listQuery:"",listSection:"all"}}})(),Se="all",ce="all",pe=[...r],Q=Math.min(Math.max(0,$.cardIdx),Math.max(0,r.length-1)),Ce=!1,ve="cards",He=$.listQuery,ue=$.listSection,ae=()=>{try{localStorage.setItem(q,JSON.stringify({status:$.status,stars:[...$.stars],direction:$.direction,shuffled:$.shuffled,cardIdx:Q,listQuery:He,listSection:ue}))}catch{}},Ee=[{id:"all",label:"全部",match:()=>!0},{id:"grammar",label:"文法",match:I=>I.section==="文法・練習"},{id:"speaking",label:"會話",match:I=>I.section==="話す・聞く"},{id:"reading",label:"閱讀",match:I=>I.section==="読む・書く"},{id:"proper",label:"固有名詞",match:I=>I.section==="固有名詞"}].filter(I=>I.id==="all"||r.some(I.match));u.innerHTML=`<main class="jpy5-workbook" data-vocab-wb>
      <section class="jpy5-vocab-layout" aria-label="生字學習">
        <div class="jpy5-vocab-card-col" data-vocab-card-col>
          <div class="jpy5-flashcard-wrap">
            <button type="button" class="jpy5-flashcard" data-vocab-card aria-expanded="false" aria-label="點擊翻面">
              <span class="jpy5-flashcard-kicker" data-card-kicker></span>
              <div data-card-front></div>
              <div class="jpy5-card-back" data-card-back hidden></div>
              <small class="jpy5-card-flip-hint" data-flip-hint>點擊或按 Space 翻面</small>
            </button>
            <button type="button" class="jpy5-card-speak" data-card-speak aria-label="朗讀這個生字" title="朗讀發音">${P}</button>
          </div>

          <div class="jpy5-card-actions" role="group" aria-label="記憶卡操作">
            <button type="button" class="is-primary" data-act="prev" aria-label="上一張"><span aria-hidden="true">←</span><small>上一張</small></button>
            <button type="button" class="is-danger" data-act="wrong" aria-label="答錯"><span aria-hidden="true">✕</span><small>答錯</small></button>
            <button type="button" data-act="star" aria-label="收藏" aria-pressed="false"><span aria-hidden="true" data-star-icon>☆</span><small>收藏</small></button>
            <button type="button" class="is-primary" data-act="right" aria-label="答對"><span aria-hidden="true">✓</span><small>答對</small></button>
            <button type="button" class="is-primary" data-act="next" aria-label="下一張"><span aria-hidden="true">→</span><small>下一張</small></button>
          </div>

          <div class="jpy5-under-actions">
            <button type="button" class="jpy5-settings-btn" data-vocab-settings-open aria-haspopup="dialog" aria-controls="l05-vocab-settings">${yn}<span>設定</span></button>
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
              ${Ee.map(I=>`<option value="${I.id}"${ue===I.id?" selected":""}>${I.id==="all"?"全部分類":o(I.label)}</option>`).join("")}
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
            ${Ee.map(I=>`<button type="button" data-vocab-section="${I.id}" aria-pressed="${I.id==="all"}">${o(I.label)} ${r.filter(I.match).length}</button>`).join("")}
          </div>
        </fieldset>
        <fieldset class="vocab-setting-field">
          <legend>翻卡方向與次序</legend>
          <div class="vocab-mode-row">
            <div class="vocab-segmented">
              <button type="button" data-vocab-dir="reverse" aria-pressed="${$.direction==="reverse"}">漢字 → 假名・中文</button>
              <button type="button" data-vocab-dir="normal" aria-pressed="${$.direction==="normal"}">假名 → 漢字・中文</button>
            </div>
            <button type="button" class="jpy5-secondary-btn" data-vocab-shuffle aria-pressed="${$.shuffled}">${$.shuffled?"隨機模式":"循序模式"}</button>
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
    </main>`;let qe=u.querySelector("[data-vocab-wb]"),Me=u.querySelector("[data-vocab-card-col]"),G=u.querySelector("[data-vocab-card]"),Re=u.querySelector("[data-card-speak]"),be=u.querySelector("[data-card-kicker]"),Pe=u.querySelector("[data-card-front]"),Ne=u.querySelector("[data-card-back]"),A=u.querySelector("[data-flip-hint]"),w=u.querySelector("[data-vocab-stats]"),p=u.querySelector('[data-act="star"]'),h=u.querySelector("[data-star-icon]"),Z=u.querySelector("#l05-vocab-list-panel"),ye=u.querySelector("[data-vocab-list]"),ke=u.querySelector("[data-list-count]"),g=u.querySelector("[data-list-search]"),L=u.querySelector("[data-list-section]"),H=u.querySelector("#l05-vocab-settings"),le=u.querySelector("[data-vocab-summary]"),$e=u.querySelector("[data-vocab-jump]"),de=u.querySelector("[data-vocab-jump-total]");oe.querySelectorAll("[data-vocab-tab]").forEach(I=>{D(I,"click",()=>{ve=I.dataset.vocabTab==="list"?"list":"cards",Te()})}),D(E,"change",Te),D(G,"click",()=>{pe.length&&(Ce=!Ce,Y())}),D(Re,"click",I=>{I.stopPropagation(),m(pe[Q])}),u.querySelectorAll("[data-act]").forEach(I=>{D(I,"click",()=>{let F=pe[Q],he=I.dataset.act;if(he==="prev")return _e(-1);if(he==="next")return _e(1);F&&(he==="star"?($.stars.has(F.id)?$.stars.delete(F.id):$.stars.add(F.id),ae(),Y(),Z.hidden||fe()):(he==="right"||he==="wrong")&&($.status[F.id]=he,ae(),pe.length>1?_e(1):Y(),Z.hidden||fe()))})}),D(oe.ownerDocument,"keydown",I=>{if(H.open)return;let F=I.target?.tagName;["INPUT","TEXTAREA","SELECT"].includes(F)||(I.code==="Space"?(I.preventDefault(),pe.length&&(Ce=!Ce,Y())):I.key==="ArrowLeft"?_e(-1):I.key==="ArrowRight"&&_e(1))}),D(L,"change",()=>{ue=L.value,ae(),fe()}),D(g,"input",()=>{He=g.value,ae(),fe()}),D(ye,"click",I=>{let F=I.target.closest("[data-speak-word]");if(F){I.stopPropagation();let ne=r.find(je=>je.id===F.dataset.speakWord);ne&&m(ne);return}let he=I.target.closest("[data-pick-word]");if(!he)return;let ie=he.dataset.pickWord,J=pe.findIndex(ne=>ne.id===ie);J>=0?(Q=J,Ce=!1,ae(),Y()):(Se="all",ce="all",V(ie)),E.matches?fe():(ve="cards",Te())}),D(u.querySelector("[data-vocab-settings-open]"),"click",()=>H.showModal?.()),H.querySelectorAll("[data-vocab-section]").forEach(I=>{D(I,"click",()=>{Se=I.dataset.vocabSection,H.querySelectorAll("[data-vocab-section]").forEach(F=>F.setAttribute("aria-pressed",String(F===I))),V()})}),H.querySelectorAll("[data-vocab-dir]").forEach(I=>{D(I,"click",()=>{$.direction=I.dataset.vocabDir,ae(),H.querySelectorAll("[data-vocab-dir]").forEach(F=>F.setAttribute("aria-pressed",String(F===I))),Ce=!1,Y()})}),D(H.querySelector("[data-vocab-shuffle]"),"click",I=>{$.shuffled=!$.shuffled,ae(),I.currentTarget.setAttribute("aria-pressed",String($.shuffled)),I.currentTarget.textContent=$.shuffled?"隨機模式":"循序模式",V()}),H.querySelectorAll("[data-vocab-filter]").forEach(I=>{D(I,"click",()=>{ce=I.dataset.vocabFilter,H.querySelectorAll("[data-vocab-filter]").forEach(F=>F.setAttribute("aria-pressed",String(F===I))),V()})}),D($e,"change",()=>{let I=Number($e.value);Number.isInteger(I)&&I>=1&&I<=pe.length&&(Q=I-1,Ce=!1,ae(),Y())}),D(H.querySelector("[data-vocab-reset]"),"click",()=>{$.status={},$.stars.clear(),Q=0,ce="all",H.querySelectorAll("[data-vocab-filter]").forEach(I=>I.setAttribute("aria-pressed",String(I.dataset.vocabFilter==="all"))),V()}),V(y||r[Q]?.id),Te()}if(n==="grammar"){let Q=function(){let g=r.map((H,le)=>{let $e=Array.isArray(H.examples)?H.examples:[],de=rs(H);return`<article class="jpy5-note-card" id="source-${o(H.id)}" tabindex="-1">
          <div class="jpy5-note-topline">
            <span class="jpy5-note-num">${String(le+1).padStart(2,"0")}</span>
            <span>${o(H.section||"文法・練習")}</span>
          </div>
          <h2 class="jpy5-note-pattern" lang="ja">${o(H.pattern||H.title||"")}</h2>
          <p class="jpy5-note-meaning">${o(de.meaning)}</p>
          ${de.formation?`<div class="jpy5-note-formation"><strong>接續</strong>${o(de.formation)}</div>`:""}
          ${H.explanationZh?`<p style="margin:0 0 12px;line-height:1.75">${o(H.explanationZh)}</p>`:""}
          ${$e.length?`<div class="jpy5-note-examples">
            ${$e.map(Te=>`<div class="jpy5-note-example">
              <p class="jpy5-note-ex-ja" lang="ja">${o(Te.ja||"")}</p>
              ${Te.zh?`<p class="jpy5-note-ex-zh"${m?" hidden":""}>${o(Te.zh)}</p>`:""}
            </div>`).join("")}
          </div>`:""}
          ${de.notes.length?`<div class="jpy5-note-extra">
            <ul>${de.notes.map(Te=>`<li>${o(Te)}</li>`).join("")}</ul>
          </div>`:""}
          ${de.comparisons.length?`<div class="jpy5-note-extra">
            <strong>相關句型對照</strong>
            <ul style="margin-top:4px">${de.comparisons.map(Te=>`<li>${o(Te.text)}${Te.href?` <a href="${Te.href}">${o(Te.linkLabel)} →</a>`:Te.anchorId?` <a href="#${o(Te.anchorId)}" data-jump-note="${o(Te.anchorId)}">查看對照 →</a>`:""}</li>`).join("")}</ul>
          </div>`:""}
        </article>`}).join(""),L=i.length?i.map(H=>`<article class="jpy5-note-card" id="source-${o(H.id)}" tabindex="-1">
        <div class="jpy5-note-topline"><span class="jpy5-note-num">補充</span><span>學校補充資料</span></div>
        <h2 class="jpy5-note-pattern" lang="ja">${o(H.title||H.pattern||"")}</h2>
        ${H.meaningZh?`<p class="jpy5-note-meaning">${o(H.meaningZh)}</p>`:""}
        ${bt(H)}
      </article>`).join(""):"";ce.innerHTML=g+L},h=function(){let g=r.filter(fe=>ve.status[fe.id]==="right").length,L=r.filter(fe=>ve.status[fe.id]==="wrong").length,H=g+L,le=H>0?Math.round(g/H*100):0;Ne.textContent=`已完成 ${H} / ${r.length} ｜ 正確率 ${le}%`;let $e=ue[ae];if(!$e){G.textContent="沒有符合條件的句型卡",Re.innerHTML='<p style="color:var(--book-muted)">請在「設定」切換回「全部」。</p>',be.hidden=!0,Pe.hidden=!0,Me.disabled=!0;return}Me.disabled=!1,Pe.hidden=!1;let de=rs($e),Te=Array.isArray($e.examples)&&$e.examples[0]?$e.examples[0]:null,Le=ve.status[$e.id],Y=Le==="right"?" · ✓ 已答對":Le==="wrong"?" · ✕ 待重溫":"";G.textContent=`${ae+1} / ${ue.length} · ${$e.section||"文法・練習"}${Y}`,ve.dir==="ja-zh"?(Re.innerHTML=`<div class="jpy5-card-front-main is-grammar" lang="ja">${o($e.pattern||"")}</div>`,be.innerHTML=`<div class="jpy5-card-back-zh">${o(de.meaning)}</div>
          ${de.formation?`<div class="jpy5-note-formation" style="width:100%;text-align:left"><strong>接續</strong>${o(de.formation)}</div>`:""}
          ${Te?`<div class="jpy5-note-extra" style="width:100%;text-align:left"><p lang="ja" style="margin:0;font-family:var(--book-ja)">${o(Te.ja)}</p>${Te.zh?`<p style="margin:4px 0 0;color:var(--book-muted)">${o(Te.zh)}</p>`:""}</div>`:""}`):(Re.innerHTML=`<div class="jpy5-card-back-zh">${o(de.meaning)}</div>`,be.innerHTML=`<div class="jpy5-card-back-kana" lang="ja">${o($e.pattern||"")}</div>
          ${de.formation?`<div class="jpy5-note-formation" style="width:100%;text-align:left"><strong>接續</strong>${o(de.formation)}</div>`:""}
          ${Te?`<div class="jpy5-note-extra" style="width:100%;text-align:left"><p lang="ja" style="margin:0;font-family:var(--book-ja)">${o(Te.ja)}</p></div>`:""}`),be.hidden=!Ee,Me.setAttribute("aria-expanded",String(Ee)),Pe.textContent=Ee?"點擊或按 Space 回到正面":"點擊或按 Space 翻面";let V=ve.stars.has($e.id);A.setAttribute("aria-pressed",String(V)),w.textContent=V?"★":"☆"},Z=function(){let g=[...r];He==="wrong"?g=g.filter(L=>ve.status[L.id]==="wrong"):He==="right"?g=g.filter(L=>ve.status[L.id]==="right"):He==="starred"&&(g=g.filter(L=>ve.stars.has(L.id))),ue=ve.shuffled?Wt(g):g,ae=Math.min(ae,Math.max(0,ue.length-1)),Ee=!1,qe(),h()},ye=function(g){ue.length&&(ae=(ae+g+ue.length)%ue.length,Ee=!1,qe(),h())},q=`jp-study-grammar-wb-v1:${b}`;_.textContent=`大家的日本語 ${j}，第 ${T} 課學校文法講義（g_2_${String(T).padStart(2,"0")}.pdf，共 ${r.length} 項句型）。`,O.innerHTML=`<a href="${we(b,"exercises")}">開始本課文法測驗 →</a>
      <button type="button" data-open-global-grammar>開啟跨課文法閃卡 →</button>`,D(O.querySelector("[data-open-global-grammar]"),"click",()=>{k?.(),d?.(t,"grammar")});let E="notes",m=!1;u.innerHTML=`<div class="jpy5-dir-layout" data-grammar-pane="notes">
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
        <button type="button" class="jpy5-settings-btn" data-gcard-settings-open aria-haspopup="dialog" aria-controls="l05-grammar-settings">${yn}<span>設定</span></button>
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
    </div>`;let C=u.querySelector('[data-grammar-pane="notes"]'),$=u.querySelector('[data-grammar-pane="cards"]'),Se=u.querySelector("[data-grammar-notes-main]"),ce=u.querySelector("[data-grammar-cards-list]"),pe=u.querySelector("[data-toggle-ex-zh]");Q(),R=Aa({host:C,sidebarMount:Se,title:"句型目錄",ariaLabel:"本課句型目錄",idPrefix:"l05-grammar-toc",signal:B.signal,items:r.map((g,L)=>({targetId:`source-${g.id}`,badge:Zt[L]||String(L+1),label:g.pattern||g.title||"",lang:"ja"}))}),D(pe,"click",()=>{m=!m,pe.setAttribute("aria-pressed",String(m)),Q()}),D(ce,"click",g=>{let L=g.target.closest("[data-jump-note]");if(!L)return;g.preventDefault(),oe.querySelector(`#${CSS.escape(L.dataset.jumpNote)}`)?.scrollIntoView({behavior:"smooth",block:"start"})});let ve=(()=>{try{let g=JSON.parse(localStorage.getItem(q)||"{}");return{status:g.status&&typeof g.status=="object"?g.status:{},stars:new Set(Array.isArray(g.stars)?g.stars:[]),dir:g.dir==="zh-ja"?"zh-ja":"ja-zh",shuffled:!!g.shuffled,idx:Number.isInteger(g.idx)?g.idx:0}}catch{return{status:{},stars:new Set,dir:"ja-zh",shuffled:!1,idx:0}}})(),He="all",ue=[...r],ae=Math.min(Math.max(0,ve.idx),Math.max(0,r.length-1)),Ee=!1,qe=()=>{try{localStorage.setItem(q,JSON.stringify({status:ve.status,stars:[...ve.stars],dir:ve.dir,shuffled:ve.shuffled,idx:ae}))}catch{}},Me=u.querySelector("[data-gcard]"),G=u.querySelector("[data-gcard-kicker]"),Re=u.querySelector("[data-gcard-front]"),be=u.querySelector("[data-gcard-back]"),Pe=u.querySelector("[data-gcard-hint]"),Ne=u.querySelector("[data-gcard-stats]"),A=u.querySelector('[data-gact="star"]'),w=u.querySelector("[data-gstar-icon]"),p=u.querySelector("#l05-grammar-settings");D(Me,"click",()=>{ue.length&&(Ee=!Ee,h())}),u.querySelectorAll("[data-gact]").forEach(g=>{D(g,"click",()=>{let L=ue[ae],H=g.dataset.gact;if(H==="prev")return ye(-1);if(H==="next")return ye(1);L&&(H==="star"?(ve.stars.has(L.id)?ve.stars.delete(L.id):ve.stars.add(L.id),qe(),h()):(H==="right"||H==="wrong")&&(ve.status[L.id]=H,qe(),ue.length>1?ye(1):h()))})}),D(u.querySelector("[data-gcard-settings-open]"),"click",()=>p.showModal?.()),p.querySelectorAll("[data-gdir]").forEach(g=>{g.setAttribute("aria-pressed",String(g.dataset.gdir===ve.dir)),D(g,"click",()=>{ve.dir=g.dataset.gdir,p.querySelectorAll("[data-gdir]").forEach(L=>L.setAttribute("aria-pressed",String(L===g))),Ee=!1,qe(),h()})});let ke=p.querySelector("[data-gshuffle]");ke.setAttribute("aria-pressed",String(ve.shuffled)),ke.textContent=ve.shuffled?"隨機模式":"循序模式",D(ke,"click",()=>{ve.shuffled=!ve.shuffled,ke.setAttribute("aria-pressed",String(ve.shuffled)),ke.textContent=ve.shuffled?"隨機模式":"循序模式",Z()}),p.querySelectorAll("[data-gfilter]").forEach(g=>{D(g,"click",()=>{He=g.dataset.gfilter,p.querySelectorAll("[data-gfilter]").forEach(L=>L.setAttribute("aria-pressed",String(L===g))),Z()})}),D(p.querySelector("[data-greset]"),"click",()=>{ve.status={},ve.stars.clear(),ae=0,He="all",p.querySelectorAll("[data-gfilter]").forEach(g=>g.setAttribute("aria-pressed",String(g.dataset.gfilter==="all"))),Z()}),D(oe.ownerDocument,"keydown",g=>{if(E!=="cards"||p.open)return;let L=g.target?.tagName;["INPUT","TEXTAREA","SELECT"].includes(L)||(g.code==="Space"?(g.preventDefault(),ue.length&&(Ee=!Ee,h())):g.key==="ArrowLeft"?ye(-1):g.key==="ArrowRight"&&ye(1))}),oe.querySelectorAll("[data-grammar-tab]").forEach(g=>{D(g,"click",()=>{E=g.dataset.grammarTab==="cards"?"cards":"notes",oe.querySelectorAll("[data-grammar-tab]").forEach(L=>L.setAttribute("aria-pressed",String(L.dataset.grammarTab===E))),C.hidden=E!=="notes",$.hidden=E!=="cards",E==="notes"?R?.updateActive():R?.closeSheet(!1)})}),Z()}if(n==="exercises"){let Q=function(p,h){if(!h.length)return;let Z=ce();for(let g of h)g.correct?Z.delete(g.q.id):Z.add(g.q.id);pe(Z);let ye=$(),ke=h.filter(g=>g.correct).length;ye.unshift({id:`${Date.now()}`,at:new Date().toISOString(),label:p,score:ke,total:h.length,items:h.map(g=>({prompt:g.q.prompt,chosen:g.q.options.find(L=>L.id===g.answerId)?.text||"",correctText:g.q.options.find(L=>L.id===g.q.answerId)?.text||"",correct:g.correct}))}),Se(ye)},Ee=function(p){Ce=["practice","quiz","history"].includes(p)?p:"practice",oe.querySelectorAll("[data-ex-tab]").forEach(h=>{h.setAttribute("aria-pressed",String(h.dataset.exTab===Ce))}),ve.forEach(h=>{h.hidden=h.dataset.exPane!==Ce}),Ce==="history"&&w(),Ce==="quiz"&&!ue.hasChildNodes()&&Ne()},qe=function(p,{label:h,questions:Z,examMode:ye=!1,onRestart:ke,onRetryWrong:g,onBackToSetup:L}){let H=0,le=null,$e=[],de=!1;function Te(){if(!Z.length){p.innerHTML=`<div class="jpy5-empty-card"><p>目前篩選條件下沒有符合的題目。</p>${L?'<button type="button" class="jpy5-secondary-btn" data-back-setup>返回測驗設定</button>':""}</div>`,p.querySelector("[data-back-setup]")?.addEventListener("click",L,{signal:B.signal});return}if(H>=Z.length){de||(de=!0,Q(h,$e));let I=$e.filter(ie=>ie.correct).length,F=$e.filter(ie=>!ie.correct).map(ie=>ie.q),he=Math.round(I/Z.length*100);p.innerHTML=`<article class="jpy5-quiz-setup">
            <p style="margin:0;color:var(--book-muted);font-size:.88rem">${o(h)}完成</p>
            <p style="margin:4px 0 6px;color:var(--book-primary);font:750 2.2rem/1.2 var(--book-sans);font-variant-numeric:tabular-nums">${I} / ${Z.length}</p>
            <p style="margin:0 0 16px;color:var(--book-muted);font-size:.9rem">正確率 ${he}%</p>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px">
              ${F.length?`<button type="button" class="jpy5-primary-btn" data-run-wrong>重做錯題（${F.length} 題）</button>`:""}
              <button type="button" class="${F.length?"jpy5-secondary-btn":"jpy5-primary-btn"}" data-run-again>再做一組</button>
              ${L?'<button type="button" class="jpy5-secondary-btn" data-back-setup>調整測驗設定</button>':""}
            </div>
            <div class="jpy5-history-list">
              ${$e.map((ie,J)=>{let ne=ie.q.options.find(se=>se.id===ie.q.answerId)?.text||"",je=ie.q.options.find(se=>se.id===ie.answerId)?.text||"";return`<div class="jpy5-feedback-box${ie.correct?"":" is-wrong"}" style="margin:0">
                  <strong>${ie.correct?"答對":"答錯"} · 第 ${J+1} 題：</strong><span lang="ja" style="font-family:var(--book-ja)">${o(ie.q.prompt)}</span>
                  ${ie.correct?"":`<div style="margin-top:4px;color:var(--book-accent)">你的答案：${o(je)}</div>`}
                  <div style="margin-top:2px;color:var(--book-muted)">正確答案：${o(ne)}</div>
                </div>`}).join("")}
            </div>
          </article>`,p.querySelector("[data-run-wrong]")?.addEventListener("click",()=>g(F),{signal:B.signal}),p.querySelector("[data-run-again]")?.addEventListener("click",()=>ke(),{signal:B.signal}),p.querySelector("[data-back-setup]")?.addEventListener("click",()=>L?.(),{signal:B.signal});return}let Le=Z[H],Y=le!==null&&!ye,V=Y&&le===Le.answerId,fe=Math.round((H+(Y?1:0))/Z.length*100),_e=we(b,Le.module,Le.sourceId);p.innerHTML=`<article class="jpy5-question-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;color:var(--book-muted);font-size:.85rem">
            <span>第 ${H+1} / ${Z.length} 題 · ${o(h)}</span>
            <div style="display:flex;align-items:center;gap:10px">
              ${ye?"":`<span>答對 ${$e.filter(I=>I.correct).length} 題</span>`}
              ${L?'<button type="button" class="jpy5-secondary-btn" data-back-setup style="min-height:36px;padding:4px 10px;font-size:.8rem">設定</button>':""}
            </div>
          </div>
          <div class="jpy5-progress-bar"><span style="width:${fe}%"></span></div>
          <h2 class="jpy5-question-prompt" lang="ja">${o(Le.prompt)}</h2>
          <div class="jpy5-choice-grid${Le.options.length===2?" is-binary":""}">
            ${Le.options.map((I,F)=>{let he="jpy5-choice-btn";return Y&&(I.id===Le.answerId?he+=" is-correct":I.id===le&&(he+=" is-wrong")),`<button type="button" class="${he}" data-opt-id="${o(I.id)}"${Y?" disabled":""}>
                ${Le.options.length===2?"":`<span class="jpy5-choice-letter">${String.fromCharCode(65+F)}</span>`}
                <span>${o(I.text)}</span>
              </button>`}).join("")}
          </div>
          ${Y?`<div class="jpy5-feedback-box${V?"":" is-wrong"}">
            <strong>${V?"答對了":`正確答案：${o(Le.options.find(I=>I.id===Le.answerId)?.text||"")}`}</strong>
            ${Le.explanationZh?`<p style="margin:6px 0 0">${o(Le.explanationZh)}</p>`:""}
            ${Le.example?.ja?`<blockquote><p lang="ja" style="margin:0">${o(Le.example.ja)}</p>${Le.example.zh?`<p style="margin:2px 0 0">${o(Le.example.zh)}</p>`:""}</blockquote>`:""}
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:12px">
              <a href="${_e}" style="color:var(--book-primary);font-weight:650;font-size:.86rem">回看本課${Qe[Le.module]||"文法"}來源 →</a>
              <button type="button" class="jpy5-primary-btn" data-next-q>${H+1===Z.length?"查看練習結果":"下一題"}</button>
            </div>
          </div>`:""}
        </article>`,p.querySelectorAll("[data-opt-id]").forEach(I=>{I.addEventListener("click",()=>{le=I.dataset.optId,$e.push({q:Le,answerId:le,correct:le===Le.answerId}),ye&&(H+=1,le=null),Te()},{signal:B.signal})}),p.querySelector("[data-next-q]")?.addEventListener("click",()=>{H+=1,le=null,Te()},{signal:B.signal}),p.querySelector("[data-back-setup]")?.addEventListener("click",()=>L?.(),{signal:B.signal})}Te()},G=function(p=null){let h=p||Wt(C).slice(0,Math.min(Me,C.length)),Z=p?`錯題重溫（${h.length} 題）`:Me===10?"本課進階 10 題":"本課快速 5 題";qe(He,{label:Z,questions:h,examMode:!1,onRestart:()=>G(),onRetryWrong:ye=>G(ye)})},Ne=function(){let p=ce(),h=m.filter(Z=>p.has(Z.id)).length;ue.innerHTML=`<div class="jpy5-quiz-setup">
        <h2>第 ${T} 課文法測驗（共 ${m.length} 題）</h2>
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
            ${[10,20,m.length].filter((Z,ye,ke)=>Z>0&&ke.indexOf(Z)===ye).map(Z=>`<button type="button" class="jpy5-setup-chip" data-qsetup-limit="${Z}" aria-pressed="${be===Z}">${Z===m.length?`全部 ${Z} 題`:`${Z} 題`}</button>`).join("")}
          </div>
        </div>
        <div class="jpy5-setup-group">
          <span class="jpy5-setup-label">句型範圍</span>
          <div class="jpy5-setup-options">
            <button type="button" class="jpy5-setup-chip" data-qsetup-scope="all" aria-pressed="${Pe==="all"}">全部句型（${m.length}）</button>
            ${h?`<button type="button" class="jpy5-setup-chip" data-qsetup-scope="wrong" aria-pressed="${Pe==="wrong"}">曾答錯題目（${h}）</button>`:""}
            ${s.map((Z,ye)=>{let ke=m.filter(g=>g.sourceId===Z.id).length;return ke?`<button type="button" class="jpy5-setup-chip" data-qsetup-scope="${o(Z.id)}" aria-pressed="${Pe===Z.id}" lang="ja">${Zt[ye]||ye+1} ${o(Z.pattern)}（${ke}）</button>`:""}).join("")}
          </div>
        </div>
        <button type="button" class="jpy5-primary-btn" data-start-full-quiz>開始文法測驗</button>
      </div>`,ue.querySelectorAll("[data-qsetup-exam]").forEach(Z=>{Z.addEventListener("click",()=>{Re=Z.dataset.qsetupExam==="true",Ne()},{signal:B.signal})}),ue.querySelectorAll("[data-qsetup-limit]").forEach(Z=>{Z.addEventListener("click",()=>{be=Number(Z.dataset.qsetupLimit)||10,Ne()},{signal:B.signal})}),ue.querySelectorAll("[data-qsetup-scope]").forEach(Z=>{Z.addEventListener("click",()=>{Pe=Z.dataset.qsetupScope,Ne()},{signal:B.signal})}),ue.querySelector("[data-start-full-quiz]")?.addEventListener("click",()=>A(),{signal:B.signal})},A=function(p=null){let h=[...m];if(p)h=p;else{if(Pe==="wrong"){let ye=ce();h=h.filter(ke=>ye.has(ke.id))}else Pe!=="all"&&(h=h.filter(ye=>ye.sourceId===Pe));h=Wt(h).slice(0,Math.min(be,h.length))}let Z=Re?`文法模擬測驗（${h.length} 題）`:`文法測驗（${h.length} 題）`;qe(ue,{label:Z,questions:h,examMode:Re,onRestart:()=>A(),onRetryWrong:ye=>A(ye),onBackToSetup:()=>Ne()})},w=function(){let p=$();if(!p.length){ae.innerHTML=`<div class="jpy5-empty-card">
          <h2 style="margin:0 0 8px;font-size:1.12rem">暫時未有測驗紀錄</h2>
          <p style="margin:0 0 16px;color:var(--book-muted)">完成「本課練習」或「文法測驗」後，成績與答題明細會自動儲存在這裏。</p>
          <button type="button" class="jpy5-primary-btn" data-go-quiz>前往文法測驗</button>
        </div>`,ae.querySelector("[data-go-quiz]")?.addEventListener("click",()=>Ee("quiz"),{signal:B.signal});return}ae.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;color:var(--book-muted);font-size:.85rem">
        <span>共 ${p.length} 次測驗紀錄</span>
        <button type="button" class="jpy5-secondary-btn" data-clear-history style="color:var(--book-accent)">清除紀錄</button>
      </div>
      <div class="jpy5-history-list">
        ${p.map(h=>{let Z=h.total>0?Math.round(h.score/h.total*100):0,ye=new Date(h.at).toLocaleString("zh-HK",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"});return`<article class="jpy5-history-card">
            <div class="jpy5-history-head">
              <div>
                <span class="jpy5-history-score">${h.score} / ${h.total}</span>
                <span class="jpy5-history-meta" style="margin-left:8px">${Z}% · ${o(h.label)}</span>
              </div>
              <span class="jpy5-history-meta">${o(ye)}</span>
            </div>
            ${Array.isArray(h.items)&&h.items.length?`<details>
              <summary>查看題目明細（${h.items.length} 題）</summary>
              <div style="display:grid;gap:6px;margin-top:8px;font-size:.86rem">
                ${h.items.map((ke,g)=>`<div>
                  <strong>${ke.correct?"✓":"✕"} ${g+1}.</strong> <span lang="ja" style="font-family:var(--book-ja)">${o(ke.prompt)}</span>
                  <div style="color:var(--book-muted)">${ke.correct?`答案：${o(ke.correctText)}`:`你的答案：${o(ke.chosen)} ｜ 正確：${o(ke.correctText)}`}</div>
                </div>`).join("")}
              </div>
            </details>`:""}
          </article>`}).join("")}
      </div>`,ae.querySelector("[data-clear-history]")?.addEventListener("click",()=>{try{localStorage.removeItem(q)}catch{}w()},{signal:B.signal})},q=`jp-study-quiz-history-v1:${b}`,E=`jp-study-quiz-wrong-v1:${b}`,m=l.filter(p=>p.module==="grammar"),C=m.length?m:l;_.textContent=`依據第 ${T} 課學校文法與例句編製（共 ${m.length} 道文法題；本課生字測驗題庫建立前暫不顯示）。`,O.innerHTML=`<a href="${we(b,"reading")}?mode=questions">閱讀課後練習（${o(N)}）→</a>
      <a href="${we(b,"listening")}">聽力課本活動（話す・聞く）→</a>
      <button type="button" data-footer-all-cards>開啟跨課閃卡 →</button>`,D(O.querySelector("[data-footer-all-cards]"),"click",()=>{k?.(),d?.(t,"all")});let $=()=>{try{let p=JSON.parse(localStorage.getItem(q)||"[]");return Array.isArray(p)?p:[]}catch{return[]}},Se=p=>{try{localStorage.setItem(q,JSON.stringify(p.slice(0,30)))}catch{}},ce=()=>{try{let p=JSON.parse(localStorage.getItem(E)||"[]");return new Set(Array.isArray(p)?p:[])}catch{return new Set}},pe=p=>{try{localStorage.setItem(E,JSON.stringify([...p]))}catch{}};u.innerHTML=`<main class="jpy5-workbook">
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
    </main>`;let Ce="practice",ve=[...u.querySelectorAll("[data-ex-pane]")],He=u.querySelector("[data-quick-stage]"),ue=u.querySelector("[data-full-quiz-stage]"),ae=u.querySelector("[data-history-stage]");oe.querySelectorAll("[data-ex-tab]").forEach(p=>{D(p,"click",()=>Ee(p.dataset.exTab))});let Me=5;u.querySelectorAll("[data-quick-count]").forEach(p=>{D(p,"click",()=>{Me=Number(p.dataset.quickCount)||5,u.querySelectorAll("[data-quick-count]").forEach(h=>h.setAttribute("aria-pressed",String(h===p))),G()})}),G();let Re=!1,be=10,Pe="all"}let x=oe.querySelector("h1");if(y){let q=oe.querySelector(`#source-${CSS.escape(y)}`);q&&(x=q,requestAnimationFrame(()=>q.scrollIntoView({behavior:"smooth",block:"center"})))}return{focusTarget:x,dispose(){R?.dispose(),B.abort()}}}var ls="jp-study-intermediate-reader-text-size-v1",Yi="jp-study-theme",Vi=[.25,.5,.75,1,1.25,1.5,1.75,2],xn=["①","②","③","④","⑤","⑥","⑦","⑧","⑨","⑩","⑪","⑫","⑬","⑭","⑮","⑯","⑰","⑱","⑲","⑳"],Zi={"y3-intermediate-1-l01":"畳","y3-intermediate-1-l02":"外来語","y3-intermediate-1-l03":"時間よ、止まれ！","y3-intermediate-1-l04":"電話嫌い"},An=Object.freeze({"y3-intermediate-1-l01":{url:"https://ttrw.jp/static/sound/sound202406111718097792.mp3",label:"課本原聲 · MP3 2（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-01.json",ranges:[[7.94,31.6],[33.7,66.3],[68.62,90.22],[92.66,118.3]],sentences:[[7.94,14.14],[14.9,19.04],[20.16,31.6],[33.7,38.5],[39.18,45.94],[47.16,50.62],[52.12,58.46],[60.24,66.3],[68.62,84.76],[86.66,90.22],[92.66,101.26],[103.48,109.18],[110.24,118.3]]},"y3-intermediate-1-l02":{url:"https://ttrw.jp/static/sound/sound202406111718098447.mp3",label:"課本原聲 · MP3 6（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-02.json",ranges:[[5.74,24.24],[24.24,42.76],[42.76,73.08],[75.26,98.58],[100.58,111.64],[111.64,122.56]],sentences:[[5.74,10.7],[11.8,15.38],[15.88,21.44],[21.44,24.24],[24.24,28.24],[29.48,34.62],[36.32,42.76],[42.76,47.68],[48.96,54.5],[56.02,60.56],[62.62,66.08],[67.78,73.08],[75.26,79.52],[80.7,83.52],[84.84,88.12],[90.44,98.58],[100.58,104.2],[105.5,111.64],[111.64,117.06],[118.02,122.56]]},"y3-intermediate-1-l03":{url:"https://ttrw.jp/static/sound/sound202406111718099311.mp3",label:"課本原聲 · MP3 11（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-03.json",ranges:[[10.08,26.04],[27.74,68.42],[70.3,88.2]],sentences:[[10.08,26.04],[27.74,31.3],[32.4,41.94],[42.22,56.24],[57.88,68.42],[70.3,78.06],[78.92,88.2]]},"y3-intermediate-1-l04":{url:"https://ttrw.jp/static/sound/sound202406121718175868.mp3",label:"課本原聲 · MP3 15（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-04.json",ranges:[[4.8,28.88],[30.62,46.84],[48.4,61.8],[64.34,90.7],[92.76,113.9]],sentences:[[4.8,9.12],[10.28,20.92],[22.46,28.88],[30.62,37.68],[38.66,44.58],[44.58,46.84],[48.4,54.4],[54.4,61.8],[64.34,72.08],[72.08,83.62],[84.88,90.7],[92.76,102.38],[104.04,113.9]]}});function Ui(){try{let e=Number(localStorage.getItem(ls));return e>=.95&&e<=1.9?e:1.15}catch{return 1.15}}function Na(e){if(!Number.isFinite(e)||e<0)return"0:00";let t=Math.floor(e/60),a=Math.floor(e%60);return`${t}:${String(a).padStart(2,"0")}`}function En(e,t,a){return!Array.isArray(e)||!e.length?o(t||""):e.map(n=>typeof n=="string"?o(n):n&&typeof n=="object"&&typeof n.text=="string"?!a||!n.reading?o(n.text):`<ruby>${o(n.text)}<rt>${o(xt(n.reading))}</rt></ruby>`:"").join("")}function Gi(e){if(!e||!Array.isArray(e.sentences))return null;let t=[];for(let a of e.sentences)Array.isArray(a?.tokens)&&t.push(...a.tokens);return t.length?t:null}function os(e,t,a,n,r){let s=Array.isArray(e?.blocks)?e.blocks:[];if(!s.length)return null;let i=new Map((Array.isArray(t?.blocks)?t.blocks:[]).map(B=>[B.blockId,B])),l=a?.translations&&typeof a.translations=="object"?a.translations:{},y=a?.audio?.pages&&typeof a.audio.pages=="object"?a.audio.pages:{},d=n?.assetId&&Array.isArray(y[n.assetId])?y[n.assetId]:Object.values(y).find(Array.isArray)||[],v=new Map(d.map(B=>[B.id,B])),k=An[r.key]?.ranges||[],S=An[r.key]?.sentences||[],b=0,j=s.map((B,D)=>{let oe=B.id||`paragraph${D+1}`,P=v.get(oe),K=Array.isArray(k[D])?k[D]:null,te=typeof B.speaker=="string"&&B.speaker?B.speaker:"",u=typeof B.text=="string"?B.text:"",O=i.get(oe),_=Gi(O),R=Array.isArray(O?.sentences)?O.sentences.map(x=>{let q=b++,E=Array.isArray(S[q])?S[q]:null;return{id:x.id||`s-${q}`,index:q,tokens:Array.isArray(x.tokens)?x.tokens:[],start:E?E[0]:null,end:E?E[1]:null}}):[];return{id:oe,index:D,speaker:te,ja:u,zh:typeof l[oe]=="string"?l[oe]:"",tokens:_,sentences:R,start:Number.isFinite(P?.start)?P.start:K?K[0]:null,end:Number.isFinite(P?.end)?P.end:K?K[1]:null}}),T=new Map(j.map((B,D)=>[B.id,D])),W=(Array.isArray(a?.questions)?a.questions:[]).map(B=>{let D=0;return typeof B.evidence=="number"&&B.evidence>=0&&B.evidence<j.length?D=B.evidence:typeof B.evidence=="string"&&T.has(B.evidence)&&(D=T.get(B.evidence)),{prompt:B.prompt||"",choices:Array.isArray(B.choices)?B.choices:[],answer:Number.isInteger(B.answer)?B.answer:0,evidence:D}}),re=a?.title||n?.label||`第 ${r.lesson} 課 閱讀`;return{key:r.key,sourceType:"textbook",title:re,titleTokens:Array.isArray(a?.titleTokens)?a.titleTokens:null,guide:a?.guide||"",printedPage:n?.printedPage||null,paragraphs:j,questions:W}}function Ji(e,t){let n=(Array.isArray(e?.paragraphs)?e.paragraphs:[]).map((i,l)=>({id:`paragraph${l+1}`,index:l,speaker:"",ja:i.ja||"",zh:i.zh||"",tokens:Array.isArray(i.tokens)?i.tokens:null,start:null,end:null})),s=(Array.isArray(e?.questions)?e.questions:[]).map(i=>({prompt:i.prompt||"",choices:Array.isArray(i.choices)?i.choices:[],answer:Number.isInteger(i.answer)?i.answer:0,evidence:Number.isInteger(i.evidence)&&i.evidence>=0&&i.evidence<n.length?i.evidence:0}));return{key:t.key,sourceType:"practice",title:e?.title||`第 ${t.lesson} 課 閱讀`,titleTokens:null,guide:e?.guide||"",printedPage:null,paragraphs:n,questions:s}}function Wi(e){return!e?.paragraphs?.length||!e?.questions?.length?null:{key:e.key,title:e.title,guide:e.guide||"閱讀課文後回答理解問題。",paragraphs:e.paragraphs.map(t=>({ja:t.ja,zh:t.zh,...Array.isArray(t.tokens)?{tokens:t.tokens}:{}})),questions:e.questions}}function cs(e,{lesson:t,catalog:a,previousLesson:n,nextLesson:r,assetUrl:s,privateFetch:i,fetchPublicReading:l,openTools:y,getVocabulary:d,getAccountId:v,getRate:k,setRate:S}){let b=new AbortController,j=(c,M,ee)=>c?.addEventListener(M,ee,{signal:b.signal}),T=window.matchMedia("(min-width: 960px)"),N=!!t.book?.startsWith("中級"),W=N?a.filter(c=>c.schoolYear===t.schoolYear&&c.book?.startsWith("中級")):a.filter(c=>c.schoolYear===t.schoolYear),re=N&&n&&!n.book?.startsWith("中級")?null:n,B=r,D=An[t.key]||null,oe=t.local?.listening?.audioId||null,P=D?.url||(oe?s(oe):""),K=D?.label||(oe?"課本原聲 · 點擊段落或播放全文":""),te=!!P,u=!0,O=!1,_=!0,R=!1,x="original",q="practice",E="questions",m=Ui(),C=null,$=null,Se=null,ce=!1,pe=typeof k=="function"?k():1,Q=null,Ce=null,ve=new Set,He=da(t),ue=t.local?.reading?.assetId?s(t.local.reading.assetId):"",ae=t.local?.guide?.assetId?s(t.local.guide.assetId):"",Ee=(c,M)=>c?`<a href="${we(c.key,mt(c)?"reading":"listening")}">${M}<small>${o(kn(c,t))}</small></a>`:"",qe=e.ownerDocument.createElement("section");qe.id="unified-reading-entry",He&&(qe.dataset.y13Study="true"),qe.dataset.lessonKey=t.key,qe.dataset.view="reading",qe.dataset.readerModeState=x,qe.dataset.companionTab=q,qe.style.setProperty("--intermediate-text-size",`${m}rem`);let Me=He?ua(t,a,mt(t)?"reading":"listening"):`<header class="intermediate-header" data-reader-only>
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
            ${W.map(c=>`<a href="${we(c.key,"reading")}"${c.key===t.key?' aria-current="page"':""}>
              <span>第 ${c.lesson} 課 · ${o(Zi[c.key]||c.book)}</span>${c.key===t.key?"<small>目前</small>":""}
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
      ${Object.entries(Qe).map(([c,M])=>`<a href="${we(t.key,c)}"${c==="reading"?' aria-current="page"':""}>${M}</a>`).join("")}
    </nav>
  </header>`;qe.innerHTML=`${Me}

  <div data-reader-only data-intermediate-controls class="intermediate-mobile-bar">
    <div data-reader-segments role="group" aria-label="課文和練習">
      <button type="button" data-reader-mode="original" aria-pressed="true" aria-controls="unified-reading-text" disabled>📖 課文</button>
      <button type="button" data-reader-mode="practice" aria-pressed="false" aria-controls="unified-reading-practice" disabled>✏️ 課後練習</button>
    </div>
  </div>

  <div data-reader-only class="intermediate-content intermediate-workspace">
    <div class="intermediate-primary-pane">
      ${He&&!mt(t)?`<p class="y13-return-bar"><a href="${we(t.key,"listening")}">← 返回會話</a></p>`:""}
      <div class="intermediate-title-block">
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
        <p data-source-note>大家的日本語 ${o(t.book)}，第 ${t.lesson} 課。${D?"課本原聲由天天日文提供。":""}</p>
        ${ue||ae?`<div class="private-source-actions">
          ${ue?`<a class="original-reference" href="${o(ue)}" target="_blank" rel="noopener">課本全課 PDF ↗</a>`:""}
          ${ae?`<a href="${o(ae)}" target="_blank" rel="noopener">學習輔導用書 PDF ↗</a>`:""}
        </div>`:""}
      </details>
      <nav class="lesson-neighbours" aria-label="按教材次序轉課">
        ${Ee(re,"← 上一課")}${Ee(B,"下一課 →")}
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

  <div class="intermediate-audio-dock"${te?"":" hidden"}>
    <div class="intermediate-player">
      ${te?`<audio preload="metadata" src="${o(P)}" data-dock-audio></audio>`:""}
    </div>
    <div class="audio-dock-bar" data-reader-only>
      <button type="button" class="dock-play-btn" data-dock-play aria-label="播放或暫停課本原聲">▶</button>
      <div class="dock-center">
        <div class="dock-meta">
          <span class="dock-label" data-dock-label>${o(K)}</span>
          <span class="dock-time" data-dock-time>0:00 / 0:00</span>
        </div>
        <div class="dock-track" data-dock-track role="slider" tabindex="0" aria-label="朗讀進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="dock-fill" data-dock-fill></div>
        </div>
      </div>
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">
        ${Vi.map(c=>`<option value="${c}"${Math.abs(c-pe)<.01?" selected":""}>${c}×</option>`).join("")}
      </select>
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">🔁 句</button>
    </div>
  </div>`,e.replaceChildren(qe);let G=c=>qe.querySelector(c),Re=G("[data-lesson-picker-group]"),be=G("[data-lesson-picker]"),Pe=G("[data-lesson-picker-menu]"),Ne=G("[data-picker-label]"),A=G("[data-reader-display-group]"),w=G("[data-reader-display]"),p=G("[data-reader-display-settings]"),h=G("[data-reader-smaller]"),Z=G("[data-reader-larger]"),ye=G("[data-reader-theme]"),ke=G("[data-intermediate-tools]"),g=[...qe.querySelectorAll("[data-reader-mode]")],L=[...qe.querySelectorAll("[data-companion-tab]")],H=G(".official-reader-title"),le=G("[data-reader-furigana]"),$e=G("[data-reader-translation]"),de=G("[data-reader-sentences]"),Te=G("[data-audio-loading]"),Le=G("#unified-reading-text"),Y=G("[data-reader-next-cta]"),V=G("[data-reader-go-practice]"),fe=G("[data-source-note]"),_e=G("[data-intermediate-practice]"),I=G("[data-intermediate-bilingual]"),F=G("[data-dock-audio]"),he=G("[data-dock-play]"),ie=G("[data-dock-label]"),J=G("[data-dock-time]"),ne=G("[data-dock-track]"),je=G("[data-dock-fill]"),se=G("[data-dock-speed]"),Oe=G("[data-dock-loop]");function xe(){if(!ye)return;let c=document.documentElement.dataset.theme==="dark";ye.textContent=c?"切換米白模式":"切換夜間模式"}function Ke(c){if(m=Math.min(1.9,Math.max(.95,Math.round((m+c)*100)/100)),qe.style.setProperty("--intermediate-text-size",`${m}rem`),h&&(h.disabled=m<=.95),Z&&(Z.disabled=m>=1.9),c)try{localStorage.setItem(ls,String(m))}catch{}}function Ve(){if($){if(Se){Se.openMode(E);return}Se=Ct(_e,$,{official:C?.sourceType==="textbook",embedded:!0,mode:E,vocabulary:typeof d=="function"?d(t.key):[],accountId:typeof v=="function"?v():"",furigana:u,onModeChange:c=>{E=c}})}}function U(c){q=c==="bilingual"?"bilingual":"practice",qe.dataset.companionTab=q;for(let Ae of L)Ae.setAttribute("aria-selected",String(Ae.dataset.companionTab===q));let M=T.matches,ee=ce&&!!$&&(M?q==="practice":x==="practice"),ge=ce&&M&&q==="bilingual";_e.hidden=!ee,I.hidden=!ge,ee&&Ve()}function ze(c){let M=c==="practice"&&!!$,ee=T.matches;x=M?"practice":"original",qe.dataset.readerModeState=x,Le.hidden=!ce||!ee&&M,Y.hidden=!ce||!$||ee||M;for(let ge of g)ge.setAttribute("aria-pressed",String(ge.dataset.readerMode===x));M&&!ee&&(q="practice"),U(q)}function Fe(){$e.setAttribute("aria-pressed",String(O&&!$e.disabled)),Le.querySelectorAll(".reader-block").forEach(c=>{let M=c.dataset.blockId,ee=c.querySelector(".reader-translation"),ge=c.querySelector(".paragraph-peek-button");if(!ee)return;let Ae=O||ve.has(M);ee.hidden=!Ae,ge&&ge.setAttribute("aria-pressed",String(Ae))})}function Ie(c){return Array.isArray(c.sentences)&&c.sentences.length?c.sentences.map(M=>{let ee=te&&_&&Number.isFinite(M.start)&&Number.isFinite(M.end),ge=En(M.tokens,"",u);if(!ee)return`<span class="reader-sentence" data-sentence-index="${M.index}">${ge}</span>`;let Ae=Q?.kind==="sentence"&&Q.index===M.index;return`<span class="reader-sentence" data-sentence-index="${M.index}" role="button" tabindex="0" aria-pressed="${Ae}" aria-label="播放第 ${M.index+1} 句">${ge}</span>`}).join(""):En(c.tokens,c.ja,u)}function Xe(){C&&(H.innerHTML=En(C.titleTokens,C.title,u),Ne&&(Ne.textContent=`第 ${t.lesson} 課 · ${C.title}`),Le.setAttribute("aria-label",C.title),Le.innerHTML=C.paragraphs.map(c=>{let M=xn[c.index]||`第 ${c.index+1} 段`,ee=O||ve.has(c.id),ge=Q?.kind==="paragraph"&&Q.index===c.index;return`<div class="reader-block" data-block-id="${o(c.id)}">
        <div class="reader-block-head">
          <span class="reader-block-badge">${o(M)}${c.speaker?` · ${o(c.speaker)}`:""}</span>
          <div class="reader-block-actions">
            ${c.zh?`<button type="button" class="paragraph-peek-button" data-peek-block="${o(c.id)}" aria-pressed="${ee}" aria-label="顯示或隱藏第 ${c.index+1} 段繁中翻譯">譯</button>`:""}
            ${te&&Number.isFinite(c.start)?`<button type="button" class="paragraph-audio-button" data-speak-para="${c.index}" aria-pressed="${ge}" aria-label="播放第 ${c.index+1} 段">${ge?"⏸ 朗讀中":"▶ 朗讀"}</button>`:""}
          </div>
        </div>
        <p>${Ie(c)}</p>
        ${c.zh?`<p class="reader-translation" lang="zh-Hant"${ee?"":" hidden"}>${o(c.zh)}</p>`:""}
      </div>`}).join(""))}function it(){if(!C)return;let c=C.paragraphs.filter(M=>M.zh);if(I.replaceChildren(),c.length)for(let M of c){let ee=document.createElement("article");ee.className="bilingual-card";let ge=document.createElement("h3");ge.textContent=`第 ${xn[M.index]||M.index+1} 段翻譯`;let Ae=document.createElement("p");Ae.lang="zh-Hant",Ae.textContent=M.zh,ee.append(ge,Ae),I.append(ee)}else{let M=document.createElement("p");M.className="bilingual-empty",M.textContent="本課暫未提供逐段繁體中文翻譯。",I.append(M)}}He?$n(qe,{signal:b.signal,onOpenTools:y}):(j(be,"click",()=>{let c=be.getAttribute("aria-expanded")==="true";be.setAttribute("aria-expanded",String(!c)),Pe.hidden=c,w.setAttribute("aria-expanded","false"),p.hidden=!0}),j(w,"click",()=>{let c=w.getAttribute("aria-expanded")==="true";w.setAttribute("aria-expanded",String(!c)),p.hidden=c,be.setAttribute("aria-expanded","false"),Pe.hidden=!0}),j(document,"click",c=>{!p.hidden&&!A.contains(c.target)&&(w.setAttribute("aria-expanded","false"),p.hidden=!0),!Pe.hidden&&!Re.contains(c.target)&&(be.setAttribute("aria-expanded","false"),Pe.hidden=!0)}),j(h,"click",()=>Ke(-.1)),j(Z,"click",()=>Ke(.1)),j(ye,"click",()=>{let c=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=c;try{localStorage.setItem(Yi,c)}catch{}xe()}),j(ke,"click",()=>y?.())),j(le,"click",()=>{u=!u,le.setAttribute("aria-pressed",String(u)),Xe(),Se?.setFurigana?.(u)}),j($e,"click",()=>{O=!O,O||ve.clear(),Fe()}),j(de,"click",()=>{_=!_,de.setAttribute("aria-pressed",String(_)),!_&&Q?.kind==="sentence"&&(Q=null,F?.pause()),Xe()}),j(Oe,"click",()=>{R=!R,Oe.setAttribute("aria-pressed",String(R)),Q?.kind==="sentence"&&ie&&(ie.textContent=`逐句點讀 · 第 ${Q.index+1} 句${R?"（重播中）":""}`)});for(let c of g)j(c,"click",()=>ze(c.dataset.readerMode));for(let c of L)j(c,"click",()=>U(c.dataset.companionTab));j(V,"click",()=>{ze("practice"),qe.querySelector(".intermediate-workspace")?.scrollIntoView({block:"start"})}),j(T,"change",()=>ze(x));function tt(){Le.querySelectorAll(".paragraph-audio-button").forEach(c=>{let M=Q?.kind==="paragraph"&&Number(c.dataset.speakPara)===Q.index;c.setAttribute("aria-pressed",String(M)),c.textContent=M?"⏸ 朗讀中":"▶ 朗讀"}),Le.querySelectorAll('.reader-sentence[role="button"]').forEach(c=>{let M=Q?.kind==="sentence"&&Number(c.dataset.sentenceIndex)===Q.index;c.setAttribute("aria-pressed",String(M))}),ie&&(Q?Q.kind==="paragraph"?ie.textContent=`正在朗讀第 ${xn[Q.index]||Q.index+1} 段`:ie.textContent=`逐句點讀 · 第 ${Q.index+1} 句${R?"（重播中）":""}`:ie.textContent=K||"課本原聲 · 點擊句子或播放全文")}function St(c){for(let M of C?.paragraphs||[]){let ee=(M.sentences||[]).find(ge=>ge.index===c);if(ee)return ee}return null}function X(){Ce!==null&&(clearTimeout(Ce),Ce=null)}function me(){if(X(),!(!Q||!F)){if(Q.pendingSeek!==null){if(F.readyState>=1){let c=Q.pendingSeek;Q.pendingSeek=null;try{F.currentTime=c}catch{}}Ce=setTimeout(me,25);return}if(!F.seeking&&Q.end!==null&&F.currentTime>=Q.end-.025){if(Q.kind==="sentence"&&R){try{F.currentTime=Q.start}catch{}Ce=setTimeout(me,25);return}Q=null,F.pause(),tt();return}F.paused||(Ce=setTimeout(me,25))}}function De(c,M,ee,ge){if(!te||!F||!Number.isFinite(ee))return;if(!F.paused&&Q?.kind===c&&Q.index===M){Q=null,X(),F.pause(),tt();return}X();let Ae={kind:c,index:M,start:ee,end:Number.isFinite(ge)?ge:null,pendingSeek:ee};if(Q=Ae,F.playbackRate=pe,F.readyState>=1)try{F.currentTime=ee,Ae.pendingSeek=null}catch{}tt(),F.play().then(()=>{if(Q===Ae){if(Ae.pendingSeek!==null&&F.readyState>=1){let Ge=Ae.pendingSeek;Ae.pendingSeek=null;try{F.currentTime=Ge}catch{}}me()}}).catch(()=>{Q===Ae&&(Q=null,X(),tt())})}return j(Le,"click",c=>{let M=c.target.closest("[data-peek-block]");if(M){let Ae=M.dataset.peekBlock;O?(O=!1,C.paragraphs.forEach(Ge=>{Ge.id!==Ae&&ve.add(Ge.id)})):ve.has(Ae)?ve.delete(Ae):ve.add(Ae),Fe();return}let ee=c.target.closest("[data-speak-para]");if(ee){let Ae=Number(ee.dataset.speakPara),Ge=C?.paragraphs?.[Ae];Ge&&De("paragraph",Ae,Ge.start,Ge.end);return}let ge=c.target.closest('.reader-sentence[role="button"]');if(ge){let Ae=Number(ge.dataset.sentenceIndex),Ge=St(Ae);Ge&&De("sentence",Ae,Ge.start,Ge.end)}}),j(Le,"keydown",c=>{if(c.key!=="Enter"&&c.key!==" ")return;let M=c.target.closest('.reader-sentence[role="button"]');if(!M)return;c.preventDefault();let ee=Number(M.dataset.sentenceIndex),ge=St(ee);ge&&De("sentence",ee,ge.start,ge.end)}),te&&F&&(F.playbackRate=pe,j(he,"click",()=>{F.paused?(Q=null,F.playbackRate=pe,tt(),F.play().catch(()=>{})):(Q=null,F.pause(),tt())}),j(F,"play",()=>{he.textContent="⏸"}),j(F,"pause",()=>{he.textContent="▶",Q||tt()}),j(F,"ended",()=>{Q=null,he.textContent="▶",je.style.width="0%",tt()}),j(F,"loadedmetadata",()=>{if(J.textContent=`${Na(F.currentTime)} / ${Na(F.duration)}`,Q?.pendingSeek!==null&&Q&&F.readyState>=1){let c=Q.pendingSeek;Q.pendingSeek=null;try{F.currentTime=c}catch{}}}),j(F,"canplay",()=>{if(Q?.pendingSeek!==null&&Q&&F.readyState>=1){let c=Q.pendingSeek;Q.pendingSeek=null;try{F.currentTime=c}catch{}}}),j(F,"timeupdate",()=>{if(Q&&Q.pendingSeek===null&&!F.seeking&&Q.end!==null&&F.currentTime>=Q.end-.03){if(Q.kind==="sentence"&&R){try{F.currentTime=Q.start}catch{}return}Q=null,X(),F.pause(),tt();return}if(F.duration>0){let c=Math.min(100,F.currentTime/F.duration*100);je.style.width=`${c}%`,ne.setAttribute("aria-valuenow",String(Math.round(c))),J.textContent=`${Na(F.currentTime)} / ${Na(F.duration)}`}}),j(ne,"click",c=>{if(!(F.duration>0))return;let M=ne.getBoundingClientRect(),ee=Math.min(1,Math.max(0,(c.clientX-M.left)/M.width));F.currentTime=ee*F.duration}),j(F,"error",()=>{D&&oe&&F.src!==s(oe)&&(F.src=s(oe),ie.textContent="本機離線原聲")})),j(se,"change",()=>{if(pe=Number(se.value)||1,F){F.defaultPlaybackRate=pe,F.playbackRate=pe;for(let c of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])c in F&&(F[c]=!0)}S?.(pe)}),Ke(0),xe(),(async()=>{try{let c=t.local?.reading,M=Array.isArray(c?.pages)?c.pages.find(Ue=>Ue.readerId):null;if(M&&typeof i=="function")try{let[Ue,Ye,et]=await Promise.all([i(s(M.readerId),"application/json"),M.studyId?i(s(M.studyId),"application/json").catch(()=>null):null,c.learningId?i(s(c.learningId),"application/json").catch(()=>null):null]),Je=await Ue.json(),ft=Ye?await Ye.json():null,aa=et?await et.json():null;b.signal.aborted||(C=os(Je,ft,aa,M,t))}catch{C=null}if(!C&&D?.publicReader&&!b.signal.aborted)try{let Ue=await fetch(D.publicReader,{cache:"no-cache",mode:"cors",credentials:"omit",signal:b.signal});if(Ue.ok){let Ye=await Ue.json();!b.signal.aborted&&Ye?.version===1&&(C=os(Ye.reader,Ye.study,Ye,{printedPage:Ye.printedPage,label:Ye.title},t))}}catch{C=null}if(!C&&!b.signal.aborted){let Ue=await l(t.key);!b.signal.aborted&&Ue&&(C=Ji(Ue,t))}if(b.signal.aborted)return;if(!C){Te.textContent="本課閱讀資料暫未能載入。";return}$=Wi(C);let ee=C.questions.length,ge=g.find(Ue=>Ue.dataset.readerMode==="practice");ge&&ee&&(ge.textContent=`✏️ 課後練習 (${ee})`);let Ae=L.find(Ue=>Ue.dataset.companionTab==="practice");Ae&&ee&&(Ae.textContent=`課後練習 (${ee})`),C.printedPage&&(fe.textContent=`大家的日本語 ${t.book}，第 ${t.lesson} 課，印刷第 ${C.printedPage} 頁。${D?"課本原聲由天天日文提供。":""}`),Xe(),it(),ce=!0,Te.textContent="",le.disabled=!C.paragraphs.some(Ue=>Array.isArray(Ue.tokens)&&Ue.tokens.length),$e.disabled=!C.paragraphs.some(Ue=>!!Ue.zh);let Ge=te&&C.paragraphs.some(Ue=>(Ue.sentences||[]).some(Ye=>Number.isFinite(Ye.start)&&Number.isFinite(Ye.end)));de.disabled=!Ge,de.setAttribute("aria-pressed",String(_&&Ge));for(let Ue of g)Ue.disabled=Ue.dataset.readerMode==="practice"&&!$;Fe(),ze(x)}catch{b.signal.aborted||(Te.textContent="載入本課閱讀時發生錯誤，請稍後重試。")}})(),{focusTarget:H,dispose(){b.abort(),X(),Se?.stop?.(),F&&(F.pause(),F.removeAttribute("src"))}}}var ga="jp-study-private-v1",Qi="/__local/catalog.json",st=e=>`/__local/asset/${encodeURIComponent(e)}`,Rt=e=>`第 ${e.schoolYear} 學年 · ${e.book} · 第 ${e.lesson} 課`;var ds='<a class="back-link" href="#/courses">← 課程目錄</a>',us='<p id="remedial-storage-status" role="status"></p>',In=[.25,.5,.75,1,1.25,1.5,1.75,2],Pt="jp-study-narration-rate-v1",qn={"y3-intermediate-1-l01":"畳","y3-intermediate-1-l02":"外来語","y3-intermediate-1-l03":"時間よ、止まれ！","y3-intermediate-1-l04":"電話嫌い"},Qt=e=>!!e?.book?.startsWith("中級"),gs=e=>Qt(e)?Object.entries(Qe):[["vocabulary","生字"],["grammar","文法"],["listening","會話"],["exercises","練習"]],Ot=(e,t)=>!Qt(e)&&t==="listening"?"會話":Qe[t];function Xi(){try{return Yt(JSON.parse(localStorage.getItem(ln)))}catch{return Yt(null)}}async function Ba(e){try{return await caches.match(e,{cacheName:ga})}catch{return}}async function wt(e,t,a){try{let n=await fetch(e,{cache:"no-store",signal:a});if(!n.ok||!n.headers.get("Content-Type")?.startsWith(t))throw new Error("私人教材未能載入");try{let r=await caches.open(ga);a?.aborted||await r.put(e,n.clone())}catch{}return n}catch(n){a?.throwIfAborted();let r=await Ba(e);if(r?.headers.get("Content-Type")?.startsWith(t))return r;throw n}}function fs(e,t,a){return t?wt(st(t),"application/json",a).then(n=>n.json()).then(n=>n?.key===e&&n.version===1?n:null).catch(()=>null):Promise.resolve(null)}function eo(e,t){let a=e.translations;if(!a&&typeof e.translationsJson=="string")try{a=JSON.parse(e.translationsJson)}catch{return[]}if(!a||typeof a!="object")return[];if(Array.isArray(a))if(a.every(n=>typeof n=="string")){if(a.length!==t.length)return[];a=Object.fromEntries(t.map((n,r)=>[n.id,a[r]]))}else a=Object.fromEntries(a.filter(n=>n&&(n.blockId||n.id)).map(n=>[n.blockId||n.id,n.zh??n.text]));return t.flatMap(({id:n})=>typeof a[n]=="string"&&a[n].trim()?[[n,a[n]]]:[])}function ys(e,t,a){let n,r=()=>{if(e)return n??(n=wt(Qi,"application/json").then(l=>l.json()).catch(()=>{n=void 0})),n},s=async l=>(await r())?.lessons?.[l];return{reader:zr({local:e,async loadReader(l,y){if(!e){let N=t();if(!N||!a)return null;let W=await Promise.all(l.pages.map(D=>a.load(N,D.assetId)));if(y?.aborted||t()!==N)return null;let re=[],B=W.flatMap((D,oe)=>{if(!D)return[];let P=l.pages[oe],K=D.version===1&&Ht(JSON.parse(D.readerJson),P),te=K&&Vt(JSON.parse(D.studyJson),P,K);if(!te)throw new Error("Invalid account reader");return re.push(...eo(D,K)),{...P,blocks:K,study:te}});return B.length?{pages:B,activities:{translations:Object.fromEntries(re)}}:null}let d=await s(l.key);y?.throwIfAborted();let v=d?.reading,k=l.pages.map(N=>v?.pages?.find(W=>W.page===N.page));if(k.some(N=>!N?.readerId))return null;let[S,b]=await Promise.all([Promise.all(k.map(N=>Ln(N,y))),fs(l.key,v.learningId,y)]),j=d.listening?.audioId;return{pages:S.map(({blocks:N,study:W},re)=>({...l.pages[re],blocks:N,study:W,ranges:j===l.recording.audioId?ms(b?.audio,k[re],N,j):[]})),activities:b}},async getAudio(l){let y=(await s(l.key))?.listening?.audioId;if(y)return{source:st(y),matchesRecording:y===l.recording.audioId}},mountSourceDetails(l,y){if(e&&!y.publicReader)return uo(l,s(y.key))},applyRate(l,y){y.after(document.createRange().createContextualFragment(ws("reader-narration-rate"))),Mn(l,y)},getRate:Oa,getAccountId:t,signIn:a?.signIn}),loadMetadata:r}}function to(e){let t=document.querySelector("#private-tools");if(!Object.values(e||{}).some(s=>s.reading?.assetId||s.listening?.audioId))return;t.hidden=!1;let a=t.querySelector("#private-cache-summary"),n=t.querySelector("#clear-private-cache");async function r(){try{let i=(await caches.has(ga)?await(await caches.open(ga)).keys():[]).filter(l=>new URL(l.url).pathname.startsWith("/__local/asset/")).length;a.textContent=i?`已儲存 ${i} 個私人教材檔案。`:"未有私人教材檔案下載。",n.disabled=i===0}catch{a.textContent="目前未能檢查私人教材副本。",n.disabled=!0}}window.addEventListener("jp-study-tools-opened",r),n.addEventListener("click",async()=>{n.disabled=!0;try{await caches.delete(ga),await r(),a.textContent="已移除私人教材副本。";let s=document.querySelector("#private-offline-status");s&&(s.textContent="本課閱讀尚未準備離線副本。");let i=document.querySelector("#audio-status");i&&document.querySelector("#private-audio audio")&&(i.textContent="音訊已載入，已移除離線副本。")}catch{a.textContent="未能移除私人教材副本，請重試。",n.disabled=!1}}),r()}var ao=new Set(["y4-intermediate-1-l05","y4-intermediate-1-l06","y4-intermediate-1-l07","y4-intermediate-1-l08","y4-intermediate-1-l09","y4-intermediate-1-l10","y4-intermediate-1-l11","y4-intermediate-1-l12"]);function no(e,t,a,n){let r=ao.has(e.key);if(t==="vocabulary"){let s=a.count?`${a.count} 詞`:"生字";return r?`<span class="module-status status-verified">${s} · 已核對</span>`:`<span class="module-status status-unverified">${s} · 未核對</span>`}if(t==="grammar"){let s=a.count?`${a.count} 項`:"文法";return r?`<span class="module-status status-verified">${s} · 已核對</span>`:`<span class="module-status status-unverified">${s} · 未核對</span>`}return t==="reading"?n?'<span class="module-status status-verified">原聲課文 · 已核對</span>':"":t==="listening"?r?'<span class="module-status status-verified">原聲會話 · 已核對</span>':n?'<span class="module-status status-practice">整理中</span>':'<span class="module-status status-unverified">未核對</span>':t==="exercises"?r?'<span class="module-status status-verified">互動測驗 · 已核對</span>':'<span class="module-status status-unverified">未核對</span>':""}function ro(e){let t=ot(e.key),a=Qt(e),n=t?.title||qn[e.key],r=a?"reading":"vocabulary";return`<article class="lesson-tile" data-lesson-key="${e.key}">
    <div class="lesson-tile-head">
      <p>${o(e.book)} · 第 ${e.lesson} 課</p>
      ${a?'<span class="lesson-tile-tag">原聲閱讀</span>':""}
    </div>
    <h3><a href="${we(e.key,r)}" data-course-focus="lesson-title">${n?`<span lang="ja">${o(n)}</span>`:`第 ${e.lesson} 課`} <span aria-hidden="true">→</span></a></h3>
    <div class="module-links">${gs(e).map(([s,i])=>{let l=e.modules[s];return`<a href="${we(e.key,s)}"><span>${i}</span>${no(e,s,l,a)}</a>`}).join("")}</div>
  </article>`}function bs(e,t){if(!t)return"";let a=e.filter(r=>r.schoolYear===t),n=[...new Set(a.map(r=>r.book))];return`<section class="course-year-section" aria-labelledby="year-lessons-title">
    <h2 id="year-lessons-title" tabindex="-1">第 ${t} 學年 <small>${a.length} 課</small></h2>
    ${n.map(r=>`<h3 class="course-book-heading">${o(r)}</h3>
    <div class="lesson-directory">${a.filter(s=>s.book===r).map(ro).join("")}</div>`).join("")}
  </section>`}function ps(e){return`<article class="course-material" id="source-${o(e.id)}" tabindex="-1">
    <h3 lang="ja">${o(e.title||e.pattern||e.kanji||e.kana)}</h3>
    ${e.kanji&&e.kana?`<p lang="ja">${o(e.kana)}</p>`:""}
    ${e.meaningZh?`<p>${o(e.meaningZh)}</p>`:""}
    ${e.explanationZh?`<p>${o(e.explanationZh)}</p>`:""}
    ${bt(e)}
    ${["vocabulary","grammar"].includes(e.type)?`<button type="button" data-material-review="${o(e.id)}">溫習這張卡</button>`:""}
  </article>`}function so(e){return`${e.readerId?'<div id="reader-view"><p role="status">正在載入正文…</p></div>':""}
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
  </details>`}async function Ln(e,t){let a=await wt(st(e.readerId),"application/json",t),n=Ht(await a.json(),e);if(!n)throw new Error("Invalid reader");let r;if(e.studyId)try{let s=await wt(st(e.studyId),"application/json",t);r=Vt(await s.json(),e,n)}catch{}return{blocks:n,study:r}}async function io(e,t,a,n,r,s,i){let l=e.querySelector("#page-view"),y=e.querySelector("#reader-view"),d=e.querySelector("#show-reader"),v=e.querySelector("#show-page"),k=S=>{y&&(y.hidden=!S,l.hidden=S,S||(y.querySelector("audio")?.pause(),e.querySelector(".reader-scan").open=!0,i()),d.setAttribute("aria-pressed",String(S)),v.setAttribute("aria-pressed",String(!S)))};if(d?.addEventListener("click",()=>k(!0)),v?.addEventListener("click",()=>k(!1)),!!y)try{let[{blocks:S,study:b},j]=await Promise.all([s,n]);if(!a())return;lo(y,S,b,b?"正文及註音已對照原頁。圖像及附註可在「原頁」查看。":"此處顯示已核對的日文正文。註音、圖像及附註可在「原頁」查看。",j);let T=ms(j?.audio,t,S,r);T.length&&Ta(y.querySelector(".reader-body"),T,st(r),Oa)}catch{if(!a())return;k(!1),d.disabled=!0,e.querySelector(".reader-switch").insertAdjacentHTML("afterend",'<p class="content-origin" role="status">文字版暫未能載入，可查看原頁。</p>')}}function oo(e){if(typeof e?.title!="string"||!e.title.trim())return"";let t=e.titleTokens;return`<h3 class="official-reader-title" lang="ja">${Array.isArray(t)&&t.map(n=>typeof n=="string"?n:n?.text).join("")===e.title&&t.every(n=>typeof n=="string"||typeof n?.reading=="string"&&/^[ぁ-ゖー]+$/u.test(n.reading))?t.map(n=>typeof n=="string"?o(n):`<ruby>${o(n.text)}<rt>${o(n.reading)}</rt></ruby>`).join(""):o(e.title)}</h3>
    ${typeof e.guide=="string"?`<p class="official-reading-guide">${o(e.guide)}</p>`:""}`}function ms(e,t,a,n){if(!n||e?.audioId!==n||!Number.isFinite(e.duration)||!Array.isArray(e.pages?.[t.assetId]))return[];let r=new Map(a.map((i,l)=>[i.id,l])),s=e.pages[t.assetId];return s.every((i,l)=>i&&r.has(i.id)&&Number.isFinite(i.start)&&Number.isFinite(i.end)&&i.start>=0&&i.end>i.start&&i.end<=e.duration&&(l===0||r.get(s[l-1].id)<r.get(i.id)&&s[l-1].end<=i.start))?s:[]}function lo(e,t,a,n,r){e.innerHTML=`${oo(r)}<div class="reader-controls" role="group" aria-label="正文文字大小">
    <button type="button" id="reader-smaller" aria-label="縮小正文字體">A−</button>
    <button type="button" id="reader-larger" aria-label="放大正文字體">A＋</button>
  </div>
  <div class="reader-body" lang="ja"></div>
  <p class="content-origin">${o(n)}</p>`,a?xa(e,a):ja(e,t);let s=1.2,i=l=>{s=Math.min(2.4,Math.max(1,s+l)),e.querySelector(".reader-body").style.fontSize=`${s}rem`};e.querySelector("#reader-smaller").addEventListener("click",()=>i(-.2)),e.querySelector("#reader-larger").addEventListener("click",()=>i(.2))}async function co(e,t,a){let n=e.querySelector("#source-page-frame"),r=100,s=i=>{r=Math.max(50,Math.min(250,r+i));let l=n.querySelector("img");l&&(l.style.width=`${r}%`)};e.querySelector("#page-zoom-in").addEventListener("click",()=>s(25)),e.querySelector("#page-zoom-out").addEventListener("click",()=>s(-25));try{let i=await a.load(t.assetId,"image/");if(!i)return;let l=`${t.label}原文，PDF 第 ${t.page} 頁，印刷頁 ${t.printedPage}`;n.innerHTML=`<img src="${i}" alt="${o(l)}" id="original-page-image">`,s(0)}catch{a.isCurrent()&&(n.innerHTML="<p>原頁尚未下載，請連線本機服務後重試。</p>")}}async function Tn(e,t,a,n){let r=t.modules.reading;if(!r.available){e.innerHTML='<div class="course-empty"><h3>未有閱讀資料</h3><p>可先使用本課生字、文法與原創練習。</p></div>';return}let s=r.pages||[],i=s.find(W=>`p-${W.page}`===n),l=i||s[0],y=st(r.assetId)+(l?`#page=${encodeURIComponent(l.page)}`:""),d=t.modules.listening,v=r.kind==="dialogue",k=fs(t.key,r.learningId),S=l?.readerId?Ln(l):null;e.innerHTML=`<section class="original-section">
    <p class="content-origin">${v?"原課本會話":"原課本"} · 私人本機來源</p>
    ${l&&(d.audioId||d.online)?`<details class="reading-narration"><summary>${v?"會話原聲":"課文朗讀"}</summary><div class="narration-content"></div></details>`:""}
    ${s.length>1?`<nav class="reader-pages" aria-label="本篇閱讀頁">
      ${s.map(W=>`<a href="${we(t.key,"reading",`p-${W.page}`)}"
        ${W===l?'aria-current="page"':""}>原書第 ${o(W.printedPage)} 頁</a>`).join("")}
      </nav>`:""}
    ${n&&!i&&l?'<p class="course-note" role="status">找不到指定閱讀頁，已開啟本篇第一頁。</p>':""}
    ${l?so(l):"<p>原文尚待核對。</p>"}
    ${r.learningId?'<details class="official-learning"><summary>課文繁中翻譯同理解練習</summary><div></div></details>':""}
    ${hs}
    ${ks(t,y)}
  </section>`;let b=e.querySelector(".official-learning");b?.addEventListener("toggle",async()=>{let W=b.querySelector("div");if(!(!b.open||W.hasChildNodes())){W.textContent="正在載入課文練習…";try{let re=await Promise.all(s.filter(D=>D.readerId).map(D=>D===l?S:Ln(D))),B=mn(await k,re,t);if(!B)throw new Error("Unavailable textbook practice");if(!a.isCurrent())return;Ct(W,B,{official:!0,mode:"translation",vocabulary:a.vocabulary,accountId:a.getAccountId()})}catch{a.isCurrent()&&(W.textContent="課文譯文及練習暫未能載入。")}}});let j=e.querySelector(".reading-narration");j?.addEventListener("toggle",()=>{if(!j.open){j.querySelector("audio")?.pause();return}let W=j.querySelector(".narration-content");W.hasChildNodes()||(d.audioId?Cn(W,d,a):Ss(W,d.online))});let T=[[r.assetId,"application/pdf"]];r.learningId&&T.push([r.learningId,"application/json"]),r.learningId&&d.audioId&&T.push([d.audioId,"audio/"]);for(let W of r.pages||[])T.push([W.assetId,"image/"]),W.readerId&&T.push([W.readerId,"application/json",W]),W.studyId&&T.push([W.studyId,"application/json",W]);let N=vs(e,T,a.isCurrent);if(l){let W,re=()=>W??(W=co(e,l,a)),B=e.querySelector(".reader-scan");B.addEventListener("toggle",()=>{!B.open||l.readerId||re()}),await io(e,l,a.isCurrent,k,d.audioId,S,re)}a.isCurrent()&&await N()}var hs=`<div class="private-source-actions">
  <button type="button" id="download-private">準備本課閱讀離線副本</button></div>
  <p class="private-offline-status" id="private-offline-status" role="status">正在檢查閱讀離線副本…</p>`;function vs(e,t,a){let n=e.querySelector("#private-offline-status"),r=async()=>{let i=await Promise.all(t.map(async([l,y,d])=>{let v=await Ba(st(l));if(!v?.headers.get("Content-Type")?.startsWith(y))return!1;if(!d)return!0;try{let k=await v.json();if(l!==d.studyId)return!!Ht(k,d);let S=await Ba(st(d.readerId)),b=S&&Ht(await S.json(),d);return!!Vt(k,d,b)}catch{return!1}}));a()&&(n.textContent=i.every(Boolean)?"本課閱讀副本已可離線使用。":i.some(Boolean)?"已儲存部分閱讀資料，整課閱讀副本尚未完成。":"本課閱讀尚未準備離線副本。")},s=e.querySelector("#download-private");return s.addEventListener("click",async()=>{s.disabled=!0,n.textContent="正在準備本課閱讀離線副本…";try{for(let[i,l]of t)await wt(st(i),l);await r()}catch{a()&&(n.textContent="離線下載未完成，請保持本機服務連線後重試。")}finally{s.disabled=!1}}),r}function uo(e,t){let a=!0,n=()=>a&&e.isConnected;return t.then(r=>{let s=r?.reading;if(!n()||!s?.pages?.length)return;let i=[];s.learningId&&i.push([s.learningId,"application/json"]),r.listening?.audioId&&i.push([r.listening.audioId,"audio/"]);for(let l of s.pages)l.readerId&&i.push([l.readerId,"application/json",l]),l.studyId&&i.push([l.studyId,"application/json",l]);i.length&&(e.innerHTML=hs,vs(e,i,n)())}),()=>{a=!1}}function ks(e,t){let a=e.local.guide;return!t&&!a?"":`<details class="course-references"><summary>資料來源</summary>
    <div class="private-source-actions">
      ${t?`<a class="original-reference" href="${o(t)}" target="_blank" rel="noopener">課本原頁 ↗</a>`:""}
      ${a?`<a href="${st(a.assetId)}" target="_blank" rel="noopener">學習輔導用書 · 未核對 ↗</a>`:""}
    </div>
  </details>`}function Oa(){let e=1;try{let t=Number(localStorage.getItem(Pt));In.includes(t)&&(e=t)}catch{}return e}function Mn(e,t){let a=e.querySelector(".narration-rate select"),n=Oa();a.value=String(n),t.defaultPlaybackRate=n,t.playbackRate=n,t.preservesPitch=!0,a.addEventListener("change",()=>{let r=Number(a.value);t.defaultPlaybackRate=r,t.playbackRate=r;try{localStorage.setItem(Pt,String(r))}catch{}}),t.addEventListener("ratechange",()=>{if(In.includes(t.playbackRate)){a.value=String(t.playbackRate);try{localStorage.setItem(Pt,a.value)}catch{}}})}function $s(e,t){return`<audio controls preload="${t}" src="${o(e)}">此瀏覽器未支援音訊播放。</audio>
    ${ws()}`}function ws(e="narration-rate"){return`<label class="narration-rate" for="${e}">播放速度
      <select id="${e}">${In.map(t=>`<option value="${t}">${t}×</option>`).join("")}</select>
    </label>`}function Ss(e,t){let a=o(t.url);e.innerHTML=`<div class="online-narration">
    <p class="content-origin">課文朗讀 · 天天日文 · 需連線 · 未逐句核對</p>
    ${$s(t.url,"none")}
    <p class="course-note" role="status"></p>
    <a href="${a}" target="_blank" rel="noopener noreferrer">另開錄音 ↗</a>
  </div>`;let n=e.querySelector("audio");Mn(e,n);let r=e.querySelector('[role="status"]');n.addEventListener("error",()=>{r.textContent="暫時未能播放，請檢查網絡連線後再試，或另開錄音。"}),n.addEventListener("playing",()=>{r.textContent=""})}async function Cn(e,t,a){let n=t.kind==="dialogue"?"原課本會話原聲":"原課本朗讀";e.innerHTML=`<p class="content-origin">${n} · 整段播放 · 未逐句核對</p>
    <p id="audio-status" role="status">正在載入音訊…</p><div id="private-audio"></div>`;let r=e.querySelector("#audio-status");try{let s=await a.load(t.audioId,"audio/");if(!s)return;let i=e.querySelector("#private-audio");i.innerHTML=$s(s,"metadata");let l=i.querySelector("audio");Mn(i,l);let y=()=>{a.isCurrent()&&(r.textContent="此錄音暫未能播放。")};l.addEventListener("error",y,{once:!0});let d=await Ba(st(t.audioId));l.error?y():a.isCurrent()&&(r.textContent=d?"朗讀副本已可離線播放。":"朗讀已載入，尚未儲存離線副本。")}catch{if(!a.isCurrent())return;r.textContent="音訊尚未下載，請連線本機服務後重試。";let s=document.createElement("button");s.type="button",s.textContent="重新載入錄音",s.addEventListener("click",()=>Cn(e,t,a),{once:!0}),r.after(s)}}async function Ha(e,t,a){if(!t.audioId&&t.online){e.innerHTML='<section class="original-section online-material"></section>',Ss(e.firstElementChild,t.online);return}if(!t.audioId){e.innerHTML='<div class="course-empty"><h3>未有可確認的聽力音訊</h3><p>可先閱讀本課教材。</p></div>';return}await Cn(e,t,a)}function js(e,{year:t,getAccountId:a}={}){let n=document.querySelector("#courses-view");if(!n||!Array.isArray(e?.lessons))return;let r=Xa(e,[],null),s=new Map(r.map(b=>[b.key,b])),l=pn(a||(()=>"")).read().filter(b=>s.has(b.key)&&Object.hasOwn(Qe,b.module)),y=l[0]||(s.has("y4-intermediate-1-l05")?{key:"y4-intermediate-1-l05",module:"reading",itemId:null,readerPosition:null}:null),d=y?s.get(y.key):null,v=y?ot(y.key)?.title||qn[y.key]:null,k=t||d?.schoolYear||4;if(k>=1&&k<=3){wn(n,{catalog:r,activeYear:k,recentEntries:l,byKey:s});return}let S=b=>{let j=s.get(b.key);return`<a href="${we(b.key,b.module,b.itemId)}" data-resume-reader="${o(b.readerPosition||"")}">
      ${o(Rt(j))} · ${Ot(j,b.module)}</a>`};n.innerHTML=`<header class="course-heading">
    <p class="eyebrow">大家的日本語 · 第 1–4 學年</p>
    <h1>日本語溫習室</h1>
  </header>
  ${d?`<section class="course-hero course-resume" data-course-nav="recent" aria-labelledby="course-resume-title">
    <div class="course-hero-top">
      <span class="course-hero-pill" id="course-resume-title">${l.length?"繼續上次學習":"學習起點"}</span>
      <span class="course-hero-meta">${o(Rt(d))}</span>
    </div>
    <h2 class="course-hero-title" lang="ja">${v?`第 ${d.lesson} 課 · ${o(v)}`:`第 ${d.lesson} 課 · ${Ot(d,y.module)}`}</h2>
    <div class="course-hero-actions">
      <a class="course-primary course-hero-cta" href="${we(y.key,y.module,y.itemId)}" data-resume-reader="${o(y.readerPosition||"")}">
        ▶ ${l.length?`繼續${Ot(d,y.module)}`:"開始閱讀第 5 課"}
      </a>
      <a class="course-hero-sub" href="${we(y.key,"vocabulary")}">生字</a>
      <a class="course-hero-sub" href="${we(y.key,"grammar")}">文法</a>
      <a class="course-hero-sub" href="${we(y.key,"listening")}">${Qt(d)?"聆聽":"會話"}</a>
    </div>
    ${l.length>1?`<details class="course-recent-more"><summary>其他最近課堂</summary><ul>${l.slice(1).map(b=>`<li>${S(b)}</li>`).join("")}</ul></details>`:""}
  </section>`:""}
  <section class="course-browse" aria-label="瀏覽全部課程">
    <div class="course-browse-head">
      <h2>全部課程</h2>
      <nav class="course-year-cards" data-course-nav="years" aria-label="按學年瀏覽">
        ${[1,2,3,4].map(b=>`<a class="course-year-card" data-course-year="${b}" href="${nt(b)}"
          aria-expanded="${k===b}" aria-controls="course-list"><b>第 ${b} 學年</b><span>${r.filter(j=>j.schoolYear===b).length} 課</span></a>`).join("")}
      </nav>
    </div>
    <div id="course-list" data-course-nav="directory" tabindex="-1">${bs(r,k)}</div>
  </section>`}async function xs({manifest:e,items:t,references:a,switchView:n,openReview:r,getReviewProgress:s,getAccountId:i,restoreLibrary:l,localPreview:y,speak:d,getReading:v,intermediateReader:k}){let S=document.querySelector("#courses-view"),b=document.querySelector("#lesson-view"),j=document.querySelector("#lesson-route-heading"),T=document.querySelector("#lesson-route-content"),{reader:N,loadMetadata:W}=k,re=A=>t.filter(w=>w.type==="vocabulary"&&at(w)===A);N.useCourse({vocabulary:re,getReading:v});let B,D,oe,P;b.addEventListener("play",A=>{if(A.target.tagName==="AUDIO"){B?.stop();for(let w of b.querySelectorAll("audio"))w!==A.target&&w.pause()}},!0);let K=document.querySelector("#remedial-view"),te=await W();y&&to(te?.lessons);let u=Xa(e,t,te?.lessons),O=new Map(u.map(A=>[A.key,A])),_=new Map(u.map((A,w)=>[A.key,w])),R=pn(i),x=null,q=null;function E(){if(x)return x;x=pr(u,t),q=new Map(x.map(w=>[w.id,w]));let A=new Map;for(let w of x)A.set(w.lessonKey,(A.get(w.lessonKey)||0)+1);for(let w of u){let p=A.get(w.key)||0;Object.assign(w.modules.exercises,{available:p>=5,count:p,review:p>=5?"unverified":"missing",evidence:"原創練習（AI 輔助），依據本課的學校詞彙、文法與例句編製。"})}return x}for(let A of u){let w=A.modules.vocabulary.count+A.modules.grammar.count;Object.assign(A.modules.exercises,{available:w>=5,count:w,review:w>=5?"unverified":"missing",evidence:"原創練習（AI 輔助），依據本課的學校詞彙、文法與例句編製。"})}let m=Xi(),C=[],$=0,Se=!0,ce,pe,Q,Ce;function ve(){let A=[...b.querySelectorAll(".reader-body")].find(p=>p.getClientRects().length);if(A?.getClientRects().length&&A.getBoundingClientRect().top<window.innerHeight){let p=A.querySelector("[data-sentence-id]")?"[data-sentence-id]":"[data-block-id]",h=[...A.querySelectorAll(p)].find(Z=>Z.getBoundingClientRect().bottom>100);if(h)return h.dataset.sentenceId||h.dataset.blockId}return[...b.querySelectorAll("[data-reading-position]")].find(p=>{let h=p.getBoundingClientRect();return h.top<window.innerHeight&&h.bottom>100})?.dataset.readingPosition||null}function He(A,w=null){O.has(A.key)&&R.remember({key:A.key,module:A.module,itemId:A.itemId,readerPosition:w})}function ue(A){if(pe===location.href){if(ce.view==="courses"){let w=un("courses");ia("courses",{scroll:window.scrollY,link:A?.getAttribute("href")||w?.link,linkSection:A?A.closest("[data-course-nav]")?.dataset.courseNav:w?.linkSection,linkKind:A?A.dataset.courseFocus:w?.linkKind})}if(ce.view==="lesson"){let w=ce.module==="reading"?ve():null;ia("lesson",{scroll:window.scrollY,readerPosition:w}),w&&R.read()[0]?.readerPosition!==w&&He(ce,w)}}}S.addEventListener("click",A=>{let w=A.target.closest("a");!w||A.defaultPrevented||A.button!==0||A.ctrlKey||A.metaKey||A.shiftKey||A.altKey||(Q=w.dataset.resumeReader||null,ue(w))}),b.addEventListener("click",A=>{A.target.closest('a[href^="#/"]')&&ue()}),window.addEventListener("scroll",()=>{clearTimeout(Ce);let A=location.href;Ce=setTimeout(()=>{A===location.href&&ue()},100)},{passive:!0});let ae=()=>{let A=ot(ce?.key);return!y&&A&&!A.publicReader&&ce.module==="reading"};window.addEventListener("pagehide",()=>{ue(),B?.stop(),D?.dispose(),D=void 0,oe?.dispose(),oe=void 0,P?.dispose(),P=void 0,N.stop(),ae()&&(++$,N.show({view:"courses"}))}),window.addEventListener("pageshow",A=>{A.persisted&&ae()&&Ne()}),window.addEventListener("jp-study-account-changed",()=>{ce?.view==="courses"&&qe(ce.year),(ae()||!y&&!kt(ce)&&["reading","listening"].includes(ce?.module))&&Ne()}),window.addEventListener("jp-study-reference-loaded",A=>{if(ce?.module!=="grammar"||ce.key!==A.detail)return;let w=b.querySelector(".lesson-references");if(!w)return;G(w,ce.key);let p=b.querySelector("[data-missing-source]"),h=p&&document.getElementById(`source-${ce.itemId}`);h&&w.contains(h)&&(p.remove(),h.focus())});function Ee(){try{localStorage.setItem(ln,JSON.stringify(m))}catch{Se=!1}}function qe(A){let w=R.read().filter(g=>O.has(g.key)&&Object.hasOwn(Qe,g.module)),p=w[0]||(O.has("y4-intermediate-1-l05")?{key:"y4-intermediate-1-l05",module:"reading",itemId:null,readerPosition:null}:null),h=p?O.get(p.key):null,Z=p?ot(p.key)?.title||qn[p.key]:null,ye=A||h?.schoolYear||4;if(ye>=1&&ye<=3){wn(S,{catalog:u,activeYear:ye,recentEntries:w,byKey:O});return}let ke=g=>{let L=O.get(g.key);return`<a href="${we(g.key,g.module,g.itemId)}" data-resume-reader="${o(g.readerPosition||"")}">
        ${o(Rt(L))} · ${Ot(L,g.module)}</a>`};S.innerHTML=`<header class="course-heading">
      <p class="eyebrow">大家的日本語 · 第 1–4 學年</p>
      <h1>日本語溫習室</h1>
    </header>
    ${h?`<section class="course-hero course-resume" data-course-nav="recent" aria-labelledby="course-resume-title">
      <div class="course-hero-top">
        <span class="course-hero-pill" id="course-resume-title">${w.length?"繼續上次學習":"學習起點"}</span>
        <span class="course-hero-meta">${o(Rt(h))}</span>
      </div>
      <h2 class="course-hero-title" lang="ja">${Z?`第 ${h.lesson} 課 · ${o(Z)}`:`第 ${h.lesson} 課 · ${Ot(h,p.module)}`}</h2>
      <div class="course-hero-actions">
        <a class="course-primary course-hero-cta" href="${we(p.key,p.module,p.itemId)}" data-resume-reader="${o(p.readerPosition||"")}">
          ▶ ${w.length?`繼續${Ot(h,p.module)}`:"開始閱讀第 5 課"}
        </a>
        <a class="course-hero-sub" href="${we(p.key,"vocabulary")}">生字</a>
        <a class="course-hero-sub" href="${we(p.key,"grammar")}">文法</a>
        <a class="course-hero-sub" href="${we(p.key,"listening")}">${Qt(h)?"聆聽":"會話"}</a>
      </div>
      ${w.length>1?`<details class="course-recent-more"><summary>其他最近課堂</summary><ul>${w.slice(1).map(g=>`<li>${ke(g)}</li>`).join("")}</ul></details>`:""}
    </section>`:""}
    <section class="course-browse" aria-label="瀏覽全部課程">
      <div class="course-browse-head">
        <h2>全部課程</h2>
        <nav class="course-year-cards" data-course-nav="years" aria-label="按學年瀏覽">
          ${[1,2,3,4].map(g=>`<a class="course-year-card" data-course-year="${g}" href="${nt(g)}"
            aria-expanded="${ye===g}" aria-controls="course-list"><b>第 ${g} 學年</b><span>${u.filter(L=>L.schoolYear===g).length} 課</span></a>`).join("")}
        </nav>
      </div>
      <div id="course-list" data-course-nav="directory" tabindex="-1">${bs(u,ye)}</div>
    </section>`}function Me(A={}){m=gr(m,E(),{...A,reviewCards:s().cards}),Ee(),yt(location.hash).view!=="remedial"?location.hash="/remedial":(Pe(),K.querySelector("#question-prompt")?.focus())}function G(A,w){let p=a.filter(h=>at(h)===w);A.innerHTML=p.length?`<h3>學校補充資料</h3>
      <div class="course-material-list">${p.map(ps).join("")}</div>`:""}async function Re(A){let w=O.get(A.key),p=A.module;if(!w){j.replaceChildren(),T.innerHTML=`<h1>找不到這課</h1>${ds}`;return}if(kt(A)&&p==="reading")return j.replaceChildren(),T.replaceChildren(),N.documentTitle;let h=ot(w.key);if(h&&p==="listening")return j.replaceChildren(),D=jn(T,{lesson:w,metadata:h,module:w.modules.listening,assetUrl:st,privateFetch:wt,openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),applyRate:V=>{try{let fe=Number(localStorage.getItem(Pt));fe>=.5&&fe<=2&&(V.playbackRate=fe)}catch{}},getRate:()=>{try{return Number(localStorage.getItem(Pt))||1}catch{return 1}}}),D.focusTarget;if(h&&["vocabulary","grammar","exercises"].includes(p)){j.replaceChildren();let V=p==="exercises"?[]:t.filter(F=>F.type===p&&at(F)===w.key),fe=p==="exercises"?t.filter(F=>F.type==="grammar"&&at(F)===w.key):[],_e=p==="grammar"?a.filter(F=>at(F)===w.key):[],I=p==="exercises"?E().filter(F=>F.lessonKey===w.key):[];return P=is(T,{lesson:w,metadata:h,type:p,records:V,grammarRecords:fe,references:_e,lessonQuestions:I,reviewProgress:s(),itemId:A.itemId,openReview:r,openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),savePosition:()=>ue(),speak:d}),P.focusTarget}if(p==="reading"){j.replaceChildren();let V=_.get(w.key);return oe=cs(T,{lesson:w,catalog:u,previousLesson:u[V-1]||null,nextLesson:u[V+1]||null,assetUrl:st,privateFetch:wt,fetchPublicReading:async fe=>{let _e=await fetch(`data/reading/${encodeURIComponent(fe)}.json`);return _e.ok?_e.json():null},openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),getVocabulary:fe=>re(fe),getAccountId:i,getRate:()=>Oa(),setRate:fe=>{try{localStorage.setItem(Pt,String(fe))}catch{}}}),oe.focusTarget}if(da(w)&&p==="listening"){let V=Kr(w.key);if(V)return j.replaceChildren(),D=jn(T,{lesson:w,metadata:V,module:w.modules.listening,useY13Header:!0,catalog:u,assetUrl:st,privateFetch:wt,openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),applyRate:fe=>{try{let _e=Number(localStorage.getItem(Pt));_e>=.5&&_e<=2&&(fe.playbackRate=_e)}catch{}},getRate:()=>{try{return Number(localStorage.getItem(Pt))||1}catch{return 1}}}),D.focusTarget}if(da(w)&&["vocabulary","grammar","listening","exercises"].includes(p)){j.replaceChildren();let V=_.get(w.key),fe=p==="vocabulary"||p==="grammar"?t.filter(he=>he.type===p&&at(he)===w.key):[],_e=p==="grammar"?a.filter(he=>at(he)===w.key):[],I=w.modules[p],F=p==="listening"?async he=>{let ie=$,J={isCurrent:()=>ie===$,getAccountId:i,vocabulary:re(w.key),async load(Ve,U){let Fe=await(await wt(st(Ve),U)).blob();if(!J.isCurrent())return null;let Ie=URL.createObjectURL(Fe);return C.push(Ie),Ie}};if(I.online?.shared){J.isCurrent()&&he.insertAdjacentHTML("beforeend",`<p><a class="y13-link-btn" href="${we(w.key,"reading")}">睇課文及播放本段 →</a></p>`);return}if(!w.reading){await Ha(he,I,J);return}let ne=w.local.reading?.kind==="dialogue"&&w.local.reading.pages.some(Ve=>Ve.readerId),je=!!(I.audioId||I.online||ne),se='<div class="lesson-reading-practice"><p role="status">正在載入本課練習…</p></div>';he.innerHTML=`${je?'<div class="lesson-original"></div>':""}${se}`;let Oe=he.querySelector(".lesson-original"),xe=he.querySelector(".lesson-reading-practice"),Ke=async()=>{try{let Ve=Mt(v?.(w.reading),w.key);if(!Ve){let U=await fetch(w.reading,{cache:"no-cache"});if(!U.ok)throw new Error("Missing reading lesson");Ve=Mt(await U.json(),w.key)}if(!Ve)throw new Error("Invalid reading lesson");if(!J.isCurrent())return;B=Ct(xe,Ve,{mode:A.mode,listening:!0,vocabulary:J.vocabulary,accountId:i(),speak:d&&(U=>(he.querySelectorAll("audio").forEach(ze=>ze.pause()),d(U)))})}catch{J.isCurrent()&&(xe.innerHTML='<p class="course-note" role="status">暫時未能載入本課練習。</p>')}};await Promise.all([Ke(),Oe&&(ne?Tn(Oe,w,J,A.itemId):Ha(Oe,I,J))])}:void 0;return p==="exercises"&&E(),P=Zr(T,{lesson:w,catalog:u,previousLesson:u[V-1]||null,nextLesson:u[V+1]||null,type:p,records:fe,references:_e,itemId:A.itemId,openReview:r,openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),savePosition:()=>ue(),speak:d,startLessonExercises:()=>Me({lessonKey:w.key}),mountListening:F}),P.focusTarget}let Z=w.modules[p],ye=_.get(w.key),ke=(V,fe)=>V?`<a href="${we(V.key,p)}">${fe}<small>${o(Rt(V))}</small></a>`:"";j.innerHTML=`<a class="back-link" href="${nt(w.schoolYear,w.key)}">← 第 ${w.schoolYear} 學年</a>
      <header class="course-heading"><p class="eyebrow">${o(w.book)} · 第 ${w.schoolYear} 學年</p>
      <h1>第 ${w.lesson} 課</h1></header>
    <nav class="lesson-modules" aria-label="本課學習活動">
      ${gs(w).map(([V,fe])=>`<a href="${we(w.key,V)}" ${V===p?'aria-current="page"':""}>
        ${fe}</a>`).join("")}
    </nav>
    <div class="module-heading"><h2>${o(Z.title||Ot(w,p))}</h2></div>
    ${Z.evidence?`<p class="course-note">${o(Z.evidence)}</p>`:""}`,T.innerHTML=`<div id="lesson-module-content"></div>
    <footer class="lesson-footer">
      ${p!=="exercises"&&w.modules.exercises.available?`<a href="${we(w.key,"exercises")}">用五題重溫這課 →</a>`:""}
      <button type="button" id="open-lesson-cards">本課溫習卡</button>
    </footer>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${ke(u[ye-1],"← 上一課")}${ke(u[ye+1],"下一課 →")}
    </nav>`,b.querySelector("#open-lesson-cards").addEventListener("click",()=>r(w,p));let g=b.querySelector("#lesson-module-content");if(p==="vocabulary"||p==="grammar"){let V=t.filter(fe=>fe.type===p&&at(fe)===w.key);if(g.innerHTML=`<p class="content-origin">學校教材 · ${Z.count} 項</p>
        <div class="course-material-list">${V.map(ps).join("")}</div>
        ${p==="grammar"?'<div class="lesson-references"></div>':""}`,p==="grammar"&&G(g.querySelector(".lesson-references"),w.key),g.addEventListener("click",fe=>{let _e=fe.target.closest("[data-material-review]");_e&&(ue(),r(w,p,_e.dataset.materialReview))}),A.itemId){let fe=document.getElementById(`source-${A.itemId}`);if(fe&&g.contains(fe))return fe;g.insertAdjacentHTML("afterbegin",'<p class="course-note" role="status" data-missing-source>這課暫未找到指定項目，可查看下方教材。</p>')}return}if(p==="exercises"){E(),g.innerHTML=`<article class="exercise-intro"><p class="content-origin">原創練習 · 可選題目 ${Z.count} 題</p>
        <p>作答後可查看繁中解說、教材例句與原課連結。</p>
        <button class="course-primary" id="start-lesson-exercises" ${Z.available?"":"disabled"}>開始本課五題</button>
        ${Qt(w)&&w.reading?`<p><a href="${we(w.key,"reading")}?mode=questions">做本課閱讀理解 →</a></p>`:""}</article>`,g.querySelector("button").addEventListener("click",()=>Me({lessonKey:w.key}));return}let L=$,H={isCurrent:()=>L===$,getAccountId:i,vocabulary:re(w.key),async load(V,fe){let I=await(await wt(st(V),fe)).blob();if(!H.isCurrent())return null;let F=URL.createObjectURL(I);return C.push(F),F}};if(p==="listening"&&Z.online?.shared){H.isCurrent()&&g.insertAdjacentHTML("beforeend",`<p><a href="${we(w.key,"reading")}">睇課文及播放本段 →</a></p>`);return}if(!w.reading){p==="reading"&&await Tn(g,w,H,A.itemId),p==="listening"&&await Ha(g,Z,H);return}let le=p==="listening"&&w.local.reading?.kind==="dialogue"&&w.local.reading.pages.some(V=>V.readerId),$e=p==="reading"?!!Z.pages?.some(V=>V.readerId):!!(Z.audioId||Z.online||le),de='<div class="lesson-reading-practice"><p role="status">正在載入本課練習…</p></div>';g.innerHTML=`${$e?'<div class="lesson-original"></div>':""}
      ${de}
      ${p==="reading"&&!$e?ks(w,Z.assetId&&st(Z.assetId)):""}`;let Te=g.querySelector(".lesson-original"),Le=g.querySelector(".lesson-reading-practice"),Y=async()=>{try{let V=Mt(v?.(w.reading),w.key);if(!V){let fe=await fetch(w.reading,{cache:"no-cache"});if(!fe.ok)throw new Error("Missing reading lesson");V=Mt(await fe.json(),w.key)}if(!V)throw new Error("Invalid reading lesson");if(!H.isCurrent())return;B=Ct(Le,V,{mode:A.mode,listening:p==="listening",vocabulary:H.vocabulary,accountId:i(),speak:d&&(fe=>(g.querySelectorAll("audio").forEach(_e=>_e.pause()),d(fe)))})}catch{H.isCurrent()&&(Le.innerHTML='<p class="course-note" role="status">暫時未能載入本課練習。</p>')}};await Promise.all([Y(),Te&&(p==="reading"||le?Tn(Te,w,H,A.itemId):Ha(Te,Z,H))])}function be(A,w,p){let h=O.get(A.lessonKey),Z=we(A.lessonKey,A.module,A.sourceId),ye=we(A.lessonKey,A.exampleModule,A.exampleSourceId);return`<div class="question-feedback" ${w.correct?"":"data-incorrect"}>
      <h3 id="question-feedback-title" tabindex="-1">${w.correct?"答對了":"正確答案"} · ${o(A.options.find(ke=>ke.id===A.answerId).text)}</h3>
      <p>${o(A.explanationZh)}</p>
      <blockquote class="feedback-example"><p lang="ja">${o(A.example.ja)}</p><p>${o(A.example.zh)}</p></blockquote>
      <div class="feedback-links"><a href="${Z}">回看 ${o(Rt(h))} · ${Qe[A.module]} →</a>
      ${ye===Z?"":`<a href="${ye}">查看教材例句 →</a>`}</div>
      <button type="button" class="course-primary" id="next-question">${p===4?"查看五題結果":"下一題"}</button>
    </div>`}function Pe(){E();let A=m.session;A&&!A.ids.every(h=>q.has(h))&&(m={...m,session:null},Ee(),A=null);let w=`<div class="pillar-switcher" role="navigation" aria-label="溫習功能切換">
      <button type="button" data-sub-view="review">閃卡溫習</button>
      <button type="button" class="active" data-sub-view="remedial" aria-current="page">五題補弱</button>
    </div><header class="course-heading"><p class="eyebrow">原創練習 · AI 輔助</p>
      <h1>五題快速補弱</h1></header>`,p=Object.keys(m.wrong).filter(h=>q.has(h)).length;if(!A||A.finished){let h=A?.finished?`<article class="remedial-result"><h2 tabindex="-1">完成五題</h2>
        <p><b>${Object.values(A.answers).filter(Z=>Z.correct).length} / 5</b> 答對</p>
        <ol>${A.ids.map(Z=>{let ye=q.get(Z);return`<li>${A.answers[Z].correct?"答對":"答錯"} · ${o(ye.prompt)}
          <a href="${we(ye.lessonKey,ye.module,ye.sourceId)}">${o(Rt(O.get(ye.lessonKey)))}</a></li>`}).join("")}</ol></article>`:"";K.innerHTML=`${w}${h}<div class="remedial-start">
        <h2>選擇練習方式</h2>
        <button type="button" class="course-primary" id="start-quick">開始跨學年五題</button>
        <button type="button" id="start-wrong">跨學年錯題優先</button>
        <p>原創錯題 ${p} 題 · 已完成 ${m.completed} 組</p>
        <p class="course-note">錯題優先會參考溫習卡及原創題的答錯紀錄。少於五題時會加入標示為「補充溫習」的題目。</p>
      </div>${us}`,K.querySelector("#start-quick").addEventListener("click",()=>Me()),K.querySelector("#start-wrong").addEventListener("click",()=>Me({wrongOnly:!0}))}else{let h=q.get(A.ids[A.index]),Z=A.answers[h.id],ye=O.get(h.lessonKey),ke=A.supplementIds.includes(h.id)?"補充溫習":A.wrongOnly?"錯題重試":"原創題";K.innerHTML=`${w}<article class="remedial-card">
        <div class="remedial-meta"><b>第 ${A.index+1} / 5 題</b><span>${ke}</span></div>
        <p>${o(Rt(ye))} · ${Qe[h.module]}</p>
        <h2 id="question-prompt" tabindex="-1">${o(h.prompt)}</h2>
        <div class="question-options" role="group" aria-labelledby="question-prompt">${h.options.map(g=>{let L=Z?g.id===h.answerId?"option-correct":g.id===Z.answerId?"option-wrong":"":"";return`<button type="button" data-answer="${g.id}" ${Z?"disabled":""} class="${L}">${o(g.text)}
            ${L==="option-correct"?" ✓":""}</button>`}).join("")}</div>
        ${Z?be(h,Z,A.index):""}
      </article>
      <button type="button" id="new-remedial-session">另開一組跨年五題</button>${us}`,K.querySelectorAll("[data-answer]").forEach(g=>g.addEventListener("click",()=>{m=fr(m,E(),g.dataset.answer,s().cards),Ee(),Pe(),K.querySelector("#question-feedback-title")?.focus()})),K.querySelector("#next-question")?.addEventListener("click",()=>{m=yr(m),Ee(),Pe(),K.querySelector("#question-prompt, .remedial-result h2")?.focus()}),K.querySelector("#new-remedial-session").addEventListener("click",()=>Me())}K.querySelector("#remedial-storage-status").textContent=Se?"補弱練習進度儲存在此瀏覽器。":"瀏覽器未能儲存補弱進度，重新載入後可能遺失。"}async function Ne(){let A=yt(location.hash),w=ce,p=++$;B?.stop(),B=void 0,D?.dispose(),D=void 0,oe?.dispose(),oe=void 0,P?.dispose(),P=void 0,ce=A,pe=location.href;let h=un(A.view),Z=Q;Q=null;let ye=!w&&N.root&&!N.root.hidden&&kt(A)&&A.module==="reading",ke=N.show(A);b.querySelectorAll("audio").forEach(L=>{N.root?.contains(L)||L.pause()}),C.forEach(L=>URL.revokeObjectURL(L)),C=[];let g=A.view==="missing"?"lesson":A.view;if(n(g,{route:!1,lesson:O.get(A.key),preserveScroll:ye}),g==="courses")if(qe(A.year),h){let L=[...S.querySelectorAll("a")].find(le=>le.getAttribute("href")===h.link&&le.closest("[data-course-nav]")?.dataset.courseNav===h.linkSection&&le.dataset.courseFocus===h.linkKind),H=L?.closest("details");H&&(H.open=!0),L?.focus({preventScroll:!0}),window.scrollTo(0,h.scroll)}else A.lesson?[...S.querySelectorAll(".lesson-tile")].find(L=>L.dataset.lessonKey===A.lesson)?.querySelector("h3 a").focus():A.year&&w?.view==="courses"&&S.querySelector("#year-lessons-title")?.focus();if(g==="library"&&l(A,h),g==="remedial"&&Pe(),A.view==="lesson"){let L=A.module==="reading"&&ot(A.key)?.pages.some($e=>`p-${$e.page}`===A.itemId)?A.itemId:null,H=Z||h?.readerPosition||L;He(A,H||null);let le=await Re(A);if(H&&await ke,p!==$||ye&&!h&&!H)return;if(H){let $e=[...b.querySelectorAll("[data-sentence-id], [data-block-id], [data-reading-position]")].find(de=>de.getClientRects().length&&(de.dataset.sentenceId===H||de.dataset.blockId===H||de.dataset.readingPosition===H));$e?$e.scrollIntoView({block:"start"}):h&&window.scrollTo(0,h.scroll)}else h?(le?.focus({preventScroll:!0}),window.scrollTo(0,h.scroll)):le?.focus()}A.view==="missing"&&(j.replaceChildren(),T.innerHTML=`<h1>找不到這個頁面</h1>${ds}`)}history.scrollRestoration="manual",window.addEventListener("hashchange",Ne),await Ne()}var po=300*1e3;function Es(){let e=document.querySelector("#offline-status"),t=document.querySelector("#pwa-update"),a=document.querySelector("#pwa-update-now"),n=document.querySelector("#pwa-update-later"),r=document.querySelector("#check-for-update-button"),s=document.querySelector("#update-check-status"),i=document.querySelector("#offline-download"),l=document.querySelector("#offline-cancel"),y=document.querySelector("#offline-remove"),d=document.querySelector("#offline-progress"),v=document.querySelector("#offline-size"),k=document.querySelector("#offline-connection");if(!e||!t||!r||!s)return;if(!("serviceWorker"in navigator)){e.textContent="此瀏覽器未能儲存基本教材副本。",e.dataset.state="incomplete",r.disabled=!0;return}let S,b=0,j=!1,T=!1,N=!1,W=!1,re,B=!1,D=()=>navigator.serviceWorker.controller||S?.active,oe={online:"未下載基本教材。",ready:"基本教材已可離線使用。",incomplete:"基本教材副本未完整，請連線後重新下載。",removed:"已移除基本教材副本。"},P={quota:"儲存空間不足，下載未完成。",network:"下載未完成，請檢查連線後重試。",storage:"目前無法讀寫離線儲存，請稍後重試。"};function K(){let C=navigator.onLine;k.hidden=C;let{ready:$,state:Se,downloading:ce,updateAvailable:pe,readerMissing:Q,completed:Ce=0,total:ve=0,bytes:He,estimatedBytes:ue,error:ae,cancelled:Ee}=re||{},qe=$?"舊版基本教材仍可離線使用。":"",Me=oe[Se]||"正在檢查基本教材的離線狀態…";Q&&$&&(Me="基本教材已可離線使用。公開課文尚未下載。"),pe&&$&&(Me="有新版基本教材可下載，現有副本仍可離線使用。"),Ee&&(Me=`已取消下載。${qe}`),ae&&(Me=`${P[ae]||P.storage}${qe}`),ce&&(Me=`正在下載基本教材${ve?`（${Ce}／${ve} 個檔案）`:""}。${qe}`),e.textContent=Me,e.dataset.state=$&&!C&&!ce?"offline":Se||"checking";let G=$&&He?He:ue,Re=$&&He&&pe&&ue?`，新版本約 ${(ue/1024/1024).toFixed(1)} MB`:"";v.textContent=G?`${$&&He?"現有副本":"預計下載"}約 ${(G/1024/1024).toFixed(1)} MB${Re}。`:"",d.hidden=!ce,ce&&ve?(d.max=ve,d.value=Ce):d.removeAttribute("value"),i.textContent=pe?"下載離線更新":Se==="incomplete"||Q?"重新下載基本教材":"下載基本教材",i.hidden=!!($&&!pe&&!Q&&!ce),i.disabled=!D()||!re||!C||!!ce||B,l.hidden=!ce,l.disabled=B,y.hidden=!($||Se==="incomplete")||!!ce,y.disabled=B}function te(C){let $=D();!$||B||(B=!0,K(),$.postMessage({type:C}))}let u=(C,$="")=>{s.textContent=C,s.dataset.state=$,s.hidden=!C},O=()=>{let C=yt(location.hash),$=C.module==="reading"&&kt(C),Se=!!(S?.waiting&&navigator.serviceWorker.controller);t.hidden=!Se||$||N,!W&&(Se&&$?u("發現新版本，可在這裡更新。","available"):s.dataset.state==="available"&&u(""))},_=()=>D()?.postMessage({type:"GET_OFFLINE_STATUS"}),R=()=>{if(!(!j||T)){try{if(sessionStorage.getItem("jp-study-update-reload")==="1")return;sessionStorage.setItem("jp-study-update-reload","1")}catch{}T=!0,window.location.reload()}},x=()=>{let C=S?.waiting;return C?(j=!0,C.postMessage({type:"SKIP_WAITING"}),!0):!1},q=()=>{!S||!navigator.onLine||Date.now()-b<po||(b=Date.now(),S.update().catch(()=>{}))},E=C=>{W=!1,r.disabled=!1,C&&u(C)},m=C=>{C&&C.addEventListener("statechange",()=>{let $=navigator.serviceWorker.controller;C.state==="installed"&&S?.waiting===C&&$&&$!==C&&(W?(u("正在套用新版本…"),x()):O()),C.state==="redundant"&&W&&E("更新檢查未完成")})};navigator.serviceWorker.addEventListener("message",C=>{let $=C.data||{};if($.type==="OFFLINE_STATUS"){let Se=re?.ready;re=$,B=!1,K(),!Se&&re.ready&&navigator.storage?.persist?.().catch(()=>{})}$.type==="UPDATE_ACTIVATED"&&R()}),navigator.serviceWorker.addEventListener("controllerchange",()=>{R(),_(),O()}),window.addEventListener("online",()=>{K(),q(),_()}),window.addEventListener("offline",()=>{K(),_()}),window.addEventListener("jp-study-tools-opened",_),window.addEventListener("hashchange",O),i.addEventListener("click",()=>te("DOWNLOAD_OFFLINE")),l.addEventListener("click",()=>te("CANCEL_OFFLINE")),y.addEventListener("click",()=>te("REMOVE_OFFLINE")),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&q()}),a.addEventListener("click",()=>{S?.waiting&&(a.disabled=!0,x())}),n.addEventListener("click",()=>{N=!0,O()}),r.addEventListener("click",async()=>{if(!(!S||W)){if(!navigator.onLine){u("目前離線，無法檢查更新","error");return}W=!0,r.disabled=!0,u("正在檢查更新…");try{await S.update(),S.waiting?(u("正在套用新版本…"),x()):S.installing||E("已是最新版本")}catch{E("暫時無法檢查更新","error")}}}),K(),navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"}).then(C=>{S=C;try{sessionStorage.removeItem("jp-study-update-reload")}catch{}m(C.installing),C.addEventListener("updatefound",()=>m(C.installing)),O(),navigator.serviceWorker.ready.then(_),q()}).catch(()=>{re={state:"incomplete",error:"storage"},K()})}function Rn(e=globalThis.navigator){let t=e?.audioSession;if(!t)return!1;try{return t.type="playback",t.type==="playback"}catch{return!1}}function go(e=globalThis.navigator,t=globalThis.matchMedia){let a=e?.userAgent||"",n=/iPad|iPhone|iPod/.test(a)||e?.platform==="MacIntel"&&(e?.maxTouchPoints||0)>1,r=n&&/Safari/.test(a)&&!/CriOS|FxiOS|EdgiOS|OPiOS/.test(a),s=!!(t?.("(display-mode: standalone)")?.matches||e?.standalone===!0),i=/Edg\//.test(a)?"edge":/Chrome\//.test(a)?"chrome":"other";return{isIOS:n,isSafari:r,isStandalone:s,browser:i}}function fo(e){return e.isIOS&&e.isSafari?{title:"將 Japanese Study 加入主畫面",content:"<ol><li>按 Safari 的「分享」按鈕。</li><li>選擇「加入主畫面」。</li><li>如有「開啟為網頁 App」選項，請啟用。</li><li>按「加入」。</li></ol>"}:e.isIOS?{title:"請使用 Safari 安裝",content:"<p>請先在 Safari 開啟這個網站，再按「分享」→「加入主畫面」。</p>"}:e.browser==="edge"?{title:"安裝 Japanese Study",content:"<p>此瀏覽器目前未提供原生安裝提示。請按右上角「⋯」→「應用程式」→「安裝此網站為應用程式」。</p>"}:e.browser==="chrome"?{title:"安裝 Japanese Study",content:"<p>此瀏覽器目前未提供原生安裝提示。請按右上角「⋮」→「投放、儲存及分享」→「安裝頁面為應用程式」。</p>"}:{title:"安裝 Japanese Study",content:"<p>此瀏覽器目前未提供原生安裝提示。請使用瀏覽器選單中的「安裝」或「加入主畫面」功能。</p>"}}function As(){let e=document.querySelector("#install-app-button"),t=document.querySelector("#install-modal"),a=document.querySelector("#install-modal-dialog"),n=document.querySelector("#install-modal-title"),r=document.querySelector("#install-modal-content"),s=document.querySelector("#install-modal-close"),i=document.querySelector("#install-modal-confirm");if(!e||!t||!a||!n||!r||!s||!i)return;let l=null,y=null,d=()=>go(),v=()=>{e.hidden=d().isStandalone},k=()=>{t.hidden=!0,y?.isConnected&&y.focus()},S=()=>{let j=fo(d());n.textContent=j.title,r.innerHTML=j.content,y=document.activeElement,t.hidden=!1,a.focus()},b=async()=>{if(!l){S();return}let j=l;l=null;try{await j.prompt(),(await j.userChoice)?.outcome==="accepted"&&(e.hidden=!0)}catch{}};window.addEventListener("beforeinstallprompt",j=>{j.preventDefault(),l=j}),window.addEventListener("appinstalled",()=>{l=null,e.hidden=!0,k()}),window.matchMedia?.("(display-mode: standalone)").addEventListener?.("change",v),e.addEventListener("click",b),s.addEventListener("click",k),i.addEventListener("click",k),t.addEventListener("click",j=>{j.target===t&&k()}),document.addEventListener("keydown",j=>{j.key==="Escape"&&!t.hidden&&(j.stopPropagation(),k())}),v()}var Ts={apiKey:"AIzaSyCSdO3u3tKY2r4iCoyz43PJB_GzRur2K3Q",authDomain:"japanese-study-sync.firebaseapp.com",projectId:"japanese-study-sync",storageBucket:"japanese-study-sync.firebasestorage.app",messagingSenderId:"702979152344",appId:"1:702979152344:web:b47bb163030d4f88557aad"};var Pn="https://www.gstatic.com/firebasejs/10.14.1";async function Ls(e){let[t,a,n]=await Promise.all([import(`${Pn}/firebase-app.js`),import(`${Pn}/firebase-auth.js`),import(`${Pn}/firebase-firestore.js`)]),r=t.getApps().length?t.getApp():t.initializeApp(Ts),s=a.getAuth(r),i=n.getFirestore(r);return await a.setPersistence(s,a.browserLocalPersistence),a.onAuthStateChanged(s,e),{auth:s,db:i,firestoreSdk:n,async signIn(){let l=new a.GoogleAuthProvider;l.setCustomParameters({prompt:"select_account"});try{return await a.signInWithPopup(s,l)}catch(y){throw["auth/popup-closed-by-user","auth/cancelled-popup-request"].includes(y.code)?new Error("已取消 Google 登入。"):y.code==="auth/popup-blocked"?new Error("登入視窗被封鎖，請允許彈出視窗後重試。"):new Error("Google 登入失敗，請稍後再試。")}},signOut:()=>a.signOut(s)}}var Da="jp-study-flashcard-review-progress",fa="jp-study-guest-review-progress",Ms=1;function Cs(e){return Object.values(jt(e).cards).some(t=>t.status||t.bookmarked)}function Et(e){return jt(JSON.parse(JSON.stringify(jt(e))))}function Is(e){let t=Date.parse(e);return Number.isFinite(t)?t:null}function Xt(e,t,{preserveBookmarks:a=!0}={}){let n=jt(e),r=jt(t),s={},i=[];for(let l of new Set([...Object.keys(n.cards),...Object.keys(r.cards)])){let y=n.cards[l],d=r.cards[l];if(!y){s[l]=d;continue}if(!d){s[l]=y;continue}let v=Is(y.lastReviewed),k=Is(d.lastReviewed),S=y;y.status!==d.status?v!==null&&k!==null&&v!==k?S=v>k?y:d:i.push(l):k!==null&&(v===null||k>v)&&(S=d),a||(S=k!==null&&(v===null||k>v)?d:y);let b=S.lastReviewed,j=a?y.bookmarked||d.bookmarked:S.bookmarked;s[l]={...S.status?{status:S.status}:{},...j?{bookmarked:!0}:{},...b?{lastReviewed:b}:{}}}return{progress:{version:1,cards:s},conflicts:i}}function Rs(e,t,a){return{schemaVersion:Ms,cardId:e,status:t.status||null,bookmarked:t.bookmarked===!0,lastReviewed:t.lastReviewed||null,updatedAt:a}}function Ps(e){let t={};for(let a of e){if(!a||a.schemaVersion!==Ms||typeof a.cardId!="string")continue;let n={};["correct","incorrect"].includes(a.status)&&(n.status=a.status),a.bookmarked===!0&&(n.bookmarked=!0),typeof a.lastReviewed=="string"&&(n.lastReviewed=a.lastReviewed),(n.status||n.bookmarked||n.lastReviewed)&&(t[a.cardId]=n)}return{version:1,cards:t}}var ya=e=>`jp-study-sync-migration-${e}`,zn=e=>`jp-study-sync-account-${e}`,Nn="jp-study-progress-owner",yo=e=>encodeURIComponent(e);function zs({getProgress:e,setProgress:t,onStatus:a,onUser:n,onMigration:r,onError:s,authFactory:i=Ls,storage:l}){if(!l)try{l=globalThis.localStorage}catch{l={getItem:()=>null,removeItem:()=>{},setItem:()=>{throw new Error("本機儲存不可用")}}}let y,d=null,v=null,k=null,S=0,b,j=null,T=(x,q)=>a?.({state:x,message:q}),N=(x,q=null)=>{try{return JSON.parse(l.getItem(x)||"null")??q}catch{return q}},W=(x,q)=>l.setItem(x,JSON.stringify(q)),re=x=>v===x&&x.generation===S,B=()=>`已同步 · ${new Intl.DateTimeFormat("zh-HK",{dateStyle:"short",timeStyle:"short"}).format(new Date)}`;function D(x){W(zn(x.uid),{progress:x.progress,pending:[...x.pending]})}async function oe(x){let{collection:q,getDocs:E}=y.firestoreSdk,m=await E(q(y.db,"users",x.uid,"progress"));return Ps(m.docs.map(C=>C.data()))}async function P(x,q,E){let{doc:m,writeBatch:C,serverTimestamp:$}=y.firestoreSdk;for(let Se=0;Se<E.length;Se+=450){let ce=C(y.db);for(let pe of E.slice(Se,Se+450))ce.set(m(y.db,"users",x.uid,"progress",yo(pe)),Rs(pe,q.cards[pe]||{},$()));if(await ce.commit(),!re(x))return}}async function K(){let x=v;if(!x?.active||!x.pending.size)return!0;if(x.inFlight)return x.inFlight;let q=[...x.pending],E=Et(x.progress);T("syncing","同步中…");let m=!1;return x.inFlight=(async()=>{try{if(await P(x,E,q),!re(x))return!1;for(let C of q)JSON.stringify(x.progress.cards[C])===JSON.stringify(E.cards[C])&&x.pending.delete(C);return D(x),T(x.pending.size?"pending":"synced",x.pending.size?"尚未同步":B()),m=!0,!0}catch(C){return re(x)&&(T(globalThis.navigator?.onLine===!1?"offline":"error",globalThis.navigator?.onLine===!1?"等待網絡連線":"同步失敗，請重試"),s?.(C)),!1}finally{x.inFlight=null,m&&re(x)&&x.pending.size&&(clearTimeout(k),k=setTimeout(()=>void K(),1200))}})(),x.inFlight}function te(x,q=Object.keys(x.cards)){let E=v;if(E){E.progress=Et(x),q.forEach(m=>E.pending.add(m));try{D(E)}catch(m){T("error","無法保存待同步進度"),s?.(m);return}E.active&&(T("pending","尚未同步"),clearTimeout(k),k=setTimeout(()=>void K(),1200))}}function u(x,q,E){return x.migration||(x.migration=O(x,q,E).finally(()=>{x.migration=null})),x.migration}async function O(x,q,E){W(`jp-study-sync-backup-${x.uid}`,{createdAt:new Date().toISOString(),local:q,cloud:E}),T("pending","請選擇進度處理方式");let m=await r({local:Et(q),cloud:Et(E),merge:Xt(q,E)});if(re(x)){if(m!=="merge"&&m!=="cloud"){l.setItem(ya(x.uid),"deferred"),D(x),T("pending","尚未同步");return}x.progress=m==="cloud"?Et(E):Xt(x.progress,E).progress,x.pending.clear(),x.active=!0,t(x.progress),l.setItem(ya(x.uid),m==="cloud"?"cloud":"merged"),m==="merge"?te(x.progress,Object.keys(x.progress.cards)):D(x),x.pending.size?await K():T("synced","已同步")}}async function _(x){let q=v;if(q){q.progress=Et(e());try{D(q)}catch(C){s?.(C)}}let E=N(Nn);clearTimeout(k);let m=++S;v=null,d=x;try{if(!d){E&&t(N(fa,{})),l.removeItem(Nn),T("guest","進度保存在此裝置"),n?.(null);return}let C=!E&&!N(zn(d.uid))&&l.getItem(ya(d.uid))&&N(fa);!E&&!C&&W(fa,Et(e()));let $=N(zn(d.uid)),Se=E===d.uid?Xt(e(),$?.progress||{},{preserveBookmarks:!1}).progress:Et(C?e():$?.progress||N(fa,{})),ce={uid:d.uid,generation:S,progress:Se,pending:new Set(Array.isArray($?.pending)?$.pending.filter(Ce=>typeof Ce=="string"):[]),active:!1,inFlight:null};v=ce,W(Nn,d.uid),t(Se),n?.(d),T("syncing","正在讀取雲端進度…");let pe=await oe(ce);if(!re(ce))return;let Q=l.getItem(ya(ce.uid));if(Q==="deferred"||!Q&&Cs(Se))await u(ce,ce.progress,pe);else{ce.progress=Xt(ce.progress,pe,{preserveBookmarks:!1}).progress,ce.active=!0,t(ce.progress),D(ce);for(let[Ce,ve]of Object.entries(ce.progress.cards))JSON.stringify(ve)!==JSON.stringify(pe.cards[Ce])&&ce.pending.add(Ce);D(ce),ce.pending.size?await K():T("synced","已同步")}}catch(C){m===S&&T("error","同步失敗，請重試"),s?.(C)}}function R(){return y?Promise.resolve():j||(j=(async()=>{try{if(y=await i(x=>{if(!y){b=x;return}return _(x)}),b!==void 0){let x=b;b=void 0,await _(x)}}catch(x){T("unavailable","同步服務暫時不可用"),s?.(x)}})().finally(()=>{j=null}),j)}return{initialise:R,async login(){if(y||await R(),!y)throw new Error("登入服務尚未準備好，請連線後再試。");return y.signIn()},async readLessonPage(x,q){if(!y||!x||d?.uid!==x||!lr(q))return null;let E=S,{doc:m,getDocFromServer:C}=y.firestoreSdk,$=await C(m(y.db,"users",x,"lessonReaders",q));return S===E&&$.exists()?$.data():null},async logout(){if(v?.active){for(;v.pending.size;)if(!await K())throw new Error("尚有未同步進度。")}return y?.signOut()},queue:te,flush:K,async retry(){y||await R();let x=v;if(!x)return;let q=await oe(x);if(!re(x))return;let E=l.getItem(ya(x.uid));if(!E||E==="deferred"){await u(x,x.progress,q);return}x.progress=Xt(x.progress,q,{preserveBookmarks:!1}).progress,x.active=!0,t(x.progress);let m=Object.keys(x.progress.cards).filter(C=>JSON.stringify(x.progress.cards[C])!==JSON.stringify(q.cards[C]));m.length||x.pending.size?te(x.progress,m):(D(x),T("synced","已同步"))},get user(){return d},get active(){return v?.active===!0}}}var ba=["127.0.0.1","localhost","[::1]"].includes(location.hostname),f={all:[],references:[],lessons:[],scopeDeck:[],deck:[],index:0,revealed:!1,quickSeen:0,seenKeys:new Set,type:["all","vocabulary","grammar"].includes(Dt("jp-study-deck-type"))?Dt("jp-study-deck-type"):"all",direction:Dt("jp-study-card-direction")==="zh-ja"?"zh-ja":"ja-zh",year:null,lesson:null,orderMode:Dt("jp-study-card-order-mode")==="random"?"random":"sequential",reviewFilter:"all",reviewProgress:jt(Qn(Da,{})),view:"courses",library:{query:"",years:[],lessons:[],types:[]}},z=e=>document.querySelector(e),We=e=>[...document.querySelectorAll(e)],Ze=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ua=window.matchMedia("(max-width:780px)");async function _a(e,t){let a=await fetch(e,{cache:"default",signal:t});if(!a.ok)throw new Error(`${e} 載入失敗 (${a.status})`);return a.json()}async function bo(){let e=new AbortController,t=setTimeout(()=>e.abort(),16e3);try{let a=await _a("./data/course-boot.json?v=fast-study-1",e.signal);if(a?.version!==1||!Array.isArray(a.manifest?.lessons)||!a.manifest.lessons.length||!a.groups)throw new Error("課程資料格式無效");for(let n of a.manifest.lessons){for(let r of["vocabulary","grammar","reference"])if(n[r]&&!Array.isArray(a.groups[n[r]]))throw new Error("課程資料不完整");if(n.reading&&a.groups[n.reading]?.key!==at(n))throw new Error("閱讀資料不完整")}return a}finally{clearTimeout(t)}}async function mo(e){try{let t=await fetch(`${e.reference}?v=year1-complete`,{cache:"no-cache"});if(!t.ok)throw new Error(`${e.reference} 載入失敗 (${t.status})`);let a=await t.json();if(!Array.isArray(a))throw new Error(`${e.reference} 格式無效`);f.references.push(...a);let n=new Map(f.lessons.map((r,s)=>[at(r),s]));if(f.references.sort((r,s)=>n.get(at(r))-n.get(at(s))||r.sourceOrder-s.sourceOrder),f.view==="library"){let r=document.activeElement?.dataset.librarySource;vt(!1,{limit:zt,open:Ga()}),r&&We("#library-grid [data-library-source]").find(s=>s.dataset.librarySource===r)?.focus({preventScroll:!0})}window.dispatchEvent(new CustomEvent("jp-study-reference-loaded",{detail:at(e)}))}catch(t){console.warn(t)}}var Hn=!1;async function ho(){try{let e=bo().catch(()=>null),t=yt(location.hash),a=null;t.view==="courses"&&(a=await _a("./data/manifest.json?v=course-reading-2").catch(()=>null),Array.isArray(a?.lessons)&&js(a,{year:t.year,getAccountId:()=>ma}));let n=await e,r=n?.manifest??a??await _a("./data/manifest.json?v=course-reading-2");if(!Array.isArray(r.lessons))throw new Error("教材清單格式無效");f.lessons=r.lessons;let s=await Promise.all(r.lessons.flatMap(i=>["vocabulary","grammar"].filter(l=>i[l]).map(async l=>{let y=n?n.groups[i[l]]:await _a(`${i[l]}?v=year1-complete`);if(!Array.isArray(y))throw new Error(`${i[l]} 格式無效`);return y.map(d=>({...d,type:l}))})));f.all=s.flat(),n&&(f.references=r.lessons.flatMap(i=>i.reference?n.groups[i.reference]:[])),qo(),Nt(),f.view==="library"&&(vt(),Hn=!0),z("#edit-deck").disabled=!1,await xs({manifest:r,items:f.all,references:f.references,switchView:Ja,localPreview:ba,intermediateReader:_o,getReviewProgress:()=>f.reviewProgress,openReview:vo,getAccountId:()=>ma,restoreLibrary:Po,speak:Gn,getReading:i=>n?.groups[i]}),n||r.lessons.filter(i=>i.reference).forEach(i=>void mo(i))}catch(e){console.error(e),z("#card-content").innerHTML='<p class="card-prompt">資料暫時載入唔到</p><h2 style="font-size:1.5rem">請重新整理頁面</h2>',z("#answer-actions").innerHTML="",z("#courses-view").textContent="課程資料暫時載入唔到，請重新整理頁面。",At(e.message||"教材載入失敗，請稍後再試。")}}function vo(e,t,a){f.year=e.schoolYear,f.lesson=e.lesson,f.type=["vocabulary","grammar"].includes(t)?t:"all",f.reviewFilter="all",z("#year-select").value=String(f.year),va(f.lesson),z("#deck-type").value=f.type,a&&f.direction==="zh-ja"&&!f.all.find(n=>n.id===a)?.meaningZh?.trim()&&(f.direction="ja-zh",z("#card-direction").value=f.direction),Nt(a),Ja("review")}function Os(){return f.all.filter(e=>(f.type==="all"||e.type===f.type)&&e.schoolYear===f.year&&e.lesson===f.lesson&&(f.direction!=="zh-ja"||e.meaningZh?.trim()))}function Ds(e){return e.type==="reference"?"學校補充資料":e.type==="grammar"?"文法 Grammar":`生字 · ${e.category||"Vocabulary"}`}function Ka(e){return e.title||e.pattern||e.kanji||e.kana}function Kn(){return f.lessons.find(e=>e.schoolYear===f.year&&e.lesson===f.lesson)||f.all.find(e=>e.schoolYear===f.year&&e.lesson===f.lesson)}function ko(){let e=Kn(),t=f.all.filter(l=>l.schoolYear===f.year&&l.lesson===f.lesson),a=t.filter(l=>l.type==="vocabulary").length,n=t.filter(l=>l.type==="grammar").length;Js(),z("#deck-summary").textContent=`第 ${f.year} 學年 · ${e?.book||""} 第 ${f.lesson} 課 · ${{all:"生字＋文法",vocabulary:"生字",grammar:"文法"}[f.type]} · ${f.direction==="ja-zh"?"日→中":"中→日"}`,f.view==="review"&&ar(e);let r=z(".deck-info span"),s=z(".deck-info p");r&&(r.textContent=e?.book||""),s&&(s.textContent=`現有 Lesson ${f.lesson}：${a} 個生字、${n} 項文法。`);let i=f.direction==="zh-ja"?t.filter(l=>(f.type==="all"||l.type===f.type)&&!l.meaningZh?.trim()).length:0;z("#direction-note").hidden=!i,z("#direction-note").textContent=i?`${i} 項教材未提供中文意思，今次中文 → 日文模式暫不顯示。`:"",z("#mobile-direction-note").hidden=!i,z("#mobile-direction-note").textContent=z("#direction-note").textContent}var gt,ma;function Yn(e){ut(Da,JSON.stringify(f.reviewProgress)),gt?.queue(f.reviewProgress,e)}function $o(e){let t=f.deck[f.index];f.reviewProgress=jt(e),ut(Da,JSON.stringify(f.reviewProgress)),f.scopeDeck.length&&(ha(t?rt(t):null),f.revealed=!1,ht())}function Bn(e=null,t={state:"guest",message:"進度保存在此裝置"}){let a=z("#account-guest-state"),n=z("#account-user-state");a.hidden=!!e,n.hidden=!e,e&&(z("#account-name").textContent=e.displayName||"Google 帳戶",z("#account-email").textContent=e.email||"",z("#sync-status").textContent=t.message,z("#sync-status").dataset.state=t.state),ma!==e?.uid&&(ma=e?.uid,window.dispatchEvent(new Event("jp-study-account-changed")))}function wo({merge:e}){let t=z("#migration-dialog"),a=z("#migration-conflict");return a.hidden=!e.conflicts.length,a.textContent=e.conflicts.length?`有 ${e.conflicts.length} 張卡片的答題狀態沒有可比較的時間；合併時會保留此裝置目前的狀態。`:"",new Promise(n=>{t.addEventListener("close",()=>n(t.returnValue||"later"),{once:!0}),t.showModal()})}function ha(e=null){f.deck=en(f.scopeDeck,f.reviewProgress,f.reviewFilter);let t=e?f.deck.findIndex(a=>rt(a)===e):-1;f.index=t>=0?t:0}function Nt(e){f.scopeDeck=nn(Os(),f.orderMode),ha(e),f.revealed=!1,f.quickSeen=0,f.seenKeys.clear(),ar(),ko(),ht()}function ht(){let e=f.deck.length,t=tn(f.scopeDeck,f.reviewProgress);if(So(t),z("#deck-total").textContent=`${e} 張`,z("#card-position").textContent=e?f.index>=e?`已到本輪最後 · ${e} 張`:`第 ${f.index+1}／${e} 張`:"目前沒有卡片",z("#session-type").textContent=f.orderMode==="random"?"隨機溫習":"循序溫習",z("#progress-fill").style.width=`${e?Math.min(f.index/e*100,100):0}%`,z("#session-numbers").innerHTML=`<span><i class="number-dot good"></i><b>${f.quickSeen}</b> 已瀏覽</span><span>可直接按 → 換下一張</span>`,jo(),z("#card-jump-row").hidden=!e,!e){let d={incorrect:"目前沒有答錯的卡片。",correct:"目前沒有答對的卡片。",bookmarked:"目前沒有收藏的卡片。"}[f.reviewFilter]||"呢個卡組未有內容";z("#flashcard").className="flashcard finished",z("#flashcard").innerHTML=`<h2>${d}</h2>${f.reviewFilter!=="all"?"<p>可返回全部卡片繼續溫習。</p>":""}`,z("#answer-actions").innerHTML=f.reviewFilter==="all"?"":'<button class="reveal-button" id="show-all-review-button">返回全部</button>',z("#show-all-review-button")?.addEventListener("click",()=>Fs("all"));return}if(f.index>=e){To();return}z("#card-jump").max=e,z("#card-jump").value=f.index+1,z("#card-total-label").textContent=`/ ${e}`;let a=f.deck[f.index],n=Ka(a),r=f.direction==="zh-ja",s=a.meaningZh||"（學校教材未提供中文意思）",i=r?s:n,l=!r&&a.type==="vocabulary"&&a.kanji?`<p class="answer-reading" lang="ja">${Ze(a.kana)}</p>`:"",y=r?"中文意思":a.type==="grammar"?"文法句型":a.kanji?"漢字表記":"平假名／片假名";z("#flashcard").className=`flashcard${a.type==="grammar"?" grammar-card":""}${f.revealed?" is-flipped":""}`,z("#flashcard").setAttribute("aria-label",f.revealed?"答案已顯示":"溫習卡，按下顯示答案"),z("#flashcard").innerHTML=`<div class="card-inner"><section class="card-face card-front" aria-hidden="${f.revealed}" ${f.revealed?"inert":""}><div class="card-topline"><span class="type-badge">${Ze(Ds(a))}</span><span>${f.index+1} / ${e}</span></div>${Ns()}<div class="card-content"><p class="face-label">${y}</p><h2 lang="${r?"zh-HK":"ja"}">${Ze(i)}</h2>${l}<p class="flip-hint">↻ 點擊翻面查看答案</p></div></section><section class="card-face card-back" aria-hidden="${!f.revealed}" ${f.revealed?"":"inert"}><div class="card-topline"><span class="back-badge">答案與內容</span><span>${f.index+1} / ${e}</span></div>${Ns()}<div class="card-content">${Eo(a,n,r)}<p class="flip-hint">↻ 點擊返回題目</p></div></section></div>`,Ao(n),z("#view-study")?.addEventListener("click",d=>{d.stopPropagation(),Do(a)}),Vn(e)}function Vn(e=f.deck.length){let t=f.deck[f.index],a=Kt(f.reviewProgress,t);z("#answer-actions").innerHTML=`<button class="card-nav-button" id="previous-button" ${f.index===0?"disabled":""} aria-label="上一張" title="上一張">←<small>上一張</small></button><button class="review-mark-button incorrect ${a.status==="incorrect"?"selected":""}" id="mark-incorrect-button" aria-pressed="${a.status==="incorrect"}" aria-label="標記答錯" title="答錯（X）">✕<small>答錯</small></button><button class="review-mark-button bookmark ${a.bookmarked?"selected":""}" id="bookmark-button" aria-pressed="${!!a.bookmarked}" aria-label="${a.bookmarked?"取消收藏":"收藏"}" title="收藏（S）">${a.bookmarked?"★":"☆"}<small>收藏</small></button><button class="review-mark-button correct ${a.status==="correct"?"selected":""}" id="mark-correct-button" aria-pressed="${a.status==="correct"}" aria-label="標記答對" title="答對（C）">✓<small>答對</small></button><button class="card-nav-button" id="next-button" aria-label="${f.index===e-1?"完成今次溫習":"下一張"}" title="${f.index===e-1?"完成今次溫習":"下一張"}">→<small>${f.index===e-1?"完成":"下一張"}</small></button>`,z("#previous-button").addEventListener("click",Zn),z("#next-button").addEventListener("click",Un),z("#mark-incorrect-button").addEventListener("click",()=>Ya("incorrect")),z("#mark-correct-button").addEventListener("click",()=>Ya("correct")),z("#bookmark-button").addEventListener("click",_s)}function So(e=tn(f.scopeDeck,f.reviewProgress)){let t={all:"全部",incorrect:"答錯",correct:"答對",bookmarked:"收藏"};z("#review-filter-bar").innerHTML=Object.entries(t).map(([a,n])=>`<button type="button" class="review-filter ${f.reviewFilter===a?"active":""}" data-review-filter="${a}" aria-pressed="${f.reviewFilter===a}"><span>${n}</span><b>${e[a]}</b></button>`).join(""),We("[data-review-filter]").forEach(a=>a.addEventListener("click",()=>Fs(a.dataset.reviewFilter)))}function Fs(e){if(!["all","incorrect","correct","bookmarked"].includes(e)||e===f.reviewFilter)return;let t=f.deck[f.index];f.reviewFilter=e,ha(t?rt(t):null),f.revealed=!1,ht()}function jo(){We("[data-order-mode]").forEach(e=>{let t=e.dataset.orderMode===f.orderMode;e.classList.toggle("active",t),e.setAttribute("aria-pressed",String(t))})}function xo(e){!["sequential","random"].includes(e)||e===f.orderMode||(f.orderMode=e,ut("jp-study-card-order-mode",e),f.scopeDeck=nn(Os(),e),ha(),f.index=0,f.revealed=!1,f.quickSeen=0,f.seenKeys.clear(),ht())}function Ya(e){let t=f.deck[f.index];t&&(f.reviewProgress=cr(f.reviewProgress,t,e),Yn([rt(t)]),ht())}function _s(){let e=f.deck[f.index];e&&(f.reviewProgress=dr(f.reviewProgress,e),Yn([rt(e)]),ht())}function Ks(e){let t=f.deck[f.index];if(!t)return!1;let a=f.scopeDeck.findIndex(s=>rt(s)===rt(t)),n=en(f.scopeDeck,f.reviewProgress,f.reviewFilter),r=e>0?n.findIndex(s=>f.scopeDeck.findIndex(i=>rt(i)===rt(s))>a):[...n].reverse().findIndex(s=>f.scopeDeck.findIndex(i=>rt(i)===rt(s))<a);return f.deck=n,r<0?e<0&&n.length?(f.index=0,!0):(f.index=n.length,!1):(f.index=e>0?r:n.length-1-r,!0)}function Zn(){!f.deck.length||f.index===0&&f.reviewFilter==="all"||!Ks(-1)||(f.revealed=!1,ht())}function Un(){if(!f.deck.length||f.index>=f.deck.length)return;let e=rt(f.deck[f.index]);if(f.seenKeys.has(e)||(f.seenKeys.add(e),Lo()),f.quickSeen=f.seenKeys.size,!Ks(1)){ht();return}f.revealed=!1,ht()}function Eo(e,t,a){let n=e.type==="vocabulary"&&e.kanji?`<p class="answer-reading" lang="ja">${Ze(e.kana)}</p>`:"",r=e.explanationZh||e.notes||"",s=e.supplementary?.contentSource==="ai_derived"?e.supplementary.meaningZh:"",i=e.examples?.[0],l=e.type==="grammar"?"文法":e.category||"生字",y=a?"日文答案":"中文意思",d=e.meaningZh||"（學校教材未提供中文意思）",v=a?d:t,k=a?"zh-HK":"ja",S=!a&&e.type==="vocabulary"&&e.kanji?`<p class="answer-reading" lang="ja">${Ze(e.kana)}</p>`:"",b=a?`<p class="face-label">${y}</p><h2 lang="ja" class="back-main">${Ze(t)}</h2>${n}`:`<p class="face-label">${y}</p><h2 class="back-main" lang="zh-HK">${Ze(d)}</h2><div class="back-term"><b lang="ja">${Ze(t)}</b>${n}</div>`;return`<div class="card-retained-block"><small>題目</small><h3 class="retained-main" lang="${k}">${Ze(v)}</h3>${S}</div><div class="card-revealed-details"><small>答案與內容</small>${b}<span class="back-category">${Ze(l)}</span>${r?`<p class="answer-explain">${Ze(r)}</p>`:""}${s?`<div class="answer-supplementary"><b>AI 補充摘要</b><p>${Ze(s)}</p></div>`:""}${i?`<div class="answer-example"><span lang="ja">${Ze(i.ja)}</span><small>${Ze(i.zh)}</small></div>`:""}<button type="button" id="view-study" class="study-detail-button">查看完整教材</button></div>`}function Ns(){return'<button class="speak-button" data-speak type="button" aria-label="播放日文發音" title="播放日文發音"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.5 4.5 0 0 0 16.5 12zm-2.5-8.7v2.06a7 7 0 0 1 0 13.28v2.06a9 9 0 0 0 0-17.4z"/></svg></button>'}function Ao(e){We("#flashcard [data-speak]").forEach(t=>t.addEventListener("click",a=>{a.stopPropagation(),Gn(e)}))}function Gn(e){if(!("speechSynthesis"in window)||!("SpeechSynthesisUtterance"in window))return At("呢個瀏覽器未支援日文語音。"),!1;Rn(),window.speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(e);t.lang="ja-JP",t.rate=.86,t.onstart=()=>Rn();let a=window.speechSynthesis.getVoices().find(n=>n.lang.toLowerCase().startsWith("ja"));return a&&(t.voice=a),window.speechSynthesis.speak(t),!0}function Ys(){for(let e of We(".card-face")){let t=e.classList.contains("card-front")?f.revealed:!f.revealed;e.inert=t,e.setAttribute("aria-hidden",String(t))}}function Jn(){f.revealed||f.index>=f.deck.length||(f.revealed=!0,z("#flashcard").classList.add("is-flipped"),z("#flashcard").setAttribute("aria-label","答案已顯示"),Ys(),Vn())}function Wn(){f.revealed&&(f.revealed=!1,z("#flashcard").classList.remove("is-flipped"),z("#flashcard").setAttribute("aria-label","溫習卡，按下顯示答案"),Ys(),Vn())}function To(){z("#progress-fill").style.width="100%",z("#flashcard").className="flashcard finished",z("#card-jump-row").hidden=!0,z("#flashcard").innerHTML=`<div class="finished-mark">✓</div><p class="eyebrow">SESSION COMPLETE</p><h2>已到本輪最後。</h2><p>今次已瀏覽 ${f.quickSeen} 張卡片。</p>`,z("#flashcard").setAttribute("aria-label","已到本輪最後"),z("#answer-actions").innerHTML='<button class="reveal-button" id="restart-button">再溫一次</button>',z("#restart-button").addEventListener("click",()=>Nt())}function Vs(e=new Date){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function Zs(){let e=Qn("jp-study-today",{});return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}function Us(e,t){return Number.isSafeInteger(e[t])&&e[t]>=0?e[t]:0}function Lo(){let e=Vs(),t=Zs();t[e]=Us(t,e)+1,ut("jp-study-today",JSON.stringify(t)),Gs()}function Gs(){z("#today-count").textContent=`${Us(Zs(),Vs())} 張`}function Va(e){return String(e??"").normalize("NFKC").toLocaleLowerCase()}function Io(e){return Va(mr(e))}function On(e){return[...new Set(e)].sort((t,a)=>String(t).localeCompare(String(a),void 0,{numeric:!0}))}function Dt(e){try{return localStorage.getItem(e)}catch{return null}}function ut(e,t){try{return localStorage.setItem(e,t),!0}catch{return At("無法保存本機紀錄，請檢查瀏覽器儲存空間或私隱設定。"),!1}}function Qn(e,t){try{return JSON.parse(Dt(e)||"null")??t}catch{return t}}function qo(){z("#deck-type").value=f.type,z("#card-direction").value=f.direction;let e=On(f.all.map(s=>s.schoolYear)),t=Number(Dt("jp-study-deck-year"));f.year=e.includes(t)?t:e[0],Mo(e),va(Number(Dt("jp-study-deck-lesson")));let a=Qn("jp-study-library-filters",{}),n=a&&typeof a=="object"?a:{},r={years:new Set(e.map(String)),lessons:new Set(On(f.all.map(s=>s.lesson)).map(String)),types:new Set(["vocabulary","grammar","reference"])};f.library.query=typeof n.query=="string"?n.query:"";for(let s of["years","lessons","types"])f.library[s]=Array.isArray(n[s])?n[s].map(String).filter(i=>r[s].has(i)):[];z("#search-input").value=f.library.query,Dn("years",e.map(s=>({value:String(s),label:`第 ${s} 學年`}))),ea(),Dn("types",[{value:"vocabulary",label:"生字 Vocabulary"},{value:"grammar",label:"文法 Grammar"},{value:"reference",label:"學校補充資料"}].filter(s=>r.types.has(s.value))),_t(),Ft()}function Mo(e){z("#year-select").innerHTML=e.map(t=>`<option value="${t}">第 ${t} 學年</option>`).join(""),z("#year-select").value=String(f.year)}function va(e){let t=ra(f.lessons.filter(s=>s.schoolYear===f.year),f.year).filter(s=>f.all.some(i=>i.schoolYear===s.schoolYear&&i.book===s.book&&i.lesson===s.lesson)).map(s=>({lesson:s.lesson,meta:s})),a=t.map(s=>s.lesson);f.lesson=a.includes(e)?e:a[0];let n=t.reduce((s,i)=>{let l=i.meta?.book||"教材";return s.has(l)||s.set(l,[]),s.get(l).push(i),s},new Map),r=s=>`<option value="${s.lesson}">${Ua.matches?`第 ${s.lesson} 課`:`${Ze(s.meta?.book||"")} · 第 ${s.lesson} 課`}</option>`;z("#lesson-select").innerHTML=n.size>1?[...n].map(([s,i])=>`<optgroup label="${Ze(s)}">${i.map(r).join("")}</optgroup>`).join(""):t.map(r).join(""),z("#lesson-select").value=String(f.lesson),Js(),ut("jp-study-deck-year",String(f.year)),ut("jp-study-deck-lesson",String(f.lesson))}function Js(){let e=Kn(),t=e?.book||"",a=z("#lesson-book-context"),n=z("#lesson-select");a&&(a.textContent=t,a.hidden=!Ua.matches),n&&n.setAttribute("aria-label",t?`選擇課堂：${t}`:"選擇課堂")}function Dn(e,t){let a=z(`[data-library-filter="${e}"] .filter-options`);a.innerHTML=t.map(n=>`<label><input type="checkbox" value="${Ze(n.value)}" ${f.library[e].includes(n.value)?"checked":""}><span>${Ze(n.label)}</span></label>`).join("")}function ea(){let e=On(f.all.filter(a=>!f.library.years.length||f.library.years.includes(String(a.schoolYear))).map(a=>a.lesson)),t=new Set(e.map(String));f.library.lessons=f.library.lessons.filter(a=>t.has(a)),Dn("lessons",e.map(a=>({value:String(a),label:`第 ${a} 課`})))}function Ft(){ut("jp-study-library-filters",JSON.stringify(f.library))}function _t(){for(let e of["years","lessons","types"]){let t=z(`[data-library-filter="${e}"]`),a=f.library[e].length,n=t.querySelector("b"),r=t.querySelector(".filter-trigger"),s=r.querySelector("span").textContent;n.textContent=String(a),n.hidden=!a,r.classList.toggle("active",!!a),r.setAttribute("aria-label",a?`${s}，已選 ${a} 項`:`${s}，全部`)}z("#clear-filters").hidden=!f.library.query&&!["years","lessons","types"].some(e=>f.library[e].length)}function Xn(e=null){We(".library-filter").forEach(t=>{t!==e&&(t.querySelector(".filter-menu").hidden=!0,t.querySelector(".filter-trigger").setAttribute("aria-expanded","false"))})}function Co(e){f.library[e]=[],z(`[data-library-filter="${e}"]`).querySelectorAll("input").forEach(t=>t.checked=!1),e==="years"&&ea(),_t(),Ft(),vt()}var zt=60,Hs;function Ga(){return We("#library-grid .library-card").flatMap(e=>[...e.querySelectorAll("details")].flatMap((t,a)=>t.open?[[e.dataset.itemId,a]]:[]))}function Ro(e){let t=new Map;for(let[a,n]of e)t.has(a)||t.set(a,[]),t.get(a).push(n);We("#library-grid .library-card").forEach(a=>{let n=a.querySelectorAll("details");for(let r of t.get(a.dataset.itemId)||[])n[r]&&(n[r].open=!0)})}function er(e){f.view!=="library"||yt(location.hash).view!=="library"||ia("library",{filters:f.library,limit:zt,open:Ga(),scroll:window.scrollY,focusedItem:e})}function tr(){if(f.view!=="library")return;clearTimeout(Hs);let e=location.href;Hs=setTimeout(()=>{location.href===e&&er(document.activeElement?.dataset.librarySource)},150)}z("#library-grid").addEventListener("click",e=>{let t=e.target.closest("[data-library-source]");t&&e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&er(t.dataset.librarySource)});z("#library-grid").addEventListener("toggle",tr,!0);window.addEventListener("scroll",tr,{passive:!0});function Po(e,t){if(t){f.library=t.filters,z("#search-input").value=f.library.query,ea();for(let n of["years","lessons","types"])We('[data-library-filter="'+n+'"] input').forEach(r=>r.checked=f.library[n].includes(r.value));_t(),Ft(),vt(!1,t);let a=location.href;requestAnimationFrame(()=>{a===location.href&&(We("#library-grid [data-library-source]").find(n=>n.dataset.librarySource===t.focusedItem)?.focus({preventScroll:!0}),window.scrollTo(0,t.scroll))})}else vt(!1,{limit:zt,open:Ga()}),e.focusSearch&&requestAnimationFrame(()=>{f.view==="library"&&z("#search-input").focus()})}function vt(e=!1,t=null){Fo();let a=t?.open||(e?Ga():[]);zt=t?.limit||(e?zt+60:60);let n=Va(f.library.query.trim()),r=[...f.all,...f.references],s=r.filter(l=>(!f.library.years.length||f.library.years.includes(String(l.schoolYear)))&&(!f.library.lessons.length||f.library.lessons.includes(String(l.lesson)))&&(!f.library.types.length||f.library.types.includes(l.type))&&(!n||Io(l).includes(n)));z("#result-count").textContent=`${s.length} 項內容`;let i=["years","lessons","types"].filter(l=>f.library[l].length).length+(n?1:0);z(".result-summary span").textContent=i?`已套用 ${i} 組條件`:`全部 ${r.length} 項內容`,z("#library-grid").innerHTML=s.length?s.slice(0,zt).map(l=>{let y=Ka(l);return`<article class="library-card" data-item-id="${Ze(l.id)}"><div class="library-card-top"><span class="type-badge">${Ze(Ds(l))}</span><button class="library-speak" data-library-speak="${Ze(l.id)}" aria-label="播放 ${Ze(y)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.5 4.5 0 0 0 16.5 12zm-2.5-8.7v2.06a7 7 0 0 1 0 13.28v2.06a9 9 0 0 0 0-17.4z"/></svg></button><span>${Ze(l.book)} · Year ${l.schoolYear} · Lesson ${String(l.lesson).padStart(2,"0")}</span></div><h2 lang="ja">${Ze(y)}</h2>${l.kanji?`<div class="library-reading" lang="ja">${Ze(l.kana)}</div>`:""}${l.meaningZh?`<div class="library-meaning">${Ze(l.meaningZh)}</div>`:""}${l.explanationZh?`<p class="library-explain">${Ze(l.explanationZh)}</p>`:""}${bt(l)}<a class="library-source" data-library-source="${Ze(l.id)}" href="${or(l)}">回原課 <span aria-hidden="true">→</span></a></article>`}).join(""):'<div class="empty-state"><b>搵唔到相符內容</b><br>試吓其他日文、假名、中文關鍵字或者篩選條件。</div>',Ro(a),s.length>zt&&(z("#library-grid").insertAdjacentHTML("beforeend",`<button type="button" class="library-more" id="library-more">顯示更多（已顯示 ${Math.min(zt,s.length)} / ${s.length}）</button>`),z("#library-more").addEventListener("click",()=>vt(!0))),We("[data-library-speak]").forEach(l=>l.addEventListener("click",()=>{let y=r.find(d=>d.id===l.dataset.librarySpeak);y&&Gn(Ka(y))})),t||tr()}var Fa={review:0,library:0,conjugation:0};function ar(e){if(z(".crumb span").textContent=e?`第 ${e.schoolYear} 學年`:"教材",z(".crumb b").textContent=e?`${e.book} 第 ${e.lesson} 課`:{library:"資料庫",conjugation:"詞形",courses:"課程目錄",lesson:"課堂學習",review:"溫習卡",remedial:"五題補弱"}[f.view],z("#active-course-context").hidden=!e,!e)return;let t=f.all.filter(r=>r.schoolYear===e.schoolYear&&r.book===e.book&&r.lesson===e.lesson),a=t.filter(r=>r.type==="vocabulary").length,n=t.length-a;z("#course-year").textContent=`第 ${e.schoolYear} 學年`,z("#course-book").textContent=e.book,z("#course-lesson").textContent=`第 ${e.lesson} 課`,z("#course-inventory").textContent=`${a} 個生字 · ${n} 項文法`}async function Ja(e,{route:t=!0,lesson:a,preserveScroll:n=!1}={}){if(!["review","library","conjugation","courses","lesson","remedial"].includes(e))return;t&&location.hash!==`#/${e}`&&e!=="lesson"&&(er(),location.hash=`/${e}`);let r=f.view;r!==e&&Object.hasOwn(Fa,r)&&(Fa[r]=window.scrollY),f.view=e,We(".view").forEach(i=>i.classList.toggle("active",i.id===`${e}-view`));let s=e==="lesson"?"courses":e==="remedial"?"review":e==="conjugation"?"library":e;We(".nav-item").forEach(i=>{let l=i.dataset.view===s;i.classList.toggle("active",l),l?i.setAttribute("aria-current",e==="lesson"?"location":"page"):i.removeAttribute("aria-current")}),ar(e==="review"?Kn():a),e==="library"&&!Hn&&f.all.length&&(vt(),Hn=!0),e==="conjugation"&&await zo(),n||(Object.hasOwn(Fa,e)?r!==e&&f.view===e&&requestAnimationFrame(()=>{f.view===e&&(window.scrollTo(0,Fa[e]),e==="conjugation"&&nr())}):window.scrollTo(0,0))}var Be={forms:[],verbs:[],keigo:null,quick:null,plain:null,derived:null,quickVerb:"待ちます",plainType:"verb",formId:"dictionary",section:"basic",group:"ALL",query:"",revealed:!1,loaded:!1};async function zo(){if(!Be.loaded)try{let[e,t,a,n,r,s]=await Promise.all(["./data/conjugation/forms.json","./data/conjugation/verbs.json","./data/conjugation/keigo.json","./data/conjugation/quick-reference.json","./data/conjugation/plain-forms.json","./data/conjugation/derived-forms.json"].map(async i=>{let l=await fetch(i,{cache:"no-cache"});if(!l.ok)throw new Error(i);return l.json()}));Be.forms=e,Be.verbs=t,Be.keigo=a,Be.quick=n,Be.plain=r,Be.derived=s,Be.loaded=!0,ta()}catch(e){z("#conjugation-rule-card").textContent="詞形資料暫時載入唔到。",console.error(e)}}function No(){return Be.forms.find(e=>e.id===Be.formId)}function ta(){let e=No();if(!e)return;if(z("#conjugation-basic").hidden=Be.section!=="basic",z("#conjugation-reference").hidden=Be.section==="basic",z("#derived-forms-reference").hidden=Be.section!=="basic",We("[data-conjugation-section]").forEach(n=>n.classList.toggle("active",n.dataset.conjugationSection===Be.section)),Be.section!=="basic"){Bo();return}z("#conjugation-selector").innerHTML=Be.forms.map(n=>`<button class="${n.id===e.id?"active":""}" data-conjugation-form="${n.id}"><b lang="ja">${n.japaneseName}</b><small>第${n.lesson}課</small></button>`).join(""),z("#conjugation-rule-card").innerHTML=`<div><p class="eyebrow">大家的日本語${e.course?` ${e.course}`:""} · 第${e.lesson}課</p><h2 lang="ja">${e.japaneseName}</h2><p>${e.description}</p></div><div class="conjugation-rules">${e.rules.map(n=>`<section><b>${n[0]}</b><span>${n[1]}</span><em lang="ja">${n[2]}</em></section>`).join("")}</div>${e.relatedNote?`<p class="related-note">${e.relatedNote}</p>`:""}<small class="source-note">來源：${e.sourceFile}</small>`,z("#conjugation-answer-toggle").textContent=Be.revealed?"🙈 隱藏答案":"👀 顯示答案";let t=Va(Be.query),a=Be.verbs.filter(n=>{let r=[...n.masu,...Object.values(n.forms).flat(),n.meaning,n.group].join(" ");return(Be.group==="ALL"||n.group===Be.group)&&(!t||Va(r).includes(t))});z("#conjugation-summary").textContent=`${a.length} 個例子 · ${Be.revealed?"答案已顯示":"先諗答案，再揭曉"}`,z("#conjugation-list").innerHTML=a.length?a.map(n=>{let r=n.forms[e.id],s=n.forms.conditionalNegative,i=e.id==="conditional"?`<div class="conjugation-answer ${Be.revealed?"revealed":""}"><small>肯定</small><h2 lang="ja">${Be.revealed?r[0]:"？"}</h2><p lang="ja">${Be.revealed?r[1]:"答えを隠しています"}</p></div><div class="conjugation-answer ${Be.revealed?"revealed":""}"><small>否定</small><h2 lang="ja">${Be.revealed?s[0]:"？"}</h2><p lang="ja">${Be.revealed?s[1]:"答えを隠しています"}</p></div>`:`<div class="conjugation-answer ${Be.revealed?"revealed":""}"><h2 lang="ja">${Be.revealed?r[0]:"？"}</h2><p lang="ja">${Be.revealed?r[1]:"答えを隠しています"}</p></div>`;return`<article class="conjugation-verb ${e.id==="conditional"?"conditional-verb":""}"><div><span class="type-badge">${n.group}組</span><h2 lang="ja">${n.masu[0]}</h2><p lang="ja">${n.masu[1]}</p><small>${n.meaning}</small></div><div class="conjugation-arrow">→</div><div class="conjugation-results">${i}</div></article>`}).join(""):'<div class="empty-state"><b>搵唔到相符動詞</b><br>試吓日文、假名、ます形、辭書形或英文意思。</div>',Oo(),requestAnimationFrame(nr),We("[data-conjugation-form]").forEach(n=>n.addEventListener("click",()=>{Be.formId=n.dataset.conjugationForm,ta()}))}function Ho(e){let[t,a]=e.masu;return{present:[t,a],past:[t.replace("ます","ました"),a.replace("ます","ました")],negative:[t.replace("ます","ません"),a.replace("ます","ません")],negativePast:[t.replace("ます","ませんでした"),a.replace("ます","ませんでした")]}}function Bo(){let e=z("#conjugation-reference");if(Be.section==="plain"){Ws(e);return}if(Be.section==="quick"){Qs(e);return}let t=(a,n,r)=>{let s=Be.keigo[a];return`<section class="keigo-group"><div class="keigo-heading"><p class="eyebrow">ADVANCED REFERENCE · 大家的日本語${s.course?` ${s.course}`:""} · 第${s.lesson}課</p><h2>${n}</h2><p>${r}</p></div><div class="keigo-cards">${s.cards.map(i=>`<article><h3>${i.title}</h3><p class="keigo-pattern" lang="ja">${i.pattern}</p><p>${i.note}</p><ul>${i.examples.map(l=>`<li lang="ja">${l}</li>`).join("")}</ul></article>`).join("")}</div><small class="source-note">來源：${s.sourceFile}</small></section>`};e.innerHTML=t("honorific","尊敬語","動作の主体に敬意を表す表現。")+t("intermediateHonorific","中級Ⅰ・第9課","～している・状態などに使う尊他敬語。")+t("humble","謙譲語","自分の動作をへりくだって表す表現。")}function Oo(){let e=Be.derived.zuni;z("#derived-forms-reference").innerHTML=`<div class="derived-heading"><p class="eyebrow">ADVANCED DERIVED FORMS · 大家的日本語 中級Ⅰ · 第${e.lesson}課</p><h2>派生形</h2><p>${e.description}</p></div><article class="derived-card"><h3 lang="ja">${e.title}</h3><p>${e.steps.join(" → ")}</p><div class="derived-rows">${e.examples.map(([t,a,n])=>`<div><span lang="ja">${t}</span><strong lang="ja">${a}</strong><strong lang="ja">${n}</strong></div>`).join("")}</div><p class="derived-exception" lang="ja"><b>例外：</b>${e.exception}</p><small class="source-note">來源：${e.sourceFile}</small></article>`}function Ws(e){let t=Be.plainType,a=Be.plain[t],n=t==="verb"?(()=>{let s=Be.verbs.find(y=>y.id===a.verbId),i=Ho(s),l=s.forms;return{politePresentAffirmative:i.present[0],plainPresentAffirmative:l.dictionary[0],politePresentNegative:i.negative[0],plainPresentNegative:l.nai[0],politePastAffirmative:i.past[0],plainPastAffirmative:l.ta[0],politePastNegative:i.negativePast[0],plainPastNegative:l.nakatta[0]}})():a,r=[["肯定","非過去","politePresentAffirmative","plainPresentAffirmative"],["肯定","過去","politePastAffirmative","plainPastAffirmative"],["否定","非過去","politePresentNegative","plainPresentNegative"],["否定","過去","politePastNegative","plainPastNegative"]];e.innerHTML=`<article class="plain-card"><p class="eyebrow">大家的日本語 · 第${a.lesson}課</p><h2>普通形整理</h2><p>品詞ごとに、非過去／過去・肯定／否定の四つで整理します。</p><div class="plain-type-selector" role="tablist" aria-label="品詞を選ぶ">${Object.entries(Be.plain).map(([s,i])=>`<button class="${s===t?"active":""}" data-plain-type="${s}">${i.label}</button>`).join("")}</div><div class="plain-grid"><div></div><b>非過去</b><b>過去</b><b>肯定</b>${r.slice(0,2).map(([,,s,i])=>`<section><small>丁寧形</small><strong lang="ja">${n[s]}</strong><small>普通形</small><strong lang="ja">${n[i]}</strong></section>`).join("")}<b>否定</b>${r.slice(2).map(([,,s,i])=>`<section><small>丁寧形</small><strong lang="ja">${n[s]}</strong><small>普通形</small><strong lang="ja">${n[i]}</strong></section>`).join("")}</div><p class="plain-summary">${a.summary}</p><small class="source-note">來源：${a.sourceFile}</small></article>`,We("[data-plain-type]").forEach(s=>s.addEventListener("click",()=>{Be.plainType=s.dataset.plainType,Ws(e)}))}function Qs(e){let t=Be.quick.groupI,a=Be.verbs.find(T=>T.id==="eat"),n=Be.verbs.find(T=>T.id==="come"),r=Be.verbs.find(T=>T.id==="do"),s=[["あ段",[["ない形","nai"],["なかった形","nakatta"],["受身形","passive"],["使役形","causative"]]],["い段",[["ます形","masu"]]],["う段",[["辞書形","dictionary"],["禁止形","prohibitive"]]],["え段",[["可能形","potential"],["条件形","conditional"],["命令形","imperative"]]],["お段",[["意向形","volitional"]]],["音便",[["て形","te"],["た形","ta"]]]],i=(T,N)=>N==="masu"?T.masu:N==="passive"||N==="causative"?`${T.forms[N+"Polite"]}／${T.forms[N]}`:T.forms[N],l=t.find(T=>T.masu===Be.quickVerb)||t[0],y=`<div class="quick-table quick-desktop-table"><div class="quick-table-head"><span></span>${t.map(T=>`<b lang="ja">${T.masu}</b>`).join("")}</div>${s.map(([T,N])=>`<div class="quick-row"><h3>${T}</h3>${t.map(W=>`<div>${N.map(([re,B])=>`<small>${re}</small><strong lang="ja">${i(W,B)}</strong>`).join("")}</div>`).join("")}</div>`).join("")}</div>`,d=`<div class="quick-mobile-reference"><div class="quick-verb-selector" role="tablist" aria-label="I組代表動詞">${t.map(T=>`<button class="${T===l?"active":""}" data-quick-verb="${T.masu}" lang="ja">${T.masu}</button>`).join("")}</div><h3 class="quick-selected-verb" lang="ja">${l.masu}</h3><div class="quick-mobile-rows">${s.map(([T,N])=>`<section class="quick-vowel-section"><h3>${T}</h3>${N.map(([W,re])=>`<div class="quick-form-line"><small>${W}</small><strong lang="ja">${i(l,re)}</strong></div>`).join("")}</section>`).join("")}</div></div>`,v=`<section class="quick-card"><div class="quick-heading"><p class="eyebrow">I組 · 五段動詞</p><h2>あ・い・う・え・お段 ＋ 音便</h2><p>五つの代表動詞で、ます形からの動きを一目で確認。</p></div>${y}${d}<small class="source-note">大家的日本語 · 第14／17／18／19／35／48課</small></section>`,k='<section class="quick-card sound-card"><p class="eyebrow">音便 · 第14課／第19課</p><h2>て形・た形の音の変化</h2><div class="sound-grid"><article><b>促音便</b><p>ち／り／い → って／った</p><strong>待って・待った<br>帰って・帰った</strong></article><article><b>鼻音便</b><p>び／み／に → んで／んだ</p><strong>遊んで・遊んだ<br>読んで・読んだ<br>死んで・死んだ</strong></article><article><b>イ音便</b><p>き → いて／いた<br>ぎ → いで／いだ</p><strong>書いて・書いた<br>泳いで・泳いだ</strong></article><article><b>し</b><p>し → して／した</p><strong>話して・話した</strong></article></div><p class="voiced-note">鼻音便・ぎの形では、て → で、た → だ。</p><p class="exception-note"><b>例外：</b>行きます → 行って／行った</p></section>',S=(T,N,W)=>`<section class="quick-card compact-reference"><p class="eyebrow">${T}</p><h2 lang="ja">${N.masu[0]}</h2><div>${W.map(([re,B])=>{let D=B==="masu"?N.masu:N.forms[B];return`<span><small>${re}</small><strong lang="ja">${D[0]}</strong>${D[0]!==D[1]?`<em lang="ja">${D[1]}</em>`:""}</span>`}).join("")}</div></section>`,b=[["ます形","masu"],["辞書形","dictionary"],["ない形","nai"],["なかった形","nakatta"],["て形","te"],["た形","ta"],["可能形","potential"],["条件形","conditional"],["命令形","imperative"],["意向形","volitional"],["受身形","passive"],["使役形","causative"],["禁止形","prohibitive"]],j=[["辞書形","dictionary"],["ない形","nai"],["なかった形","nakatta"],["て形","te"],["た形","ta"],["可能形","potential"],["条件形","conditional"],["条件形（否定）","conditionalNegative"],["命令形","imperative"],["意向形","volitional"],["受身形","passive"],["使役形","causative"]];e.innerHTML=`<div class="quick-reference"><div class="quick-intro"><p class="eyebrow">QUICK REFERENCE</p><h2>速查表</h2><p>基本詞形を横断して見る、活用の地図。</p></div>${v}${k}<section class="quick-card exception-card"><b>あります（有）</b><span>ない形 → <strong lang="ja">ない</strong></span><span>なかった形 → <strong lang="ja">なかった</strong></span><small>第17課のない形の特別な扱い。</small></section>${S("II組 · 一段動詞",a,b)}<section class="irregular-reference">${S("III組 · 不規則動詞",n,j)}${S("III組 · 不規則動詞",r,j)}</section></div>`,We("[data-quick-verb]").forEach(T=>T.addEventListener("click",()=>{Be.quickVerb=T.dataset.quickVerb,Qs(e)}))}z("#conjugation-search").addEventListener("input",e=>{Be.query=e.target.value,ta()});We("[data-conjugation-group]").forEach(e=>e.addEventListener("click",()=>{Be.group=e.dataset.conjugationGroup,We("[data-conjugation-group]").forEach(t=>t.classList.toggle("active",t===e)),ta()}));z("#conjugation-answer-toggle").addEventListener("click",()=>{Be.revealed=!Be.revealed,ta()});We("[data-conjugation-section]").forEach(e=>e.addEventListener("click",()=>{Be.section=e.dataset.conjugationSection,ta()}));function At(e){let t=z("#toast");t.textContent=e,t.classList.add("show"),clearTimeout(At.timer),At.timer=setTimeout(()=>t.classList.remove("show"),1800)}function Xs(e){document.documentElement.dataset.theme=e,ut("jp-study-theme",e);let t=e==="dark";z("#theme-icon").textContent=t?"☀":"☾",z("#theme-toggle").setAttribute("aria-label",t?"切換至日間模式":"切換至夜間模式"),document.querySelector('meta[name="theme-color"]').content=t?"#11161f":"#faf8f4"}We(".nav-item").forEach(e=>e.addEventListener("click",()=>Ja(e.dataset.view)));document.addEventListener("click",e=>{let t=e.target.closest?.("[data-sub-view]");t&&Ja(t.dataset.subView)});var Fn=z("#tools-dialog");document.addEventListener("click",e=>{!e.target.closest?.("#tools-button,[data-intermediate-tools]")||Fn.open||(Fn.showModal(),window.dispatchEvent(new Event("jp-study-tools-opened")))});z("#install-app-button").addEventListener("click",()=>Fn.close());z("#theme-toggle").addEventListener("click",()=>Xs(document.documentElement.dataset.theme==="dark"?"light":"dark"));z("#google-login-button").addEventListener("click",async()=>{let e=z("#google-login-button");e.disabled=!0;try{await gt?.login()}catch(t){At(t.message||"Google 登入失敗，請稍後再試。")}finally{e.disabled=!1}});z("#sync-now-button").addEventListener("click",async()=>{try{await gt?.retry(),await gt?.flush()}catch{At("同步失敗，請重試。")}});z("#logout-button").addEventListener("click",async()=>{try{await gt?.logout()}catch{At("尚有未同步進度，請連線後重試。")}});z("#deck-type").addEventListener("change",e=>{f.type=e.target.value,ut("jp-study-deck-type",f.type),Nt()});z("#year-select").addEventListener("change",e=>{f.year=Number(e.target.value),va(null),Nt()});z("#lesson-select").addEventListener("change",e=>{f.lesson=Number(e.target.value),ut("jp-study-deck-lesson",String(f.lesson)),Nt()});Ua.addEventListener("change",()=>va(f.lesson));z("#card-direction").addEventListener("change",e=>{f.direction=e.target.value,ut("jp-study-card-direction",f.direction),Nt()});We("[data-order-mode]").forEach(e=>e.addEventListener("click",()=>xo(e.dataset.orderMode)));z("#reset-review-progress").addEventListener("click",()=>{f.scopeDeck.length&&window.confirm("重設目前卡組的答對／答錯紀錄？收藏會保留。")&&(f.reviewProgress=ur(f.reviewProgress,f.scopeDeck),Yn(f.scopeDeck.map(rt)),ha(),f.revealed=!1,ht(),At("已重設目前卡組的溫習紀錄。"))});var dt={pointerId:null,startX:0,startY:0,ignoreClick:!1},ka=z("#flashcard");ka.addEventListener("pointerdown",e=>{e.pointerType!=="touch"||!e.isPrimary||e.target.closest("button,input,select,a")||(dt.ignoreClick=!1,dt.pointerId=e.pointerId,dt.startX=e.clientX,dt.startY=e.clientY)});ka.addEventListener("pointerup",e=>{if(e.pointerId!==dt.pointerId)return;let t=e.clientX-dt.startX,a=e.clientY-dt.startY;if(dt.pointerId=null,Math.abs(a)>10&&Math.abs(a)>Math.abs(t)){dt.ignoreClick=!0;return}Math.abs(t)<50||Math.abs(t)<=Math.abs(a)||(dt.ignoreClick=!0,t<0?Un():Zn())});ka.addEventListener("pointercancel",()=>{dt.pointerId=null});ka.addEventListener("click",()=>{if(dt.ignoreClick){dt.ignoreClick=!1;return}f.revealed?Wn():Jn()});z("#flashcard").addEventListener("keydown",e=>{e.key==="Enter"&&e.target===ka&&(e.preventDefault(),f.revealed?Wn():Jn())});z("#card-jump").addEventListener("change",e=>{let t=Math.max(1,Math.min(f.deck.length,Number(e.target.value)||1));f.index=t-1,f.revealed=!1,ht()});z("#search-input").addEventListener("input",e=>{f.library.query=e.target.value,_t(),Ft(),vt()});We(".library-filter").forEach(e=>{let t=e.querySelector(".filter-trigger"),a=e.querySelector(".filter-menu"),n=e.dataset.libraryFilter;t.addEventListener("click",()=>{let r=a.hidden;Xn(e),a.hidden=!r,t.setAttribute("aria-expanded",String(r)),r&&a.querySelector("input,button")?.focus()}),e.querySelector(".filter-all").addEventListener("click",()=>Co(n)),e.querySelector(".filter-options").addEventListener("change",()=>{f.library[n]=[...e.querySelectorAll("input:checked")].map(r=>r.value),n==="years"&&ea(),_t(),Ft(),vt()})});z("#clear-filters").addEventListener("click",()=>{f.library={query:"",years:[],lessons:[],types:[]},z("#search-input").value="",We(".library-filter input").forEach(e=>e.checked=!1),ea(),_t(),Ft(),vt()});document.addEventListener("click",e=>{e.target.closest(".library-filter")||Xn()});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!document.querySelector("dialog[open]")){let t=z(".library-filter .filter-menu:not([hidden])");if(t){let a=t.closest(".library-filter");Xn(),a.querySelector(".filter-trigger").focus()}}});document.addEventListener("keydown",e=>{if(!(f.view!=="review"||e.ctrlKey||e.metaKey||e.altKey||e.repeat||document.querySelector("dialog[open]")||!z("#install-modal").hidden||document.activeElement.isContentEditable||/INPUT|SELECT|TEXTAREA|BUTTON|A/.test(document.activeElement.tagName))){if(e.key==="ArrowRight"){e.preventDefault(),Un();return}if(e.key==="ArrowLeft"){e.preventDefault(),Zn();return}if(e.key.toLowerCase()==="x"){e.preventDefault(),Ya("incorrect");return}if(e.key.toLowerCase()==="c"){e.preventDefault(),Ya("correct");return}if(e.key.toLowerCase()==="s"){e.preventDefault(),_s();return}e.code==="Space"&&(e.preventDefault(),f.revealed?Wn():Jn())}});var Za=z("#deck-dialog"),_n=z("#study-dialog");function Bs(e){let t=Number(z("#draft-year").value),a=ra(f.lessons.filter(n=>n.schoolYear===t),t);z("#draft-lesson").innerHTML=a.map(n=>`<option value="${n.lesson}">${Ze(n.book)} · 第 ${n.lesson} 課</option>`).join(""),a.some(n=>n.lesson===e)&&(z("#draft-lesson").value=String(e))}z("#edit-deck").addEventListener("click",()=>{z("#deck-draft").innerHTML=[["year","學年","#year-select"],["lesson","課堂","#lesson-select"],["type","內容","#deck-type"],["direction","卡片方向","#card-direction"]].map(([e,t,a])=>`<label for="draft-${e}">${t}<select id="draft-${e}">${z(a).innerHTML}</select></label>`).join(""),z("#draft-year").value=String(f.year),Bs(f.lesson),z("#draft-type").value=f.type,z("#draft-direction").value=f.direction,z("#draft-year").addEventListener("change",()=>Bs(null)),Za.returnValue="cancel",Za.showModal()});Za.addEventListener("close",()=>{Za.returnValue==="apply"&&(f.year=Number(z("#draft-year").value),f.lesson=Number(z("#draft-lesson").value),f.type=z("#draft-type").value,f.direction=z("#draft-direction").value,z("#year-select").value=String(f.year),va(f.lesson),z("#deck-type").value=f.type,z("#card-direction").value=f.direction,ut("jp-study-deck-type",f.type),ut("jp-study-card-direction",f.direction),Nt())});function Do(e){z("#study-dialog-content").innerHTML=`<h3 lang="ja">${Ze(Ka(e))}</h3>${e.kana?`<p lang="ja">${Ze(e.kana)}</p>`:""}${e.meaningZh?`<p>${Ze(e.meaningZh)}</p>`:""}${e.explanationZh?`<p>${Ze(e.explanationZh)}</p>`:""}${bt(e)}`;let t=z("#study-dialog-content .library-details");t&&(t.open=!0),_n.showModal(),_n.scrollTop=0}z("#close-study").addEventListener("click",()=>_n.close());function Fo(){let e=[];f.library.query&&e.push({key:"query",value:f.library.query,label:`搜尋：${f.library.query}`});for(let t of["years","lessons","types"])for(let a of f.library[t]){let n=t==="years"?`第 ${a} 學年`:t==="lessons"?`第 ${a} 課`:{vocabulary:"生字",grammar:"文法",reference:"學校補充資料"}[a];e.push({key:t,value:a,label:n})}z("#active-library-filters").innerHTML=e.map((t,a)=>`<button type="button" data-chip="${a}" aria-label="移除${Ze(t.label)}">${Ze(t.label)} <span aria-hidden="true">×</span></button>`).join(""),We("[data-chip]").forEach(t=>t.addEventListener("click",()=>{let{key:a,value:n}=e[Number(t.dataset.chip)];a==="query"?(f.library.query="",z("#search-input").value=""):(f.library[a]=f.library[a].filter(r=>r!==n),z(`[data-library-filter="${a}"]`).querySelectorAll("input").forEach(r=>r.checked=f.library[a].includes(r.value)),a==="years"&&ea()),_t(),Ft(),vt(),z("#search-input").focus({preventScroll:!0})}))}function nr(){let e=z("#conjugation-selector"),t=e.querySelector(".active");if(!t||f.view!=="conjugation"||Be.section!=="basic")return;let a=e.getBoundingClientRect(),n=t.getBoundingClientRect();(n.left<a.left||n.right>a.right)&&(e.scrollLeft+=n.left-a.left-(a.width-n.width)/2)}window.addEventListener("resize",nr);function rr(){let e=document.activeElement?.matches('input,textarea,select,[contenteditable="true"]');document.body.classList.toggle("mobile-editing",!!e)}document.addEventListener("focusin",rr);document.addEventListener("focusout",()=>requestAnimationFrame(rr));window.visualViewport?.addEventListener("resize",rr);var ei=new ResizeObserver(e=>{if(Ua.matches)for(let{target:t}of e){let a=t.getBoundingClientRect().height;a>0&&document.documentElement.style.setProperty(t.id==="answer-actions"?"--mobile-controls-height":"--mobile-nav-height",`${a}px`)}});ei.observe(z(".primary-nav"));ei.observe(z("#answer-actions"));ba||(gt=zs({getProgress:()=>f.reviewProgress,setProgress:$o,onStatus:e=>Bn(gt?.user,e),onUser:e=>Bn(e,e?{state:"syncing",message:"正在讀取雲端進度…"}:void 0),onMigration:wo,onError:e=>console.warn("Progress sync:",e)}));window.addEventListener("online",async()=>{try{await gt?.retry(),await gt?.flush()}catch(e){console.warn("Progress sync:",e)}});var _o=ys(ba,()=>ma,ba?null:{load:(e,t)=>gt.readLessonPage(e,t),signIn:()=>gt.login()});Bn();Xs(document.documentElement.dataset.theme||"light");Gs();Es();As();ba?(z("#google-login-button").disabled=!0,z("#account-guest-state p").textContent="本機預覽：帳戶同步已停用"):gt.initialise();ho();
