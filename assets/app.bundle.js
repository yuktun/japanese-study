var Xs={1:[{book:"初級 I",lessons:Array.from({length:20},(e,t)=>t+1)}],2:[{book:"初級 I",lessons:[21,22,23,24,25]},{book:"初級 II",lessons:Array.from({length:15},(e,t)=>t+26)}],3:[{book:"初級 II",lessons:Array.from({length:10},(e,t)=>t+41)},{book:"中級 I",lessons:[1,2,3,4]}],4:[{book:"中級 I",lessons:[5,6,7,8,9,10,11,12]}],5:[{book:"中級 II",lessons:[13,14,15,16,17,18,19,20]}]};function ra(e,t){let a=Xs[t]||[],n=new Map(a.flatMap((r,s)=>r.lessons.map((i,l)=>[`${r.book}|${i}`,[s,l]])));return e.map((r,s)=>({lesson:r,index:s,rank:n.get(`${r.book}|${r.lesson}`)})).sort((r,s)=>r.rank&&s.rank?r.rank[0]-s.rank[0]||r.rank[1]-s.rank[1]||r.index-s.index:r.rank?-1:s.rank?1:r.index-s.index).map(r=>r.lesson)}var Wa=e=>`y${e<5?3:4}-intermediate-1-l${String(e).padStart(2,"0")}`,rr=[{title:"地図",titleTokens:[{text:"地図",reading:"ちず"}],printedPages:[68],track:"202406121718176293",audioId:"y4l05-reading-narration-v1",duration:105.1645625,publicReader:"https://japanese-study-sync-readers.web.app/lesson-05.json",listening:{title:"どう行ったらいいでしょうか",titleTokens:["どう",{text:"行",reading:"い"},"ったらいいでしょうか"],goal:"行き方・道順を尋ねる、教える",track:"202406121718176170",trackLabel:"MP3 18",publicListening:"https://japanese-study-sync-readers.web.app/lesson-05-listening.json"},paragraphAudio:{textHash:"5538705db85b86b67202a3547ec404dbef87413c6e7dc52c324afe6842e41aff",ranges:[[6.46,50.98],[52.8,69.22],[70.2,99.46]],sentenceHash:"0dfac4ae6f54075f727f4e7883867c66d8839a969c5801d9a5ef9c8d5b40de94",sentences:[[6.46,15.74],[17,22.62],[23.8,27.02],[28.26,34.52],[35.46,39.14],[40.02,45.88],[46.6,50.98],[52.8,55.78],[56.76,59.92],[61.18,69.22],[70.2,77.86],[79.32,84.66],[86.04,91.66],[92.96,96.54],[97.5,99.46]]}},{title:"メンタルトレーニング",titleTokens:["メンタルトレーニング"],printedPages:[82],track:"202406121718176737",audioId:"y4l06-reading-narration-v1",duration:128.9418125,listening:{title:"行かせていただきたいんですが",titleTokens:[{text:"行",reading:"い"},"かせていただきたいんですが"],goal:"許可を求める、交渉する",track:"202406121718176659",trackLabel:"MP3 23",publicListening:"https://japanese-study-sync-readers.web.app/lesson-06-listening.json"},paragraphAudio:{textHash:"23af0e4e90694edaec79dc4f6cc54dddd52ddb7334db16fc15c35bc38f55aae5",ranges:[[7.56,10.06],[12.56,63.56],[66.28,106.38],[108.14,123.04]],sentenceHash:"5e749532433f248f91024bf46b48541587a3732d6d52fc9b61a82cb681d87092",sentences:[[7.56,10.06],[12.56,20.16],[21.54,25.6],[27.24,37.06],[38.92,44],[45.16,53.16],[54.36,59.08],[59.96,63.56],[66.28,73.14],[74.5,83.74],[84.9,86.38],[87.32,97.48],[98.44,106.38],[108.14,114.46],[115.54,117.78],[118.66,123.04]]}},{title:"まんじゅう、怖い",titleTokens:["まんじゅう、",{text:"怖",reading:"こわ"},"い"],printedPages:[96],track:"202406121718177082",audioId:"y4l07-reading-narration-v1",duration:112.2234375,listening:{title:"楽しみにしてます・遠慮させてください",titleTokens:[{text:"楽",reading:"たの"},"しみにしてます・",{text:"遠慮",reading:"えんりょ"},"させてください"],goal:"誘いを受ける、丁寧に断る",track:"202406121718176991",trackLabel:"MP3 27",publicListening:"https://japanese-study-sync-readers.web.app/lesson-07-listening.json"},paragraphAudio:{textHash:"7b4c4bcffa8c9d87a839acc486658cae48407a25e511a6c27e1ca88016720d55",ranges:[[7.64,20.28],[21.34,28.38],[29.28,33.04],[33.38,34.2],[34.84,37.1],[37.56,40.58],[41.14,43.04],[43.6,48.38],[48.38,52.96],[54.6,57.62],[57.9,61.56],[61.82,68.22],[68.22,75.14],[76.08,78.56],[79.32,81.62],[82.98,86.22],[87.3,91.62],[92.28,96],[97.8,102.14],[103.52,106.4]],sentenceHash:"cc514f0572f6a783ef7bc3fd679d035b7be5c7ace5f47b8f7947d296a217189f",sentences:[[7.64,10.84],[11.84,15.52],[15.92,20.28],[21.34,24.8],[25.1,28.38],[29.28,33.04],[33.38,34.2],[34.84,35.66],[35.66,37.1],[37.56,40.58],[41.14,43.04],[43.6,45.46],[46.54,48.38],[48.38,52.96],[54.6,55.46],[55.46,57.62],[57.9,59.38],[59.7,61.56],[61.82,64.2],[64.72,65.64],[65.86,68.22],[68.22,75.14],[76.08,78.56],[79.32,80.74],[81,81.62],[82.98,86.22],[87.3,88.62],[88.62,91.62],[92.28,92.82],[92.88,93.34],[93.48,96],[97.8,102.14],[103.52,106.4]]}},{title:"科学者ってどう見える？",titleTokens:[{text:"科学者",reading:"かがくしゃ"},"ってどう",{text:"見",reading:"み"},"える？"],printedPages:[110],track:"202406121718177430",audioId:"y4l08-reading-narration-v1",duration:113.5701875,listening:{title:"迷子になっちゃったんです",titleTokens:[{text:"迷子",reading:"まいご"},"になっちゃったんです"],goal:"人の外見や特徴を説明する",track:"202406121718177333",trackLabel:"MP3 31",publicListening:"https://japanese-study-sync-readers.web.app/lesson-08-listening.json"},paragraphAudio:{textHash:"a9ea8f325b68be6eaba16f4be365a80a99c55f18af24d5eabf04b7cf177ca62c",ranges:[[7.9,21.62],[23.68,45.78],[47.64,57.62],[58.78,78.86],[80.84,107.66]],sentenceHash:"187e894d1b5bd7c75a13f4e1a611f0d4167530e4f03c5a4c6134085a2e6cce7f",sentences:[[7.9,12],[13.38,21.62],[23.68,27.88],[29.68,34.62],[35.54,45.78],[47.64,57.62],[58.78,63.06],[63.98,78.86],[80.84,95.12],[96.16,107.66]]}},{title:"カラオケ",titleTokens:["カラオケ"],printedPages:[124],track:"202406121718177750",audioId:"y4-intermediate-1-l09-narration-v1",duration:121.6971875,listening:{title:"どこが違うんですか",titleTokens:["どこが",{text:"違",reading:"ちが"},"うんですか"],goal:"商品の違いを聞き、希望を伝えて選ぶ",track:"202406121718177676",trackLabel:"MP3 35",publicListening:"https://japanese-study-sync-readers.web.app/lesson-09-listening.json"},paragraphAudio:{textHash:"89bc32c7bca2dbf1642d476dea978efd77c4e045d57b66ba5fb7f34e9d547600",ranges:[[6.5,12.56],[13.86,33.9],[35.12,69.06],[70.58,85.06],[86.58,115.8]],sentenceHash:"4a930fede5ffcece2dfe8fe7134d8f59f1fec31c33f36bfabed5e9d268297ee9",sentences:[[6.5,12.56],[13.86,22.12],[22.92,31.4],[31.8,33.9],[35.12,40.4],[41.5,48.18],[48.28,54.62],[54.62,67.48],[67.48,69.06],[70.58,73.88],[74.78,80.28],[81.36,85.06],[86.58,92.08],[93.1,100.44],[101.22,103.84],[104.7,108.74],[109.82,115.8]]}},{title:"記憶型と注意型",titleTokens:[{text:"記憶型",reading:"きおくがた"},"と",{text:"注意型",reading:"ちゅういがた"}],printedPages:[138],track:"202406121718178242",audioId:"y4-intermediate-1-l10-narration-v1",duration:153.833625,listening:{title:"そんなはずはありません",titleTokens:["そんなはずはありません"],goal:"誤解を解く、弁解する",track:"202406121718178093",trackLabel:"MP3 39",publicListening:"https://japanese-study-sync-readers.web.app/lesson-10-listening.json"},paragraphAudio:{textHash:"ef330f0ed2d5a0493411a0dc2a5b6c683a6a2c4d40a38eceac181ad5412148d0",ranges:[[8.26,56.72],[58.52,77.94],[79.5,106.16],[106.16,124.6],[126.44,147.96]],sentenceHash:"9054d2154c3ebd5eccfc154ee4e1afadc897735b70da6c857a766d430118a0c0",sentences:[[8.26,12.16],[13.26,19.56],[20.32,23.08],[24.66,32.84],[34.14,43.92],[45.38,49.36],[50.74,52.8],[52.8,56.72],[58.52,69.66],[70.98,77.94],[79.5,84.64],[84.64,95.46],[95.46,106.16],[106.16,115.92],[115.92,124.6],[126.44,133.12],[134.14,137.9],[137.9,147.96]]}},{title:"白川郷の黄金伝説",titleTokens:[{text:"白川郷",reading:"しらかわごう"},"の",{text:"黄金伝説",reading:"おうごんでんせつ"}],printedPages:[152],track:"202406121718178584",audioId:"y4-intermediate-1-l11-narration-v1",duration:172.5024375,listening:{title:"お勧めのところ、ありませんか",titleTokens:["お",{text:"勧",reading:"すす"},"めのところ、ありませんか"],goal:"アドバイスを求める、提案する",track:"202406121718178521",trackLabel:"MP3 44",publicListening:"https://japanese-study-sync-readers.web.app/lesson-11-listening.json"},paragraphAudio:{textHash:"09ccc5bbfa5833162853bced3949c497c85e320241d79d46a642dc158f8cb92c",ranges:[[8.88,14.26],[15.5,31.58],[33.12,59.92],[61.56,85.36],[86.82,100.04],[102.08,126.18],[127.36,144.12],[145.92,166.66]],sentenceHash:"fb6dd24ba784afc558e0fc704f7683d107f45e97076f66512a0f13a2c711a6f2",sentences:[[8.88,14.26],[15.5,21],[22.38,31.58],[33.12,36.06],[37.38,41.86],[42.2,47.14],[48.28,52.96],[53.92,59.92],[61.56,71.1],[72.74,78.5],[79.78,85.36],[86.82,94.3],[94.3,100.04],[102.08,108.4],[109.58,114.34],[115.56,126.18],[127.36,133.08],[135.06,139.96],[140.96,144.12],[145.92,153.32],[154.82,156.96],[156.96,161.56],[163.42,166.66]]}},{title:"【座談会】日本で暮らす",titleTokens:["【",{text:"座談会",reading:"ざだんかい"},"】",{text:"日本",reading:"にほん"},"で",{text:"暮",reading:"く"},"らす"],printedPages:[166,167],track:"202406121718178942",audioId:"y4-intermediate-1-l12-narration-v1",duration:187.73475,listening:{title:"ご迷惑をかけてすみませんでした",titleTokens:["ご",{text:"迷惑",reading:"めいわく"},"をかけてすみませんでした"],goal:"苦情を受け、丁寧に謝って解決策を伝える",track:"202406121718178854",trackLabel:"MP3 49",publicListening:"https://japanese-study-sync-readers.web.app/lesson-12-listening.json"},paragraphAudio:{textHash:"e1ce08c8372a44b7afc0fe8bdd5b2183e12d026a2c8bd12b00cab657812bedb1",ranges:[null,[12.44,23.36],[25.1,40.2],null,[42.5,45.92],[47.76,50.1],[50.46,85.78],[86.22,96.96],[97.84,110.74],[111.36,112.7],[113.3,121.34],[121.92,128.44],[129.02,150.56],[150.94,154.9],[155.88,165.28],[165.82,175.26],[175.8,181.66]],sentenceHash:"8c1afac82eae81f0645790fe604e7ad13efe344e3d7e307f6fbb6f5b7aa51968",sentences:[null,[12.44,23.36],[25.1,29.68],[30.44,35.92],[36.92,40.2],null,[42.5,45.92],[47.76,50.1],[50.46,51.76],[52.36,54.76],[55.34,64.34],[64.34,77.5],[78.06,82],[82.76,85.78],[86.22,88.62],[89.04,91.88],[92.28,94.02],[94.5,96.96],[97.84,101.16],[102.02,110.74],[111.36,112.7],[113.3,121.34],[121.92,128.44],[129.02,132.96],[133.32,136.72],[137.16,140.48],[141.34,150.56],[150.94,154.9],[155.88,158.5],[159.22,165.28],[165.82,166.48],[167.16,169.22],[169.9,175.26],[175.8,176.6],[176.6,177.26],[177.76,181.66]]}}],pt=rr.map((e,t)=>{let{title:a,titleTokens:n,printedPages:r,publicReader:s,sharedListening:i,track:l,audioId:b,duration:c,paragraphAudio:v,listening:$}=e,S=5+t,m=Wa(S);return{key:m,year:4,course:"中級 I",lesson:S,title:a,titleTokens:n,pages:r.map((k,E)=>{let B=11+E;return{page:B,printedPage:k,assetId:`${m}-p-${B}`}}),recording:{url:`https://ttrw.jp/static/sound/sound${l}.mp3`,track:l,audioId:b,duration:c,paragraphAudio:v},listening:$?{...$,url:`https://ttrw.jp/static/sound/sound${$.track}.mp3`}:void 0,publicReader:s,sharedListening:!!i,extension:`./data/reading/${m}.json`,previousKey:Wa(S-1),nextKey:t+1<rr.length?Wa(S+1):void 0}}),ei=new Map(pt.map(e=>[e.key,e]));function ot(e){return ei.get(e)}function kt(e){let t=ot(e?.key);return!!(t&&(e.module==="reading"||t.sharedListening&&e.module==="listening"))}var Oo=pt.filter(e=>e.publicReader).map(e=>({url:e.publicReader,sourcePageIds:e.pages.map(t=>t.assetId)}));var We={vocabulary:"生字",grammar:"文法",reading:"閱讀",listening:"聽力",exercises:"練習"},ti={"初級 I":"beginner-1","初級 II":"beginner-2","中級 I":"intermediate-1"};function at(e){return`y${e.schoolYear}-${ti[e.book]}-l${String(e.lesson).padStart(2,"0")}`}function nt(e,t){return e?`#/courses?year=${e}${t?`&lesson=${encodeURIComponent(t)}`:""}`:"#/courses"}function we(e,t,a){return`#/lesson/${e}/${t}${a?`?item=${encodeURIComponent(a)}`:""}`}function sr(e){return we(at(e),e.type==="vocabulary"?"vocabulary":"grammar",e.id)}function yt(e){let[t,a]=(e.replace(/^#/,"")||"/courses").split("?"),n=new URLSearchParams(a);if(["/courses","/remedial","/review","/library","/conjugation"].includes(t)){let i={view:t.slice(1)};return t==="/courses"&&/^[1-4]$/.test(n.get("year"))&&(i.year=Number(n.get("year")),n.has("lesson")&&(i.lesson=n.get("lesson"))),t==="/library"&&n.get("search")==="1"&&(i.focusSearch=!0),i}let r=/^\/lesson\/(y[1-4]-(?:beginner-[12]|intermediate-1)-l\d{2})\/(vocabulary|grammar|reading|listening|exercises)$/.exec(t);if(!r)return{view:"missing"};let s=n.get("mode");return{view:"lesson",key:r[1],module:r[2],itemId:n.get("item"),...s?{mode:s}:{}}}function ai(e){let t=ot(e);return t?{reading:{pages:t.pages,requiresAccount:!t.publicReader},listening:{url:t.recording.url,shared:t.sharedListening,dedicated:!!t.listening}}:{}}function Qa(e,t,a={}){let n=[1,2,3,4].flatMap(s=>ra(e.lessons.filter(i=>i.schoolYear===s),s)),r=new Map;for(let s of t){let l=`${at(s)}/${s.type}`;r.set(l,(r.get(l)||0)+1)}return n.map(s=>{let i=at(s),l=a?.[i]||{},b=ai(i),c=Object.fromEntries(Object.keys(We).map(v=>{let $=["reading","listening"].includes(v)?l[v]:null,S=v==="vocabulary"||v==="grammar",m=S?r.get(`${i}/${v}`)||0:$?.pages?.length||0,k=m>0||!!($?.assetId||$?.audioId),E=k&&$?.review==="verified"?"verified":k?"unverified":"missing",B=$?.evidence||(S&&k?"沿用學校 PDF 的遷移資料。":""),te=!!(s.reading&&(v==="reading"||v==="listening"&&!b.listening?.shared&&!b.listening?.dedicated));return[v,{...$,count:m,available:k||!!b[v]||te,review:E,evidence:B,online:b[v],practice:te}]}));return{...s,key:i,modules:c,local:l}})}var sa=e=>e.review==="missing"&&e.practice?"practice":e.review==="missing"&&e.online?"online":e.review,ka=e=>({verified:"已核對",unverified:"未核對",practice:"原創練習",online:e.online?.requiresAccount?"登入閱讀":"線上可用",missing:"未有資料"})[sa(e)];function ir(e){return pt.some(t=>t.pages.some(a=>a.assetId===e))}function Nt(e,t){if(e?.sourcePageId!==t.assetId||!Array.isArray(e.blocks)||!e.blocks.length)return null;let a=new Set;for(let n of e.blocks){if(typeof n?.id!="string"||!/^[a-z0-9-]+$/.test(n.id)||a.has(n.id)||typeof n.text!="string"||!n.text.trim()||n.speaker!==void 0&&typeof n.speaker!="string")return null;a.add(n.id)}return e.blocks}var ni=["all","incorrect","correct","bookmarked"];function rt(e){return e?.id?String(e.id):[e?.schoolYear,e?.book,e?.lesson,e?.type,e?.kana||e?.pattern||e?.kanji].map(t=>String(t??"")).join("::")}function St(e){let t=e&&typeof e=="object"&&!Array.isArray(e)&&e.cards&&typeof e.cards=="object"&&!Array.isArray(e.cards)?e.cards:{},a={};for(let[n,r]of Object.entries(t)){if(!r||typeof r!="object"||Array.isArray(r))continue;let s=["correct","incorrect"].includes(r.status)?r.status:null,i=r.bookmarked===!0;(s||i||typeof r.lastReviewed=="string")&&(a[n]={...s?{status:s}:{},...i?{bookmarked:!0}:{},...typeof r.lastReviewed=="string"?{lastReviewed:r.lastReviewed}:{}})}return{version:1,cards:a}}function _t(e,t){return e.cards[rt(t)]||{}}function or(e,t,a,n=new Date().toISOString()){if(!["correct","incorrect"].includes(a))throw new Error("Review status must be correct or incorrect");let r=rt(t),s=_t(e,t);return{version:1,cards:{...e.cards,[r]:{...s,status:a,lastReviewed:n}}}}function lr(e,t,a=new Date().toISOString()){let n=rt(t),r=_t(e,t),s=!r.bookmarked,i={...r,...s?{bookmarked:!0}:{},lastReviewed:a};return s||delete i.bookmarked,{version:1,cards:{...e.cards,[n]:i}}}function Xa(e,t,a="all"){return ni.includes(a)?e.filter(n=>{let r=_t(t,n);return a==="all"?!0:a==="bookmarked"?r.bookmarked===!0:r.status===a}):[...e]}function en(e,t){return e.reduce((a,n)=>{let r=_t(t,n);return a.all++,r.status==="incorrect"&&a.incorrect++,r.status==="correct"&&a.correct++,r.bookmarked&&a.bookmarked++,a},{all:0,incorrect:0,correct:0,bookmarked:0})}function cr(e,t,a=new Date().toISOString()){let n=new Set(t.map(rt)),r={};for(let[s,i]of Object.entries(e.cards)){if(!n.has(s)){r[s]=i;continue}r[s]={...i.bookmarked?{bookmarked:!0}:{},lastReviewed:a}}return{version:1,cards:r}}function tn(e,t=Math.random){let a=[...e];for(let n=a.length-1;n>0;n--){let r=Math.floor(t()*(n+1));[a[n],a[r]]=[a[r],a[n]]}return a.length>1&&a.every((n,r)=>rt(n)===rt(e[r]))&&([a[0],a[1]]=[a[1],a[0]]),a}function an(e,t="sequential",a=Math.random){return t==="random"?tn(e,a):[...e]}var on="jp-study-remedial-v1",$t=e=>String(e??"").normalize("NFKC").replace(/\s+/g," ").trim(),Lt=e=>$t(e).replace(/ /g,""),nn=e=>e&&typeof e=="object"&&!Array.isArray(e)?Object.entries(e):[],$a=e=>typeof e=="string"&&/^[a-z0-9-]+$/i.test(e);function sn(e){return/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(e?.ja??"")&&/[。?!]$/.test($t(e.ja))&&new RegExp("\\p{Script=Han}","u").test(e?.zh??"")}function ri(e){return!!(e?.id&&e.lessonKey&&e.sourceId&&e.exampleSourceId&&e.explanationZh&&sn(e.example)&&e.options?.length>=3&&new Set(e.options.map(t=>$t(t.text))).size===e.options.length&&e.options.filter(t=>t.id===e.answerId).length===1)}function rn(e,t){let a=new Map;for(let n of[e,...t])$t(n)&&!a.has($t(n))&&a.set($t(n),n);return[...a.values()].slice(0,4).map((n,r)=>({id:`o${r}`,text:n}))}function dr(e,t){let a=[];for(let n of e){let c=function(v,$,{id:S,prompt:m,options:k,explanationZh:E}){let B={id:S,lessonKey:n.key,schoolYear:n.schoolYear,sourceId:v.id,exampleSourceId:$.source.id,exampleModule:$.source.type,module:v.type,contentSource:"ai_derived",prompt:m,options:k,answerId:"o0",explanationZh:E,example:{ja:$.ja,zh:$.zh}};if(!ri(B))return;let te=[...S].reduce((re,N)=>re+N.charCodeAt(0),0)%k.length;B.options=[...k.slice(te),...k.slice(0,te)],a.push(B)},r=t.filter(v=>at(v)===n.key),s=r.filter(v=>v.type==="vocabulary"&&v.meaningZh&&(v.kanji||v.kana)),i=r.filter(v=>v.type==="grammar"),l=r.flatMap(v=>(v.examples??[]).map($=>({...$,source:v}))),b=l.filter(sn);for(let v of s){let $=v.kanji||v.kana,S=$t(v.meaningZh),m=s.filter(B=>$t(B.meaningZh)===S),k=s.filter(B=>Lt(B.kanji||B.kana)===Lt($));if(m.length!==1||k.length!==1)continue;let E=b.find(B=>B.source===v)||b.find(B=>Lt(B.ja).includes(Lt($)));E&&c(v,E,{id:`original-v1-${v.id}`,prompt:`「${$}」在本課詞彙表中的中文意思是甚麼？`,options:rn(v.meaningZh,s.map(B=>B.meaningZh)),explanationZh:`本課詞彙表把「${$}」列作「${v.meaningZh}」。`+(v.kana&&v.kana!==$?`讀作「${v.kana}」。`:"")})}for(let[v,$]of l.entries()){if(!sn($))continue;let S=$.source;b.filter(m=>Lt(m.ja)===Lt($.ja)).length!==1||b.filter(m=>Lt(m.zh)===Lt($.zh)).length!==1||c(S,$,{id:`original-example-v1-${S.id}-${v}`,prompt:`依本課例句，「${$.ja}」的中文意思是甚麼？`,options:rn($.zh,b.map(m=>m.zh)),explanationZh:S.explanationZh||`本課用這句示範「${S.pattern||S.kanji||S.kana}」。${S.meaningZh??""}請對照日文和教材譯文。`})}for(let v of i){if(!v.meaningZh||i.filter(S=>$t(S.pattern)===$t(v.pattern)).length!==1)continue;let $=b.find(S=>S.source===v);$&&c(v,$,{id:`original-v1-${v.id}`,prompt:`依本課文法說明，「${v.pattern}」應配對哪個意思或用法？`,options:rn(v.meaningZh,i.map(S=>S.meaningZh)),explanationZh:v.explanationZh||`本課將此句型用於「${v.meaningZh}」。請對照下方例句。`})}}return a}function Kt(e){let t={version:1,wrong:{},correctedCards:{},session:null,completed:0};if(e?.version!==1)return t;t.wrong=Object.fromEntries(nn(e.wrong).filter(([s,i])=>$a(s)&&i===!0)),t.correctedCards=Object.fromEntries(nn(e.correctedCards).filter(([s,i])=>$a(s)&&typeof i=="string")),t.completed=Number.isSafeInteger(e.completed)&&e.completed>=0?e.completed:0;let a=e.session;if(!Array.isArray(a?.ids)||a.ids.length!==5||!a.ids.every($a)||new Set(a.ids).size!==5||!Number.isInteger(a.index)||a.index<0||a.index>5||a.index===5!=(a.finished===!0))return t;let n=a.ids.slice(0,a.index+1),r=Object.fromEntries(nn(a.answers).filter(([s,i])=>n.includes(s)&&/^o[0-3]$/.test(i?.answerId)&&typeof i.correct=="boolean"));return a.ids.slice(0,a.index).every(s=>Object.hasOwn(r,s))&&(t.session={ids:[...a.ids],index:a.index,answers:r,finished:a.index===5,lessonKey:$a(a.lessonKey)?a.lessonKey:null,wrongOnly:a.wrongOnly===!0,supplementIds:Array.isArray(a.supplementIds)?a.supplementIds.filter(s=>a.ids.includes(s)):[]}),t}function si(e,t){let a=tn(e,t),r=[...new Set(a.map(i=>i.schoolYear))].map(i=>a.filter(l=>l.schoolYear===i)),s=[];for(let i=0;s.length<a.length;i++)for(let l of r)l[i]&&s.push(l[i]);return s}function ur(e,t,{lessonKey:a=null,wrongOnly:n=!1,reviewCards:r={},random:s=Math.random}={}){let i=Kt(e),l=t.filter(S=>!a||S.lessonKey===a);if(l.length<5)throw new Error("可核實的題目不足五題，暫不能開始。");let b=si(l,s),c=n?b.filter(S=>i.wrong[S.id]):[];if(n){let S=new Set(c.map(m=>m.sourceId));for(let m of b){let k=m.sourceId,E=r[k];E?.status!=="incorrect"||S.has(k)||i.correctedCards[k]===(E.lastReviewed||"")||(c.push(m),S.add(k))}}let v=new Set(c.map(S=>S.id)),$=[...c,...b.filter(S=>!v.has(S.id))].slice(0,5);return{...i,session:{ids:$.map(S=>S.id),index:0,answers:{},lessonKey:a,wrongOnly:n,supplementIds:n?$.filter(S=>!v.has(S.id)).map(S=>S.id):[],finished:!1}}}function pr(e,t,a,n={}){let r=Kt(e),s=r.session,i=s&&t.find(b=>b.id===s.ids[s.index]);if(!i||s.answers[i.id]||!i.options.some(b=>b.id===a))return r;let l=a===i.answerId;if(l){delete r.wrong[i.id];let b=n[i.sourceId];b?.status==="incorrect"&&(r.correctedCards[i.sourceId]=b.lastReviewed||"")}else r.wrong[i.id]=!0;return s.answers[i.id]={answerId:a,correct:l},r}function gr(e){let t=Kt(e),a=t.session;return!a||!a.answers[a.ids[a.index]]||(a.index++,a.finished=a.index===5,a.finished&&t.completed++),t}var o=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),fr={category:"分類",ko:"こ",so:"そ",a:"あ",do:"ど",counter:"量詞",question:"疑問詞",usage:"用法",notes:"注意",ja:"日文",zh:"中文",title:"標題",content:"內容",pattern:"句型",meaningZh:"中文意思",explanationZh:"解說",examples:"例句",headers:"欄目",rows:"內容",kind:"類別",scale:"程度",affirmative:"肯定",negative:"否定",table:"表格",sections:"分類",subpatterns:"相關句型",comparison:"比較",transformations:"變化",reference:"參考",section:"分類",from:"原形",to:"變化後",note:"注意",form:"詞形"};Object.assign(fr,{explanation:"解說",reading:"讀音",group:"組別",masu:"ます形",te:"て形",example:"例子",exampleTe:"例子的て形",verbs:"動詞",illustrations:"圖例",children:"細項",number:"編號"});var cn=e=>fr[e]||e;function ct(e){if(e==null)return"";if(typeof e!="object")return o(e);if(Array.isArray(e)){if(!e.length)return"";if(e.every(t=>Array.isArray(t)))return ln([],e);if(e.every(t=>t&&typeof t=="object"&&!Array.isArray(t))&&!e.some(t=>t.headers||t.rows||t.table||t.sections)){let t=[...new Set(e.flatMap(a=>Object.keys(a)))];return ln(t.map(cn),e.map(a=>t.map(n=>a[n])))}return`<ul class="study-list">${e.map(t=>`<li>${ct(t)}</li>`).join("")}</ul>`}return Array.isArray(e.headers)&&Array.isArray(e.rows)?ln(e.headers,e.rows):`<dl class="study-fields">${Object.entries(e).map(([t,a])=>`<dt>${o(cn(t))}</dt><dd>${ct(a)}</dd>`).join("")}</dl>`}function ln(e,t){return`<div class="study-table-wrap" tabindex="0" aria-label="教材表格"><table>${e.length?`<thead><tr>${e.map(a=>`<th scope="col">${o(a)}</th>`).join("")}</tr></thead>`:""}<tbody>${t.map(a=>`<tr>${a.map(n=>`<td>${ct(n)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}function bt(e){let a=["notes","examples","table","subpatterns","comparison","transformations","reference","sections","content"].filter(i=>e[i]?.length||e[i]&&typeof e[i]=="object").map(i=>`<section><h3>${o(cn(i))}</h3>${ct(e[i])}</section>`).join(""),n=e.source?.filename?`<p class="source-note">來源：${o(e.source.filename)}${e.source.page?` · 第 ${o(e.source.page)} 頁`:""}</p>`:"",r=e.sourceText?`<details class="study-original"><summary>學校教材原文</summary><p>${o(e.sourceText)}</p></details>`:"",s=e.supplementary?`<section><h3>AI 補充說明</h3>${ct(Object.fromEntries(Object.entries(e.supplementary).filter(([i])=>i!=="contentSource")))}</section>`:"";return a||r||s?`<details class="library-details"><summary>查看完整內容</summary>${a}${r}${s}${n}</details>`:n}function yr(e){let t=["kana","kanji","title","meaningZh","pattern","explanationZh","sourceText","notes","supplementary","category","examples","table","subpatterns","comparison","transformations","reference","sections","content","book","schoolYear","lesson"],a=n=>n&&typeof n=="object"?Object.values(n).flatMap(a):[n??""];return t.flatMap(n=>a(e[n])).join(" ")}function dn(e){let t=history.state?.jpStudy;return t?.url===location.href&&t.view===e?t.position:null}function ia(e,t){try{history.replaceState({...history.state,jpStudy:{url:location.href,view:e,position:t}},"")}catch{}}function un(e,t=()=>localStorage){let a=()=>{let s=e();return`jp-study-recent-lessons-v1:${s?`account:${s}`:"guest"}`},n=()=>{try{let s=JSON.parse(t().getItem(a()));return Array.isArray(s)?s.filter(i=>i&&typeof i.key=="string").slice(0,5):[]}catch{return[]}};function r(s){let i=[s,...n().filter(l=>l.key!==s.key)].slice(0,5);try{t().setItem(a(),JSON.stringify(i))}catch{}}return{read:n,remember:r}}var br="jp-study-reader-furigana-v1",ii=/^[a-z0-9-]{1,80}$/,oi=/^[ぁ-ゖァ-ヺー]+$/u,li=new RegExp("\\p{Script=Han}","u");function jt(e){return e.normalize("NFD").replace(/[ァ-ヶ]/gu,t=>String.fromCharCode(t.charCodeAt(0)-96)).normalize("NFC")}function mr(e){if(!Array.isArray(e)||!e.length)return null;let t="";for(let a of e)if(typeof a=="string"&&a.length)t+=a;else if(typeof a?.text=="string"&&li.test(a.text)&&!/\s/.test(a.text)&&typeof a.reading=="string"&&oi.test(a.reading))t+=a.text;else return null;return t}function Yt(e,t,a){if(e?.version!==1||typeof e.sourcePageId!="string"||e.sourcePageId!==t?.assetId||!Array.isArray(e.blocks)||!Array.isArray(a)||!a.length||e.blocks.length!==a.length)return null;let n=new Set,r=[];for(let[s,i]of a.entries()){let l=e.blocks[s];if(l?.blockId!==i.id||!Array.isArray(l.sentences)||!l.sentences.length||l.speakerTokens!==void 0&&(!i.speaker||mr(l.speakerTokens)!==i.speaker))return null;let b="";for(let c of l.sentences){if(typeof c?.id!="string"||!ii.test(c.id)||n.has(c.id))return null;let v=mr(c.tokens);if(!v?.trim())return null;n.add(c.id),b+=v}if(b!==i.text)return null;r.push({...i,speakerTokens:l.speakerTokens,sentences:l.sentences})}return{version:1,sourcePageId:e.sourcePageId,blocks:r}}function hr(e,t,a){let n=e.ownerDocument,r=n.createDocumentFragment();for(let s of t){let i=n.createElement("div");if(i.className="reader-block",i.dataset.blockId=s.id,s.speaker){let b=n.createElement("b");s.speakerTokens&&a?a(b,s.speakerTokens):b.textContent=s.speaker,i.append(b)}let l=n.createElement("p");if(a&&s.sentences)for(let b of s.sentences){let c=n.createElement("span");c.className="reader-sentence",c.dataset.sentenceId=b.id,a(c,b.tokens),l.append(c)}else l.textContent=s.text;i.append(l),r.append(i)}e.replaceChildren(r)}function wa(e,t){e.querySelector(".reader-annotation-controls")?.remove();let a=e.querySelector(".reader-body");delete a.dataset.furiganaMode,hr(a,t)}function Sa(e,t,{storage:a,toggle:n,onFuriganaChange:r,signal:s}={}){let i=e.ownerDocument,l=e.querySelector(".reader-body");e.querySelector(".reader-annotation-controls")?.remove();let b=!!n;if(!b){let S=i.createElement("div");S.className="reader-annotation-controls";let m=i.createElement("div");m.className="reader-controls reader-furigana-controls",m.setAttribute("role","group"),m.setAttribute("aria-label","假名註音"),n=i.createElement("button"),n.type="button",m.append(n),S.append(m),l.before(S)}let c=!0;try{a===void 0&&(a=i.defaultView.localStorage),c=a?.getItem(br)!=="hide"}catch{}let v=[...e.querySelectorAll(".official-reader-title rt")];hr(l,t.blocks,(S,m)=>{for(let k of m){if(typeof k=="string"){S.append(k);continue}let E=i.createElement("ruby"),B=i.createElement("rt");E.append(k.text,B),S.append(E),B.textContent=jt(k.reading),v.push(B)}});let $=()=>{l.dataset.furiganaMode=c?"show":"hide",b?n.setAttribute("aria-pressed",String(c)):n.textContent=c?"隱藏平假名":"顯示平假名";for(let S of v)S.hidden=!c;r?.(c)};n.addEventListener("click",()=>{c=!c,$();try{a?.setItem(br,c?"show":"hide")}catch{}},{signal:s}),$()}async function pn(e,t,a){if(t?.length!==e.length||!globalThis.crypto?.subtle)return[];let n=new TextEncoder().encode(JSON.stringify(e.map(i=>i.text.normalize("NFC").trim()))),r=await crypto.subtle.digest("SHA-256",n);return Array.from(new Uint8Array(r),i=>i.toString(16).padStart(2,"0")).join("")!==a?[]:t.flatMap((i,l)=>Array.isArray(i)&&i.length===2?[{id:e[l].id,start:i[0],end:i[1]}]:[])}function vr(e,t){let a=t.blocks.flatMap(n=>n.sentences.map(r=>({id:r.id,text:r.tokens.map(s=>typeof s=="string"?s:s.text).join("")})));return pn(a,e.sentences,e.sentenceHash)}var It=e=>typeof e=="string"&&/^y4-intermediate-1-l(?:0[5-9]|1[0-2])$/.test(e),kr="jp-study-intermediate-reader-text-size-v1",gn="jp-study-theme",Vt=["①","②","③","④","⑤","⑥","⑦","⑧","⑨","⑩","⑪","⑫","⑬","⑭","⑮","⑯","⑰","⑱","⑲","⑳"],ci='<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 10.5 12 2.5l9.5 8M5 8.5V20a1 1 0 0 0 1 1h3.5v-7h5v7H18a1 1 0 0 0 1-1V8.5"/></svg>',ja='<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',fn='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';function Ht(e=1.15){try{let t=Number(localStorage.getItem(kr)??localStorage.getItem("jp-study-lesson5-text-size-v1"));return t>=.95&&t<=1.9?t:e}catch{return e}}function di(e){try{localStorage.setItem(kr,String(e))}catch{}}function ui(){try{let e=localStorage.getItem(gn);if(e==="light"||e==="dark")return e}catch{}return"auto"}function pi(e){let t=e==="light"||e==="dark"?e:window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t;try{e==="auto"?localStorage.removeItem(gn):localStorage.setItem(gn,e)}catch{}let a=document.getElementById("theme-icon");a&&(a.textContent=t==="dark"?"☀":"☾")}function Zt(e,t,{includeSourcesAction:a=!1}={}){let{key:n,year:r,course:s,lesson:i,title:l}=e,b=pt.filter(c=>c.year===r);return`<header class="jpy5-study-header" data-jpy5-header${t==="reading"?" data-reader-only":""}>
    <div class="jpy5-study-top">
      <a class="jpy5-home-link" href="#/courses" aria-label="返回首頁" title="返回首頁">${ci}</a>
      <details class="jpy5-lesson-picker" data-jpy5-disclosure>
        <summary aria-label="第 ${i} 課 ${o(l)}，切換課次">
          <span class="jpy5-lesson-num">第 ${i} 課</span>
          <span class="jpy5-current-title" lang="ja">${o(l)}</span>
        </summary>
        <nav class="jpy5-popover jpy5-lesson-menu" aria-label="切換課次">
          <a class="jpy5-hub-link" href="${nt(r,n)}">第 ${r} 學年 · ${o(s)} 課程目錄</a>
          ${b.map(c=>`<a href="${we(c.key,t)}"${c.key===n?' aria-current="page"':""}>
            <span>第 ${c.lesson} 課</span>
            <span lang="ja">${o(c.title)}</span>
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
        ${Object.entries(We).map(([c,v])=>`<a href="${we(n,c)}"${c===t?' class="active" aria-current="page"':""}>${v}</a>`).join("")}
      </div>
    </nav>
  </header>`}function gi(e,t){let a=()=>[...e.querySelectorAll("details[data-jpy5-disclosure]")];e.addEventListener("toggle",r=>{let s=r.target;if(!(!(s instanceof HTMLDetailsElement)||!s.hasAttribute("data-jpy5-disclosure")||!s.open))for(let i of a())i!==s&&i.open&&(i.open=!1)},{capture:!0,signal:t});let n=e.ownerDocument;n.addEventListener("pointerdown",r=>{if(!(r.target instanceof Element&&r.target.closest("dialog[open]")))for(let s of a())s.open&&!s.contains(r.target)&&(s.open=!1)},{signal:t}),n.addEventListener("keydown",r=>{if(r.defaultPrevented||r.key!=="Escape"||n.querySelector("dialog[open]"))return;let s=a().find(i=>i.open);s&&(r.preventDefault(),s.open=!1,s.querySelector("summary")?.focus({preventScroll:!0}))},{signal:t})}function qt(e,{signal:t,initialSize:a=Ht(1.15),onSizeChange:n,onOpenTools:r,onOpenSources:s}={}){gi(e,t);let i=a,l=e.querySelector("[data-reader-smaller]"),b=e.querySelector("[data-reader-larger]"),c=[...e.querySelectorAll("[data-jpy5-size-preset]")],v=e.querySelector("[data-jpy5-theme-select]"),$=e.querySelector("[data-intermediate-tools]"),S=e.querySelector("[data-jpy5-open-sources]");function m(k,E=!1){i=Math.min(1.8,Math.max(.95,Math.round(k*100)/100)),e.style.setProperty("--intermediate-text-size",`${i}rem`),e.style.setProperty("--jpy5-font-size",`${i}rem`);let B=Math.round(i/1.15*1e3)/1e3;e.style.setProperty("--jpy5-scale",String(B)),l&&(l.disabled=i<=.96),b&&(b.disabled=i>=1.79);for(let te of c){let re=Number(te.dataset.jpy5SizePreset),N=Math.abs(i-re)<=.06;te.setAttribute("aria-pressed",String(N))}E&&di(i),n?.(i)}l?.addEventListener("click",()=>m(i-.1,!0),{signal:t}),b?.addEventListener("click",()=>m(i+.1,!0),{signal:t});for(let k of c)k.addEventListener("click",()=>m(Number(k.dataset.jpy5SizePreset),!0),{signal:t});return v&&(v.value=ui(),v.addEventListener("change",()=>{pi(v.value)},{signal:t})),$?.addEventListener("click",()=>{let k=$.closest("details");k&&(k.open=!1),r?r():e.ownerDocument.querySelector("#tools-button")?.click()||e.ownerDocument.querySelector("#tools-dialog")?.showModal?.()},{signal:t}),S?.addEventListener("click",()=>{let k=S.closest("details");k&&(k.open=!1),s?.()},{signal:t}),m(i,!1),{getSize:()=>i,setSize:(k,E=!0)=>m(k,E),closeMenus:()=>{e.querySelectorAll("details[data-jpy5-disclosure][open]").forEach(k=>{k.open=!1})}}}function xa({host:e,sidebarMount:t,items:a,title:n="目錄",ariaLabel:r="本頁目錄",idPrefix:s="jpy5-toc",signal:i}){if(!e||!Array.isArray(a)||!a.length)return null;let l=e.ownerDocument,b=l.defaultView,c=b.matchMedia("(max-width: 680px)"),v=l.createElement("nav");v.className="jpy5-dir-sidebar",v.setAttribute("aria-label",r),v.innerHTML=`<h2 class="jpy5-dir-title">${o(n)}</h2><div class="jpy5-dir-links"></div>`;let $=v.querySelector(".jpy5-dir-links"),S=l.createElement("button");S.type="button",S.className="jpy5-toc-trigger",S.textContent="目錄",S.setAttribute("aria-haspopup","dialog"),S.setAttribute("aria-controls",`${s}-sheet`),S.setAttribute("aria-expanded","false");let m=l.createElement("dialog");m.id=`${s}-sheet`,m.className="jpy5-toc-sheet",m.setAttribute("aria-labelledby",`${s}-heading`),m.innerHTML=`<div class="jpy5-toc-head">
    <h2 id="${s}-heading">${o(n)}</h2>
    <button type="button" class="jpy5-toc-close" aria-label="關閉${o(n)}">×</button>
  </div>
  <nav class="jpy5-toc-list" aria-label="${o(r)}"></nav>`;let k=m.querySelector(".jpy5-toc-list"),E=[],B=[],te=null,re=null;a.forEach((u,O)=>{if(u.group&&u.group!==re){re=u.group;let F=l.createElement("div");F.className="jpy5-dir-group-label",F.textContent=u.group,$.append(F);let j=l.createElement("div");j.className="jpy5-toc-group-label",j.textContent=u.group,k.append(j)}let Y=u.badge??(Vt[O]||String(O+1)),I=l.createElement("a");I.href=`#${u.targetId}`,I.className="jpy5-dir-link",I.innerHTML=`<span class="jpy5-dir-num">${o(Y)}</span><span class="jpy5-dir-text"${u.lang?` lang="${o(u.lang)}"`:""}>${o(u.label)}</span>${u.meta?`<small class="jpy5-dir-meta">${o(u.meta)}</small>`:""}`,I.addEventListener("click",F=>{F.preventDefault(),oe(O)},{signal:i}),$.append(I),E.push(I);let x=l.createElement("a");x.href=`#${u.targetId}`,x.className="jpy5-toc-item",x.innerHTML=`<span class="jpy5-toc-num">${o(Y)}</span><span class="jpy5-toc-text"${u.lang?` lang="${o(u.lang)}"`:""}>${o(u.label)}</span><span class="jpy5-toc-current">${u.meta?o(u.meta):"目前"}</span>`,x.addEventListener("click",F=>{F.preventDefault(),N(!1),oe(O)},{signal:i}),k.append(x),B.push(x)}),t?t.before(v):e.prepend(v),e.append(S,m);function N(u=!0){m.open&&(m.close(),S.setAttribute("aria-expanded","false"),u&&S.focus({preventScroll:!0}))}function q(){if(m.open)return;ne(),m.showModal?.(),S.setAttribute("aria-expanded","true"),k.querySelector('[aria-current="location"]')?.scrollIntoView({block:"nearest"})}function oe(u){let O=e.querySelector(`#${CSS.escape(a[u].targetId)}`)||l.getElementById(a[u].targetId);if(!O)return;O.focus?.({preventScroll:!0});let Y=b.scrollY+O.getBoundingClientRect().top-16;b.scrollTo({top:Math.max(0,Y),behavior:"auto"}),V(u)}let K=-1;function V(u){if(!(u<0||u>=a.length)){if(E.forEach((O,Y)=>{Y===u?O.setAttribute("aria-current","location"):O.removeAttribute("aria-current")}),B.forEach((O,Y)=>{Y===u?O.setAttribute("aria-current","location"):O.removeAttribute("aria-current")}),!c.matches&&K!==u&&E[u]){let O=v.getBoundingClientRect(),Y=E[u].getBoundingClientRect();(Y.top<O.top||Y.bottom>O.bottom)&&(v.scrollTop+=Y.top-O.top-(O.height-Y.height)/2)}K=u}}function ne(){let u=0;a.forEach((O,Y)=>{let I=e.querySelector(`#${CSS.escape(O.targetId)}`)||l.getElementById(O.targetId);I&&I.getBoundingClientRect().top<=72&&(u=Y)}),b.scrollY+b.innerHeight>=l.documentElement.scrollHeight-4&&(u=a.length-1),V(u)}return S.addEventListener("click",()=>{m.open?N(!0):q()},{signal:i}),m.querySelector(".jpy5-toc-close")?.addEventListener("click",()=>N(!0),{signal:i}),m.addEventListener("click",u=>{u.target===m&&N(!0)},{signal:i}),m.addEventListener("close",()=>{S.setAttribute("aria-expanded","false")},{signal:i}),b.addEventListener("scroll",ne,{passive:!0,signal:i}),b.addEventListener("resize",ne,{passive:!0,signal:i}),b.requestAnimationFrame(ne),{updateActive:ne,closeSheet:N,dispose(){m.open&&m.close(),v.remove(),S.remove(),m.remove()}}}function $r(e,t){let a=e.ownerDocument,n=a.createElement("dialog");n.className="jpy5-reader-preview",n.setAttribute("aria-labelledby","jpy5-preview-title"),n.innerHTML=`<div class="jpy5-preview-head">
    <h2 id="jpy5-preview-title">課文原文</h2>
    <div class="jpy5-preview-actions">
      <button type="button" class="jpy5-preview-furi" data-preview-furigana aria-pressed="true">假名</button>
      <button type="button" class="jpy5-preview-close" data-preview-close aria-label="關閉原文視窗">✕</button>
    </div>
  </div>
  <div class="jpy5-preview-body" data-preview-body lang="ja"></div>`,e.append(n);let r=n.querySelector("[data-preview-body]"),s=n.querySelector("[data-preview-furigana]"),i=n.querySelector("[data-preview-close]"),l=null,b=0;function c($){n.dataset.furigana=$?"show":"hide",s.setAttribute("aria-pressed",String($))}s.addEventListener("click",()=>{c(n.dataset.furigana==="hide")},{signal:t});function v(){n.open&&n.close()}return i.addEventListener("click",v,{signal:t}),n.addEventListener("click",$=>{$.target===n&&v()},{signal:t}),n.addEventListener("close",()=>{let $=a.defaultView;$&&Math.abs($.scrollY-b)>2&&$.scrollTo({top:b,behavior:"instant"}),l?.isConnected&&l.focus({preventScroll:!0}),l=null},{signal:t}),{dialog:n,setFurigana:c,open({paragraphsHtml:$,targetParagraphIndex:S=null,furigana:m=!0,trigger:k=null}={}){b=a.defaultView?.scrollY??0,l=k instanceof HTMLElement?k:a.activeElement instanceof HTMLElement?a.activeElement:null,c(m),r.innerHTML=$||"",r.querySelectorAll("[data-preview-paragraph]").forEach(te=>{let re=S!==null&&Number(te.dataset.previewParagraph)===Number(S);te.classList.toggle("is-evidence-target",re)}),n.open||n.showModal?.();let B=S!==null?r.querySelector(`[data-preview-paragraph="${S}"]`):null;B?B.scrollIntoView({block:"center",behavior:"instant"}):r.scrollTop=0,i.focus({preventScroll:!0})},close:v}}function Ea(e,t,a,n,r=[],{sharedAudio:s,shouldLoopSentence:i,onActiveChange:l}={}){let b=e.ownerDocument,c=s||b.createElement("audio"),v=new AbortController,$={signal:v.signal};s||(c.hidden=!0,c.preload="none",c.src=a,e.append(c));let S=b.createElement("p");S.className="paragraph-audio-status",S.setAttribute("role","status"),e.append(S);let m,k,E=[],B=[];function te(u){u.button.setAttribute("aria-pressed","false"),u.label&&(u.button.textContent=u.compact?"▶ 朗讀":"播放本段",u.button.setAttribute("aria-label",u.label))}function re(){clearTimeout(k);let u=m;return m=void 0,u&&te(u),u&&l?.(null),u}function N(){let u=re();!c.paused&&(u||!s)&&c.pause(),u&&(c.muted=u.muted)}function q(){if(m){if(m.pendingSeek!==null){if(c.readyState>=1){let u=m.pendingSeek;m.pendingSeek=null,m.seekingToTarget=!0;try{c.currentTime=u}catch{}}clearTimeout(k),k=setTimeout(q,25);return}if(m.seekingToTarget){let u=c.currentTime>=m.range.start-1.2&&c.currentTime<=m.range.end+.25;if(!c.seeking&&(u||Date.now()-m.startedAt>1200))m.seekingToTarget=!1,c.muted=m.muted;else{clearTimeout(k),k=setTimeout(q,25);return}}if(!c.seeking&&c.currentTime>=m.range.end-.018){if(!m.label&&i?.()){m.seekingToTarget=!0,m.startedAt=Date.now();try{c.currentTime=m.range.start}catch{}clearTimeout(k),k=setTimeout(q,25);return}N();return}!c.paused&&!c.seeking&&(c.muted=m.muted),clearTimeout(k),k=setTimeout(q,25)}}function oe(u){m===u&&(N(),S.textContent="暫時未能播放原聲，請再試。")}c.addEventListener("pause",()=>{c.paused&&m&&m.pendingSeek===null&&!m.seekingToTarget&&N()},$),c.addEventListener("ended",N,$),c.addEventListener("error",()=>{m&&oe(m)},$),c.addEventListener("timeupdate",()=>{m&&q()},$);let K=()=>{if(m){if(Number.isFinite(c.duration)&&m.range.end>c.duration+.5){oe(m);return}if(m.pendingSeek!==null&&c.readyState>=1){let u=m.pendingSeek;m.pendingSeek=null,m.seekingToTarget=!0,m.startedAt=Date.now();try{c.currentTime=u}catch{}}}};c.addEventListener("loadedmetadata",K,$),c.addEventListener("canplay",K,$),c.addEventListener("seeked",()=>{if(m){if(m.pendingSeek!==null){K();return}if(c.currentTime>=m.range.start-1.2&&c.currentTime<=m.range.end+.25)m.seekingToTarget=!1,c.muted=m.muted;else if(Date.now()-m.startedAt<1200)try{c.currentTime=m.range.start}catch{}else m.seekingToTarget=!1,c.muted=m.muted;q()}},$);function V(u){let{button:O,range:Y}=u;if(m?.button===O&&u.label)return N();m&&te(m),clearTimeout(k);let I={...u,muted:m?.muted??c.muted,pendingSeek:Y.start,seekingToTarget:!0,startedAt:Date.now()};if(m=I,S.textContent="",O.setAttribute("aria-pressed","true"),u.label&&(O.textContent=u.compact?"⏹ 停止":"停止播放",O.setAttribute("aria-label",u.stopLabel)),l?.(u),c.muted=!0,c.error&&c.load(),c.defaultPlaybackRate=n(),c.playbackRate=n(),c.readyState>=1)try{c.currentTime=Y.start,I.pendingSeek=null}catch{}c.play().then(()=>{if(m===I){if(I.pendingSeek!==null&&c.readyState>=1){let x=I.pendingSeek;I.pendingSeek=null,I.seekingToTarget=!0,I.startedAt=Date.now();try{c.currentTime=x}catch{}}q()}}).catch(()=>oe(I))}for(let[u,O]of[...e.querySelectorAll("[data-block-id]")].entries()){let Y=t.find(h=>h.id===O.dataset.blockId);if(!Y)continue;let I=O.querySelector(".reader-block-actions"),x=!!I,F=b.createElement("button");F.className="paragraph-audio-button",F.type="button";let j={button:F,range:Y,compact:x,index:u,label:`播放第 ${u+1} 段原聲`,stopLabel:`停止播放第 ${u+1} 段原聲`};te(j),F.addEventListener("click",()=>V(j),$),I?I.prepend(F):O.append(F),E.push(F)}let ne=new Map(r.map(u=>[u.id,u]));for(let[u,O]of[...e.querySelectorAll("[data-sentence-id]")].entries()){let Y=ne.get(O.dataset.sentenceId);if(!Y)continue;let I=()=>{O.getAttribute("role")==="button"&&V({button:O,range:Y,sentenceIndex:u})};O.addEventListener("click",I,$),O.addEventListener("keydown",x=>{O.getAttribute("role")==="button"&&["Enter"," "].includes(x.key)&&(x.preventDefault(),I())},$),B.push(O)}return{stop:N,release(){let u=re();u&&(c.muted=u.muted)},dispose(){N(),v.abort(),S.remove(),E.forEach(u=>u.remove());for(let u of B)u.removeAttribute("role"),u.removeAttribute("aria-pressed"),u.removeAttribute("tabindex");s||c.remove()},showSentenceControls(u,{keepParagraphs:O=!1}={}){N(),S.textContent="",E.forEach(Y=>{Y.hidden=!O&&u&&B.length>0});for(let Y of B)u?(Y.setAttribute("role","button"),Y.setAttribute("aria-pressed","false"),Y.tabIndex=0):(Y.removeAttribute("role"),Y.removeAttribute("aria-pressed"),Y.removeAttribute("tabindex"))}}}var jr={original:"原文",translation:"繁中翻譯",questions:"閱讀問題",evidence:"原文找答案",vocabulary:"單字練習",exam:"模擬考試",wrong:"錯題重溫"},fi={original:"分段聆聽",evidence:"聽音找答案",wrong:"錯題重溫"},yi={...jr,questions:"課後練習"},xr=new Set(["questions","evidence","vocabulary","exam","wrong"]),bi=xr,mi=/^[ぁ-ゖゝゞー]+$/u,hi=new RegExp("\\p{Script=Han}","u"),lt=e=>typeof e=="string"&&e.trim().length>0,oa=e=>`第 ${e+1} 段`;function wr(e){if(!Array.isArray(e)||!e.length)return null;let t="";for(let a of e)if(typeof a=="string"&&a.length)t+=a;else if(typeof a?.text=="string"&&hi.test(a.text)&&!/\s/u.test(a.text)&&typeof a.reading=="string"&&mi.test(a.reading))t+=a.text;else return null;return t}function Er(e){return e.id===void 0?["source",e.prompt,e.evidence]:["id",e.id]}function Ct(e,t){if(!lt(t)||e?.key!==t||!lt(e.title)||!lt(e.guide)||!Array.isArray(e.paragraphs)||e.paragraphs.length<2||e.paragraphs.length>64||!Array.isArray(e.questions)||e.questions.length<3||e.titleTokens!==void 0&&wr(e.titleTokens)!==e.title)return null;let a=new Set;for(let r of e.paragraphs){if(!lt(r?.ja)||!lt(r.zh)||r.tokens!==void 0&&wr(r.tokens)!==r.ja)return null;if(r.id!==void 0){if(!lt(r.id)||a.has(r.id))return null;a.add(r.id)}}let n=new Set;for(let r of e.questions){if(!lt(r?.prompt)||!Array.isArray(r.choices)||r.choices.length!==3||![...r.choices].every(lt)||new Set(r.choices.map(i=>i.trim())).size!==3||!Number.isInteger(r.answer)||r.answer<0||r.answer>=r.choices.length||!Number.isInteger(r.evidence)||r.evidence<0||r.evidence>=e.paragraphs.length||r.id!==void 0&&!lt(r.id))return null;let s=JSON.stringify(Er(r));if(n.has(s))return null;n.add(s)}return e}function yn(e,t){return e?e.map(a=>typeof a=="string"?o(a):`<ruby>${o(a.text)}<rt>${o(a.reading)}</rt></ruby>`).join(""):o(t)}function vi(e,t,a,n,r){let i=`jp-study-reading-practice-v1:${lt(t)?`account:${encodeURIComponent(t)}`:"guest"}:${encodeURIComponent(a)}:${n?"listening":"reading"}${r?":official":""}`,l=new Map;return{read(b){if(l.has(b))return l.get(b);try{return JSON.parse(e?.getItem(`${i}:${b}`)??"null")}catch{return null}},write(b,c){try{if(!e){l.set(b,c);return}e.setItem(`${i}:${b}`,JSON.stringify(c)),l.delete(b)}catch{l.set(b,c)}}}}function ki(e){let t=new Map,a=e.paragraphs.map((n,r)=>({label:oa(r),value:n.id||JSON.stringify([n.ja,e.paragraphs.slice(0,r).filter(s=>s.ja===n.ja).length])}));for(let n of["questions","evidence"])for(let r of e.questions){let s=JSON.stringify([n,...Er(r)]),i=n==="evidence"?a:r.choices.map(b=>({label:b,value:b})),l=i[n==="evidence"?r.evidence:r.answer];t.set(s,{id:s,kind:n,question:r,options:i,correct:l})}return t}function $i(e,t,a){if(!Array.isArray(e?.steps))return null;let n=[...new Set(e.steps.filter(l=>a.has(l)))];if(!n.length)return null;let r={};for(let l of n){let b=e.answers?.[l];t.get(l).options.some(c=>c.value===b)&&(r[l]=b)}let s=n.find(l=>!Object.hasOwn(r,l)),i=n.includes(e.current)?e.current:s??n.at(-1);return s&&n.indexOf(s)<n.indexOf(i)&&(i=s),{steps:n,answers:r,current:i,complete:!s&&e.complete===!0}}function Sr(e,t){if(!Array.isArray(t))return[];let a=t.filter(r=>(lt(r?.kanji)||lt(r?.kana))&&lt(r.meaningZh)),n=a.filter(r=>[r.kanji,r.kana].some(s=>lt(s)&&e.paragraphs.some(i=>i.ja.includes(s))));return n.length?n:a}function Mt(e,t,a={}){if(!Ct(t,t?.key))return null;let{vocabulary:n=[],accountId:r,listening:s=!1,official:i=!1,jpy5Pilot:l=!1,onOpenSourcePreview:b,speak:c,onModeChange:v}=a,$=a.embedded&&i&&!s,S=s?fi:l?yi:jr,m=ki(t),k=s?[]:Sr(t,n),E=e.ownerDocument.createElement("section"),B=new AbortController,te={signal:B.signal};E.className="reading-practice",E.dataset.readingPractice=t.key,E.dataset.practiceActivity=s?"listening":"reading",E.toggleAttribute("data-practice-embedded",$),E.toggleAttribute("data-jpy5-embedded",!!($&&l));let re=i?"課本原文 · App 譯文及練習":s?"App 原創閱讀 · 合成朗讀聆聽練習":"App 原創閱讀";E.setAttribute("aria-label",re);let N=a.storage;if(N===void 0)try{N=e.ownerDocument.defaultView?.localStorage}catch{}let q=vi(N,r,t.key,s,i),oe=a.furigana??q.read("furigana")!==!1;E.dataset.furigana=oe?"show":"hide";let K=new Set([...m.values()].filter(y=>!s||y.kind==="evidence").map(y=>y.id)),V=l?bi:xr,ne=y=>Object.hasOwn(S,y)&&(!$||V.has(y)),u=ne(a.mode)?a.mode:$?"questions":"original",O=0,Y=!s,I=0,x=!1,F,j,h=`<div class="rp-modes" role="group" aria-label="${s?"聆聽練習模式":"閱讀練習模式"}">
    ${Object.entries(S).filter(([y])=>ne(y)).map(([y,A])=>`<button type="button" data-practice-mode="${y}" aria-pressed="false">${A}</button>`).join("")}
  </div>`;E.innerHTML=`${$?h:`<header class="rp-header">
    <p class="rp-origin">${re}</p>
    <h3 data-practice-title></h3>
    <p class="rp-guide">${o(t.guide)}</p>
  </header>
  <div class="rp-toolbar">
    ${h}
    <label class="rp-toggle"><input type="checkbox" data-furigana-toggle${oe?" checked":""}> 顯示平假名</label>
  </div>`}
  <div class="rp-workspace" data-practice-workspace></div>
  <p class="rp-speech-status" role="status"></p>`,e.replaceChildren(E);let D=E.querySelector("[data-practice-title]"),L=E.querySelector(".rp-modes"),Se=E.querySelector("[data-practice-workspace]"),ie=E.querySelector(".rp-speech-status");function fe(){F?.(),F=void 0,ie.textContent=""}function ae(){if(fe(),typeof c=="function")try{let y=c(t.paragraphs[O].ja);if(y===!1){ie.textContent="這個瀏覽器暫時未能合成朗讀。";return}F=typeof y=="function"?y:()=>e.ownerDocument.defaultView?.speechSynthesis?.cancel(),ie.textContent=`已要求合成朗讀${oa(O)}。`}catch{ie.textContent="目前未能合成朗讀，請重試。"}}function Ie(){let y=q.read("mistakes");return new Set(Array.isArray(y)?y.filter(A=>K.has(A)):[])}function he(y){let A=Ie();for(let H of y)j.answers[H]===m.get(H).correct.value?A.delete(H):A.add(H);q.write("mistakes",[...A])}function Ne(){let y=u==="wrong"?Ie():null,A=u==="exam"?"questions":u,H=[...m.values()].filter(pe=>y?y.has(pe.id):pe.kind===A).map(pe=>pe.id);return H.length?{steps:H,answers:{},current:H[0],complete:!1}:null}function le(){q.write(u,j)}function ee({translation:y=!1,withPlayback:A=!1,evidenceTask:H,answered:pe}={}){return`<ol class="rp-paragraphs">${t.paragraphs.map((ke,ce)=>{let xe=oa(ce),Ee=yn(ke.tokens,ke.ja);if(H){let Z=pe&&ce===H.question.evidence,J=pe&&!Z&&j.answers[H.id]===H.options[ce].value;return`<li><button type="button" class="rp-evidence-option" data-practice-answer-option="${ce}"${pe?' aria-disabled="true"':""}${Z?" data-correct":""}${J?" data-incorrect":""}>
          <span class="rp-paragraph-label">${xe}${Z?" · 正確段落":J?" · 你選的段落":""}</span>
          <span lang="ja">${Ee}</span>
        </button></li>`}return`<li${!s&&!i?` data-reading-position="practice-p${ce+1}"`:""}${A?` data-practice-paragraph="${ce}"${ce===O?" data-selected":""}`:""}>
        <span class="rp-paragraph-label">${xe}</span>
        ${y?`<p lang="zh-Hant">${o(ke.zh)}</p>`:""}
        ${!y||a.bilingualTranslation?`<p lang="ja">${Ee}</p>`:""}
      </li>`}).join("")}</ol>`}function Te(){return'<button type="button" class="rp-jump" data-practice-action="show-task">返回練習</button>'}function Le(y=null){return`<button type="button" class="rp-jump" data-practice-action="show-source"${Number.isInteger(y)?` data-evidence-paragraph="${y}"`:""}>查看原文</button>`}function qe(y,A,H){return l&&$&&!A?`<div class="rp-assessment rp-assessment-compact">${y}</div>`:`<div class="rp-assessment">
      ${y}
      <section class="rp-panel rp-source">
        <div class="rp-panel-heading"><h4 tabindex="-1">${l&&A?"點擊答案所在的段落":"原文"}</h4>${b?"":Te()}</div>
        ${ee({evidenceTask:A,answered:H})}
        ${b?"":`<div class="rp-source-end">${Te()}</div>`}
      </section>
    </div>`}function W(){return`<div class="rp-playback">
      <label>朗讀段落 <select data-practice-select>${t.paragraphs.map((y,A)=>`<option value="${A}"${O===A?" selected":""}>${oa(A)}</option>`).join("")}</select></label>
      <button type="button" class="rp-primary" data-practice-action="play"${typeof c=="function"?"":" disabled"}>合成朗讀</button>
      <button type="button" data-practice-action="stop"${typeof c=="function"?"":" disabled"}>停止朗讀</button>
      ${s?Ce():""}
    </div>`}function Ce(){return`<button type="button" data-practice-action="transcript" aria-expanded="${Y}">${Y?"隱藏原文":"顯示原文"}</button>`}function be(){return`<section class="rp-panel">
      <h4 tabindex="-1">${S[u]}</h4>
      ${u==="translation"?ee({translation:!0}):`${i||a.hideSpeech?"":W()}
        ${Y?ee({withPlayback:!0}):'<p class="rp-muted">選擇一段聆聽，可以隨時顯示原文核對。</p>'}`}
    </section>`}function Me(){let y=k[I];return`<section class="rp-panel">
      <div class="rp-panel-heading"><h4 tabindex="-1">單字練習</h4>${$?Le():""}</div>
      ${y?`
        <p class="rp-muted" aria-live="polite">第 ${I+1} 張，共 ${k.length} 張</p>
        <button type="button" class="rp-flashcard" data-practice-action="flip" aria-pressed="${x}">
          <b lang="ja">${o(y.kanji||y.kana)}</b>
          ${x&&y.kanji&&y.kana&&y.kana!==y.kanji?`<span lang="ja">${o(y.kana)}</span>`:""}
          ${x?`<span>${o(y.meaningZh)}</span>`:""}
          <small>${x?"翻回單字":"翻卡顯示意思"}</small>
        </button>
        <div class="rp-actions">
          <button type="button" data-practice-action="card-previous"${I===0?" disabled":""}>上一張</button>
          <button type="button" data-practice-action="card-next"${I+1===k.length?" disabled":""}>下一張</button>
        </div>`:'<p class="rp-muted">這課暫時未有單字可供練習。</p>'}
    </section>`}function Re(y){let A=y.question.evidence,H=t.paragraphs[A];return`<figure class="rp-evidence"><figcaption>依據 · ${oa(A)}</figcaption>
      ${Y?`<blockquote><p lang="ja">${yn(H.tokens,H.ja)}</p>${s||$?"":`<p>${o(H.zh)}</p>`}</blockquote>`:""}
    </figure>`}function p(){let y=j.steps.filter(A=>j.answers[A]===m.get(A).correct.value).length;return`<section class="rp-panel">
      <div class="rp-panel-heading"><h4 tabindex="-1">${S[u]}結果</h4>${$?Le():""}</div>
      <p class="rp-score">答對 <strong>${y}</strong> / ${j.steps.length} 題</p>
      <div class="rp-actions">
        <button type="button" class="rp-primary" data-practice-action="restart"${u==="wrong"&&!Ie().size?" disabled":""}>${u==="wrong"?"再練未答對的題目":"再做一次"}</button>
        ${u!=="wrong"&&Ie().size?'<button type="button" data-practice-action="wrong">重溫錯題</button>':""}
        ${s?Ce():""}
      </div>
      <ol class="rp-results">${j.steps.map(A=>{let H=m.get(A),pe=j.answers[A]===H.correct.value,ke=H.options.find(ce=>ce.value===j.answers[A]);return`<li><details><summary>${pe?"答對":"答錯"} · ${o(H.question.prompt)}</summary>
          ${pe?"":`<p>你的答案 · ${o(ke?.label)}</p>`}
          <p>正確答案 · ${o(H.correct.label)}</p>${$&&H.kind==="evidence"?`<p>${o(H.question.choices[H.question.answer])}</p>`:""}${Re(H)}</details></li>`}).join("")}</ol>
    </section>`}function f(){if(!j||j.complete){let Z=j?p():`<section class="rp-panel">
        <div class="rp-panel-heading"><h4 tabindex="-1">${S[u]}</h4>${$?Le():""}</div>
        ${u==="exam"?`<p>共 ${t.questions.length} 題，完成後查看答案和原文依據。</p><button type="button" class="rp-primary" data-practice-action="restart">開始模擬考試</button>`:'<p class="rp-muted">暫時未有錯題。完成練習後，可以在這裏重做答錯的題目。</p>'}
      </section>`;return $?qe(Z):Z}let y=m.get(j.current),A=j.steps.indexOf(y.id),H=Object.hasOwn(j.answers,y.id)&&u!=="exam",pe=j.answers[y.id]===y.correct.value,ke=y.kind==="evidence"?s?"聽完各段後，選出有答案的一段。":"從原文選出有答案的一段。":"",ce=$&&y.kind==="evidence",xe=`<section class="rp-panel rp-question">
      <div class="rp-panel-heading"><h4 tabindex="-1">${S[u]}</h4>${$?Le(H?y.question.evidence:null):""}</div>
      <p class="rp-muted">第 ${A+1} 題，共 ${j.steps.length} 題</p>
      ${ce?`<p class="rp-paragraph-prompt">${o(y.question.prompt)}</p>`:""}
      ${ke?`<p class="rp-muted">${ke}</p>`:""}
      ${ce?"":`<form data-practice-answer>
        <fieldset${H?" disabled":""}>
          <legend>${o(y.question.prompt)}</legend>
          ${y.options.map((Z,J)=>`<label class="rp-choice"${H&&Z.value===y.correct.value?" data-correct":""}>
            <input type="radio" required name="answer" value="${J}"${H&&j.answers[y.id]===Z.value?" checked":""}>
            <span>${o(Z.label)}</span></label>`).join("")}
        </fieldset>
        ${H?"":`<button type="submit" class="rp-primary">${u==="exam"&&A+1===j.steps.length?"交卷":"確定答案"}</button>`}
      </form>`}
      ${H?`<div class="rp-feedback" data-correct="${pe}"><h5 tabindex="-1">${pe?"答對了":"答錯了"} · ${o(y.correct.label)}</h5>
        ${ce?`<p>${o(y.question.choices[y.question.answer])}</p>`:Re(y)}
        <div class="rp-actions"><button type="button" class="rp-primary" data-practice-action="next">${A+1===j.steps.length?"查看結果":"下一題"}</button>
        ${ce?'<button type="button" data-practice-action="show-evidence">查看正確段落</button>':""}</div></div>`:""}
    </section>`;if($)return qe(xe,ce?y:void 0,H);let Ee=s?`<section class="rp-panel rp-source"><h4>聆聽原文</h4>${W()}${Y?ee({withPlayback:!0}):""}</section>`:`<details class="rp-panel rp-source"${u==="evidence"||u==="exam"||y.kind==="evidence"?" open":""}>
        <summary>查看原文</summary>${ee()}</details>`;return`<div class="rp-assessment">${s?Ee+xe:xe+Ee}</div>`}function w(){if(!$)return;let y=e.ownerDocument.defaultView;function A(){if(L.scrollWidth<=L.clientWidth)return;let H=L.querySelector('[aria-pressed="true"]'),pe=L.getBoundingClientRect(),ke=H.getBoundingClientRect(),ce=Number.parseFloat(y.getComputedStyle(L).paddingInlineStart);ke.left<pe.left+ce?L.scrollLeft+=Math.floor(ke.left-pe.left-ce):ke.right>pe.right-ce&&(L.scrollLeft+=Math.ceil(ke.right-pe.right+ce))}L.clientWidth?A():y.requestAnimationFrame(A)}function P(y){E.dataset.practiceActiveMode=u,D&&(D.lang=Y?"ja":"",D.innerHTML=Y?yn(t.titleTokens,t.title):"聆聽練習");for(let A of L.querySelectorAll("[data-practice-mode]"))A.setAttribute("aria-pressed",String(A.dataset.practiceMode===u));u==="original"||u==="translation"?Se.innerHTML=be():u==="vocabulary"?Se.innerHTML=$?qe(Me()):Me():Se.innerHTML=f(),y&&Se.querySelector(y)?.focus()}function U(y,A){if(!ne(y))return;let H=u!==y;if(fe(),u=y,["questions","evidence","exam","wrong"].includes(u)){let pe=u==="exam"?"questions":u,ke=u==="wrong"?K:new Set([...m.values()].filter(ce=>ce.kind===pe).map(ce=>ce.id));if(j=$i(q.read(u),m,ke),!j&&u!=="exam"&&(j=Ne()),u==="exam"&&j){let ce=j.steps.find(xe=>!Object.hasOwn(j.answers,xe));ce?j.current=ce:j.complete=!0}if(u==="wrong"&&j?.complete){let ce=Ie();ce.size&&!j.steps.some(xe=>ce.has(xe))&&(j=Ne())}}P(A),w(),H&&v?.(u)}function ue(){let y=u==="exam"?j.steps.find(A=>!Object.hasOwn(j.answers,A)):j.steps[j.steps.indexOf(j.current)+1];y?j.current=y:j.complete=!0,le(),P("h4[tabindex]")}function $e(y){if(!j||j.complete)return;let A=m.get(j.current),H=A.options[y];!H||Object.hasOwn(j.answers,A.id)||(j.answers[A.id]=H.value,u==="exam"?(j.steps.every(pe=>Object.hasOwn(j.answers,pe))&&he(j.steps),ue()):(he([A.id]),le(),P("h5")))}return E.addEventListener("change",y=>{if(y.target.matches("[data-furigana-toggle]"))E.dataset.furigana=y.target.checked?"show":"hide",q.write("furigana",y.target.checked);else if(y.target.matches("[data-practice-select]")){fe(),O=Number(y.target.value);for(let A of E.querySelectorAll("[data-practice-paragraph]"))A.toggleAttribute("data-selected",Number(A.dataset.practiceParagraph)===O)}},te),E.addEventListener("click",y=>{let A=y.target.closest("button");A?.hasAttribute("data-practice-answer-option")&&A.getAttribute("aria-disabled")!=="true"&&$e(Number(A.dataset.practiceAnswerOption));let H=A?.dataset.practiceMode;H&&H!==u&&U(H,$?void 0:"h4[tabindex]");let pe=A?.dataset.practiceAction;if(pe==="play"&&ae(),pe==="stop"&&fe(),pe==="transcript"){let ce=Se.querySelector("input:checked:not(:disabled)")?.value,xe=[...Se.querySelectorAll(".rp-results details")].map(Ee=>Ee.open);Y=!Y,P('[data-practice-action="transcript"]');for(let Ee of Se.querySelectorAll('input[type="radio"]:not(:disabled)'))Ee.checked=Ee.value===ce;Se.querySelectorAll(".rp-results details").forEach((Ee,Z)=>{Ee.open=xe[Z]})}if(pe==="flip"&&(x=!x,P('[data-practice-action="flip"]')),(pe==="card-previous"||pe==="card-next")&&(I+=pe==="card-next"?1:-1,x=!1,P('[data-practice-action="flip"]')),pe==="wrong"&&U("wrong","h4[tabindex]"),pe==="restart"&&(j=Ne(),le(),P("h4[tabindex]")),pe==="next"&&ue(),b&&(pe==="show-source"||pe==="show-evidence")){let ce=j&&!j.complete?m.get(j.current):null,xe=A?.hasAttribute("data-evidence-paragraph")?Number(A.dataset.evidenceParagraph):null,Ee=pe==="show-evidence"&&ce?ce.question.evidence:xe;b({targetParagraphIndex:Ee,trigger:A});return}let ke={"show-source":".rp-source h4","show-task":".rp-assessment > :first-child h4","show-evidence":".rp-evidence-option[data-correct]"}[pe];if(ke){let ce=Se.querySelector(ke);ce?.focus({preventScroll:!0}),ce?.scrollIntoView({block:"start"})}},te),E.addEventListener("submit",y=>{if(!y.target.matches("[data-practice-answer]"))return;y.preventDefault();let A=y.target.querySelector("input:checked");A&&$e(Number(A.value))},te),U(u),{stop:fe,dispose(){fe(),B.abort(),E.remove()},openMode:y=>{y===u?w():U(y)},setFurigana:y=>{E.dataset.furigana=y?"show":"hide"},setVocabulary(y){s||(k=Sr(t,y),I=0,x=!1,u==="vocabulary"&&P())}}}function Aa(e,t,a){if(!e)return"";let[,n,r]=/^y(\d)-intermediate-1-l(\d{2})$/.exec(e);return`<a href="${we(e,"reading")}">${t}<small>第 ${n} 學年 · ${o(a)} · 第 ${Number(r)} 課</small></a>`}function Ar({title:e,titleTokens:t}){return t?.length?t.map(a=>typeof a=="string"?o(a):`<ruby>${o(a.text)}<rt>${o(jt(a.reading))}</rt></ruby>`).join(""):o(e)}function Tr(e,t,a){let n=e.querySelector("#intermediate-reader-entry");if(n?.dataset.lessonKey===t.key)return n.dataset.view=a,n;n&&Ta(n);let{key:r,year:s,course:i,lesson:l,title:b,pages:c,recording:v,previousKey:$,nextKey:S}=t,m=It(r),k=e.ownerDocument.createElement("section");return k.id="intermediate-reader-entry",k.dataset.lessonKey=r,k.dataset.view=a,k.dataset.readerModeState="original",k.dataset.companionTab="practice",m?(k.dataset.jpy5Pilot="true",k.className="jpy5-pilot-shell",k.innerHTML=`${Zt(t,"reading")}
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
        <h1 class="official-reader-title" lang="ja" tabindex="-1">${Ar(t)}</h1>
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
      <p>大家的日本語 ${o(i)}，第 ${l} 課，印刷第 ${c.map(E=>E.printedPage).join("、")} 頁。${v?.url?"課本原聲由天天日文提供。":""}</p>
      <div data-intermediate-source></div>
    </details>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${Aa($,"← 上一課",i)}${Aa(S,"下一課 →",i)}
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
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">${ja}<span>句</span></button>
    </div>
    <p data-audio-status role="status"></p>
  </div>`,e.querySelector("#lesson-route-content").before(k),k):(k.innerHTML=`<header class="intermediate-header" data-reader-only>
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
            ${pt.map(E=>`<a href="${we(E.key,"reading")}"${E.key===r?' aria-current="page"':""}>
              <span>第 ${E.lesson} 課 · ${o(E.title)}</span>${E.key===r?"<small>目前</small>":""}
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
      ${Object.entries(We).map(([E,B])=>`<a href="${we(r,E)}"${E==="reading"?' aria-current="page"':""}>${B}</a>`).join("")}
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
        <h1 class="official-reader-title" lang="ja" tabindex="-1">${Ar(t)}</h1>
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
        <p>大家的日本語 ${o(i)}，第 ${l} 課，印刷第 ${c.map(E=>E.printedPage).join("、")} 頁。${v?.url?"課本原聲由天天日文提供。":""}</p>
        <div data-intermediate-source></div>
      </details>
      <nav class="lesson-neighbours" aria-label="按教材次序轉課">
        ${Aa($,"← 上一課",i)}${Aa(S,"下一課 →",i)}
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
  </div>`,e.querySelector("#lesson-route-content").before(k),k)}function Lr(e,t,a="metadata"){let n=e.querySelector("#intermediate-audio-entry"),r=n.querySelector("[data-audio-status]"),s=n.querySelector("audio");return s||(s=n.ownerDocument.createElement("audio"),s.controls=!0,s.setAttribute("aria-label","課本原聲"),s.textContent="此瀏覽器未支援音訊播放。",s.onerror=()=>{r.textContent="暫時播唔到原聲，請檢查連線後重試。"},s.onplaying=()=>{r.textContent=""},n.querySelector(".intermediate-player").append(s)),s.preload=a,t&&s.getAttribute("src")!==t&&(r.textContent="",s.setAttribute("src",t)),s}function Ta(e){let t=e.querySelector("audio");t&&(t.pause(),t.onerror=null,t.onplaying=null,t.removeAttribute("src"),t.load()),e.remove()}async function Ir(e,t){let a=new AbortController,n=()=>a.abort();t?.aborted&&n(),t?.addEventListener("abort",n,{once:!0});let r=setTimeout(n,12e3);try{let s=await fetch(e,{cache:"no-cache",mode:"cors",credentials:"omit",signal:a.signal});return s.ok?await s.json():null}finally{clearTimeout(r),t?.removeEventListener("abort",n)}}var wi=new Set(["questions","wrong"]),Si=new Set(["questions","wrong","evidence","vocabulary","exam"]),qr="jp-study-intermediate-reader-text-size-v1",Cr="jp-study-intermediate-reader-shadowing-v1";function Mr(e,t){try{return localStorage.getItem(e)??localStorage.getItem(t)}catch{return null}}function bn(e,t,a){if(!e?.translations||!Array.isArray(e.questions))return null;let n=t.flatMap(({study:r,blocks:s})=>s.map((i,l)=>{let b=r?.blocks[l],c=i.speaker?`${i.speaker}：`:"",v=b?[...c?[...b.speakerTokens||[i.speaker],"："]:[],...b.sentences.flatMap($=>$.tokens)].map($=>typeof $=="string"?$:{...$,reading:jt($.reading)}):void 0;return{id:i.id,ja:c+i.text,zh:e.translations[i.id],tokens:v}}));return Ct({key:a.key,title:e.title,titleTokens:e.titleTokens,guide:e.guide,paragraphs:n,questions:e.questions.map((r,s)=>({...r,id:`textbook-reading-${s+1}`,evidence:n.findIndex(i=>i.id===r.evidence)}))},a.key)}function ji(e,t){if(e?.version!==1)return null;let a=Array.isArray(e.pages)?e.pages:[e];if(a.length!==t.pages.length)return null;let n=[];for(let[r,s]of t.pages.entries()){let i=a[r],l=Nt(i?.reader,s);if(!l)return null;let b=Yt(i.study,s,l);n.push({...s,blocks:l,study:b})}return{pages:n,activities:e}}function xi(e,t,a,n){let r=d=>e.querySelector(d),s=r("#intermediate-audio-entry"),i=r(".reader-body"),l=r("[data-intermediate-practice]"),b=r(".intermediate-reader-status"),c=r("[data-reader-retry]"),v=r("[data-reader-sign-in]"),$=r("[data-reader-display]"),S=r("[data-reader-display-group]"),m=r("[data-reader-display-settings]"),k=r("[data-reader-theme]"),E=r("[data-lesson-picker]"),B=r("[data-lesson-picker-group]"),te=r("[data-lesson-picker-menu]"),re=r("[data-reader-translation]"),N=r("[data-reader-furigana]"),q=r("[data-reader-sentences]"),oe=[...e.querySelectorAll("[data-reader-mode]")],K=[...e.querySelectorAll("[data-companion-tab]")],V=r("[data-intermediate-bilingual]"),ne=r("[data-reader-next-cta]"),u=r("[data-reader-go-practice]"),O=r("[data-dock-play]"),Y=r("[data-dock-label]"),I=r("[data-dock-time]"),x=r("[data-dock-track]"),F=r("[data-dock-fill]"),j=r("[data-dock-speed]"),h=r("[data-dock-loop]"),D=r("[data-intermediate-controls]"),L=r(".intermediate-content"),Se=r("[data-reader-smaller]"),ie=r("[data-reader-larger]"),fe=It(t.key),ae=r("[data-reader-more]"),Ie=[...e.querySelectorAll("[data-jpy5-practice-mode]")],he=window.matchMedia("(min-width: 960px)"),Ne=new AbortController,le=(d,M,X)=>d?.addEventListener(M,X,{signal:Ne.signal}),ee=!a.local&&!t.publicReader,Te=Vt,Le=[.25,.5,.75,1,1.25,1.5,1.75,2],qe=a.getAccountId(),W,Ce=!1,be,Me,Re=[],p=new Set,f=!1,w="practice",P,U,ue,$e,y,A="original",H,pe="questions",ke=0,ce=!1,xe=!1,Ee,Z=Mr(Cr,"jp-study-lesson5-shadowing-v1")!=="off",J=Number(Mr(qr,"jp-study-lesson5-text-size-v1")),ye=J>=.95&&J<=1.9?J:1.15,De=fe?$r(e,Ne.signal):null,C=fe?qt(e,{signal:Ne.signal,initialSize:ye,onSizeChange:d=>{ye=d}}):null;function _(){return W?.paragraphs?.length?W.paragraphs.map((d,M)=>{let X=Array.isArray(d.tokens)?d.tokens.map(ge=>typeof ge=="string"?o(ge):`<ruby>${o(ge.text)}<rt>${o(ge.reading)}</rt></ruby>`).join(""):o(d.ja);return`<article class="jpy5-preview-paragraph" data-preview-paragraph="${M}">
        <span class="jpy5-preview-num">${Te[M]||`第 ${M+1} 段`}</span>
        <p lang="ja">${X}</p>
      </article>`}).join(""):""}function z(){if(fe){for(let d of Ie)d.setAttribute("aria-pressed",String(d.dataset.jpy5PracticeMode===pe));ae&&ae.classList.toggle("is-active",A==="practice")}}function T(d){if(!Number.isFinite(d)||d<0)return"0:00";let M=Math.floor(d/60),X=Math.floor(d%60).toString().padStart(2,"0");return`${M}:${X}`}function de(d){if(!d)return;let M=Number.isFinite(d.duration)&&d.duration>0?d.duration:t.recording?.duration||0,X=Number.isFinite(d.currentTime)?d.currentTime:0,ge=M>0?Math.min(100,Math.max(0,X/M*100)):0;if(O&&(O.textContent=d.paused?"▶":"⏸"),I&&(I.textContent=`${T(X)} / ${T(M)}`),F&&(F.style.width=`${ge}%`),x&&x.setAttribute("aria-valuenow",String(Math.round(ge))),j){let je=Number(d.playbackRate||1);Le.includes(je)&&(j.value=String(je))}}function se(){if(!k)return;let d=document.documentElement.dataset.theme==="dark";k.textContent=d?"切換紙張模式":"切換夜間模式"}function Pe(){return t.recording?.url?(U??(U=(async()=>{let d=a.local&&await a.getAudio(t,Ne.signal).catch(()=>null);if(Ne.signal.aborted)return null;let M=d?.source,X=M||t.recording.url,ge=Lr(e,X,a.local&&!M?"none":"metadata");a.applyRate(s,ge),P=ge;for(let je of["play","pause","ended","timeupdate","loadedmetadata","ratechange"])le(ge,je,()=>de(ge));return de(ge),{audio:ge,matchesRecording:!M||!!d?.matchesRecording}})().catch(()=>null)),U):null}function ve(d){$?.setAttribute("aria-expanded",String(d)),m&&(m.hidden=!d),d&&se()}function Fe(d){E?.setAttribute("aria-expanded",String(d)),te&&(te.hidden=!d)}function Ye(){W&&(be?be.openMode(pe):be=Mt(l,W,{official:!0,embedded:!0,jpy5Pilot:fe,mode:pe,vocabulary:a.getVocabulary(t.key),accountId:qe,furigana:N.getAttribute("aria-pressed")==="true",onOpenSourcePreview:fe?({targetParagraphIndex:d,trigger:M})=>{De?.open({paragraphsHtml:_(),targetParagraphIndex:d,furigana:N.getAttribute("aria-pressed")==="true",trigger:M})}:void 0,onModeChange:d=>{pe=d,z()}}),z())}function Qe(d){w=d==="bilingual"?"bilingual":"practice",e.dataset.companionTab=w;for(let je of K)je.setAttribute("aria-selected",String(je.dataset.companionTab===w));let M=he.matches,X=Ce&&!!W&&(M?w==="practice":A==="practice"),ge=Ce&&M&&w==="bilingual";l.hidden=!X,V&&(V.hidden=!ge),X&&Ye()}function Ve(d){let M=d==="practice"&&!!W,X=he.matches;A=M?"practice":"original",e.dataset.readerModeState=A,i.hidden=!Ce||!X&&M,ne&&(ne.hidden=!Ce||!W||X||M);for(let ge of oe)ge.setAttribute("aria-pressed",String(ge.dataset.readerMode===A));$&&($.disabled=!Ce),z(),!M&&!X&&be?.stop(),M&&!X&&(Me?.stop(),w="practice"),Qe(w)}function G(){re.setAttribute("aria-pressed",String(ce&&!re.disabled));for(let d of Re){let M=ce||p.has(d.blockId);d.line.hidden=!M,d.peekBtn&&d.peekBtn.setAttribute("aria-pressed",String(M))}}function He(d){ce=d,d||p.clear(),G()}function Oe(){let d=D.getBoundingClientRect().bottom,M=[...i.querySelectorAll(".reader-block > p:not(.reader-translation)")].find(ge=>ge.getBoundingClientRect().bottom>d),X=M?.getBoundingClientRect().top;if(He(!ce),M){let ge=M.getBoundingClientRect().top-X;ge&&window.scrollBy({top:ge,behavior:"instant"})}}function Ae(d){if(fe){C?.setSize(ye+d,!!d);return}if(ye=Math.min(1.9,Math.max(.95,Math.round((ye+d)*100)/100)),e.style.setProperty("--intermediate-text-size",`${ye}rem`),Se.disabled=ye<=.95,ie.disabled=ye>=1.9,d)try{localStorage.setItem(qr,String(ye))}catch{}}function Xe(d){if(ve(!1),C?.closeMenus(),d===A)return;if(fe&&!he.matches){A==="original"&&d==="practice"&&(ke=window.scrollY),Ve(d),d==="original"?window.scrollTo({top:ke,behavior:"instant"}):L.getBoundingClientRect().top<0&&L.scrollIntoView({block:"start"});return}let M=L.getBoundingClientRect().top<D.getBoundingClientRect().bottom-1;Ve(d),M&&L.scrollIntoView({block:"start"})}function st({pages:d,activities:M},X){let ge=d.flatMap(_e=>_e.blocks);W=bn(M,d,t);let je=d.some(_e=>_e.study)||!!r(".official-reader-title rt");if(je){let _e=d.flatMap(et=>et.study?.blocks||et.blocks);Sa(e,{blocks:_e},{toggle:N,signal:X,onFuriganaChange:et=>{be?.setFurigana(et),De?.setFurigana(et)}})}else wa(e,ge);let Ue=[...i.querySelectorAll("[data-block-id]")],Ze=0;for(let _e of d)Ue[Ze].dataset.readingPosition=`p-${_e.page}`,Ze+=_e.blocks.length;if(p.clear(),Re=Ue.flatMap((_e,et)=>{let Ge=_e.dataset.blockId,ft=document.createElement("div");ft.className="reader-block-head";let aa=document.createElement("span");aa.className="reader-block-badge",aa.textContent=Te[et]||`第 ${et+1} 段`;let Ja=document.createElement("div");Ja.className="reader-block-actions",ft.append(aa,Ja),_e.prepend(ft);let va=M?.translations?.[Ge];if(typeof va!="string"||!va.trim())return[];let Tt=document.createElement("button");Tt.type="button",Tt.className="paragraph-peek-button",Tt.textContent="譯",Tt.setAttribute("aria-pressed","false"),Tt.setAttribute("aria-label",`顯示或隱藏第 ${et+1} 段繁中翻譯`),le(Tt,"click",()=>{if(ce){ce=!1;for(let nr of Re)nr.blockId!==Ge&&p.add(nr.blockId)}else p.has(Ge)?p.delete(Ge):p.add(Ge);G()}),Ja.append(Tt);let na=document.createElement("p");return na.className="reader-translation",na.lang="zh-Hant",na.textContent=va,_e.append(na),[{blockId:Ge,index:et,text:va,line:na,peekBtn:Tt}]}),V)if(V.replaceChildren(),Re.length)for(let _e of Re){let et=document.createElement("article");et.className="bilingual-card";let Ge=document.createElement("h3");Ge.textContent=`第 ${Te[_e.index]||_e.index+1} 段翻譯`;let ft=document.createElement("p");ft.lang="zh-Hant",ft.textContent=_e.text,et.append(Ge,ft),V.append(et)}else{let _e=document.createElement("p");_e.className="bilingual-empty",_e.textContent="本課暫未提供逐段繁體中文翻譯。",V.append(_e)}Ce=!0;for(let _e of oe)_e.disabled=_e.dataset.readerMode==="practice"&&!W;re.disabled=!Re.length,N.disabled=!je,Ae(0),He(ce),Ve(H?"practice":A),b.textContent="",c.hidden=!0}async function tt(d,M){let X=t.recording?.paragraphAudio,ge=d.flatMap(Ge=>Ge.blocks),je=d.every(Ge=>Ge.study)&&{blocks:d.flatMap(Ge=>Ge.study.blocks)},Ue=d.flatMap(Ge=>Ge.ranges||[]),[Ze,_e,et]=await Promise.all([Pe(),X?pn(ge,X.ranges,X.textHash).catch(()=>[]):[],X&&je?vr(X,je).catch(()=>[]):[]]);M.aborted||!Ze?.matchesRecording||!_e.length&&!et.length&&!Ue.length||(Me=Ea(i,_e.length?_e:Ue,"",a.getRate,et,{sharedAudio:Ze.audio,shouldLoopSentence:()=>f,onActiveChange:Ge=>{if(!Y)return;let ft=fe?"課本原聲":"課本原聲 · 點擊句子或播放全文";Ge?Ge.label?Y.textContent=`正在朗讀第 ${Te[Ge.index]||Ge.index+1} 段`:Y.textContent=`逐句點讀 · 第 ${(Ge.sentenceIndex??0)+1} 句${f?"（重播中）":""}`:Y.textContent=ft}}),q.disabled=!et.length,q.setAttribute("aria-pressed",String(Z&&!!et.length)),Me.showSentenceControls(Z,{keepParagraphs:!0}))}function wt(){if(ue)return ue;let d=new AbortController;$e=d;let{signal:M}=d,X=n;return n=void 0,X&&M.addEventListener("abort",X.cancel,{once:!0}),b.textContent="正在載入課文…",c.hidden=!0,v.hidden=!0,ue=(async()=>{try{if(ee&&!qe){b.textContent=a.signIn?"用你的 Google 帳戶登入即可閱讀全文。":"網站文字版需連線並登入。",v.hidden=!a.signIn;return}let je=!a.local&&t.publicReader?ji(await(X?.promise||Ir(t.publicReader,M)),t):await a.loadReader?.(t,M);if(M.aborted)return;let Ue=je?.pages?.filter(Ze=>Ze.blocks?.length);if(!Ue?.length){if(ee){b.textContent="目前登入嘅帳戶未有本課文字版。";return}throw new Error("Missing reader")}st({pages:Ue,activities:je.activities},M),await tt(Ue,M).catch(()=>{})}catch{if(M.aborted)return;b.textContent="暫時未能載入課文，請重試。",c.hidden=!1,ue=void 0}finally{X&&M.removeEventListener("abort",X.cancel)}})(),ue}function Q(){ve(!1),Fe(!1),C?.closeMenus(),De?.close(),Me?.stop(),s.querySelector("audio")?.pause(),be?.stop()}function me(){be?.dispose(),l.replaceChildren(),be=void 0}function Be(){let d=a.getAccountId();if(d!==qe){if(qe=d,ve(!1),me(),ee){$e?.abort(),ue=void 0,Me?.dispose(),Me=void 0,W=void 0,Re=[],Ce=!1,i.replaceChildren();for(let M of[...oe,N,q,re])M.disabled=!0;q.setAttribute("aria-pressed","false")}Ve(A),e.dataset.view==="reading"&&ee&&wt()}}le(c,"click",()=>void wt()),le(v,"click",async()=>{v.disabled=!0;let d=qe;try{await a.signIn()}catch(M){!Ne.signal.aborted&&d===qe&&(b.textContent=M.message)}finally{v.disabled=!1}});for(let d of oe)le(d,"click",()=>Xe(d.dataset.readerMode));for(let d of Ie)le(d,"click",()=>{pe=d.dataset.jpy5PracticeMode||"questions",ae&&(ae.open=!1),Ye(),he.matches?(z(),l.scrollIntoView({block:"nearest"})):Xe("practice")});for(let d of K)le(d,"click",()=>Qe(d.dataset.companionTab));if(le(u,"click",()=>Xe("practice")),fe||(le($,"click",()=>{Fe(!1),ve(m.hidden)}),le(E,"click",()=>{ve(!1),Fe(te.hidden)}),le(k,"click",()=>{document.getElementById("theme-toggle")?.click(),se()})),le(re,"click",Oe),le(he,"change",()=>{Ce&&Ve(A)}),le(O,"click",async()=>{let M=(await Pe())?.audio||P;M&&(Me?.release?.(),M.paused?M.play().catch(()=>{}):M.pause())}),le(j,"change",async()=>{let M=(await Pe())?.audio||P;if(!M)return;let X=Number(j.value)||1;M.defaultPlaybackRate=X,M.playbackRate=X;for(let je of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])je in M&&(M[je]=!0);let ge=s.querySelector(".narration-rate select");ge&&(ge.value=String(X),ge.dispatchEvent(new Event("change"))),de(M)}),le(h,"click",()=>{f=!f,h.setAttribute("aria-pressed",String(f))}),le(x,"click",async d=>{let X=(await Pe())?.audio||P;if(!X)return;Me?.release?.();let ge=Number.isFinite(X.duration)&&X.duration>0?X.duration:t.recording?.duration||0;if(!ge)return;let je=x.getBoundingClientRect(),Ue=Math.min(1,Math.max(0,(d.clientX-je.left)/je.width));X.currentTime=Ue*ge,de(X)}),!fe){let d=function(M){m&&!m.hidden&&!S.contains(M.target)&&ve(!1),te&&!te.hidden&&!B.contains(M.target)&&Fe(!1)};le(document,"click",d),le(document,"focusin",d),le(document,"keydown",M=>{M.key==="Escape"&&(m&&!m.hidden?(M.preventDefault(),ve(!1),$.focus({preventScroll:!0})):te&&!te.hidden&&(M.preventDefault(),Fe(!1),E.focus({preventScroll:!0})))}),le(Se,"click",()=>Ae(-.15)),le(ie,"click",()=>Ae(.15))}return le(q,"click",()=>{Z=!Z;try{localStorage.setItem(Cr,Z?"on":"off")}catch{}q.setAttribute("aria-pressed",String(Z)),Me?.showSentenceControls(Z,{keepParagraphs:!0})}),{root:e,metadata:t,stop:Q,refreshAccount:Be,show(d){let M=e.dataset.view!==d.module;return(M||y!==location.hash)&&(ve(!1),Fe(!1)),M&&(Me?.stop(),be?.stop()),e.dataset.view=d.module,d.module==="listening"?Pe():(xe||(xe=!0,Ee=a.mountSourceDetails?.(r("[data-intermediate-source]"),t)),Pe(),(M||y!==location.hash)&&(H=(fe?Si:wi).has(d.mode)?d.mode:void 0,H&&(pe=H),He(d.mode==="translation"),Ve(H?"practice":"original")),y=location.hash,wt())},updateVocabulary(){let d=a.getVocabulary(t.key);be?.setVocabulary(d)},dispose(){Q(),Ne.abort(),$e?.abort(),n?.cancel(),me(),Me?.dispose(),Ee?.(),Ta(e)}}}function Rr({local:e,loadReader:t,getAudio:a,applyRate:n,getRate:r,getAccountId:s,signIn:i,mountSourceDetails:l}){let b=document.querySelector("#lesson-view"),c=window.intermediateReaderStartup?.claim(),v,$=!1,S=()=>[],m,k={local:e,loadReader:t,getAudio:a,applyRate:n,getRate:r,getAccountId:s,signIn:i,mountSourceDetails:l,getVocabulary:re=>S(re),getReading:re=>m?.(re)};function E(re){let N=kt(re)&&ot(re.key);if(v&&v.metadata!==N&&(v.dispose(),v=void 0),c&&c.key!==N?.key&&(c.cancel(),c=void 0),!N){let q=b.querySelector("#intermediate-reader-entry");q&&Ta(q);return}if(!v){let q=Tr(b,N,re.module);v=xi(q,N,k,c),c=void 0}return v.show(re)}function B(){if($)return;let re=yt(location.hash),N=kt(re),q=!!b.querySelector("#intermediate-reader-entry");E(re),!(!N&&!q)&&(b.classList.toggle("active",!!N),document.querySelector("#courses-view").classList.toggle("active",!N),N||delete document.documentElement.dataset.intermediateFirstPaint)}let te=()=>v?.refreshAccount();return window.addEventListener("jp-study-account-changed",te),window.addEventListener("hashchange",B),window.addEventListener("pagehide",()=>{!$&&!e&&v&&!v.metadata.publicReader?(v.dispose(),v=void 0):v?.stop()}),window.addEventListener("pageshow",re=>{re.persisted&&B()}),B(),{get root(){return v?.root||null},get documentTitle(){return v?.root.querySelector("h1")},show:E,stop:()=>v?.stop(),refreshAccount:te,useCourse({vocabulary:re,getReading:N,loadReader:q}){$=!0,window.removeEventListener("hashchange",B),S=typeof re=="function"?re:()=>re||[],m=N,q&&(k.loadReader=q),v?.updateVocabulary()}}}var Hr="jp-study-intermediate-reader-text-size-v1",Br="jp-study-listening-stars-v1:",Or="jp-study-listening-answers-v1:",La=[.25,.5,.75,1,1.25,1.5,1.75,2],Pr={池田:"<ruby>池田<rt>いけだ</rt></ruby>",通行人:"<ruby>通行人<rt>つうこうにん</rt></ruby>",課長:"<ruby>課長<rt>かちょう</rt></ruby>",渡辺:"<ruby>渡辺<rt>わたなべ</rt></ruby>",広田:"<ruby>広田<rt>ひろた</rt></ruby>",係員:"<ruby>係員<rt>かかりいん</rt></ruby>",店員:"<ruby>店員<rt>てんいん</rt></ruby>",管理人:"<ruby>管理人<rt>かんりにん</rt></ruby>",山田一郎:"<ruby>山田一郎<rt>やまだいちろう</rt></ruby>",山田友子:"<ruby>山田友子<rt>やまだともこ</rt></ruby>",野村:"<ruby>野村<rt>のむら</rt></ruby>"};function Dr(e,t){return t&&Pr[e]?Pr[e]:o(e)}function mn(e){if(!Array.isArray(e))return null;for(let t of e)if(t&&typeof t=="object"&&t.focusId)return t.focusId;return null}function Fr(e){let t=La.includes(Number(e))?Number(e):1;return La.map(a=>`<option value="${a}"${Math.abs(a-t)<.01?" selected":""}>${a}×</option>`).join("")}function Ei(){try{let e=Number(localStorage.getItem(Hr));return e>=.95&&e<=1.9?e:1.15}catch{return 1.15}}function zr(e){try{localStorage.setItem(Hr,String(e))}catch{}}function _r(e){try{let t=JSON.parse(localStorage.getItem(Br+e)||"[]");return new Set(Array.isArray(t)?t.filter(a=>typeof a=="string"):[])}catch{return new Set}}function Ia(e,t){try{localStorage.setItem(Br+e,JSON.stringify([...t]))}catch{}}function Ai(e){try{let t=JSON.parse(localStorage.getItem(Or+e)||"{}"),a=new Map;if(t&&typeof t=="object")for(let[n,r]of Object.entries(t))Number.isInteger(r)&&a.set(n,r);return a}catch{return new Map}}function Nr(e,t){try{localStorage.setItem(Or+e,JSON.stringify(Object.fromEntries(t)))}catch{}}function qa(e){if(!Number.isFinite(e)||e<0)return"0:00";let t=Math.floor(e/60),a=Math.floor(e%60);return`${t}:${String(a).padStart(2,"0")}`}function la(e,t,a="listening-focus-phrase"){return Array.isArray(e)?e.map(n=>{if(typeof n=="string")return o(n);if(n&&typeof n=="object"&&n.focusId&&Array.isArray(n.tokens)){let r=la(n.tokens,t,a);return`<button type="button" class="${a}" data-focus-id="${o(n.focusId)}" aria-label="查看重點表現解說">${r}</button>`}return n&&typeof n=="object"&&typeof n.text=="string"?!t||!n.reading?o(n.text):`<ruby>${o(n.text)}<rt>${o(jt(n.reading))}</rt></ruby>`:""}).join(""):""}function Ut(e,t,a){return!Array.isArray(t)||!t.length?o(e):la(t,a)}function Ca(e,t,a){if(!e)return"";let n=/^y(\d)-intermediate-1-l(\d{2})$/.exec(e);if(!n)return"";let[,r,s]=n;return`<a href="${we(e,"listening")}">${t}<small>第 ${r} 學年 · ${o(a)} · 第 ${Number(s)} 課</small></a>`}function Kr(e,t){if(It(t?.metadata?.key))return Ti(e,t);let{lesson:a,metadata:n,module:r,assetUrl:s,privateFetch:i,openTools:l,applyRate:b,getRate:c}=t,{key:v,year:$,course:S,lesson:m,previousKey:k,nextKey:E}=n,B=n.listening,te=B?.url||n.recording?.url||"",re=B?.trackLabel?`課本原聲 · ${B.trackLabel}`:"課本原聲（ttrw.jp）",N=B?.title||`${n.title} · 聆聽`,q=B?.titleTokens||n.titleTokens,oe=new AbortController,K=(Q,me,Be)=>Q?.addEventListener(me,Be,{signal:oe.signal}),V=!0,ne=!1,u=!1,O="dialogue",Y="part2",I=Ei(),x=new Set,F=_r(v),j=new Map,h=null,D=e.ownerDocument.createElement("section");D.id="intermediate-listening-entry",D.className="intermediate-listening-shell",D.dataset.lessonKey=v,D.dataset.view="listening",D.dataset.listeningModeState=O,D.dataset.companionTab=Y,D.innerHTML=`<header class="intermediate-header">
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${nt($,v)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="intermediate-listening-menu">
            <span>第 ${m} 課 · ${o(B?.title||n.title)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="intermediate-listening-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${$} 學年 · ${o(S)}（聽力）</p>
            ${pt.map(Q=>`<a href="${we(Q.key,"listening")}"${Q.key===v?' aria-current="page"':""}>
              <span>第 ${Q.lesson} 課 · ${o(Q.listening?.title||Q.title)}</span>${Q.key===v?"<small>目前</small>":""}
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
      ${Object.entries(We).map(([Q,me])=>`<a href="${we(v,Q)}"${Q==="listening"?' aria-current="page"':""}>${me}</a>`).join("")}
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
        <p class="intermediate-kicker">第 ${$} 學年 · ${o(S)} · 第 ${m} 課 · 話す・聞く</p>
        <h1 class="official-reader-title" lang="ja" tabindex="-1" data-listening-title>${Ut(N,q,!0)}</h1>
        ${B?.goal?`<p class="listening-goal-line">學習目標：${o(B.goal)}</p>`:""}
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
        <p data-listening-source-note>大家的日本語 ${o(S)}，第 ${m} 課。設計階段原聲由天天日文（ttrw.jp）提供。</p>
      </details>

      <nav class="lesson-neighbours" aria-label="按教材次序轉課">
        ${Ca(k,"← 上一課",S)}${Ca(E,"下一課 →",S)}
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

  <div id="intermediate-listening-audio-dock" class="intermediate-audio-dock"${te?"":" hidden"}>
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
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">${Fr(c?c():1)}</select>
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
  </div>`,e.replaceChildren(D);let L=Q=>D.querySelector(Q),Se=L("[data-listening-title]"),ie=L("[data-listening-pills]"),fe=L("[data-listening-status]"),ae=L("[data-listening-dialogue]"),Ie=L("[data-listening-next-cta]"),he=L("[data-listening-source-note]"),Ne=L('[data-panel="part2"]'),le=L('[data-panel="focus"]'),ee=L('[data-panel="bilingual"]'),Te=L("[data-lesson-picker]"),Le=L("[data-lesson-picker-group]"),qe=L("[data-lesson-picker-menu]"),W=L("[data-reader-display]"),Ce=L("[data-reader-display-group]"),be=L("[data-reader-display-settings]"),Me=L("[data-reader-theme]"),Re=L("[data-reader-smaller]"),p=L("[data-reader-larger]"),f=L("[data-intermediate-tools]"),w=L("[data-focus-modal]"),P=L("[data-modal-star]"),U=null,ue=L("#intermediate-listening-audio-dock"),$e=L("[data-dock-play]"),y=L("[data-dock-label]"),A=L("[data-dock-time]"),H=L("[data-dock-track]"),pe=L("[data-dock-fill]"),ke=L("[data-dock-speed]"),ce=L("[data-dock-rewind]"),xe=L("[data-dock-loop]"),Ee=L("[data-audio-status]"),Z=null,J=null,ye=null,De=!1;function C(){ye!==null&&(clearTimeout(ye),ye=null)}function _(){ae.querySelectorAll("[data-play-line]").forEach(Q=>{let me=J?.kind==="line"&&J.id===Q.dataset.playLine;Q.setAttribute("aria-pressed",String(me)),Q.textContent=me?"⏹":"▶"}),ae.querySelectorAll(".listening-line-card").forEach(Q=>{Q.classList.toggle("is-playing",J?.kind==="line"&&J.id===Q.dataset.lineId)}),ae.querySelectorAll("[data-play-scene]").forEach(Q=>{let me=J?.kind==="scene"&&J.id===Q.dataset.playScene;Q.setAttribute("aria-pressed",String(me)),Q.textContent=me?"⏹ 停止":"▶ 播放本段"}),y&&(J?J.kind==="scene"?y.textContent=`正在播放：${J.label}`:y.textContent=`單句跟讀：${J.label}${De?"（重播中）":""}`:y.textContent=re)}function z(){if(C(),!(!J||!Z)){if(J.pendingSeek!==null){if(Z.readyState>=1){let Q=J.pendingSeek;J.pendingSeek=null,J.seekingToTarget=!0,J.startedAt=Date.now();try{Z.currentTime=Q}catch{}}ye=setTimeout(z,25);return}if(J.seekingToTarget){let Q=Z.currentTime>=J.start-1.2&&Z.currentTime<=J.end+.25;if(!Z.seeking&&(Q||Date.now()-J.startedAt>1200))J.seekingToTarget=!1,Z.muted=!1;else{ye=setTimeout(z,25);return}}if(!Z.seeking&&Z.currentTime>=J.end-.02){if(J.kind==="line"&&De){J.seekingToTarget=!0,J.startedAt=Date.now();try{Z.currentTime=J.start}catch{}ye=setTimeout(z,25);return}J=null,Z.pause(),_();return}!Z.paused&&!Z.seeking&&(Z.muted=!1),Z.paused||(ye=setTimeout(z,25))}}function T(Q,me,Be,d,M){if(!Z||!Number.isFinite(d)||!Number.isFinite(M))return;if(!Z.paused&&J?.kind===Q&&J.id===me){J=null,C(),Z.muted=!1,Z.pause(),_();return}C();let X={kind:Q,id:me,label:Be,start:d,end:M,pendingSeek:d,seekingToTarget:!0,startedAt:Date.now()};if(J=X,Z.muted=!0,Z.readyState>=1)try{Z.currentTime=d,X.pendingSeek=null}catch{}_(),Z.play().then(()=>{if(J===X){if(X.pendingSeek!==null&&Z.readyState>=1){let ge=X.pendingSeek;X.pendingSeek=null,X.seekingToTarget=!0,X.startedAt=Date.now();try{Z.currentTime=ge}catch{}}z()}}).catch(()=>{J===X&&(J=null,C(),Z.muted=!1,_())})}function de(){if(!Z)return;let Q=!Z.paused&&!Z.ended;$e.textContent=Q?"⏸":"▶";let me=Z.currentTime||0,Be=Number.isFinite(Z.duration)?Z.duration:0;A.textContent=`${qa(me)} / ${qa(Be)}`;let d=Be>0?Math.min(100,me/Be*100):0;pe.style.width=`${d}%`,H.setAttribute("aria-valuenow",String(Math.round(d)));let M=Z.playbackRate||1;ke&&La.includes(Number(M))&&(ke.value=String(M))}if(te){Z=e.ownerDocument.createElement("audio"),Z.preload="metadata",Z.controls=!0,Z.src=te;for(let me of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])me in Z&&(Z[me]=!0);Z.setAttribute("aria-label",re),L(".intermediate-player").append(Z),c&&b?.(Z),K(Z,"play",de),K(Z,"pause",()=>{de(),J&&J.pendingSeek===null&&!J.seekingToTarget&&(J=null,C(),Z.muted=!1,_())}),K(Z,"ended",()=>{J=null,C(),Z.muted=!1,_(),de()}),K(Z,"timeupdate",()=>{de(),J&&z()});let Q=()=>{if(de(),J?.pendingSeek!==null&&J&&Z.readyState>=1){let me=J.pendingSeek;J.pendingSeek=null,J.seekingToTarget=!0,J.startedAt=Date.now();try{Z.currentTime=me}catch{}}};K(Z,"loadedmetadata",Q),K(Z,"canplay",Q),K(Z,"seeked",()=>{if(J){if(J.pendingSeek!==null){Q();return}if(Z.currentTime>=J.start-1.2&&Z.currentTime<=J.end+.25)J.seekingToTarget=!1,Z.muted=!1;else if(Date.now()-J.startedAt<1200)try{Z.currentTime=J.start}catch{}else J.seekingToTarget=!1,Z.muted=!1;z()}}),K(Z,"ratechange",de),K(Z,"playing",()=>{Ee.textContent=""}),K(Z,"error",()=>{Ee.textContent="暫時播唔到原聲，請檢查連線後重試。"}),de()}K($e,"click",()=>{Z&&(J=null,C(),Z.muted=!1,_(),Z.paused?Z.play().catch(()=>{}):Z.pause())}),K(ce,"click",()=>{Z&&(J=null,C(),Z.muted=!1,_(),Z.currentTime=Math.max(0,(Z.currentTime||0)-5),de())}),K(xe,"click",()=>{De=!De,xe.setAttribute("aria-pressed",String(De)),_()}),K(ke,"change",()=>{if(!Z)return;let Q=Number(ke.value)||1;Z.defaultPlaybackRate=Q,Z.playbackRate=Q;try{localStorage.setItem("jp-study-narration-rate-v1",String(Q))}catch{}de()}),K(H,"click",Q=>{if(!Z||!Number.isFinite(Z.duration)||Z.duration<=0)return;J=null,C(),Z.muted=!1,_();let me=H.getBoundingClientRect(),Be=Math.max(0,Math.min(1,(Q.clientX-me.left)/me.width));Z.currentTime=Be*Z.duration,de()});function se(){ae.style.fontSize=`${I}rem`,Re.disabled=I<=.96,p.disabled=I>=1.89}function Pe(){if(!Me)return;let Q=document.documentElement.dataset.theme==="dark";Me.textContent=Q?"切換日間模式":"切換夜間模式"}se(),Pe(),K(Re,"click",()=>{I=Math.max(.95,Math.round((I-.1)*100)/100),zr(I),se()}),K(p,"click",()=>{I=Math.min(1.9,Math.round((I+.1)*100)/100),zr(I),se()}),K(Me,"click",()=>{let Q=document.querySelector("#theme-toggle");Q&&Q.click(),Pe()}),K(f,"click",()=>l?.()),K(Te,"click",()=>{let Q=qe.hidden;qe.hidden=!Q,Te.setAttribute("aria-expanded",String(Q))}),K(W,"click",()=>{let Q=be.hidden;be.hidden=!Q,W.setAttribute("aria-expanded",String(Q))}),K(document,"pointerdown",Q=>{!qe.hidden&&!Le.contains(Q.target)&&(qe.hidden=!0,Te.setAttribute("aria-expanded","false")),!be.hidden&&!Ce.contains(Q.target)&&(be.hidden=!0,W.setAttribute("aria-expanded","false"))}),K(document,"keydown",Q=>{Q.key==="Escape"&&(w.hidden||G(),qe.hidden=!0,Te.setAttribute("aria-expanded","false"),be.hidden=!0,W.setAttribute("aria-expanded","false"))});function ve(){D.dataset.listeningModeState=O,D.dataset.companionTab=Y,D.querySelectorAll("[data-listening-mode]").forEach(Q=>{Q.setAttribute("aria-pressed",String(Q.dataset.listeningMode===O))}),D.querySelectorAll("[data-companion-tab]").forEach(Q=>{Q.setAttribute("aria-selected",String(Q.dataset.companionTab===Y))}),Ne.hidden=Y!=="part2",le.hidden=Y!=="focus",ee.hidden=Y!=="bilingual"}D.querySelectorAll("[data-listening-mode]").forEach(Q=>{K(Q,"click",()=>{O=Q.dataset.listeningMode,ve(),window.scrollTo({top:0,behavior:"smooth"})})}),D.querySelectorAll("[data-companion-tab]").forEach(Q=>{K(Q,"click",()=>{Y=Q.dataset.companionTab,ve()})}),K(L("[data-go-study]"),"click",()=>{O="study",Y="part2",ve(),Ne.scrollIntoView({behavior:"smooth",block:"start"})});let Fe=L("[data-toggle-furigana]"),Ye=L("[data-toggle-translation]"),Qe=L("[data-toggle-blanks]");K(Fe,"click",()=>{V=!V,Fe.setAttribute("aria-pressed",String(V)),Oe(),h?.title&&(Se.innerHTML=Ut(h.title,h.titleTokens,V))}),K(Ye,"click",()=>{ne=!ne,Ye.setAttribute("aria-pressed",String(ne)),Oe()}),K(Qe,"click",()=>{u=!u,Qe.setAttribute("aria-pressed",String(u)),ae.classList.toggle("is-hiding-blanks",u)});function Ve(Q){let me=h?.focusExpressions?.find(Be=>Be.id===Q);me&&(U=me.id,L("[data-modal-badge]").textContent=`重點表現 ${me.num}`,L("[data-modal-jp]").textContent=me.jp,L("[data-modal-kana]").textContent=me.kana,L("[data-modal-zh]").textContent=me.zh,L("[data-modal-use]").textContent=me.use,L("[data-modal-point]").textContent=me.point,He(),w.hidden=!1)}function G(){w.hidden=!0,U=null}function He(){if(!U)return;let Q=F.has(U);P.textContent=Q?"★ 已收藏":"☆ 收藏這句",P.setAttribute("aria-pressed",String(Q))}K(L("[data-modal-close]"),"click",G),K(L("[data-modal-done]"),"click",G),K(w,"click",Q=>{Q.target===w&&G()}),K(P,"click",()=>{U&&(F.has(U)?F.delete(U):F.add(U),Ia(v,F),He(),Xe())});function Oe(){if(!h?.scenes?.length)return;ae.classList.toggle("is-hiding-blanks",u);let Q=new Map;for(let me of h.scenes)for(let Be of me.lines)Q.has(Be.speaker)||Q.set(Be.speaker,Q.size%3);ae.innerHTML=h.scenes.map((me,Be)=>`<section class="listening-scene">
      <header class="listening-scene-head">
        <div class="listening-scene-titles">
          <span class="listening-scene-jp" lang="ja">[${o(me.label)}]</span>
          ${me.zhLabel?`<span class="listening-scene-zh">${o(me.zhLabel)}</span>`:""}
        </div>
        ${te&&Number.isFinite(me.start)&&Number.isFinite(me.end)?`<button type="button" class="paragraph-audio-button" data-play-scene="${o(me.id)}" aria-pressed="${J?.kind==="scene"&&J.id===me.id}" aria-label="播放場景 ${Be+1}">▶ 播放本段</button>`:""}
      </header>
      <div class="listening-lines">
        ${me.lines.map(d=>{let M=ne||x.has(d.id),X=J?.kind==="line"&&J.id===d.id,ge=te&&Number.isFinite(d.start)&&Number.isFinite(d.end),je=mn(d.tokens),Ue=Q.get(d.speaker)??0;return`<article class="listening-line-card${X?" is-playing":""}" data-line-id="${o(d.id)}">
            <div class="listening-line-head">
              <span class="listening-speaker" data-speaker-tone="${Ue}" lang="ja">${Dr(d.speaker,V)}</span>
              <div class="listening-line-actions">
                ${ge?`<button type="button" class="listening-action-btn listening-line-play" data-play-line="${o(d.id)}" aria-pressed="${X}" title="只播放這一句" aria-label="播放這一句">${X?"⏹":"▶"}</button>`:""}
                <button type="button" class="listening-action-btn" data-peek-line="${o(d.id)}" aria-pressed="${M}" title="查看中文翻譯">譯</button>
                ${je?`<button type="button" class="listening-action-btn" data-focus-id="${o(je)}" title="查看重點表現筆記" aria-label="查看重點表現筆記">筆</button>`:""}
              </div>
            </div>
            <div class="listening-utterance" lang="ja">${la(d.tokens,V)}</div>
            ${M&&d.zh?`<p class="listening-line-zh">${o(d.zh)}</p>`:""}
          </article>`}).join("")}
      </div>
    </section>`).join("")}K(ae,"click",Q=>{let me=Q.target.closest("[data-focus-id]");if(me){Ve(me.dataset.focusId);return}let Be=Q.target.closest("[data-play-scene]");if(Be){let X=h?.scenes?.find(ge=>ge.id===Be.dataset.playScene);X&&T("scene",X.id,X.label,X.start,X.end);return}let d=Q.target.closest("[data-play-line]");if(d){for(let X of h?.scenes||[]){let ge=X.lines.find(je=>je.id===d.dataset.playLine);if(ge){T("line",ge.id,`${ge.speaker}`,ge.start,ge.end);return}}return}let M=Q.target.closest("[data-peek-line]");if(M){let X=M.dataset.peekLine;x.has(X)?x.delete(X):x.add(X),Oe()}});function Ae(){if(!h?.part2?.sections?.length){Ne.innerHTML='<p class="course-note">本課暫未加入「聞いてみましょう」互動理解題。</p>';return}let Q=h.part2.sections.reduce((Be,d)=>Be+d.questions.length,0),me=h.part2.sections.reduce((Be,d)=>Be+d.questions.filter(M=>j.get(M.id)===M.answer).length,0);Ne.innerHTML=`<div class="listening-part2-head">
      <p class="listening-part2-intro">${o(h.part2.intro||"")}</p>
      <div class="listening-part2-score">
        <span>答對 ${me} / ${Q} 題</span>
        ${j.size?'<button type="button" class="listening-reset-btn" data-reset-part2>重新作答</button>':""}
      </div>
    </div>
    ${h.part2.sections.map(Be=>`<section class="listening-quiz-section">
      <h3 class="listening-quiz-heading">${o(Be.title)}</h3>
      ${Be.questions.map(d=>{let M=j.has(d.id)?j.get(d.id):null;return`<article class="listening-quiz-card">
          <p class="listening-quiz-prompt">${o(d.prompt)}</p>
          <div class="listening-quiz-options">
            ${d.options.map((X,ge)=>{let je="listening-quiz-opt";return M!==null&&(ge===d.answer?je+=" is-correct":ge===M&&(je+=" is-wrong")),`<button type="button" class="${je}" data-quiz-q="${o(d.id)}" data-quiz-opt="${ge}"${M!==null?" disabled":""}>${o(X)}</button>`}).join("")}
          </div>
          ${M!==null?`<p class="listening-quiz-explain ${M===d.answer?"is-ok":"is-bad"}">
            <strong>${M===d.answer?"✓ 答對了！":"✕ 再看看原對話："}</strong>${o(d.explain)}
          </p>`:""}
        </article>`}).join("")}
    </section>`).join("")}`}K(Ne,"click",Q=>{if(Q.target.closest("[data-reset-part2]")){j.clear(),Ae();return}let me=Q.target.closest("[data-quiz-q]");me&&(j.set(me.dataset.quizQ,Number(me.dataset.quizOpt)),Ae())});function Xe(){let Q=h?.focusExpressions||[];if(!Q.length){le.innerHTML='<p class="course-note">本課暫未加入重點句子清單。</p>';return}le.innerHTML=`<div class="listening-focus-list">
      ${Q.map(me=>{let Be=F.has(me.id);return`<article class="listening-focus-card">
          <div class="listening-focus-card-top">
            <span class="listening-focus-num">${o(me.num)}</span>
            <button type="button" class="listening-star-icon" data-star-id="${o(me.id)}" aria-pressed="${Be}" title="收藏重點句">${Be?"★":"☆"}</button>
          </div>
          <p class="listening-focus-jp" lang="ja">${o(me.jp)}</p>
          <p class="listening-focus-zh">${o(me.zh)}</p>
          <p class="listening-focus-use">${o(me.use)}</p>
          <button type="button" class="listening-focus-more" data-open-focus="${o(me.id)}">查看詳細用法 →</button>
        </article>`}).join("")}
    </div>`}K(le,"click",Q=>{let me=Q.target.closest("[data-star-id]");if(me){let d=me.dataset.starId;F.has(d)?F.delete(d):F.add(d),Ia(v,F),Xe();return}let Be=Q.target.closest("[data-open-focus]");Be&&Ve(Be.dataset.openFocus)});function st(){if(!h?.scenes?.length){ee.innerHTML='<p class="course-note">本課暫未加入雙語對照。</p>';return}ee.innerHTML=h.scenes.map(Q=>`<section class="bilingual-block">
      <div class="bilingual-scene-title">[${o(Q.label)}] ${Q.zhLabel?`· ${o(Q.zhLabel)}`:""}</div>
      ${Q.lines.map(me=>`<div class="bilingual-pair">
        <p class="bilingual-ja" lang="ja"><strong>${o(me.speaker)}：</strong>${la(me.tokens,!1)}</p>
        <p class="bilingual-zh">${o(me.zh||"")}</p>
      </div>`).join("")}
    </section>`).join("")}function tt(){fe.hidden=!0,ie.hidden=!0,ae.hidden=!1,Ie.hidden=!0,ae.innerHTML=`<div class="listening-fallback-card">
      <h2>本課「話す・聞く」腳本整理中</h2>
      <p>目前 <strong>第 5 課（どう行ったらいいでしょうか）</strong> 已完成完整會話、底線重點句解說與「聞いてみましょう」互動理解練習。</p>
      <p>${te?"你仍可使用下方音訊播放器先聆聽本課原聲。":"本課音訊整理中。"}</p>
      <div class="listening-fallback-actions">
        <a class="course-primary" href="${we("y4-intermediate-1-l05","listening")}">前往第 5 課聆聽</a>
        <a class="course-hero-sub" href="${we(v,"reading")}">切換至本課閱讀</a>
      </div>
    </div>`,Ne.innerHTML='<p class="course-note">本課聆聽理解題尚未加入，請先使用下方音訊或切換至第 5 課體驗完整功能。</p>',le.innerHTML='<p class="course-note">本課重點表現尚未加入。</p>',ee.innerHTML='<p class="course-note">本課雙語對照尚未加入。</p>'}async function wt(){let Q=r?.dialogueId||a?.local?.listening?.dialogueId,me=B?.publicListening,Be=null;if(Q)try{Be=await(await i(s(Q),"application/json")).json()}catch{Be=null}if((!Be||Be.version!==1)&&me&&!oe.signal.aborted)try{let d=await fetch(me,{cache:"no-cache",mode:"cors",credentials:"omit",signal:oe.signal});d.ok&&(Be=await d.json())}catch{Be=null}if(!oe.signal.aborted){if(Be?.version!==1||!Array.isArray(Be.scenes)){tt();return}h=Be,fe.hidden=!0,ie.hidden=!1,ae.hidden=!1,Ie.hidden=!1,h.title&&(Se.innerHTML=Ut(h.title,h.titleTokens,V)),h.printedPages?.length&&(he.textContent=`大家的日本語 ${S}，第 ${m} 課「話す・聞く」（印刷第 ${h.printedPages.join("、")} 頁）。原聲（${h.trackLabel||"ttrw.jp"}）由天天日文提供。`),Oe(),Ae(),Xe(),st()}}return ve(),wt(),{focusTarget:Se,dispose(){oe.abort(),C(),Z&&(Z.pause(),Z.removeAttribute("src"),Z.load())}}}function Ti(e,{lesson:t,metadata:a,module:n,assetUrl:r,privateFetch:s,openTools:i,applyRate:l,getRate:b}){let{key:c,course:v,lesson:$,previousKey:S,nextKey:m}=a,k=a.listening,E=k?.url||a.recording?.url||"",B=k?.trackLabel?`課本原聲 · ${k.trackLabel}`:"課本原聲",te=k?.title||a.title,re=k?.titleTokens||a.titleTokens,N=new AbortController,q=(z,T,de)=>z?.addEventListener(T,de,{signal:N.signal}),oe=!0,K=!1,V=!0,ne="dialogue",u=new Set,O=_r(c),Y=Ai(c),I=null,x=null,F=null,j=e.ownerDocument.createElement("section");j.id="intermediate-listening-entry",j.className="intermediate-listening-shell jpy5-pilot-shell",j.dataset.lessonKey=c,j.dataset.view="listening",j.dataset.jpy5Pilot="true",j.innerHTML=`${Zt(a,"listening")}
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
      <h2 class="jpy5-dialogue-heading" lang="ja" tabindex="-1" data-listening-title style="margin:.22em auto .42em;color:var(--book-ink);font:600 clamp(1.75rem,3.6vw,2.75rem)/1.4 var(--book-ja)">${Ut(te,re,!0)}</h2>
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
      ${k?.goal?`<p><strong>學習目標：</strong>${o(k.goal)}</p>`:""}
      <p data-listening-source-note>大家的日本語 ${o(v)}，第 ${$} 課「話す・聞く」。課本原聲由天天日文提供。</p>
    </details>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${Ca(S,"← 上一課",v)}${Ca(m,"下一課 →",v)}
    </nav>
  </footer>

  <div id="intermediate-listening-audio-dock" class="intermediate-audio-dock jpy5-audio-dock"${E?"":" hidden"}>
    <div class="intermediate-player"></div>
    <div class="audio-dock-bar">
      <button type="button" class="dock-play-btn" data-dock-play aria-label="播放或暫停課本原聲">▶</button>
      <div class="dock-center">
        <div class="dock-meta">
          <span class="dock-label" data-dock-label>${o(B)}</span>
          <span class="dock-time" data-dock-time>0:00 / 0:00</span>
        </div>
        <div class="dock-track" data-dock-track role="slider" tabindex="0" aria-label="音訊進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="dock-fill" data-dock-fill></div>
        </div>
      </div>
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">${Fr(b?b():1)}</select>
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">${ja}<span>句</span></button>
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
  </dialog>`,e.replaceChildren(j);let h=z=>j.querySelector(z),D=h("[data-listening-title]"),L=h("[data-listening-pills]"),Se=h("[data-listening-status]"),ie=h("[data-listening-dialogue]"),fe=h('[data-listen-pane="activities"]'),ae=h("[data-listen-activities]"),Ie=h("[data-listen-focus]"),he=h("[data-listen-more]"),Ne=h("[data-listening-source-note]"),le=h("[data-focus-dialog]"),ee=h("[data-modal-star]");qt(j,{signal:N.signal,initialSize:Ht(1.15),onOpenTools:i});let Te=h("[data-dock-play]"),Le=h("[data-dock-label]"),qe=h("[data-dock-time]"),W=h("[data-dock-track]"),Ce=h("[data-dock-fill]"),be=h("[data-dock-speed]"),Me=h("[data-dock-loop]"),Re=h("[data-audio-status]"),p=null,f=null,w=null,P=!1;function U(){w!==null&&(clearTimeout(w),w=null)}function ue(){j.querySelectorAll("[data-play-line]").forEach(z=>{let T=f?.kind==="line"&&f.id===z.dataset.playLine;z.setAttribute("aria-pressed",String(T)),z.textContent=z.hasAttribute("data-focus-play")?T?"⏹ 停止":"▶ 聽原句":T?"⏹":"▶"}),ie.querySelectorAll(".jpy5-dialogue-card").forEach(z=>{z.classList.toggle("is-playing",f?.kind==="line"&&f.id===z.dataset.lineId)}),ie.querySelectorAll("[data-play-scene]").forEach(z=>{let T=f?.kind==="scene"&&f.id===z.dataset.playScene;z.setAttribute("aria-pressed",String(T)),z.textContent=T?"⏹ 停止":"▶ 播放本段"}),Le&&(f?f.kind==="scene"?Le.textContent=`正在播放：${f.label}`:Le.textContent=`單句播放：${f.label}${P?"（重播中）":""}`:Le.textContent=B)}function $e(){if(U(),!(!f||!p)){if(f.pendingSeek!==null){if(p.readyState>=1){let z=f.pendingSeek;f.pendingSeek=null,f.seekingToTarget=!0,f.startedAt=Date.now();try{p.currentTime=z}catch{}}w=setTimeout($e,25);return}if(f.seekingToTarget){let z=p.currentTime>=f.start-1.2&&p.currentTime<=f.end+.25;if(!p.seeking&&(z||Date.now()-f.startedAt>1200))f.seekingToTarget=!1,p.muted=!1;else{w=setTimeout($e,25);return}}if(!p.seeking&&p.currentTime>=f.end-.02){if(f.kind==="line"&&P){f.seekingToTarget=!0,f.startedAt=Date.now();try{p.currentTime=f.start}catch{}w=setTimeout($e,25);return}f=null,p.pause(),ue();return}!p.paused&&!p.seeking&&(p.muted=!1),p.paused||(w=setTimeout($e,25))}}function y(z,T,de,se,Pe){if(!p||!Number.isFinite(se)||!Number.isFinite(Pe))return;if(!p.paused&&f?.kind===z&&f.id===T){f=null,U(),p.muted=!1,p.pause(),ue();return}U();let ve={kind:z,id:T,label:de,start:se,end:Pe,pendingSeek:se,seekingToTarget:!0,startedAt:Date.now()};if(f=ve,p.muted=!0,p.readyState>=1)try{p.currentTime=se,ve.pendingSeek=null}catch{}ue(),p.play().then(()=>{if(f===ve){if(ve.pendingSeek!==null&&p.readyState>=1){let Fe=ve.pendingSeek;ve.pendingSeek=null,ve.seekingToTarget=!0,ve.startedAt=Date.now();try{p.currentTime=Fe}catch{}}$e()}}).catch(()=>{f===ve&&(f=null,U(),p.muted=!1,ue())})}function A(){if(!p)return;let z=!p.paused&&!p.ended;Te.textContent=z?"⏸":"▶";let T=p.currentTime||0,de=Number.isFinite(p.duration)&&p.duration>0?p.duration:I?.duration||0;qe.textContent=`${qa(T)} / ${qa(de)}`;let se=de>0?Math.min(100,T/de*100):0;Ce.style.width=`${se}%`,W.setAttribute("aria-valuenow",String(Math.round(se)));let Pe=p.playbackRate||1;be&&La.includes(Number(Pe))&&(be.value=String(Pe))}if(E){p=e.ownerDocument.createElement("audio"),p.preload="metadata",p.controls=!0,p.src=E;for(let T of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])T in p&&(p[T]=!0);p.setAttribute("aria-label",B),h(".intermediate-player").append(p),b&&l?.(p),q(p,"play",A),q(p,"pause",()=>{A(),f&&f.pendingSeek===null&&!f.seekingToTarget&&(f=null,U(),p.muted=!1,ue())}),q(p,"ended",()=>{f=null,U(),p.muted=!1,ue(),A()}),q(p,"timeupdate",()=>{A(),f&&$e()});let z=()=>{if(A(),f?.pendingSeek!==null&&f&&p.readyState>=1){let T=f.pendingSeek;f.pendingSeek=null,f.seekingToTarget=!0,f.startedAt=Date.now();try{p.currentTime=T}catch{}}};q(p,"loadedmetadata",z),q(p,"canplay",z),q(p,"seeked",()=>{if(f){if(f.pendingSeek!==null){z();return}if(p.currentTime>=f.start-1.2&&p.currentTime<=f.end+.25)f.seekingToTarget=!1,p.muted=!1;else if(Date.now()-f.startedAt<1200)try{p.currentTime=f.start}catch{}else f.seekingToTarget=!1,p.muted=!1;$e()}}),q(p,"ratechange",A),q(p,"playing",()=>{Re.textContent=""}),q(p,"error",()=>{Re.textContent="暫時播唔到原聲，請檢查連線後重試。"}),A()}q(Te,"click",()=>{p&&(f=null,U(),p.muted=!1,ue(),p.paused?p.play().catch(()=>{}):p.pause())}),q(Me,"click",()=>{P=!P,Me.setAttribute("aria-pressed",String(P)),ue()}),q(be,"change",()=>{if(!p)return;let z=Number(be.value)||1;p.defaultPlaybackRate=z,p.playbackRate=z;for(let T of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])T in p&&(p[T]=!0);try{localStorage.setItem("jp-study-narration-rate-v1",String(z))}catch{}A()}),q(W,"click",z=>{if(!p)return;let T=Number.isFinite(p.duration)&&p.duration>0?p.duration:I?.duration||0;if(!T)return;f=null,U(),p.muted=!1,ue();let de=W.getBoundingClientRect(),se=Math.max(0,Math.min(1,(z.clientX-de.left)/de.width));p.currentTime=se*T,A()});function H(z){ne=["dialogue","activities","focus"].includes(z)?z:"dialogue",j.querySelectorAll("[data-listen-pane]").forEach(T=>{T.hidden=T.dataset.listenPane!==ne}),j.querySelectorAll("[data-listen-tab]").forEach(T=>{T.setAttribute("aria-pressed",String(T.dataset.listenTab===ne))}),he&&(he.classList.toggle("is-active",ne==="focus"),he.open=!1),ne==="activities"?x?.updateActive():x?.closeSheet(!1)}j.querySelectorAll("[data-listen-tab]").forEach(z=>{q(z,"click",()=>H(z.dataset.listenTab))});let pe=h("[data-toggle-furigana]"),ke=h("[data-toggle-translation]"),ce=h("[data-toggle-underlines]");q(pe,"click",()=>{oe=!oe,pe.setAttribute("aria-pressed",String(oe)),ye(),I?.title&&(D.innerHTML=Ut(I.title,I.titleTokens,oe))}),q(ke,"click",()=>{K=!K,ke.setAttribute("aria-pressed",String(K)),K||u.clear(),ye()}),q(ce,"click",()=>{V=!V,ce.setAttribute("aria-pressed",String(V)),ie.classList.toggle("is-hiding-underlines",!V)});function xe(){if(!F)return;let z=O.has(F);ee.textContent=z?"★ 已收藏":"☆ 收藏這句",ee.setAttribute("aria-pressed",String(z))}function Ee(z){let T=I?.focusExpressions?.find(de=>de.id===z);T&&(F=T.id,h("[data-modal-badge]").textContent=`重點表現 ${T.num}`,h("[data-modal-jp]").textContent=T.jp,h("[data-modal-kana]").textContent=T.kana,h("[data-modal-zh]").textContent=T.zh,h("[data-modal-use]").textContent=T.use,h("[data-modal-point]").textContent=T.point,xe(),le.open||le.showModal?.())}function Z(){le.open&&le.close(),F=null}q(h("[data-modal-close]"),"click",Z),q(h("[data-modal-done]"),"click",Z),q(le,"click",z=>{z.target===le&&Z()}),q(ee,"click",()=>{F&&(O.has(F)?O.delete(F):O.add(F),Ia(c,O),xe(),C())});function J(z){for(let T of I?.scenes||[])for(let de of T.lines||[])if(mn(de.tokens)===z)return de;return null}function ye(){if(!I?.scenes?.length)return;ie.classList.toggle("is-hiding-underlines",!V);let z=new Map;for(let T of I.scenes)for(let de of T.lines)z.has(de.speaker)||z.set(de.speaker,z.size%3);ie.innerHTML=I.scenes.map((T,de)=>`<section class="jpy5-scene-block">
      <header class="jpy5-scene-head">
        <div class="jpy5-scene-title"><span lang="ja">${o(T.label)}</span>${T.zhLabel?` · ${o(T.zhLabel)}`:""}</div>
        ${E&&Number.isFinite(T.start)&&Number.isFinite(T.end)?`<button type="button" class="jpy5-scene-play" data-play-scene="${o(T.id)}" aria-pressed="${f?.kind==="scene"&&f.id===T.id}" aria-label="播放場景 ${de+1}">▶ 播放本段</button>`:""}
      </header>
      <div class="jpy5-dialogue-list">
        ${T.lines.map(se=>{let Pe=K||u.has(se.id),ve=f?.kind==="line"&&f.id===se.id,Fe=E&&Number.isFinite(se.start)&&Number.isFinite(se.end),Ye=mn(se.tokens),Qe=z.get(se.speaker)??0;return`<article class="jpy5-dialogue-card${ve?" is-playing":""}" data-line-id="${o(se.id)}">
            <div class="jpy5-dialogue-head">
              <span class="jpy5-speaker-badge" data-speaker-tone="${Qe}" lang="ja">${Dr(se.speaker,oe)}</span>
              <div class="jpy5-line-tools">
                ${Fe?`<button type="button" class="jpy5-line-btn" data-play-line="${o(se.id)}" aria-pressed="${ve}" title="播放這一句" aria-label="播放這一句">${ve?"⏹":"▶"}</button>`:""}
                <button type="button" class="jpy5-line-btn" data-peek-line="${o(se.id)}" aria-pressed="${Pe}" title="查看翻譯">譯</button>
                ${Ye?`<button type="button" class="jpy5-line-btn" data-focus-id="${o(Ye)}" title="表現筆記" aria-label="查看表現筆記">筆</button>`:""}
              </div>
            </div>
            <p class="jpy5-utterance" lang="ja">${la(se.tokens,oe,"jpy5-focus-phrase")}</p>
            ${Pe&&se.zh?`<p class="jpy5-line-zh">${o(se.zh)}</p>`:""}
          </article>`}).join("")}
      </div>
    </section>`).join("")}q(ie,"click",z=>{let T=z.target.closest("[data-focus-id]");if(T){Ee(T.dataset.focusId);return}let de=z.target.closest("[data-play-scene]");if(de){let ve=I?.scenes?.find(Fe=>Fe.id===de.dataset.playScene);ve&&y("scene",ve.id,ve.label,ve.start,ve.end);return}let se=z.target.closest("[data-play-line]");if(se){for(let ve of I?.scenes||[]){let Fe=ve.lines.find(Ye=>Ye.id===se.dataset.playLine);if(Fe){y("line",Fe.id,Fe.speaker,Fe.start,Fe.end);return}}return}let Pe=z.target.closest("[data-peek-line]");if(Pe){let ve=Pe.dataset.peekLine;if(K){K=!1,ke.setAttribute("aria-pressed","false");for(let Fe of I?.scenes||[])for(let Ye of Fe.lines)Ye.id!==ve&&u.add(Ye.id)}else u.has(ve)?u.delete(ve):u.add(ve);ye()}});function De(){let z=I?.part2?.sections||[];if(!z.length){ae.innerHTML='<div class="jpy5-empty-card"><p>本課暫未加入課本活動。</p></div>';return}let T=z.reduce((se,Pe)=>se+Pe.questions.length,0),de=z.reduce((se,Pe)=>se+Pe.questions.filter(ve=>Y.get(ve.id)===ve.answer).length,0);ae.innerHTML=`<div class="jpy5-activity-banner">
      <p>${o(I.part2.intro||"2. 聞いてみましょう")}</p>
      <div class="jpy5-activity-score">
        <span>答對 ${de} / ${T} 題</span>
        ${Y.size?'<button type="button" class="jpy5-secondary-btn" data-reset-activities>重新作答</button>':""}
      </div>
    </div>
    ${z.map(se=>{let Pe=se.id==="content"?"內容理解":se.id==="expression"?"表現理解":se.title;return`<section class="jpy5-activity-section" id="l05-listen-sec-${o(se.id)}" tabindex="-1">
        <h2>2. 聞いてみましょう · ${o(Pe)}</h2>
        ${se.questions.map(ve=>{let Fe=Y.has(ve.id)?Y.get(ve.id):null,Ye=ve.options.length===2;return`<article class="jpy5-question-card">
            <p class="jpy5-question-prompt">${o(ve.prompt)}</p>
            <div class="jpy5-choice-grid${Ye?" is-binary":""}">
              ${ve.options.map((Qe,Ve)=>{let G="jpy5-choice-btn";return Fe!==null&&(Ve===ve.answer?G+=" is-correct":Ve===Fe&&(G+=" is-wrong")),`<button type="button" class="${G}" data-quiz-q="${o(ve.id)}" data-quiz-opt="${Ve}"${Fe!==null?" disabled":""}>
                  ${Ye?"":`<span class="jpy5-choice-letter">${String.fromCharCode(65+Ve)}</span>`}
                  <span>${o(Qe)}</span>
                </button>`}).join("")}
            </div>
            ${Fe!==null?`<div class="jpy5-feedback-box${Fe===ve.answer?"":" is-wrong"}">
              <strong>${Fe===ve.answer?"答對了":"再核對原對話"}：</strong>${o(ve.explain)}
            </div>`:""}
          </article>`}).join("")}
      </section>`}).join("")}`,x?x.updateActive():x=xa({host:fe,sidebarMount:ae,title:"課本活動目錄",ariaLabel:"課本活動目錄",idPrefix:"l05-listen-toc",signal:N.signal,items:z.map((se,Pe)=>({targetId:`l05-listen-sec-${se.id}`,group:"2. 聞いてみましょう",badge:`${Pe+1}`,label:se.id==="content"?"內容理解":se.id==="expression"?"表現理解":se.title,meta:`${se.questions.length} 題`}))})}q(ae,"click",z=>{if(z.target.closest("[data-reset-activities]")){Y.clear(),Nr(c,Y),De();return}let T=z.target.closest("[data-quiz-q]");T&&(Y.set(T.dataset.quizQ,Number(T.dataset.quizOpt)),Nr(c,Y),De())});function C(){let z=I?.focusExpressions||[];if(!z.length){Ie.innerHTML='<div class="jpy5-empty-card"><p>本課暫未加入重點句子。</p></div>';return}Ie.innerHTML=`<div class="jpy5-grammar-main">
      ${z.map(T=>{let de=O.has(T.id),se=J(T.id),Pe=se&&E&&Number.isFinite(se.start)&&Number.isFinite(se.end),ve=se&&f?.kind==="line"&&f.id===se.id;return`<article class="jpy5-note-card">
          <div class="jpy5-note-topline">
            <span class="jpy5-note-num">重點表現 ${o(T.num)}</span>
            <div style="display:flex;gap:6px;align-items:center">
              ${Pe?`<button type="button" class="jpy5-secondary-btn" data-play-line="${o(se.id)}" data-focus-play aria-pressed="${ve}">${ve?"⏹ 停止":"▶ 聽原句"}</button>`:""}
              <button type="button" class="jpy5-secondary-btn" data-star-id="${o(T.id)}" aria-pressed="${de}" aria-label="收藏重點句">${de?"★ 已收藏":"☆ 收藏"}</button>
            </div>
          </div>
          <h2 class="jpy5-note-pattern" lang="ja">${o(T.jp)}</h2>
          <p class="jpy5-note-meaning">${o(T.zh)}</p>
          <div class="jpy5-note-formation"><strong>使用情境</strong>${o(T.use)}</div>
          <p style="margin:0;line-height:1.75;font-size:.92rem">${o(T.point)}</p>
        </article>`}).join("")}
    </div>`}q(Ie,"click",z=>{let T=z.target.closest("[data-star-id]");if(T){let se=T.dataset.starId;O.has(se)?O.delete(se):O.add(se),Ia(c,O),C();return}let de=z.target.closest("[data-play-line]");if(de)for(let se of I?.scenes||[]){let Pe=se.lines.find(ve=>ve.id===de.dataset.playLine);if(Pe){y("line",Pe.id,Pe.speaker,Pe.start,Pe.end);return}}});async function _(){let z=n?.dialogueId||t?.local?.listening?.dialogueId,T=k?.publicListening,de=null;if(z)try{de=await(await s(r(z),"application/json")).json()}catch{de=null}if((!de||de.version!==1)&&T&&!N.signal.aborted)try{let se=await fetch(T,{cache:"no-cache",mode:"cors",credentials:"omit",signal:N.signal});se.ok&&(de=await se.json())}catch{de=null}if(!N.signal.aborted){if(de?.version!==1||!Array.isArray(de.scenes)){Se.hidden=!0,L.hidden=!0,ie.hidden=!1;let se=j.querySelector('[data-listen-tab="activities"]');se&&(se.hidden=!0),he&&(he.hidden=!0),ie.innerHTML=`<article class="jpy5-empty-card">
        <h2 style="margin:0 0 8px;font-size:1.1rem">第 ${$} 課「話す・聞く」腳本整理中</h2>
        <p style="margin:0 0 14px;color:var(--book-muted)">${E?"你可先使用下方播放器聆聽本課課本原聲，或切換至本課閱讀、生字、文法與練習。":"本課音訊整理中。"}</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <a class="jpy5-primary-btn" href="${we(c,"reading")}">前往本課閱讀 →</a>
          <a class="jpy5-secondary-btn" href="${we("y4-intermediate-1-l05","listening")}">查看第 5 課完整聽力範例</a>
        </div>
      </article>`;return}I=de,Se.hidden=!0,L.hidden=!1,ie.hidden=!1,I.title&&(D.innerHTML=Ut(I.title,I.titleTokens,oe)),I.printedPages?.length&&(Ne.textContent=`大家的日本語 ${v}，第 ${$} 課「話す・聞く」（印刷第 ${I.printedPages.join("、")} 頁）。原聲（${I.trackLabel||"MP3 18"}）由天天日文提供。`),A(),ye(),De(),C()}}return H("dialogue"),_(),{focusTarget:D,dispose(){x?.dispose(),N.abort(),U(),p&&(p.pause(),p.removeAttribute("src"),p.load())}}}var Vr="jp-study-intermediate-reader-text-size-v1",Li="jp-study-theme";function Ii(){try{let e=Number(localStorage.getItem(Vr));return e>=.95&&e<=1.9?e:1.05}catch{return 1.05}}function qi(e){try{localStorage.setItem(Vr,String(e))}catch{}}function Ma(e,t,a,n){if(!e)return"";let r=/^y(\d)-intermediate-1-l(\d{2})$/.exec(e);if(!r)return"";let[,s,i]=r;return`<a href="${we(e,n)}">${t}<small>第 ${s} 學年 · ${o(a)} · 第 ${Number(i)} 課</small></a>`}function Gt(e){let t=[...e];for(let a=t.length-1;a>0;a-=1){let n=Math.floor(Math.random()*(a+1));[t[a],t[n]]=[t[n],t[a]]}return t}function Ci(e){if(!e)return"";let t=[];return e.bookmarked&&t.push('<span class="study-badge is-star">★</span>'),e.status==="known"?t.push('<span class="study-badge is-known">已熟</span>'):e.status==="hard"&&t.push('<span class="study-badge is-hard">待溫</span>'),t.join("")}function Zr(e,t){if(It(t?.metadata?.key))return Mi(e,t);let{lesson:a,metadata:n,type:r,records:s=[],references:i=[],lessonQuestions:l=[],reviewProgress:b={cards:{}},itemId:c=null,openReview:v,openTools:$,savePosition:S,speak:m}=t,{key:k,year:E,course:B,lesson:te,title:re,previousKey:N,nextKey:q}=n,oe=new AbortController,K=(ee,Te,Le)=>ee?.addEventListener(Te,Le,{signal:oe.signal}),V=Ii(),ne=e.ownerDocument.createElement("section");ne.id="intermediate-study-entry",ne.className="intermediate-study-shell",ne.dataset.lessonKey=k,ne.dataset.view=r,ne.style.setProperty("--intermediate-text-size",`${V}rem`);let u=r==="vocabulary"?`生字表 · ${s.length} 詞`:r==="grammar"?`文法重點 · ${s.length} 項`:"本課綜合練習";ne.innerHTML=`<header class="intermediate-header">
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${nt(E,k)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="intermediate-study-menu">
            <span>第 ${te} 課 · ${o(re)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="intermediate-study-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${E} 學年 · ${o(B)}</p>
            ${pt.map(ee=>`<a href="${we(ee.key,r)}"${ee.key===k?' aria-current="page"':""}>
              <span>第 ${ee.lesson} 課 · ${o(ee.title)}</span>${ee.key===k?"<small>目前</small>":""}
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
      ${Object.entries(We).map(([ee,Te])=>`<a href="${we(k,ee)}"${ee===r?' aria-current="page"':""}>${Te}</a>`).join("")}
    </nav>
  </header>

  <div class="intermediate-study-body" data-study-body>
    <div class="intermediate-title-block">
      <p class="intermediate-kicker">第 ${E} 學年 · ${o(B)} · 第 ${te} 課</p>
      <h1 class="official-reader-title" tabindex="-1">${o(u)}</h1>
    </div>
    <div data-study-main></div>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${Ma(N,"← 上一課",B,r)}${Ma(q,"下一課 →",B,r)}
    </nav>
  </div>`,e.replaceChildren(ne);let O=ee=>ne.querySelector(ee),Y=O(".official-reader-title"),I=O("[data-study-main]"),x=O("[data-lesson-picker-group]"),F=O("[data-lesson-picker]"),j=O("[data-lesson-picker-menu]"),h=O("[data-reader-display-group]"),D=O("[data-reader-display]"),L=O("[data-reader-display-settings]"),Se=O("[data-reader-smaller]"),ie=O("[data-reader-larger]"),fe=O("[data-reader-theme]"),ae=O("[data-intermediate-tools]");function Ie(){fe.textContent=document.documentElement.dataset.theme==="dark"?"切換米白模式":"切換夜間模式"}function he(ee){V=Math.min(1.6,Math.max(.95,Math.round((V+ee)*100)/100)),ne.style.setProperty("--intermediate-text-size",`${V}rem`),Se.disabled=V<=.95,ie.disabled=V>=1.6,ee&&qi(V)}he(0),Ie(),K(F,"click",()=>{let ee=F.getAttribute("aria-expanded")==="true";F.setAttribute("aria-expanded",String(!ee)),j.hidden=ee,D.setAttribute("aria-expanded","false"),L.hidden=!0}),K(D,"click",()=>{let ee=D.getAttribute("aria-expanded")==="true";D.setAttribute("aria-expanded",String(!ee)),L.hidden=ee,F.setAttribute("aria-expanded","false"),j.hidden=!0}),K(document,"click",ee=>{!L.hidden&&!h.contains(ee.target)&&(D.setAttribute("aria-expanded","false"),L.hidden=!0),!j.hidden&&!x.contains(ee.target)&&(F.setAttribute("aria-expanded","false"),j.hidden=!0)}),K(Se,"click",()=>he(-.1)),K(ie,"click",()=>he(.1)),K(fe,"click",()=>{let ee=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=ee;try{localStorage.setItem(Li,ee)}catch{}Ie()}),K(ae,"click",()=>$?.());let Ne=b?.cards||{};if(r==="vocabulary"){let ve=function(G=null){let He=be.find(Ae=>Ae.id===Me)||be[0],Oe=s.filter(He.match);if(Re==="wrong"?Oe=Oe.filter(Ae=>W.status[Ae.id]==="wrong"):Re==="right"?Oe=Oe.filter(Ae=>W.status[Ae.id]==="right"):Re==="starred"&&(Oe=Oe.filter(Ae=>W.stars.has(Ae.id))),p=W.shuffled?Gt(Oe):Oe,G){let Ae=p.findIndex(Xe=>Xe.id===G);f=Ae>=0?Ae:0}else f=Math.min(f,Math.max(0,p.length-1));w=!1,Ye(),Fe()},Fe=function(){let G=s.filter(Ae=>W.status[Ae.id]==="right").length,He=s.filter(Ae=>W.status[Ae.id]==="wrong").length,Oe=W.stars.size;de.innerHTML=`<span><strong>${s.length}</strong> 全部詞彙</span>
        <span><strong>${G}</strong> 答對</span>
        <span><strong>${He}</strong> 答錯</span>
        <span><strong>${Oe}</strong> 收藏</span>`,xe.textContent=p.length?`第 ${f+1} / ${p.length} 張 · 答對 ${G} · 答錯 ${He} · 收藏 ${Oe}`:`目前篩選無符合詞彙（共 ${s.length} 詞）`,se.max=String(Math.max(1,p.length)),se.value=p.length?String(f+1):"",Pe.textContent=`/ ${p.length}`},Ye=function(){let G=p[f];if(!G){H.textContent="沒有符合條件的卡片",pe.innerHTML='<p class="vocab-wb-empty">請在「設定」切換回「全部」或其他分類。</p>',ke.hidden=!0,ce.hidden=!0,y.disabled=!0,Ee.setAttribute("aria-pressed","false"),Z.textContent="☆",Fe();return}y.disabled=!1,ce.hidden=!1;let He=W.status[G.id],Oe=He==="right"?" · ✓ 已答對":He==="wrong"?" · ✕ 待重溫":"";H.textContent=`${f+1} / ${p.length}${G.section?` · ${G.section}`:""}${G.category?` · ${G.category}`:""}${Oe}`;let Ae=W.direction==="reverse"&&G.kanji,Xe=Ae?G.kanji:G.kana||G.kanji,st=Ae?G.kana:G.kanji&&G.kanji!==G.kana?G.kanji:"";pe.innerHTML=`<div class="vocab-front-main" lang="ja">${o(Xe)}</div>`,ke.innerHTML=`${st?`<div class="vocab-back-alt" lang="ja">${o(st)}</div>`:""}
        <div class="vocab-back-zh">${o(G.meaningZh||"")}</div>
        ${bt(G)}`,ke.hidden=!w,y.setAttribute("aria-expanded",String(w)),ce.textContent=w?"點擊或按 Space 回到正面":"點擊或按 Space 翻面";let tt=W.stars.has(G.id);Ee.setAttribute("aria-pressed",String(tt)),Z.textContent=tt?"★":"☆",Fe()},Qe=function(){let G=be.find(Ae=>Ae.id===P)||be[0],He=U.trim().toLowerCase(),Oe=s.filter(Ae=>G.match(Ae)?He?[Ae.kanji,Ae.kana,Ae.meaningZh,Ae.category].some(Xe=>typeof Xe=="string"&&Xe.toLowerCase().includes(He)):!0:!1);if(C.textContent=`顯示 ${Oe.length} / ${s.length} 詞`,!Oe.length){De.innerHTML='<p class="study-empty">找不到符合條件的詞彙。</p>';return}De.innerHTML=Oe.map((Ae,Xe)=>{let st=W.status[Ae.id],tt=W.stars.has(Ae.id);return`<div class="vocab-list-item${p[f]?.id===Ae.id?" is-current":""}" id="source-${o(Ae.id)}">
          <button type="button" class="vocab-list-row" data-pick-word="${o(Ae.id)}">
            <span class="vocab-list-num">${Ae.sourceOrder||Xe+1}</span>
            <div class="vocab-list-info">
              <strong class="vocab-list-jp-main" lang="ja">${o(Ae.kanji||Ae.kana)}</strong>
              ${Ae.kanji&&Ae.kana&&Ae.kanji!==Ae.kana?`<span class="vocab-list-kana" lang="ja">${o(Ae.kana)}</span>`:""}
              <span class="vocab-list-zh">${o(Ae.meaningZh||"")}</span>
              <span class="vocab-list-meta">
                ${Ae.category?`<span>${o(Ae.category)}</span>`:""}
                ${Ae.section?`<span>${o(Ae.section)}</span>`:""}
                ${tt?'<span class="is-star">★</span>':""}
                ${st==="right"?'<span class="is-ok">✓</span>':st==="wrong"?'<span class="is-err">✕</span>':""}
              </span>
            </div>
          </button>
          <button type="button" class="vocab-wb-speak-btn" data-speak-word="${o(Ae.id)}" aria-label="朗讀 ${o(Ae.kanji||Ae.kana)}" title="朗讀發音">${Te}</button>
        </div>`}).join("")},Ve=function(G){p.length&&(f=(f+G+p.length)%p.length,w=!1,Ye(),ye.hidden||Qe())},ee=`jp-study-vocab-wb-v2:${k}`,Te='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>',Le=G=>{if(!G)return;let He=G.kana||G.kanji||"";if(He){if(typeof m=="function"){m(He);return}try{window.speechSynthesis?.cancel();let Oe=new SpeechSynthesisUtterance(He);Oe.lang="ja-JP",window.speechSynthesis?.speak(Oe)}catch{}}},W=(()=>{try{let G=JSON.parse(localStorage.getItem(ee)||"{}");return{status:G.status&&typeof G.status=="object"?G.status:{},stars:new Set(Array.isArray(G.stars)?G.stars:[]),direction:G.direction==="normal"?"normal":"reverse",shuffled:!!G.shuffled}}catch{return{status:{},stars:new Set,direction:"reverse",shuffled:!1}}})(),Ce=()=>{try{localStorage.setItem(ee,JSON.stringify({status:W.status,stars:[...W.stars],direction:W.direction,shuffled:W.shuffled}))}catch{}},be=[{id:"all",label:"全部",match:()=>!0},{id:"grammar",label:"文法",match:G=>G.section==="文法・練習"},{id:"speaking",label:"會話",match:G=>G.section==="話す・聞く"},{id:"reading",label:"閱讀",match:G=>G.section==="読む・書く"},{id:"proper",label:"固有名詞",match:G=>G.section==="固有名詞"}].filter(G=>G.id==="all"||s.some(G.match)),Me="all",Re="all",p=[...s],f=0,w=!1,P="all",U="",ue=ne.querySelector(".intermediate-title-block");ue&&(ue.hidden=!0),I.innerHTML=`<div class="vocab-wb">
      <header class="vocab-wb-heading">
        <div>
          <p class="vocab-wb-kicker">第 ${E} 學年 · ${o(B)} · 第 ${te} 課</p>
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
            <button type="button" class="vocab-wb-speak-btn vocab-wb-card-speak" data-card-speak aria-label="朗讀這個生字" title="朗讀發音">${Te}</button>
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
            ${be.map(G=>{let He=s.filter(G.match).length;return`<button type="button" data-vocab-section="${G.id}" aria-pressed="${G.id==="all"}">${o(G.label)} ${He}</button>`}).join("")}
          </div>
        </fieldset>
        <fieldset class="vocab-setting-field">
          <legend>翻卡方向與次序</legend>
          <div class="vocab-mode-row">
            <div class="vocab-segmented">
              <button type="button" data-vocab-dir="reverse" aria-pressed="${W.direction==="reverse"}">漢字 → 假名・中文</button>
              <button type="button" data-vocab-dir="normal" aria-pressed="${W.direction==="normal"}">假名 → 漢字・中文</button>
            </div>
            <button type="button" class="vocab-wb-btn" data-vocab-shuffle aria-pressed="${W.shuffled}">${W.shuffled?"隨機模式":"循序模式"}</button>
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
    </div>`;let $e=I.querySelector("[data-vocab-card-col]"),y=I.querySelector("[data-vocab-card]"),A=I.querySelector("[data-card-speak]"),H=I.querySelector("[data-card-kicker]"),pe=I.querySelector("[data-card-front]"),ke=I.querySelector("[data-card-back]"),ce=I.querySelector("[data-flip-hint]"),xe=I.querySelector("[data-vocab-progress]"),Ee=I.querySelector('[data-act="star"]'),Z=I.querySelector("[data-star-icon]"),J=I.querySelector("[data-vocab-list-toggle]"),ye=I.querySelector("#vocab-wb-list-panel"),De=I.querySelector("[data-vocab-list]"),C=I.querySelector("[data-list-count]"),_=I.querySelector("[data-list-section]"),z=I.querySelector("[data-list-search]"),T=I.querySelector("#vocab-wb-settings"),de=I.querySelector("[data-vocab-summary]"),se=I.querySelector("[data-vocab-jump]"),Pe=I.querySelector("[data-vocab-jump-total]");K(y,"click",()=>{p.length&&(w=!w,Ye())}),K(A,"click",G=>{G.stopPropagation(),Le(p[f])}),I.querySelectorAll("[data-act]").forEach(G=>{K(G,"click",()=>{let He=p[f],Oe=G.dataset.act;if(Oe==="prev")return Ve(-1);if(Oe==="next")return Ve(1);He&&(Oe==="star"?(W.stars.has(He.id)?W.stars.delete(He.id):W.stars.add(He.id),Ce(),Ye(),ye.hidden||Qe()):(Oe==="right"||Oe==="wrong")&&(W.status[He.id]=Oe,Ce(),p.length>1?Ve(1):Ye(),ye.hidden||Qe()))})}),K(document,"keydown",G=>{if(T.open)return;let He=G.target?.tagName;["INPUT","TEXTAREA","SELECT"].includes(He)||(G.code==="Space"?(G.preventDefault(),p.length&&(w=!w,Ye())):G.key==="ArrowLeft"?Ve(-1):G.key==="ArrowRight"&&Ve(1))}),K(J,"click",()=>{let G=ye.hidden;ye.hidden=!G,$e.hidden=G,J.setAttribute("aria-expanded",String(G)),J.textContent=G?"返回記憶卡":"詞表與搜尋",G&&Qe()}),K(_,"change",()=>{P=_.value,Qe()}),K(z,"input",()=>{U=z.value,Qe()}),K(De,"click",G=>{let He=G.target.closest("[data-speak-word]");if(He){G.stopPropagation();let st=s.find(tt=>tt.id===He.dataset.speakWord);st&&Le(st);return}let Oe=G.target.closest("[data-pick-word]");if(!Oe)return;let Ae=Oe.dataset.pickWord,Xe=p.findIndex(st=>st.id===Ae);Xe>=0?(f=Xe,w=!1,Ye()):(Me="all",Re="all",ve(Ae)),ye.hidden=!0,$e.hidden=!1,J.setAttribute("aria-expanded","false"),J.textContent="詞表與搜尋"}),K(I.querySelector("[data-vocab-settings-open]"),"click",()=>T.showModal?.()),K(I.querySelector("[data-open-global-deck]"),"click",()=>{S?.(),v?.(a,"vocabulary")}),T.querySelectorAll("[data-vocab-section]").forEach(G=>{K(G,"click",()=>{Me=G.dataset.vocabSection,T.querySelectorAll("[data-vocab-section]").forEach(He=>He.setAttribute("aria-pressed",String(He===G))),ve()})}),T.querySelectorAll("[data-vocab-dir]").forEach(G=>{K(G,"click",()=>{W.direction=G.dataset.vocabDir,Ce(),T.querySelectorAll("[data-vocab-dir]").forEach(He=>He.setAttribute("aria-pressed",String(He===G))),w=!1,Ye()})}),K(T.querySelector("[data-vocab-shuffle]"),"click",G=>{W.shuffled=!W.shuffled,Ce(),G.currentTarget.setAttribute("aria-pressed",String(W.shuffled)),G.currentTarget.textContent=W.shuffled?"隨機模式":"循序模式",ve()}),T.querySelectorAll("[data-vocab-filter]").forEach(G=>{K(G,"click",()=>{Re=G.dataset.vocabFilter,T.querySelectorAll("[data-vocab-filter]").forEach(He=>He.setAttribute("aria-pressed",String(He===G))),ve()})}),K(se,"change",()=>{let G=Number(se.value);Number.isInteger(G)&&G>=1&&G<=p.length&&(f=G-1,w=!1,Ye())}),K(T.querySelector("[data-vocab-reset]"),"click",()=>{W.status={},W.stars.clear(),Ce(),Re="all",T.querySelectorAll("[data-vocab-filter]").forEach(G=>G.setAttribute("aria-pressed",String(G.dataset.vocabFilter==="all"))),ve(),ye.hidden||Qe()}),c?ve(c):ve()}if(r==="grammar"){let qe=function(){let W=s.map((be,Me)=>{let Re=Ne[`grammar:${be.id}`]||Ne[be.id],p=Array.isArray(be.examples)?be.examples:[];return`<article class="study-grammar-card" id="source-${o(be.id)}" tabindex="-1">
          <div class="study-grammar-head">
            <span class="study-grammar-num">文法 ${String(Me+1).padStart(2,"0")}</span>
            <span class="study-badges">${Ci(Re)}</span>
          </div>
          <h2 class="study-grammar-pattern" lang="ja">${o(be.pattern||be.title||"")}</h2>
          ${be.meaningZh?`<p class="study-grammar-meaning">${o(be.meaningZh)}</p>`:""}
          ${be.explanationZh?`<p class="study-grammar-explain">${o(be.explanationZh)}</p>`:""}
          ${p.length?`<div class="study-grammar-examples">
            ${p.map(f=>`<div class="study-example-row">
              <p class="study-ex-ja" lang="ja">${o(f.ja||"")}</p>
              ${f.zh?`<p class="study-ex-zh"${ee?" hidden":""}>${o(f.zh)}</p>`:""}
            </div>`).join("")}
          </div>`:""}
          ${p.length?"":bt(be)}
          <div class="study-card-foot">
            <button type="button" class="study-mini-action" data-material-review="${o(be.id)}">溫習這張卡 →</button>
          </div>
        </article>`}).join(""),Ce=i.length?`<section class="study-ref-section">
        <h3>學校補充資料</h3>
        ${i.map(be=>`<article class="study-grammar-card" id="source-${o(be.id)}" tabindex="-1">
          <h4 lang="ja">${o(be.title||be.pattern||"")}</h4>
          ${be.meaningZh?`<p class="study-grammar-meaning">${o(be.meaningZh)}</p>`:""}
          ${be.explanationZh?`<p class="study-grammar-explain">${o(be.explanationZh)}</p>`:""}
          ${bt(be)}
        </article>`).join("")}
      </section>`:"";Te.innerHTML=W+Ce},ee=!1;I.innerHTML=`<div class="study-toolbar">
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
          ${s.map((W,Ce)=>`<li><button type="button" data-jump-grammar="source-${o(W.id)}">
            <span>${String(Ce+1).padStart(2,"0")}</span>
            <span lang="ja">${o(W.pattern||W.title||"")}</span>
          </button></li>`).join("")}
        </ol>
      </aside>
    </div>`;let Te=I.querySelector("[data-grammar-list]"),Le=I.querySelector("[data-toggle-ex-zh]");K(Le,"click",()=>{ee=!ee,Le.setAttribute("aria-pressed",String(ee)),qe()}),K(I.querySelector("[data-open-deck]"),"click",()=>{S?.(),v?.(a,"grammar")}),I.querySelectorAll("[data-jump-grammar]").forEach(W=>{K(W,"click",()=>{ne.querySelector(`#${CSS.escape(W.dataset.jumpGrammar)}`)?.scrollIntoView({behavior:"smooth",block:"start"})})}),K(Te,"click",W=>{let Ce=W.target.closest("[data-material-review]");Ce&&(S?.(),v?.(a,"grammar",Ce.dataset.materialReview))}),qe()}if(r==="exercises"){let Me=function(f,w=null){Le=f;let P=w||(f==="vocab"?ee:f==="grammar"?Te:l),U=w?w.length:f==="all10"?10:5;qe=Gt(P).slice(0,Math.min(U,P.length)),W=0,Ce=null,be=[],p()},p=function(){if(!qe.length){Re.innerHTML='<p class="study-empty">本課暫時沒有可用練習題。</p>';return}if(W>=qe.length){let $e=be.filter(H=>H.correct).length,y=be.filter(H=>!H.correct).map(H=>H.q),A=Math.round($e/qe.length*100);Re.innerHTML=`<article class="study-quiz-summary">
          <p class="study-summary-score">${$e} / ${qe.length}</p>
          <h2>${A>=80?"太棒了！掌握得非常穩固":A>=60?"不錯！再重溫錯題就更穩了":"繼續加油！先看看錯題解說"}</h2>
          <p class="study-summary-pct">正確率 ${A}%</p>
          <div class="study-summary-actions">
            ${y.length?`<button type="button" class="course-primary" data-retry-wrong>重做錯題 (${y.length} 題)</button>`:""}
            <button type="button" class="${y.length?"study-pill-btn":"course-primary"}" data-restart-quiz>再來一組新題目</button>
          </div>
          <ol class="study-summary-list">
            ${be.map((H,pe)=>`<li class="${H.correct?"is-ok":"is-err"}">
              <span>${H.correct?"✓":"✗"} 第 ${pe+1} 題：${o(H.q.prompt)}</span>
              <small>正確答案：${o(H.q.options.find(ke=>ke.id===H.q.answerId)?.text||"")}</small>
            </li>`).join("")}
          </ol>
        </article>`,Re.querySelector("[data-retry-wrong]")?.addEventListener("click",()=>Me(Le,y),{signal:oe.signal}),Re.querySelector("[data-restart-quiz]")?.addEventListener("click",()=>Me(Le),{signal:oe.signal});return}let f=qe[W],w=Ce!==null,P=w&&Ce===f.answerId,U=Math.round((W+(w?1:0))/qe.length*100),ue=we(k,f.module,f.sourceId);Re.innerHTML=`<article class="study-quiz-card">
        <div class="study-quiz-head">
          <span>第 ${W+1} / ${qe.length} 題 · ${We[f.module]||"綜合"}</span>
          <span>答對 ${be.filter($e=>$e.correct).length} 題</span>
        </div>
        <div class="study-quiz-bar"><span style="width:${U}%"></span></div>
        <h2 class="study-quiz-prompt" lang="ja">${o(f.prompt)}</h2>
        <div class="study-quiz-options">
          ${f.options.map(($e,y)=>{let A="study-quiz-opt";return w&&($e.id===f.answerId?A+=" is-correct":$e.id===Ce&&(A+=" is-wrong")),`<button type="button" class="${A}" data-opt-id="${o($e.id)}" ${w?"disabled":""}>
              <span class="opt-letter">${String.fromCharCode(65+y)}</span>
              <span>${o($e.text)}</span>
            </button>`}).join("")}
        </div>
        ${w?`<div class="study-quiz-feedback ${P?"is-ok":"is-err"}">
          <strong>${P?"✓ 答對了！":`✗ 正確答案：${o(f.options.find($e=>$e.id===f.answerId)?.text||"")}`}</strong>
          ${f.explanationZh?`<p>${o(f.explanationZh)}</p>`:""}
          ${f.example?.ja?`<blockquote><p lang="ja">${o(f.example.ja)}</p><p>${o(f.example.zh||"")}</p></blockquote>`:""}
          <div class="study-feedback-foot">
            <a href="${ue}">回看本課${We[f.module]||"教材"}來源 →</a>
            <button type="button" class="course-primary" data-next-q>${W+1===qe.length?"查看練習成績 →":"下一題 →"}</button>
          </div>
        </div>`:""}
      </article>`,Re.querySelectorAll("[data-opt-id]").forEach($e=>{$e.addEventListener("click",()=>{Ce=$e.dataset.optId,be.push({q:f,answerId:Ce,correct:Ce===f.answerId}),p()},{signal:oe.signal})}),Re.querySelector("[data-next-q]")?.addEventListener("click",()=>{W+=1,Ce=null,p()},{signal:oe.signal})},ee=l.filter(f=>f.module==="vocabulary"),Te=l.filter(f=>f.module==="grammar"),Le="quick5",qe=[],W=0,Ce=null,be=[];I.innerHTML=`<div class="study-quiz-layout">
      <div class="study-quiz-main">
        <div class="study-filter-chips" data-quiz-modes role="group" aria-label="選擇練習模式">
          <button type="button" data-qmode="quick5" aria-pressed="true">⚡ 快速 5 題</button>
          <button type="button" data-qmode="vocab" aria-pressed="false" ${ee.length?"":"disabled"}>生字測驗 (${ee.length})</button>
          <button type="button" data-qmode="grammar" aria-pressed="false" ${Te.length?"":"disabled"}>文法測驗 (${Te.length})</button>
          <button type="button" data-qmode="all10" aria-pressed="false">🔥 進階 10 題</button>
        </div>
        <div class="study-quiz-stage" data-quiz-stage></div>
      </div>
      <aside class="study-quiz-aside" aria-label="本課其他練習入口">
        <div class="study-aside-card">
          <h3>本課更多練習</h3>
          <p>結合課文閱讀與課本原聲對話，完整鞏固第 ${te} 課。</p>
          <div class="study-aside-links">
            <a href="${we(k,"reading")}?mode=questions">📖 閱讀理解練習（${o(re)}）→</a>
            <a href="${we(k,"listening")}">🎧 聆聽理解練習（話す・聞く）→</a>
            <button type="button" data-aside-cards>🃏 開啟本課全部閃卡</button>
          </div>
        </div>
      </aside>
    </div>`;let Re=I.querySelector("[data-quiz-stage]");I.querySelectorAll("[data-qmode]").forEach(f=>{K(f,"click",()=>{I.querySelectorAll("[data-qmode]").forEach(w=>w.setAttribute("aria-pressed",String(w===f))),Me(f.dataset.qmode)})}),K(I.querySelector("[data-aside-cards]"),"click",()=>{S?.(),v?.(a,"all")}),Me("quick5")}let le=Y;if(c){let ee=ne.querySelector(`#source-${CSS.escape(c)}`);ee&&(le=ee,requestAnimationFrame(()=>ee.scrollIntoView({behavior:"smooth",block:"center"})))}return{focusTarget:le,dispose(){oe.abort()}}}function Yr(e){let t=(e.meaningZh||"").trim(),a=Array.isArray(e.notes)?e.notes.filter(c=>typeof c=="string"&&c.trim()):[],n="",r=t,s=t.split("；").map(c=>c.trim()).filter(Boolean);if(s.length>=2&&/(普通形|た形|意向形|禮貌形|格助詞|＋)/.test(s[0]))s.length>=3&&/(普通形|＋)/.test(s[1])?(n=`${s[0]}；${s[1]}`,r=s.slice(2).join("；")):(n=s[0],r=s.slice(1).join("；"));else{let c=/^(移動動詞た形＋ところ|意向形＋とする／しない)，(.+)$/.exec(t);if(c)n=c[1],r=c[2];else{let v=/^(意向形＋とする／しない)：(.+)$/.exec(t);v&&(n=v[1],r=v[2])}}let i=a.filter(c=>c!==n&&c!==t),l=[];for(let c of i)c.includes("初級I第21課")?l.push({text:c,href:we("y2-beginner-1-l21","grammar"),linkLabel:"初級 I 第 21 課"}):c.includes("初級II第32課")&&l.push({text:c,href:we("y3-beginner-2-l32","grammar"),linkLabel:"初級 II 第 32 課"});e.id==="y4-l5-g002"?l.push({text:"同課相關句型：比較「05 …のだろうか」（疑問／委婉詢問）與「07 …だろう・…だろうと思う」（推量）。",anchorId:"source-y4-l5-g007"}):e.id==="y4-l5-g007"?l.push({text:"同課相關句型：比較「02 …んじゃない？」（口語確認想法）與「07 …だろう・…だろうと思う」（推量）。",anchorId:"source-y4-l5-g006"}):e.id==="y4-l5-g006"&&l.push({text:"同課相關句型：比較「02 …んじゃない？」與「05 …のだろうか」。",anchorId:"source-y4-l5-g002"});let b=i.filter(c=>!c.includes("初級I第21課")&&!c.includes("初級II第32課"));return{formation:n,meaning:r||t,notes:b,comparisons:l}}function Mi(e,{lesson:t,metadata:a,type:n,records:r=[],grammarRecords:s=[],references:i=[],lessonQuestions:l=[],itemId:b=null,openReview:c,openTools:v,savePosition:$,speak:S}){let{key:m,course:k,lesson:E,title:B,previousKey:te,nextKey:re}=a,N=new AbortController,q=(F,j,h)=>F?.addEventListener(j,h,{signal:N.signal}),oe=e.ownerDocument.createElement("section");oe.id="intermediate-study-entry",oe.className="intermediate-study-shell jpy5-pilot-shell",oe.dataset.lessonKey=m,oe.dataset.view=n,oe.dataset.jpy5Pilot="true";let K='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>',V=n==="vocabulary"?"生字":n==="grammar"?"文法":"練習",ne="";n==="vocabulary"?ne=`<nav class="jpy5-secondary-nav" aria-label="生字工具">
      <button type="button" data-vocab-tab="cards" aria-pressed="true">生字卡</button>
      <button type="button" data-vocab-tab="list" aria-pressed="false">詞表與搜尋</button>
    </nav>`:n==="grammar"?ne=`<nav class="jpy5-secondary-nav" aria-label="文法工具">
      <button type="button" data-grammar-tab="notes" aria-pressed="true">文法筆記</button>
      <button type="button" data-grammar-tab="cards" aria-pressed="false">記憶卡</button>
    </nav>`:ne=`<nav class="jpy5-secondary-nav" aria-label="練習工具">
      <button type="button" data-ex-tab="practice" aria-pressed="true">本課練習</button>
      <button type="button" data-ex-tab="quiz" aria-pressed="false">文法測驗</button>
      <button type="button" data-ex-tab="history" aria-pressed="false">測驗紀錄</button>
    </nav>`,oe.innerHTML=`${Zt(a,n)}
  ${ne}
  <h1 class="book-sr-only" tabindex="-1">${V}</h1>
  <div data-jpy5-study-slot></div>
  <footer class="jpy5-bottom-footer" data-jpy5-study-footer>
    <div class="jpy5-bottom-shortcuts" data-jpy5-footer-shortcuts></div>
    <details class="jpy5-source-remarks">
      <summary>教材來源與說明</summary>
      <p data-jpy5-source-text></p>
    </details>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${Ma(te,"← 上一課",k,n)}${Ma(re,"下一課 →",k,n)}
    </nav>
  </footer>`,e.replaceChildren(oe),qt(oe,{signal:N.signal,initialSize:Ht(1.15),onOpenTools:v});let u=oe.querySelector("[data-jpy5-study-slot]"),O=oe.querySelector("[data-jpy5-footer-shortcuts]"),Y=oe.querySelector("[data-jpy5-source-text]"),I=null;if(n==="vocabulary"){let xe=function(){let C=j.matches,_=he==="list";oe.querySelectorAll("[data-vocab-tab]").forEach(z=>{z.setAttribute("aria-pressed",String(z.dataset.vocabTab===he))}),Le.classList.toggle("is-split-list",C&&_),qe.hidden=!C&&_,U.hidden=!_,_&&ye()},Ee=function(){let C=r.filter(se=>L.status[se.id]==="right").length,_=r.filter(se=>L.status[se.id]==="wrong").length,z=C+_,T=z>0?Math.round(C/z*100):0,de=L.stars.size;f.textContent=`已完成 ${z} / ${r.length} ｜ 正確率 ${T}%`,pe.innerHTML=`<span><strong>${r.length}</strong> 全部詞彙</span>
        <span><strong>${C}</strong> 答對</span>
        <span><strong>${_}</strong> 答錯</span>
        <span><strong>${de}</strong> 收藏</span>`,ke.max=String(Math.max(1,fe.length)),ke.value=fe.length?String(ae+1):"",ce.textContent=`/ ${fe.length}`},Z=function(){let C=fe[ae];if(!C){be.textContent="沒有符合條件的卡片",Me.innerHTML='<p style="color:var(--book-muted)">請在「設定」切換回「全部」或其他分類。</p>',Re.hidden=!0,p.hidden=!0,W.disabled=!0,Ce.hidden=!0,w.setAttribute("aria-pressed","false"),P.textContent="☆",Ee();return}W.disabled=!1,Ce.hidden=!1,p.hidden=!1;let _=L.status[C.id],z=_==="right"?" · ✓ 已答對":_==="wrong"?" · ✕ 待重溫":"";be.textContent=`${ae+1} / ${fe.length}${C.section?` · ${C.section}`:""}${C.category?` · ${C.category}`:""}${z}`;let T=L.direction==="reverse"&&C.kanji,de=T?C.kanji:C.kana||C.kanji,se=T?C.kana:C.kanji&&C.kanji!==C.kana?C.kanji:"";Me.innerHTML=`<div class="jpy5-card-front-main" lang="ja">${o(de)}</div>`,Re.innerHTML=`${se?`<div class="jpy5-card-back-kana" lang="ja">${o(se)}</div>`:""}
        <div class="jpy5-card-back-zh">${o(C.meaningZh||"")}</div>
        ${bt(C)}`,Re.hidden=!Ie,W.setAttribute("aria-expanded",String(Ie)),p.textContent=Ie?"點擊或按 Space 回到正面":"點擊或按 Space 翻面";let Pe=L.stars.has(C.id);w.setAttribute("aria-pressed",String(Pe)),P.textContent=Pe?"★":"☆",Ee()},J=function(C=null){let _=Te.find(T=>T.id===Se)||Te[0],z=r.filter(_.match);if(ie==="wrong"?z=z.filter(T=>L.status[T.id]==="wrong"):ie==="right"?z=z.filter(T=>L.status[T.id]==="right"):ie==="starred"&&(z=z.filter(T=>L.stars.has(T.id))),fe=L.shuffled?Gt(z):z,C){let T=fe.findIndex(de=>de.id===C);ae=T>=0?T:0}else ae=Math.min(ae,Math.max(0,fe.length-1));Ie=!1,ee(),Z(),U.hidden||ye()},ye=function(){let C=Te.find(T=>T.id===le)||Te[0],_=Ne.trim().toLowerCase(),z=r.filter(T=>C.match(T)?_?[T.kanji,T.kana,T.meaningZh,T.category].some(de=>typeof de=="string"&&de.toLowerCase().includes(_)):!0:!1);if($e.textContent=`顯示 ${z.length} / ${r.length}`,!z.length){ue.innerHTML='<p style="padding:18px;margin:0;color:var(--book-muted)">找不到符合條件的詞彙。</p>';return}ue.innerHTML=z.map((T,de)=>{let se=L.status[T.id],Pe=L.stars.has(T.id);return`<div class="jpy5-vocab-row${fe[ae]?.id===T.id?" is-current":""}" id="source-${o(T.id)}">
          <button type="button" class="jpy5-vocab-pick" data-pick-word="${o(T.id)}">
            <span class="jpy5-vocab-num">${T.sourceOrder||de+1}</span>
            <span class="jpy5-vocab-info">
              <strong class="jpy5-vocab-jp" lang="ja">${o(T.kanji||T.kana)}</strong>
              ${T.kanji&&T.kana&&T.kanji!==T.kana?`<span class="jpy5-vocab-kana" lang="ja">${o(T.kana)}</span>`:""}
              <span class="jpy5-vocab-zh">${o(T.meaningZh||"")}</span>
              <span class="jpy5-vocab-meta">
                ${T.category?`<span>${o(T.category)}</span>`:""}
                ${T.section?`<span>${o(T.section)}</span>`:""}
                ${Pe?"<span>★ 收藏</span>":""}
                ${se==="right"?"<span>✓ 已答對</span>":se==="wrong"?"<span>✕ 待重溫</span>":""}
              </span>
            </span>
          </button>
          <button type="button" class="jpy5-row-speak" data-speak-word="${o(T.id)}" aria-label="朗讀 ${o(T.kanji||T.kana)}" title="朗讀發音">${K}</button>
        </div>`}).join("")},De=function(C){fe.length&&(ae=(ae+C+fe.length)%fe.length,Ie=!1,ee(),Z(),U.hidden||ye())},F=`jp-study-vocab-wb-v2:${m}`,j=window.matchMedia("(min-width: 960px)");Y.textContent=`大家的日本語 ${k}，第 ${E} 課學校詞彙表（共 ${r.length} 詞）。翻卡進度與收藏儲存在本機瀏覽器。`,O.innerHTML='<button type="button" data-open-global-deck>開啟跨課閃卡 →</button>',q(O.querySelector("[data-open-global-deck]"),"click",()=>{$?.(),c?.(t,"vocabulary")});let h=C=>{if(!C)return;let _=C.kana||C.kanji||"";if(_){if(typeof S=="function"){S(_);return}try{window.speechSynthesis?.cancel();let z=new SpeechSynthesisUtterance(_);z.lang="ja-JP",window.speechSynthesis?.speak(z)}catch{}}},L=(()=>{try{let C=JSON.parse(localStorage.getItem(F)||"{}");return{status:C.status&&typeof C.status=="object"?C.status:{},stars:new Set(Array.isArray(C.stars)?C.stars:[]),direction:C.direction==="normal"?"normal":"reverse",shuffled:!!C.shuffled,cardIdx:Number.isInteger(C.cardIdx)?C.cardIdx:0,listQuery:typeof C.listQuery=="string"?C.listQuery:"",listSection:typeof C.listSection=="string"?C.listSection:"all"}}catch{return{status:{},stars:new Set,direction:"reverse",shuffled:!1,cardIdx:0,listQuery:"",listSection:"all"}}})(),Se="all",ie="all",fe=[...r],ae=Math.min(Math.max(0,L.cardIdx),Math.max(0,r.length-1)),Ie=!1,he="cards",Ne=L.listQuery,le=L.listSection,ee=()=>{try{localStorage.setItem(F,JSON.stringify({status:L.status,stars:[...L.stars],direction:L.direction,shuffled:L.shuffled,cardIdx:ae,listQuery:Ne,listSection:le}))}catch{}},Te=[{id:"all",label:"全部",match:()=>!0},{id:"grammar",label:"文法",match:C=>C.section==="文法・練習"},{id:"speaking",label:"會話",match:C=>C.section==="話す・聞く"},{id:"reading",label:"閱讀",match:C=>C.section==="読む・書く"},{id:"proper",label:"固有名詞",match:C=>C.section==="固有名詞"}].filter(C=>C.id==="all"||r.some(C.match));u.innerHTML=`<main class="jpy5-workbook" data-vocab-wb>
      <section class="jpy5-vocab-layout" aria-label="生字學習">
        <div class="jpy5-vocab-card-col" data-vocab-card-col>
          <div class="jpy5-flashcard-wrap">
            <button type="button" class="jpy5-flashcard" data-vocab-card aria-expanded="false" aria-label="點擊翻面">
              <span class="jpy5-flashcard-kicker" data-card-kicker></span>
              <div data-card-front></div>
              <div class="jpy5-card-back" data-card-back hidden></div>
              <small class="jpy5-card-flip-hint" data-flip-hint>點擊或按 Space 翻面</small>
            </button>
            <button type="button" class="jpy5-card-speak" data-card-speak aria-label="朗讀這個生字" title="朗讀發音">${K}</button>
          </div>

          <div class="jpy5-card-actions" role="group" aria-label="記憶卡操作">
            <button type="button" class="is-primary" data-act="prev" aria-label="上一張"><span aria-hidden="true">←</span><small>上一張</small></button>
            <button type="button" class="is-danger" data-act="wrong" aria-label="答錯"><span aria-hidden="true">✕</span><small>答錯</small></button>
            <button type="button" data-act="star" aria-label="收藏" aria-pressed="false"><span aria-hidden="true" data-star-icon>☆</span><small>收藏</small></button>
            <button type="button" class="is-primary" data-act="right" aria-label="答對"><span aria-hidden="true">✓</span><small>答對</small></button>
            <button type="button" class="is-primary" data-act="next" aria-label="下一張"><span aria-hidden="true">→</span><small>下一張</small></button>
          </div>

          <div class="jpy5-under-actions">
            <button type="button" class="jpy5-settings-btn" data-vocab-settings-open aria-haspopup="dialog" aria-controls="l05-vocab-settings">${fn}<span>設定</span></button>
            <div class="jpy5-stats-line" data-vocab-stats></div>
          </div>
        </div>

        <section class="jpy5-vocab-list-panel" id="l05-vocab-list-panel" aria-label="詞表與搜尋" hidden>
          <div class="jpy5-vocab-list-head">
            <h2>詞彙表</h2>
            <span data-list-count role="status"></span>
          </div>
          <div class="jpy5-vocab-list-tools">
            <input type="search" data-list-search placeholder="假名、漢字或中文" aria-label="搜尋詞彙" value="${o(Ne)}">
            <select data-list-section aria-label="詞彙表分類">
              ${Te.map(C=>`<option value="${C.id}"${le===C.id?" selected":""}>${C.id==="all"?"全部分類":o(C.label)}</option>`).join("")}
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
            ${Te.map(C=>`<button type="button" data-vocab-section="${C.id}" aria-pressed="${C.id==="all"}">${o(C.label)} ${r.filter(C.match).length}</button>`).join("")}
          </div>
        </fieldset>
        <fieldset class="vocab-setting-field">
          <legend>翻卡方向與次序</legend>
          <div class="vocab-mode-row">
            <div class="vocab-segmented">
              <button type="button" data-vocab-dir="reverse" aria-pressed="${L.direction==="reverse"}">漢字 → 假名・中文</button>
              <button type="button" data-vocab-dir="normal" aria-pressed="${L.direction==="normal"}">假名 → 漢字・中文</button>
            </div>
            <button type="button" class="jpy5-secondary-btn" data-vocab-shuffle aria-pressed="${L.shuffled}">${L.shuffled?"隨機模式":"循序模式"}</button>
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
    </main>`;let Le=u.querySelector("[data-vocab-wb]"),qe=u.querySelector("[data-vocab-card-col]"),W=u.querySelector("[data-vocab-card]"),Ce=u.querySelector("[data-card-speak]"),be=u.querySelector("[data-card-kicker]"),Me=u.querySelector("[data-card-front]"),Re=u.querySelector("[data-card-back]"),p=u.querySelector("[data-flip-hint]"),f=u.querySelector("[data-vocab-stats]"),w=u.querySelector('[data-act="star"]'),P=u.querySelector("[data-star-icon]"),U=u.querySelector("#l05-vocab-list-panel"),ue=u.querySelector("[data-vocab-list]"),$e=u.querySelector("[data-list-count]"),y=u.querySelector("[data-list-search]"),A=u.querySelector("[data-list-section]"),H=u.querySelector("#l05-vocab-settings"),pe=u.querySelector("[data-vocab-summary]"),ke=u.querySelector("[data-vocab-jump]"),ce=u.querySelector("[data-vocab-jump-total]");oe.querySelectorAll("[data-vocab-tab]").forEach(C=>{q(C,"click",()=>{he=C.dataset.vocabTab==="list"?"list":"cards",xe()})}),q(j,"change",xe),q(W,"click",()=>{fe.length&&(Ie=!Ie,Z())}),q(Ce,"click",C=>{C.stopPropagation(),h(fe[ae])}),u.querySelectorAll("[data-act]").forEach(C=>{q(C,"click",()=>{let _=fe[ae],z=C.dataset.act;if(z==="prev")return De(-1);if(z==="next")return De(1);_&&(z==="star"?(L.stars.has(_.id)?L.stars.delete(_.id):L.stars.add(_.id),ee(),Z(),U.hidden||ye()):(z==="right"||z==="wrong")&&(L.status[_.id]=z,ee(),fe.length>1?De(1):Z(),U.hidden||ye()))})}),q(oe.ownerDocument,"keydown",C=>{if(H.open)return;let _=C.target?.tagName;["INPUT","TEXTAREA","SELECT"].includes(_)||(C.code==="Space"?(C.preventDefault(),fe.length&&(Ie=!Ie,Z())):C.key==="ArrowLeft"?De(-1):C.key==="ArrowRight"&&De(1))}),q(A,"change",()=>{le=A.value,ee(),ye()}),q(y,"input",()=>{Ne=y.value,ee(),ye()}),q(ue,"click",C=>{let _=C.target.closest("[data-speak-word]");if(_){C.stopPropagation();let se=r.find(Pe=>Pe.id===_.dataset.speakWord);se&&h(se);return}let z=C.target.closest("[data-pick-word]");if(!z)return;let T=z.dataset.pickWord,de=fe.findIndex(se=>se.id===T);de>=0?(ae=de,Ie=!1,ee(),Z()):(Se="all",ie="all",J(T)),j.matches?ye():(he="cards",xe())}),q(u.querySelector("[data-vocab-settings-open]"),"click",()=>H.showModal?.()),H.querySelectorAll("[data-vocab-section]").forEach(C=>{q(C,"click",()=>{Se=C.dataset.vocabSection,H.querySelectorAll("[data-vocab-section]").forEach(_=>_.setAttribute("aria-pressed",String(_===C))),J()})}),H.querySelectorAll("[data-vocab-dir]").forEach(C=>{q(C,"click",()=>{L.direction=C.dataset.vocabDir,ee(),H.querySelectorAll("[data-vocab-dir]").forEach(_=>_.setAttribute("aria-pressed",String(_===C))),Ie=!1,Z()})}),q(H.querySelector("[data-vocab-shuffle]"),"click",C=>{L.shuffled=!L.shuffled,ee(),C.currentTarget.setAttribute("aria-pressed",String(L.shuffled)),C.currentTarget.textContent=L.shuffled?"隨機模式":"循序模式",J()}),H.querySelectorAll("[data-vocab-filter]").forEach(C=>{q(C,"click",()=>{ie=C.dataset.vocabFilter,H.querySelectorAll("[data-vocab-filter]").forEach(_=>_.setAttribute("aria-pressed",String(_===C))),J()})}),q(ke,"change",()=>{let C=Number(ke.value);Number.isInteger(C)&&C>=1&&C<=fe.length&&(ae=C-1,Ie=!1,ee(),Z())}),q(H.querySelector("[data-vocab-reset]"),"click",()=>{L.status={},L.stars.clear(),ae=0,ie="all",H.querySelectorAll("[data-vocab-filter]").forEach(C=>C.setAttribute("aria-pressed",String(C.dataset.vocabFilter==="all"))),J()}),J(b||r[ae]?.id),xe()}if(n==="grammar"){let ae=function(){let y=r.map((H,pe)=>{let ke=Array.isArray(H.examples)?H.examples:[],ce=Yr(H);return`<article class="jpy5-note-card" id="source-${o(H.id)}" tabindex="-1">
          <div class="jpy5-note-topline">
            <span class="jpy5-note-num">${String(pe+1).padStart(2,"0")}</span>
            <span>${o(H.section||"文法・練習")}</span>
          </div>
          <h2 class="jpy5-note-pattern" lang="ja">${o(H.pattern||H.title||"")}</h2>
          <p class="jpy5-note-meaning">${o(ce.meaning)}</p>
          ${ce.formation?`<div class="jpy5-note-formation"><strong>接續</strong>${o(ce.formation)}</div>`:""}
          ${H.explanationZh?`<p style="margin:0 0 12px;line-height:1.75">${o(H.explanationZh)}</p>`:""}
          ${ke.length?`<div class="jpy5-note-examples">
            ${ke.map(xe=>`<div class="jpy5-note-example">
              <p class="jpy5-note-ex-ja" lang="ja">${o(xe.ja||"")}</p>
              ${xe.zh?`<p class="jpy5-note-ex-zh"${h?" hidden":""}>${o(xe.zh)}</p>`:""}
            </div>`).join("")}
          </div>`:""}
          ${ce.notes.length?`<div class="jpy5-note-extra">
            <ul>${ce.notes.map(xe=>`<li>${o(xe)}</li>`).join("")}</ul>
          </div>`:""}
          ${ce.comparisons.length?`<div class="jpy5-note-extra">
            <strong>相關句型對照</strong>
            <ul style="margin-top:4px">${ce.comparisons.map(xe=>`<li>${o(xe.text)}${xe.href?` <a href="${xe.href}">${o(xe.linkLabel)} →</a>`:xe.anchorId?` <a href="#${o(xe.anchorId)}" data-jump-note="${o(xe.anchorId)}">查看對照 →</a>`:""}</li>`).join("")}</ul>
          </div>`:""}
        </article>`}).join(""),A=i.length?i.map(H=>`<article class="jpy5-note-card" id="source-${o(H.id)}" tabindex="-1">
        <div class="jpy5-note-topline"><span class="jpy5-note-num">補充</span><span>學校補充資料</span></div>
        <h2 class="jpy5-note-pattern" lang="ja">${o(H.title||H.pattern||"")}</h2>
        ${H.meaningZh?`<p class="jpy5-note-meaning">${o(H.meaningZh)}</p>`:""}
        ${bt(H)}
      </article>`).join(""):"";ie.innerHTML=y+A},P=function(){let y=r.filter(ye=>he.status[ye.id]==="right").length,A=r.filter(ye=>he.status[ye.id]==="wrong").length,H=y+A,pe=H>0?Math.round(y/H*100):0;Re.textContent=`已完成 ${H} / ${r.length} ｜ 正確率 ${pe}%`;let ke=le[ee];if(!ke){W.textContent="沒有符合條件的句型卡",Ce.innerHTML='<p style="color:var(--book-muted)">請在「設定」切換回「全部」。</p>',be.hidden=!0,Me.hidden=!0,qe.disabled=!0;return}qe.disabled=!1,Me.hidden=!1;let ce=Yr(ke),xe=Array.isArray(ke.examples)&&ke.examples[0]?ke.examples[0]:null,Ee=he.status[ke.id],Z=Ee==="right"?" · ✓ 已答對":Ee==="wrong"?" · ✕ 待重溫":"";W.textContent=`${ee+1} / ${le.length} · ${ke.section||"文法・練習"}${Z}`,he.dir==="ja-zh"?(Ce.innerHTML=`<div class="jpy5-card-front-main is-grammar" lang="ja">${o(ke.pattern||"")}</div>`,be.innerHTML=`<div class="jpy5-card-back-zh">${o(ce.meaning)}</div>
          ${ce.formation?`<div class="jpy5-note-formation" style="width:100%;text-align:left"><strong>接續</strong>${o(ce.formation)}</div>`:""}
          ${xe?`<div class="jpy5-note-extra" style="width:100%;text-align:left"><p lang="ja" style="margin:0;font-family:var(--book-ja)">${o(xe.ja)}</p>${xe.zh?`<p style="margin:4px 0 0;color:var(--book-muted)">${o(xe.zh)}</p>`:""}</div>`:""}`):(Ce.innerHTML=`<div class="jpy5-card-back-zh">${o(ce.meaning)}</div>`,be.innerHTML=`<div class="jpy5-card-back-kana" lang="ja">${o(ke.pattern||"")}</div>
          ${ce.formation?`<div class="jpy5-note-formation" style="width:100%;text-align:left"><strong>接續</strong>${o(ce.formation)}</div>`:""}
          ${xe?`<div class="jpy5-note-extra" style="width:100%;text-align:left"><p lang="ja" style="margin:0;font-family:var(--book-ja)">${o(xe.ja)}</p></div>`:""}`),be.hidden=!Te,qe.setAttribute("aria-expanded",String(Te)),Me.textContent=Te?"點擊或按 Space 回到正面":"點擊或按 Space 翻面";let J=he.stars.has(ke.id);p.setAttribute("aria-pressed",String(J)),f.textContent=J?"★":"☆"},U=function(){let y=[...r];Ne==="wrong"?y=y.filter(A=>he.status[A.id]==="wrong"):Ne==="right"?y=y.filter(A=>he.status[A.id]==="right"):Ne==="starred"&&(y=y.filter(A=>he.stars.has(A.id))),le=he.shuffled?Gt(y):y,ee=Math.min(ee,Math.max(0,le.length-1)),Te=!1,Le(),P()},ue=function(y){le.length&&(ee=(ee+y+le.length)%le.length,Te=!1,Le(),P())},F=`jp-study-grammar-wb-v1:${m}`;Y.textContent=`大家的日本語 ${k}，第 ${E} 課學校文法講義（g_2_${String(E).padStart(2,"0")}.pdf，共 ${r.length} 項句型）。`,O.innerHTML=`<a href="${we(m,"exercises")}">開始本課文法測驗 →</a>
      <button type="button" data-open-global-grammar>開啟跨課文法閃卡 →</button>`,q(O.querySelector("[data-open-global-grammar]"),"click",()=>{$?.(),c?.(t,"grammar")});let j="notes",h=!1;u.innerHTML=`<div class="jpy5-dir-layout" data-grammar-pane="notes">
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
        <button type="button" class="jpy5-settings-btn" data-gcard-settings-open aria-haspopup="dialog" aria-controls="l05-grammar-settings">${fn}<span>設定</span></button>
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
    </div>`;let D=u.querySelector('[data-grammar-pane="notes"]'),L=u.querySelector('[data-grammar-pane="cards"]'),Se=u.querySelector("[data-grammar-notes-main]"),ie=u.querySelector("[data-grammar-cards-list]"),fe=u.querySelector("[data-toggle-ex-zh]");ae(),I=xa({host:D,sidebarMount:Se,title:"句型目錄",ariaLabel:"本課句型目錄",idPrefix:"l05-grammar-toc",signal:N.signal,items:r.map((y,A)=>({targetId:`source-${y.id}`,badge:Vt[A]||String(A+1),label:y.pattern||y.title||"",lang:"ja"}))}),q(fe,"click",()=>{h=!h,fe.setAttribute("aria-pressed",String(h)),ae()}),q(ie,"click",y=>{let A=y.target.closest("[data-jump-note]");if(!A)return;y.preventDefault(),oe.querySelector(`#${CSS.escape(A.dataset.jumpNote)}`)?.scrollIntoView({behavior:"smooth",block:"start"})});let he=(()=>{try{let y=JSON.parse(localStorage.getItem(F)||"{}");return{status:y.status&&typeof y.status=="object"?y.status:{},stars:new Set(Array.isArray(y.stars)?y.stars:[]),dir:y.dir==="zh-ja"?"zh-ja":"ja-zh",shuffled:!!y.shuffled,idx:Number.isInteger(y.idx)?y.idx:0}}catch{return{status:{},stars:new Set,dir:"ja-zh",shuffled:!1,idx:0}}})(),Ne="all",le=[...r],ee=Math.min(Math.max(0,he.idx),Math.max(0,r.length-1)),Te=!1,Le=()=>{try{localStorage.setItem(F,JSON.stringify({status:he.status,stars:[...he.stars],dir:he.dir,shuffled:he.shuffled,idx:ee}))}catch{}},qe=u.querySelector("[data-gcard]"),W=u.querySelector("[data-gcard-kicker]"),Ce=u.querySelector("[data-gcard-front]"),be=u.querySelector("[data-gcard-back]"),Me=u.querySelector("[data-gcard-hint]"),Re=u.querySelector("[data-gcard-stats]"),p=u.querySelector('[data-gact="star"]'),f=u.querySelector("[data-gstar-icon]"),w=u.querySelector("#l05-grammar-settings");q(qe,"click",()=>{le.length&&(Te=!Te,P())}),u.querySelectorAll("[data-gact]").forEach(y=>{q(y,"click",()=>{let A=le[ee],H=y.dataset.gact;if(H==="prev")return ue(-1);if(H==="next")return ue(1);A&&(H==="star"?(he.stars.has(A.id)?he.stars.delete(A.id):he.stars.add(A.id),Le(),P()):(H==="right"||H==="wrong")&&(he.status[A.id]=H,Le(),le.length>1?ue(1):P()))})}),q(u.querySelector("[data-gcard-settings-open]"),"click",()=>w.showModal?.()),w.querySelectorAll("[data-gdir]").forEach(y=>{y.setAttribute("aria-pressed",String(y.dataset.gdir===he.dir)),q(y,"click",()=>{he.dir=y.dataset.gdir,w.querySelectorAll("[data-gdir]").forEach(A=>A.setAttribute("aria-pressed",String(A===y))),Te=!1,Le(),P()})});let $e=w.querySelector("[data-gshuffle]");$e.setAttribute("aria-pressed",String(he.shuffled)),$e.textContent=he.shuffled?"隨機模式":"循序模式",q($e,"click",()=>{he.shuffled=!he.shuffled,$e.setAttribute("aria-pressed",String(he.shuffled)),$e.textContent=he.shuffled?"隨機模式":"循序模式",U()}),w.querySelectorAll("[data-gfilter]").forEach(y=>{q(y,"click",()=>{Ne=y.dataset.gfilter,w.querySelectorAll("[data-gfilter]").forEach(A=>A.setAttribute("aria-pressed",String(A===y))),U()})}),q(w.querySelector("[data-greset]"),"click",()=>{he.status={},he.stars.clear(),ee=0,Ne="all",w.querySelectorAll("[data-gfilter]").forEach(y=>y.setAttribute("aria-pressed",String(y.dataset.gfilter==="all"))),U()}),q(oe.ownerDocument,"keydown",y=>{if(j!=="cards"||w.open)return;let A=y.target?.tagName;["INPUT","TEXTAREA","SELECT"].includes(A)||(y.code==="Space"?(y.preventDefault(),le.length&&(Te=!Te,P())):y.key==="ArrowLeft"?ue(-1):y.key==="ArrowRight"&&ue(1))}),oe.querySelectorAll("[data-grammar-tab]").forEach(y=>{q(y,"click",()=>{j=y.dataset.grammarTab==="cards"?"cards":"notes",oe.querySelectorAll("[data-grammar-tab]").forEach(A=>A.setAttribute("aria-pressed",String(A.dataset.grammarTab===j))),D.hidden=j!=="notes",L.hidden=j!=="cards",j==="notes"?I?.updateActive():I?.closeSheet(!1)})}),U()}if(n==="exercises"){let ae=function(w,P){if(!P.length)return;let U=ie();for(let y of P)y.correct?U.delete(y.q.id):U.add(y.q.id);fe(U);let ue=L(),$e=P.filter(y=>y.correct).length;ue.unshift({id:`${Date.now()}`,at:new Date().toISOString(),label:w,score:$e,total:P.length,items:P.map(y=>({prompt:y.q.prompt,chosen:y.q.options.find(A=>A.id===y.answerId)?.text||"",correctText:y.q.options.find(A=>A.id===y.q.answerId)?.text||"",correct:y.correct}))}),Se(ue)},Te=function(w){Ie=["practice","quiz","history"].includes(w)?w:"practice",oe.querySelectorAll("[data-ex-tab]").forEach(P=>{P.setAttribute("aria-pressed",String(P.dataset.exTab===Ie))}),he.forEach(P=>{P.hidden=P.dataset.exPane!==Ie}),Ie==="history"&&f(),Ie==="quiz"&&!le.hasChildNodes()&&Re()},Le=function(w,{label:P,questions:U,examMode:ue=!1,onRestart:$e,onRetryWrong:y,onBackToSetup:A}){let H=0,pe=null,ke=[],ce=!1;function xe(){if(!U.length){w.innerHTML=`<div class="jpy5-empty-card"><p>目前篩選條件下沒有符合的題目。</p>${A?'<button type="button" class="jpy5-secondary-btn" data-back-setup>返回測驗設定</button>':""}</div>`,w.querySelector("[data-back-setup]")?.addEventListener("click",A,{signal:N.signal});return}if(H>=U.length){ce||(ce=!0,ae(P,ke));let C=ke.filter(T=>T.correct).length,_=ke.filter(T=>!T.correct).map(T=>T.q),z=Math.round(C/U.length*100);w.innerHTML=`<article class="jpy5-quiz-setup">
            <p style="margin:0;color:var(--book-muted);font-size:.88rem">${o(P)}完成</p>
            <p style="margin:4px 0 6px;color:var(--book-primary);font:750 2.2rem/1.2 var(--book-sans);font-variant-numeric:tabular-nums">${C} / ${U.length}</p>
            <p style="margin:0 0 16px;color:var(--book-muted);font-size:.9rem">正確率 ${z}%</p>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px">
              ${_.length?`<button type="button" class="jpy5-primary-btn" data-run-wrong>重做錯題（${_.length} 題）</button>`:""}
              <button type="button" class="${_.length?"jpy5-secondary-btn":"jpy5-primary-btn"}" data-run-again>再做一組</button>
              ${A?'<button type="button" class="jpy5-secondary-btn" data-back-setup>調整測驗設定</button>':""}
            </div>
            <div class="jpy5-history-list">
              ${ke.map((T,de)=>{let se=T.q.options.find(ve=>ve.id===T.q.answerId)?.text||"",Pe=T.q.options.find(ve=>ve.id===T.answerId)?.text||"";return`<div class="jpy5-feedback-box${T.correct?"":" is-wrong"}" style="margin:0">
                  <strong>${T.correct?"答對":"答錯"} · 第 ${de+1} 題：</strong><span lang="ja" style="font-family:var(--book-ja)">${o(T.q.prompt)}</span>
                  ${T.correct?"":`<div style="margin-top:4px;color:var(--book-accent)">你的答案：${o(Pe)}</div>`}
                  <div style="margin-top:2px;color:var(--book-muted)">正確答案：${o(se)}</div>
                </div>`}).join("")}
            </div>
          </article>`,w.querySelector("[data-run-wrong]")?.addEventListener("click",()=>y(_),{signal:N.signal}),w.querySelector("[data-run-again]")?.addEventListener("click",()=>$e(),{signal:N.signal}),w.querySelector("[data-back-setup]")?.addEventListener("click",()=>A?.(),{signal:N.signal});return}let Ee=U[H],Z=pe!==null&&!ue,J=Z&&pe===Ee.answerId,ye=Math.round((H+(Z?1:0))/U.length*100),De=we(m,Ee.module,Ee.sourceId);w.innerHTML=`<article class="jpy5-question-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;color:var(--book-muted);font-size:.85rem">
            <span>第 ${H+1} / ${U.length} 題 · ${o(P)}</span>
            <div style="display:flex;align-items:center;gap:10px">
              ${ue?"":`<span>答對 ${ke.filter(C=>C.correct).length} 題</span>`}
              ${A?'<button type="button" class="jpy5-secondary-btn" data-back-setup style="min-height:36px;padding:4px 10px;font-size:.8rem">設定</button>':""}
            </div>
          </div>
          <div class="jpy5-progress-bar"><span style="width:${ye}%"></span></div>
          <h2 class="jpy5-question-prompt" lang="ja">${o(Ee.prompt)}</h2>
          <div class="jpy5-choice-grid${Ee.options.length===2?" is-binary":""}">
            ${Ee.options.map((C,_)=>{let z="jpy5-choice-btn";return Z&&(C.id===Ee.answerId?z+=" is-correct":C.id===pe&&(z+=" is-wrong")),`<button type="button" class="${z}" data-opt-id="${o(C.id)}"${Z?" disabled":""}>
                ${Ee.options.length===2?"":`<span class="jpy5-choice-letter">${String.fromCharCode(65+_)}</span>`}
                <span>${o(C.text)}</span>
              </button>`}).join("")}
          </div>
          ${Z?`<div class="jpy5-feedback-box${J?"":" is-wrong"}">
            <strong>${J?"答對了":`正確答案：${o(Ee.options.find(C=>C.id===Ee.answerId)?.text||"")}`}</strong>
            ${Ee.explanationZh?`<p style="margin:6px 0 0">${o(Ee.explanationZh)}</p>`:""}
            ${Ee.example?.ja?`<blockquote><p lang="ja" style="margin:0">${o(Ee.example.ja)}</p>${Ee.example.zh?`<p style="margin:2px 0 0">${o(Ee.example.zh)}</p>`:""}</blockquote>`:""}
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:12px">
              <a href="${De}" style="color:var(--book-primary);font-weight:650;font-size:.86rem">回看本課${We[Ee.module]||"文法"}來源 →</a>
              <button type="button" class="jpy5-primary-btn" data-next-q>${H+1===U.length?"查看練習結果":"下一題"}</button>
            </div>
          </div>`:""}
        </article>`,w.querySelectorAll("[data-opt-id]").forEach(C=>{C.addEventListener("click",()=>{pe=C.dataset.optId,ke.push({q:Ee,answerId:pe,correct:pe===Ee.answerId}),ue&&(H+=1,pe=null),xe()},{signal:N.signal})}),w.querySelector("[data-next-q]")?.addEventListener("click",()=>{H+=1,pe=null,xe()},{signal:N.signal}),w.querySelector("[data-back-setup]")?.addEventListener("click",()=>A?.(),{signal:N.signal})}xe()},W=function(w=null){let P=w||Gt(D).slice(0,Math.min(qe,D.length)),U=w?`錯題重溫（${P.length} 題）`:qe===10?"本課進階 10 題":"本課快速 5 題";Le(Ne,{label:U,questions:P,examMode:!1,onRestart:()=>W(),onRetryWrong:ue=>W(ue)})},Re=function(){let w=ie(),P=h.filter(U=>w.has(U.id)).length;le.innerHTML=`<div class="jpy5-quiz-setup">
        <h2>第 ${E} 課文法測驗（共 ${h.length} 題）</h2>
        <div class="jpy5-setup-group">
          <span class="jpy5-setup-label">作答模式</span>
          <div class="jpy5-setup-options">
            <button type="button" class="jpy5-setup-chip" data-qsetup-exam="false" aria-pressed="${!Ce}">即時解說</button>
            <button type="button" class="jpy5-setup-chip" data-qsetup-exam="true" aria-pressed="${Ce}">模擬測驗（交卷後計分）</button>
          </div>
        </div>
        <div class="jpy5-setup-group">
          <span class="jpy5-setup-label">題目數量</span>
          <div class="jpy5-setup-options">
            ${[10,20,h.length].filter((U,ue,$e)=>U>0&&$e.indexOf(U)===ue).map(U=>`<button type="button" class="jpy5-setup-chip" data-qsetup-limit="${U}" aria-pressed="${be===U}">${U===h.length?`全部 ${U} 題`:`${U} 題`}</button>`).join("")}
          </div>
        </div>
        <div class="jpy5-setup-group">
          <span class="jpy5-setup-label">句型範圍</span>
          <div class="jpy5-setup-options">
            <button type="button" class="jpy5-setup-chip" data-qsetup-scope="all" aria-pressed="${Me==="all"}">全部句型（${h.length}）</button>
            ${P?`<button type="button" class="jpy5-setup-chip" data-qsetup-scope="wrong" aria-pressed="${Me==="wrong"}">曾答錯題目（${P}）</button>`:""}
            ${s.map((U,ue)=>{let $e=h.filter(y=>y.sourceId===U.id).length;return $e?`<button type="button" class="jpy5-setup-chip" data-qsetup-scope="${o(U.id)}" aria-pressed="${Me===U.id}" lang="ja">${Vt[ue]||ue+1} ${o(U.pattern)}（${$e}）</button>`:""}).join("")}
          </div>
        </div>
        <button type="button" class="jpy5-primary-btn" data-start-full-quiz>開始文法測驗</button>
      </div>`,le.querySelectorAll("[data-qsetup-exam]").forEach(U=>{U.addEventListener("click",()=>{Ce=U.dataset.qsetupExam==="true",Re()},{signal:N.signal})}),le.querySelectorAll("[data-qsetup-limit]").forEach(U=>{U.addEventListener("click",()=>{be=Number(U.dataset.qsetupLimit)||10,Re()},{signal:N.signal})}),le.querySelectorAll("[data-qsetup-scope]").forEach(U=>{U.addEventListener("click",()=>{Me=U.dataset.qsetupScope,Re()},{signal:N.signal})}),le.querySelector("[data-start-full-quiz]")?.addEventListener("click",()=>p(),{signal:N.signal})},p=function(w=null){let P=[...h];if(w)P=w;else{if(Me==="wrong"){let ue=ie();P=P.filter($e=>ue.has($e.id))}else Me!=="all"&&(P=P.filter(ue=>ue.sourceId===Me));P=Gt(P).slice(0,Math.min(be,P.length))}let U=Ce?`文法模擬測驗（${P.length} 題）`:`文法測驗（${P.length} 題）`;Le(le,{label:U,questions:P,examMode:Ce,onRestart:()=>p(),onRetryWrong:ue=>p(ue),onBackToSetup:()=>Re()})},f=function(){let w=L();if(!w.length){ee.innerHTML=`<div class="jpy5-empty-card">
          <h2 style="margin:0 0 8px;font-size:1.12rem">暫時未有測驗紀錄</h2>
          <p style="margin:0 0 16px;color:var(--book-muted)">完成「本課練習」或「文法測驗」後，成績與答題明細會自動儲存在這裏。</p>
          <button type="button" class="jpy5-primary-btn" data-go-quiz>前往文法測驗</button>
        </div>`,ee.querySelector("[data-go-quiz]")?.addEventListener("click",()=>Te("quiz"),{signal:N.signal});return}ee.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;color:var(--book-muted);font-size:.85rem">
        <span>共 ${w.length} 次測驗紀錄</span>
        <button type="button" class="jpy5-secondary-btn" data-clear-history style="color:var(--book-accent)">清除紀錄</button>
      </div>
      <div class="jpy5-history-list">
        ${w.map(P=>{let U=P.total>0?Math.round(P.score/P.total*100):0,ue=new Date(P.at).toLocaleString("zh-HK",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"});return`<article class="jpy5-history-card">
            <div class="jpy5-history-head">
              <div>
                <span class="jpy5-history-score">${P.score} / ${P.total}</span>
                <span class="jpy5-history-meta" style="margin-left:8px">${U}% · ${o(P.label)}</span>
              </div>
              <span class="jpy5-history-meta">${o(ue)}</span>
            </div>
            ${Array.isArray(P.items)&&P.items.length?`<details>
              <summary>查看題目明細（${P.items.length} 題）</summary>
              <div style="display:grid;gap:6px;margin-top:8px;font-size:.86rem">
                ${P.items.map(($e,y)=>`<div>
                  <strong>${$e.correct?"✓":"✕"} ${y+1}.</strong> <span lang="ja" style="font-family:var(--book-ja)">${o($e.prompt)}</span>
                  <div style="color:var(--book-muted)">${$e.correct?`答案：${o($e.correctText)}`:`你的答案：${o($e.chosen)} ｜ 正確：${o($e.correctText)}`}</div>
                </div>`).join("")}
              </div>
            </details>`:""}
          </article>`}).join("")}
      </div>`,ee.querySelector("[data-clear-history]")?.addEventListener("click",()=>{try{localStorage.removeItem(F)}catch{}f()},{signal:N.signal})},F=`jp-study-quiz-history-v1:${m}`,j=`jp-study-quiz-wrong-v1:${m}`,h=l.filter(w=>w.module==="grammar"),D=h.length?h:l;Y.textContent=`依據第 ${E} 課學校文法與例句編製（共 ${h.length} 道文法題；本課生字測驗題庫建立前暫不顯示）。`,O.innerHTML=`<a href="${we(m,"reading")}?mode=questions">閱讀課後練習（${o(B)}）→</a>
      <a href="${we(m,"listening")}">聽力課本活動（話す・聞く）→</a>
      <button type="button" data-footer-all-cards>開啟跨課閃卡 →</button>`,q(O.querySelector("[data-footer-all-cards]"),"click",()=>{$?.(),c?.(t,"all")});let L=()=>{try{let w=JSON.parse(localStorage.getItem(F)||"[]");return Array.isArray(w)?w:[]}catch{return[]}},Se=w=>{try{localStorage.setItem(F,JSON.stringify(w.slice(0,30)))}catch{}},ie=()=>{try{let w=JSON.parse(localStorage.getItem(j)||"[]");return new Set(Array.isArray(w)?w:[])}catch{return new Set}},fe=w=>{try{localStorage.setItem(j,JSON.stringify([...w]))}catch{}};u.innerHTML=`<main class="jpy5-workbook">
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
    </main>`;let Ie="practice",he=[...u.querySelectorAll("[data-ex-pane]")],Ne=u.querySelector("[data-quick-stage]"),le=u.querySelector("[data-full-quiz-stage]"),ee=u.querySelector("[data-history-stage]");oe.querySelectorAll("[data-ex-tab]").forEach(w=>{q(w,"click",()=>Te(w.dataset.exTab))});let qe=5;u.querySelectorAll("[data-quick-count]").forEach(w=>{q(w,"click",()=>{qe=Number(w.dataset.quickCount)||5,u.querySelectorAll("[data-quick-count]").forEach(P=>P.setAttribute("aria-pressed",String(P===w))),W()})}),W();let Ce=!1,be=10,Me="all"}let x=oe.querySelector("h1");if(b){let F=oe.querySelector(`#source-${CSS.escape(b)}`);F&&(x=F,requestAnimationFrame(()=>F.scrollIntoView({behavior:"smooth",block:"center"})))}return{focusTarget:x,dispose(){I?.dispose(),N.abort()}}}var Ur=Object.freeze({"y1-beginner-1-l01":{v:31,g:7,s:"名詞 1の名詞 2"},"y1-beginner-1-l02":{v:48,g:6,s:"はい、そうです。 いいえ、そうじゃありません。 / いいえ、違います"},"y1-beginner-1-l03":{v:44,g:4,s:"ここ/そこ/あそこ"},"y1-beginner-1-l04":{v:53,g:6,s:"名詞句 ＶＳ 動詞句"},"y1-beginner-1-l05":{v:60,g:7,s:"[場所]へ行きます/来ます/帰ります"},"y1-beginner-1-l06":{v:51,g:7,s:"[目的語]をＶます"},"y1-beginner-1-l07":{v:45,g:5,s:"[道具]でＶます"},"y1-beginner-1-l08":{v:56,g:7,s:"形容詞文"},"y1-beginner-1-l09":{v:54,g:6,s:"Ｎが好きです/嫌いです"},"y1-beginner-1-l10":{v:47,g:6,s:"[場所]にＮがあります/います"},"y1-beginner-1-l11":{v:61,g:5,s:"Ｎが/を[助数詞]Ｖ"},"y1-beginner-1-l12":{v:49,g:4,s:"形容詞文と名詞文の過去時制"},"y1-beginner-1-l13":{v:31,g:5,s:"Ｎが欲しいです"},"y1-beginner-1-l14":{v:45,g:5,s:"動詞の分類"},"y1-beginner-1-l15":{v:22,g:4,s:"Ｖいます"},"y1-beginner-1-l16":{v:51,g:6,s:"Ｖ1、Ｖ2、それから、～"},"y1-beginner-1-l17":{v:35,g:5,s:"動詞の｢ない形｣"},"y1-beginner-1-l18":{v:27,g:6,s:"動詞の｢辞書形｣"},"y1-beginner-1-l19":{v:24,g:4,s:"動詞の｢た形｣"},"y1-beginner-1-l20":{v:22,g:1,s:"丁寧形 ＶＳ 普通形"},"y2-beginner-1-l21":{v:50,g:4,s:"普通形＋と思います"},"y2-beginner-1-l22":{v:30,g:4,s:"名詞修飾"},"y2-beginner-1-l23":{v:25,g:4,s:"～とき、～"},"y2-beginner-1-l24":{v:18,g:2,s:"授受動詞：物の授受"},"y2-beginner-1-l25":{v:15,g:3,s:"～ら、～"},"y2-beginner-2-l26":{v:46,g:3,s:"～んです"},"y2-beginner-2-l27":{v:44,g:6,s:"可能動詞の作り方"},"y2-beginner-2-l28":{v:53,g:3,s:"Ｖ1ながらＶ2"},"y2-beginner-2-l29":{v:48,g:5,s:"自動詞 ＶＳ 他動詞"},"y2-beginner-2-l30":{v:48,g:4,s:"Ｖあります"},"y2-beginner-2-l31":{v:39,g:6,s:"動詞の｢意向形｣"},"y2-beginner-2-l32":{v:55,g:6,s:"Ｖ／Ｖない＋ほうがいいです"},"y2-beginner-2-l33":{v:50,g:6,s:"動詞の｢命令形｣と｢禁止形｣"},"y2-beginner-2-l34":{v:50,g:4,s:"Ｖ1／Ｎの＋とおりに、Ｖ2"},"y2-beginner-2-l35":{v:49,g:5,s:"｢条件形｣の作り方"},"y2-beginner-2-l36":{v:39,g:5,s:"Ｖ1／Ｖ1ない＋ように、Ｖ2"},"y2-beginner-2-l37":{v:60,g:5,s:"受身動詞"},"y2-beginner-2-l38":{v:57,g:2,s:"名詞化的｢の｣"},"y2-beginner-2-l39":{v:48,g:3,s:"～て、～"},"y2-beginner-2-l40":{v:61,g:5,s:"～か、～"},"y3-beginner-2-l41":{v:58,g:4,s:"授受動詞：物の授受"},"y3-beginner-2-l42":{v:53,g:3,s:"～ために、Ｖ2"},"y3-beginner-2-l43":{v:25,g:3,s:"～そうです"},"y3-beginner-2-l44":{v:43,g:4,s:"～すぎます"},"y3-beginner-2-l45":{v:28,g:2,s:"～場合は、～"},"y3-beginner-2-l46":{v:32,g:3,s:"～ところです"},"y3-beginner-2-l47":{v:34,g:3,s:"～そうです"},"y3-beginner-2-l48":{v:22,g:4,s:"使役動詞"},"y3-beginner-2-l49":{v:34,g:5,s:"敬語"},"y3-beginner-2-l50":{v:33,g:2,s:"｢謙譲語 I｣"},"y3-intermediate-1-l01":{v:98,g:9,s:"畳"},"y3-intermediate-1-l02":{v:78,g:6,s:"外来語"},"y3-intermediate-1-l03":{v:78,g:6,s:"時間よ、止まれ！"},"y3-intermediate-1-l04":{v:93,g:10,s:"電話嫌い"}});var es="jp-study-y13-vocab-view-v1",Ri=Object.freeze({"y3-intermediate-1-l01":"畳","y3-intermediate-1-l02":"外来語","y3-intermediate-1-l03":"時間よ、止まれ！","y3-intermediate-1-l04":"電話嫌い"}),Gr='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',Pa=e=>!!(e&&e.schoolYear>=1&&e.schoolYear<=3),mt=e=>!!e?.book?.startsWith("中級");function da(e){return e&&(Ri[e.key]||ot(e.key)?.title)||""}function vn(e,t){if(!e)return"";let a=da(e),n=`${e.book} 第 ${e.lesson} 課${a?`・${a}`:""}`;return t&&e.schoolYear!==t.schoolYear?`第 ${e.schoolYear} 學年 · ${n}`:n}function ts(e){return mt(e)?Object.entries(We):[["vocabulary","生字"],["grammar","文法"],["listening","會話"],["exercises","練習"]]}function Pi(){try{let e=localStorage.getItem(es);if(e==="cards"||e==="list")return e}catch{}return"list"}function zi(e){try{localStorage.setItem(es,e)}catch{}}function Jt(e){return String(e||"").replace(/[\s\u3000・、。,.()（）「」『』\[\]]/g,"").trim()}function Jr(e){let t=String(e||"").trim(),a=t.match(/^[｛{][^｝}]+[｝}]\s*[＋+]\s*(.+?)[。．]?$/);if(a&&a[1]){let n=a[1].trim();if(n.length>=1&&n.length<=18)return{shortTitle:/^[～〜…・]/.test(n)?n:`～${n}`,formation:t}}return{shortTitle:t,formation:""}}function Wr(e,t){let a=String(e||"").trim(),n=String(t||"").trim();if(!a)return{lead:n,detail:""};if(!n)return{lead:a,detail:""};let r=Jt(a),s=Jt(n);return s===r||s.startsWith(r)?{lead:n,detail:""}:r.startsWith(s)?{lead:a,detail:""}:{lead:a,detail:n}}function Qr(e){if(Array.isArray(e.subpatterns)&&e.subpatterns.length)for(let t of e.subpatterns){if(Array.isArray(t.examples)&&t.examples.length)return{example:t.examples[0],fromSubpattern:!0};if(Array.isArray(t.children)){for(let a of t.children)if(Array.isArray(a.examples)&&a.examples.length)return{example:a.examples[0],fromSubpattern:!0}}}return Array.isArray(e.examples)&&e.examples.length?{example:e.examples[0],fromSubpattern:!1}:null}function ca(e,t=!1){if(!e)return"";if(typeof e=="string")return`<div class="y13-example"><p class="y13-example-ja" lang="ja">${o(e)}</p></div>`;let a=e.ja||e.text||"",n=e.zh||e.meaningZh||"";return`<div class="y13-example">
    ${a?`<p class="y13-example-ja" lang="ja">${o(a)}</p>`:""}
    ${n?`<p class="y13-example-zh"${t?" hidden":""}>${o(n)}</p>`:""}
  </div>`}function hn(e){return e?typeof e=="string"?`<div class="y13-note-box"><p>${o(e)}</p></div>`:Array.isArray(e)&&e.length?`<div class="y13-note-box"><ul>${e.map(t=>`<li>${typeof t=="string"?o(t):ct(t)}</li>`).join("")}</ul></div>`:typeof e=="object"?`<div class="y13-note-box">${ct(e)}</div>`:"":""}function as(e,{depth:t=0,openByDefault:a=!1,hideZh:n=!1}={}){let r=[];e.number&&r.push(e.number),e.pattern?r.push(e.pattern):e.title&&r.push(e.title);let s=r.join(" ").trim()||"用法細項",i=Array.isArray(e.examples)?e.examples:[],l=Array.isArray(e.children)?e.children:[],b=l.length>0,c=i.length,v=`
    ${e.explanationZh?`<p class="y13-sub-explain">${o(e.explanationZh)}</p>`:""}
    ${e.meaningZh&&e.meaningZh!==e.explanationZh?`<p class="y13-sub-explain">${o(e.meaningZh)}</p>`:""}
    ${e.notes?hn(e.notes):""}
    ${e.table?`<div class="y13-sub-extra">${ct(e.table)}</div>`:""}
    ${i.length?`<div class="y13-example-list">${i.map($=>ca($,n)).join("")}</div>`:""}
    ${b?`<div class="y13-sub-children">${l.map($=>as($,{depth:t+1,openByDefault:!0,hideZh:n})).join("")}</div>`:""}
  `;return t>0?`<div class="y13-child-group">
      <h4 class="y13-child-title" lang="ja">${o(s)}</h4>
      ${v}
    </div>`:`<details class="y13-subpattern"${a?" open":""}>
    <summary>
      <span class="y13-sub-heading" lang="ja">${o(s)}</span>
      ${c?`<span class="y13-sub-count">${c} 例句</span>`:b?`<span class="y13-sub-count">${l.length} 細項</span>`:""}
    </summary>
    <div class="y13-sub-body">${v}</div>
  </details>`}function kn(e,t,a,{title:n}={}){let r=(t||[]).filter(c=>c.schoolYear===e.schoolYear),s=[...new Set(r.map(c=>c.book))],i=n||da(e),l=ts(e),b=c=>a==="reading"&&!mt(c)?"listening":a;return`<header class="y13-study-header" data-y13-header>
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
          ${s.map(c=>{let v=r.filter($=>$.book===c);return`<p class="y13-menu-book">${o(c)}</p>
              ${v.map($=>{let S=da($);return`<a href="${we($.key,b($))}"${$.key===e.key?' aria-current="page"':""}>
                  <span>第 ${$.lesson} 課</span>
                  ${S?`<span lang="ja">${o(S)}</span>`:`<span class="y13-menu-book-sub">${o($.book)}</span>`}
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
        ${l.map(([c,v])=>`<a href="${we(e.key,c)}"${c===a?' class="active" aria-current="page"':""}>${v}</a>`).join("")}
      </div>
    </nav>
  </header>`}function $n(e,{signal:t,onOpenTools:a,onSizeChange:n}={}){return qt(e,{signal:t,initialSize:Ht(1.15),onOpenTools:a,onSizeChange:n})}function Ra(e,t,a,n){let r=(s,i)=>{if(!s)return"";let l=n==="reading"&&!mt(s)?"listening":n;return`<a class="y13-neighbour-link" href="${we(s.key,l)}">
      <span class="y13-neighbour-dir">${i}</span>
      <span class="y13-neighbour-title">${o(vn(s,e))}</span>
    </a>`};return!t&&!a?"":`<nav class="y13-neighbours" aria-label="按教材次序轉課">
    ${r(t,"← 上一課")}
    ${r(a,"下一課 →")}
  </nav>`}function Xr(e,t){let a=[...new Set(e.map(i=>i.source?.filename).filter(Boolean))],n=[...new Set(e.map(i=>i.source?.page).filter(i=>i!=null&&i!==""))],r=t?sa(t):"unverified",s=t?ka(t):"未核對";return!a.length&&!t?.evidence?"":`<details class="y13-source-disclosure">
    <summary>資料來源與核對狀態</summary>
    <div class="y13-source-body">
      <p><span class="y13-status-pill status-${r}">${o(s)}</span></p>
      ${a.length?`<p>教材檔案：${o(a.join("、"))}${n.length?`（第 ${o(n.join(", "))} 頁）`:""}</p>`:""}
      ${t?.evidence?`<p>${o(t.evidence)}</p>`:""}
    </div>
  </details>`}function ns(e,{lesson:t,catalog:a,previousLesson:n,nextLesson:r,type:s,records:i=[],references:l=[],itemId:b=null,openReview:c,openTools:v,savePosition:$,speak:S,startLessonExercises:m,mountListening:k}){let E=new AbortController,{signal:B}=E,te=t.modules[s],re=e.ownerDocument.createElement("section");re.id="y13-study-entry",re.tabIndex=-1,re.dataset.y13Study="true",re.dataset.lessonKey=t.key,re.dataset.module=s,re.innerHTML=`${kn(t,a,s)}
    <div class="y13-main">
      <div class="y13-prose" data-y13-body></div>
      <div class="y13-prose y13-bottom-block" data-y13-bottom></div>
    </div>`,e.replaceChildren(re),$n(re,{signal:B,onOpenTools:v});let N=re.querySelector("[data-y13-body]"),q=re.querySelector("[data-y13-bottom]"),oe=re;if(s==="vocabulary"){let K=b?"list":Pi(),V="",ne=0,u=!1,O=()=>{let Y=V.trim().toLowerCase(),I=Y?i.filter(j=>String(j.kanji||"").toLowerCase().includes(Y)||String(j.kana||"").toLowerCase().includes(Y)||String(j.meaningZh||"").toLowerCase().includes(Y)||String(j.category||"").toLowerCase().includes(Y)):i,x=`<div class="y13-segmented" role="tablist" aria-label="生字檢視方式">
        <button type="button" role="tab" data-vocab-view="cards" aria-selected="${K==="cards"}">生字卡</button>
        <button type="button" role="tab" data-vocab-view="list" aria-selected="${K==="list"}">詞表與搜尋</button>
      </div>`;if(K==="list"){let j=I.length?`<ul class="y13-vocab-list">${I.map(h=>{let D=!!(h.kanji&&h.kanji.trim()),L=D?h.kanji:h.kana||"",Se=!!(D&&h.kana&&Jt(h.kanji)!==Jt(h.kana)),ie=!!(h.notes||Array.isArray(h.examples)&&h.examples.length||h.supplementary);return`<li class="y13-vocab-row" id="source-${o(h.id)}" tabindex="-1">
                <div class="y13-vocab-main">
                  <div class="y13-vocab-head">
                    <span class="y13-vocab-term" lang="ja">${o(L)}</span>
                    ${Se?`<span class="y13-vocab-kana" lang="ja">${o(h.kana)}</span>`:""}
                  </div>
                  <p class="y13-vocab-meaning">${o(h.meaningZh||"")}</p>
                  ${ie?`<details class="y13-vocab-more">
                    <summary>補充</summary>
                    <div class="y13-vocab-more-body">
                      ${h.category?`<p class="y13-meta-line">分類：${o(h.category)}</p>`:""}
                      ${h.notes?hn(h.notes):""}
                      ${Array.isArray(h.examples)&&h.examples.length?`<div class="y13-example-list">${h.examples.map(fe=>ca(fe,!1)).join("")}</div>`:""}
                      ${h.supplementary?`<div class="y13-sub-extra">${ct(Object.fromEntries(Object.entries(h.supplementary).filter(([fe])=>fe!=="contentSource")))}</div>`:""}
                      ${h.sourceText?`<p class="y13-source-raw">教材原文：${o(h.sourceText)}</p>`:""}
                    </div>
                  </details>`:""}
                </div>
                <div class="y13-vocab-actions">
                  ${S?`<button type="button" class="y13-icon-btn" data-speak="${o(h.kana||L)}" aria-label="朗讀 ${o(L)}" title="朗讀">${Gr}</button>`:""}
                  <button type="button" class="y13-mini-btn" data-material-review="${o(h.id)}">溫習</button>
                </div>
              </li>`}).join("")}</ul>`:'<p class="y13-empty">找不到符合搜尋條件的生字。</p>';N.innerHTML=`${x}
          <div class="y13-search-bar">
            <input type="search" data-vocab-search value="${o(V)}" placeholder="搜尋假名、漢字或中文（共 ${i.length} 詞）" aria-label="搜尋本課生字">
            ${V?'<button type="button" class="y13-clear-btn" data-vocab-clear aria-label="清除搜尋">清除</button>':""}
          </div>
          ${j}`}else{let j=i.length,h=i[ne]||null,D=!!(h?.kanji&&h.kanji.trim()),L=h?D?h.kanji:h.kana||"":"",Se=!!(h&&D&&h.kana&&Jt(h.kanji)!==Jt(h.kana));N.innerHTML=`${x}
          ${h?`<div class="y13-card-stage">
            <div class="y13-card-meta">
              <span>${ne+1} / ${j}</span>
              ${h.category?`<span>${o(h.category)}</span>`:""}
            </div>
            <div class="y13-flashcard${u?" is-flipped":""}" data-vocab-card role="button" tabindex="0" aria-label="點擊翻面查看意思">
              ${S?`<button type="button" class="y13-card-speak" data-speak="${o(h.kana||L)}" aria-label="朗讀 ${o(L)}">${Gr}</button>`:""}
              <div class="y13-card-front">
                <p class="y13-card-word" lang="ja">${o(L)}</p>
                ${u?"":'<p class="y13-card-hint">點擊卡片顯示讀音與中文</p>'}
              </div>
              ${u?`<div class="y13-card-back">
                ${Se?`<p class="y13-card-reading" lang="ja">${o(h.kana)}</p>`:""}
                <p class="y13-card-meaning">${o(h.meaningZh||"")}</p>
              </div>`:""}
            </div>
            <div class="y13-card-controls">
              <button type="button" data-card-prev ${ne<=0?"disabled":""}>上一張</button>
              <button type="button" class="y13-primary-btn" data-card-flip>${u?"隱藏答案":"顯示答案"}</button>
              <button type="button" data-card-next ${ne>=j-1?"disabled":""}>下一張</button>
            </div>
            <div class="y13-card-footer-actions">
              <button type="button" class="y13-secondary-btn" data-material-review="${o(h.id)}">溫習這張卡</button>
              <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
            </div>
          </div>`:'<p class="y13-empty">本課暫無生字卡片。</p>'}`}N.querySelector("[data-vocab-search]")?.addEventListener("input",j=>{V=j.target.value;let h=j.target.selectionStart;O();let D=N.querySelector("[data-vocab-search]");D&&(D.focus(),typeof h=="number"&&D.setSelectionRange(h,h))})};if(N.addEventListener("click",Y=>{let I=Y.target.closest("[data-vocab-view]");if(I){let j=I.dataset.vocabView;j&&j!==K&&(K=j,zi(K),O());return}if(Y.target.closest("[data-vocab-clear]")){V="",O();return}let x=Y.target.closest("[data-speak]");if(x){Y.stopPropagation(),S?.(x.dataset.speak);return}let F=Y.target.closest("[data-material-review]");if(F){Y.stopPropagation(),$?.(),c(t,"vocabulary",F.dataset.materialReview);return}if(Y.target.closest("[data-open-lesson-cards]")){$?.(),c(t,"vocabulary");return}if(Y.target.closest("[data-card-prev]")){ne>0&&(ne-=1,u=!1,O());return}if(Y.target.closest("[data-card-next]")){ne<i.length-1&&(ne+=1,u=!1,O());return}(Y.target.closest("[data-card-flip]")||Y.target.closest("[data-vocab-card]"))&&(u=!u,O())},{signal:B}),N.addEventListener("keydown",Y=>{(Y.key==="Enter"||Y.key===" ")&&Y.target.closest("[data-vocab-card]")&&(Y.preventDefault(),u=!u,O())},{signal:B}),O(),q.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
        ${t.modules.exercises?.available?`<a class="y13-link-btn" href="${we(t.key,"exercises")}">用五題重溫這課 →</a>`:""}
      </div>
      ${Xr(i,te)}
      ${Ra(t,n,r,"vocabulary")}`,q.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{$?.(),c(t,"vocabulary")},{signal:B}),b){let Y=re.querySelector(`#source-${CSS.escape(b)}`);Y?(Y.classList.add("is-highlighted"),oe=Y):N.insertAdjacentHTML("afterbegin",'<p class="y13-notice" role="status" data-missing-source>這課暫未找到指定項目，可查看下方教材。</p>')}}else if(s==="grammar"){let K="notes",V=!1,ne=0,u=!1,O=sa(te),Y=()=>{let I=`<div class="y13-segmented" role="tablist" aria-label="文法檢視方式">
        <button type="button" role="tab" data-grammar-view="notes" aria-selected="${K==="notes"}">文法筆記</button>
        <button type="button" role="tab" data-grammar-view="cards" aria-selected="${K==="cards"}">記憶卡</button>
      </div>`;if(K==="notes"){let x=`<div class="y13-grammar-toolbar">
          <div class="y13-grammar-meta">
            <span class="y13-count-label">共 ${i.length} 項句型</span>
            ${O!=="verified"?`<span class="y13-status-pill status-${O}">${o(ka(te))}</span>`:""}
          </div>
          <button type="button" class="y13-toggle-pill" data-toggle-zh aria-pressed="${V}">${V?"顯示例句翻譯":"隱藏例句翻譯"}</button>
        </div>`,F=i.map((h,D)=>{let{shortTitle:L,formation:Se}=Jr(h.pattern),{lead:ie,detail:fe}=Wr(h.meaningZh,h.explanationZh),ae=Qr(h),Ie=Array.isArray(h.subpatterns)&&h.subpatterns.length>0,he=!Ie&&Array.isArray(h.examples)?h.examples.slice(1):[],Ne=Ie&&h.subpatterns.some(ee=>Array.isArray(ee.children)&&ee.children.length),le=["table","comparison","transformations","reference","sections","content"].filter(ee=>h[ee]?.length||h[ee]&&typeof h[ee]=="object");return`<article class="y13-grammar-card" id="source-${o(h.id)}" tabindex="-1">
            <div class="y13-grammar-head">
              <span class="y13-grammar-num">${String(D+1).padStart(2,"0")}</span>
              <h2 class="y13-grammar-title" lang="ja">${o(L)}</h2>
            </div>
            ${Se?`<div class="y13-formation" lang="ja">${o(Se)}</div>`:""}
            ${ie?`<p class="y13-grammar-explain">${o(ie)}</p>`:""}
            ${fe?`<p class="y13-grammar-explain y13-grammar-explain-sub">${o(fe)}</p>`:""}
            ${ae?`<div class="y13-lead-example">${ca(ae.example,V)}</div>`:""}
            ${h.notes?hn(h.notes):""}
            ${Ie?`<div class="y13-subpattern-list">
              ${h.subpatterns.map((ee,Te)=>as(ee,{depth:0,openByDefault:Ne&&Te===0,hideZh:V})).join("")}
            </div>`:""}
            ${he.length?`<details class="y13-subpattern">
              <summary><span class="y13-sub-heading">更多例句</span><span class="y13-sub-count">${he.length} 句</span></summary>
              <div class="y13-sub-body"><div class="y13-example-list">${he.map(ee=>ca(ee,V)).join("")}</div></div>
            </details>`:""}
            ${le.length?`<details class="y13-subpattern">
              <summary><span class="y13-sub-heading">補充表格與比較</span></summary>
              <div class="y13-sub-body">${le.map(ee=>`<div class="y13-sub-extra">${ct(h[ee])}</div>`).join("")}</div>
            </details>`:""}
            ${h.supplementary?`<details class="y13-subpattern">
              <summary><span class="y13-sub-heading">補充說明</span></summary>
              <div class="y13-sub-body">${ct(Object.fromEntries(Object.entries(h.supplementary).filter(([ee])=>ee!=="contentSource")))}</div>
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
          </article>`}).join(""),j=l.length?`<section class="y13-references lesson-references">
              <details class="y13-source-disclosure">
                <summary>學校補充資料（${l.length}）</summary>
                <div class="y13-source-body">${l.map(h=>`<article class="y13-ref-item" id="source-${o(h.id)}" tabindex="-1">
                  <h3>${o(h.title||h.category||"補充資料")}</h3>
                  ${h.explanationZh?`<p>${o(h.explanationZh)}</p>`:""}
                  ${ct(h.table||h.sections||h.content)}
                </article>`).join("")}</div>
              </details>
            </section>`:'<div class="lesson-references"></div>';N.innerHTML=`${I}${x}<div class="y13-grammar-list">${F}</div>${j}`}else{let x=i.length,F=i[ne]||null,j=F?Jr(F.pattern):{shortTitle:"",formation:""},{lead:h}=F?Wr(F.meaningZh,F.explanationZh):{lead:""},D=F?Qr(F)?.example:null;N.innerHTML=`${I}
          ${F?`<div class="y13-card-stage">
            <div class="y13-card-meta">
              <span>${ne+1} / ${x}</span>
              <span>文法記憶卡</span>
            </div>
            <div class="y13-flashcard y13-flashcard-grammar${u?" is-flipped":""}" data-grammar-card role="button" tabindex="0" aria-label="點擊翻面查看解說">
              <div class="y13-card-front">
                <p class="y13-card-word y13-card-pattern" lang="ja">${o(j.shortTitle)}</p>
                ${j.formation?`<p class="y13-card-formation" lang="ja">${o(j.formation)}</p>`:""}
                ${u?"":'<p class="y13-card-hint">點擊卡片顯示解說與例句</p>'}
              </div>
              ${u?`<div class="y13-card-back">
                ${h?`<p class="y13-card-meaning">${o(h)}</p>`:""}
                ${D?ca(D,!1):""}
              </div>`:""}
            </div>
            <div class="y13-card-controls">
              <button type="button" data-card-prev ${ne<=0?"disabled":""}>上一張</button>
              <button type="button" class="y13-primary-btn" data-card-flip>${u?"隱藏答案":"顯示答案"}</button>
              <button type="button" data-card-next ${ne>=x-1?"disabled":""}>下一張</button>
            </div>
            <div class="y13-card-footer-actions">
              <button type="button" class="y13-secondary-btn" data-material-review="${o(F.id)}">溫習這張卡</button>
              <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
            </div>
          </div>`:'<p class="y13-empty">本課暫無文法記憶卡。</p>'}`}};if(N.addEventListener("click",I=>{let x=I.target.closest("[data-grammar-view]");if(x){let j=x.dataset.grammarView;j&&j!==K&&(K=j,Y());return}if(I.target.closest("[data-toggle-zh]")){V=!V,Y();return}let F=I.target.closest("[data-material-review]");if(F){I.stopPropagation(),$?.(),c(t,"grammar",F.dataset.materialReview);return}if(I.target.closest("[data-open-lesson-cards]")){$?.(),c(t,"grammar");return}if(I.target.closest("[data-card-prev]")){ne>0&&(ne-=1,u=!1,Y());return}if(I.target.closest("[data-card-next]")){ne<i.length-1&&(ne+=1,u=!1,Y());return}(I.target.closest("[data-card-flip]")||I.target.closest("[data-grammar-card]"))&&(u=!u,Y())},{signal:B}),Y(),q.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
        ${t.modules.exercises?.available?`<a class="y13-link-btn" href="${we(t.key,"exercises")}">用五題重溫這課 →</a>`:""}
      </div>
      ${Xr(i,te)}
      ${Ra(t,n,r,"grammar")}`,q.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{$?.(),c(t,"grammar")},{signal:B}),b){let I=re.querySelector(`#source-${CSS.escape(b)}`);I?(I.classList.add("is-highlighted"),oe=I):N.insertAdjacentHTML("afterbegin",'<p class="y13-notice" role="status" data-missing-source>這課暫未找到指定項目，可查看下方教材。</p>')}}else if(s==="listening"){let K=!!(te?.audioId||te?.online),V=K?"課本原聲":"合成朗讀（原創練習）",ne=K?"本課提供課本原聲錄音，可配合下方練習重溫。":"本課暫無課本會話原聲，以下為系統合成朗讀與原創聆聽練習，並非課本原聲會話。",u=!mt(t)&&!!t.reading;N.innerHTML=`<div class="y13-source-banner" data-audio-origin="${K?"textbook":"tts"}">
        <span class="y13-status-pill ${K?"status-verified":"status-online"}">${V}</span>
        <p>${ne}</p>
      </div>
      ${u?`<div class="y13-extended-card">
        <div>
          <strong>延伸閱讀</strong>
          <p>以本課句型與生字編寫的原創閱讀短文與理解題。</p>
        </div>
        <a class="y13-link-btn" href="${we(t.key,"reading")}">前往延伸閱讀 →</a>
      </div>`:""}
      <div id="lesson-module-content" class="y13-listening-mount"></div>`,q.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
        ${t.modules.exercises?.available?`<a class="y13-link-btn" href="${we(t.key,"exercises")}">用五題重溫這課 →</a>`:""}
      </div>
      ${Ra(t,n,r,"listening")}`,q.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{$?.(),c(t,"listening")},{signal:B}),typeof k=="function"&&k(N.querySelector("#lesson-module-content"))}else s==="exercises"&&(N.innerHTML=`<article class="y13-exercise-card">
        <p class="y13-exercise-meta">原創練習 · 可選題目 ${te?.count??0} 題</p>
        <p class="y13-exercise-desc">作答後可查看繁中解說、教材例句與原課連結。</p>
        <div class="y13-exercise-actions">
          <button type="button" class="y13-primary-btn" id="start-lesson-exercises" ${te?.available?"":"disabled"}>開始本課五題</button>
          ${mt(t)&&t.reading?`<a class="y13-link-btn" href="${we(t.key,"reading")}?mode=questions">做本課閱讀理解 →</a>`:""}
        </div>
      </article>`,N.querySelector("#start-lesson-exercises")?.addEventListener("click",()=>{m?.()},{signal:B}),q.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
      </div>
      ${Ra(t,n,r,"exercises")}`,q.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{$?.(),c(t,"exercises")},{signal:B}));return{focusTarget:oe,dispose(){E.abort()}}}var rs="jp-study-y13-home-pick-y";function Ni(e){try{return localStorage.getItem(`${rs}${e}`)||""}catch{return""}}function Hi(e,t){try{localStorage.setItem(`${rs}${e}`,t)}catch{}}var Bi={vocabulary:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16v12H4z M7 4h14v12 M8 11h8 M8 15h5"/></svg>',grammar:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14v16H5z M8 8h8 M8 12h8 M8 16h5"/></svg>',reading:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h6a3 3 0 0 1 3 3v12a4 4 0 0 0-3-2H3z M21 5h-6a3 3 0 0 0-3 3v12a4 4 0 0 1 3-2h6z"/></svg>',listening:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-3a8 8 0 0 1 16 0v3 M4 12h3v7H5a1 1 0 0 1-1-1z M20 12h-3v7h2a1 1 0 0 0 1-1z"/></svg>',exercises:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 15-1 5 5-1L20 8l-4-4z M13 7l4 4 M13 20h7"/></svg>'};function wn(e,{catalog:t,activeYear:a,recentEntries:n=[],byKey:r}){let s=t.filter(V=>V.schoolYear===a),i=[...new Set(s.map(V=>V.book))],l=n.find(V=>r.get(V.key)?.schoolYear===a),b=Ni(a),c=s.find(V=>V.key===b)||l&&r.get(l.key)||s[0],v=V=>{let ne=Ur[V.key];return{v:V.modules?.vocabulary?.count||ne?.v||0,g:V.modules?.grammar?.count||ne?.g||0,s:da(V)||ne?.s||""}},$=V=>mt(V)?"reading":"vocabulary",S=(V,ne)=>!mt(V)&&ne==="listening"?"會話":We[ne]||ne,m=V=>{let ne=v(V),u=ts(V),O=$(V);return{enterHref:we(V.key,O),titleHtml:`<span class="y13-home-book-tag">${o(V.book)} · 第 ${V.lesson} 課</span>${ne.s?`<span class="y13-home-sub-ja" lang="ja">${o(ne.s)}</span>`:""}`,modulesHtml:u.map(([Y,I])=>`<a class="y13-home-mod-link" href="${we(V.key,Y)}" data-module="${Y}">
        ${Bi[Y]||""}<span>${I}</span><span class="y13-home-mod-arrow" aria-hidden="true">→</span>
      </a>`).join(""),tabCount:u.length}},k=m(c),E=n[0]||null,B=E?r.get(E.key):null,te=B?da(B):"",re=!!(B&&B.schoolYear!==a);e.innerHTML=`<div class="y13-home-shell" data-y13-home="true" data-active-year="${a}">
    <header class="y13-home-header">
      <div class="y13-home-brand">
        <p class="y13-home-eyebrow">大家的日本語 · 第 1–4 學年</p>
        <h1>日本語溫習室</h1>
      </div>
      <nav class="course-year-cards y13-year-pills" data-course-nav="years" aria-label="按學年瀏覽">
        ${[1,2,3,4].map(V=>`<a class="course-year-card" data-course-year="${V}" href="${nt(V)}"
          aria-expanded="${a===V}" aria-controls="course-list"><b>第 ${V} 學年</b><span>${t.filter(ne=>ne.schoolYear===V).length} 課</span></a>`).join("")}
      </nav>
    </header>

    <section class="y13-home-picker" aria-labelledby="y13-picker-heading">
      <div class="y13-home-picker-head">
        <select class="y13-home-select" data-y13-home-select aria-label="選擇課次">
          ${i.map(V=>{let ne=s.filter(u=>u.book===V);return`<optgroup label="${o(V)}">${ne.map(u=>{let O=v(u),Y=`第 ${u.lesson} 課${O.s?` · ${O.s}`:""}`;return`<option value="${o(u.key)}"${u.key===c.key?" selected":""}>${o(Y)}</option>`}).join("")}</optgroup>`}).join("")}
        </select>
        <a class="y13-home-enter" data-y13-home-enter href="${k.enterHref}">進入本課 <span aria-hidden="true">→</span></a>
      </div>
      <h2 id="y13-picker-heading" class="y13-home-lesson-title" data-y13-home-title>${k.titleHtml}</h2>
      <nav class="y13-home-modules" data-y13-home-modules data-count="${k.tabCount}" aria-label="本課學習功能">
        ${k.modulesHtml}
      </nav>
    </section>

    ${B?`<section class="y13-resume-bar" data-course-nav="recent" aria-label="繼續上次學習">
      <a class="y13-resume-link" href="${we(E.key,E.module,E.itemId)}" data-resume-reader="${o(E.readerPosition||"")}">
        <span class="y13-resume-tag">繼續上次${re?` · 第 ${B.schoolYear} 學年`:""}</span>
        <strong class="y13-resume-text">${o(B.book)} 第 ${B.lesson} 課${te?`・${o(te)}`:""} · ${S(B,E.module)}</strong>
        <span class="y13-resume-arrow" aria-hidden="true">→</span>
      </a>
    </section>`:""}

    <section id="course-list" class="y13-dir-groups" data-course-nav="directory" tabindex="-1" aria-label="第 ${a} 學年全部課次">
      ${i.map(V=>{let ne=s.filter(I=>I.book===V),u=ne[0]?.lesson,O=ne[ne.length-1]?.lesson,Y=u&&O?`第 ${u}–${O} 課`:`${ne.length} 課`;return`<section class="y13-dir-group">
          <div class="y13-dir-group-head">
            <h3>${o(V)}</h3>
            <span>${Y}</span>
          </div>
          <ul class="y13-dir-list">
            ${ne.map(I=>{let x=v(I);return`<li>
                <a class="y13-dir-row" href="${we(I.key,$(I))}" data-lesson-key="${o(I.key)}">
                  <span class="y13-dir-num">第 ${I.lesson} 課</span>
                  <span class="y13-dir-sub" lang="ja">${o(x.s||I.book)}</span>
                  <span class="y13-dir-counts">${x.v} 詞 · ${x.g} 文法</span>
                  <span class="y13-dir-arrow" aria-hidden="true">→</span>
                </a>
              </li>`}).join("")}
          </ul>
        </section>`}).join("")}
    </section>
  </div>`;let N=e.querySelector("[data-y13-home-select]"),q=e.querySelector("[data-y13-home-enter]"),oe=e.querySelector("[data-y13-home-title]"),K=e.querySelector("[data-y13-home-modules]");N?.addEventListener("change",()=>{let V=r.get(N.value);if(!V)return;Hi(a,V.key);let ne=m(V);q&&(q.href=ne.enterHref),oe&&(oe.innerHTML=ne.titleHtml),K&&(K.dataset.count=String(ne.tabCount),K.innerHTML=ne.modulesHtml)})}var is="jp-study-intermediate-reader-text-size-v1",Oi="jp-study-theme",Di=[.25,.5,.75,1,1.25,1.5,1.75,2],Sn=["①","②","③","④","⑤","⑥","⑦","⑧","⑨","⑩","⑪","⑫","⑬","⑭","⑮","⑯","⑰","⑱","⑲","⑳"],Fi={"y3-intermediate-1-l01":"畳","y3-intermediate-1-l02":"外来語","y3-intermediate-1-l03":"時間よ、止まれ！","y3-intermediate-1-l04":"電話嫌い"},xn=Object.freeze({"y3-intermediate-1-l01":{url:"https://ttrw.jp/static/sound/sound202406111718097792.mp3",label:"課本原聲 · MP3 2（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-01.json",ranges:[[7.94,31.6],[33.7,66.3],[68.62,90.22],[92.66,118.3]],sentences:[[7.94,14.14],[14.9,19.04],[20.16,31.6],[33.7,38.5],[39.18,45.94],[47.16,50.62],[52.12,58.46],[60.24,66.3],[68.62,84.76],[86.66,90.22],[92.66,101.26],[103.48,109.18],[110.24,118.3]]},"y3-intermediate-1-l02":{url:"https://ttrw.jp/static/sound/sound202406111718098447.mp3",label:"課本原聲 · MP3 6（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-02.json",ranges:[[5.74,24.24],[24.24,42.76],[42.76,73.08],[75.26,98.58],[100.58,111.64],[111.64,122.56]],sentences:[[5.74,10.7],[11.8,15.38],[15.88,21.44],[21.44,24.24],[24.24,28.24],[29.48,34.62],[36.32,42.76],[42.76,47.68],[48.96,54.5],[56.02,60.56],[62.62,66.08],[67.78,73.08],[75.26,79.52],[80.7,83.52],[84.84,88.12],[90.44,98.58],[100.58,104.2],[105.5,111.64],[111.64,117.06],[118.02,122.56]]},"y3-intermediate-1-l03":{url:"https://ttrw.jp/static/sound/sound202406111718099311.mp3",label:"課本原聲 · MP3 11（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-03.json",ranges:[[10.08,26.04],[27.74,68.42],[70.3,88.2]],sentences:[[10.08,26.04],[27.74,31.3],[32.4,41.94],[42.22,56.24],[57.88,68.42],[70.3,78.06],[78.92,88.2]]},"y3-intermediate-1-l04":{url:"https://ttrw.jp/static/sound/sound202406121718175868.mp3",label:"課本原聲 · MP3 15（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-04.json",ranges:[[4.8,28.88],[30.62,46.84],[48.4,61.8],[64.34,90.7],[92.76,113.9]],sentences:[[4.8,9.12],[10.28,20.92],[22.46,28.88],[30.62,37.68],[38.66,44.58],[44.58,46.84],[48.4,54.4],[54.4,61.8],[64.34,72.08],[72.08,83.62],[84.88,90.7],[92.76,102.38],[104.04,113.9]]}});function _i(){try{let e=Number(localStorage.getItem(is));return e>=.95&&e<=1.9?e:1.15}catch{return 1.15}}function za(e){if(!Number.isFinite(e)||e<0)return"0:00";let t=Math.floor(e/60),a=Math.floor(e%60);return`${t}:${String(a).padStart(2,"0")}`}function jn(e,t,a){return!Array.isArray(e)||!e.length?o(t||""):e.map(n=>typeof n=="string"?o(n):n&&typeof n=="object"&&typeof n.text=="string"?!a||!n.reading?o(n.text):`<ruby>${o(n.text)}<rt>${o(jt(n.reading))}</rt></ruby>`:"").join("")}function Ki(e){if(!e||!Array.isArray(e.sentences))return null;let t=[];for(let a of e.sentences)Array.isArray(a?.tokens)&&t.push(...a.tokens);return t.length?t:null}function ss(e,t,a,n,r){let s=Array.isArray(e?.blocks)?e.blocks:[];if(!s.length)return null;let i=new Map((Array.isArray(t?.blocks)?t.blocks:[]).map(N=>[N.blockId,N])),l=a?.translations&&typeof a.translations=="object"?a.translations:{},b=a?.audio?.pages&&typeof a.audio.pages=="object"?a.audio.pages:{},c=n?.assetId&&Array.isArray(b[n.assetId])?b[n.assetId]:Object.values(b).find(Array.isArray)||[],v=new Map(c.map(N=>[N.id,N])),$=xn[r.key]?.ranges||[],S=xn[r.key]?.sentences||[],m=0,k=s.map((N,q)=>{let oe=N.id||`paragraph${q+1}`,K=v.get(oe),V=Array.isArray($[q])?$[q]:null,ne=typeof N.speaker=="string"&&N.speaker?N.speaker:"",u=typeof N.text=="string"?N.text:"",O=i.get(oe),Y=Ki(O),I=Array.isArray(O?.sentences)?O.sentences.map(x=>{let F=m++,j=Array.isArray(S[F])?S[F]:null;return{id:x.id||`s-${F}`,index:F,tokens:Array.isArray(x.tokens)?x.tokens:[],start:j?j[0]:null,end:j?j[1]:null}}):[];return{id:oe,index:q,speaker:ne,ja:u,zh:typeof l[oe]=="string"?l[oe]:"",tokens:Y,sentences:I,start:Number.isFinite(K?.start)?K.start:V?V[0]:null,end:Number.isFinite(K?.end)?K.end:V?V[1]:null}}),E=new Map(k.map((N,q)=>[N.id,q])),te=(Array.isArray(a?.questions)?a.questions:[]).map(N=>{let q=0;return typeof N.evidence=="number"&&N.evidence>=0&&N.evidence<k.length?q=N.evidence:typeof N.evidence=="string"&&E.has(N.evidence)&&(q=E.get(N.evidence)),{prompt:N.prompt||"",choices:Array.isArray(N.choices)?N.choices:[],answer:Number.isInteger(N.answer)?N.answer:0,evidence:q}}),re=a?.title||n?.label||`第 ${r.lesson} 課 閱讀`;return{key:r.key,sourceType:"textbook",title:re,titleTokens:Array.isArray(a?.titleTokens)?a.titleTokens:null,guide:a?.guide||"",printedPage:n?.printedPage||null,paragraphs:k,questions:te}}function Yi(e,t){let n=(Array.isArray(e?.paragraphs)?e.paragraphs:[]).map((i,l)=>({id:`paragraph${l+1}`,index:l,speaker:"",ja:i.ja||"",zh:i.zh||"",tokens:Array.isArray(i.tokens)?i.tokens:null,start:null,end:null})),s=(Array.isArray(e?.questions)?e.questions:[]).map(i=>({prompt:i.prompt||"",choices:Array.isArray(i.choices)?i.choices:[],answer:Number.isInteger(i.answer)?i.answer:0,evidence:Number.isInteger(i.evidence)&&i.evidence>=0&&i.evidence<n.length?i.evidence:0}));return{key:t.key,sourceType:"practice",title:e?.title||`第 ${t.lesson} 課 閱讀`,titleTokens:null,guide:e?.guide||"",printedPage:null,paragraphs:n,questions:s}}function Vi(e){return!e?.paragraphs?.length||!e?.questions?.length?null:{key:e.key,title:e.title,guide:e.guide||"閱讀課文後回答理解問題。",paragraphs:e.paragraphs.map(t=>({ja:t.ja,zh:t.zh,...Array.isArray(t.tokens)?{tokens:t.tokens}:{}})),questions:e.questions}}function os(e,{lesson:t,catalog:a,previousLesson:n,nextLesson:r,assetUrl:s,privateFetch:i,fetchPublicReading:l,openTools:b,getVocabulary:c,getAccountId:v,getRate:$,setRate:S}){let m=new AbortController,k=(d,M,X)=>d?.addEventListener(M,X,{signal:m.signal}),E=window.matchMedia("(min-width: 960px)"),B=!!t.book?.startsWith("中級"),te=B?a.filter(d=>d.schoolYear===t.schoolYear&&d.book?.startsWith("中級")):a.filter(d=>d.schoolYear===t.schoolYear),re=B&&n&&!n.book?.startsWith("中級")?null:n,N=r,q=xn[t.key]||null,oe=t.local?.listening?.audioId||null,K=q?.url||(oe?s(oe):""),V=q?.label||(oe?"課本原聲 · 點擊段落或播放全文":""),ne=!!K,u=!0,O=!1,Y=!0,I=!1,x="original",F="practice",j="questions",h=_i(),D=null,L=null,Se=null,ie=!1,fe=typeof $=="function"?$():1,ae=null,Ie=null,he=new Set,Ne=Pa(t),le=t.local?.reading?.assetId?s(t.local.reading.assetId):"",ee=t.local?.guide?.assetId?s(t.local.guide.assetId):"",Te=(d,M)=>d?`<a href="${we(d.key,mt(d)?"reading":"listening")}">${M}<small>${o(vn(d,t))}</small></a>`:"",Le=e.ownerDocument.createElement("section");Le.id="unified-reading-entry",Ne&&(Le.dataset.y13Study="true"),Le.dataset.lessonKey=t.key,Le.dataset.view="reading",Le.dataset.readerModeState=x,Le.dataset.companionTab=F,Le.style.setProperty("--intermediate-text-size",`${h}rem`);let qe=Ne?kn(t,a,mt(t)?"reading":"listening"):`<header class="intermediate-header" data-reader-only>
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
            ${te.map(d=>`<a href="${we(d.key,"reading")}"${d.key===t.key?' aria-current="page"':""}>
              <span>第 ${d.lesson} 課 · ${o(Fi[d.key]||d.book)}</span>${d.key===t.key?"<small>目前</small>":""}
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
      ${Object.entries(We).map(([d,M])=>`<a href="${we(t.key,d)}"${d==="reading"?' aria-current="page"':""}>${M}</a>`).join("")}
    </nav>
  </header>`;Le.innerHTML=`${qe}

  <div data-reader-only data-intermediate-controls class="intermediate-mobile-bar">
    <div data-reader-segments role="group" aria-label="課文和練習">
      <button type="button" data-reader-mode="original" aria-pressed="true" aria-controls="unified-reading-text" disabled>📖 課文</button>
      <button type="button" data-reader-mode="practice" aria-pressed="false" aria-controls="unified-reading-practice" disabled>✏️ 課後練習</button>
    </div>
  </div>

  <div data-reader-only class="intermediate-content intermediate-workspace">
    <div class="intermediate-primary-pane">
      ${Ne&&!mt(t)?`<p class="y13-return-bar"><a href="${we(t.key,"listening")}">← 返回會話</a></p>`:""}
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
        <p data-source-note>大家的日本語 ${o(t.book)}，第 ${t.lesson} 課。${q?"課本原聲由天天日文提供。":""}</p>
        ${le||ee?`<div class="private-source-actions">
          ${le?`<a class="original-reference" href="${o(le)}" target="_blank" rel="noopener">課本全課 PDF ↗</a>`:""}
          ${ee?`<a href="${o(ee)}" target="_blank" rel="noopener">學習輔導用書 PDF ↗</a>`:""}
        </div>`:""}
      </details>
      <nav class="lesson-neighbours" aria-label="按教材次序轉課">
        ${Te(re,"← 上一課")}${Te(N,"下一課 →")}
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

  <div class="intermediate-audio-dock"${ne?"":" hidden"}>
    <div class="intermediate-player">
      ${ne?`<audio preload="metadata" src="${o(K)}" data-dock-audio></audio>`:""}
    </div>
    <div class="audio-dock-bar" data-reader-only>
      <button type="button" class="dock-play-btn" data-dock-play aria-label="播放或暫停課本原聲">▶</button>
      <div class="dock-center">
        <div class="dock-meta">
          <span class="dock-label" data-dock-label>${o(V)}</span>
          <span class="dock-time" data-dock-time>0:00 / 0:00</span>
        </div>
        <div class="dock-track" data-dock-track role="slider" tabindex="0" aria-label="朗讀進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="dock-fill" data-dock-fill></div>
        </div>
      </div>
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">
        ${Di.map(d=>`<option value="${d}"${Math.abs(d-fe)<.01?" selected":""}>${d}×</option>`).join("")}
      </select>
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">🔁 句</button>
    </div>
  </div>`,e.replaceChildren(Le);let W=d=>Le.querySelector(d),Ce=W("[data-lesson-picker-group]"),be=W("[data-lesson-picker]"),Me=W("[data-lesson-picker-menu]"),Re=W("[data-picker-label]"),p=W("[data-reader-display-group]"),f=W("[data-reader-display]"),w=W("[data-reader-display-settings]"),P=W("[data-reader-smaller]"),U=W("[data-reader-larger]"),ue=W("[data-reader-theme]"),$e=W("[data-intermediate-tools]"),y=[...Le.querySelectorAll("[data-reader-mode]")],A=[...Le.querySelectorAll("[data-companion-tab]")],H=W(".official-reader-title"),pe=W("[data-reader-furigana]"),ke=W("[data-reader-translation]"),ce=W("[data-reader-sentences]"),xe=W("[data-audio-loading]"),Ee=W("#unified-reading-text"),Z=W("[data-reader-next-cta]"),J=W("[data-reader-go-practice]"),ye=W("[data-source-note]"),De=W("[data-intermediate-practice]"),C=W("[data-intermediate-bilingual]"),_=W("[data-dock-audio]"),z=W("[data-dock-play]"),T=W("[data-dock-label]"),de=W("[data-dock-time]"),se=W("[data-dock-track]"),Pe=W("[data-dock-fill]"),ve=W("[data-dock-speed]"),Fe=W("[data-dock-loop]");function Ye(){if(!ue)return;let d=document.documentElement.dataset.theme==="dark";ue.textContent=d?"切換米白模式":"切換夜間模式"}function Qe(d){if(h=Math.min(1.9,Math.max(.95,Math.round((h+d)*100)/100)),Le.style.setProperty("--intermediate-text-size",`${h}rem`),P&&(P.disabled=h<=.95),U&&(U.disabled=h>=1.9),d)try{localStorage.setItem(is,String(h))}catch{}}function Ve(){if(L){if(Se){Se.openMode(j);return}Se=Mt(De,L,{official:D?.sourceType==="textbook",embedded:!0,mode:j,vocabulary:typeof c=="function"?c(t.key):[],accountId:typeof v=="function"?v():"",furigana:u,onModeChange:d=>{j=d}})}}function G(d){F=d==="bilingual"?"bilingual":"practice",Le.dataset.companionTab=F;for(let je of A)je.setAttribute("aria-selected",String(je.dataset.companionTab===F));let M=E.matches,X=ie&&!!L&&(M?F==="practice":x==="practice"),ge=ie&&M&&F==="bilingual";De.hidden=!X,C.hidden=!ge,X&&Ve()}function He(d){let M=d==="practice"&&!!L,X=E.matches;x=M?"practice":"original",Le.dataset.readerModeState=x,Ee.hidden=!ie||!X&&M,Z.hidden=!ie||!L||X||M;for(let ge of y)ge.setAttribute("aria-pressed",String(ge.dataset.readerMode===x));M&&!X&&(F="practice"),G(F)}function Oe(){ke.setAttribute("aria-pressed",String(O&&!ke.disabled)),Ee.querySelectorAll(".reader-block").forEach(d=>{let M=d.dataset.blockId,X=d.querySelector(".reader-translation"),ge=d.querySelector(".paragraph-peek-button");if(!X)return;let je=O||he.has(M);X.hidden=!je,ge&&ge.setAttribute("aria-pressed",String(je))})}function Ae(d){return Array.isArray(d.sentences)&&d.sentences.length?d.sentences.map(M=>{let X=ne&&Y&&Number.isFinite(M.start)&&Number.isFinite(M.end),ge=jn(M.tokens,"",u);if(!X)return`<span class="reader-sentence" data-sentence-index="${M.index}">${ge}</span>`;let je=ae?.kind==="sentence"&&ae.index===M.index;return`<span class="reader-sentence" data-sentence-index="${M.index}" role="button" tabindex="0" aria-pressed="${je}" aria-label="播放第 ${M.index+1} 句">${ge}</span>`}).join(""):jn(d.tokens,d.ja,u)}function Xe(){D&&(H.innerHTML=jn(D.titleTokens,D.title,u),Re&&(Re.textContent=`第 ${t.lesson} 課 · ${D.title}`),Ee.setAttribute("aria-label",D.title),Ee.innerHTML=D.paragraphs.map(d=>{let M=Sn[d.index]||`第 ${d.index+1} 段`,X=O||he.has(d.id),ge=ae?.kind==="paragraph"&&ae.index===d.index;return`<div class="reader-block" data-block-id="${o(d.id)}">
        <div class="reader-block-head">
          <span class="reader-block-badge">${o(M)}${d.speaker?` · ${o(d.speaker)}`:""}</span>
          <div class="reader-block-actions">
            ${d.zh?`<button type="button" class="paragraph-peek-button" data-peek-block="${o(d.id)}" aria-pressed="${X}" aria-label="顯示或隱藏第 ${d.index+1} 段繁中翻譯">譯</button>`:""}
            ${ne&&Number.isFinite(d.start)?`<button type="button" class="paragraph-audio-button" data-speak-para="${d.index}" aria-pressed="${ge}" aria-label="播放第 ${d.index+1} 段">${ge?"⏸ 朗讀中":"▶ 朗讀"}</button>`:""}
          </div>
        </div>
        <p>${Ae(d)}</p>
        ${d.zh?`<p class="reader-translation" lang="zh-Hant"${X?"":" hidden"}>${o(d.zh)}</p>`:""}
      </div>`}).join(""))}function st(){if(!D)return;let d=D.paragraphs.filter(M=>M.zh);if(C.replaceChildren(),d.length)for(let M of d){let X=document.createElement("article");X.className="bilingual-card";let ge=document.createElement("h3");ge.textContent=`第 ${Sn[M.index]||M.index+1} 段翻譯`;let je=document.createElement("p");je.lang="zh-Hant",je.textContent=M.zh,X.append(ge,je),C.append(X)}else{let M=document.createElement("p");M.className="bilingual-empty",M.textContent="本課暫未提供逐段繁體中文翻譯。",C.append(M)}}Ne?$n(Le,{signal:m.signal,onOpenTools:b}):(k(be,"click",()=>{let d=be.getAttribute("aria-expanded")==="true";be.setAttribute("aria-expanded",String(!d)),Me.hidden=d,f.setAttribute("aria-expanded","false"),w.hidden=!0}),k(f,"click",()=>{let d=f.getAttribute("aria-expanded")==="true";f.setAttribute("aria-expanded",String(!d)),w.hidden=d,be.setAttribute("aria-expanded","false"),Me.hidden=!0}),k(document,"click",d=>{!w.hidden&&!p.contains(d.target)&&(f.setAttribute("aria-expanded","false"),w.hidden=!0),!Me.hidden&&!Ce.contains(d.target)&&(be.setAttribute("aria-expanded","false"),Me.hidden=!0)}),k(P,"click",()=>Qe(-.1)),k(U,"click",()=>Qe(.1)),k(ue,"click",()=>{let d=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=d;try{localStorage.setItem(Oi,d)}catch{}Ye()}),k($e,"click",()=>b?.())),k(pe,"click",()=>{u=!u,pe.setAttribute("aria-pressed",String(u)),Xe(),Se?.setFurigana?.(u)}),k(ke,"click",()=>{O=!O,O||he.clear(),Oe()}),k(ce,"click",()=>{Y=!Y,ce.setAttribute("aria-pressed",String(Y)),!Y&&ae?.kind==="sentence"&&(ae=null,_?.pause()),Xe()}),k(Fe,"click",()=>{I=!I,Fe.setAttribute("aria-pressed",String(I)),ae?.kind==="sentence"&&T&&(T.textContent=`逐句點讀 · 第 ${ae.index+1} 句${I?"（重播中）":""}`)});for(let d of y)k(d,"click",()=>He(d.dataset.readerMode));for(let d of A)k(d,"click",()=>G(d.dataset.companionTab));k(J,"click",()=>{He("practice"),Le.querySelector(".intermediate-workspace")?.scrollIntoView({block:"start"})}),k(E,"change",()=>He(x));function tt(){Ee.querySelectorAll(".paragraph-audio-button").forEach(d=>{let M=ae?.kind==="paragraph"&&Number(d.dataset.speakPara)===ae.index;d.setAttribute("aria-pressed",String(M)),d.textContent=M?"⏸ 朗讀中":"▶ 朗讀"}),Ee.querySelectorAll('.reader-sentence[role="button"]').forEach(d=>{let M=ae?.kind==="sentence"&&Number(d.dataset.sentenceIndex)===ae.index;d.setAttribute("aria-pressed",String(M))}),T&&(ae?ae.kind==="paragraph"?T.textContent=`正在朗讀第 ${Sn[ae.index]||ae.index+1} 段`:T.textContent=`逐句點讀 · 第 ${ae.index+1} 句${I?"（重播中）":""}`:T.textContent=V||"課本原聲 · 點擊句子或播放全文")}function wt(d){for(let M of D?.paragraphs||[]){let X=(M.sentences||[]).find(ge=>ge.index===d);if(X)return X}return null}function Q(){Ie!==null&&(clearTimeout(Ie),Ie=null)}function me(){if(Q(),!(!ae||!_)){if(ae.pendingSeek!==null){if(_.readyState>=1){let d=ae.pendingSeek;ae.pendingSeek=null;try{_.currentTime=d}catch{}}Ie=setTimeout(me,25);return}if(!_.seeking&&ae.end!==null&&_.currentTime>=ae.end-.025){if(ae.kind==="sentence"&&I){try{_.currentTime=ae.start}catch{}Ie=setTimeout(me,25);return}ae=null,_.pause(),tt();return}_.paused||(Ie=setTimeout(me,25))}}function Be(d,M,X,ge){if(!ne||!_||!Number.isFinite(X))return;if(!_.paused&&ae?.kind===d&&ae.index===M){ae=null,Q(),_.pause(),tt();return}Q();let je={kind:d,index:M,start:X,end:Number.isFinite(ge)?ge:null,pendingSeek:X};if(ae=je,_.playbackRate=fe,_.readyState>=1)try{_.currentTime=X,je.pendingSeek=null}catch{}tt(),_.play().then(()=>{if(ae===je){if(je.pendingSeek!==null&&_.readyState>=1){let Ue=je.pendingSeek;je.pendingSeek=null;try{_.currentTime=Ue}catch{}}me()}}).catch(()=>{ae===je&&(ae=null,Q(),tt())})}return k(Ee,"click",d=>{let M=d.target.closest("[data-peek-block]");if(M){let je=M.dataset.peekBlock;O?(O=!1,D.paragraphs.forEach(Ue=>{Ue.id!==je&&he.add(Ue.id)})):he.has(je)?he.delete(je):he.add(je),Oe();return}let X=d.target.closest("[data-speak-para]");if(X){let je=Number(X.dataset.speakPara),Ue=D?.paragraphs?.[je];Ue&&Be("paragraph",je,Ue.start,Ue.end);return}let ge=d.target.closest('.reader-sentence[role="button"]');if(ge){let je=Number(ge.dataset.sentenceIndex),Ue=wt(je);Ue&&Be("sentence",je,Ue.start,Ue.end)}}),k(Ee,"keydown",d=>{if(d.key!=="Enter"&&d.key!==" ")return;let M=d.target.closest('.reader-sentence[role="button"]');if(!M)return;d.preventDefault();let X=Number(M.dataset.sentenceIndex),ge=wt(X);ge&&Be("sentence",X,ge.start,ge.end)}),ne&&_&&(_.playbackRate=fe,k(z,"click",()=>{_.paused?(ae=null,_.playbackRate=fe,tt(),_.play().catch(()=>{})):(ae=null,_.pause(),tt())}),k(_,"play",()=>{z.textContent="⏸"}),k(_,"pause",()=>{z.textContent="▶",ae||tt()}),k(_,"ended",()=>{ae=null,z.textContent="▶",Pe.style.width="0%",tt()}),k(_,"loadedmetadata",()=>{if(de.textContent=`${za(_.currentTime)} / ${za(_.duration)}`,ae?.pendingSeek!==null&&ae&&_.readyState>=1){let d=ae.pendingSeek;ae.pendingSeek=null;try{_.currentTime=d}catch{}}}),k(_,"canplay",()=>{if(ae?.pendingSeek!==null&&ae&&_.readyState>=1){let d=ae.pendingSeek;ae.pendingSeek=null;try{_.currentTime=d}catch{}}}),k(_,"timeupdate",()=>{if(ae&&ae.pendingSeek===null&&!_.seeking&&ae.end!==null&&_.currentTime>=ae.end-.03){if(ae.kind==="sentence"&&I){try{_.currentTime=ae.start}catch{}return}ae=null,Q(),_.pause(),tt();return}if(_.duration>0){let d=Math.min(100,_.currentTime/_.duration*100);Pe.style.width=`${d}%`,se.setAttribute("aria-valuenow",String(Math.round(d))),de.textContent=`${za(_.currentTime)} / ${za(_.duration)}`}}),k(se,"click",d=>{if(!(_.duration>0))return;let M=se.getBoundingClientRect(),X=Math.min(1,Math.max(0,(d.clientX-M.left)/M.width));_.currentTime=X*_.duration}),k(_,"error",()=>{q&&oe&&_.src!==s(oe)&&(_.src=s(oe),T.textContent="本機離線原聲")})),k(ve,"change",()=>{if(fe=Number(ve.value)||1,_){_.defaultPlaybackRate=fe,_.playbackRate=fe;for(let d of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])d in _&&(_[d]=!0)}S?.(fe)}),Qe(0),Ye(),(async()=>{try{let d=t.local?.reading,M=Array.isArray(d?.pages)?d.pages.find(Ze=>Ze.readerId):null;if(M&&typeof i=="function")try{let[Ze,_e,et]=await Promise.all([i(s(M.readerId),"application/json"),M.studyId?i(s(M.studyId),"application/json").catch(()=>null):null,d.learningId?i(s(d.learningId),"application/json").catch(()=>null):null]),Ge=await Ze.json(),ft=_e?await _e.json():null,aa=et?await et.json():null;m.signal.aborted||(D=ss(Ge,ft,aa,M,t))}catch{D=null}if(!D&&q?.publicReader&&!m.signal.aborted)try{let Ze=await fetch(q.publicReader,{cache:"no-cache",mode:"cors",credentials:"omit",signal:m.signal});if(Ze.ok){let _e=await Ze.json();!m.signal.aborted&&_e?.version===1&&(D=ss(_e.reader,_e.study,_e,{printedPage:_e.printedPage,label:_e.title},t))}}catch{D=null}if(!D&&!m.signal.aborted){let Ze=await l(t.key);!m.signal.aborted&&Ze&&(D=Yi(Ze,t))}if(m.signal.aborted)return;if(!D){xe.textContent="本課閱讀資料暫未能載入。";return}L=Vi(D);let X=D.questions.length,ge=y.find(Ze=>Ze.dataset.readerMode==="practice");ge&&X&&(ge.textContent=`✏️ 課後練習 (${X})`);let je=A.find(Ze=>Ze.dataset.companionTab==="practice");je&&X&&(je.textContent=`課後練習 (${X})`),D.printedPage&&(ye.textContent=`大家的日本語 ${t.book}，第 ${t.lesson} 課，印刷第 ${D.printedPage} 頁。${q?"課本原聲由天天日文提供。":""}`),Xe(),st(),ie=!0,xe.textContent="",pe.disabled=!D.paragraphs.some(Ze=>Array.isArray(Ze.tokens)&&Ze.tokens.length),ke.disabled=!D.paragraphs.some(Ze=>!!Ze.zh);let Ue=ne&&D.paragraphs.some(Ze=>(Ze.sentences||[]).some(_e=>Number.isFinite(_e.start)&&Number.isFinite(_e.end)));ce.disabled=!Ue,ce.setAttribute("aria-pressed",String(Y&&Ue));for(let Ze of y)Ze.disabled=Ze.dataset.readerMode==="practice"&&!L;Oe(),He(x)}catch{m.signal.aborted||(xe.textContent="載入本課閱讀時發生錯誤，請稍後重試。")}})(),{focusTarget:H,dispose(){m.abort(),Q(),Se?.stop?.(),_&&(_.pause(),_.removeAttribute("src"))}}}var ua="jp-study-private-v1",Zi="/__local/catalog.json",it=e=>`/__local/asset/${encodeURIComponent(e)}`,Rt=e=>`第 ${e.schoolYear} 學年 · ${e.book} · 第 ${e.lesson} 課`;var ls='<a class="back-link" href="#/courses">← 課程目錄</a>',cs='<p id="remedial-storage-status" role="status"></p>',Tn=[.25,.5,.75,1,1.25,1.5,1.75,2],Wt="jp-study-narration-rate-v1",Ln={"y3-intermediate-1-l01":"畳","y3-intermediate-1-l02":"外来語","y3-intermediate-1-l03":"時間よ、止まれ！","y3-intermediate-1-l04":"電話嫌い"},Qt=e=>!!e?.book?.startsWith("中級"),us=e=>Qt(e)?Object.entries(We):[["vocabulary","生字"],["grammar","文法"],["listening","會話"],["exercises","練習"]],Bt=(e,t)=>!Qt(e)&&t==="listening"?"會話":We[t];function Ui(){try{return Kt(JSON.parse(localStorage.getItem(on)))}catch{return Kt(null)}}async function Ha(e){try{return await caches.match(e,{cacheName:ua})}catch{return}}async function xt(e,t,a){try{let n=await fetch(e,{cache:"no-store",signal:a});if(!n.ok||!n.headers.get("Content-Type")?.startsWith(t))throw new Error("私人教材未能載入");try{let r=await caches.open(ua);a?.aborted||await r.put(e,n.clone())}catch{}return n}catch(n){a?.throwIfAborted();let r=await Ha(e);if(r?.headers.get("Content-Type")?.startsWith(t))return r;throw n}}function ps(e,t,a){return t?xt(it(t),"application/json",a).then(n=>n.json()).then(n=>n?.key===e&&n.version===1?n:null).catch(()=>null):Promise.resolve(null)}function Gi(e,t){let a=e.translations;if(!a&&typeof e.translationsJson=="string")try{a=JSON.parse(e.translationsJson)}catch{return[]}if(!a||typeof a!="object")return[];if(Array.isArray(a))if(a.every(n=>typeof n=="string")){if(a.length!==t.length)return[];a=Object.fromEntries(t.map((n,r)=>[n.id,a[r]]))}else a=Object.fromEntries(a.filter(n=>n&&(n.blockId||n.id)).map(n=>[n.blockId||n.id,n.zh??n.text]));return t.flatMap(({id:n})=>typeof a[n]=="string"&&a[n].trim()?[[n,a[n]]]:[])}function gs(e,t,a){let n,r=()=>{if(e)return n??(n=xt(Zi,"application/json").then(l=>l.json()).catch(()=>{n=void 0})),n},s=async l=>(await r())?.lessons?.[l];return{reader:Rr({local:e,async loadReader(l,b){if(!e){let B=t();if(!B||!a)return null;let te=await Promise.all(l.pages.map(q=>a.load(B,q.assetId)));if(b?.aborted||t()!==B)return null;let re=[],N=te.flatMap((q,oe)=>{if(!q)return[];let K=l.pages[oe],V=q.version===1&&Nt(JSON.parse(q.readerJson),K),ne=V&&Yt(JSON.parse(q.studyJson),K,V);if(!ne)throw new Error("Invalid account reader");return re.push(...Gi(q,V)),{...K,blocks:V,study:ne}});return N.length?{pages:N,activities:{translations:Object.fromEntries(re)}}:null}let c=await s(l.key);b?.throwIfAborted();let v=c?.reading,$=l.pages.map(B=>v?.pages?.find(te=>te.page===B.page));if($.some(B=>!B?.readerId))return null;let[S,m]=await Promise.all([Promise.all($.map(B=>An(B,b))),ps(l.key,v.learningId,b)]),k=c.listening?.audioId;return{pages:S.map(({blocks:B,study:te},re)=>({...l.pages[re],blocks:B,study:te,ranges:k===l.recording.audioId?ys(m?.audio,$[re],B,k):[]})),activities:m}},async getAudio(l){let b=(await s(l.key))?.listening?.audioId;if(b)return{source:it(b),matchesRecording:b===l.recording.audioId}},mountSourceDetails(l,b){if(e&&!b.publicReader)return so(l,s(b.key))},applyRate(l,b){b.after(document.createRange().createContextualFragment(ks("reader-narration-rate"))),In(l,b)},getRate:Ba,getAccountId:t,signIn:a?.signIn}),loadMetadata:r}}function Ji(e){let t=document.querySelector("#private-tools");if(!Object.values(e||{}).some(s=>s.reading?.assetId||s.listening?.audioId))return;t.hidden=!1;let a=t.querySelector("#private-cache-summary"),n=t.querySelector("#clear-private-cache");async function r(){try{let i=(await caches.has(ua)?await(await caches.open(ua)).keys():[]).filter(l=>new URL(l.url).pathname.startsWith("/__local/asset/")).length;a.textContent=i?`已儲存 ${i} 個私人教材檔案。`:"未有私人教材檔案下載。",n.disabled=i===0}catch{a.textContent="目前未能檢查私人教材副本。",n.disabled=!0}}window.addEventListener("jp-study-tools-opened",r),n.addEventListener("click",async()=>{n.disabled=!0;try{await caches.delete(ua),await r(),a.textContent="已移除私人教材副本。";let s=document.querySelector("#private-offline-status");s&&(s.textContent="本課閱讀尚未準備離線副本。");let i=document.querySelector("#audio-status");i&&document.querySelector("#private-audio audio")&&(i.textContent="音訊已載入，已移除離線副本。")}catch{a.textContent="未能移除私人教材副本，請重試。",n.disabled=!1}}),r()}var Wi=new Set(["y4-intermediate-1-l05","y4-intermediate-1-l06","y4-intermediate-1-l07","y4-intermediate-1-l08","y4-intermediate-1-l09","y4-intermediate-1-l10","y4-intermediate-1-l11","y4-intermediate-1-l12"]);function Qi(e,t,a,n){let r=Wi.has(e.key);if(t==="vocabulary"){let s=a.count?`${a.count} 詞`:"生字";return r?`<span class="module-status status-verified">${s} · 已核對</span>`:`<span class="module-status status-unverified">${s} · 未核對</span>`}if(t==="grammar"){let s=a.count?`${a.count} 項`:"文法";return r?`<span class="module-status status-verified">${s} · 已核對</span>`:`<span class="module-status status-unverified">${s} · 未核對</span>`}return t==="reading"?n?'<span class="module-status status-verified">原聲課文 · 已核對</span>':"":t==="listening"?r?'<span class="module-status status-verified">原聲會話 · 已核對</span>':n?'<span class="module-status status-practice">整理中</span>':'<span class="module-status status-unverified">未核對</span>':t==="exercises"?r?'<span class="module-status status-verified">互動測驗 · 已核對</span>':'<span class="module-status status-unverified">未核對</span>':""}function Xi(e){let t=ot(e.key),a=Qt(e),n=t?.title||Ln[e.key],r=a?"reading":"vocabulary";return`<article class="lesson-tile" data-lesson-key="${e.key}">
    <div class="lesson-tile-head">
      <p>${o(e.book)} · 第 ${e.lesson} 課</p>
      ${a?'<span class="lesson-tile-tag">原聲閱讀</span>':""}
    </div>
    <h3><a href="${we(e.key,r)}" data-course-focus="lesson-title">${n?`<span lang="ja">${o(n)}</span>`:`第 ${e.lesson} 課`} <span aria-hidden="true">→</span></a></h3>
    <div class="module-links">${us(e).map(([s,i])=>{let l=e.modules[s];return`<a href="${we(e.key,s)}"><span>${i}</span>${Qi(e,s,l,a)}</a>`}).join("")}</div>
  </article>`}function fs(e,t){if(!t)return"";let a=e.filter(r=>r.schoolYear===t),n=[...new Set(a.map(r=>r.book))];return`<section class="course-year-section" aria-labelledby="year-lessons-title">
    <h2 id="year-lessons-title" tabindex="-1">第 ${t} 學年 <small>${a.length} 課</small></h2>
    ${n.map(r=>`<h3 class="course-book-heading">${o(r)}</h3>
    <div class="lesson-directory">${a.filter(s=>s.book===r).map(Xi).join("")}</div>`).join("")}
  </section>`}function ds(e){return`<article class="course-material" id="source-${o(e.id)}" tabindex="-1">
    <h3 lang="ja">${o(e.title||e.pattern||e.kanji||e.kana)}</h3>
    ${e.kanji&&e.kana?`<p lang="ja">${o(e.kana)}</p>`:""}
    ${e.meaningZh?`<p>${o(e.meaningZh)}</p>`:""}
    ${e.explanationZh?`<p>${o(e.explanationZh)}</p>`:""}
    ${bt(e)}
    ${["vocabulary","grammar"].includes(e.type)?`<button type="button" data-material-review="${o(e.id)}">溫習這張卡</button>`:""}
  </article>`}function eo(e){return`${e.readerId?'<div id="reader-view"><p role="status">正在載入正文…</p></div>':""}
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
  </details>`}async function An(e,t){let a=await xt(it(e.readerId),"application/json",t),n=Nt(await a.json(),e);if(!n)throw new Error("Invalid reader");let r;if(e.studyId)try{let s=await xt(it(e.studyId),"application/json",t);r=Yt(await s.json(),e,n)}catch{}return{blocks:n,study:r}}async function to(e,t,a,n,r,s,i){let l=e.querySelector("#page-view"),b=e.querySelector("#reader-view"),c=e.querySelector("#show-reader"),v=e.querySelector("#show-page"),$=S=>{b&&(b.hidden=!S,l.hidden=S,S||(b.querySelector("audio")?.pause(),e.querySelector(".reader-scan").open=!0,i()),c.setAttribute("aria-pressed",String(S)),v.setAttribute("aria-pressed",String(!S)))};if(c?.addEventListener("click",()=>$(!0)),v?.addEventListener("click",()=>$(!1)),!!b)try{let[{blocks:S,study:m},k]=await Promise.all([s,n]);if(!a())return;no(b,S,m,m?"正文及註音已對照原頁。圖像及附註可在「原頁」查看。":"此處顯示已核對的日文正文。註音、圖像及附註可在「原頁」查看。",k);let E=ys(k?.audio,t,S,r);E.length&&Ea(b.querySelector(".reader-body"),E,it(r),Ba)}catch{if(!a())return;$(!1),c.disabled=!0,e.querySelector(".reader-switch").insertAdjacentHTML("afterend",'<p class="content-origin" role="status">文字版暫未能載入，可查看原頁。</p>')}}function ao(e){if(typeof e?.title!="string"||!e.title.trim())return"";let t=e.titleTokens;return`<h3 class="official-reader-title" lang="ja">${Array.isArray(t)&&t.map(n=>typeof n=="string"?n:n?.text).join("")===e.title&&t.every(n=>typeof n=="string"||typeof n?.reading=="string"&&/^[ぁ-ゖー]+$/u.test(n.reading))?t.map(n=>typeof n=="string"?o(n):`<ruby>${o(n.text)}<rt>${o(n.reading)}</rt></ruby>`).join(""):o(e.title)}</h3>
    ${typeof e.guide=="string"?`<p class="official-reading-guide">${o(e.guide)}</p>`:""}`}function ys(e,t,a,n){if(!n||e?.audioId!==n||!Number.isFinite(e.duration)||!Array.isArray(e.pages?.[t.assetId]))return[];let r=new Map(a.map((i,l)=>[i.id,l])),s=e.pages[t.assetId];return s.every((i,l)=>i&&r.has(i.id)&&Number.isFinite(i.start)&&Number.isFinite(i.end)&&i.start>=0&&i.end>i.start&&i.end<=e.duration&&(l===0||r.get(s[l-1].id)<r.get(i.id)&&s[l-1].end<=i.start))?s:[]}function no(e,t,a,n,r){e.innerHTML=`${ao(r)}<div class="reader-controls" role="group" aria-label="正文文字大小">
    <button type="button" id="reader-smaller" aria-label="縮小正文字體">A−</button>
    <button type="button" id="reader-larger" aria-label="放大正文字體">A＋</button>
  </div>
  <div class="reader-body" lang="ja"></div>
  <p class="content-origin">${o(n)}</p>`,a?Sa(e,a):wa(e,t);let s=1.2,i=l=>{s=Math.min(2.4,Math.max(1,s+l)),e.querySelector(".reader-body").style.fontSize=`${s}rem`};e.querySelector("#reader-smaller").addEventListener("click",()=>i(-.2)),e.querySelector("#reader-larger").addEventListener("click",()=>i(.2))}async function ro(e,t,a){let n=e.querySelector("#source-page-frame"),r=100,s=i=>{r=Math.max(50,Math.min(250,r+i));let l=n.querySelector("img");l&&(l.style.width=`${r}%`)};e.querySelector("#page-zoom-in").addEventListener("click",()=>s(25)),e.querySelector("#page-zoom-out").addEventListener("click",()=>s(-25));try{let i=await a.load(t.assetId,"image/");if(!i)return;let l=`${t.label}原文，PDF 第 ${t.page} 頁，印刷頁 ${t.printedPage}`;n.innerHTML=`<img src="${i}" alt="${o(l)}" id="original-page-image">`,s(0)}catch{a.isCurrent()&&(n.innerHTML="<p>原頁尚未下載，請連線本機服務後重試。</p>")}}async function En(e,t,a,n){let r=t.modules.reading;if(!r.available){e.innerHTML='<div class="course-empty"><h3>未有閱讀資料</h3><p>可先使用本課生字、文法與原創練習。</p></div>';return}let s=r.pages||[],i=s.find(te=>`p-${te.page}`===n),l=i||s[0],b=it(r.assetId)+(l?`#page=${encodeURIComponent(l.page)}`:""),c=t.modules.listening,v=r.kind==="dialogue",$=ps(t.key,r.learningId),S=l?.readerId?An(l):null;e.innerHTML=`<section class="original-section">
    <p class="content-origin">${v?"原課本會話":"原課本"} · 私人本機來源</p>
    ${l&&(c.audioId||c.online)?`<details class="reading-narration"><summary>${v?"會話原聲":"課文朗讀"}</summary><div class="narration-content"></div></details>`:""}
    ${s.length>1?`<nav class="reader-pages" aria-label="本篇閱讀頁">
      ${s.map(te=>`<a href="${we(t.key,"reading",`p-${te.page}`)}"
        ${te===l?'aria-current="page"':""}>原書第 ${o(te.printedPage)} 頁</a>`).join("")}
      </nav>`:""}
    ${n&&!i&&l?'<p class="course-note" role="status">找不到指定閱讀頁，已開啟本篇第一頁。</p>':""}
    ${l?eo(l):"<p>原文尚待核對。</p>"}
    ${r.learningId?'<details class="official-learning"><summary>課文繁中翻譯同理解練習</summary><div></div></details>':""}
    ${bs}
    ${hs(t,b)}
  </section>`;let m=e.querySelector(".official-learning");m?.addEventListener("toggle",async()=>{let te=m.querySelector("div");if(!(!m.open||te.hasChildNodes())){te.textContent="正在載入課文練習…";try{let re=await Promise.all(s.filter(q=>q.readerId).map(q=>q===l?S:An(q))),N=bn(await $,re,t);if(!N)throw new Error("Unavailable textbook practice");if(!a.isCurrent())return;Mt(te,N,{official:!0,mode:"translation",vocabulary:a.vocabulary,accountId:a.getAccountId()})}catch{a.isCurrent()&&(te.textContent="課文譯文及練習暫未能載入。")}}});let k=e.querySelector(".reading-narration");k?.addEventListener("toggle",()=>{if(!k.open){k.querySelector("audio")?.pause();return}let te=k.querySelector(".narration-content");te.hasChildNodes()||(c.audioId?qn(te,c,a):$s(te,c.online))});let E=[[r.assetId,"application/pdf"]];r.learningId&&E.push([r.learningId,"application/json"]),r.learningId&&c.audioId&&E.push([c.audioId,"audio/"]);for(let te of r.pages||[])E.push([te.assetId,"image/"]),te.readerId&&E.push([te.readerId,"application/json",te]),te.studyId&&E.push([te.studyId,"application/json",te]);let B=ms(e,E,a.isCurrent);if(l){let te,re=()=>te??(te=ro(e,l,a)),N=e.querySelector(".reader-scan");N.addEventListener("toggle",()=>{!N.open||l.readerId||re()}),await to(e,l,a.isCurrent,$,c.audioId,S,re)}a.isCurrent()&&await B()}var bs=`<div class="private-source-actions">
  <button type="button" id="download-private">準備本課閱讀離線副本</button></div>
  <p class="private-offline-status" id="private-offline-status" role="status">正在檢查閱讀離線副本…</p>`;function ms(e,t,a){let n=e.querySelector("#private-offline-status"),r=async()=>{let i=await Promise.all(t.map(async([l,b,c])=>{let v=await Ha(it(l));if(!v?.headers.get("Content-Type")?.startsWith(b))return!1;if(!c)return!0;try{let $=await v.json();if(l!==c.studyId)return!!Nt($,c);let S=await Ha(it(c.readerId)),m=S&&Nt(await S.json(),c);return!!Yt($,c,m)}catch{return!1}}));a()&&(n.textContent=i.every(Boolean)?"本課閱讀副本已可離線使用。":i.some(Boolean)?"已儲存部分閱讀資料，整課閱讀副本尚未完成。":"本課閱讀尚未準備離線副本。")},s=e.querySelector("#download-private");return s.addEventListener("click",async()=>{s.disabled=!0,n.textContent="正在準備本課閱讀離線副本…";try{for(let[i,l]of t)await xt(it(i),l);await r()}catch{a()&&(n.textContent="離線下載未完成，請保持本機服務連線後重試。")}finally{s.disabled=!1}}),r}function so(e,t){let a=!0,n=()=>a&&e.isConnected;return t.then(r=>{let s=r?.reading;if(!n()||!s?.pages?.length)return;let i=[];s.learningId&&i.push([s.learningId,"application/json"]),r.listening?.audioId&&i.push([r.listening.audioId,"audio/"]);for(let l of s.pages)l.readerId&&i.push([l.readerId,"application/json",l]),l.studyId&&i.push([l.studyId,"application/json",l]);i.length&&(e.innerHTML=bs,ms(e,i,n)())}),()=>{a=!1}}function hs(e,t){let a=e.local.guide;return!t&&!a?"":`<details class="course-references"><summary>資料來源</summary>
    <div class="private-source-actions">
      ${t?`<a class="original-reference" href="${o(t)}" target="_blank" rel="noopener">課本原頁 ↗</a>`:""}
      ${a?`<a href="${it(a.assetId)}" target="_blank" rel="noopener">學習輔導用書 · 未核對 ↗</a>`:""}
    </div>
  </details>`}function Ba(){let e=1;try{let t=Number(localStorage.getItem(Wt));Tn.includes(t)&&(e=t)}catch{}return e}function In(e,t){let a=e.querySelector(".narration-rate select"),n=Ba();a.value=String(n),t.defaultPlaybackRate=n,t.playbackRate=n,t.preservesPitch=!0,a.addEventListener("change",()=>{let r=Number(a.value);t.defaultPlaybackRate=r,t.playbackRate=r;try{localStorage.setItem(Wt,String(r))}catch{}}),t.addEventListener("ratechange",()=>{if(Tn.includes(t.playbackRate)){a.value=String(t.playbackRate);try{localStorage.setItem(Wt,a.value)}catch{}}})}function vs(e,t){return`<audio controls preload="${t}" src="${o(e)}">此瀏覽器未支援音訊播放。</audio>
    ${ks()}`}function ks(e="narration-rate"){return`<label class="narration-rate" for="${e}">播放速度
      <select id="${e}">${Tn.map(t=>`<option value="${t}">${t}×</option>`).join("")}</select>
    </label>`}function $s(e,t){let a=o(t.url);e.innerHTML=`<div class="online-narration">
    <p class="content-origin">課文朗讀 · 天天日文 · 需連線 · 未逐句核對</p>
    ${vs(t.url,"none")}
    <p class="course-note" role="status"></p>
    <a href="${a}" target="_blank" rel="noopener noreferrer">另開錄音 ↗</a>
  </div>`;let n=e.querySelector("audio");In(e,n);let r=e.querySelector('[role="status"]');n.addEventListener("error",()=>{r.textContent="暫時未能播放，請檢查網絡連線後再試，或另開錄音。"}),n.addEventListener("playing",()=>{r.textContent=""})}async function qn(e,t,a){let n=t.kind==="dialogue"?"原課本會話原聲":"原課本朗讀";e.innerHTML=`<p class="content-origin">${n} · 整段播放 · 未逐句核對</p>
    <p id="audio-status" role="status">正在載入音訊…</p><div id="private-audio"></div>`;let r=e.querySelector("#audio-status");try{let s=await a.load(t.audioId,"audio/");if(!s)return;let i=e.querySelector("#private-audio");i.innerHTML=vs(s,"metadata");let l=i.querySelector("audio");In(i,l);let b=()=>{a.isCurrent()&&(r.textContent="此錄音暫未能播放。")};l.addEventListener("error",b,{once:!0});let c=await Ha(it(t.audioId));l.error?b():a.isCurrent()&&(r.textContent=c?"朗讀副本已可離線播放。":"朗讀已載入，尚未儲存離線副本。")}catch{if(!a.isCurrent())return;r.textContent="音訊尚未下載，請連線本機服務後重試。";let s=document.createElement("button");s.type="button",s.textContent="重新載入錄音",s.addEventListener("click",()=>qn(e,t,a),{once:!0}),r.after(s)}}async function Na(e,t,a){if(!t.audioId&&t.online){e.innerHTML='<section class="original-section online-material"></section>',$s(e.firstElementChild,t.online);return}if(!t.audioId){e.innerHTML='<div class="course-empty"><h3>未有可確認的聽力音訊</h3><p>可先閱讀本課教材。</p></div>';return}await qn(e,t,a)}function ws(e,{year:t,getAccountId:a}={}){let n=document.querySelector("#courses-view");if(!n||!Array.isArray(e?.lessons))return;let r=Qa(e,[],null),s=new Map(r.map(m=>[m.key,m])),l=un(a||(()=>"")).read().filter(m=>s.has(m.key)&&Object.hasOwn(We,m.module)),b=l[0]||(s.has("y4-intermediate-1-l05")?{key:"y4-intermediate-1-l05",module:"reading",itemId:null,readerPosition:null}:null),c=b?s.get(b.key):null,v=b?ot(b.key)?.title||Ln[b.key]:null,$=t||c?.schoolYear||4;if($>=1&&$<=3){wn(n,{catalog:r,activeYear:$,recentEntries:l,byKey:s});return}let S=m=>{let k=s.get(m.key);return`<a href="${we(m.key,m.module,m.itemId)}" data-resume-reader="${o(m.readerPosition||"")}">
      ${o(Rt(k))} · ${Bt(k,m.module)}</a>`};n.innerHTML=`<header class="course-heading">
    <p class="eyebrow">大家的日本語 · 第 1–4 學年</p>
    <h1>日本語溫習室</h1>
  </header>
  ${c?`<section class="course-hero course-resume" data-course-nav="recent" aria-labelledby="course-resume-title">
    <div class="course-hero-top">
      <span class="course-hero-pill" id="course-resume-title">${l.length?"繼續上次學習":"學習起點"}</span>
      <span class="course-hero-meta">${o(Rt(c))}</span>
    </div>
    <h2 class="course-hero-title" lang="ja">${v?`第 ${c.lesson} 課 · ${o(v)}`:`第 ${c.lesson} 課 · ${Bt(c,b.module)}`}</h2>
    <div class="course-hero-actions">
      <a class="course-primary course-hero-cta" href="${we(b.key,b.module,b.itemId)}" data-resume-reader="${o(b.readerPosition||"")}">
        ▶ ${l.length?`繼續${Bt(c,b.module)}`:"開始閱讀第 5 課"}
      </a>
      <a class="course-hero-sub" href="${we(b.key,"vocabulary")}">生字</a>
      <a class="course-hero-sub" href="${we(b.key,"grammar")}">文法</a>
      <a class="course-hero-sub" href="${we(b.key,"listening")}">${Qt(c)?"聆聽":"會話"}</a>
    </div>
    ${l.length>1?`<details class="course-recent-more"><summary>其他最近課堂</summary><ul>${l.slice(1).map(m=>`<li>${S(m)}</li>`).join("")}</ul></details>`:""}
  </section>`:""}
  <section class="course-browse" aria-label="瀏覽全部課程">
    <div class="course-browse-head">
      <h2>全部課程</h2>
      <nav class="course-year-cards" data-course-nav="years" aria-label="按學年瀏覽">
        ${[1,2,3,4].map(m=>`<a class="course-year-card" data-course-year="${m}" href="${nt(m)}"
          aria-expanded="${$===m}" aria-controls="course-list"><b>第 ${m} 學年</b><span>${r.filter(k=>k.schoolYear===m).length} 課</span></a>`).join("")}
      </nav>
    </div>
    <div id="course-list" data-course-nav="directory" tabindex="-1">${fs(r,$)}</div>
  </section>`}async function Ss({manifest:e,items:t,references:a,switchView:n,openReview:r,getReviewProgress:s,getAccountId:i,restoreLibrary:l,localPreview:b,speak:c,getReading:v,intermediateReader:$}){let S=document.querySelector("#courses-view"),m=document.querySelector("#lesson-view"),k=document.querySelector("#lesson-route-heading"),E=document.querySelector("#lesson-route-content"),{reader:B,loadMetadata:te}=$,re=p=>t.filter(f=>f.type==="vocabulary"&&at(f)===p);B.useCourse({vocabulary:re,getReading:v});let N,q,oe,K;m.addEventListener("play",p=>{if(p.target.tagName==="AUDIO"){N?.stop();for(let f of m.querySelectorAll("audio"))f!==p.target&&f.pause()}},!0);let V=document.querySelector("#remedial-view"),ne=await te();b&&Ji(ne?.lessons);let u=Qa(e,t,ne?.lessons),O=new Map(u.map(p=>[p.key,p])),Y=new Map(u.map((p,f)=>[p.key,f])),I=un(i),x=null,F=null;function j(){if(x)return x;x=dr(u,t),F=new Map(x.map(f=>[f.id,f]));let p=new Map;for(let f of x)p.set(f.lessonKey,(p.get(f.lessonKey)||0)+1);for(let f of u){let w=p.get(f.key)||0;Object.assign(f.modules.exercises,{available:w>=5,count:w,review:w>=5?"unverified":"missing",evidence:"原創練習（AI 輔助），依據本課的學校詞彙、文法與例句編製。"})}return x}for(let p of u){let f=p.modules.vocabulary.count+p.modules.grammar.count;Object.assign(p.modules.exercises,{available:f>=5,count:f,review:f>=5?"unverified":"missing",evidence:"原創練習（AI 輔助），依據本課的學校詞彙、文法與例句編製。"})}let h=Ui(),D=[],L=0,Se=!0,ie,fe,ae,Ie;function he(){let p=[...m.querySelectorAll(".reader-body")].find(w=>w.getClientRects().length);if(p?.getClientRects().length&&p.getBoundingClientRect().top<window.innerHeight){let w=p.querySelector("[data-sentence-id]")?"[data-sentence-id]":"[data-block-id]",P=[...p.querySelectorAll(w)].find(U=>U.getBoundingClientRect().bottom>100);if(P)return P.dataset.sentenceId||P.dataset.blockId}return[...m.querySelectorAll("[data-reading-position]")].find(w=>{let P=w.getBoundingClientRect();return P.top<window.innerHeight&&P.bottom>100})?.dataset.readingPosition||null}function Ne(p,f=null){O.has(p.key)&&I.remember({key:p.key,module:p.module,itemId:p.itemId,readerPosition:f})}function le(p){if(fe===location.href){if(ie.view==="courses"){let f=dn("courses");ia("courses",{scroll:window.scrollY,link:p?.getAttribute("href")||f?.link,linkSection:p?p.closest("[data-course-nav]")?.dataset.courseNav:f?.linkSection,linkKind:p?p.dataset.courseFocus:f?.linkKind})}if(ie.view==="lesson"){let f=ie.module==="reading"?he():null;ia("lesson",{scroll:window.scrollY,readerPosition:f}),f&&I.read()[0]?.readerPosition!==f&&Ne(ie,f)}}}S.addEventListener("click",p=>{let f=p.target.closest("a");!f||p.defaultPrevented||p.button!==0||p.ctrlKey||p.metaKey||p.shiftKey||p.altKey||(ae=f.dataset.resumeReader||null,le(f))}),m.addEventListener("click",p=>{p.target.closest('a[href^="#/"]')&&le()}),window.addEventListener("scroll",()=>{clearTimeout(Ie);let p=location.href;Ie=setTimeout(()=>{p===location.href&&le()},100)},{passive:!0});let ee=()=>{let p=ot(ie?.key);return!b&&p&&!p.publicReader&&ie.module==="reading"};window.addEventListener("pagehide",()=>{le(),N?.stop(),q?.dispose(),q=void 0,oe?.dispose(),oe=void 0,K?.dispose(),K=void 0,B.stop(),ee()&&(++L,B.show({view:"courses"}))}),window.addEventListener("pageshow",p=>{p.persisted&&ee()&&Re()}),window.addEventListener("jp-study-account-changed",()=>{ie?.view==="courses"&&Le(ie.year),(ee()||!b&&!kt(ie)&&["reading","listening"].includes(ie?.module))&&Re()}),window.addEventListener("jp-study-reference-loaded",p=>{if(ie?.module!=="grammar"||ie.key!==p.detail)return;let f=m.querySelector(".lesson-references");if(!f)return;W(f,ie.key);let w=m.querySelector("[data-missing-source]"),P=w&&document.getElementById(`source-${ie.itemId}`);P&&f.contains(P)&&(w.remove(),P.focus())});function Te(){try{localStorage.setItem(on,JSON.stringify(h))}catch{Se=!1}}function Le(p){let f=I.read().filter(y=>O.has(y.key)&&Object.hasOwn(We,y.module)),w=f[0]||(O.has("y4-intermediate-1-l05")?{key:"y4-intermediate-1-l05",module:"reading",itemId:null,readerPosition:null}:null),P=w?O.get(w.key):null,U=w?ot(w.key)?.title||Ln[w.key]:null,ue=p||P?.schoolYear||4;if(ue>=1&&ue<=3){wn(S,{catalog:u,activeYear:ue,recentEntries:f,byKey:O});return}let $e=y=>{let A=O.get(y.key);return`<a href="${we(y.key,y.module,y.itemId)}" data-resume-reader="${o(y.readerPosition||"")}">
        ${o(Rt(A))} · ${Bt(A,y.module)}</a>`};S.innerHTML=`<header class="course-heading">
      <p class="eyebrow">大家的日本語 · 第 1–4 學年</p>
      <h1>日本語溫習室</h1>
    </header>
    ${P?`<section class="course-hero course-resume" data-course-nav="recent" aria-labelledby="course-resume-title">
      <div class="course-hero-top">
        <span class="course-hero-pill" id="course-resume-title">${f.length?"繼續上次學習":"學習起點"}</span>
        <span class="course-hero-meta">${o(Rt(P))}</span>
      </div>
      <h2 class="course-hero-title" lang="ja">${U?`第 ${P.lesson} 課 · ${o(U)}`:`第 ${P.lesson} 課 · ${Bt(P,w.module)}`}</h2>
      <div class="course-hero-actions">
        <a class="course-primary course-hero-cta" href="${we(w.key,w.module,w.itemId)}" data-resume-reader="${o(w.readerPosition||"")}">
          ▶ ${f.length?`繼續${Bt(P,w.module)}`:"開始閱讀第 5 課"}
        </a>
        <a class="course-hero-sub" href="${we(w.key,"vocabulary")}">生字</a>
        <a class="course-hero-sub" href="${we(w.key,"grammar")}">文法</a>
        <a class="course-hero-sub" href="${we(w.key,"listening")}">${Qt(P)?"聆聽":"會話"}</a>
      </div>
      ${f.length>1?`<details class="course-recent-more"><summary>其他最近課堂</summary><ul>${f.slice(1).map(y=>`<li>${$e(y)}</li>`).join("")}</ul></details>`:""}
    </section>`:""}
    <section class="course-browse" aria-label="瀏覽全部課程">
      <div class="course-browse-head">
        <h2>全部課程</h2>
        <nav class="course-year-cards" data-course-nav="years" aria-label="按學年瀏覽">
          ${[1,2,3,4].map(y=>`<a class="course-year-card" data-course-year="${y}" href="${nt(y)}"
            aria-expanded="${ue===y}" aria-controls="course-list"><b>第 ${y} 學年</b><span>${u.filter(A=>A.schoolYear===y).length} 課</span></a>`).join("")}
        </nav>
      </div>
      <div id="course-list" data-course-nav="directory" tabindex="-1">${fs(u,ue)}</div>
    </section>`}function qe(p={}){h=ur(h,j(),{...p,reviewCards:s().cards}),Te(),yt(location.hash).view!=="remedial"?location.hash="/remedial":(Me(),V.querySelector("#question-prompt")?.focus())}function W(p,f){let w=a.filter(P=>at(P)===f);p.innerHTML=w.length?`<h3>學校補充資料</h3>
      <div class="course-material-list">${w.map(ds).join("")}</div>`:""}async function Ce(p){let f=O.get(p.key),w=p.module;if(!f){k.replaceChildren(),E.innerHTML=`<h1>找不到這課</h1>${ls}`;return}if(kt(p)&&w==="reading")return k.replaceChildren(),E.replaceChildren(),B.documentTitle;let P=ot(f.key);if(P&&w==="listening")return k.replaceChildren(),q=Kr(E,{lesson:f,metadata:P,module:f.modules.listening,assetUrl:it,privateFetch:xt,openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),applyRate:J=>{try{let ye=Number(localStorage.getItem(Wt));ye>=.5&&ye<=2&&(J.playbackRate=ye)}catch{}},getRate:()=>{try{return Number(localStorage.getItem(Wt))||1}catch{return 1}}}),q.focusTarget;if(P&&["vocabulary","grammar","exercises"].includes(w)){k.replaceChildren();let J=w==="exercises"?[]:t.filter(_=>_.type===w&&at(_)===f.key),ye=w==="exercises"?t.filter(_=>_.type==="grammar"&&at(_)===f.key):[],De=w==="grammar"?a.filter(_=>at(_)===f.key):[],C=w==="exercises"?j().filter(_=>_.lessonKey===f.key):[];return K=Zr(E,{lesson:f,metadata:P,type:w,records:J,grammarRecords:ye,references:De,lessonQuestions:C,reviewProgress:s(),itemId:p.itemId,openReview:r,openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),savePosition:()=>le(),speak:c}),K.focusTarget}if(w==="reading"){k.replaceChildren();let J=Y.get(f.key);return oe=os(E,{lesson:f,catalog:u,previousLesson:u[J-1]||null,nextLesson:u[J+1]||null,assetUrl:it,privateFetch:xt,fetchPublicReading:async ye=>{let De=await fetch(`data/reading/${encodeURIComponent(ye)}.json`);return De.ok?De.json():null},openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),getVocabulary:ye=>re(ye),getAccountId:i,getRate:()=>Ba(),setRate:ye=>{try{localStorage.setItem(Wt,String(ye))}catch{}}}),oe.focusTarget}if(Pa(f)&&["vocabulary","grammar","listening","exercises"].includes(w)){k.replaceChildren();let J=Y.get(f.key),ye=w==="vocabulary"||w==="grammar"?t.filter(z=>z.type===w&&at(z)===f.key):[],De=w==="grammar"?a.filter(z=>at(z)===f.key):[],C=f.modules[w],_=w==="listening"?async z=>{let T=L,de={isCurrent:()=>T===L,getAccountId:i,vocabulary:re(f.key),async load(Ve,G){let Oe=await(await xt(it(Ve),G)).blob();if(!de.isCurrent())return null;let Ae=URL.createObjectURL(Oe);return D.push(Ae),Ae}};if(C.online?.shared){de.isCurrent()&&z.insertAdjacentHTML("beforeend",`<p><a class="y13-link-btn" href="${we(f.key,"reading")}">睇課文及播放本段 →</a></p>`);return}if(!f.reading){await Na(z,C,de);return}let se=f.local.reading?.kind==="dialogue"&&f.local.reading.pages.some(Ve=>Ve.readerId),Pe=!!(C.audioId||C.online||se),ve='<div class="lesson-reading-practice"><p role="status">正在載入本課練習…</p></div>';z.innerHTML=`${Pe?'<div class="lesson-original"></div>':""}${ve}`;let Fe=z.querySelector(".lesson-original"),Ye=z.querySelector(".lesson-reading-practice"),Qe=async()=>{try{let Ve=Ct(v?.(f.reading),f.key);if(!Ve){let G=await fetch(f.reading,{cache:"no-cache"});if(!G.ok)throw new Error("Missing reading lesson");Ve=Ct(await G.json(),f.key)}if(!Ve)throw new Error("Invalid reading lesson");if(!de.isCurrent())return;N=Mt(Ye,Ve,{mode:p.mode,listening:!0,vocabulary:de.vocabulary,accountId:i(),speak:c&&(G=>(z.querySelectorAll("audio").forEach(He=>He.pause()),c(G)))})}catch{de.isCurrent()&&(Ye.innerHTML='<p class="course-note" role="status">暫時未能載入本課練習。</p>')}};await Promise.all([Qe(),Fe&&(se?En(Fe,f,de,p.itemId):Na(Fe,C,de))])}:void 0;return w==="exercises"&&j(),K=ns(E,{lesson:f,catalog:u,previousLesson:u[J-1]||null,nextLesson:u[J+1]||null,type:w,records:ye,references:De,itemId:p.itemId,openReview:r,openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),savePosition:()=>le(),speak:c,startLessonExercises:()=>qe({lessonKey:f.key}),mountListening:_}),K.focusTarget}let U=f.modules[w],ue=Y.get(f.key),$e=(J,ye)=>J?`<a href="${we(J.key,w)}">${ye}<small>${o(Rt(J))}</small></a>`:"";k.innerHTML=`<a class="back-link" href="${nt(f.schoolYear,f.key)}">← 第 ${f.schoolYear} 學年</a>
      <header class="course-heading"><p class="eyebrow">${o(f.book)} · 第 ${f.schoolYear} 學年</p>
      <h1>第 ${f.lesson} 課</h1></header>
    <nav class="lesson-modules" aria-label="本課學習活動">
      ${us(f).map(([J,ye])=>`<a href="${we(f.key,J)}" ${J===w?'aria-current="page"':""}>
        ${ye}</a>`).join("")}
    </nav>
    <div class="module-heading"><h2>${o(U.title||Bt(f,w))}</h2></div>
    ${U.evidence?`<p class="course-note">${o(U.evidence)}</p>`:""}`,E.innerHTML=`<div id="lesson-module-content"></div>
    <footer class="lesson-footer">
      ${w!=="exercises"&&f.modules.exercises.available?`<a href="${we(f.key,"exercises")}">用五題重溫這課 →</a>`:""}
      <button type="button" id="open-lesson-cards">本課溫習卡</button>
    </footer>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${$e(u[ue-1],"← 上一課")}${$e(u[ue+1],"下一課 →")}
    </nav>`,m.querySelector("#open-lesson-cards").addEventListener("click",()=>r(f,w));let y=m.querySelector("#lesson-module-content");if(w==="vocabulary"||w==="grammar"){let J=t.filter(ye=>ye.type===w&&at(ye)===f.key);if(y.innerHTML=`<p class="content-origin">學校教材 · ${U.count} 項</p>
        <div class="course-material-list">${J.map(ds).join("")}</div>
        ${w==="grammar"?'<div class="lesson-references"></div>':""}`,w==="grammar"&&W(y.querySelector(".lesson-references"),f.key),y.addEventListener("click",ye=>{let De=ye.target.closest("[data-material-review]");De&&(le(),r(f,w,De.dataset.materialReview))}),p.itemId){let ye=document.getElementById(`source-${p.itemId}`);if(ye&&y.contains(ye))return ye;y.insertAdjacentHTML("afterbegin",'<p class="course-note" role="status" data-missing-source>這課暫未找到指定項目，可查看下方教材。</p>')}return}if(w==="exercises"){j(),y.innerHTML=`<article class="exercise-intro"><p class="content-origin">原創練習 · 可選題目 ${U.count} 題</p>
        <p>作答後可查看繁中解說、教材例句與原課連結。</p>
        <button class="course-primary" id="start-lesson-exercises" ${U.available?"":"disabled"}>開始本課五題</button>
        ${Qt(f)&&f.reading?`<p><a href="${we(f.key,"reading")}?mode=questions">做本課閱讀理解 →</a></p>`:""}</article>`,y.querySelector("button").addEventListener("click",()=>qe({lessonKey:f.key}));return}let A=L,H={isCurrent:()=>A===L,getAccountId:i,vocabulary:re(f.key),async load(J,ye){let C=await(await xt(it(J),ye)).blob();if(!H.isCurrent())return null;let _=URL.createObjectURL(C);return D.push(_),_}};if(w==="listening"&&U.online?.shared){H.isCurrent()&&y.insertAdjacentHTML("beforeend",`<p><a href="${we(f.key,"reading")}">睇課文及播放本段 →</a></p>`);return}if(!f.reading){w==="reading"&&await En(y,f,H,p.itemId),w==="listening"&&await Na(y,U,H);return}let pe=w==="listening"&&f.local.reading?.kind==="dialogue"&&f.local.reading.pages.some(J=>J.readerId),ke=w==="reading"?!!U.pages?.some(J=>J.readerId):!!(U.audioId||U.online||pe),ce='<div class="lesson-reading-practice"><p role="status">正在載入本課練習…</p></div>';y.innerHTML=`${ke?'<div class="lesson-original"></div>':""}
      ${ce}
      ${w==="reading"&&!ke?hs(f,U.assetId&&it(U.assetId)):""}`;let xe=y.querySelector(".lesson-original"),Ee=y.querySelector(".lesson-reading-practice"),Z=async()=>{try{let J=Ct(v?.(f.reading),f.key);if(!J){let ye=await fetch(f.reading,{cache:"no-cache"});if(!ye.ok)throw new Error("Missing reading lesson");J=Ct(await ye.json(),f.key)}if(!J)throw new Error("Invalid reading lesson");if(!H.isCurrent())return;N=Mt(Ee,J,{mode:p.mode,listening:w==="listening",vocabulary:H.vocabulary,accountId:i(),speak:c&&(ye=>(y.querySelectorAll("audio").forEach(De=>De.pause()),c(ye)))})}catch{H.isCurrent()&&(Ee.innerHTML='<p class="course-note" role="status">暫時未能載入本課練習。</p>')}};await Promise.all([Z(),xe&&(w==="reading"||pe?En(xe,f,H,p.itemId):Na(xe,U,H))])}function be(p,f,w){let P=O.get(p.lessonKey),U=we(p.lessonKey,p.module,p.sourceId),ue=we(p.lessonKey,p.exampleModule,p.exampleSourceId);return`<div class="question-feedback" ${f.correct?"":"data-incorrect"}>
      <h3 id="question-feedback-title" tabindex="-1">${f.correct?"答對了":"正確答案"} · ${o(p.options.find($e=>$e.id===p.answerId).text)}</h3>
      <p>${o(p.explanationZh)}</p>
      <blockquote class="feedback-example"><p lang="ja">${o(p.example.ja)}</p><p>${o(p.example.zh)}</p></blockquote>
      <div class="feedback-links"><a href="${U}">回看 ${o(Rt(P))} · ${We[p.module]} →</a>
      ${ue===U?"":`<a href="${ue}">查看教材例句 →</a>`}</div>
      <button type="button" class="course-primary" id="next-question">${w===4?"查看五題結果":"下一題"}</button>
    </div>`}function Me(){j();let p=h.session;p&&!p.ids.every(P=>F.has(P))&&(h={...h,session:null},Te(),p=null);let f=`<div class="pillar-switcher" role="navigation" aria-label="溫習功能切換">
      <button type="button" data-sub-view="review">閃卡溫習</button>
      <button type="button" class="active" data-sub-view="remedial" aria-current="page">五題補弱</button>
    </div><header class="course-heading"><p class="eyebrow">原創練習 · AI 輔助</p>
      <h1>五題快速補弱</h1></header>`,w=Object.keys(h.wrong).filter(P=>F.has(P)).length;if(!p||p.finished){let P=p?.finished?`<article class="remedial-result"><h2 tabindex="-1">完成五題</h2>
        <p><b>${Object.values(p.answers).filter(U=>U.correct).length} / 5</b> 答對</p>
        <ol>${p.ids.map(U=>{let ue=F.get(U);return`<li>${p.answers[U].correct?"答對":"答錯"} · ${o(ue.prompt)}
          <a href="${we(ue.lessonKey,ue.module,ue.sourceId)}">${o(Rt(O.get(ue.lessonKey)))}</a></li>`}).join("")}</ol></article>`:"";V.innerHTML=`${f}${P}<div class="remedial-start">
        <h2>選擇練習方式</h2>
        <button type="button" class="course-primary" id="start-quick">開始跨學年五題</button>
        <button type="button" id="start-wrong">跨學年錯題優先</button>
        <p>原創錯題 ${w} 題 · 已完成 ${h.completed} 組</p>
        <p class="course-note">錯題優先會參考溫習卡及原創題的答錯紀錄。少於五題時會加入標示為「補充溫習」的題目。</p>
      </div>${cs}`,V.querySelector("#start-quick").addEventListener("click",()=>qe()),V.querySelector("#start-wrong").addEventListener("click",()=>qe({wrongOnly:!0}))}else{let P=F.get(p.ids[p.index]),U=p.answers[P.id],ue=O.get(P.lessonKey),$e=p.supplementIds.includes(P.id)?"補充溫習":p.wrongOnly?"錯題重試":"原創題";V.innerHTML=`${f}<article class="remedial-card">
        <div class="remedial-meta"><b>第 ${p.index+1} / 5 題</b><span>${$e}</span></div>
        <p>${o(Rt(ue))} · ${We[P.module]}</p>
        <h2 id="question-prompt" tabindex="-1">${o(P.prompt)}</h2>
        <div class="question-options" role="group" aria-labelledby="question-prompt">${P.options.map(y=>{let A=U?y.id===P.answerId?"option-correct":y.id===U.answerId?"option-wrong":"":"";return`<button type="button" data-answer="${y.id}" ${U?"disabled":""} class="${A}">${o(y.text)}
            ${A==="option-correct"?" ✓":""}</button>`}).join("")}</div>
        ${U?be(P,U,p.index):""}
      </article>
      <button type="button" id="new-remedial-session">另開一組跨年五題</button>${cs}`,V.querySelectorAll("[data-answer]").forEach(y=>y.addEventListener("click",()=>{h=pr(h,j(),y.dataset.answer,s().cards),Te(),Me(),V.querySelector("#question-feedback-title")?.focus()})),V.querySelector("#next-question")?.addEventListener("click",()=>{h=gr(h),Te(),Me(),V.querySelector("#question-prompt, .remedial-result h2")?.focus()}),V.querySelector("#new-remedial-session").addEventListener("click",()=>qe())}V.querySelector("#remedial-storage-status").textContent=Se?"補弱練習進度儲存在此瀏覽器。":"瀏覽器未能儲存補弱進度，重新載入後可能遺失。"}async function Re(){let p=yt(location.hash),f=ie,w=++L;N?.stop(),N=void 0,q?.dispose(),q=void 0,oe?.dispose(),oe=void 0,K?.dispose(),K=void 0,ie=p,fe=location.href;let P=dn(p.view),U=ae;ae=null;let ue=!f&&B.root&&!B.root.hidden&&kt(p)&&p.module==="reading",$e=B.show(p);m.querySelectorAll("audio").forEach(A=>{B.root?.contains(A)||A.pause()}),D.forEach(A=>URL.revokeObjectURL(A)),D=[];let y=p.view==="missing"?"lesson":p.view;if(n(y,{route:!1,lesson:O.get(p.key),preserveScroll:ue}),y==="courses")if(Le(p.year),P){let A=[...S.querySelectorAll("a")].find(pe=>pe.getAttribute("href")===P.link&&pe.closest("[data-course-nav]")?.dataset.courseNav===P.linkSection&&pe.dataset.courseFocus===P.linkKind),H=A?.closest("details");H&&(H.open=!0),A?.focus({preventScroll:!0}),window.scrollTo(0,P.scroll)}else p.lesson?[...S.querySelectorAll(".lesson-tile")].find(A=>A.dataset.lessonKey===p.lesson)?.querySelector("h3 a").focus():p.year&&f?.view==="courses"&&S.querySelector("#year-lessons-title")?.focus();if(y==="library"&&l(p,P),y==="remedial"&&Me(),p.view==="lesson"){let A=p.module==="reading"&&ot(p.key)?.pages.some(ke=>`p-${ke.page}`===p.itemId)?p.itemId:null,H=U||P?.readerPosition||A;Ne(p,H||null);let pe=await Ce(p);if(H&&await $e,w!==L||ue&&!P&&!H)return;if(H){let ke=[...m.querySelectorAll("[data-sentence-id], [data-block-id], [data-reading-position]")].find(ce=>ce.getClientRects().length&&(ce.dataset.sentenceId===H||ce.dataset.blockId===H||ce.dataset.readingPosition===H));ke?ke.scrollIntoView({block:"start"}):P&&window.scrollTo(0,P.scroll)}else P?(pe?.focus({preventScroll:!0}),window.scrollTo(0,P.scroll)):pe?.focus()}p.view==="missing"&&(k.replaceChildren(),E.innerHTML=`<h1>找不到這個頁面</h1>${ls}`)}history.scrollRestoration="manual",window.addEventListener("hashchange",Re),await Re()}var io=300*1e3;function js(){let e=document.querySelector("#offline-status"),t=document.querySelector("#pwa-update"),a=document.querySelector("#pwa-update-now"),n=document.querySelector("#pwa-update-later"),r=document.querySelector("#check-for-update-button"),s=document.querySelector("#update-check-status"),i=document.querySelector("#offline-download"),l=document.querySelector("#offline-cancel"),b=document.querySelector("#offline-remove"),c=document.querySelector("#offline-progress"),v=document.querySelector("#offline-size"),$=document.querySelector("#offline-connection");if(!e||!t||!r||!s)return;if(!("serviceWorker"in navigator)){e.textContent="此瀏覽器未能儲存基本教材副本。",e.dataset.state="incomplete",r.disabled=!0;return}let S,m=0,k=!1,E=!1,B=!1,te=!1,re,N=!1,q=()=>navigator.serviceWorker.controller||S?.active,oe={online:"未下載基本教材。",ready:"基本教材已可離線使用。",incomplete:"基本教材副本未完整，請連線後重新下載。",removed:"已移除基本教材副本。"},K={quota:"儲存空間不足，下載未完成。",network:"下載未完成，請檢查連線後重試。",storage:"目前無法讀寫離線儲存，請稍後重試。"};function V(){let D=navigator.onLine;$.hidden=D;let{ready:L,state:Se,downloading:ie,updateAvailable:fe,readerMissing:ae,completed:Ie=0,total:he=0,bytes:Ne,estimatedBytes:le,error:ee,cancelled:Te}=re||{},Le=L?"舊版基本教材仍可離線使用。":"",qe=oe[Se]||"正在檢查基本教材的離線狀態…";ae&&L&&(qe="基本教材已可離線使用。公開課文尚未下載。"),fe&&L&&(qe="有新版基本教材可下載，現有副本仍可離線使用。"),Te&&(qe=`已取消下載。${Le}`),ee&&(qe=`${K[ee]||K.storage}${Le}`),ie&&(qe=`正在下載基本教材${he?`（${Ie}／${he} 個檔案）`:""}。${Le}`),e.textContent=qe,e.dataset.state=L&&!D&&!ie?"offline":Se||"checking";let W=L&&Ne?Ne:le,Ce=L&&Ne&&fe&&le?`，新版本約 ${(le/1024/1024).toFixed(1)} MB`:"";v.textContent=W?`${L&&Ne?"現有副本":"預計下載"}約 ${(W/1024/1024).toFixed(1)} MB${Ce}。`:"",c.hidden=!ie,ie&&he?(c.max=he,c.value=Ie):c.removeAttribute("value"),i.textContent=fe?"下載離線更新":Se==="incomplete"||ae?"重新下載基本教材":"下載基本教材",i.hidden=!!(L&&!fe&&!ae&&!ie),i.disabled=!q()||!re||!D||!!ie||N,l.hidden=!ie,l.disabled=N,b.hidden=!(L||Se==="incomplete")||!!ie,b.disabled=N}function ne(D){let L=q();!L||N||(N=!0,V(),L.postMessage({type:D}))}let u=(D,L="")=>{s.textContent=D,s.dataset.state=L,s.hidden=!D},O=()=>{let D=yt(location.hash),L=D.module==="reading"&&kt(D),Se=!!(S?.waiting&&navigator.serviceWorker.controller);t.hidden=!Se||L||B,!te&&(Se&&L?u("發現新版本，可在這裡更新。","available"):s.dataset.state==="available"&&u(""))},Y=()=>q()?.postMessage({type:"GET_OFFLINE_STATUS"}),I=()=>{if(!(!k||E)){try{if(sessionStorage.getItem("jp-study-update-reload")==="1")return;sessionStorage.setItem("jp-study-update-reload","1")}catch{}E=!0,window.location.reload()}},x=()=>{let D=S?.waiting;return D?(k=!0,D.postMessage({type:"SKIP_WAITING"}),!0):!1},F=()=>{!S||!navigator.onLine||Date.now()-m<io||(m=Date.now(),S.update().catch(()=>{}))},j=D=>{te=!1,r.disabled=!1,D&&u(D)},h=D=>{D&&D.addEventListener("statechange",()=>{let L=navigator.serviceWorker.controller;D.state==="installed"&&S?.waiting===D&&L&&L!==D&&(te?(u("正在套用新版本…"),x()):O()),D.state==="redundant"&&te&&j("更新檢查未完成")})};navigator.serviceWorker.addEventListener("message",D=>{let L=D.data||{};if(L.type==="OFFLINE_STATUS"){let Se=re?.ready;re=L,N=!1,V(),!Se&&re.ready&&navigator.storage?.persist?.().catch(()=>{})}L.type==="UPDATE_ACTIVATED"&&I()}),navigator.serviceWorker.addEventListener("controllerchange",()=>{I(),Y(),O()}),window.addEventListener("online",()=>{V(),F(),Y()}),window.addEventListener("offline",()=>{V(),Y()}),window.addEventListener("jp-study-tools-opened",Y),window.addEventListener("hashchange",O),i.addEventListener("click",()=>ne("DOWNLOAD_OFFLINE")),l.addEventListener("click",()=>ne("CANCEL_OFFLINE")),b.addEventListener("click",()=>ne("REMOVE_OFFLINE")),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&F()}),a.addEventListener("click",()=>{S?.waiting&&(a.disabled=!0,x())}),n.addEventListener("click",()=>{B=!0,O()}),r.addEventListener("click",async()=>{if(!(!S||te)){if(!navigator.onLine){u("目前離線，無法檢查更新","error");return}te=!0,r.disabled=!0,u("正在檢查更新…");try{await S.update(),S.waiting?(u("正在套用新版本…"),x()):S.installing||j("已是最新版本")}catch{j("暫時無法檢查更新","error")}}}),V(),navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"}).then(D=>{S=D;try{sessionStorage.removeItem("jp-study-update-reload")}catch{}h(D.installing),D.addEventListener("updatefound",()=>h(D.installing)),O(),navigator.serviceWorker.ready.then(Y),F()}).catch(()=>{re={state:"incomplete",error:"storage"},V()})}function Cn(e=globalThis.navigator){let t=e?.audioSession;if(!t)return!1;try{return t.type="playback",t.type==="playback"}catch{return!1}}function oo(e=globalThis.navigator,t=globalThis.matchMedia){let a=e?.userAgent||"",n=/iPad|iPhone|iPod/.test(a)||e?.platform==="MacIntel"&&(e?.maxTouchPoints||0)>1,r=n&&/Safari/.test(a)&&!/CriOS|FxiOS|EdgiOS|OPiOS/.test(a),s=!!(t?.("(display-mode: standalone)")?.matches||e?.standalone===!0),i=/Edg\//.test(a)?"edge":/Chrome\//.test(a)?"chrome":"other";return{isIOS:n,isSafari:r,isStandalone:s,browser:i}}function lo(e){return e.isIOS&&e.isSafari?{title:"將 Japanese Study 加入主畫面",content:"<ol><li>按 Safari 的「分享」按鈕。</li><li>選擇「加入主畫面」。</li><li>如有「開啟為網頁 App」選項，請啟用。</li><li>按「加入」。</li></ol>"}:e.isIOS?{title:"請使用 Safari 安裝",content:"<p>請先在 Safari 開啟這個網站，再按「分享」→「加入主畫面」。</p>"}:e.browser==="edge"?{title:"安裝 Japanese Study",content:"<p>此瀏覽器目前未提供原生安裝提示。請按右上角「⋯」→「應用程式」→「安裝此網站為應用程式」。</p>"}:e.browser==="chrome"?{title:"安裝 Japanese Study",content:"<p>此瀏覽器目前未提供原生安裝提示。請按右上角「⋮」→「投放、儲存及分享」→「安裝頁面為應用程式」。</p>"}:{title:"安裝 Japanese Study",content:"<p>此瀏覽器目前未提供原生安裝提示。請使用瀏覽器選單中的「安裝」或「加入主畫面」功能。</p>"}}function xs(){let e=document.querySelector("#install-app-button"),t=document.querySelector("#install-modal"),a=document.querySelector("#install-modal-dialog"),n=document.querySelector("#install-modal-title"),r=document.querySelector("#install-modal-content"),s=document.querySelector("#install-modal-close"),i=document.querySelector("#install-modal-confirm");if(!e||!t||!a||!n||!r||!s||!i)return;let l=null,b=null,c=()=>oo(),v=()=>{e.hidden=c().isStandalone},$=()=>{t.hidden=!0,b?.isConnected&&b.focus()},S=()=>{let k=lo(c());n.textContent=k.title,r.innerHTML=k.content,b=document.activeElement,t.hidden=!1,a.focus()},m=async()=>{if(!l){S();return}let k=l;l=null;try{await k.prompt(),(await k.userChoice)?.outcome==="accepted"&&(e.hidden=!0)}catch{}};window.addEventListener("beforeinstallprompt",k=>{k.preventDefault(),l=k}),window.addEventListener("appinstalled",()=>{l=null,e.hidden=!0,$()}),window.matchMedia?.("(display-mode: standalone)").addEventListener?.("change",v),e.addEventListener("click",m),s.addEventListener("click",$),i.addEventListener("click",$),t.addEventListener("click",k=>{k.target===t&&$()}),document.addEventListener("keydown",k=>{k.key==="Escape"&&!t.hidden&&(k.stopPropagation(),$())}),v()}var Es={apiKey:"AIzaSyCSdO3u3tKY2r4iCoyz43PJB_GzRur2K3Q",authDomain:"japanese-study-sync.firebaseapp.com",projectId:"japanese-study-sync",storageBucket:"japanese-study-sync.firebasestorage.app",messagingSenderId:"702979152344",appId:"1:702979152344:web:b47bb163030d4f88557aad"};var Mn="https://www.gstatic.com/firebasejs/10.14.1";async function As(e){let[t,a,n]=await Promise.all([import(`${Mn}/firebase-app.js`),import(`${Mn}/firebase-auth.js`),import(`${Mn}/firebase-firestore.js`)]),r=t.getApps().length?t.getApp():t.initializeApp(Es),s=a.getAuth(r),i=n.getFirestore(r);return await a.setPersistence(s,a.browserLocalPersistence),a.onAuthStateChanged(s,e),{auth:s,db:i,firestoreSdk:n,async signIn(){let l=new a.GoogleAuthProvider;l.setCustomParameters({prompt:"select_account"});try{return await a.signInWithPopup(s,l)}catch(b){throw["auth/popup-closed-by-user","auth/cancelled-popup-request"].includes(b.code)?new Error("已取消 Google 登入。"):b.code==="auth/popup-blocked"?new Error("登入視窗被封鎖，請允許彈出視窗後重試。"):new Error("Google 登入失敗，請稍後再試。")}},signOut:()=>a.signOut(s)}}var Oa="jp-study-flashcard-review-progress",pa="jp-study-guest-review-progress",Is=1;function qs(e){return Object.values(St(e).cards).some(t=>t.status||t.bookmarked)}function Et(e){return St(JSON.parse(JSON.stringify(St(e))))}function Ts(e){let t=Date.parse(e);return Number.isFinite(t)?t:null}function Xt(e,t,{preserveBookmarks:a=!0}={}){let n=St(e),r=St(t),s={},i=[];for(let l of new Set([...Object.keys(n.cards),...Object.keys(r.cards)])){let b=n.cards[l],c=r.cards[l];if(!b){s[l]=c;continue}if(!c){s[l]=b;continue}let v=Ts(b.lastReviewed),$=Ts(c.lastReviewed),S=b;b.status!==c.status?v!==null&&$!==null&&v!==$?S=v>$?b:c:i.push(l):$!==null&&(v===null||$>v)&&(S=c),a||(S=$!==null&&(v===null||$>v)?c:b);let m=S.lastReviewed,k=a?b.bookmarked||c.bookmarked:S.bookmarked;s[l]={...S.status?{status:S.status}:{},...k?{bookmarked:!0}:{},...m?{lastReviewed:m}:{}}}return{progress:{version:1,cards:s},conflicts:i}}function Cs(e,t,a){return{schemaVersion:Is,cardId:e,status:t.status||null,bookmarked:t.bookmarked===!0,lastReviewed:t.lastReviewed||null,updatedAt:a}}function Ms(e){let t={};for(let a of e){if(!a||a.schemaVersion!==Is||typeof a.cardId!="string")continue;let n={};["correct","incorrect"].includes(a.status)&&(n.status=a.status),a.bookmarked===!0&&(n.bookmarked=!0),typeof a.lastReviewed=="string"&&(n.lastReviewed=a.lastReviewed),(n.status||n.bookmarked||n.lastReviewed)&&(t[a.cardId]=n)}return{version:1,cards:t}}var ga=e=>`jp-study-sync-migration-${e}`,Rn=e=>`jp-study-sync-account-${e}`,Pn="jp-study-progress-owner",co=e=>encodeURIComponent(e);function Rs({getProgress:e,setProgress:t,onStatus:a,onUser:n,onMigration:r,onError:s,authFactory:i=As,storage:l}){if(!l)try{l=globalThis.localStorage}catch{l={getItem:()=>null,removeItem:()=>{},setItem:()=>{throw new Error("本機儲存不可用")}}}let b,c=null,v=null,$=null,S=0,m,k=null,E=(x,F)=>a?.({state:x,message:F}),B=(x,F=null)=>{try{return JSON.parse(l.getItem(x)||"null")??F}catch{return F}},te=(x,F)=>l.setItem(x,JSON.stringify(F)),re=x=>v===x&&x.generation===S,N=()=>`已同步 · ${new Intl.DateTimeFormat("zh-HK",{dateStyle:"short",timeStyle:"short"}).format(new Date)}`;function q(x){te(Rn(x.uid),{progress:x.progress,pending:[...x.pending]})}async function oe(x){let{collection:F,getDocs:j}=b.firestoreSdk,h=await j(F(b.db,"users",x.uid,"progress"));return Ms(h.docs.map(D=>D.data()))}async function K(x,F,j){let{doc:h,writeBatch:D,serverTimestamp:L}=b.firestoreSdk;for(let Se=0;Se<j.length;Se+=450){let ie=D(b.db);for(let fe of j.slice(Se,Se+450))ie.set(h(b.db,"users",x.uid,"progress",co(fe)),Cs(fe,F.cards[fe]||{},L()));if(await ie.commit(),!re(x))return}}async function V(){let x=v;if(!x?.active||!x.pending.size)return!0;if(x.inFlight)return x.inFlight;let F=[...x.pending],j=Et(x.progress);E("syncing","同步中…");let h=!1;return x.inFlight=(async()=>{try{if(await K(x,j,F),!re(x))return!1;for(let D of F)JSON.stringify(x.progress.cards[D])===JSON.stringify(j.cards[D])&&x.pending.delete(D);return q(x),E(x.pending.size?"pending":"synced",x.pending.size?"尚未同步":N()),h=!0,!0}catch(D){return re(x)&&(E(globalThis.navigator?.onLine===!1?"offline":"error",globalThis.navigator?.onLine===!1?"等待網絡連線":"同步失敗，請重試"),s?.(D)),!1}finally{x.inFlight=null,h&&re(x)&&x.pending.size&&(clearTimeout($),$=setTimeout(()=>void V(),1200))}})(),x.inFlight}function ne(x,F=Object.keys(x.cards)){let j=v;if(j){j.progress=Et(x),F.forEach(h=>j.pending.add(h));try{q(j)}catch(h){E("error","無法保存待同步進度"),s?.(h);return}j.active&&(E("pending","尚未同步"),clearTimeout($),$=setTimeout(()=>void V(),1200))}}function u(x,F,j){return x.migration||(x.migration=O(x,F,j).finally(()=>{x.migration=null})),x.migration}async function O(x,F,j){te(`jp-study-sync-backup-${x.uid}`,{createdAt:new Date().toISOString(),local:F,cloud:j}),E("pending","請選擇進度處理方式");let h=await r({local:Et(F),cloud:Et(j),merge:Xt(F,j)});if(re(x)){if(h!=="merge"&&h!=="cloud"){l.setItem(ga(x.uid),"deferred"),q(x),E("pending","尚未同步");return}x.progress=h==="cloud"?Et(j):Xt(x.progress,j).progress,x.pending.clear(),x.active=!0,t(x.progress),l.setItem(ga(x.uid),h==="cloud"?"cloud":"merged"),h==="merge"?ne(x.progress,Object.keys(x.progress.cards)):q(x),x.pending.size?await V():E("synced","已同步")}}async function Y(x){let F=v;if(F){F.progress=Et(e());try{q(F)}catch(D){s?.(D)}}let j=B(Pn);clearTimeout($);let h=++S;v=null,c=x;try{if(!c){j&&t(B(pa,{})),l.removeItem(Pn),E("guest","進度保存在此裝置"),n?.(null);return}let D=!j&&!B(Rn(c.uid))&&l.getItem(ga(c.uid))&&B(pa);!j&&!D&&te(pa,Et(e()));let L=B(Rn(c.uid)),Se=j===c.uid?Xt(e(),L?.progress||{},{preserveBookmarks:!1}).progress:Et(D?e():L?.progress||B(pa,{})),ie={uid:c.uid,generation:S,progress:Se,pending:new Set(Array.isArray(L?.pending)?L.pending.filter(Ie=>typeof Ie=="string"):[]),active:!1,inFlight:null};v=ie,te(Pn,c.uid),t(Se),n?.(c),E("syncing","正在讀取雲端進度…");let fe=await oe(ie);if(!re(ie))return;let ae=l.getItem(ga(ie.uid));if(ae==="deferred"||!ae&&qs(Se))await u(ie,ie.progress,fe);else{ie.progress=Xt(ie.progress,fe,{preserveBookmarks:!1}).progress,ie.active=!0,t(ie.progress),q(ie);for(let[Ie,he]of Object.entries(ie.progress.cards))JSON.stringify(he)!==JSON.stringify(fe.cards[Ie])&&ie.pending.add(Ie);q(ie),ie.pending.size?await V():E("synced","已同步")}}catch(D){h===S&&E("error","同步失敗，請重試"),s?.(D)}}function I(){return b?Promise.resolve():k||(k=(async()=>{try{if(b=await i(x=>{if(!b){m=x;return}return Y(x)}),m!==void 0){let x=m;m=void 0,await Y(x)}}catch(x){E("unavailable","同步服務暫時不可用"),s?.(x)}})().finally(()=>{k=null}),k)}return{initialise:I,async login(){if(b||await I(),!b)throw new Error("登入服務尚未準備好，請連線後再試。");return b.signIn()},async readLessonPage(x,F){if(!b||!x||c?.uid!==x||!ir(F))return null;let j=S,{doc:h,getDocFromServer:D}=b.firestoreSdk,L=await D(h(b.db,"users",x,"lessonReaders",F));return S===j&&L.exists()?L.data():null},async logout(){if(v?.active){for(;v.pending.size;)if(!await V())throw new Error("尚有未同步進度。")}return b?.signOut()},queue:ne,flush:V,async retry(){b||await I();let x=v;if(!x)return;let F=await oe(x);if(!re(x))return;let j=l.getItem(ga(x.uid));if(!j||j==="deferred"){await u(x,x.progress,F);return}x.progress=Xt(x.progress,F,{preserveBookmarks:!1}).progress,x.active=!0,t(x.progress);let h=Object.keys(x.progress.cards).filter(D=>JSON.stringify(x.progress.cards[D])!==JSON.stringify(F.cards[D]));h.length||x.pending.size?ne(x.progress,h):(q(x),E("synced","已同步"))},get user(){return c},get active(){return v?.active===!0}}}var fa=["127.0.0.1","localhost","[::1]"].includes(location.hostname),g={all:[],references:[],lessons:[],scopeDeck:[],deck:[],index:0,revealed:!1,quickSeen:0,seenKeys:new Set,type:["all","vocabulary","grammar"].includes(Ot("jp-study-deck-type"))?Ot("jp-study-deck-type"):"all",direction:Ot("jp-study-card-direction")==="zh-ja"?"zh-ja":"ja-zh",year:null,lesson:null,orderMode:Ot("jp-study-card-order-mode")==="random"?"random":"sequential",reviewFilter:"all",reviewProgress:St(Jn(Oa,{})),view:"courses",library:{query:"",years:[],lessons:[],types:[]}},R=e=>document.querySelector(e),Je=e=>[...document.querySelectorAll(e)],Ke=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Za=window.matchMedia("(max-width:780px)");async function Fa(e,t){let a=await fetch(e,{cache:"default",signal:t});if(!a.ok)throw new Error(`${e} 載入失敗 (${a.status})`);return a.json()}async function uo(){let e=new AbortController,t=setTimeout(()=>e.abort(),16e3);try{let a=await Fa("./data/course-boot.json?v=fast-study-1",e.signal);if(a?.version!==1||!Array.isArray(a.manifest?.lessons)||!a.manifest.lessons.length||!a.groups)throw new Error("課程資料格式無效");for(let n of a.manifest.lessons){for(let r of["vocabulary","grammar","reference"])if(n[r]&&!Array.isArray(a.groups[n[r]]))throw new Error("課程資料不完整");if(n.reading&&a.groups[n.reading]?.key!==at(n))throw new Error("閱讀資料不完整")}return a}finally{clearTimeout(t)}}async function po(e){try{let t=await fetch(`${e.reference}?v=year1-complete`,{cache:"no-cache"});if(!t.ok)throw new Error(`${e.reference} 載入失敗 (${t.status})`);let a=await t.json();if(!Array.isArray(a))throw new Error(`${e.reference} 格式無效`);g.references.push(...a);let n=new Map(g.lessons.map((r,s)=>[at(r),s]));if(g.references.sort((r,s)=>n.get(at(r))-n.get(at(s))||r.sourceOrder-s.sourceOrder),g.view==="library"){let r=document.activeElement?.dataset.librarySource;vt(!1,{limit:Pt,open:Ua()}),r&&Je("#library-grid [data-library-source]").find(s=>s.dataset.librarySource===r)?.focus({preventScroll:!0})}window.dispatchEvent(new CustomEvent("jp-study-reference-loaded",{detail:at(e)}))}catch(t){console.warn(t)}}var zn=!1;async function go(){try{let e=uo().catch(()=>null),t=yt(location.hash),a=null;t.view==="courses"&&(a=await Fa("./data/manifest.json?v=course-reading-2").catch(()=>null),Array.isArray(a?.lessons)&&ws(a,{year:t.year,getAccountId:()=>ya}));let n=await e,r=n?.manifest??a??await Fa("./data/manifest.json?v=course-reading-2");if(!Array.isArray(r.lessons))throw new Error("教材清單格式無效");g.lessons=r.lessons;let s=await Promise.all(r.lessons.flatMap(i=>["vocabulary","grammar"].filter(l=>i[l]).map(async l=>{let b=n?n.groups[i[l]]:await Fa(`${i[l]}?v=year1-complete`);if(!Array.isArray(b))throw new Error(`${i[l]} 格式無效`);return b.map(c=>({...c,type:l}))})));g.all=s.flat(),n&&(g.references=r.lessons.flatMap(i=>i.reference?n.groups[i.reference]:[])),Eo(),zt(),g.view==="library"&&(vt(),zn=!0),R("#edit-deck").disabled=!1,await Ss({manifest:r,items:g.all,references:g.references,switchView:Ga,localPreview:fa,intermediateReader:Ho,getReviewProgress:()=>g.reviewProgress,openReview:fo,getAccountId:()=>ya,restoreLibrary:Io,speak:Zn,getReading:i=>n?.groups[i]}),n||r.lessons.filter(i=>i.reference).forEach(i=>void po(i))}catch(e){console.error(e),R("#card-content").innerHTML='<p class="card-prompt">資料暫時載入唔到</p><h2 style="font-size:1.5rem">請重新整理頁面</h2>',R("#answer-actions").innerHTML="",R("#courses-view").textContent="課程資料暫時載入唔到，請重新整理頁面。",At(e.message||"教材載入失敗，請稍後再試。")}}function fo(e,t,a){g.year=e.schoolYear,g.lesson=e.lesson,g.type=["vocabulary","grammar"].includes(t)?t:"all",g.reviewFilter="all",R("#year-select").value=String(g.year),ma(g.lesson),R("#deck-type").value=g.type,a&&g.direction==="zh-ja"&&!g.all.find(n=>n.id===a)?.meaningZh?.trim()&&(g.direction="ja-zh",R("#card-direction").value=g.direction),zt(a),Ga("review")}function Hs(){return g.all.filter(e=>(g.type==="all"||e.type===g.type)&&e.schoolYear===g.year&&e.lesson===g.lesson&&(g.direction!=="zh-ja"||e.meaningZh?.trim()))}function Bs(e){return e.type==="reference"?"學校補充資料":e.type==="grammar"?"文法 Grammar":`生字 · ${e.category||"Vocabulary"}`}function _a(e){return e.title||e.pattern||e.kanji||e.kana}function Fn(){return g.lessons.find(e=>e.schoolYear===g.year&&e.lesson===g.lesson)||g.all.find(e=>e.schoolYear===g.year&&e.lesson===g.lesson)}function yo(){let e=Fn(),t=g.all.filter(l=>l.schoolYear===g.year&&l.lesson===g.lesson),a=t.filter(l=>l.type==="vocabulary").length,n=t.filter(l=>l.type==="grammar").length;Us(),R("#deck-summary").textContent=`第 ${g.year} 學年 · ${e?.book||""} 第 ${g.lesson} 課 · ${{all:"生字＋文法",vocabulary:"生字",grammar:"文法"}[g.type]} · ${g.direction==="ja-zh"?"日→中":"中→日"}`,g.view==="review"&&er(e);let r=R(".deck-info span"),s=R(".deck-info p");r&&(r.textContent=e?.book||""),s&&(s.textContent=`現有 Lesson ${g.lesson}：${a} 個生字、${n} 項文法。`);let i=g.direction==="zh-ja"?t.filter(l=>(g.type==="all"||l.type===g.type)&&!l.meaningZh?.trim()).length:0;R("#direction-note").hidden=!i,R("#direction-note").textContent=i?`${i} 項教材未提供中文意思，今次中文 → 日文模式暫不顯示。`:"",R("#mobile-direction-note").hidden=!i,R("#mobile-direction-note").textContent=R("#direction-note").textContent}var gt,ya;function _n(e){ut(Oa,JSON.stringify(g.reviewProgress)),gt?.queue(g.reviewProgress,e)}function bo(e){let t=g.deck[g.index];g.reviewProgress=St(e),ut(Oa,JSON.stringify(g.reviewProgress)),g.scopeDeck.length&&(ba(t?rt(t):null),g.revealed=!1,ht())}function Nn(e=null,t={state:"guest",message:"進度保存在此裝置"}){let a=R("#account-guest-state"),n=R("#account-user-state");a.hidden=!!e,n.hidden=!e,e&&(R("#account-name").textContent=e.displayName||"Google 帳戶",R("#account-email").textContent=e.email||"",R("#sync-status").textContent=t.message,R("#sync-status").dataset.state=t.state),ya!==e?.uid&&(ya=e?.uid,window.dispatchEvent(new Event("jp-study-account-changed")))}function mo({merge:e}){let t=R("#migration-dialog"),a=R("#migration-conflict");return a.hidden=!e.conflicts.length,a.textContent=e.conflicts.length?`有 ${e.conflicts.length} 張卡片的答題狀態沒有可比較的時間；合併時會保留此裝置目前的狀態。`:"",new Promise(n=>{t.addEventListener("close",()=>n(t.returnValue||"later"),{once:!0}),t.showModal()})}function ba(e=null){g.deck=Xa(g.scopeDeck,g.reviewProgress,g.reviewFilter);let t=e?g.deck.findIndex(a=>rt(a)===e):-1;g.index=t>=0?t:0}function zt(e){g.scopeDeck=an(Hs(),g.orderMode),ba(e),g.revealed=!1,g.quickSeen=0,g.seenKeys.clear(),er(),yo(),ht()}function ht(){let e=g.deck.length,t=en(g.scopeDeck,g.reviewProgress);if(ho(t),R("#deck-total").textContent=`${e} 張`,R("#card-position").textContent=e?g.index>=e?`已到本輪最後 · ${e} 張`:`第 ${g.index+1}／${e} 張`:"目前沒有卡片",R("#session-type").textContent=g.orderMode==="random"?"隨機溫習":"循序溫習",R("#progress-fill").style.width=`${e?Math.min(g.index/e*100,100):0}%`,R("#session-numbers").innerHTML=`<span><i class="number-dot good"></i><b>${g.quickSeen}</b> 已瀏覽</span><span>可直接按 → 換下一張</span>`,vo(),R("#card-jump-row").hidden=!e,!e){let c={incorrect:"目前沒有答錯的卡片。",correct:"目前沒有答對的卡片。",bookmarked:"目前沒有收藏的卡片。"}[g.reviewFilter]||"呢個卡組未有內容";R("#flashcard").className="flashcard finished",R("#flashcard").innerHTML=`<h2>${c}</h2>${g.reviewFilter!=="all"?"<p>可返回全部卡片繼續溫習。</p>":""}`,R("#answer-actions").innerHTML=g.reviewFilter==="all"?"":'<button class="reveal-button" id="show-all-review-button">返回全部</button>',R("#show-all-review-button")?.addEventListener("click",()=>Os("all"));return}if(g.index>=e){So();return}R("#card-jump").max=e,R("#card-jump").value=g.index+1,R("#card-total-label").textContent=`/ ${e}`;let a=g.deck[g.index],n=_a(a),r=g.direction==="zh-ja",s=a.meaningZh||"（學校教材未提供中文意思）",i=r?s:n,l=!r&&a.type==="vocabulary"&&a.kanji?`<p class="answer-reading" lang="ja">${Ke(a.kana)}</p>`:"",b=r?"中文意思":a.type==="grammar"?"文法句型":a.kanji?"漢字表記":"平假名／片假名";R("#flashcard").className=`flashcard${a.type==="grammar"?" grammar-card":""}${g.revealed?" is-flipped":""}`,R("#flashcard").setAttribute("aria-label",g.revealed?"答案已顯示":"溫習卡，按下顯示答案"),R("#flashcard").innerHTML=`<div class="card-inner"><section class="card-face card-front" aria-hidden="${g.revealed}" ${g.revealed?"inert":""}><div class="card-topline"><span class="type-badge">${Ke(Bs(a))}</span><span>${g.index+1} / ${e}</span></div>${Ps()}<div class="card-content"><p class="face-label">${b}</p><h2 lang="${r?"zh-HK":"ja"}">${Ke(i)}</h2>${l}<p class="flip-hint">↻ 點擊翻面查看答案</p></div></section><section class="card-face card-back" aria-hidden="${!g.revealed}" ${g.revealed?"":"inert"}><div class="card-topline"><span class="back-badge">答案與內容</span><span>${g.index+1} / ${e}</span></div>${Ps()}<div class="card-content">${$o(a,n,r)}<p class="flip-hint">↻ 點擊返回題目</p></div></section></div>`,wo(n),R("#view-study")?.addEventListener("click",c=>{c.stopPropagation(),zo(a)}),Kn(e)}function Kn(e=g.deck.length){let t=g.deck[g.index],a=_t(g.reviewProgress,t);R("#answer-actions").innerHTML=`<button class="card-nav-button" id="previous-button" ${g.index===0?"disabled":""} aria-label="上一張" title="上一張">←<small>上一張</small></button><button class="review-mark-button incorrect ${a.status==="incorrect"?"selected":""}" id="mark-incorrect-button" aria-pressed="${a.status==="incorrect"}" aria-label="標記答錯" title="答錯（X）">✕<small>答錯</small></button><button class="review-mark-button bookmark ${a.bookmarked?"selected":""}" id="bookmark-button" aria-pressed="${!!a.bookmarked}" aria-label="${a.bookmarked?"取消收藏":"收藏"}" title="收藏（S）">${a.bookmarked?"★":"☆"}<small>收藏</small></button><button class="review-mark-button correct ${a.status==="correct"?"selected":""}" id="mark-correct-button" aria-pressed="${a.status==="correct"}" aria-label="標記答對" title="答對（C）">✓<small>答對</small></button><button class="card-nav-button" id="next-button" aria-label="${g.index===e-1?"完成今次溫習":"下一張"}" title="${g.index===e-1?"完成今次溫習":"下一張"}">→<small>${g.index===e-1?"完成":"下一張"}</small></button>`,R("#previous-button").addEventListener("click",Yn),R("#next-button").addEventListener("click",Vn),R("#mark-incorrect-button").addEventListener("click",()=>Ka("incorrect")),R("#mark-correct-button").addEventListener("click",()=>Ka("correct")),R("#bookmark-button").addEventListener("click",Ds)}function ho(e=en(g.scopeDeck,g.reviewProgress)){let t={all:"全部",incorrect:"答錯",correct:"答對",bookmarked:"收藏"};R("#review-filter-bar").innerHTML=Object.entries(t).map(([a,n])=>`<button type="button" class="review-filter ${g.reviewFilter===a?"active":""}" data-review-filter="${a}" aria-pressed="${g.reviewFilter===a}"><span>${n}</span><b>${e[a]}</b></button>`).join(""),Je("[data-review-filter]").forEach(a=>a.addEventListener("click",()=>Os(a.dataset.reviewFilter)))}function Os(e){if(!["all","incorrect","correct","bookmarked"].includes(e)||e===g.reviewFilter)return;let t=g.deck[g.index];g.reviewFilter=e,ba(t?rt(t):null),g.revealed=!1,ht()}function vo(){Je("[data-order-mode]").forEach(e=>{let t=e.dataset.orderMode===g.orderMode;e.classList.toggle("active",t),e.setAttribute("aria-pressed",String(t))})}function ko(e){!["sequential","random"].includes(e)||e===g.orderMode||(g.orderMode=e,ut("jp-study-card-order-mode",e),g.scopeDeck=an(Hs(),e),ba(),g.index=0,g.revealed=!1,g.quickSeen=0,g.seenKeys.clear(),ht())}function Ka(e){let t=g.deck[g.index];t&&(g.reviewProgress=or(g.reviewProgress,t,e),_n([rt(t)]),ht())}function Ds(){let e=g.deck[g.index];e&&(g.reviewProgress=lr(g.reviewProgress,e),_n([rt(e)]),ht())}function Fs(e){let t=g.deck[g.index];if(!t)return!1;let a=g.scopeDeck.findIndex(s=>rt(s)===rt(t)),n=Xa(g.scopeDeck,g.reviewProgress,g.reviewFilter),r=e>0?n.findIndex(s=>g.scopeDeck.findIndex(i=>rt(i)===rt(s))>a):[...n].reverse().findIndex(s=>g.scopeDeck.findIndex(i=>rt(i)===rt(s))<a);return g.deck=n,r<0?e<0&&n.length?(g.index=0,!0):(g.index=n.length,!1):(g.index=e>0?r:n.length-1-r,!0)}function Yn(){!g.deck.length||g.index===0&&g.reviewFilter==="all"||!Fs(-1)||(g.revealed=!1,ht())}function Vn(){if(!g.deck.length||g.index>=g.deck.length)return;let e=rt(g.deck[g.index]);if(g.seenKeys.has(e)||(g.seenKeys.add(e),jo()),g.quickSeen=g.seenKeys.size,!Fs(1)){ht();return}g.revealed=!1,ht()}function $o(e,t,a){let n=e.type==="vocabulary"&&e.kanji?`<p class="answer-reading" lang="ja">${Ke(e.kana)}</p>`:"",r=e.explanationZh||e.notes||"",s=e.supplementary?.contentSource==="ai_derived"?e.supplementary.meaningZh:"",i=e.examples?.[0],l=e.type==="grammar"?"文法":e.category||"生字",b=a?"日文答案":"中文意思",c=e.meaningZh||"（學校教材未提供中文意思）",v=a?c:t,$=a?"zh-HK":"ja",S=!a&&e.type==="vocabulary"&&e.kanji?`<p class="answer-reading" lang="ja">${Ke(e.kana)}</p>`:"",m=a?`<p class="face-label">${b}</p><h2 lang="ja" class="back-main">${Ke(t)}</h2>${n}`:`<p class="face-label">${b}</p><h2 class="back-main" lang="zh-HK">${Ke(c)}</h2><div class="back-term"><b lang="ja">${Ke(t)}</b>${n}</div>`;return`<div class="card-retained-block"><small>題目</small><h3 class="retained-main" lang="${$}">${Ke(v)}</h3>${S}</div><div class="card-revealed-details"><small>答案與內容</small>${m}<span class="back-category">${Ke(l)}</span>${r?`<p class="answer-explain">${Ke(r)}</p>`:""}${s?`<div class="answer-supplementary"><b>AI 補充摘要</b><p>${Ke(s)}</p></div>`:""}${i?`<div class="answer-example"><span lang="ja">${Ke(i.ja)}</span><small>${Ke(i.zh)}</small></div>`:""}<button type="button" id="view-study" class="study-detail-button">查看完整教材</button></div>`}function Ps(){return'<button class="speak-button" data-speak type="button" aria-label="播放日文發音" title="播放日文發音"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.5 4.5 0 0 0 16.5 12zm-2.5-8.7v2.06a7 7 0 0 1 0 13.28v2.06a9 9 0 0 0 0-17.4z"/></svg></button>'}function wo(e){Je("#flashcard [data-speak]").forEach(t=>t.addEventListener("click",a=>{a.stopPropagation(),Zn(e)}))}function Zn(e){if(!("speechSynthesis"in window)||!("SpeechSynthesisUtterance"in window))return At("呢個瀏覽器未支援日文語音。"),!1;Cn(),window.speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(e);t.lang="ja-JP",t.rate=.86,t.onstart=()=>Cn();let a=window.speechSynthesis.getVoices().find(n=>n.lang.toLowerCase().startsWith("ja"));return a&&(t.voice=a),window.speechSynthesis.speak(t),!0}function _s(){for(let e of Je(".card-face")){let t=e.classList.contains("card-front")?g.revealed:!g.revealed;e.inert=t,e.setAttribute("aria-hidden",String(t))}}function Un(){g.revealed||g.index>=g.deck.length||(g.revealed=!0,R("#flashcard").classList.add("is-flipped"),R("#flashcard").setAttribute("aria-label","答案已顯示"),_s(),Kn())}function Gn(){g.revealed&&(g.revealed=!1,R("#flashcard").classList.remove("is-flipped"),R("#flashcard").setAttribute("aria-label","溫習卡，按下顯示答案"),_s(),Kn())}function So(){R("#progress-fill").style.width="100%",R("#flashcard").className="flashcard finished",R("#card-jump-row").hidden=!0,R("#flashcard").innerHTML=`<div class="finished-mark">✓</div><p class="eyebrow">SESSION COMPLETE</p><h2>已到本輪最後。</h2><p>今次已瀏覽 ${g.quickSeen} 張卡片。</p>`,R("#flashcard").setAttribute("aria-label","已到本輪最後"),R("#answer-actions").innerHTML='<button class="reveal-button" id="restart-button">再溫一次</button>',R("#restart-button").addEventListener("click",()=>zt())}function Ks(e=new Date){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function Ys(){let e=Jn("jp-study-today",{});return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}function Vs(e,t){return Number.isSafeInteger(e[t])&&e[t]>=0?e[t]:0}function jo(){let e=Ks(),t=Ys();t[e]=Vs(t,e)+1,ut("jp-study-today",JSON.stringify(t)),Zs()}function Zs(){R("#today-count").textContent=`${Vs(Ys(),Ks())} 張`}function Ya(e){return String(e??"").normalize("NFKC").toLocaleLowerCase()}function xo(e){return Ya(yr(e))}function Hn(e){return[...new Set(e)].sort((t,a)=>String(t).localeCompare(String(a),void 0,{numeric:!0}))}function Ot(e){try{return localStorage.getItem(e)}catch{return null}}function ut(e,t){try{return localStorage.setItem(e,t),!0}catch{return At("無法保存本機紀錄，請檢查瀏覽器儲存空間或私隱設定。"),!1}}function Jn(e,t){try{return JSON.parse(Ot(e)||"null")??t}catch{return t}}function Eo(){R("#deck-type").value=g.type,R("#card-direction").value=g.direction;let e=Hn(g.all.map(s=>s.schoolYear)),t=Number(Ot("jp-study-deck-year"));g.year=e.includes(t)?t:e[0],Ao(e),ma(Number(Ot("jp-study-deck-lesson")));let a=Jn("jp-study-library-filters",{}),n=a&&typeof a=="object"?a:{},r={years:new Set(e.map(String)),lessons:new Set(Hn(g.all.map(s=>s.lesson)).map(String)),types:new Set(["vocabulary","grammar","reference"])};g.library.query=typeof n.query=="string"?n.query:"";for(let s of["years","lessons","types"])g.library[s]=Array.isArray(n[s])?n[s].map(String).filter(i=>r[s].has(i)):[];R("#search-input").value=g.library.query,Bn("years",e.map(s=>({value:String(s),label:`第 ${s} 學年`}))),ea(),Bn("types",[{value:"vocabulary",label:"生字 Vocabulary"},{value:"grammar",label:"文法 Grammar"},{value:"reference",label:"學校補充資料"}].filter(s=>r.types.has(s.value))),Ft(),Dt()}function Ao(e){R("#year-select").innerHTML=e.map(t=>`<option value="${t}">第 ${t} 學年</option>`).join(""),R("#year-select").value=String(g.year)}function ma(e){let t=ra(g.lessons.filter(s=>s.schoolYear===g.year),g.year).filter(s=>g.all.some(i=>i.schoolYear===s.schoolYear&&i.book===s.book&&i.lesson===s.lesson)).map(s=>({lesson:s.lesson,meta:s})),a=t.map(s=>s.lesson);g.lesson=a.includes(e)?e:a[0];let n=t.reduce((s,i)=>{let l=i.meta?.book||"教材";return s.has(l)||s.set(l,[]),s.get(l).push(i),s},new Map),r=s=>`<option value="${s.lesson}">${Za.matches?`第 ${s.lesson} 課`:`${Ke(s.meta?.book||"")} · 第 ${s.lesson} 課`}</option>`;R("#lesson-select").innerHTML=n.size>1?[...n].map(([s,i])=>`<optgroup label="${Ke(s)}">${i.map(r).join("")}</optgroup>`).join(""):t.map(r).join(""),R("#lesson-select").value=String(g.lesson),Us(),ut("jp-study-deck-year",String(g.year)),ut("jp-study-deck-lesson",String(g.lesson))}function Us(){let e=Fn(),t=e?.book||"",a=R("#lesson-book-context"),n=R("#lesson-select");a&&(a.textContent=t,a.hidden=!Za.matches),n&&n.setAttribute("aria-label",t?`選擇課堂：${t}`:"選擇課堂")}function Bn(e,t){let a=R(`[data-library-filter="${e}"] .filter-options`);a.innerHTML=t.map(n=>`<label><input type="checkbox" value="${Ke(n.value)}" ${g.library[e].includes(n.value)?"checked":""}><span>${Ke(n.label)}</span></label>`).join("")}function ea(){let e=Hn(g.all.filter(a=>!g.library.years.length||g.library.years.includes(String(a.schoolYear))).map(a=>a.lesson)),t=new Set(e.map(String));g.library.lessons=g.library.lessons.filter(a=>t.has(a)),Bn("lessons",e.map(a=>({value:String(a),label:`第 ${a} 課`})))}function Dt(){ut("jp-study-library-filters",JSON.stringify(g.library))}function Ft(){for(let e of["years","lessons","types"]){let t=R(`[data-library-filter="${e}"]`),a=g.library[e].length,n=t.querySelector("b"),r=t.querySelector(".filter-trigger"),s=r.querySelector("span").textContent;n.textContent=String(a),n.hidden=!a,r.classList.toggle("active",!!a),r.setAttribute("aria-label",a?`${s}，已選 ${a} 項`:`${s}，全部`)}R("#clear-filters").hidden=!g.library.query&&!["years","lessons","types"].some(e=>g.library[e].length)}function Wn(e=null){Je(".library-filter").forEach(t=>{t!==e&&(t.querySelector(".filter-menu").hidden=!0,t.querySelector(".filter-trigger").setAttribute("aria-expanded","false"))})}function To(e){g.library[e]=[],R(`[data-library-filter="${e}"]`).querySelectorAll("input").forEach(t=>t.checked=!1),e==="years"&&ea(),Ft(),Dt(),vt()}var Pt=60,zs;function Ua(){return Je("#library-grid .library-card").flatMap(e=>[...e.querySelectorAll("details")].flatMap((t,a)=>t.open?[[e.dataset.itemId,a]]:[]))}function Lo(e){let t=new Map;for(let[a,n]of e)t.has(a)||t.set(a,[]),t.get(a).push(n);Je("#library-grid .library-card").forEach(a=>{let n=a.querySelectorAll("details");for(let r of t.get(a.dataset.itemId)||[])n[r]&&(n[r].open=!0)})}function Qn(e){g.view!=="library"||yt(location.hash).view!=="library"||ia("library",{filters:g.library,limit:Pt,open:Ua(),scroll:window.scrollY,focusedItem:e})}function Xn(){if(g.view!=="library")return;clearTimeout(zs);let e=location.href;zs=setTimeout(()=>{location.href===e&&Qn(document.activeElement?.dataset.librarySource)},150)}R("#library-grid").addEventListener("click",e=>{let t=e.target.closest("[data-library-source]");t&&e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&Qn(t.dataset.librarySource)});R("#library-grid").addEventListener("toggle",Xn,!0);window.addEventListener("scroll",Xn,{passive:!0});function Io(e,t){if(t){g.library=t.filters,R("#search-input").value=g.library.query,ea();for(let n of["years","lessons","types"])Je('[data-library-filter="'+n+'"] input').forEach(r=>r.checked=g.library[n].includes(r.value));Ft(),Dt(),vt(!1,t);let a=location.href;requestAnimationFrame(()=>{a===location.href&&(Je("#library-grid [data-library-source]").find(n=>n.dataset.librarySource===t.focusedItem)?.focus({preventScroll:!0}),window.scrollTo(0,t.scroll))})}else vt(!1,{limit:Pt,open:Ua()}),e.focusSearch&&requestAnimationFrame(()=>{g.view==="library"&&R("#search-input").focus()})}function vt(e=!1,t=null){No();let a=t?.open||(e?Ua():[]);Pt=t?.limit||(e?Pt+60:60);let n=Ya(g.library.query.trim()),r=[...g.all,...g.references],s=r.filter(l=>(!g.library.years.length||g.library.years.includes(String(l.schoolYear)))&&(!g.library.lessons.length||g.library.lessons.includes(String(l.lesson)))&&(!g.library.types.length||g.library.types.includes(l.type))&&(!n||xo(l).includes(n)));R("#result-count").textContent=`${s.length} 項內容`;let i=["years","lessons","types"].filter(l=>g.library[l].length).length+(n?1:0);R(".result-summary span").textContent=i?`已套用 ${i} 組條件`:`全部 ${r.length} 項內容`,R("#library-grid").innerHTML=s.length?s.slice(0,Pt).map(l=>{let b=_a(l);return`<article class="library-card" data-item-id="${Ke(l.id)}"><div class="library-card-top"><span class="type-badge">${Ke(Bs(l))}</span><button class="library-speak" data-library-speak="${Ke(l.id)}" aria-label="播放 ${Ke(b)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.5 4.5 0 0 0 16.5 12zm-2.5-8.7v2.06a7 7 0 0 1 0 13.28v2.06a9 9 0 0 0 0-17.4z"/></svg></button><span>${Ke(l.book)} · Year ${l.schoolYear} · Lesson ${String(l.lesson).padStart(2,"0")}</span></div><h2 lang="ja">${Ke(b)}</h2>${l.kanji?`<div class="library-reading" lang="ja">${Ke(l.kana)}</div>`:""}${l.meaningZh?`<div class="library-meaning">${Ke(l.meaningZh)}</div>`:""}${l.explanationZh?`<p class="library-explain">${Ke(l.explanationZh)}</p>`:""}${bt(l)}<a class="library-source" data-library-source="${Ke(l.id)}" href="${sr(l)}">回原課 <span aria-hidden="true">→</span></a></article>`}).join(""):'<div class="empty-state"><b>搵唔到相符內容</b><br>試吓其他日文、假名、中文關鍵字或者篩選條件。</div>',Lo(a),s.length>Pt&&(R("#library-grid").insertAdjacentHTML("beforeend",`<button type="button" class="library-more" id="library-more">顯示更多（已顯示 ${Math.min(Pt,s.length)} / ${s.length}）</button>`),R("#library-more").addEventListener("click",()=>vt(!0))),Je("[data-library-speak]").forEach(l=>l.addEventListener("click",()=>{let b=r.find(c=>c.id===l.dataset.librarySpeak);b&&Zn(_a(b))})),t||Xn()}var Da={review:0,library:0,conjugation:0};function er(e){if(R(".crumb span").textContent=e?`第 ${e.schoolYear} 學年`:"教材",R(".crumb b").textContent=e?`${e.book} 第 ${e.lesson} 課`:{library:"資料庫",conjugation:"詞形",courses:"課程目錄",lesson:"課堂學習",review:"溫習卡",remedial:"五題補弱"}[g.view],R("#active-course-context").hidden=!e,!e)return;let t=g.all.filter(r=>r.schoolYear===e.schoolYear&&r.book===e.book&&r.lesson===e.lesson),a=t.filter(r=>r.type==="vocabulary").length,n=t.length-a;R("#course-year").textContent=`第 ${e.schoolYear} 學年`,R("#course-book").textContent=e.book,R("#course-lesson").textContent=`第 ${e.lesson} 課`,R("#course-inventory").textContent=`${a} 個生字 · ${n} 項文法`}async function Ga(e,{route:t=!0,lesson:a,preserveScroll:n=!1}={}){if(!["review","library","conjugation","courses","lesson","remedial"].includes(e))return;t&&location.hash!==`#/${e}`&&e!=="lesson"&&(Qn(),location.hash=`/${e}`);let r=g.view;r!==e&&Object.hasOwn(Da,r)&&(Da[r]=window.scrollY),g.view=e,Je(".view").forEach(i=>i.classList.toggle("active",i.id===`${e}-view`));let s=e==="lesson"?"courses":e==="remedial"?"review":e==="conjugation"?"library":e;Je(".nav-item").forEach(i=>{let l=i.dataset.view===s;i.classList.toggle("active",l),l?i.setAttribute("aria-current",e==="lesson"?"location":"page"):i.removeAttribute("aria-current")}),er(e==="review"?Fn():a),e==="library"&&!zn&&g.all.length&&(vt(),zn=!0),e==="conjugation"&&await qo(),n||(Object.hasOwn(Da,e)?r!==e&&g.view===e&&requestAnimationFrame(()=>{g.view===e&&(window.scrollTo(0,Da[e]),e==="conjugation"&&tr())}):window.scrollTo(0,0))}var ze={forms:[],verbs:[],keigo:null,quick:null,plain:null,derived:null,quickVerb:"待ちます",plainType:"verb",formId:"dictionary",section:"basic",group:"ALL",query:"",revealed:!1,loaded:!1};async function qo(){if(!ze.loaded)try{let[e,t,a,n,r,s]=await Promise.all(["./data/conjugation/forms.json","./data/conjugation/verbs.json","./data/conjugation/keigo.json","./data/conjugation/quick-reference.json","./data/conjugation/plain-forms.json","./data/conjugation/derived-forms.json"].map(async i=>{let l=await fetch(i,{cache:"no-cache"});if(!l.ok)throw new Error(i);return l.json()}));ze.forms=e,ze.verbs=t,ze.keigo=a,ze.quick=n,ze.plain=r,ze.derived=s,ze.loaded=!0,ta()}catch(e){R("#conjugation-rule-card").textContent="詞形資料暫時載入唔到。",console.error(e)}}function Co(){return ze.forms.find(e=>e.id===ze.formId)}function ta(){let e=Co();if(!e)return;if(R("#conjugation-basic").hidden=ze.section!=="basic",R("#conjugation-reference").hidden=ze.section==="basic",R("#derived-forms-reference").hidden=ze.section!=="basic",Je("[data-conjugation-section]").forEach(n=>n.classList.toggle("active",n.dataset.conjugationSection===ze.section)),ze.section!=="basic"){Ro();return}R("#conjugation-selector").innerHTML=ze.forms.map(n=>`<button class="${n.id===e.id?"active":""}" data-conjugation-form="${n.id}"><b lang="ja">${n.japaneseName}</b><small>第${n.lesson}課</small></button>`).join(""),R("#conjugation-rule-card").innerHTML=`<div><p class="eyebrow">大家的日本語${e.course?` ${e.course}`:""} · 第${e.lesson}課</p><h2 lang="ja">${e.japaneseName}</h2><p>${e.description}</p></div><div class="conjugation-rules">${e.rules.map(n=>`<section><b>${n[0]}</b><span>${n[1]}</span><em lang="ja">${n[2]}</em></section>`).join("")}</div>${e.relatedNote?`<p class="related-note">${e.relatedNote}</p>`:""}<small class="source-note">來源：${e.sourceFile}</small>`,R("#conjugation-answer-toggle").textContent=ze.revealed?"🙈 隱藏答案":"👀 顯示答案";let t=Ya(ze.query),a=ze.verbs.filter(n=>{let r=[...n.masu,...Object.values(n.forms).flat(),n.meaning,n.group].join(" ");return(ze.group==="ALL"||n.group===ze.group)&&(!t||Ya(r).includes(t))});R("#conjugation-summary").textContent=`${a.length} 個例子 · ${ze.revealed?"答案已顯示":"先諗答案，再揭曉"}`,R("#conjugation-list").innerHTML=a.length?a.map(n=>{let r=n.forms[e.id],s=n.forms.conditionalNegative,i=e.id==="conditional"?`<div class="conjugation-answer ${ze.revealed?"revealed":""}"><small>肯定</small><h2 lang="ja">${ze.revealed?r[0]:"？"}</h2><p lang="ja">${ze.revealed?r[1]:"答えを隠しています"}</p></div><div class="conjugation-answer ${ze.revealed?"revealed":""}"><small>否定</small><h2 lang="ja">${ze.revealed?s[0]:"？"}</h2><p lang="ja">${ze.revealed?s[1]:"答えを隠しています"}</p></div>`:`<div class="conjugation-answer ${ze.revealed?"revealed":""}"><h2 lang="ja">${ze.revealed?r[0]:"？"}</h2><p lang="ja">${ze.revealed?r[1]:"答えを隠しています"}</p></div>`;return`<article class="conjugation-verb ${e.id==="conditional"?"conditional-verb":""}"><div><span class="type-badge">${n.group}組</span><h2 lang="ja">${n.masu[0]}</h2><p lang="ja">${n.masu[1]}</p><small>${n.meaning}</small></div><div class="conjugation-arrow">→</div><div class="conjugation-results">${i}</div></article>`}).join(""):'<div class="empty-state"><b>搵唔到相符動詞</b><br>試吓日文、假名、ます形、辭書形或英文意思。</div>',Po(),requestAnimationFrame(tr),Je("[data-conjugation-form]").forEach(n=>n.addEventListener("click",()=>{ze.formId=n.dataset.conjugationForm,ta()}))}function Mo(e){let[t,a]=e.masu;return{present:[t,a],past:[t.replace("ます","ました"),a.replace("ます","ました")],negative:[t.replace("ます","ません"),a.replace("ます","ません")],negativePast:[t.replace("ます","ませんでした"),a.replace("ます","ませんでした")]}}function Ro(){let e=R("#conjugation-reference");if(ze.section==="plain"){Gs(e);return}if(ze.section==="quick"){Js(e);return}let t=(a,n,r)=>{let s=ze.keigo[a];return`<section class="keigo-group"><div class="keigo-heading"><p class="eyebrow">ADVANCED REFERENCE · 大家的日本語${s.course?` ${s.course}`:""} · 第${s.lesson}課</p><h2>${n}</h2><p>${r}</p></div><div class="keigo-cards">${s.cards.map(i=>`<article><h3>${i.title}</h3><p class="keigo-pattern" lang="ja">${i.pattern}</p><p>${i.note}</p><ul>${i.examples.map(l=>`<li lang="ja">${l}</li>`).join("")}</ul></article>`).join("")}</div><small class="source-note">來源：${s.sourceFile}</small></section>`};e.innerHTML=t("honorific","尊敬語","動作の主体に敬意を表す表現。")+t("intermediateHonorific","中級Ⅰ・第9課","～している・状態などに使う尊他敬語。")+t("humble","謙譲語","自分の動作をへりくだって表す表現。")}function Po(){let e=ze.derived.zuni;R("#derived-forms-reference").innerHTML=`<div class="derived-heading"><p class="eyebrow">ADVANCED DERIVED FORMS · 大家的日本語 中級Ⅰ · 第${e.lesson}課</p><h2>派生形</h2><p>${e.description}</p></div><article class="derived-card"><h3 lang="ja">${e.title}</h3><p>${e.steps.join(" → ")}</p><div class="derived-rows">${e.examples.map(([t,a,n])=>`<div><span lang="ja">${t}</span><strong lang="ja">${a}</strong><strong lang="ja">${n}</strong></div>`).join("")}</div><p class="derived-exception" lang="ja"><b>例外：</b>${e.exception}</p><small class="source-note">來源：${e.sourceFile}</small></article>`}function Gs(e){let t=ze.plainType,a=ze.plain[t],n=t==="verb"?(()=>{let s=ze.verbs.find(b=>b.id===a.verbId),i=Mo(s),l=s.forms;return{politePresentAffirmative:i.present[0],plainPresentAffirmative:l.dictionary[0],politePresentNegative:i.negative[0],plainPresentNegative:l.nai[0],politePastAffirmative:i.past[0],plainPastAffirmative:l.ta[0],politePastNegative:i.negativePast[0],plainPastNegative:l.nakatta[0]}})():a,r=[["肯定","非過去","politePresentAffirmative","plainPresentAffirmative"],["肯定","過去","politePastAffirmative","plainPastAffirmative"],["否定","非過去","politePresentNegative","plainPresentNegative"],["否定","過去","politePastNegative","plainPastNegative"]];e.innerHTML=`<article class="plain-card"><p class="eyebrow">大家的日本語 · 第${a.lesson}課</p><h2>普通形整理</h2><p>品詞ごとに、非過去／過去・肯定／否定の四つで整理します。</p><div class="plain-type-selector" role="tablist" aria-label="品詞を選ぶ">${Object.entries(ze.plain).map(([s,i])=>`<button class="${s===t?"active":""}" data-plain-type="${s}">${i.label}</button>`).join("")}</div><div class="plain-grid"><div></div><b>非過去</b><b>過去</b><b>肯定</b>${r.slice(0,2).map(([,,s,i])=>`<section><small>丁寧形</small><strong lang="ja">${n[s]}</strong><small>普通形</small><strong lang="ja">${n[i]}</strong></section>`).join("")}<b>否定</b>${r.slice(2).map(([,,s,i])=>`<section><small>丁寧形</small><strong lang="ja">${n[s]}</strong><small>普通形</small><strong lang="ja">${n[i]}</strong></section>`).join("")}</div><p class="plain-summary">${a.summary}</p><small class="source-note">來源：${a.sourceFile}</small></article>`,Je("[data-plain-type]").forEach(s=>s.addEventListener("click",()=>{ze.plainType=s.dataset.plainType,Gs(e)}))}function Js(e){let t=ze.quick.groupI,a=ze.verbs.find(E=>E.id==="eat"),n=ze.verbs.find(E=>E.id==="come"),r=ze.verbs.find(E=>E.id==="do"),s=[["あ段",[["ない形","nai"],["なかった形","nakatta"],["受身形","passive"],["使役形","causative"]]],["い段",[["ます形","masu"]]],["う段",[["辞書形","dictionary"],["禁止形","prohibitive"]]],["え段",[["可能形","potential"],["条件形","conditional"],["命令形","imperative"]]],["お段",[["意向形","volitional"]]],["音便",[["て形","te"],["た形","ta"]]]],i=(E,B)=>B==="masu"?E.masu:B==="passive"||B==="causative"?`${E.forms[B+"Polite"]}／${E.forms[B]}`:E.forms[B],l=t.find(E=>E.masu===ze.quickVerb)||t[0],b=`<div class="quick-table quick-desktop-table"><div class="quick-table-head"><span></span>${t.map(E=>`<b lang="ja">${E.masu}</b>`).join("")}</div>${s.map(([E,B])=>`<div class="quick-row"><h3>${E}</h3>${t.map(te=>`<div>${B.map(([re,N])=>`<small>${re}</small><strong lang="ja">${i(te,N)}</strong>`).join("")}</div>`).join("")}</div>`).join("")}</div>`,c=`<div class="quick-mobile-reference"><div class="quick-verb-selector" role="tablist" aria-label="I組代表動詞">${t.map(E=>`<button class="${E===l?"active":""}" data-quick-verb="${E.masu}" lang="ja">${E.masu}</button>`).join("")}</div><h3 class="quick-selected-verb" lang="ja">${l.masu}</h3><div class="quick-mobile-rows">${s.map(([E,B])=>`<section class="quick-vowel-section"><h3>${E}</h3>${B.map(([te,re])=>`<div class="quick-form-line"><small>${te}</small><strong lang="ja">${i(l,re)}</strong></div>`).join("")}</section>`).join("")}</div></div>`,v=`<section class="quick-card"><div class="quick-heading"><p class="eyebrow">I組 · 五段動詞</p><h2>あ・い・う・え・お段 ＋ 音便</h2><p>五つの代表動詞で、ます形からの動きを一目で確認。</p></div>${b}${c}<small class="source-note">大家的日本語 · 第14／17／18／19／35／48課</small></section>`,$='<section class="quick-card sound-card"><p class="eyebrow">音便 · 第14課／第19課</p><h2>て形・た形の音の変化</h2><div class="sound-grid"><article><b>促音便</b><p>ち／り／い → って／った</p><strong>待って・待った<br>帰って・帰った</strong></article><article><b>鼻音便</b><p>び／み／に → んで／んだ</p><strong>遊んで・遊んだ<br>読んで・読んだ<br>死んで・死んだ</strong></article><article><b>イ音便</b><p>き → いて／いた<br>ぎ → いで／いだ</p><strong>書いて・書いた<br>泳いで・泳いだ</strong></article><article><b>し</b><p>し → して／した</p><strong>話して・話した</strong></article></div><p class="voiced-note">鼻音便・ぎの形では、て → で、た → だ。</p><p class="exception-note"><b>例外：</b>行きます → 行って／行った</p></section>',S=(E,B,te)=>`<section class="quick-card compact-reference"><p class="eyebrow">${E}</p><h2 lang="ja">${B.masu[0]}</h2><div>${te.map(([re,N])=>{let q=N==="masu"?B.masu:B.forms[N];return`<span><small>${re}</small><strong lang="ja">${q[0]}</strong>${q[0]!==q[1]?`<em lang="ja">${q[1]}</em>`:""}</span>`}).join("")}</div></section>`,m=[["ます形","masu"],["辞書形","dictionary"],["ない形","nai"],["なかった形","nakatta"],["て形","te"],["た形","ta"],["可能形","potential"],["条件形","conditional"],["命令形","imperative"],["意向形","volitional"],["受身形","passive"],["使役形","causative"],["禁止形","prohibitive"]],k=[["辞書形","dictionary"],["ない形","nai"],["なかった形","nakatta"],["て形","te"],["た形","ta"],["可能形","potential"],["条件形","conditional"],["条件形（否定）","conditionalNegative"],["命令形","imperative"],["意向形","volitional"],["受身形","passive"],["使役形","causative"]];e.innerHTML=`<div class="quick-reference"><div class="quick-intro"><p class="eyebrow">QUICK REFERENCE</p><h2>速查表</h2><p>基本詞形を横断して見る、活用の地図。</p></div>${v}${$}<section class="quick-card exception-card"><b>あります（有）</b><span>ない形 → <strong lang="ja">ない</strong></span><span>なかった形 → <strong lang="ja">なかった</strong></span><small>第17課のない形の特別な扱い。</small></section>${S("II組 · 一段動詞",a,m)}<section class="irregular-reference">${S("III組 · 不規則動詞",n,k)}${S("III組 · 不規則動詞",r,k)}</section></div>`,Je("[data-quick-verb]").forEach(E=>E.addEventListener("click",()=>{ze.quickVerb=E.dataset.quickVerb,Js(e)}))}R("#conjugation-search").addEventListener("input",e=>{ze.query=e.target.value,ta()});Je("[data-conjugation-group]").forEach(e=>e.addEventListener("click",()=>{ze.group=e.dataset.conjugationGroup,Je("[data-conjugation-group]").forEach(t=>t.classList.toggle("active",t===e)),ta()}));R("#conjugation-answer-toggle").addEventListener("click",()=>{ze.revealed=!ze.revealed,ta()});Je("[data-conjugation-section]").forEach(e=>e.addEventListener("click",()=>{ze.section=e.dataset.conjugationSection,ta()}));function At(e){let t=R("#toast");t.textContent=e,t.classList.add("show"),clearTimeout(At.timer),At.timer=setTimeout(()=>t.classList.remove("show"),1800)}function Ws(e){document.documentElement.dataset.theme=e,ut("jp-study-theme",e);let t=e==="dark";R("#theme-icon").textContent=t?"☀":"☾",R("#theme-toggle").setAttribute("aria-label",t?"切換至日間模式":"切換至夜間模式"),document.querySelector('meta[name="theme-color"]').content=t?"#11161f":"#faf8f4"}Je(".nav-item").forEach(e=>e.addEventListener("click",()=>Ga(e.dataset.view)));document.addEventListener("click",e=>{let t=e.target.closest?.("[data-sub-view]");t&&Ga(t.dataset.subView)});var On=R("#tools-dialog");document.addEventListener("click",e=>{!e.target.closest?.("#tools-button,[data-intermediate-tools]")||On.open||(On.showModal(),window.dispatchEvent(new Event("jp-study-tools-opened")))});R("#install-app-button").addEventListener("click",()=>On.close());R("#theme-toggle").addEventListener("click",()=>Ws(document.documentElement.dataset.theme==="dark"?"light":"dark"));R("#google-login-button").addEventListener("click",async()=>{let e=R("#google-login-button");e.disabled=!0;try{await gt?.login()}catch(t){At(t.message||"Google 登入失敗，請稍後再試。")}finally{e.disabled=!1}});R("#sync-now-button").addEventListener("click",async()=>{try{await gt?.retry(),await gt?.flush()}catch{At("同步失敗，請重試。")}});R("#logout-button").addEventListener("click",async()=>{try{await gt?.logout()}catch{At("尚有未同步進度，請連線後重試。")}});R("#deck-type").addEventListener("change",e=>{g.type=e.target.value,ut("jp-study-deck-type",g.type),zt()});R("#year-select").addEventListener("change",e=>{g.year=Number(e.target.value),ma(null),zt()});R("#lesson-select").addEventListener("change",e=>{g.lesson=Number(e.target.value),ut("jp-study-deck-lesson",String(g.lesson)),zt()});Za.addEventListener("change",()=>ma(g.lesson));R("#card-direction").addEventListener("change",e=>{g.direction=e.target.value,ut("jp-study-card-direction",g.direction),zt()});Je("[data-order-mode]").forEach(e=>e.addEventListener("click",()=>ko(e.dataset.orderMode)));R("#reset-review-progress").addEventListener("click",()=>{g.scopeDeck.length&&window.confirm("重設目前卡組的答對／答錯紀錄？收藏會保留。")&&(g.reviewProgress=cr(g.reviewProgress,g.scopeDeck),_n(g.scopeDeck.map(rt)),ba(),g.revealed=!1,ht(),At("已重設目前卡組的溫習紀錄。"))});var dt={pointerId:null,startX:0,startY:0,ignoreClick:!1},ha=R("#flashcard");ha.addEventListener("pointerdown",e=>{e.pointerType!=="touch"||!e.isPrimary||e.target.closest("button,input,select,a")||(dt.ignoreClick=!1,dt.pointerId=e.pointerId,dt.startX=e.clientX,dt.startY=e.clientY)});ha.addEventListener("pointerup",e=>{if(e.pointerId!==dt.pointerId)return;let t=e.clientX-dt.startX,a=e.clientY-dt.startY;if(dt.pointerId=null,Math.abs(a)>10&&Math.abs(a)>Math.abs(t)){dt.ignoreClick=!0;return}Math.abs(t)<50||Math.abs(t)<=Math.abs(a)||(dt.ignoreClick=!0,t<0?Vn():Yn())});ha.addEventListener("pointercancel",()=>{dt.pointerId=null});ha.addEventListener("click",()=>{if(dt.ignoreClick){dt.ignoreClick=!1;return}g.revealed?Gn():Un()});R("#flashcard").addEventListener("keydown",e=>{e.key==="Enter"&&e.target===ha&&(e.preventDefault(),g.revealed?Gn():Un())});R("#card-jump").addEventListener("change",e=>{let t=Math.max(1,Math.min(g.deck.length,Number(e.target.value)||1));g.index=t-1,g.revealed=!1,ht()});R("#search-input").addEventListener("input",e=>{g.library.query=e.target.value,Ft(),Dt(),vt()});Je(".library-filter").forEach(e=>{let t=e.querySelector(".filter-trigger"),a=e.querySelector(".filter-menu"),n=e.dataset.libraryFilter;t.addEventListener("click",()=>{let r=a.hidden;Wn(e),a.hidden=!r,t.setAttribute("aria-expanded",String(r)),r&&a.querySelector("input,button")?.focus()}),e.querySelector(".filter-all").addEventListener("click",()=>To(n)),e.querySelector(".filter-options").addEventListener("change",()=>{g.library[n]=[...e.querySelectorAll("input:checked")].map(r=>r.value),n==="years"&&ea(),Ft(),Dt(),vt()})});R("#clear-filters").addEventListener("click",()=>{g.library={query:"",years:[],lessons:[],types:[]},R("#search-input").value="",Je(".library-filter input").forEach(e=>e.checked=!1),ea(),Ft(),Dt(),vt()});document.addEventListener("click",e=>{e.target.closest(".library-filter")||Wn()});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!document.querySelector("dialog[open]")){let t=R(".library-filter .filter-menu:not([hidden])");if(t){let a=t.closest(".library-filter");Wn(),a.querySelector(".filter-trigger").focus()}}});document.addEventListener("keydown",e=>{if(!(g.view!=="review"||e.ctrlKey||e.metaKey||e.altKey||e.repeat||document.querySelector("dialog[open]")||!R("#install-modal").hidden||document.activeElement.isContentEditable||/INPUT|SELECT|TEXTAREA|BUTTON|A/.test(document.activeElement.tagName))){if(e.key==="ArrowRight"){e.preventDefault(),Vn();return}if(e.key==="ArrowLeft"){e.preventDefault(),Yn();return}if(e.key.toLowerCase()==="x"){e.preventDefault(),Ka("incorrect");return}if(e.key.toLowerCase()==="c"){e.preventDefault(),Ka("correct");return}if(e.key.toLowerCase()==="s"){e.preventDefault(),Ds();return}e.code==="Space"&&(e.preventDefault(),g.revealed?Gn():Un())}});var Va=R("#deck-dialog"),Dn=R("#study-dialog");function Ns(e){let t=Number(R("#draft-year").value),a=ra(g.lessons.filter(n=>n.schoolYear===t),t);R("#draft-lesson").innerHTML=a.map(n=>`<option value="${n.lesson}">${Ke(n.book)} · 第 ${n.lesson} 課</option>`).join(""),a.some(n=>n.lesson===e)&&(R("#draft-lesson").value=String(e))}R("#edit-deck").addEventListener("click",()=>{R("#deck-draft").innerHTML=[["year","學年","#year-select"],["lesson","課堂","#lesson-select"],["type","內容","#deck-type"],["direction","卡片方向","#card-direction"]].map(([e,t,a])=>`<label for="draft-${e}">${t}<select id="draft-${e}">${R(a).innerHTML}</select></label>`).join(""),R("#draft-year").value=String(g.year),Ns(g.lesson),R("#draft-type").value=g.type,R("#draft-direction").value=g.direction,R("#draft-year").addEventListener("change",()=>Ns(null)),Va.returnValue="cancel",Va.showModal()});Va.addEventListener("close",()=>{Va.returnValue==="apply"&&(g.year=Number(R("#draft-year").value),g.lesson=Number(R("#draft-lesson").value),g.type=R("#draft-type").value,g.direction=R("#draft-direction").value,R("#year-select").value=String(g.year),ma(g.lesson),R("#deck-type").value=g.type,R("#card-direction").value=g.direction,ut("jp-study-deck-type",g.type),ut("jp-study-card-direction",g.direction),zt())});function zo(e){R("#study-dialog-content").innerHTML=`<h3 lang="ja">${Ke(_a(e))}</h3>${e.kana?`<p lang="ja">${Ke(e.kana)}</p>`:""}${e.meaningZh?`<p>${Ke(e.meaningZh)}</p>`:""}${e.explanationZh?`<p>${Ke(e.explanationZh)}</p>`:""}${bt(e)}`;let t=R("#study-dialog-content .library-details");t&&(t.open=!0),Dn.showModal(),Dn.scrollTop=0}R("#close-study").addEventListener("click",()=>Dn.close());function No(){let e=[];g.library.query&&e.push({key:"query",value:g.library.query,label:`搜尋：${g.library.query}`});for(let t of["years","lessons","types"])for(let a of g.library[t]){let n=t==="years"?`第 ${a} 學年`:t==="lessons"?`第 ${a} 課`:{vocabulary:"生字",grammar:"文法",reference:"學校補充資料"}[a];e.push({key:t,value:a,label:n})}R("#active-library-filters").innerHTML=e.map((t,a)=>`<button type="button" data-chip="${a}" aria-label="移除${Ke(t.label)}">${Ke(t.label)} <span aria-hidden="true">×</span></button>`).join(""),Je("[data-chip]").forEach(t=>t.addEventListener("click",()=>{let{key:a,value:n}=e[Number(t.dataset.chip)];a==="query"?(g.library.query="",R("#search-input").value=""):(g.library[a]=g.library[a].filter(r=>r!==n),R(`[data-library-filter="${a}"]`).querySelectorAll("input").forEach(r=>r.checked=g.library[a].includes(r.value)),a==="years"&&ea()),Ft(),Dt(),vt(),R("#search-input").focus({preventScroll:!0})}))}function tr(){let e=R("#conjugation-selector"),t=e.querySelector(".active");if(!t||g.view!=="conjugation"||ze.section!=="basic")return;let a=e.getBoundingClientRect(),n=t.getBoundingClientRect();(n.left<a.left||n.right>a.right)&&(e.scrollLeft+=n.left-a.left-(a.width-n.width)/2)}window.addEventListener("resize",tr);function ar(){let e=document.activeElement?.matches('input,textarea,select,[contenteditable="true"]');document.body.classList.toggle("mobile-editing",!!e)}document.addEventListener("focusin",ar);document.addEventListener("focusout",()=>requestAnimationFrame(ar));window.visualViewport?.addEventListener("resize",ar);var Qs=new ResizeObserver(e=>{if(Za.matches)for(let{target:t}of e){let a=t.getBoundingClientRect().height;a>0&&document.documentElement.style.setProperty(t.id==="answer-actions"?"--mobile-controls-height":"--mobile-nav-height",`${a}px`)}});Qs.observe(R(".primary-nav"));Qs.observe(R("#answer-actions"));fa||(gt=Rs({getProgress:()=>g.reviewProgress,setProgress:bo,onStatus:e=>Nn(gt?.user,e),onUser:e=>Nn(e,e?{state:"syncing",message:"正在讀取雲端進度…"}:void 0),onMigration:mo,onError:e=>console.warn("Progress sync:",e)}));window.addEventListener("online",async()=>{try{await gt?.retry(),await gt?.flush()}catch(e){console.warn("Progress sync:",e)}});var Ho=gs(fa,()=>ya,fa?null:{load:(e,t)=>gt.readLessonPage(e,t),signIn:()=>gt.login()});Nn();Ws(document.documentElement.dataset.theme||"light");Zs();js();xs();fa?(R("#google-login-button").disabled=!0,R("#account-guest-state p").textContent="本機預覽：帳戶同步已停用"):gt.initialise();go();
