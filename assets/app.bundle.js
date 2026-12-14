var Gs={1:[{book:"初級 I",lessons:Array.from({length:20},(e,t)=>t+1)}],2:[{book:"初級 I",lessons:[21,22,23,24,25]},{book:"初級 II",lessons:Array.from({length:15},(e,t)=>t+26)}],3:[{book:"初級 II",lessons:Array.from({length:10},(e,t)=>t+41)},{book:"中級 I",lessons:[1,2,3,4]}],4:[{book:"中級 I",lessons:[5,6,7,8,9,10,11,12]}],5:[{book:"中級 II",lessons:[13,14,15,16,17,18,19,20]}]};function sa(e,t){let a=Gs[t]||[],n=new Map(a.flatMap((r,s)=>r.lessons.map((i,l)=>[`${r.book}|${i}`,[s,l]])));return e.map((r,s)=>({lesson:r,index:s,rank:n.get(`${r.book}|${r.lesson}`)})).sort((r,s)=>r.rank&&s.rank?r.rank[0]-s.rank[0]||r.rank[1]-s.rank[1]||r.index-s.index:r.rank?-1:s.rank?1:r.index-s.index).map(r=>r.lesson)}var Wa=e=>`y${e<5?3:4}-intermediate-1-l${String(e).padStart(2,"0")}`,rr=[{title:"地図",titleTokens:[{text:"地図",reading:"ちず"}],printedPages:[68],track:"202406121718176293",audioId:"y4l05-reading-narration-v1",duration:105.1645625,publicReader:"https://japanese-study-sync-readers.web.app/lesson-05.json",listening:{title:"どう行ったらいいでしょうか",titleTokens:["どう",{text:"行",reading:"い"},"ったらいいでしょうか"],goal:"行き方・道順を尋ねる、教える",track:"202406121718176170",trackLabel:"MP3 18",publicListening:"https://japanese-study-sync-readers.web.app/lesson-05-listening.json"},paragraphAudio:{textHash:"5538705db85b86b67202a3547ec404dbef87413c6e7dc52c324afe6842e41aff",ranges:[[6.46,50.98],[52.8,69.22],[70.2,99.46]],sentenceHash:"0dfac4ae6f54075f727f4e7883867c66d8839a969c5801d9a5ef9c8d5b40de94",sentences:[[6.46,15.74],[17,22.62],[23.8,27.02],[28.26,34.52],[35.46,39.14],[40.02,45.88],[46.6,50.98],[52.8,55.78],[56.76,59.92],[61.18,69.22],[70.2,77.86],[79.32,84.66],[86.04,91.66],[92.96,96.54],[97.5,99.46]]}},{title:"メンタルトレーニング",titleTokens:["メンタルトレーニング"],printedPages:[82],track:"202406121718176737",audioId:"y4l06-reading-narration-v1",duration:128.9418125,listening:{title:"行かせていただきたいんですが",titleTokens:[{text:"行",reading:"い"},"かせていただきたいんですが"],goal:"許可を求める、交渉する",track:"202406121718176659",trackLabel:"MP3 23",publicListening:"https://japanese-study-sync-readers.web.app/lesson-06-listening.json"},paragraphAudio:{textHash:"23af0e4e90694edaec79dc4f6cc54dddd52ddb7334db16fc15c35bc38f55aae5",ranges:[[7.56,10.06],[12.56,63.56],[66.28,106.38],[108.14,123.04]],sentenceHash:"5e749532433f248f91024bf46b48541587a3732d6d52fc9b61a82cb681d87092",sentences:[[7.56,10.06],[12.56,20.16],[21.54,25.6],[27.24,37.06],[38.92,44],[45.16,53.16],[54.36,59.08],[59.96,63.56],[66.28,73.14],[74.5,83.74],[84.9,86.38],[87.32,97.48],[98.44,106.38],[108.14,114.46],[115.54,117.78],[118.66,123.04]]}},{title:"まんじゅう、怖い",titleTokens:["まんじゅう、",{text:"怖",reading:"こわ"},"い"],printedPages:[96],track:"202406121718177082",audioId:"y4l07-reading-narration-v1",duration:112.2234375,listening:{title:"楽しみにしてます・遠慮させてください",titleTokens:[{text:"楽",reading:"たの"},"しみにしてます・",{text:"遠慮",reading:"えんりょ"},"させてください"],goal:"誘いを受ける、丁寧に断る",track:"202406121718176991",trackLabel:"MP3 27",publicListening:"https://japanese-study-sync-readers.web.app/lesson-07-listening.json"},paragraphAudio:{textHash:"7b4c4bcffa8c9d87a839acc486658cae48407a25e511a6c27e1ca88016720d55",ranges:[[7.64,20.28],[21.34,28.38],[29.28,33.04],[33.38,34.2],[34.84,37.1],[37.56,40.58],[41.14,43.04],[43.6,48.38],[48.38,52.96],[54.6,57.62],[57.9,61.56],[61.82,68.22],[68.22,75.14],[76.08,78.56],[79.32,81.62],[82.98,86.22],[87.3,91.62],[92.28,96],[97.8,102.14],[103.52,106.4]],sentenceHash:"cc514f0572f6a783ef7bc3fd679d035b7be5c7ace5f47b8f7947d296a217189f",sentences:[[7.64,10.84],[11.84,15.52],[15.92,20.28],[21.34,24.8],[25.1,28.38],[29.28,33.04],[33.38,34.2],[34.84,35.66],[35.66,37.1],[37.56,40.58],[41.14,43.04],[43.6,45.46],[46.54,48.38],[48.38,52.96],[54.6,55.46],[55.46,57.62],[57.9,59.38],[59.7,61.56],[61.82,64.2],[64.72,65.64],[65.86,68.22],[68.22,75.14],[76.08,78.56],[79.32,80.74],[81,81.62],[82.98,86.22],[87.3,88.62],[88.62,91.62],[92.28,92.82],[92.88,93.34],[93.48,96],[97.8,102.14],[103.52,106.4]]}},{title:"科学者ってどう見える？",titleTokens:[{text:"科学者",reading:"かがくしゃ"},"ってどう",{text:"見",reading:"み"},"える？"],printedPages:[110],track:"202406121718177430",audioId:"y4l08-reading-narration-v1",duration:113.5701875,listening:{title:"迷子になっちゃったんです",titleTokens:[{text:"迷子",reading:"まいご"},"になっちゃったんです"],goal:"人の外見や特徴を説明する",track:"202406121718177333",trackLabel:"MP3 31",publicListening:"https://japanese-study-sync-readers.web.app/lesson-08-listening.json"},paragraphAudio:{textHash:"a9ea8f325b68be6eaba16f4be365a80a99c55f18af24d5eabf04b7cf177ca62c",ranges:[[7.9,21.62],[23.68,45.78],[47.64,57.62],[58.78,78.86],[80.84,107.66]],sentenceHash:"187e894d1b5bd7c75a13f4e1a611f0d4167530e4f03c5a4c6134085a2e6cce7f",sentences:[[7.9,12],[13.38,21.62],[23.68,27.88],[29.68,34.62],[35.54,45.78],[47.64,57.62],[58.78,63.06],[63.98,78.86],[80.84,95.12],[96.16,107.66]]}},{title:"カラオケ",titleTokens:["カラオケ"],printedPages:[124],track:"202406121718177750",audioId:"y4-intermediate-1-l09-narration-v1",duration:121.6971875,listening:{title:"どこが違うんですか",titleTokens:["どこが",{text:"違",reading:"ちが"},"うんですか"],goal:"商品の違いを聞き、希望を伝えて選ぶ",track:"202406121718177676",trackLabel:"MP3 35",publicListening:"https://japanese-study-sync-readers.web.app/lesson-09-listening.json"},paragraphAudio:{textHash:"89bc32c7bca2dbf1642d476dea978efd77c4e045d57b66ba5fb7f34e9d547600",ranges:[[6.5,12.56],[13.86,33.9],[35.12,69.06],[70.58,85.06],[86.58,115.8]],sentenceHash:"4a930fede5ffcece2dfe8fe7134d8f59f1fec31c33f36bfabed5e9d268297ee9",sentences:[[6.5,12.56],[13.86,22.12],[22.92,31.4],[31.8,33.9],[35.12,40.4],[41.5,48.18],[48.28,54.62],[54.62,67.48],[67.48,69.06],[70.58,73.88],[74.78,80.28],[81.36,85.06],[86.58,92.08],[93.1,100.44],[101.22,103.84],[104.7,108.74],[109.82,115.8]]}},{title:"記憶型と注意型",titleTokens:[{text:"記憶型",reading:"きおくがた"},"と",{text:"注意型",reading:"ちゅういがた"}],printedPages:[138],track:"202406121718178242",audioId:"y4-intermediate-1-l10-narration-v1",duration:153.833625,listening:{title:"そんなはずはありません",titleTokens:["そんなはずはありません"],goal:"誤解を解く、弁解する",track:"202406121718178093",trackLabel:"MP3 39",publicListening:"https://japanese-study-sync-readers.web.app/lesson-10-listening.json"},paragraphAudio:{textHash:"ef330f0ed2d5a0493411a0dc2a5b6c683a6a2c4d40a38eceac181ad5412148d0",ranges:[[8.26,56.72],[58.52,77.94],[79.5,106.16],[106.16,124.6],[126.44,147.96]],sentenceHash:"9054d2154c3ebd5eccfc154ee4e1afadc897735b70da6c857a766d430118a0c0",sentences:[[8.26,12.16],[13.26,19.56],[20.32,23.08],[24.66,32.84],[34.14,43.92],[45.38,49.36],[50.74,52.8],[52.8,56.72],[58.52,69.66],[70.98,77.94],[79.5,84.64],[84.64,95.46],[95.46,106.16],[106.16,115.92],[115.92,124.6],[126.44,133.12],[134.14,137.9],[137.9,147.96]]}},{title:"白川郷の黄金伝説",titleTokens:[{text:"白川郷",reading:"しらかわごう"},"の",{text:"黄金伝説",reading:"おうごんでんせつ"}],printedPages:[152],track:"202406121718178584",audioId:"y4-intermediate-1-l11-narration-v1",duration:172.5024375,listening:{title:"お勧めのところ、ありませんか",titleTokens:["お",{text:"勧",reading:"すす"},"めのところ、ありませんか"],goal:"アドバイスを求める、提案する",track:"202406121718178521",trackLabel:"MP3 44",publicListening:"https://japanese-study-sync-readers.web.app/lesson-11-listening.json"},paragraphAudio:{textHash:"09ccc5bbfa5833162853bced3949c497c85e320241d79d46a642dc158f8cb92c",ranges:[[8.88,14.26],[15.5,31.58],[33.12,59.92],[61.56,85.36],[86.82,100.04],[102.08,126.18],[127.36,144.12],[145.92,166.66]],sentenceHash:"fb6dd24ba784afc558e0fc704f7683d107f45e97076f66512a0f13a2c711a6f2",sentences:[[8.88,14.26],[15.5,21],[22.38,31.58],[33.12,36.06],[37.38,41.86],[42.2,47.14],[48.28,52.96],[53.92,59.92],[61.56,71.1],[72.74,78.5],[79.78,85.36],[86.82,94.3],[94.3,100.04],[102.08,108.4],[109.58,114.34],[115.56,126.18],[127.36,133.08],[135.06,139.96],[140.96,144.12],[145.92,153.32],[154.82,156.96],[156.96,161.56],[163.42,166.66]]}},{title:"【座談会】日本で暮らす",titleTokens:["【",{text:"座談会",reading:"ざだんかい"},"】",{text:"日本",reading:"にほん"},"で",{text:"暮",reading:"く"},"らす"],printedPages:[166,167],track:"202406121718178942",audioId:"y4-intermediate-1-l12-narration-v1",duration:187.73475,listening:{title:"ご迷惑をかけてすみませんでした",titleTokens:["ご",{text:"迷惑",reading:"めいわく"},"をかけてすみませんでした"],goal:"苦情を受け、丁寧に謝って解決策を伝える",track:"202406121718178854",trackLabel:"MP3 49",publicListening:"https://japanese-study-sync-readers.web.app/lesson-12-listening.json"},paragraphAudio:{textHash:"e1ce08c8372a44b7afc0fe8bdd5b2183e12d026a2c8bd12b00cab657812bedb1",ranges:[null,[12.44,23.36],[25.1,40.2],null,[42.5,45.92],[47.76,50.1],[50.46,85.78],[86.22,96.96],[97.84,110.74],[111.36,112.7],[113.3,121.34],[121.92,128.44],[129.02,150.56],[150.94,154.9],[155.88,165.28],[165.82,175.26],[175.8,181.66]],sentenceHash:"8c1afac82eae81f0645790fe604e7ad13efe344e3d7e307f6fbb6f5b7aa51968",sentences:[null,[12.44,23.36],[25.1,29.68],[30.44,35.92],[36.92,40.2],null,[42.5,45.92],[47.76,50.1],[50.46,51.76],[52.36,54.76],[55.34,64.34],[64.34,77.5],[78.06,82],[82.76,85.78],[86.22,88.62],[89.04,91.88],[92.28,94.02],[94.5,96.96],[97.84,101.16],[102.02,110.74],[111.36,112.7],[113.3,121.34],[121.92,128.44],[129.02,132.96],[133.32,136.72],[137.16,140.48],[141.34,150.56],[150.94,154.9],[155.88,158.5],[159.22,165.28],[165.82,166.48],[167.16,169.22],[169.9,175.26],[175.8,176.6],[176.6,177.26],[177.76,181.66]]}}],pt=rr.map((e,t)=>{let{title:a,titleTokens:n,printedPages:r,publicReader:s,sharedListening:i,track:l,audioId:y,duration:c,paragraphAudio:v,listening:k}=e,S=5+t,m=Wa(S);return{key:m,year:4,course:"中級 I",lesson:S,title:a,titleTokens:n,pages:r.map(($,x)=>{let _=11+x;return{page:_,printedPage:$,assetId:`${m}-p-${_}`}}),recording:{url:`https://ttrw.jp/static/sound/sound${l}.mp3`,track:l,audioId:y,duration:c,paragraphAudio:v},listening:k?{...k,url:`https://ttrw.jp/static/sound/sound${k.track}.mp3`}:void 0,publicReader:s,sharedListening:!!i,extension:`./data/reading/${m}.json`,previousKey:Wa(S-1),nextKey:t+1<rr.length?Wa(S+1):void 0}}),Js=new Map(pt.map(e=>[e.key,e]));function ot(e){return Js.get(e)}function vt(e){let t=ot(e?.key);return!!(t&&(e.module==="reading"||t.sharedListening&&e.module==="listening"))}var Ro=pt.filter(e=>e.publicReader).map(e=>({url:e.publicReader,sourcePageIds:e.pages.map(t=>t.assetId)}));var Xe={vocabulary:"生字",grammar:"文法",reading:"閱讀",listening:"聽力",exercises:"練習"},Ws={"初級 I":"beginner-1","初級 II":"beginner-2","中級 I":"intermediate-1"};function tt(e){return`y${e.schoolYear}-${Ws[e.book]}-l${String(e.lesson).padStart(2,"0")}`}function rt(e,t){return e?`#/courses?year=${e}${t?`&lesson=${encodeURIComponent(t)}`:""}`:"#/courses"}function we(e,t,a){return`#/lesson/${e}/${t}${a?`?item=${encodeURIComponent(a)}`:""}`}function sr(e){return we(tt(e),e.type==="vocabulary"?"vocabulary":"grammar",e.id)}function bt(e){let[t,a]=(e.replace(/^#/,"")||"/courses").split("?"),n=new URLSearchParams(a);if(["/courses","/remedial","/review","/library","/conjugation"].includes(t)){let i={view:t.slice(1)};return t==="/courses"&&/^[1-4]$/.test(n.get("year"))&&(i.year=Number(n.get("year")),n.has("lesson")&&(i.lesson=n.get("lesson"))),t==="/library"&&n.get("search")==="1"&&(i.focusSearch=!0),i}let r=/^\/lesson\/(y[1-4]-(?:beginner-[12]|intermediate-1)-l\d{2})\/(vocabulary|grammar|reading|listening|exercises)$/.exec(t);if(!r)return{view:"missing"};let s=n.get("mode");return{view:"lesson",key:r[1],module:r[2],itemId:n.get("item"),...s?{mode:s}:{}}}function Qs(e){let t=ot(e);return t?{reading:{pages:t.pages,requiresAccount:!t.publicReader},listening:{url:t.recording.url,shared:t.sharedListening,dedicated:!!t.listening}}:{}}function Qa(e,t,a={}){let n=[1,2,3,4].flatMap(s=>sa(e.lessons.filter(i=>i.schoolYear===s),s)),r=new Map;for(let s of t){let l=`${tt(s)}/${s.type}`;r.set(l,(r.get(l)||0)+1)}return n.map(s=>{let i=tt(s),l=a?.[i]||{},y=Qs(i),c=Object.fromEntries(Object.keys(Xe).map(v=>{let k=["reading","listening"].includes(v)?l[v]:null,S=v==="vocabulary"||v==="grammar",m=S?r.get(`${i}/${v}`)||0:k?.pages?.length||0,$=m>0||!!(k?.assetId||k?.audioId),x=$&&k?.review==="verified"?"verified":$?"unverified":"missing",_=k?.evidence||(S&&$?"沿用學校 PDF 的遷移資料。":""),te=!!(s.reading&&(v==="reading"||v==="listening"&&!y.listening?.shared&&!y.listening?.dedicated));return[v,{...k,count:m,available:$||!!y[v]||te,review:x,evidence:_,online:y[v],practice:te}]}));return{...s,key:i,modules:c,local:l}})}var ia=e=>e.review==="missing"&&e.practice?"practice":e.review==="missing"&&e.online?"online":e.review,$a=e=>({verified:"已核對",unverified:"未核對",practice:"原創練習",online:e.online?.requiresAccount?"登入閱讀":"線上可用",missing:"未有資料"})[ia(e)];function ir(e){return pt.some(t=>t.pages.some(a=>a.assetId===e))}function Nt(e,t){if(e?.sourcePageId!==t.assetId||!Array.isArray(e.blocks)||!e.blocks.length)return null;let a=new Set;for(let n of e.blocks){if(typeof n?.id!="string"||!/^[a-z0-9-]+$/.test(n.id)||a.has(n.id)||typeof n.text!="string"||!n.text.trim()||n.speaker!==void 0&&typeof n.speaker!="string")return null;a.add(n.id)}return e.blocks}var Xs=["all","incorrect","correct","bookmarked"];function nt(e){return e?.id?String(e.id):[e?.schoolYear,e?.book,e?.lesson,e?.type,e?.kana||e?.pattern||e?.kanji].map(t=>String(t??"")).join("::")}function jt(e){let t=e&&typeof e=="object"&&!Array.isArray(e)&&e.cards&&typeof e.cards=="object"&&!Array.isArray(e.cards)?e.cards:{},a={};for(let[n,r]of Object.entries(t)){if(!r||typeof r!="object"||Array.isArray(r))continue;let s=["correct","incorrect"].includes(r.status)?r.status:null,i=r.bookmarked===!0;(s||i||typeof r.lastReviewed=="string")&&(a[n]={...s?{status:s}:{},...i?{bookmarked:!0}:{},...typeof r.lastReviewed=="string"?{lastReviewed:r.lastReviewed}:{}})}return{version:1,cards:a}}function _t(e,t){return e.cards[nt(t)]||{}}function or(e,t,a,n=new Date().toISOString()){if(!["correct","incorrect"].includes(a))throw new Error("Review status must be correct or incorrect");let r=nt(t),s=_t(e,t);return{version:1,cards:{...e.cards,[r]:{...s,status:a,lastReviewed:n}}}}function lr(e,t,a=new Date().toISOString()){let n=nt(t),r=_t(e,t),s=!r.bookmarked,i={...r,...s?{bookmarked:!0}:{},lastReviewed:a};return s||delete i.bookmarked,{version:1,cards:{...e.cards,[n]:i}}}function Xa(e,t,a="all"){return Xs.includes(a)?e.filter(n=>{let r=_t(t,n);return a==="all"?!0:a==="bookmarked"?r.bookmarked===!0:r.status===a}):[...e]}function en(e,t){return e.reduce((a,n)=>{let r=_t(t,n);return a.all++,r.status==="incorrect"&&a.incorrect++,r.status==="correct"&&a.correct++,r.bookmarked&&a.bookmarked++,a},{all:0,incorrect:0,correct:0,bookmarked:0})}function cr(e,t,a=new Date().toISOString()){let n=new Set(t.map(nt)),r={};for(let[s,i]of Object.entries(e.cards)){if(!n.has(s)){r[s]=i;continue}r[s]={...i.bookmarked?{bookmarked:!0}:{},lastReviewed:a}}return{version:1,cards:r}}function tn(e,t=Math.random){let a=[...e];for(let n=a.length-1;n>0;n--){let r=Math.floor(t()*(n+1));[a[n],a[r]]=[a[r],a[n]]}return a.length>1&&a.every((n,r)=>nt(n)===nt(e[r]))&&([a[0],a[1]]=[a[1],a[0]]),a}function an(e,t="sequential",a=Math.random){return t==="random"?tn(e,a):[...e]}var on="jp-study-remedial-v1",kt=e=>String(e??"").normalize("NFKC").replace(/\s+/g," ").trim(),qt=e=>kt(e).replace(/ /g,""),nn=e=>e&&typeof e=="object"&&!Array.isArray(e)?Object.entries(e):[],wa=e=>typeof e=="string"&&/^[a-z0-9-]+$/i.test(e);function sn(e){return/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(e?.ja??"")&&/[。?!]$/.test(kt(e.ja))&&new RegExp("\\p{Script=Han}","u").test(e?.zh??"")}function ei(e){return!!(e?.id&&e.lessonKey&&e.sourceId&&e.exampleSourceId&&e.explanationZh&&sn(e.example)&&e.options?.length>=3&&new Set(e.options.map(t=>kt(t.text))).size===e.options.length&&e.options.filter(t=>t.id===e.answerId).length===1)}function rn(e,t){let a=new Map;for(let n of[e,...t])kt(n)&&!a.has(kt(n))&&a.set(kt(n),n);return[...a.values()].slice(0,4).map((n,r)=>({id:`o${r}`,text:n}))}function dr(e,t){let a=[];for(let n of e){let c=function(v,k,{id:S,prompt:m,options:$,explanationZh:x}){let _={id:S,lessonKey:n.key,schoolYear:n.schoolYear,sourceId:v.id,exampleSourceId:k.source.id,exampleModule:k.source.type,module:v.type,contentSource:"ai_derived",prompt:m,options:$,answerId:"o0",explanationZh:x,example:{ja:k.ja,zh:k.zh}};if(!ei(_))return;let te=[...S].reduce((ae,z)=>ae+z.charCodeAt(0),0)%$.length;_.options=[...$.slice(te),...$.slice(0,te)],a.push(_)},r=t.filter(v=>tt(v)===n.key),s=r.filter(v=>v.type==="vocabulary"&&v.meaningZh&&(v.kanji||v.kana)),i=r.filter(v=>v.type==="grammar"),l=r.flatMap(v=>(v.examples??[]).map(k=>({...k,source:v}))),y=l.filter(sn);for(let v of s){let k=v.kanji||v.kana,S=kt(v.meaningZh),m=s.filter(_=>kt(_.meaningZh)===S),$=s.filter(_=>qt(_.kanji||_.kana)===qt(k));if(m.length!==1||$.length!==1)continue;let x=y.find(_=>_.source===v)||y.find(_=>qt(_.ja).includes(qt(k)));x&&c(v,x,{id:`original-v1-${v.id}`,prompt:`「${k}」在本課詞彙表中的中文意思是甚麼？`,options:rn(v.meaningZh,s.map(_=>_.meaningZh)),explanationZh:`本課詞彙表把「${k}」列作「${v.meaningZh}」。`+(v.kana&&v.kana!==k?`讀作「${v.kana}」。`:"")})}for(let[v,k]of l.entries()){if(!sn(k))continue;let S=k.source;y.filter(m=>qt(m.ja)===qt(k.ja)).length!==1||y.filter(m=>qt(m.zh)===qt(k.zh)).length!==1||c(S,k,{id:`original-example-v1-${S.id}-${v}`,prompt:`依本課例句，「${k.ja}」的中文意思是甚麼？`,options:rn(k.zh,y.map(m=>m.zh)),explanationZh:S.explanationZh||`本課用這句示範「${S.pattern||S.kanji||S.kana}」。${S.meaningZh??""}請對照日文和教材譯文。`})}for(let v of i){if(!v.meaningZh||i.filter(S=>kt(S.pattern)===kt(v.pattern)).length!==1)continue;let k=y.find(S=>S.source===v);k&&c(v,k,{id:`original-v1-${v.id}`,prompt:`依本課文法說明，「${v.pattern}」應配對哪個意思或用法？`,options:rn(v.meaningZh,i.map(S=>S.meaningZh)),explanationZh:v.explanationZh||`本課將此句型用於「${v.meaningZh}」。請對照下方例句。`})}}return a}function Kt(e){let t={version:1,wrong:{},correctedCards:{},session:null,completed:0};if(e?.version!==1)return t;t.wrong=Object.fromEntries(nn(e.wrong).filter(([s,i])=>wa(s)&&i===!0)),t.correctedCards=Object.fromEntries(nn(e.correctedCards).filter(([s,i])=>wa(s)&&typeof i=="string")),t.completed=Number.isSafeInteger(e.completed)&&e.completed>=0?e.completed:0;let a=e.session;if(!Array.isArray(a?.ids)||a.ids.length!==5||!a.ids.every(wa)||new Set(a.ids).size!==5||!Number.isInteger(a.index)||a.index<0||a.index>5||a.index===5!=(a.finished===!0))return t;let n=a.ids.slice(0,a.index+1),r=Object.fromEntries(nn(a.answers).filter(([s,i])=>n.includes(s)&&/^o[0-3]$/.test(i?.answerId)&&typeof i.correct=="boolean"));return a.ids.slice(0,a.index).every(s=>Object.hasOwn(r,s))&&(t.session={ids:[...a.ids],index:a.index,answers:r,finished:a.index===5,lessonKey:wa(a.lessonKey)?a.lessonKey:null,wrongOnly:a.wrongOnly===!0,supplementIds:Array.isArray(a.supplementIds)?a.supplementIds.filter(s=>a.ids.includes(s)):[]}),t}function ti(e,t){let a=tn(e,t),r=[...new Set(a.map(i=>i.schoolYear))].map(i=>a.filter(l=>l.schoolYear===i)),s=[];for(let i=0;s.length<a.length;i++)for(let l of r)l[i]&&s.push(l[i]);return s}function ur(e,t,{lessonKey:a=null,wrongOnly:n=!1,reviewCards:r={},random:s=Math.random}={}){let i=Kt(e),l=t.filter(S=>!a||S.lessonKey===a);if(l.length<5)throw new Error("可核實的題目不足五題，暫不能開始。");let y=ti(l,s),c=n?y.filter(S=>i.wrong[S.id]):[];if(n){let S=new Set(c.map(m=>m.sourceId));for(let m of y){let $=m.sourceId,x=r[$];x?.status!=="incorrect"||S.has($)||i.correctedCards[$]===(x.lastReviewed||"")||(c.push(m),S.add($))}}let v=new Set(c.map(S=>S.id)),k=[...c,...y.filter(S=>!v.has(S.id))].slice(0,5);return{...i,session:{ids:k.map(S=>S.id),index:0,answers:{},lessonKey:a,wrongOnly:n,supplementIds:n?k.filter(S=>!v.has(S.id)).map(S=>S.id):[],finished:!1}}}function pr(e,t,a,n={}){let r=Kt(e),s=r.session,i=s&&t.find(y=>y.id===s.ids[s.index]);if(!i||s.answers[i.id]||!i.options.some(y=>y.id===a))return r;let l=a===i.answerId;if(l){delete r.wrong[i.id];let y=n[i.sourceId];y?.status==="incorrect"&&(r.correctedCards[i.sourceId]=y.lastReviewed||"")}else r.wrong[i.id]=!0;return s.answers[i.id]={answerId:a,correct:l},r}function fr(e){let t=Kt(e),a=t.session;return!a||!a.answers[a.ids[a.index]]||(a.index++,a.finished=a.index===5,a.finished&&t.completed++),t}var o=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),gr={category:"分類",ko:"こ",so:"そ",a:"あ",do:"ど",counter:"量詞",question:"疑問詞",usage:"用法",notes:"注意",ja:"日文",zh:"中文",title:"標題",content:"內容",pattern:"句型",meaningZh:"中文意思",explanationZh:"解說",examples:"例句",headers:"欄目",rows:"內容",kind:"類別",scale:"程度",affirmative:"肯定",negative:"否定",table:"表格",sections:"分類",subpatterns:"相關句型",comparison:"比較",transformations:"變化",reference:"參考",section:"分類",from:"原形",to:"變化後",note:"注意",form:"詞形"};Object.assign(gr,{explanation:"解說",reading:"讀音",group:"組別",masu:"ます形",te:"て形",example:"例子",exampleTe:"例子的て形",verbs:"動詞",illustrations:"圖例",children:"細項",number:"編號"});var cn=e=>gr[e]||e;function ct(e){if(e==null)return"";if(typeof e!="object")return o(e);if(Array.isArray(e)){if(!e.length)return"";if(e.every(t=>Array.isArray(t)))return ln([],e);if(e.every(t=>t&&typeof t=="object"&&!Array.isArray(t))&&!e.some(t=>t.headers||t.rows||t.table||t.sections)){let t=[...new Set(e.flatMap(a=>Object.keys(a)))];return ln(t.map(cn),e.map(a=>t.map(n=>a[n])))}return`<ul class="study-list">${e.map(t=>`<li>${ct(t)}</li>`).join("")}</ul>`}return Array.isArray(e.headers)&&Array.isArray(e.rows)?ln(e.headers,e.rows):`<dl class="study-fields">${Object.entries(e).map(([t,a])=>`<dt>${o(cn(t))}</dt><dd>${ct(a)}</dd>`).join("")}</dl>`}function ln(e,t){return`<div class="study-table-wrap" tabindex="0" aria-label="教材表格"><table>${e.length?`<thead><tr>${e.map(a=>`<th scope="col">${o(a)}</th>`).join("")}</tr></thead>`:""}<tbody>${t.map(a=>`<tr>${a.map(n=>`<td>${ct(n)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}function yt(e){let a=["notes","examples","table","subpatterns","comparison","transformations","reference","sections","content"].filter(i=>e[i]?.length||e[i]&&typeof e[i]=="object").map(i=>`<section><h3>${o(cn(i))}</h3>${ct(e[i])}</section>`).join(""),n=e.source?.filename?`<p class="source-note">來源：${o(e.source.filename)}${e.source.page?` · 第 ${o(e.source.page)} 頁`:""}</p>`:"",r=e.sourceText?`<details class="study-original"><summary>學校教材原文</summary><p>${o(e.sourceText)}</p></details>`:"",s=e.supplementary?`<section><h3>AI 補充說明</h3>${ct(Object.fromEntries(Object.entries(e.supplementary).filter(([i])=>i!=="contentSource")))}</section>`:"";return a||r||s?`<details class="library-details"><summary>查看完整內容</summary>${a}${r}${s}${n}</details>`:n}function br(e){let t=["kana","kanji","title","meaningZh","pattern","explanationZh","sourceText","notes","supplementary","category","examples","table","subpatterns","comparison","transformations","reference","sections","content","book","schoolYear","lesson"],a=n=>n&&typeof n=="object"?Object.values(n).flatMap(a):[n??""];return t.flatMap(n=>a(e[n])).join(" ")}function dn(e){let t=history.state?.jpStudy;return t?.url===location.href&&t.view===e?t.position:null}function oa(e,t){try{history.replaceState({...history.state,jpStudy:{url:location.href,view:e,position:t}},"")}catch{}}function un(e,t=()=>localStorage){let a=()=>{let s=e();return`jp-study-recent-lessons-v1:${s?`account:${s}`:"guest"}`},n=()=>{try{let s=JSON.parse(t().getItem(a()));return Array.isArray(s)?s.filter(i=>i&&typeof i.key=="string").slice(0,5):[]}catch{return[]}};function r(s){let i=[s,...n().filter(l=>l.key!==s.key)].slice(0,5);try{t().setItem(a(),JSON.stringify(i))}catch{}}return{read:n,remember:r}}var yr="jp-study-reader-furigana-v1",ai=/^[a-z0-9-]{1,80}$/,ni=/^[ぁ-ゖァ-ヺー]+$/u,ri=new RegExp("\\p{Script=Han}","u");function xt(e){return e.normalize("NFD").replace(/[ァ-ヶ]/gu,t=>String.fromCharCode(t.charCodeAt(0)-96)).normalize("NFC")}function mr(e){if(!Array.isArray(e)||!e.length)return null;let t="";for(let a of e)if(typeof a=="string"&&a.length)t+=a;else if(typeof a?.text=="string"&&ri.test(a.text)&&!/\s/.test(a.text)&&typeof a.reading=="string"&&ni.test(a.reading))t+=a.text;else return null;return t}function Yt(e,t,a){if(e?.version!==1||typeof e.sourcePageId!="string"||e.sourcePageId!==t?.assetId||!Array.isArray(e.blocks)||!Array.isArray(a)||!a.length||e.blocks.length!==a.length)return null;let n=new Set,r=[];for(let[s,i]of a.entries()){let l=e.blocks[s];if(l?.blockId!==i.id||!Array.isArray(l.sentences)||!l.sentences.length||l.speakerTokens!==void 0&&(!i.speaker||mr(l.speakerTokens)!==i.speaker))return null;let y="";for(let c of l.sentences){if(typeof c?.id!="string"||!ai.test(c.id)||n.has(c.id))return null;let v=mr(c.tokens);if(!v?.trim())return null;n.add(c.id),y+=v}if(y!==i.text)return null;r.push({...i,speakerTokens:l.speakerTokens,sentences:l.sentences})}return{version:1,sourcePageId:e.sourcePageId,blocks:r}}function hr(e,t,a){let n=e.ownerDocument,r=n.createDocumentFragment();for(let s of t){let i=n.createElement("div");if(i.className="reader-block",i.dataset.blockId=s.id,s.speaker){let y=n.createElement("b");s.speakerTokens&&a?a(y,s.speakerTokens):y.textContent=s.speaker,i.append(y)}let l=n.createElement("p");if(a&&s.sentences)for(let y of s.sentences){let c=n.createElement("span");c.className="reader-sentence",c.dataset.sentenceId=y.id,a(c,y.tokens),l.append(c)}else l.textContent=s.text;i.append(l),r.append(i)}e.replaceChildren(r)}function Sa(e,t){e.querySelector(".reader-annotation-controls")?.remove();let a=e.querySelector(".reader-body");delete a.dataset.furiganaMode,hr(a,t)}function ja(e,t,{storage:a,toggle:n,onFuriganaChange:r,signal:s}={}){let i=e.ownerDocument,l=e.querySelector(".reader-body");e.querySelector(".reader-annotation-controls")?.remove();let y=!!n;if(!y){let S=i.createElement("div");S.className="reader-annotation-controls";let m=i.createElement("div");m.className="reader-controls reader-furigana-controls",m.setAttribute("role","group"),m.setAttribute("aria-label","假名註音"),n=i.createElement("button"),n.type="button",m.append(n),S.append(m),l.before(S)}let c=!0;try{a===void 0&&(a=i.defaultView.localStorage),c=a?.getItem(yr)!=="hide"}catch{}let v=[...e.querySelectorAll(".official-reader-title rt")];hr(l,t.blocks,(S,m)=>{for(let $ of m){if(typeof $=="string"){S.append($);continue}let x=i.createElement("ruby"),_=i.createElement("rt");x.append($.text,_),S.append(x),_.textContent=xt($.reading),v.push(_)}});let k=()=>{l.dataset.furiganaMode=c?"show":"hide",y?n.setAttribute("aria-pressed",String(c)):n.textContent=c?"隱藏平假名":"顯示平假名";for(let S of v)S.hidden=!c;r?.(c)};n.addEventListener("click",()=>{c=!c,k();try{a?.setItem(yr,c?"show":"hide")}catch{}},{signal:s}),k()}async function pn(e,t,a){if(t?.length!==e.length||!globalThis.crypto?.subtle)return[];let n=new TextEncoder().encode(JSON.stringify(e.map(i=>i.text.normalize("NFC").trim()))),r=await crypto.subtle.digest("SHA-256",n);return Array.from(new Uint8Array(r),i=>i.toString(16).padStart(2,"0")).join("")!==a?[]:t.flatMap((i,l)=>Array.isArray(i)&&i.length===2?[{id:e[l].id,start:i[0],end:i[1]}]:[])}function vr(e,t){let a=t.blocks.flatMap(n=>n.sentences.map(r=>({id:r.id,text:r.tokens.map(s=>typeof s=="string"?s:s.text).join("")})));return pn(a,e.sentences,e.sentenceHash)}var Ct=e=>typeof e=="string"&&/^y4-intermediate-1-l(?:0[5-9]|1[0-2])$/.test(e),kr="jp-study-intermediate-reader-text-size-v1",fn="jp-study-theme",Vt=["①","②","③","④","⑤","⑥","⑦","⑧","⑨","⑩","⑪","⑫","⑬","⑭","⑮","⑯","⑰","⑱","⑲","⑳"],si='<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 10.5 12 2.5l9.5 8M5 8.5V20a1 1 0 0 0 1 1h3.5v-7h5v7H18a1 1 0 0 0 1-1V8.5"/></svg>',xa='<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',gn='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';function Ht(e=1.15){try{let t=Number(localStorage.getItem(kr)??localStorage.getItem("jp-study-lesson5-text-size-v1"));return t>=.95&&t<=1.9?t:e}catch{return e}}function ii(e){try{localStorage.setItem(kr,String(e))}catch{}}function oi(){try{let e=localStorage.getItem(fn);if(e==="light"||e==="dark")return e}catch{}return"auto"}function li(e){let t=e==="light"||e==="dark"?e:window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t;try{e==="auto"?localStorage.removeItem(fn):localStorage.setItem(fn,e)}catch{}let a=document.getElementById("theme-icon");a&&(a.textContent=t==="dark"?"☀":"☾")}function Zt(e,t,{includeSourcesAction:a=!1}={}){let{key:n,year:r,course:s,lesson:i,title:l}=e,y=pt.filter(c=>c.year===r);return`<header class="jpy5-study-header" data-jpy5-header${t==="reading"?" data-reader-only":""}>
    <div class="jpy5-study-top">
      <a class="jpy5-home-link" href="#/courses" aria-label="返回首頁" title="返回首頁">${si}</a>
      <details class="jpy5-lesson-picker" data-jpy5-disclosure>
        <summary aria-label="第 ${i} 課 ${o(l)}，切換課次">
          <span class="jpy5-lesson-num">第 ${i} 課</span>
          <span class="jpy5-current-title" lang="ja">${o(l)}</span>
        </summary>
        <nav class="jpy5-popover jpy5-lesson-menu" aria-label="切換課次">
          <a class="jpy5-hub-link" href="${rt(r,n)}">第 ${r} 學年 · ${o(s)} 課程目錄</a>
          ${y.map(c=>`<a href="${we(c.key,t)}"${c.key===n?' aria-current="page"':""}>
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
              <a href="${rt(r,n)}">課程</a>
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
        ${Object.entries(Xe).map(([c,v])=>`<a href="${we(n,c)}"${c===t?' class="active" aria-current="page"':""}>${v}</a>`).join("")}
      </div>
    </nav>
  </header>`}function ci(e,t){let a=()=>[...e.querySelectorAll("details[data-jpy5-disclosure]")];e.addEventListener("toggle",r=>{let s=r.target;if(!(!(s instanceof HTMLDetailsElement)||!s.hasAttribute("data-jpy5-disclosure")||!s.open))for(let i of a())i!==s&&i.open&&(i.open=!1)},{capture:!0,signal:t});let n=e.ownerDocument;n.addEventListener("pointerdown",r=>{if(!(r.target instanceof Element&&r.target.closest("dialog[open]")))for(let s of a())s.open&&!s.contains(r.target)&&(s.open=!1)},{signal:t}),n.addEventListener("keydown",r=>{if(r.defaultPrevented||r.key!=="Escape"||n.querySelector("dialog[open]"))return;let s=a().find(i=>i.open);s&&(r.preventDefault(),s.open=!1,s.querySelector("summary")?.focus({preventScroll:!0}))},{signal:t})}function Mt(e,{signal:t,initialSize:a=Ht(1.15),onSizeChange:n,onOpenTools:r,onOpenSources:s}={}){ci(e,t);let i=a,l=e.querySelector("[data-reader-smaller]"),y=e.querySelector("[data-reader-larger]"),c=[...e.querySelectorAll("[data-jpy5-size-preset]")],v=e.querySelector("[data-jpy5-theme-select]"),k=e.querySelector("[data-intermediate-tools]"),S=e.querySelector("[data-jpy5-open-sources]");function m($,x=!1){i=Math.min(1.8,Math.max(.95,Math.round($*100)/100)),e.style.setProperty("--intermediate-text-size",`${i}rem`),e.style.setProperty("--jpy5-font-size",`${i}rem`);let _=Math.round(i/1.15*1e3)/1e3;e.style.setProperty("--jpy5-scale",String(_)),l&&(l.disabled=i<=.96),y&&(y.disabled=i>=1.79);for(let te of c){let ae=Number(te.dataset.jpy5SizePreset),z=Math.abs(i-ae)<=.06;te.setAttribute("aria-pressed",String(z))}x&&ii(i),n?.(i)}l?.addEventListener("click",()=>m(i-.1,!0),{signal:t}),y?.addEventListener("click",()=>m(i+.1,!0),{signal:t});for(let $ of c)$.addEventListener("click",()=>m(Number($.dataset.jpy5SizePreset),!0),{signal:t});return v&&(v.value=oi(),v.addEventListener("change",()=>{li(v.value)},{signal:t})),k?.addEventListener("click",()=>{let $=k.closest("details");$&&($.open=!1),r?r():e.ownerDocument.querySelector("#tools-button")?.click()||e.ownerDocument.querySelector("#tools-dialog")?.showModal?.()},{signal:t}),S?.addEventListener("click",()=>{let $=S.closest("details");$&&($.open=!1),s?.()},{signal:t}),m(i,!1),{getSize:()=>i,setSize:($,x=!0)=>m($,x),closeMenus:()=>{e.querySelectorAll("details[data-jpy5-disclosure][open]").forEach($=>{$.open=!1})}}}function Ea({host:e,sidebarMount:t,items:a,title:n="目錄",ariaLabel:r="本頁目錄",idPrefix:s="jpy5-toc",signal:i}){if(!e||!Array.isArray(a)||!a.length)return null;let l=e.ownerDocument,y=l.defaultView,c=y.matchMedia("(max-width: 680px)"),v=l.createElement("nav");v.className="jpy5-dir-sidebar",v.setAttribute("aria-label",r),v.innerHTML=`<h2 class="jpy5-dir-title">${o(n)}</h2><div class="jpy5-dir-links"></div>`;let k=v.querySelector(".jpy5-dir-links"),S=l.createElement("button");S.type="button",S.className="jpy5-toc-trigger",S.textContent="目錄",S.setAttribute("aria-haspopup","dialog"),S.setAttribute("aria-controls",`${s}-sheet`),S.setAttribute("aria-expanded","false");let m=l.createElement("dialog");m.id=`${s}-sheet`,m.className="jpy5-toc-sheet",m.setAttribute("aria-labelledby",`${s}-heading`),m.innerHTML=`<div class="jpy5-toc-head">
    <h2 id="${s}-heading">${o(n)}</h2>
    <button type="button" class="jpy5-toc-close" aria-label="關閉${o(n)}">×</button>
  </div>
  <nav class="jpy5-toc-list" aria-label="${o(r)}"></nav>`;let $=m.querySelector(".jpy5-toc-list"),x=[],_=[],te=null,ae=null;a.forEach((p,K)=>{if(p.group&&p.group!==ae){ae=p.group;let D=l.createElement("div");D.className="jpy5-dir-group-label",D.textContent=p.group,k.append(D);let j=l.createElement("div");j.className="jpy5-toc-group-label",j.textContent=p.group,$.append(j)}let V=p.badge??(Vt[K]||String(K+1)),M=l.createElement("a");M.href=`#${p.targetId}`,M.className="jpy5-dir-link",M.innerHTML=`<span class="jpy5-dir-num">${o(V)}</span><span class="jpy5-dir-text"${p.lang?` lang="${o(p.lang)}"`:""}>${o(p.label)}</span>${p.meta?`<small class="jpy5-dir-meta">${o(p.meta)}</small>`:""}`,M.addEventListener("click",D=>{D.preventDefault(),ie(K)},{signal:i}),k.append(M),x.push(M);let E=l.createElement("a");E.href=`#${p.targetId}`,E.className="jpy5-toc-item",E.innerHTML=`<span class="jpy5-toc-num">${o(V)}</span><span class="jpy5-toc-text"${p.lang?` lang="${o(p.lang)}"`:""}>${o(p.label)}</span><span class="jpy5-toc-current">${p.meta?o(p.meta):"目前"}</span>`,E.addEventListener("click",D=>{D.preventDefault(),z(!1),ie(K)},{signal:i}),$.append(E),_.push(E)}),t?t.before(v):e.prepend(v),e.append(S,m);function z(p=!0){m.open&&(m.close(),S.setAttribute("aria-expanded","false"),p&&S.focus({preventScroll:!0}))}function I(){if(m.open)return;oe(),m.showModal?.(),S.setAttribute("aria-expanded","true"),$.querySelector('[aria-current="location"]')?.scrollIntoView({block:"nearest"})}function ie(p){let K=e.querySelector(`#${CSS.escape(a[p].targetId)}`)||l.getElementById(a[p].targetId);if(!K)return;K.focus?.({preventScroll:!0});let V=y.scrollY+K.getBoundingClientRect().top-16;y.scrollTo({top:Math.max(0,V),behavior:"auto"}),ne(p)}let B=-1;function ne(p){if(!(p<0||p>=a.length)){if(x.forEach((K,V)=>{V===p?K.setAttribute("aria-current","location"):K.removeAttribute("aria-current")}),_.forEach((K,V)=>{V===p?K.setAttribute("aria-current","location"):K.removeAttribute("aria-current")}),!c.matches&&B!==p&&x[p]){let K=v.getBoundingClientRect(),V=x[p].getBoundingClientRect();(V.top<K.top||V.bottom>K.bottom)&&(v.scrollTop+=V.top-K.top-(K.height-V.height)/2)}B=p}}function oe(){let p=0;a.forEach((K,V)=>{let M=e.querySelector(`#${CSS.escape(K.targetId)}`)||l.getElementById(K.targetId);M&&M.getBoundingClientRect().top<=72&&(p=V)}),y.scrollY+y.innerHeight>=l.documentElement.scrollHeight-4&&(p=a.length-1),ne(p)}return S.addEventListener("click",()=>{m.open?z(!0):I()},{signal:i}),m.querySelector(".jpy5-toc-close")?.addEventListener("click",()=>z(!0),{signal:i}),m.addEventListener("click",p=>{p.target===m&&z(!0)},{signal:i}),m.addEventListener("close",()=>{S.setAttribute("aria-expanded","false")},{signal:i}),y.addEventListener("scroll",oe,{passive:!0,signal:i}),y.addEventListener("resize",oe,{passive:!0,signal:i}),y.requestAnimationFrame(oe),{updateActive:oe,closeSheet:z,dispose(){m.open&&m.close(),v.remove(),S.remove(),m.remove()}}}function $r(e,t){let a=e.ownerDocument,n=a.createElement("dialog");n.className="jpy5-reader-preview",n.setAttribute("aria-labelledby","jpy5-preview-title"),n.innerHTML=`<div class="jpy5-preview-head">
    <h2 id="jpy5-preview-title">課文原文</h2>
    <div class="jpy5-preview-actions">
      <button type="button" class="jpy5-preview-furi" data-preview-furigana aria-pressed="true">假名</button>
      <button type="button" class="jpy5-preview-close" data-preview-close aria-label="關閉原文視窗">✕</button>
    </div>
  </div>
  <div class="jpy5-preview-body" data-preview-body lang="ja"></div>`,e.append(n);let r=n.querySelector("[data-preview-body]"),s=n.querySelector("[data-preview-furigana]"),i=n.querySelector("[data-preview-close]"),l=null,y=0;function c(k){n.dataset.furigana=k?"show":"hide",s.setAttribute("aria-pressed",String(k))}s.addEventListener("click",()=>{c(n.dataset.furigana==="hide")},{signal:t});function v(){n.open&&n.close()}return i.addEventListener("click",v,{signal:t}),n.addEventListener("click",k=>{k.target===n&&v()},{signal:t}),n.addEventListener("close",()=>{let k=a.defaultView;k&&Math.abs(k.scrollY-y)>2&&k.scrollTo({top:y,behavior:"instant"}),l?.isConnected&&l.focus({preventScroll:!0}),l=null},{signal:t}),{dialog:n,setFurigana:c,open({paragraphsHtml:k,targetParagraphIndex:S=null,furigana:m=!0,trigger:$=null}={}){y=a.defaultView?.scrollY??0,l=$ instanceof HTMLElement?$:a.activeElement instanceof HTMLElement?a.activeElement:null,c(m),r.innerHTML=k||"",r.querySelectorAll("[data-preview-paragraph]").forEach(te=>{let ae=S!==null&&Number(te.dataset.previewParagraph)===Number(S);te.classList.toggle("is-evidence-target",ae)}),n.open||n.showModal?.();let _=S!==null?r.querySelector(`[data-preview-paragraph="${S}"]`):null;_?_.scrollIntoView({block:"center",behavior:"instant"}):r.scrollTop=0,i.focus({preventScroll:!0})},close:v}}function Aa(e,t,a,n,r=[],{sharedAudio:s,shouldLoopSentence:i,onActiveChange:l}={}){let y=e.ownerDocument,c=s||y.createElement("audio"),v=new AbortController,k={signal:v.signal};s||(c.hidden=!0,c.preload="none",c.src=a,e.append(c));let S=y.createElement("p");S.className="paragraph-audio-status",S.setAttribute("role","status"),e.append(S);let m,$,x=[],_=[];function te(p){p.button.setAttribute("aria-pressed","false"),p.label&&(p.button.textContent=p.compact?"▶ 朗讀":"播放本段",p.button.setAttribute("aria-label",p.label))}function ae(){clearTimeout($);let p=m;return m=void 0,p&&te(p),p&&l?.(null),p}function z(){let p=ae();!c.paused&&(p||!s)&&c.pause(),p&&(c.muted=p.muted)}function I(){if(m){if(m.pendingSeek!==null){if(c.readyState>=1){let p=m.pendingSeek;m.pendingSeek=null,m.seekingToTarget=!0;try{c.currentTime=p}catch{}}clearTimeout($),$=setTimeout(I,25);return}if(m.seekingToTarget){let p=c.currentTime>=m.range.start-1.2&&c.currentTime<=m.range.end+.25;if(!c.seeking&&(p||Date.now()-m.startedAt>1200))m.seekingToTarget=!1,c.muted=m.muted;else{clearTimeout($),$=setTimeout(I,25);return}}if(!c.seeking&&c.currentTime>=m.range.end-.018){if(!m.label&&i?.()){m.seekingToTarget=!0,m.startedAt=Date.now();try{c.currentTime=m.range.start}catch{}clearTimeout($),$=setTimeout(I,25);return}z();return}!c.paused&&!c.seeking&&(c.muted=m.muted),clearTimeout($),$=setTimeout(I,25)}}function ie(p){m===p&&(z(),S.textContent="暫時未能播放原聲，請再試。")}c.addEventListener("pause",()=>{c.paused&&m&&m.pendingSeek===null&&!m.seekingToTarget&&z()},k),c.addEventListener("ended",z,k),c.addEventListener("error",()=>{m&&ie(m)},k),c.addEventListener("timeupdate",()=>{m&&I()},k);let B=()=>{if(m){if(Number.isFinite(c.duration)&&m.range.end>c.duration+.5){ie(m);return}if(m.pendingSeek!==null&&c.readyState>=1){let p=m.pendingSeek;m.pendingSeek=null,m.seekingToTarget=!0,m.startedAt=Date.now();try{c.currentTime=p}catch{}}}};c.addEventListener("loadedmetadata",B,k),c.addEventListener("canplay",B,k),c.addEventListener("seeked",()=>{if(m){if(m.pendingSeek!==null){B();return}if(c.currentTime>=m.range.start-1.2&&c.currentTime<=m.range.end+.25)m.seekingToTarget=!1,c.muted=m.muted;else if(Date.now()-m.startedAt<1200)try{c.currentTime=m.range.start}catch{}else m.seekingToTarget=!1,c.muted=m.muted;I()}},k);function ne(p){let{button:K,range:V}=p;if(m?.button===K&&p.label)return z();m&&te(m),clearTimeout($);let M={...p,muted:m?.muted??c.muted,pendingSeek:V.start,seekingToTarget:!0,startedAt:Date.now()};if(m=M,S.textContent="",K.setAttribute("aria-pressed","true"),p.label&&(K.textContent=p.compact?"⏹ 停止":"停止播放",K.setAttribute("aria-label",p.stopLabel)),l?.(p),c.muted=!0,c.error&&c.load(),c.defaultPlaybackRate=n(),c.playbackRate=n(),c.readyState>=1)try{c.currentTime=V.start,M.pendingSeek=null}catch{}c.play().then(()=>{if(m===M){if(M.pendingSeek!==null&&c.readyState>=1){let E=M.pendingSeek;M.pendingSeek=null,M.seekingToTarget=!0,M.startedAt=Date.now();try{c.currentTime=E}catch{}}I()}}).catch(()=>ie(M))}for(let[p,K]of[...e.querySelectorAll("[data-block-id]")].entries()){let V=t.find(h=>h.id===K.dataset.blockId);if(!V)continue;let M=K.querySelector(".reader-block-actions"),E=!!M,D=y.createElement("button");D.className="paragraph-audio-button",D.type="button";let j={button:D,range:V,compact:E,index:p,label:`播放第 ${p+1} 段原聲`,stopLabel:`停止播放第 ${p+1} 段原聲`};te(j),D.addEventListener("click",()=>ne(j),k),M?M.prepend(D):K.append(D),x.push(D)}let oe=new Map(r.map(p=>[p.id,p]));for(let[p,K]of[...e.querySelectorAll("[data-sentence-id]")].entries()){let V=oe.get(K.dataset.sentenceId);if(!V)continue;let M=()=>{K.getAttribute("role")==="button"&&ne({button:K,range:V,sentenceIndex:p})};K.addEventListener("click",M,k),K.addEventListener("keydown",E=>{K.getAttribute("role")==="button"&&["Enter"," "].includes(E.key)&&(E.preventDefault(),M())},k),_.push(K)}return{stop:z,release(){let p=ae();p&&(c.muted=p.muted)},dispose(){z(),v.abort(),S.remove(),x.forEach(p=>p.remove());for(let p of _)p.removeAttribute("role"),p.removeAttribute("aria-pressed"),p.removeAttribute("tabindex");s||c.remove()},showSentenceControls(p,{keepParagraphs:K=!1}={}){z(),S.textContent="",x.forEach(V=>{V.hidden=!K&&p&&_.length>0});for(let V of _)p?(V.setAttribute("role","button"),V.setAttribute("aria-pressed","false"),V.tabIndex=0):(V.removeAttribute("role"),V.removeAttribute("aria-pressed"),V.removeAttribute("tabindex"))}}}var jr={original:"原文",translation:"繁中翻譯",questions:"閱讀問題",evidence:"原文找答案",vocabulary:"單字練習",exam:"模擬考試",wrong:"錯題重溫"},di={original:"分段聆聽",evidence:"聽音找答案",wrong:"錯題重溫"},ui={...jr,questions:"課後練習"},xr=new Set(["questions","evidence","vocabulary","exam","wrong"]),pi=xr,fi=/^[ぁ-ゖゝゞー]+$/u,gi=new RegExp("\\p{Script=Han}","u"),lt=e=>typeof e=="string"&&e.trim().length>0,la=e=>`第 ${e+1} 段`;function wr(e){if(!Array.isArray(e)||!e.length)return null;let t="";for(let a of e)if(typeof a=="string"&&a.length)t+=a;else if(typeof a?.text=="string"&&gi.test(a.text)&&!/\s/u.test(a.text)&&typeof a.reading=="string"&&fi.test(a.reading))t+=a.text;else return null;return t}function Er(e){return e.id===void 0?["source",e.prompt,e.evidence]:["id",e.id]}function $t(e,t){if(!lt(t)||e?.key!==t||!lt(e.title)||!lt(e.guide)||!Array.isArray(e.paragraphs)||e.paragraphs.length<2||e.paragraphs.length>64||!Array.isArray(e.questions)||e.questions.length<3||e.titleTokens!==void 0&&wr(e.titleTokens)!==e.title)return null;let a=new Set;for(let r of e.paragraphs){if(!lt(r?.ja)||!lt(r.zh)||r.tokens!==void 0&&wr(r.tokens)!==r.ja)return null;if(r.id!==void 0){if(!lt(r.id)||a.has(r.id))return null;a.add(r.id)}}let n=new Set;for(let r of e.questions){if(!lt(r?.prompt)||!Array.isArray(r.choices)||r.choices.length!==3||![...r.choices].every(lt)||new Set(r.choices.map(i=>i.trim())).size!==3||!Number.isInteger(r.answer)||r.answer<0||r.answer>=r.choices.length||!Number.isInteger(r.evidence)||r.evidence<0||r.evidence>=e.paragraphs.length||r.id!==void 0&&!lt(r.id))return null;let s=JSON.stringify(Er(r));if(n.has(s))return null;n.add(s)}return e}function bn(e,t){return e?e.map(a=>typeof a=="string"?o(a):`<ruby>${o(a.text)}<rt>${o(a.reading)}</rt></ruby>`).join(""):o(t)}function bi(e,t,a,n,r){let i=`jp-study-reading-practice-v1:${lt(t)?`account:${encodeURIComponent(t)}`:"guest"}:${encodeURIComponent(a)}:${n?"listening":"reading"}${r?":official":""}`,l=new Map;return{read(y){if(l.has(y))return l.get(y);try{return JSON.parse(e?.getItem(`${i}:${y}`)??"null")}catch{return null}},write(y,c){try{if(!e){l.set(y,c);return}e.setItem(`${i}:${y}`,JSON.stringify(c)),l.delete(y)}catch{l.set(y,c)}}}}function yi(e){let t=new Map,a=e.paragraphs.map((n,r)=>({label:la(r),value:n.id||JSON.stringify([n.ja,e.paragraphs.slice(0,r).filter(s=>s.ja===n.ja).length])}));for(let n of["questions","evidence"])for(let r of e.questions){let s=JSON.stringify([n,...Er(r)]),i=n==="evidence"?a:r.choices.map(y=>({label:y,value:y})),l=i[n==="evidence"?r.evidence:r.answer];t.set(s,{id:s,kind:n,question:r,options:i,correct:l})}return t}function mi(e,t,a){if(!Array.isArray(e?.steps))return null;let n=[...new Set(e.steps.filter(l=>a.has(l)))];if(!n.length)return null;let r={};for(let l of n){let y=e.answers?.[l];t.get(l).options.some(c=>c.value===y)&&(r[l]=y)}let s=n.find(l=>!Object.hasOwn(r,l)),i=n.includes(e.current)?e.current:s??n.at(-1);return s&&n.indexOf(s)<n.indexOf(i)&&(i=s),{steps:n,answers:r,current:i,complete:!s&&e.complete===!0}}function Sr(e,t){if(!Array.isArray(t))return[];let a=t.filter(r=>(lt(r?.kanji)||lt(r?.kana))&&lt(r.meaningZh)),n=a.filter(r=>[r.kanji,r.kana].some(s=>lt(s)&&e.paragraphs.some(i=>i.ja.includes(s))));return n.length?n:a}function Et(e,t,a={}){if(!$t(t,t?.key))return null;let{vocabulary:n=[],accountId:r,listening:s=!1,official:i=!1,jpy5Pilot:l=!1,onOpenSourcePreview:y,speak:c,onModeChange:v}=a,k=a.embedded&&i&&!s,S=s?di:l?ui:jr,m=yi(t),$=s?[]:Sr(t,n),x=e.ownerDocument.createElement("section"),_=new AbortController,te={signal:_.signal};x.className="reading-practice",x.dataset.readingPractice=t.key,x.dataset.practiceActivity=s?"listening":"reading",x.toggleAttribute("data-practice-embedded",k),x.toggleAttribute("data-jpy5-embedded",!!(k&&l));let ae=i?"課本原文 · App 譯文及練習":s?"App 原創閱讀 · 合成朗讀聆聽練習":"App 原創閱讀";x.setAttribute("aria-label",ae);let z=a.storage;if(z===void 0)try{z=e.ownerDocument.defaultView?.localStorage}catch{}let I=bi(z,r,t.key,s,i),ie=a.furigana??I.read("furigana")!==!1;x.dataset.furigana=ie?"show":"hide";let B=new Set([...m.values()].filter(b=>!s||b.kind==="evidence").map(b=>b.id)),ne=l?pi:xr,oe=b=>Object.hasOwn(S,b)&&(!k||ne.has(b)),p=oe(a.mode)?a.mode:k?"questions":"original",K=0,V=!s,M=0,E=!1,D,j,h=`<div class="rp-modes" role="group" aria-label="${s?"聆聽練習模式":"閱讀練習模式"}">
    ${Object.entries(S).filter(([b])=>oe(b)).map(([b,A])=>`<button type="button" data-practice-mode="${b}" aria-pressed="false">${A}</button>`).join("")}
  </div>`;x.innerHTML=`${k?h:`<header class="rp-header">
    <p class="rp-origin">${ae}</p>
    <h3 data-practice-title></h3>
    <p class="rp-guide">${o(t.guide)}</p>
  </header>
  <div class="rp-toolbar">
    ${h}
    <label class="rp-toggle"><input type="checkbox" data-furigana-toggle${ie?" checked":""}> 顯示平假名</label>
  </div>`}
  <div class="rp-workspace" data-practice-workspace></div>
  <p class="rp-speech-status" role="status"></p>`,e.replaceChildren(x);let O=x.querySelector("[data-practice-title]"),L=x.querySelector(".rp-modes"),Se=x.querySelector("[data-practice-workspace]"),se=x.querySelector(".rp-speech-status");function fe(){D?.(),D=void 0,se.textContent=""}function ee(){if(fe(),typeof c=="function")try{let b=c(t.paragraphs[K].ja);if(b===!1){se.textContent="這個瀏覽器暫時未能合成朗讀。";return}D=typeof b=="function"?b:()=>e.ownerDocument.defaultView?.speechSynthesis?.cancel(),se.textContent=`已要求合成朗讀${la(K)}。`}catch{se.textContent="目前未能合成朗讀，請重試。"}}function Ie(){let b=I.read("mistakes");return new Set(Array.isArray(b)?b.filter(A=>B.has(A)):[])}function he(b){let A=Ie();for(let H of b)j.answers[H]===m.get(H).correct.value?A.delete(H):A.add(H);I.write("mistakes",[...A])}function Ne(){let b=p==="wrong"?Ie():null,A=p==="exam"?"questions":p,H=[...m.values()].filter(ue=>b?b.has(ue.id):ue.kind===A).map(ue=>ue.id);return H.length?{steps:H,answers:{},current:H[0],complete:!1}:null}function le(){I.write(p,j)}function X({translation:b=!1,withPlayback:A=!1,evidenceTask:H,answered:ue}={}){return`<ol class="rp-paragraphs">${t.paragraphs.map((ke,ce)=>{let xe=la(ce),Ee=bn(ke.tokens,ke.ja);if(H){let Y=ue&&ce===H.question.evidence,G=ue&&!Y&&j.answers[H.id]===H.options[ce].value;return`<li><button type="button" class="rp-evidence-option" data-practice-answer-option="${ce}"${ue?' aria-disabled="true"':""}${Y?" data-correct":""}${G?" data-incorrect":""}>
          <span class="rp-paragraph-label">${xe}${Y?" · 正確段落":G?" · 你選的段落":""}</span>
          <span lang="ja">${Ee}</span>
        </button></li>`}return`<li${!s&&!i?` data-reading-position="practice-p${ce+1}"`:""}${A?` data-practice-paragraph="${ce}"${ce===K?" data-selected":""}`:""}>
        <span class="rp-paragraph-label">${xe}</span>
        ${b?`<p lang="zh-Hant">${o(ke.zh)}</p>`:""}
        ${!b||a.bilingualTranslation?`<p lang="ja">${Ee}</p>`:""}
      </li>`}).join("")}</ol>`}function Te(){return'<button type="button" class="rp-jump" data-practice-action="show-task">返回練習</button>'}function Le(b=null){return`<button type="button" class="rp-jump" data-practice-action="show-source"${Number.isInteger(b)?` data-evidence-paragraph="${b}"`:""}>查看原文</button>`}function qe(b,A,H){return l&&k&&!A?`<div class="rp-assessment rp-assessment-compact">${b}</div>`:`<div class="rp-assessment">
      ${b}
      <section class="rp-panel rp-source">
        <div class="rp-panel-heading"><h4 tabindex="-1">${l&&A?"點擊答案所在的段落":"原文"}</h4>${y?"":Te()}</div>
        ${X({evidenceTask:A,answered:H})}
        ${y?"":`<div class="rp-source-end">${Te()}</div>`}
      </section>
    </div>`}function J(){return`<div class="rp-playback">
      <label>朗讀段落 <select data-practice-select>${t.paragraphs.map((b,A)=>`<option value="${A}"${K===A?" selected":""}>${la(A)}</option>`).join("")}</select></label>
      <button type="button" class="rp-primary" data-practice-action="play"${typeof c=="function"?"":" disabled"}>合成朗讀</button>
      <button type="button" data-practice-action="stop"${typeof c=="function"?"":" disabled"}>停止朗讀</button>
      ${s?Ce():""}
    </div>`}function Ce(){return`<button type="button" data-practice-action="transcript" aria-expanded="${V}">${V?"隱藏原文":"顯示原文"}</button>`}function ye(){return`<section class="rp-panel">
      <h4 tabindex="-1">${S[p]}</h4>
      ${p==="translation"?X({translation:!0}):`${i||a.hideSpeech?"":J()}
        ${V?X({withPlayback:!0}):'<p class="rp-muted">選擇一段聆聽，可以隨時顯示原文核對。</p>'}`}
    </section>`}function Me(){let b=$[M];return`<section class="rp-panel">
      <div class="rp-panel-heading"><h4 tabindex="-1">單字練習</h4>${k?Le():""}</div>
      ${b?`
        <p class="rp-muted" aria-live="polite">第 ${M+1} 張，共 ${$.length} 張</p>
        <button type="button" class="rp-flashcard" data-practice-action="flip" aria-pressed="${E}">
          <b lang="ja">${o(b.kanji||b.kana)}</b>
          ${E&&b.kanji&&b.kana&&b.kana!==b.kanji?`<span lang="ja">${o(b.kana)}</span>`:""}
          ${E?`<span>${o(b.meaningZh)}</span>`:""}
          <small>${E?"翻回單字":"翻卡顯示意思"}</small>
        </button>
        <div class="rp-actions">
          <button type="button" data-practice-action="card-previous"${M===0?" disabled":""}>上一張</button>
          <button type="button" data-practice-action="card-next"${M+1===$.length?" disabled":""}>下一張</button>
        </div>`:'<p class="rp-muted">這課暫時未有單字可供練習。</p>'}
    </section>`}function Re(b){let A=b.question.evidence,H=t.paragraphs[A];return`<figure class="rp-evidence"><figcaption>依據 · ${la(A)}</figcaption>
      ${V?`<blockquote><p lang="ja">${bn(H.tokens,H.ja)}</p>${s||k?"":`<p>${o(H.zh)}</p>`}</blockquote>`:""}
    </figure>`}function u(){let b=j.steps.filter(A=>j.answers[A]===m.get(A).correct.value).length;return`<section class="rp-panel">
      <div class="rp-panel-heading"><h4 tabindex="-1">${S[p]}結果</h4>${k?Le():""}</div>
      <p class="rp-score">答對 <strong>${b}</strong> / ${j.steps.length} 題</p>
      <div class="rp-actions">
        <button type="button" class="rp-primary" data-practice-action="restart"${p==="wrong"&&!Ie().size?" disabled":""}>${p==="wrong"?"再練未答對的題目":"再做一次"}</button>
        ${p!=="wrong"&&Ie().size?'<button type="button" data-practice-action="wrong">重溫錯題</button>':""}
        ${s?Ce():""}
      </div>
      <ol class="rp-results">${j.steps.map(A=>{let H=m.get(A),ue=j.answers[A]===H.correct.value,ke=H.options.find(ce=>ce.value===j.answers[A]);return`<li><details><summary>${ue?"答對":"答錯"} · ${o(H.question.prompt)}</summary>
          ${ue?"":`<p>你的答案 · ${o(ke?.label)}</p>`}
          <p>正確答案 · ${o(H.correct.label)}</p>${k&&H.kind==="evidence"?`<p>${o(H.question.choices[H.question.answer])}</p>`:""}${Re(H)}</details></li>`}).join("")}</ol>
    </section>`}function g(){if(!j||j.complete){let Y=j?u():`<section class="rp-panel">
        <div class="rp-panel-heading"><h4 tabindex="-1">${S[p]}</h4>${k?Le():""}</div>
        ${p==="exam"?`<p>共 ${t.questions.length} 題，完成後查看答案和原文依據。</p><button type="button" class="rp-primary" data-practice-action="restart">開始模擬考試</button>`:'<p class="rp-muted">暫時未有錯題。完成練習後，可以在這裏重做答錯的題目。</p>'}
      </section>`;return k?qe(Y):Y}let b=m.get(j.current),A=j.steps.indexOf(b.id),H=Object.hasOwn(j.answers,b.id)&&p!=="exam",ue=j.answers[b.id]===b.correct.value,ke=b.kind==="evidence"?s?"聽完各段後，選出有答案的一段。":"從原文選出有答案的一段。":"",ce=k&&b.kind==="evidence",xe=`<section class="rp-panel rp-question">
      <div class="rp-panel-heading"><h4 tabindex="-1">${S[p]}</h4>${k?Le(H?b.question.evidence:null):""}</div>
      <p class="rp-muted">第 ${A+1} 題，共 ${j.steps.length} 題</p>
      ${ce?`<p class="rp-paragraph-prompt">${o(b.question.prompt)}</p>`:""}
      ${ke?`<p class="rp-muted">${ke}</p>`:""}
      ${ce?"":`<form data-practice-answer>
        <fieldset${H?" disabled":""}>
          <legend>${o(b.question.prompt)}</legend>
          ${b.options.map((Y,G)=>`<label class="rp-choice"${H&&Y.value===b.correct.value?" data-correct":""}>
            <input type="radio" required name="answer" value="${G}"${H&&j.answers[b.id]===Y.value?" checked":""}>
            <span>${o(Y.label)}</span></label>`).join("")}
        </fieldset>
        ${H?"":`<button type="submit" class="rp-primary">${p==="exam"&&A+1===j.steps.length?"交卷":"確定答案"}</button>`}
      </form>`}
      ${H?`<div class="rp-feedback" data-correct="${ue}"><h5 tabindex="-1">${ue?"答對了":"答錯了"} · ${o(b.correct.label)}</h5>
        ${ce?`<p>${o(b.question.choices[b.question.answer])}</p>`:Re(b)}
        <div class="rp-actions"><button type="button" class="rp-primary" data-practice-action="next">${A+1===j.steps.length?"查看結果":"下一題"}</button>
        ${ce?'<button type="button" data-practice-action="show-evidence">查看正確段落</button>':""}</div></div>`:""}
    </section>`;if(k)return qe(xe,ce?b:void 0,H);let Ee=s?`<section class="rp-panel rp-source"><h4>聆聽原文</h4>${J()}${V?X({withPlayback:!0}):""}</section>`:`<details class="rp-panel rp-source"${p==="evidence"||p==="exam"||b.kind==="evidence"?" open":""}>
        <summary>查看原文</summary>${X()}</details>`;return`<div class="rp-assessment">${s?Ee+xe:xe+Ee}</div>`}function w(){if(!k)return;let b=e.ownerDocument.defaultView;function A(){if(L.scrollWidth<=L.clientWidth)return;let H=L.querySelector('[aria-pressed="true"]'),ue=L.getBoundingClientRect(),ke=H.getBoundingClientRect(),ce=Number.parseFloat(b.getComputedStyle(L).paddingInlineStart);ke.left<ue.left+ce?L.scrollLeft+=Math.floor(ke.left-ue.left-ce):ke.right>ue.right-ce&&(L.scrollLeft+=Math.ceil(ke.right-ue.right+ce))}L.clientWidth?A():b.requestAnimationFrame(A)}function P(b){x.dataset.practiceActiveMode=p,O&&(O.lang=V?"ja":"",O.innerHTML=V?bn(t.titleTokens,t.title):"聆聽練習");for(let A of L.querySelectorAll("[data-practice-mode]"))A.setAttribute("aria-pressed",String(A.dataset.practiceMode===p));p==="original"||p==="translation"?Se.innerHTML=ye():p==="vocabulary"?Se.innerHTML=k?qe(Me()):Me():Se.innerHTML=g(),b&&Se.querySelector(b)?.focus()}function Z(b,A){if(!oe(b))return;let H=p!==b;if(fe(),p=b,["questions","evidence","exam","wrong"].includes(p)){let ue=p==="exam"?"questions":p,ke=p==="wrong"?B:new Set([...m.values()].filter(ce=>ce.kind===ue).map(ce=>ce.id));if(j=mi(I.read(p),m,ke),!j&&p!=="exam"&&(j=Ne()),p==="exam"&&j){let ce=j.steps.find(xe=>!Object.hasOwn(j.answers,xe));ce?j.current=ce:j.complete=!0}if(p==="wrong"&&j?.complete){let ce=Ie();ce.size&&!j.steps.some(xe=>ce.has(xe))&&(j=Ne())}}P(A),w(),H&&v?.(p)}function ge(){let b=p==="exam"?j.steps.find(A=>!Object.hasOwn(j.answers,A)):j.steps[j.steps.indexOf(j.current)+1];b?j.current=b:j.complete=!0,le(),P("h4[tabindex]")}function $e(b){if(!j||j.complete)return;let A=m.get(j.current),H=A.options[b];!H||Object.hasOwn(j.answers,A.id)||(j.answers[A.id]=H.value,p==="exam"?(j.steps.every(ue=>Object.hasOwn(j.answers,ue))&&he(j.steps),ge()):(he([A.id]),le(),P("h5")))}return x.addEventListener("change",b=>{if(b.target.matches("[data-furigana-toggle]"))x.dataset.furigana=b.target.checked?"show":"hide",I.write("furigana",b.target.checked);else if(b.target.matches("[data-practice-select]")){fe(),K=Number(b.target.value);for(let A of x.querySelectorAll("[data-practice-paragraph]"))A.toggleAttribute("data-selected",Number(A.dataset.practiceParagraph)===K)}},te),x.addEventListener("click",b=>{let A=b.target.closest("button");A?.hasAttribute("data-practice-answer-option")&&A.getAttribute("aria-disabled")!=="true"&&$e(Number(A.dataset.practiceAnswerOption));let H=A?.dataset.practiceMode;H&&H!==p&&Z(H,k?void 0:"h4[tabindex]");let ue=A?.dataset.practiceAction;if(ue==="play"&&ee(),ue==="stop"&&fe(),ue==="transcript"){let ce=Se.querySelector("input:checked:not(:disabled)")?.value,xe=[...Se.querySelectorAll(".rp-results details")].map(Ee=>Ee.open);V=!V,P('[data-practice-action="transcript"]');for(let Ee of Se.querySelectorAll('input[type="radio"]:not(:disabled)'))Ee.checked=Ee.value===ce;Se.querySelectorAll(".rp-results details").forEach((Ee,Y)=>{Ee.open=xe[Y]})}if(ue==="flip"&&(E=!E,P('[data-practice-action="flip"]')),(ue==="card-previous"||ue==="card-next")&&(M+=ue==="card-next"?1:-1,E=!1,P('[data-practice-action="flip"]')),ue==="wrong"&&Z("wrong","h4[tabindex]"),ue==="restart"&&(j=Ne(),le(),P("h4[tabindex]")),ue==="next"&&ge(),y&&(ue==="show-source"||ue==="show-evidence")){let ce=j&&!j.complete?m.get(j.current):null,xe=A?.hasAttribute("data-evidence-paragraph")?Number(A.dataset.evidenceParagraph):null,Ee=ue==="show-evidence"&&ce?ce.question.evidence:xe;y({targetParagraphIndex:Ee,trigger:A});return}let ke={"show-source":".rp-source h4","show-task":".rp-assessment > :first-child h4","show-evidence":".rp-evidence-option[data-correct]"}[ue];if(ke){let ce=Se.querySelector(ke);ce?.focus({preventScroll:!0}),ce?.scrollIntoView({block:"start"})}},te),x.addEventListener("submit",b=>{if(!b.target.matches("[data-practice-answer]"))return;b.preventDefault();let A=b.target.querySelector("input:checked");A&&$e(Number(A.value))},te),Z(p),{stop:fe,dispose(){fe(),_.abort(),x.remove()},openMode:b=>{b===p?w():Z(b)},setFurigana:b=>{x.dataset.furigana=b?"show":"hide"},setVocabulary(b){s||($=Sr(t,b),M=0,E=!1,p==="vocabulary"&&P())}}}function Ta(e,t,a){if(!e)return"";let[,n,r]=/^y(\d)-intermediate-1-l(\d{2})$/.exec(e);return`<a href="${we(e,"reading")}">${t}<small>第 ${n} 學年 · ${o(a)} · 第 ${Number(r)} 課</small></a>`}function Ar({title:e,titleTokens:t}){return t?.length?t.map(a=>typeof a=="string"?o(a):`<ruby>${o(a.text)}<rt>${o(xt(a.reading))}</rt></ruby>`).join(""):o(e)}function Tr(e,t,a){let n=e.querySelector("#intermediate-reader-entry");if(n?.dataset.lessonKey===t.key)return n.dataset.view=a,n;n&&La(n);let{key:r,year:s,course:i,lesson:l,title:y,pages:c,recording:v,previousKey:k,nextKey:S}=t,m=Ct(r),$=e.ownerDocument.createElement("section");return $.id="intermediate-reader-entry",$.dataset.lessonKey=r,$.dataset.view=a,$.dataset.readerModeState="original",$.dataset.companionTab="practice",m?($.dataset.jpy5Pilot="true",$.className="jpy5-pilot-shell",$.innerHTML=`${Zt(t,"reading")}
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
      <article id="intermediate-reading-text" class="reader-body" lang="ja" aria-label="${o(y)}" hidden></article>
    </div>

    <aside class="jpy5-reading-companion" aria-label="閱讀練習">
      <div id="intermediate-reading-practice" data-intermediate-practice hidden></div>
    </aside>
  </div>

  <footer data-reader-only class="jpy5-bottom-footer">
    <details class="jpy5-source-remarks">
      <summary>資料來源與離線副本</summary>
      <p>大家的日本語 ${o(i)}，第 ${l} 課，印刷第 ${c.map(x=>x.printedPage).join("、")} 頁。${v?.url?"課本原聲由天天日文提供。":""}</p>
      <div data-intermediate-source></div>
    </details>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${Ta(k,"← 上一課",i)}${Ta(S,"下一課 →",i)}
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
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">${xa}<span>句</span></button>
    </div>
    <p data-audio-status role="status"></p>
  </div>`,e.querySelector("#lesson-route-content").before($),$):($.innerHTML=`<header class="intermediate-header" data-reader-only>
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${rt(s,r)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="intermediate-lesson-menu">
            <span>第 ${l} 課 · ${o(y)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="intermediate-lesson-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${s} 學年 · ${o(i)}</p>
            ${pt.map(x=>`<a href="${we(x.key,"reading")}"${x.key===r?' aria-current="page"':""}>
              <span>第 ${x.lesson} 課 · ${o(x.title)}</span>${x.key===r?"<small>目前</small>":""}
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
      ${Object.entries(Xe).map(([x,_])=>`<a href="${we(r,x)}"${x==="reading"?' aria-current="page"':""}>${_}</a>`).join("")}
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
      <article id="intermediate-reading-text" class="reader-body" lang="ja" aria-label="${o(y)}" hidden></article>
      <div class="intermediate-next-cta" data-reader-next-cta hidden>
        <p>讀完課文了嗎？試試課後理解練習鞏固記憶。</p>
        <button type="button" class="course-primary" data-reader-go-practice>完成閱讀 → 開始課後練習</button>
      </div>
      <details class="intermediate-source-features">
        <summary>資料來源與離線副本</summary>
        <p>大家的日本語 ${o(i)}，第 ${l} 課，印刷第 ${c.map(x=>x.printedPage).join("、")} 頁。${v?.url?"課本原聲由天天日文提供。":""}</p>
        <div data-intermediate-source></div>
      </details>
      <nav class="lesson-neighbours" aria-label="按教材次序轉課">
        ${Ta(k,"← 上一課",i)}${Ta(S,"下一課 →",i)}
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
  </div>`,e.querySelector("#lesson-route-content").before($),$)}function Lr(e,t,a="metadata"){let n=e.querySelector("#intermediate-audio-entry"),r=n.querySelector("[data-audio-status]"),s=n.querySelector("audio");return s||(s=n.ownerDocument.createElement("audio"),s.controls=!0,s.setAttribute("aria-label","課本原聲"),s.textContent="此瀏覽器未支援音訊播放。",s.onerror=()=>{r.textContent="暫時播唔到原聲，請檢查連線後重試。"},s.onplaying=()=>{r.textContent=""},n.querySelector(".intermediate-player").append(s)),s.preload=a,t&&s.getAttribute("src")!==t&&(r.textContent="",s.setAttribute("src",t)),s}function La(e){let t=e.querySelector("audio");t&&(t.pause(),t.onerror=null,t.onplaying=null,t.removeAttribute("src"),t.load()),e.remove()}async function Ir(e,t){let a=new AbortController,n=()=>a.abort();t?.aborted&&n(),t?.addEventListener("abort",n,{once:!0});let r=setTimeout(n,12e3);try{let s=await fetch(e,{cache:"no-cache",mode:"cors",credentials:"omit",signal:a.signal});return s.ok?await s.json():null}finally{clearTimeout(r),t?.removeEventListener("abort",n)}}var hi=new Set(["questions","wrong"]),vi=new Set(["questions","wrong","evidence","vocabulary","exam"]),qr="jp-study-intermediate-reader-text-size-v1",Cr="jp-study-intermediate-reader-shadowing-v1";function Mr(e,t){try{return localStorage.getItem(e)??localStorage.getItem(t)}catch{return null}}function yn(e,t,a){if(!e?.translations||!Array.isArray(e.questions))return null;let n=t.flatMap(({study:r,blocks:s})=>s.map((i,l)=>{let y=r?.blocks[l],c=i.speaker?`${i.speaker}：`:"",v=y?[...c?[...y.speakerTokens||[i.speaker],"："]:[],...y.sentences.flatMap(k=>k.tokens)].map(k=>typeof k=="string"?k:{...k,reading:xt(k.reading)}):void 0;return{id:i.id,ja:c+i.text,zh:e.translations[i.id],tokens:v}}));return $t({key:a.key,title:e.title,titleTokens:e.titleTokens,guide:e.guide,paragraphs:n,questions:e.questions.map((r,s)=>({...r,id:`textbook-reading-${s+1}`,evidence:n.findIndex(i=>i.id===r.evidence)}))},a.key)}function ki(e,t){if(e?.version!==1)return null;let a=Array.isArray(e.pages)?e.pages:[e];if(a.length!==t.pages.length)return null;let n=[];for(let[r,s]of t.pages.entries()){let i=a[r],l=Nt(i?.reader,s);if(!l)return null;let y=Yt(i.study,s,l);n.push({...s,blocks:l,study:y})}return{pages:n,activities:e}}function $i(e,t,a,n){let r=d=>e.querySelector(d),s=r("#intermediate-audio-entry"),i=r(".reader-body"),l=r("[data-intermediate-practice]"),y=r(".intermediate-reader-status"),c=r("[data-reader-retry]"),v=r("[data-reader-sign-in]"),k=r("[data-reader-display]"),S=r("[data-reader-display-group]"),m=r("[data-reader-display-settings]"),$=r("[data-reader-theme]"),x=r("[data-lesson-picker]"),_=r("[data-lesson-picker-group]"),te=r("[data-lesson-picker-menu]"),ae=r("[data-reader-translation]"),z=r("[data-reader-furigana]"),I=r("[data-reader-sentences]"),ie=[...e.querySelectorAll("[data-reader-mode]")],B=[...e.querySelectorAll("[data-companion-tab]")],ne=r("[data-intermediate-bilingual]"),oe=r("[data-reader-next-cta]"),p=r("[data-reader-go-practice]"),K=r("[data-dock-play]"),V=r("[data-dock-label]"),M=r("[data-dock-time]"),E=r("[data-dock-track]"),D=r("[data-dock-fill]"),j=r("[data-dock-speed]"),h=r("[data-dock-loop]"),O=r("[data-intermediate-controls]"),L=r(".intermediate-content"),Se=r("[data-reader-smaller]"),se=r("[data-reader-larger]"),fe=Ct(t.key),ee=r("[data-reader-more]"),Ie=[...e.querySelectorAll("[data-jpy5-practice-mode]")],he=window.matchMedia("(min-width: 960px)"),Ne=new AbortController,le=(d,C,Q)=>d?.addEventListener(C,Q,{signal:Ne.signal}),X=!a.local&&!t.publicReader,Te=Vt,Le=[.25,.5,.75,1,1.25,1.5,1.75,2],qe=a.getAccountId(),J,Ce=!1,ye,Me,Re=[],u=new Set,g=!1,w="practice",P,Z,ge,$e,b,A="original",H,ue="questions",ke=0,ce=!1,xe=!1,Ee,Y=Mr(Cr,"jp-study-lesson5-shadowing-v1")!=="off",G=Number(Mr(qr,"jp-study-lesson5-text-size-v1")),be=G>=.95&&G<=1.9?G:1.15,De=fe?$r(e,Ne.signal):null,q=fe?Mt(e,{signal:Ne.signal,initialSize:be,onSizeChange:d=>{be=d}}):null;function F(){return J?.paragraphs?.length?J.paragraphs.map((d,C)=>{let Q=Array.isArray(d.tokens)?d.tokens.map(pe=>typeof pe=="string"?o(pe):`<ruby>${o(pe.text)}<rt>${o(pe.reading)}</rt></ruby>`).join(""):o(d.ja);return`<article class="jpy5-preview-paragraph" data-preview-paragraph="${C}">
        <span class="jpy5-preview-num">${Te[C]||`第 ${C+1} 段`}</span>
        <p lang="ja">${Q}</p>
      </article>`}).join(""):""}function N(){if(fe){for(let d of Ie)d.setAttribute("aria-pressed",String(d.dataset.jpy5PracticeMode===ue));ee&&ee.classList.toggle("is-active",A==="practice")}}function T(d){if(!Number.isFinite(d)||d<0)return"0:00";let C=Math.floor(d/60),Q=Math.floor(d%60).toString().padStart(2,"0");return`${C}:${Q}`}function de(d){if(!d)return;let C=Number.isFinite(d.duration)&&d.duration>0?d.duration:t.recording?.duration||0,Q=Number.isFinite(d.currentTime)?d.currentTime:0,pe=C>0?Math.min(100,Math.max(0,Q/C*100)):0;if(K&&(K.textContent=d.paused?"▶":"⏸"),M&&(M.textContent=`${T(Q)} / ${T(C)}`),D&&(D.style.width=`${pe}%`),E&&E.setAttribute("aria-valuenow",String(Math.round(pe))),j){let je=Number(d.playbackRate||1);Le.includes(je)&&(j.value=String(je))}}function re(){if(!$)return;let d=document.documentElement.dataset.theme==="dark";$.textContent=d?"切換紙張模式":"切換夜間模式"}function Pe(){return t.recording?.url?(Z??(Z=(async()=>{let d=a.local&&await a.getAudio(t,Ne.signal).catch(()=>null);if(Ne.signal.aborted)return null;let C=d?.source,Q=C||t.recording.url,pe=Lr(e,Q,a.local&&!C?"none":"metadata");a.applyRate(s,pe),P=pe;for(let je of["play","pause","ended","timeupdate","loadedmetadata","ratechange"])le(pe,je,()=>de(pe));return de(pe),{audio:pe,matchesRecording:!C||!!d?.matchesRecording}})().catch(()=>null)),Z):null}function ve(d){k?.setAttribute("aria-expanded",String(d)),m&&(m.hidden=!d),d&&re()}function Fe(d){x?.setAttribute("aria-expanded",String(d)),te&&(te.hidden=!d)}function Ye(){J&&(ye?ye.openMode(ue):ye=Et(l,J,{official:!0,embedded:!0,jpy5Pilot:fe,mode:ue,vocabulary:a.getVocabulary(t.key),accountId:qe,furigana:z.getAttribute("aria-pressed")==="true",onOpenSourcePreview:fe?({targetParagraphIndex:d,trigger:C})=>{De?.open({paragraphsHtml:F(),targetParagraphIndex:d,furigana:z.getAttribute("aria-pressed")==="true",trigger:C})}:void 0,onModeChange:d=>{ue=d,N()}}),N())}function We(d){w=d==="bilingual"?"bilingual":"practice",e.dataset.companionTab=w;for(let je of B)je.setAttribute("aria-selected",String(je.dataset.companionTab===w));let C=he.matches,Q=Ce&&!!J&&(C?w==="practice":A==="practice"),pe=Ce&&C&&w==="bilingual";l.hidden=!Q,ne&&(ne.hidden=!pe),Q&&Ye()}function Ve(d){let C=d==="practice"&&!!J,Q=he.matches;A=C?"practice":"original",e.dataset.readerModeState=A,i.hidden=!Ce||!Q&&C,oe&&(oe.hidden=!Ce||!J||Q||C);for(let pe of ie)pe.setAttribute("aria-pressed",String(pe.dataset.readerMode===A));k&&(k.disabled=!Ce),N(),!C&&!Q&&ye?.stop(),C&&!Q&&(Me?.stop(),w="practice"),We(w)}function U(){ae.setAttribute("aria-pressed",String(ce&&!ae.disabled));for(let d of Re){let C=ce||u.has(d.blockId);d.line.hidden=!C,d.peekBtn&&d.peekBtn.setAttribute("aria-pressed",String(C))}}function He(d){ce=d,d||u.clear(),U()}function Oe(){let d=O.getBoundingClientRect().bottom,C=[...i.querySelectorAll(".reader-block > p:not(.reader-translation)")].find(pe=>pe.getBoundingClientRect().bottom>d),Q=C?.getBoundingClientRect().top;if(He(!ce),C){let pe=C.getBoundingClientRect().top-Q;pe&&window.scrollBy({top:pe,behavior:"instant"})}}function Ae(d){if(fe){q?.setSize(be+d,!!d);return}if(be=Math.min(1.9,Math.max(.95,Math.round((be+d)*100)/100)),e.style.setProperty("--intermediate-text-size",`${be}rem`),Se.disabled=be<=.95,se.disabled=be>=1.9,d)try{localStorage.setItem(qr,String(be))}catch{}}function Qe(d){if(ve(!1),q?.closeMenus(),d===A)return;if(fe&&!he.matches){A==="original"&&d==="practice"&&(ke=window.scrollY),Ve(d),d==="original"?window.scrollTo({top:ke,behavior:"instant"}):L.getBoundingClientRect().top<0&&L.scrollIntoView({block:"start"});return}let C=L.getBoundingClientRect().top<O.getBoundingClientRect().bottom-1;Ve(d),C&&L.scrollIntoView({block:"start"})}function it({pages:d,activities:C},Q){let pe=d.flatMap(_e=>_e.blocks);J=yn(C,d,t);let je=d.some(_e=>_e.study)||!!r(".official-reader-title rt");if(je){let _e=d.flatMap(et=>et.study?.blocks||et.blocks);ja(e,{blocks:_e},{toggle:z,signal:Q,onFuriganaChange:et=>{ye?.setFurigana(et),De?.setFurigana(et)}})}else Sa(e,pe);let Ue=[...i.querySelectorAll("[data-block-id]")],Ze=0;for(let _e of d)Ue[Ze].dataset.readingPosition=`p-${_e.page}`,Ze+=_e.blocks.length;if(u.clear(),Re=Ue.flatMap((_e,et)=>{let Ge=_e.dataset.blockId,gt=document.createElement("div");gt.className="reader-block-head";let na=document.createElement("span");na.className="reader-block-badge",na.textContent=Te[et]||`第 ${et+1} 段`;let Ja=document.createElement("div");Ja.className="reader-block-actions",gt.append(na,Ja),_e.prepend(gt);let ka=C?.translations?.[Ge];if(typeof ka!="string"||!ka.trim())return[];let It=document.createElement("button");It.type="button",It.className="paragraph-peek-button",It.textContent="譯",It.setAttribute("aria-pressed","false"),It.setAttribute("aria-label",`顯示或隱藏第 ${et+1} 段繁中翻譯`),le(It,"click",()=>{if(ce){ce=!1;for(let nr of Re)nr.blockId!==Ge&&u.add(nr.blockId)}else u.has(Ge)?u.delete(Ge):u.add(Ge);U()}),Ja.append(It);let ra=document.createElement("p");return ra.className="reader-translation",ra.lang="zh-Hant",ra.textContent=ka,_e.append(ra),[{blockId:Ge,index:et,text:ka,line:ra,peekBtn:It}]}),ne)if(ne.replaceChildren(),Re.length)for(let _e of Re){let et=document.createElement("article");et.className="bilingual-card";let Ge=document.createElement("h3");Ge.textContent=`第 ${Te[_e.index]||_e.index+1} 段翻譯`;let gt=document.createElement("p");gt.lang="zh-Hant",gt.textContent=_e.text,et.append(Ge,gt),ne.append(et)}else{let _e=document.createElement("p");_e.className="bilingual-empty",_e.textContent="本課暫未提供逐段繁體中文翻譯。",ne.append(_e)}Ce=!0;for(let _e of ie)_e.disabled=_e.dataset.readerMode==="practice"&&!J;ae.disabled=!Re.length,z.disabled=!je,Ae(0),He(ce),Ve(H?"practice":A),y.textContent="",c.hidden=!0}async function at(d,C){let Q=t.recording?.paragraphAudio,pe=d.flatMap(Ge=>Ge.blocks),je=d.every(Ge=>Ge.study)&&{blocks:d.flatMap(Ge=>Ge.study.blocks)},Ue=d.flatMap(Ge=>Ge.ranges||[]),[Ze,_e,et]=await Promise.all([Pe(),Q?pn(pe,Q.ranges,Q.textHash).catch(()=>[]):[],Q&&je?vr(Q,je).catch(()=>[]):[]]);C.aborted||!Ze?.matchesRecording||!_e.length&&!et.length&&!Ue.length||(Me=Aa(i,_e.length?_e:Ue,"",a.getRate,et,{sharedAudio:Ze.audio,shouldLoopSentence:()=>g,onActiveChange:Ge=>{if(!V)return;let gt=fe?"課本原聲":"課本原聲 · 點擊句子或播放全文";Ge?Ge.label?V.textContent=`正在朗讀第 ${Te[Ge.index]||Ge.index+1} 段`:V.textContent=`逐句點讀 · 第 ${(Ge.sentenceIndex??0)+1} 句${g?"（重播中）":""}`:V.textContent=gt}}),I.disabled=!et.length,I.setAttribute("aria-pressed",String(Y&&!!et.length)),Me.showSentenceControls(Y,{keepParagraphs:!0}))}function St(){if(ge)return ge;let d=new AbortController;$e=d;let{signal:C}=d,Q=n;return n=void 0,Q&&C.addEventListener("abort",Q.cancel,{once:!0}),y.textContent="正在載入課文…",c.hidden=!0,v.hidden=!0,ge=(async()=>{try{if(X&&!qe){y.textContent=a.signIn?"用你的 Google 帳戶登入即可閱讀全文。":"網站文字版需連線並登入。",v.hidden=!a.signIn;return}let je=!a.local&&t.publicReader?ki(await(Q?.promise||Ir(t.publicReader,C)),t):await a.loadReader?.(t,C);if(C.aborted)return;let Ue=je?.pages?.filter(Ze=>Ze.blocks?.length);if(!Ue?.length){if(X){y.textContent="目前登入嘅帳戶未有本課文字版。";return}throw new Error("Missing reader")}it({pages:Ue,activities:je.activities},C),await at(Ue,C).catch(()=>{})}catch{if(C.aborted)return;y.textContent="暫時未能載入課文，請重試。",c.hidden=!1,ge=void 0}finally{Q&&C.removeEventListener("abort",Q.cancel)}})(),ge}function W(){ve(!1),Fe(!1),q?.closeMenus(),De?.close(),Me?.stop(),s.querySelector("audio")?.pause(),ye?.stop()}function me(){ye?.dispose(),l.replaceChildren(),ye=void 0}function Be(){let d=a.getAccountId();if(d!==qe){if(qe=d,ve(!1),me(),X){$e?.abort(),ge=void 0,Me?.dispose(),Me=void 0,J=void 0,Re=[],Ce=!1,i.replaceChildren();for(let C of[...ie,z,I,ae])C.disabled=!0;I.setAttribute("aria-pressed","false")}Ve(A),e.dataset.view==="reading"&&X&&St()}}le(c,"click",()=>void St()),le(v,"click",async()=>{v.disabled=!0;let d=qe;try{await a.signIn()}catch(C){!Ne.signal.aborted&&d===qe&&(y.textContent=C.message)}finally{v.disabled=!1}});for(let d of ie)le(d,"click",()=>Qe(d.dataset.readerMode));for(let d of Ie)le(d,"click",()=>{ue=d.dataset.jpy5PracticeMode||"questions",ee&&(ee.open=!1),Ye(),he.matches?(N(),l.scrollIntoView({block:"nearest"})):Qe("practice")});for(let d of B)le(d,"click",()=>We(d.dataset.companionTab));if(le(p,"click",()=>Qe("practice")),fe||(le(k,"click",()=>{Fe(!1),ve(m.hidden)}),le(x,"click",()=>{ve(!1),Fe(te.hidden)}),le($,"click",()=>{document.getElementById("theme-toggle")?.click(),re()})),le(ae,"click",Oe),le(he,"change",()=>{Ce&&Ve(A)}),le(K,"click",async()=>{let C=(await Pe())?.audio||P;C&&(Me?.release?.(),C.paused?C.play().catch(()=>{}):C.pause())}),le(j,"change",async()=>{let C=(await Pe())?.audio||P;if(!C)return;let Q=Number(j.value)||1;C.defaultPlaybackRate=Q,C.playbackRate=Q;for(let je of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])je in C&&(C[je]=!0);let pe=s.querySelector(".narration-rate select");pe&&(pe.value=String(Q),pe.dispatchEvent(new Event("change"))),de(C)}),le(h,"click",()=>{g=!g,h.setAttribute("aria-pressed",String(g))}),le(E,"click",async d=>{let Q=(await Pe())?.audio||P;if(!Q)return;Me?.release?.();let pe=Number.isFinite(Q.duration)&&Q.duration>0?Q.duration:t.recording?.duration||0;if(!pe)return;let je=E.getBoundingClientRect(),Ue=Math.min(1,Math.max(0,(d.clientX-je.left)/je.width));Q.currentTime=Ue*pe,de(Q)}),!fe){let d=function(C){m&&!m.hidden&&!S.contains(C.target)&&ve(!1),te&&!te.hidden&&!_.contains(C.target)&&Fe(!1)};le(document,"click",d),le(document,"focusin",d),le(document,"keydown",C=>{C.key==="Escape"&&(m&&!m.hidden?(C.preventDefault(),ve(!1),k.focus({preventScroll:!0})):te&&!te.hidden&&(C.preventDefault(),Fe(!1),x.focus({preventScroll:!0})))}),le(Se,"click",()=>Ae(-.15)),le(se,"click",()=>Ae(.15))}return le(I,"click",()=>{Y=!Y;try{localStorage.setItem(Cr,Y?"on":"off")}catch{}I.setAttribute("aria-pressed",String(Y)),Me?.showSentenceControls(Y,{keepParagraphs:!0})}),{root:e,metadata:t,stop:W,refreshAccount:Be,show(d){let C=e.dataset.view!==d.module;return(C||b!==location.hash)&&(ve(!1),Fe(!1)),C&&(Me?.stop(),ye?.stop()),e.dataset.view=d.module,d.module==="listening"?Pe():(xe||(xe=!0,Ee=a.mountSourceDetails?.(r("[data-intermediate-source]"),t)),Pe(),(C||b!==location.hash)&&(H=(fe?vi:hi).has(d.mode)?d.mode:void 0,H&&(ue=H),He(d.mode==="translation"),Ve(H?"practice":"original")),b=location.hash,St())},updateVocabulary(){let d=a.getVocabulary(t.key);ye?.setVocabulary(d)},dispose(){W(),Ne.abort(),$e?.abort(),n?.cancel(),me(),Me?.dispose(),Ee?.(),La(e)}}}function Rr({local:e,loadReader:t,getAudio:a,applyRate:n,getRate:r,getAccountId:s,signIn:i,mountSourceDetails:l}){let y=document.querySelector("#lesson-view"),c=window.intermediateReaderStartup?.claim(),v,k=!1,S=()=>[],m,$={local:e,loadReader:t,getAudio:a,applyRate:n,getRate:r,getAccountId:s,signIn:i,mountSourceDetails:l,getVocabulary:ae=>S(ae),getReading:ae=>m?.(ae)};function x(ae){let z=vt(ae)&&ot(ae.key);if(v&&v.metadata!==z&&(v.dispose(),v=void 0),c&&c.key!==z?.key&&(c.cancel(),c=void 0),!z){let I=y.querySelector("#intermediate-reader-entry");I&&La(I);return}if(!v){let I=Tr(y,z,ae.module);v=$i(I,z,$,c),c=void 0}return v.show(ae)}function _(){if(k)return;let ae=bt(location.hash),z=vt(ae),I=!!y.querySelector("#intermediate-reader-entry");x(ae),!(!z&&!I)&&(y.classList.toggle("active",!!z),document.querySelector("#courses-view").classList.toggle("active",!z),z||delete document.documentElement.dataset.intermediateFirstPaint)}let te=()=>v?.refreshAccount();return window.addEventListener("jp-study-account-changed",te),window.addEventListener("hashchange",_),window.addEventListener("pagehide",()=>{!k&&!e&&v&&!v.metadata.publicReader?(v.dispose(),v=void 0):v?.stop()}),window.addEventListener("pageshow",ae=>{ae.persisted&&_()}),_(),{get root(){return v?.root||null},get documentTitle(){return v?.root.querySelector("h1")},show:x,stop:()=>v?.stop(),refreshAccount:te,useCourse({vocabulary:ae,getReading:z,loadReader:I}){k=!0,window.removeEventListener("hashchange",_),S=typeof ae=="function"?ae:()=>ae||[],m=z,I&&($.loadReader=I),v?.updateVocabulary()}}}var Hr="jp-study-intermediate-reader-text-size-v1",Br="jp-study-listening-stars-v1:",Or="jp-study-listening-answers-v1:",Ia=[.25,.5,.75,1,1.25,1.5,1.75,2],Pr={池田:"<ruby>池田<rt>いけだ</rt></ruby>",通行人:"<ruby>通行人<rt>つうこうにん</rt></ruby>",課長:"<ruby>課長<rt>かちょう</rt></ruby>",渡辺:"<ruby>渡辺<rt>わたなべ</rt></ruby>",広田:"<ruby>広田<rt>ひろた</rt></ruby>",係員:"<ruby>係員<rt>かかりいん</rt></ruby>",店員:"<ruby>店員<rt>てんいん</rt></ruby>",管理人:"<ruby>管理人<rt>かんりにん</rt></ruby>",山田一郎:"<ruby>山田一郎<rt>やまだいちろう</rt></ruby>",山田友子:"<ruby>山田友子<rt>やまだともこ</rt></ruby>",野村:"<ruby>野村<rt>のむら</rt></ruby>"};function Dr(e,t){return t&&Pr[e]?Pr[e]:o(e)}function mn(e){if(!Array.isArray(e))return null;for(let t of e)if(t&&typeof t=="object"&&t.focusId)return t.focusId;return null}function Fr(e){let t=Ia.includes(Number(e))?Number(e):1;return Ia.map(a=>`<option value="${a}"${Math.abs(a-t)<.01?" selected":""}>${a}×</option>`).join("")}function wi(){try{let e=Number(localStorage.getItem(Hr));return e>=.95&&e<=1.9?e:1.15}catch{return 1.15}}function zr(e){try{localStorage.setItem(Hr,String(e))}catch{}}function _r(e){try{let t=JSON.parse(localStorage.getItem(Br+e)||"[]");return new Set(Array.isArray(t)?t.filter(a=>typeof a=="string"):[])}catch{return new Set}}function qa(e,t){try{localStorage.setItem(Br+e,JSON.stringify([...t]))}catch{}}function Si(e){try{let t=JSON.parse(localStorage.getItem(Or+e)||"{}"),a=new Map;if(t&&typeof t=="object")for(let[n,r]of Object.entries(t))Number.isInteger(r)&&a.set(n,r);return a}catch{return new Map}}function Nr(e,t){try{localStorage.setItem(Or+e,JSON.stringify(Object.fromEntries(t)))}catch{}}function Ca(e){if(!Number.isFinite(e)||e<0)return"0:00";let t=Math.floor(e/60),a=Math.floor(e%60);return`${t}:${String(a).padStart(2,"0")}`}function ca(e,t,a="listening-focus-phrase"){return Array.isArray(e)?e.map(n=>{if(typeof n=="string")return o(n);if(n&&typeof n=="object"&&n.focusId&&Array.isArray(n.tokens)){let r=ca(n.tokens,t,a);return`<button type="button" class="${a}" data-focus-id="${o(n.focusId)}" aria-label="查看重點表現解說">${r}</button>`}return n&&typeof n=="object"&&typeof n.text=="string"?!t||!n.reading?o(n.text):`<ruby>${o(n.text)}<rt>${o(xt(n.reading))}</rt></ruby>`:""}).join(""):""}function Ut(e,t,a){return!Array.isArray(t)||!t.length?o(e):ca(t,a)}function Ma(e,t,a){if(!e)return"";let n=/^y(\d)-intermediate-1-l(\d{2})$/.exec(e);if(!n)return"";let[,r,s]=n;return`<a href="${we(e,"listening")}">${t}<small>第 ${r} 學年 · ${o(a)} · 第 ${Number(s)} 課</small></a>`}function Kr(e,t){if(Ct(t?.metadata?.key))return ji(e,t);let{lesson:a,metadata:n,module:r,assetUrl:s,privateFetch:i,openTools:l,applyRate:y,getRate:c}=t,{key:v,year:k,course:S,lesson:m,previousKey:$,nextKey:x}=n,_=n.listening,te=_?.url||n.recording?.url||"",ae=_?.trackLabel?`課本原聲 · ${_.trackLabel}`:"課本原聲（ttrw.jp）",z=_?.title||`${n.title} · 聆聽`,I=_?.titleTokens||n.titleTokens,ie=new AbortController,B=(W,me,Be)=>W?.addEventListener(me,Be,{signal:ie.signal}),ne=!0,oe=!1,p=!1,K="dialogue",V="part2",M=wi(),E=new Set,D=_r(v),j=new Map,h=null,O=e.ownerDocument.createElement("section");O.id="intermediate-listening-entry",O.className="intermediate-listening-shell",O.dataset.lessonKey=v,O.dataset.view="listening",O.dataset.listeningModeState=K,O.dataset.companionTab=V,O.innerHTML=`<header class="intermediate-header">
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${rt(k,v)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="intermediate-listening-menu">
            <span>第 ${m} 課 · ${o(_?.title||n.title)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="intermediate-listening-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${k} 學年 · ${o(S)}（聽力）</p>
            ${pt.map(W=>`<a href="${we(W.key,"listening")}"${W.key===v?' aria-current="page"':""}>
              <span>第 ${W.lesson} 課 · ${o(W.listening?.title||W.title)}</span>${W.key===v?"<small>目前</small>":""}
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
      ${Object.entries(Xe).map(([W,me])=>`<a href="${we(v,W)}"${W==="listening"?' aria-current="page"':""}>${me}</a>`).join("")}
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
        <p class="intermediate-kicker">第 ${k} 學年 · ${o(S)} · 第 ${m} 課 · 話す・聞く</p>
        <h1 class="official-reader-title" lang="ja" tabindex="-1" data-listening-title>${Ut(z,I,!0)}</h1>
        ${_?.goal?`<p class="listening-goal-line">學習目標：${o(_.goal)}</p>`:""}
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
        ${Ma($,"← 上一課",S)}${Ma(x,"下一課 →",S)}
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
          <span class="dock-label" data-dock-label>${o(ae)}</span>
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
  </div>`,e.replaceChildren(O);let L=W=>O.querySelector(W),Se=L("[data-listening-title]"),se=L("[data-listening-pills]"),fe=L("[data-listening-status]"),ee=L("[data-listening-dialogue]"),Ie=L("[data-listening-next-cta]"),he=L("[data-listening-source-note]"),Ne=L('[data-panel="part2"]'),le=L('[data-panel="focus"]'),X=L('[data-panel="bilingual"]'),Te=L("[data-lesson-picker]"),Le=L("[data-lesson-picker-group]"),qe=L("[data-lesson-picker-menu]"),J=L("[data-reader-display]"),Ce=L("[data-reader-display-group]"),ye=L("[data-reader-display-settings]"),Me=L("[data-reader-theme]"),Re=L("[data-reader-smaller]"),u=L("[data-reader-larger]"),g=L("[data-intermediate-tools]"),w=L("[data-focus-modal]"),P=L("[data-modal-star]"),Z=null,ge=L("#intermediate-listening-audio-dock"),$e=L("[data-dock-play]"),b=L("[data-dock-label]"),A=L("[data-dock-time]"),H=L("[data-dock-track]"),ue=L("[data-dock-fill]"),ke=L("[data-dock-speed]"),ce=L("[data-dock-rewind]"),xe=L("[data-dock-loop]"),Ee=L("[data-audio-status]"),Y=null,G=null,be=null,De=!1;function q(){be!==null&&(clearTimeout(be),be=null)}function F(){ee.querySelectorAll("[data-play-line]").forEach(W=>{let me=G?.kind==="line"&&G.id===W.dataset.playLine;W.setAttribute("aria-pressed",String(me)),W.textContent=me?"⏹":"▶"}),ee.querySelectorAll(".listening-line-card").forEach(W=>{W.classList.toggle("is-playing",G?.kind==="line"&&G.id===W.dataset.lineId)}),ee.querySelectorAll("[data-play-scene]").forEach(W=>{let me=G?.kind==="scene"&&G.id===W.dataset.playScene;W.setAttribute("aria-pressed",String(me)),W.textContent=me?"⏹ 停止":"▶ 播放本段"}),b&&(G?G.kind==="scene"?b.textContent=`正在播放：${G.label}`:b.textContent=`單句跟讀：${G.label}${De?"（重播中）":""}`:b.textContent=ae)}function N(){if(q(),!(!G||!Y)){if(G.pendingSeek!==null){if(Y.readyState>=1){let W=G.pendingSeek;G.pendingSeek=null,G.seekingToTarget=!0,G.startedAt=Date.now();try{Y.currentTime=W}catch{}}be=setTimeout(N,25);return}if(G.seekingToTarget){let W=Y.currentTime>=G.start-1.2&&Y.currentTime<=G.end+.25;if(!Y.seeking&&(W||Date.now()-G.startedAt>1200))G.seekingToTarget=!1,Y.muted=!1;else{be=setTimeout(N,25);return}}if(!Y.seeking&&Y.currentTime>=G.end-.02){if(G.kind==="line"&&De){G.seekingToTarget=!0,G.startedAt=Date.now();try{Y.currentTime=G.start}catch{}be=setTimeout(N,25);return}G=null,Y.pause(),F();return}!Y.paused&&!Y.seeking&&(Y.muted=!1),Y.paused||(be=setTimeout(N,25))}}function T(W,me,Be,d,C){if(!Y||!Number.isFinite(d)||!Number.isFinite(C))return;if(!Y.paused&&G?.kind===W&&G.id===me){G=null,q(),Y.muted=!1,Y.pause(),F();return}q();let Q={kind:W,id:me,label:Be,start:d,end:C,pendingSeek:d,seekingToTarget:!0,startedAt:Date.now()};if(G=Q,Y.muted=!0,Y.readyState>=1)try{Y.currentTime=d,Q.pendingSeek=null}catch{}F(),Y.play().then(()=>{if(G===Q){if(Q.pendingSeek!==null&&Y.readyState>=1){let pe=Q.pendingSeek;Q.pendingSeek=null,Q.seekingToTarget=!0,Q.startedAt=Date.now();try{Y.currentTime=pe}catch{}}N()}}).catch(()=>{G===Q&&(G=null,q(),Y.muted=!1,F())})}function de(){if(!Y)return;let W=!Y.paused&&!Y.ended;$e.textContent=W?"⏸":"▶";let me=Y.currentTime||0,Be=Number.isFinite(Y.duration)?Y.duration:0;A.textContent=`${Ca(me)} / ${Ca(Be)}`;let d=Be>0?Math.min(100,me/Be*100):0;ue.style.width=`${d}%`,H.setAttribute("aria-valuenow",String(Math.round(d)));let C=Y.playbackRate||1;ke&&Ia.includes(Number(C))&&(ke.value=String(C))}if(te){Y=e.ownerDocument.createElement("audio"),Y.preload="metadata",Y.controls=!0,Y.src=te;for(let me of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])me in Y&&(Y[me]=!0);Y.setAttribute("aria-label",ae),L(".intermediate-player").append(Y),c&&y?.(Y),B(Y,"play",de),B(Y,"pause",()=>{de(),G&&G.pendingSeek===null&&!G.seekingToTarget&&(G=null,q(),Y.muted=!1,F())}),B(Y,"ended",()=>{G=null,q(),Y.muted=!1,F(),de()}),B(Y,"timeupdate",()=>{de(),G&&N()});let W=()=>{if(de(),G?.pendingSeek!==null&&G&&Y.readyState>=1){let me=G.pendingSeek;G.pendingSeek=null,G.seekingToTarget=!0,G.startedAt=Date.now();try{Y.currentTime=me}catch{}}};B(Y,"loadedmetadata",W),B(Y,"canplay",W),B(Y,"seeked",()=>{if(G){if(G.pendingSeek!==null){W();return}if(Y.currentTime>=G.start-1.2&&Y.currentTime<=G.end+.25)G.seekingToTarget=!1,Y.muted=!1;else if(Date.now()-G.startedAt<1200)try{Y.currentTime=G.start}catch{}else G.seekingToTarget=!1,Y.muted=!1;N()}}),B(Y,"ratechange",de),B(Y,"playing",()=>{Ee.textContent=""}),B(Y,"error",()=>{Ee.textContent="暫時播唔到原聲，請檢查連線後重試。"}),de()}B($e,"click",()=>{Y&&(G=null,q(),Y.muted=!1,F(),Y.paused?Y.play().catch(()=>{}):Y.pause())}),B(ce,"click",()=>{Y&&(G=null,q(),Y.muted=!1,F(),Y.currentTime=Math.max(0,(Y.currentTime||0)-5),de())}),B(xe,"click",()=>{De=!De,xe.setAttribute("aria-pressed",String(De)),F()}),B(ke,"change",()=>{if(!Y)return;let W=Number(ke.value)||1;Y.defaultPlaybackRate=W,Y.playbackRate=W;try{localStorage.setItem("jp-study-narration-rate-v1",String(W))}catch{}de()}),B(H,"click",W=>{if(!Y||!Number.isFinite(Y.duration)||Y.duration<=0)return;G=null,q(),Y.muted=!1,F();let me=H.getBoundingClientRect(),Be=Math.max(0,Math.min(1,(W.clientX-me.left)/me.width));Y.currentTime=Be*Y.duration,de()});function re(){ee.style.fontSize=`${M}rem`,Re.disabled=M<=.96,u.disabled=M>=1.89}function Pe(){if(!Me)return;let W=document.documentElement.dataset.theme==="dark";Me.textContent=W?"切換日間模式":"切換夜間模式"}re(),Pe(),B(Re,"click",()=>{M=Math.max(.95,Math.round((M-.1)*100)/100),zr(M),re()}),B(u,"click",()=>{M=Math.min(1.9,Math.round((M+.1)*100)/100),zr(M),re()}),B(Me,"click",()=>{let W=document.querySelector("#theme-toggle");W&&W.click(),Pe()}),B(g,"click",()=>l?.()),B(Te,"click",()=>{let W=qe.hidden;qe.hidden=!W,Te.setAttribute("aria-expanded",String(W))}),B(J,"click",()=>{let W=ye.hidden;ye.hidden=!W,J.setAttribute("aria-expanded",String(W))}),B(document,"pointerdown",W=>{!qe.hidden&&!Le.contains(W.target)&&(qe.hidden=!0,Te.setAttribute("aria-expanded","false")),!ye.hidden&&!Ce.contains(W.target)&&(ye.hidden=!0,J.setAttribute("aria-expanded","false"))}),B(document,"keydown",W=>{W.key==="Escape"&&(w.hidden||U(),qe.hidden=!0,Te.setAttribute("aria-expanded","false"),ye.hidden=!0,J.setAttribute("aria-expanded","false"))});function ve(){O.dataset.listeningModeState=K,O.dataset.companionTab=V,O.querySelectorAll("[data-listening-mode]").forEach(W=>{W.setAttribute("aria-pressed",String(W.dataset.listeningMode===K))}),O.querySelectorAll("[data-companion-tab]").forEach(W=>{W.setAttribute("aria-selected",String(W.dataset.companionTab===V))}),Ne.hidden=V!=="part2",le.hidden=V!=="focus",X.hidden=V!=="bilingual"}O.querySelectorAll("[data-listening-mode]").forEach(W=>{B(W,"click",()=>{K=W.dataset.listeningMode,ve(),window.scrollTo({top:0,behavior:"smooth"})})}),O.querySelectorAll("[data-companion-tab]").forEach(W=>{B(W,"click",()=>{V=W.dataset.companionTab,ve()})}),B(L("[data-go-study]"),"click",()=>{K="study",V="part2",ve(),Ne.scrollIntoView({behavior:"smooth",block:"start"})});let Fe=L("[data-toggle-furigana]"),Ye=L("[data-toggle-translation]"),We=L("[data-toggle-blanks]");B(Fe,"click",()=>{ne=!ne,Fe.setAttribute("aria-pressed",String(ne)),Oe(),h?.title&&(Se.innerHTML=Ut(h.title,h.titleTokens,ne))}),B(Ye,"click",()=>{oe=!oe,Ye.setAttribute("aria-pressed",String(oe)),Oe()}),B(We,"click",()=>{p=!p,We.setAttribute("aria-pressed",String(p)),ee.classList.toggle("is-hiding-blanks",p)});function Ve(W){let me=h?.focusExpressions?.find(Be=>Be.id===W);me&&(Z=me.id,L("[data-modal-badge]").textContent=`重點表現 ${me.num}`,L("[data-modal-jp]").textContent=me.jp,L("[data-modal-kana]").textContent=me.kana,L("[data-modal-zh]").textContent=me.zh,L("[data-modal-use]").textContent=me.use,L("[data-modal-point]").textContent=me.point,He(),w.hidden=!1)}function U(){w.hidden=!0,Z=null}function He(){if(!Z)return;let W=D.has(Z);P.textContent=W?"★ 已收藏":"☆ 收藏這句",P.setAttribute("aria-pressed",String(W))}B(L("[data-modal-close]"),"click",U),B(L("[data-modal-done]"),"click",U),B(w,"click",W=>{W.target===w&&U()}),B(P,"click",()=>{Z&&(D.has(Z)?D.delete(Z):D.add(Z),qa(v,D),He(),Qe())});function Oe(){if(!h?.scenes?.length)return;ee.classList.toggle("is-hiding-blanks",p);let W=new Map;for(let me of h.scenes)for(let Be of me.lines)W.has(Be.speaker)||W.set(Be.speaker,W.size%3);ee.innerHTML=h.scenes.map((me,Be)=>`<section class="listening-scene">
      <header class="listening-scene-head">
        <div class="listening-scene-titles">
          <span class="listening-scene-jp" lang="ja">[${o(me.label)}]</span>
          ${me.zhLabel?`<span class="listening-scene-zh">${o(me.zhLabel)}</span>`:""}
        </div>
        ${te&&Number.isFinite(me.start)&&Number.isFinite(me.end)?`<button type="button" class="paragraph-audio-button" data-play-scene="${o(me.id)}" aria-pressed="${G?.kind==="scene"&&G.id===me.id}" aria-label="播放場景 ${Be+1}">▶ 播放本段</button>`:""}
      </header>
      <div class="listening-lines">
        ${me.lines.map(d=>{let C=oe||E.has(d.id),Q=G?.kind==="line"&&G.id===d.id,pe=te&&Number.isFinite(d.start)&&Number.isFinite(d.end),je=mn(d.tokens),Ue=W.get(d.speaker)??0;return`<article class="listening-line-card${Q?" is-playing":""}" data-line-id="${o(d.id)}">
            <div class="listening-line-head">
              <span class="listening-speaker" data-speaker-tone="${Ue}" lang="ja">${Dr(d.speaker,ne)}</span>
              <div class="listening-line-actions">
                ${pe?`<button type="button" class="listening-action-btn listening-line-play" data-play-line="${o(d.id)}" aria-pressed="${Q}" title="只播放這一句" aria-label="播放這一句">${Q?"⏹":"▶"}</button>`:""}
                <button type="button" class="listening-action-btn" data-peek-line="${o(d.id)}" aria-pressed="${C}" title="查看中文翻譯">譯</button>
                ${je?`<button type="button" class="listening-action-btn" data-focus-id="${o(je)}" title="查看重點表現筆記" aria-label="查看重點表現筆記">筆</button>`:""}
              </div>
            </div>
            <div class="listening-utterance" lang="ja">${ca(d.tokens,ne)}</div>
            ${C&&d.zh?`<p class="listening-line-zh">${o(d.zh)}</p>`:""}
          </article>`}).join("")}
      </div>
    </section>`).join("")}B(ee,"click",W=>{let me=W.target.closest("[data-focus-id]");if(me){Ve(me.dataset.focusId);return}let Be=W.target.closest("[data-play-scene]");if(Be){let Q=h?.scenes?.find(pe=>pe.id===Be.dataset.playScene);Q&&T("scene",Q.id,Q.label,Q.start,Q.end);return}let d=W.target.closest("[data-play-line]");if(d){for(let Q of h?.scenes||[]){let pe=Q.lines.find(je=>je.id===d.dataset.playLine);if(pe){T("line",pe.id,`${pe.speaker}`,pe.start,pe.end);return}}return}let C=W.target.closest("[data-peek-line]");if(C){let Q=C.dataset.peekLine;E.has(Q)?E.delete(Q):E.add(Q),Oe()}});function Ae(){if(!h?.part2?.sections?.length){Ne.innerHTML='<p class="course-note">本課暫未加入「聞いてみましょう」互動理解題。</p>';return}let W=h.part2.sections.reduce((Be,d)=>Be+d.questions.length,0),me=h.part2.sections.reduce((Be,d)=>Be+d.questions.filter(C=>j.get(C.id)===C.answer).length,0);Ne.innerHTML=`<div class="listening-part2-head">
      <p class="listening-part2-intro">${o(h.part2.intro||"")}</p>
      <div class="listening-part2-score">
        <span>答對 ${me} / ${W} 題</span>
        ${j.size?'<button type="button" class="listening-reset-btn" data-reset-part2>重新作答</button>':""}
      </div>
    </div>
    ${h.part2.sections.map(Be=>`<section class="listening-quiz-section">
      <h3 class="listening-quiz-heading">${o(Be.title)}</h3>
      ${Be.questions.map(d=>{let C=j.has(d.id)?j.get(d.id):null;return`<article class="listening-quiz-card">
          <p class="listening-quiz-prompt">${o(d.prompt)}</p>
          <div class="listening-quiz-options">
            ${d.options.map((Q,pe)=>{let je="listening-quiz-opt";return C!==null&&(pe===d.answer?je+=" is-correct":pe===C&&(je+=" is-wrong")),`<button type="button" class="${je}" data-quiz-q="${o(d.id)}" data-quiz-opt="${pe}"${C!==null?" disabled":""}>${o(Q)}</button>`}).join("")}
          </div>
          ${C!==null?`<p class="listening-quiz-explain ${C===d.answer?"is-ok":"is-bad"}">
            <strong>${C===d.answer?"✓ 答對了！":"✕ 再看看原對話："}</strong>${o(d.explain)}
          </p>`:""}
        </article>`}).join("")}
    </section>`).join("")}`}B(Ne,"click",W=>{if(W.target.closest("[data-reset-part2]")){j.clear(),Ae();return}let me=W.target.closest("[data-quiz-q]");me&&(j.set(me.dataset.quizQ,Number(me.dataset.quizOpt)),Ae())});function Qe(){let W=h?.focusExpressions||[];if(!W.length){le.innerHTML='<p class="course-note">本課暫未加入重點句子清單。</p>';return}le.innerHTML=`<div class="listening-focus-list">
      ${W.map(me=>{let Be=D.has(me.id);return`<article class="listening-focus-card">
          <div class="listening-focus-card-top">
            <span class="listening-focus-num">${o(me.num)}</span>
            <button type="button" class="listening-star-icon" data-star-id="${o(me.id)}" aria-pressed="${Be}" title="收藏重點句">${Be?"★":"☆"}</button>
          </div>
          <p class="listening-focus-jp" lang="ja">${o(me.jp)}</p>
          <p class="listening-focus-zh">${o(me.zh)}</p>
          <p class="listening-focus-use">${o(me.use)}</p>
          <button type="button" class="listening-focus-more" data-open-focus="${o(me.id)}">查看詳細用法 →</button>
        </article>`}).join("")}
    </div>`}B(le,"click",W=>{let me=W.target.closest("[data-star-id]");if(me){let d=me.dataset.starId;D.has(d)?D.delete(d):D.add(d),qa(v,D),Qe();return}let Be=W.target.closest("[data-open-focus]");Be&&Ve(Be.dataset.openFocus)});function it(){if(!h?.scenes?.length){X.innerHTML='<p class="course-note">本課暫未加入雙語對照。</p>';return}X.innerHTML=h.scenes.map(W=>`<section class="bilingual-block">
      <div class="bilingual-scene-title">[${o(W.label)}] ${W.zhLabel?`· ${o(W.zhLabel)}`:""}</div>
      ${W.lines.map(me=>`<div class="bilingual-pair">
        <p class="bilingual-ja" lang="ja"><strong>${o(me.speaker)}：</strong>${ca(me.tokens,!1)}</p>
        <p class="bilingual-zh">${o(me.zh||"")}</p>
      </div>`).join("")}
    </section>`).join("")}function at(){fe.hidden=!0,se.hidden=!0,ee.hidden=!1,Ie.hidden=!0,ee.innerHTML=`<div class="listening-fallback-card">
      <h2>本課「話す・聞く」腳本整理中</h2>
      <p>目前 <strong>第 5 課（どう行ったらいいでしょうか）</strong> 已完成完整會話、底線重點句解說與「聞いてみましょう」互動理解練習。</p>
      <p>${te?"你仍可使用下方音訊播放器先聆聽本課原聲。":"本課音訊整理中。"}</p>
      <div class="listening-fallback-actions">
        <a class="course-primary" href="${we("y4-intermediate-1-l05","listening")}">前往第 5 課聆聽</a>
        <a class="course-hero-sub" href="${we(v,"reading")}">切換至本課閱讀</a>
      </div>
    </div>`,Ne.innerHTML='<p class="course-note">本課聆聽理解題尚未加入，請先使用下方音訊或切換至第 5 課體驗完整功能。</p>',le.innerHTML='<p class="course-note">本課重點表現尚未加入。</p>',X.innerHTML='<p class="course-note">本課雙語對照尚未加入。</p>'}async function St(){let W=r?.dialogueId||a?.local?.listening?.dialogueId,me=_?.publicListening,Be=null;if(W)try{Be=await(await i(s(W),"application/json")).json()}catch{Be=null}if((!Be||Be.version!==1)&&me&&!ie.signal.aborted)try{let d=await fetch(me,{cache:"no-cache",mode:"cors",credentials:"omit",signal:ie.signal});d.ok&&(Be=await d.json())}catch{Be=null}if(!ie.signal.aborted){if(Be?.version!==1||!Array.isArray(Be.scenes)){at();return}h=Be,fe.hidden=!0,se.hidden=!1,ee.hidden=!1,Ie.hidden=!1,h.title&&(Se.innerHTML=Ut(h.title,h.titleTokens,ne)),h.printedPages?.length&&(he.textContent=`大家的日本語 ${S}，第 ${m} 課「話す・聞く」（印刷第 ${h.printedPages.join("、")} 頁）。原聲（${h.trackLabel||"ttrw.jp"}）由天天日文提供。`),Oe(),Ae(),Qe(),it()}}return ve(),St(),{focusTarget:Se,dispose(){ie.abort(),q(),Y&&(Y.pause(),Y.removeAttribute("src"),Y.load())}}}function ji(e,{lesson:t,metadata:a,module:n,assetUrl:r,privateFetch:s,openTools:i,applyRate:l,getRate:y}){let{key:c,course:v,lesson:k,previousKey:S,nextKey:m}=a,$=a.listening,x=$?.url||a.recording?.url||"",_=$?.trackLabel?`課本原聲 · ${$.trackLabel}`:"課本原聲",te=$?.title||a.title,ae=$?.titleTokens||a.titleTokens,z=new AbortController,I=(N,T,de)=>N?.addEventListener(T,de,{signal:z.signal}),ie=!0,B=!1,ne=!0,oe="dialogue",p=new Set,K=_r(c),V=Si(c),M=null,E=null,D=null,j=e.ownerDocument.createElement("section");j.id="intermediate-listening-entry",j.className="intermediate-listening-shell jpy5-pilot-shell",j.dataset.lessonKey=c,j.dataset.view="listening",j.dataset.jpy5Pilot="true",j.innerHTML=`${Zt(a,"listening")}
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
      <h2 class="jpy5-dialogue-heading" lang="ja" tabindex="-1" data-listening-title style="margin:.22em auto .42em;color:var(--book-ink);font:600 clamp(1.75rem,3.6vw,2.75rem)/1.4 var(--book-ja)">${Ut(te,ae,!0)}</h2>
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
      ${$?.goal?`<p><strong>學習目標：</strong>${o($.goal)}</p>`:""}
      <p data-listening-source-note>大家的日本語 ${o(v)}，第 ${k} 課「話す・聞く」。課本原聲由天天日文提供。</p>
    </details>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${Ma(S,"← 上一課",v)}${Ma(m,"下一課 →",v)}
    </nav>
  </footer>

  <div id="intermediate-listening-audio-dock" class="intermediate-audio-dock jpy5-audio-dock"${x?"":" hidden"}>
    <div class="intermediate-player"></div>
    <div class="audio-dock-bar">
      <button type="button" class="dock-play-btn" data-dock-play aria-label="播放或暫停課本原聲">▶</button>
      <div class="dock-center">
        <div class="dock-meta">
          <span class="dock-label" data-dock-label>${o(_)}</span>
          <span class="dock-time" data-dock-time>0:00 / 0:00</span>
        </div>
        <div class="dock-track" data-dock-track role="slider" tabindex="0" aria-label="音訊進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="dock-fill" data-dock-fill></div>
        </div>
      </div>
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">${Fr(y?y():1)}</select>
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">${xa}<span>句</span></button>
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
  </dialog>`,e.replaceChildren(j);let h=N=>j.querySelector(N),O=h("[data-listening-title]"),L=h("[data-listening-pills]"),Se=h("[data-listening-status]"),se=h("[data-listening-dialogue]"),fe=h('[data-listen-pane="activities"]'),ee=h("[data-listen-activities]"),Ie=h("[data-listen-focus]"),he=h("[data-listen-more]"),Ne=h("[data-listening-source-note]"),le=h("[data-focus-dialog]"),X=h("[data-modal-star]");Mt(j,{signal:z.signal,initialSize:Ht(1.15),onOpenTools:i});let Te=h("[data-dock-play]"),Le=h("[data-dock-label]"),qe=h("[data-dock-time]"),J=h("[data-dock-track]"),Ce=h("[data-dock-fill]"),ye=h("[data-dock-speed]"),Me=h("[data-dock-loop]"),Re=h("[data-audio-status]"),u=null,g=null,w=null,P=!1;function Z(){w!==null&&(clearTimeout(w),w=null)}function ge(){j.querySelectorAll("[data-play-line]").forEach(N=>{let T=g?.kind==="line"&&g.id===N.dataset.playLine;N.setAttribute("aria-pressed",String(T)),N.textContent=N.hasAttribute("data-focus-play")?T?"⏹ 停止":"▶ 聽原句":T?"⏹":"▶"}),se.querySelectorAll(".jpy5-dialogue-card").forEach(N=>{N.classList.toggle("is-playing",g?.kind==="line"&&g.id===N.dataset.lineId)}),se.querySelectorAll("[data-play-scene]").forEach(N=>{let T=g?.kind==="scene"&&g.id===N.dataset.playScene;N.setAttribute("aria-pressed",String(T)),N.textContent=T?"⏹ 停止":"▶ 播放本段"}),Le&&(g?g.kind==="scene"?Le.textContent=`正在播放：${g.label}`:Le.textContent=`單句播放：${g.label}${P?"（重播中）":""}`:Le.textContent=_)}function $e(){if(Z(),!(!g||!u)){if(g.pendingSeek!==null){if(u.readyState>=1){let N=g.pendingSeek;g.pendingSeek=null,g.seekingToTarget=!0,g.startedAt=Date.now();try{u.currentTime=N}catch{}}w=setTimeout($e,25);return}if(g.seekingToTarget){let N=u.currentTime>=g.start-1.2&&u.currentTime<=g.end+.25;if(!u.seeking&&(N||Date.now()-g.startedAt>1200))g.seekingToTarget=!1,u.muted=!1;else{w=setTimeout($e,25);return}}if(!u.seeking&&u.currentTime>=g.end-.02){if(g.kind==="line"&&P){g.seekingToTarget=!0,g.startedAt=Date.now();try{u.currentTime=g.start}catch{}w=setTimeout($e,25);return}g=null,u.pause(),ge();return}!u.paused&&!u.seeking&&(u.muted=!1),u.paused||(w=setTimeout($e,25))}}function b(N,T,de,re,Pe){if(!u||!Number.isFinite(re)||!Number.isFinite(Pe))return;if(!u.paused&&g?.kind===N&&g.id===T){g=null,Z(),u.muted=!1,u.pause(),ge();return}Z();let ve={kind:N,id:T,label:de,start:re,end:Pe,pendingSeek:re,seekingToTarget:!0,startedAt:Date.now()};if(g=ve,u.muted=!0,u.readyState>=1)try{u.currentTime=re,ve.pendingSeek=null}catch{}ge(),u.play().then(()=>{if(g===ve){if(ve.pendingSeek!==null&&u.readyState>=1){let Fe=ve.pendingSeek;ve.pendingSeek=null,ve.seekingToTarget=!0,ve.startedAt=Date.now();try{u.currentTime=Fe}catch{}}$e()}}).catch(()=>{g===ve&&(g=null,Z(),u.muted=!1,ge())})}function A(){if(!u)return;let N=!u.paused&&!u.ended;Te.textContent=N?"⏸":"▶";let T=u.currentTime||0,de=Number.isFinite(u.duration)&&u.duration>0?u.duration:M?.duration||0;qe.textContent=`${Ca(T)} / ${Ca(de)}`;let re=de>0?Math.min(100,T/de*100):0;Ce.style.width=`${re}%`,J.setAttribute("aria-valuenow",String(Math.round(re)));let Pe=u.playbackRate||1;ye&&Ia.includes(Number(Pe))&&(ye.value=String(Pe))}if(x){u=e.ownerDocument.createElement("audio"),u.preload="metadata",u.controls=!0,u.src=x;for(let T of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])T in u&&(u[T]=!0);u.setAttribute("aria-label",_),h(".intermediate-player").append(u),y&&l?.(u),I(u,"play",A),I(u,"pause",()=>{A(),g&&g.pendingSeek===null&&!g.seekingToTarget&&(g=null,Z(),u.muted=!1,ge())}),I(u,"ended",()=>{g=null,Z(),u.muted=!1,ge(),A()}),I(u,"timeupdate",()=>{A(),g&&$e()});let N=()=>{if(A(),g?.pendingSeek!==null&&g&&u.readyState>=1){let T=g.pendingSeek;g.pendingSeek=null,g.seekingToTarget=!0,g.startedAt=Date.now();try{u.currentTime=T}catch{}}};I(u,"loadedmetadata",N),I(u,"canplay",N),I(u,"seeked",()=>{if(g){if(g.pendingSeek!==null){N();return}if(u.currentTime>=g.start-1.2&&u.currentTime<=g.end+.25)g.seekingToTarget=!1,u.muted=!1;else if(Date.now()-g.startedAt<1200)try{u.currentTime=g.start}catch{}else g.seekingToTarget=!1,u.muted=!1;$e()}}),I(u,"ratechange",A),I(u,"playing",()=>{Re.textContent=""}),I(u,"error",()=>{Re.textContent="暫時播唔到原聲，請檢查連線後重試。"}),A()}I(Te,"click",()=>{u&&(g=null,Z(),u.muted=!1,ge(),u.paused?u.play().catch(()=>{}):u.pause())}),I(Me,"click",()=>{P=!P,Me.setAttribute("aria-pressed",String(P)),ge()}),I(ye,"change",()=>{if(!u)return;let N=Number(ye.value)||1;u.defaultPlaybackRate=N,u.playbackRate=N;for(let T of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])T in u&&(u[T]=!0);try{localStorage.setItem("jp-study-narration-rate-v1",String(N))}catch{}A()}),I(J,"click",N=>{if(!u)return;let T=Number.isFinite(u.duration)&&u.duration>0?u.duration:M?.duration||0;if(!T)return;g=null,Z(),u.muted=!1,ge();let de=J.getBoundingClientRect(),re=Math.max(0,Math.min(1,(N.clientX-de.left)/de.width));u.currentTime=re*T,A()});function H(N){oe=["dialogue","activities","focus"].includes(N)?N:"dialogue",j.querySelectorAll("[data-listen-pane]").forEach(T=>{T.hidden=T.dataset.listenPane!==oe}),j.querySelectorAll("[data-listen-tab]").forEach(T=>{T.setAttribute("aria-pressed",String(T.dataset.listenTab===oe))}),he&&(he.classList.toggle("is-active",oe==="focus"),he.open=!1),oe==="activities"?E?.updateActive():E?.closeSheet(!1)}j.querySelectorAll("[data-listen-tab]").forEach(N=>{I(N,"click",()=>H(N.dataset.listenTab))});let ue=h("[data-toggle-furigana]"),ke=h("[data-toggle-translation]"),ce=h("[data-toggle-underlines]");I(ue,"click",()=>{ie=!ie,ue.setAttribute("aria-pressed",String(ie)),be(),M?.title&&(O.innerHTML=Ut(M.title,M.titleTokens,ie))}),I(ke,"click",()=>{B=!B,ke.setAttribute("aria-pressed",String(B)),B||p.clear(),be()}),I(ce,"click",()=>{ne=!ne,ce.setAttribute("aria-pressed",String(ne)),se.classList.toggle("is-hiding-underlines",!ne)});function xe(){if(!D)return;let N=K.has(D);X.textContent=N?"★ 已收藏":"☆ 收藏這句",X.setAttribute("aria-pressed",String(N))}function Ee(N){let T=M?.focusExpressions?.find(de=>de.id===N);T&&(D=T.id,h("[data-modal-badge]").textContent=`重點表現 ${T.num}`,h("[data-modal-jp]").textContent=T.jp,h("[data-modal-kana]").textContent=T.kana,h("[data-modal-zh]").textContent=T.zh,h("[data-modal-use]").textContent=T.use,h("[data-modal-point]").textContent=T.point,xe(),le.open||le.showModal?.())}function Y(){le.open&&le.close(),D=null}I(h("[data-modal-close]"),"click",Y),I(h("[data-modal-done]"),"click",Y),I(le,"click",N=>{N.target===le&&Y()}),I(X,"click",()=>{D&&(K.has(D)?K.delete(D):K.add(D),qa(c,K),xe(),q())});function G(N){for(let T of M?.scenes||[])for(let de of T.lines||[])if(mn(de.tokens)===N)return de;return null}function be(){if(!M?.scenes?.length)return;se.classList.toggle("is-hiding-underlines",!ne);let N=new Map;for(let T of M.scenes)for(let de of T.lines)N.has(de.speaker)||N.set(de.speaker,N.size%3);se.innerHTML=M.scenes.map((T,de)=>`<section class="jpy5-scene-block">
      <header class="jpy5-scene-head">
        <div class="jpy5-scene-title"><span lang="ja">${o(T.label)}</span>${T.zhLabel?` · ${o(T.zhLabel)}`:""}</div>
        ${x&&Number.isFinite(T.start)&&Number.isFinite(T.end)?`<button type="button" class="jpy5-scene-play" data-play-scene="${o(T.id)}" aria-pressed="${g?.kind==="scene"&&g.id===T.id}" aria-label="播放場景 ${de+1}">▶ 播放本段</button>`:""}
      </header>
      <div class="jpy5-dialogue-list">
        ${T.lines.map(re=>{let Pe=B||p.has(re.id),ve=g?.kind==="line"&&g.id===re.id,Fe=x&&Number.isFinite(re.start)&&Number.isFinite(re.end),Ye=mn(re.tokens),We=N.get(re.speaker)??0;return`<article class="jpy5-dialogue-card${ve?" is-playing":""}" data-line-id="${o(re.id)}">
            <div class="jpy5-dialogue-head">
              <span class="jpy5-speaker-badge" data-speaker-tone="${We}" lang="ja">${Dr(re.speaker,ie)}</span>
              <div class="jpy5-line-tools">
                ${Fe?`<button type="button" class="jpy5-line-btn" data-play-line="${o(re.id)}" aria-pressed="${ve}" title="播放這一句" aria-label="播放這一句">${ve?"⏹":"▶"}</button>`:""}
                <button type="button" class="jpy5-line-btn" data-peek-line="${o(re.id)}" aria-pressed="${Pe}" title="查看翻譯">譯</button>
                ${Ye?`<button type="button" class="jpy5-line-btn" data-focus-id="${o(Ye)}" title="表現筆記" aria-label="查看表現筆記">筆</button>`:""}
              </div>
            </div>
            <p class="jpy5-utterance" lang="ja">${ca(re.tokens,ie,"jpy5-focus-phrase")}</p>
            ${Pe&&re.zh?`<p class="jpy5-line-zh">${o(re.zh)}</p>`:""}
          </article>`}).join("")}
      </div>
    </section>`).join("")}I(se,"click",N=>{let T=N.target.closest("[data-focus-id]");if(T){Ee(T.dataset.focusId);return}let de=N.target.closest("[data-play-scene]");if(de){let ve=M?.scenes?.find(Fe=>Fe.id===de.dataset.playScene);ve&&b("scene",ve.id,ve.label,ve.start,ve.end);return}let re=N.target.closest("[data-play-line]");if(re){for(let ve of M?.scenes||[]){let Fe=ve.lines.find(Ye=>Ye.id===re.dataset.playLine);if(Fe){b("line",Fe.id,Fe.speaker,Fe.start,Fe.end);return}}return}let Pe=N.target.closest("[data-peek-line]");if(Pe){let ve=Pe.dataset.peekLine;if(B){B=!1,ke.setAttribute("aria-pressed","false");for(let Fe of M?.scenes||[])for(let Ye of Fe.lines)Ye.id!==ve&&p.add(Ye.id)}else p.has(ve)?p.delete(ve):p.add(ve);be()}});function De(){let N=M?.part2?.sections||[];if(!N.length){ee.innerHTML='<div class="jpy5-empty-card"><p>本課暫未加入課本活動。</p></div>';return}let T=N.reduce((re,Pe)=>re+Pe.questions.length,0),de=N.reduce((re,Pe)=>re+Pe.questions.filter(ve=>V.get(ve.id)===ve.answer).length,0);ee.innerHTML=`<div class="jpy5-activity-banner">
      <p>${o(M.part2.intro||"2. 聞いてみましょう")}</p>
      <div class="jpy5-activity-score">
        <span>答對 ${de} / ${T} 題</span>
        ${V.size?'<button type="button" class="jpy5-secondary-btn" data-reset-activities>重新作答</button>':""}
      </div>
    </div>
    ${N.map(re=>{let Pe=re.id==="content"?"內容理解":re.id==="expression"?"表現理解":re.title;return`<section class="jpy5-activity-section" id="l05-listen-sec-${o(re.id)}" tabindex="-1">
        <h2>2. 聞いてみましょう · ${o(Pe)}</h2>
        ${re.questions.map(ve=>{let Fe=V.has(ve.id)?V.get(ve.id):null,Ye=ve.options.length===2;return`<article class="jpy5-question-card">
            <p class="jpy5-question-prompt">${o(ve.prompt)}</p>
            <div class="jpy5-choice-grid${Ye?" is-binary":""}">
              ${ve.options.map((We,Ve)=>{let U="jpy5-choice-btn";return Fe!==null&&(Ve===ve.answer?U+=" is-correct":Ve===Fe&&(U+=" is-wrong")),`<button type="button" class="${U}" data-quiz-q="${o(ve.id)}" data-quiz-opt="${Ve}"${Fe!==null?" disabled":""}>
                  ${Ye?"":`<span class="jpy5-choice-letter">${String.fromCharCode(65+Ve)}</span>`}
                  <span>${o(We)}</span>
                </button>`}).join("")}
            </div>
            ${Fe!==null?`<div class="jpy5-feedback-box${Fe===ve.answer?"":" is-wrong"}">
              <strong>${Fe===ve.answer?"答對了":"再核對原對話"}：</strong>${o(ve.explain)}
            </div>`:""}
          </article>`}).join("")}
      </section>`}).join("")}`,E?E.updateActive():E=Ea({host:fe,sidebarMount:ee,title:"課本活動目錄",ariaLabel:"課本活動目錄",idPrefix:"l05-listen-toc",signal:z.signal,items:N.map((re,Pe)=>({targetId:`l05-listen-sec-${re.id}`,group:"2. 聞いてみましょう",badge:`${Pe+1}`,label:re.id==="content"?"內容理解":re.id==="expression"?"表現理解":re.title,meta:`${re.questions.length} 題`}))})}I(ee,"click",N=>{if(N.target.closest("[data-reset-activities]")){V.clear(),Nr(c,V),De();return}let T=N.target.closest("[data-quiz-q]");T&&(V.set(T.dataset.quizQ,Number(T.dataset.quizOpt)),Nr(c,V),De())});function q(){let N=M?.focusExpressions||[];if(!N.length){Ie.innerHTML='<div class="jpy5-empty-card"><p>本課暫未加入重點句子。</p></div>';return}Ie.innerHTML=`<div class="jpy5-grammar-main">
      ${N.map(T=>{let de=K.has(T.id),re=G(T.id),Pe=re&&x&&Number.isFinite(re.start)&&Number.isFinite(re.end),ve=re&&g?.kind==="line"&&g.id===re.id;return`<article class="jpy5-note-card">
          <div class="jpy5-note-topline">
            <span class="jpy5-note-num">重點表現 ${o(T.num)}</span>
            <div style="display:flex;gap:6px;align-items:center">
              ${Pe?`<button type="button" class="jpy5-secondary-btn" data-play-line="${o(re.id)}" data-focus-play aria-pressed="${ve}">${ve?"⏹ 停止":"▶ 聽原句"}</button>`:""}
              <button type="button" class="jpy5-secondary-btn" data-star-id="${o(T.id)}" aria-pressed="${de}" aria-label="收藏重點句">${de?"★ 已收藏":"☆ 收藏"}</button>
            </div>
          </div>
          <h2 class="jpy5-note-pattern" lang="ja">${o(T.jp)}</h2>
          <p class="jpy5-note-meaning">${o(T.zh)}</p>
          <div class="jpy5-note-formation"><strong>使用情境</strong>${o(T.use)}</div>
          <p style="margin:0;line-height:1.75;font-size:.92rem">${o(T.point)}</p>
        </article>`}).join("")}
    </div>`}I(Ie,"click",N=>{let T=N.target.closest("[data-star-id]");if(T){let re=T.dataset.starId;K.has(re)?K.delete(re):K.add(re),qa(c,K),q();return}let de=N.target.closest("[data-play-line]");if(de)for(let re of M?.scenes||[]){let Pe=re.lines.find(ve=>ve.id===de.dataset.playLine);if(Pe){b("line",Pe.id,Pe.speaker,Pe.start,Pe.end);return}}});async function F(){let N=n?.dialogueId||t?.local?.listening?.dialogueId,T=$?.publicListening,de=null;if(N)try{de=await(await s(r(N),"application/json")).json()}catch{de=null}if((!de||de.version!==1)&&T&&!z.signal.aborted)try{let re=await fetch(T,{cache:"no-cache",mode:"cors",credentials:"omit",signal:z.signal});re.ok&&(de=await re.json())}catch{de=null}if(!z.signal.aborted){if(de?.version!==1||!Array.isArray(de.scenes)){Se.hidden=!0,L.hidden=!0,se.hidden=!1;let re=j.querySelector('[data-listen-tab="activities"]');re&&(re.hidden=!0),he&&(he.hidden=!0),se.innerHTML=`<article class="jpy5-empty-card">
        <h2 style="margin:0 0 8px;font-size:1.1rem">第 ${k} 課「話す・聞く」腳本整理中</h2>
        <p style="margin:0 0 14px;color:var(--book-muted)">${x?"你可先使用下方播放器聆聽本課課本原聲，或切換至本課閱讀、生字、文法與練習。":"本課音訊整理中。"}</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <a class="jpy5-primary-btn" href="${we(c,"reading")}">前往本課閱讀 →</a>
          <a class="jpy5-secondary-btn" href="${we("y4-intermediate-1-l05","listening")}">查看第 5 課完整聽力範例</a>
        </div>
      </article>`;return}M=de,Se.hidden=!0,L.hidden=!1,se.hidden=!1,M.title&&(O.innerHTML=Ut(M.title,M.titleTokens,ie)),M.printedPages?.length&&(Ne.textContent=`大家的日本語 ${v}，第 ${k} 課「話す・聞く」（印刷第 ${M.printedPages.join("、")} 頁）。原聲（${M.trackLabel||"MP3 18"}）由天天日文提供。`),A(),be(),De(),q()}}return H("dialogue"),F(),{focusTarget:O,dispose(){E?.dispose(),z.abort(),Z(),u&&(u.pause(),u.removeAttribute("src"),u.load())}}}var Vr="jp-study-intermediate-reader-text-size-v1",xi="jp-study-theme";function Ei(){try{let e=Number(localStorage.getItem(Vr));return e>=.95&&e<=1.9?e:1.05}catch{return 1.05}}function Ai(e){try{localStorage.setItem(Vr,String(e))}catch{}}function Ra(e,t,a,n){if(!e)return"";let r=/^y(\d)-intermediate-1-l(\d{2})$/.exec(e);if(!r)return"";let[,s,i]=r;return`<a href="${we(e,n)}">${t}<small>第 ${s} 學年 · ${o(a)} · 第 ${Number(i)} 課</small></a>`}function Gt(e){let t=[...e];for(let a=t.length-1;a>0;a-=1){let n=Math.floor(Math.random()*(a+1));[t[a],t[n]]=[t[n],t[a]]}return t}function Ti(e){if(!e)return"";let t=[];return e.bookmarked&&t.push('<span class="study-badge is-star">★</span>'),e.status==="known"?t.push('<span class="study-badge is-known">已熟</span>'):e.status==="hard"&&t.push('<span class="study-badge is-hard">待溫</span>'),t.join("")}function Zr(e,t){if(Ct(t?.metadata?.key))return Li(e,t);let{lesson:a,metadata:n,type:r,records:s=[],references:i=[],lessonQuestions:l=[],reviewProgress:y={cards:{}},itemId:c=null,openReview:v,openTools:k,savePosition:S,speak:m}=t,{key:$,year:x,course:_,lesson:te,title:ae,previousKey:z,nextKey:I}=n,ie=new AbortController,B=(X,Te,Le)=>X?.addEventListener(Te,Le,{signal:ie.signal}),ne=Ei(),oe=e.ownerDocument.createElement("section");oe.id="intermediate-study-entry",oe.className="intermediate-study-shell",oe.dataset.lessonKey=$,oe.dataset.view=r,oe.style.setProperty("--intermediate-text-size",`${ne}rem`);let p=r==="vocabulary"?`生字表 · ${s.length} 詞`:r==="grammar"?`文法重點 · ${s.length} 項`:"本課綜合練習";oe.innerHTML=`<header class="intermediate-header">
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${rt(x,$)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="intermediate-study-menu">
            <span>第 ${te} 課 · ${o(ae)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="intermediate-study-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${x} 學年 · ${o(_)}</p>
            ${pt.map(X=>`<a href="${we(X.key,r)}"${X.key===$?' aria-current="page"':""}>
              <span>第 ${X.lesson} 課 · ${o(X.title)}</span>${X.key===$?"<small>目前</small>":""}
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
      ${Object.entries(Xe).map(([X,Te])=>`<a href="${we($,X)}"${X===r?' aria-current="page"':""}>${Te}</a>`).join("")}
    </nav>
  </header>

  <div class="intermediate-study-body" data-study-body>
    <div class="intermediate-title-block">
      <p class="intermediate-kicker">第 ${x} 學年 · ${o(_)} · 第 ${te} 課</p>
      <h1 class="official-reader-title" tabindex="-1">${o(p)}</h1>
    </div>
    <div data-study-main></div>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${Ra(z,"← 上一課",_,r)}${Ra(I,"下一課 →",_,r)}
    </nav>
  </div>`,e.replaceChildren(oe);let K=X=>oe.querySelector(X),V=K(".official-reader-title"),M=K("[data-study-main]"),E=K("[data-lesson-picker-group]"),D=K("[data-lesson-picker]"),j=K("[data-lesson-picker-menu]"),h=K("[data-reader-display-group]"),O=K("[data-reader-display]"),L=K("[data-reader-display-settings]"),Se=K("[data-reader-smaller]"),se=K("[data-reader-larger]"),fe=K("[data-reader-theme]"),ee=K("[data-intermediate-tools]");function Ie(){fe.textContent=document.documentElement.dataset.theme==="dark"?"切換米白模式":"切換夜間模式"}function he(X){ne=Math.min(1.6,Math.max(.95,Math.round((ne+X)*100)/100)),oe.style.setProperty("--intermediate-text-size",`${ne}rem`),Se.disabled=ne<=.95,se.disabled=ne>=1.6,X&&Ai(ne)}he(0),Ie(),B(D,"click",()=>{let X=D.getAttribute("aria-expanded")==="true";D.setAttribute("aria-expanded",String(!X)),j.hidden=X,O.setAttribute("aria-expanded","false"),L.hidden=!0}),B(O,"click",()=>{let X=O.getAttribute("aria-expanded")==="true";O.setAttribute("aria-expanded",String(!X)),L.hidden=X,D.setAttribute("aria-expanded","false"),j.hidden=!0}),B(document,"click",X=>{!L.hidden&&!h.contains(X.target)&&(O.setAttribute("aria-expanded","false"),L.hidden=!0),!j.hidden&&!E.contains(X.target)&&(D.setAttribute("aria-expanded","false"),j.hidden=!0)}),B(Se,"click",()=>he(-.1)),B(se,"click",()=>he(.1)),B(fe,"click",()=>{let X=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=X;try{localStorage.setItem(xi,X)}catch{}Ie()}),B(ee,"click",()=>k?.());let Ne=y?.cards||{};if(r==="vocabulary"){let ve=function(U=null){let He=ye.find(Ae=>Ae.id===Me)||ye[0],Oe=s.filter(He.match);if(Re==="wrong"?Oe=Oe.filter(Ae=>J.status[Ae.id]==="wrong"):Re==="right"?Oe=Oe.filter(Ae=>J.status[Ae.id]==="right"):Re==="starred"&&(Oe=Oe.filter(Ae=>J.stars.has(Ae.id))),u=J.shuffled?Gt(Oe):Oe,U){let Ae=u.findIndex(Qe=>Qe.id===U);g=Ae>=0?Ae:0}else g=Math.min(g,Math.max(0,u.length-1));w=!1,Ye(),Fe()},Fe=function(){let U=s.filter(Ae=>J.status[Ae.id]==="right").length,He=s.filter(Ae=>J.status[Ae.id]==="wrong").length,Oe=J.stars.size;de.innerHTML=`<span><strong>${s.length}</strong> 全部詞彙</span>
        <span><strong>${U}</strong> 答對</span>
        <span><strong>${He}</strong> 答錯</span>
        <span><strong>${Oe}</strong> 收藏</span>`,xe.textContent=u.length?`第 ${g+1} / ${u.length} 張 · 答對 ${U} · 答錯 ${He} · 收藏 ${Oe}`:`目前篩選無符合詞彙（共 ${s.length} 詞）`,re.max=String(Math.max(1,u.length)),re.value=u.length?String(g+1):"",Pe.textContent=`/ ${u.length}`},Ye=function(){let U=u[g];if(!U){H.textContent="沒有符合條件的卡片",ue.innerHTML='<p class="vocab-wb-empty">請在「設定」切換回「全部」或其他分類。</p>',ke.hidden=!0,ce.hidden=!0,b.disabled=!0,Ee.setAttribute("aria-pressed","false"),Y.textContent="☆",Fe();return}b.disabled=!1,ce.hidden=!1;let He=J.status[U.id],Oe=He==="right"?" · ✓ 已答對":He==="wrong"?" · ✕ 待重溫":"";H.textContent=`${g+1} / ${u.length}${U.section?` · ${U.section}`:""}${U.category?` · ${U.category}`:""}${Oe}`;let Ae=J.direction==="reverse"&&U.kanji,Qe=Ae?U.kanji:U.kana||U.kanji,it=Ae?U.kana:U.kanji&&U.kanji!==U.kana?U.kanji:"";ue.innerHTML=`<div class="vocab-front-main" lang="ja">${o(Qe)}</div>`,ke.innerHTML=`${it?`<div class="vocab-back-alt" lang="ja">${o(it)}</div>`:""}
        <div class="vocab-back-zh">${o(U.meaningZh||"")}</div>
        ${yt(U)}`,ke.hidden=!w,b.setAttribute("aria-expanded",String(w)),ce.textContent=w?"點擊或按 Space 回到正面":"點擊或按 Space 翻面";let at=J.stars.has(U.id);Ee.setAttribute("aria-pressed",String(at)),Y.textContent=at?"★":"☆",Fe()},We=function(){let U=ye.find(Ae=>Ae.id===P)||ye[0],He=Z.trim().toLowerCase(),Oe=s.filter(Ae=>U.match(Ae)?He?[Ae.kanji,Ae.kana,Ae.meaningZh,Ae.category].some(Qe=>typeof Qe=="string"&&Qe.toLowerCase().includes(He)):!0:!1);if(q.textContent=`顯示 ${Oe.length} / ${s.length} 詞`,!Oe.length){De.innerHTML='<p class="study-empty">找不到符合條件的詞彙。</p>';return}De.innerHTML=Oe.map((Ae,Qe)=>{let it=J.status[Ae.id],at=J.stars.has(Ae.id);return`<div class="vocab-list-item${u[g]?.id===Ae.id?" is-current":""}" id="source-${o(Ae.id)}">
          <button type="button" class="vocab-list-row" data-pick-word="${o(Ae.id)}">
            <span class="vocab-list-num">${Ae.sourceOrder||Qe+1}</span>
            <div class="vocab-list-info">
              <strong class="vocab-list-jp-main" lang="ja">${o(Ae.kanji||Ae.kana)}</strong>
              ${Ae.kanji&&Ae.kana&&Ae.kanji!==Ae.kana?`<span class="vocab-list-kana" lang="ja">${o(Ae.kana)}</span>`:""}
              <span class="vocab-list-zh">${o(Ae.meaningZh||"")}</span>
              <span class="vocab-list-meta">
                ${Ae.category?`<span>${o(Ae.category)}</span>`:""}
                ${Ae.section?`<span>${o(Ae.section)}</span>`:""}
                ${at?'<span class="is-star">★</span>':""}
                ${it==="right"?'<span class="is-ok">✓</span>':it==="wrong"?'<span class="is-err">✕</span>':""}
              </span>
            </div>
          </button>
          <button type="button" class="vocab-wb-speak-btn" data-speak-word="${o(Ae.id)}" aria-label="朗讀 ${o(Ae.kanji||Ae.kana)}" title="朗讀發音">${Te}</button>
        </div>`}).join("")},Ve=function(U){u.length&&(g=(g+U+u.length)%u.length,w=!1,Ye(),be.hidden||We())},X=`jp-study-vocab-wb-v2:${$}`,Te='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>',Le=U=>{if(!U)return;let He=U.kana||U.kanji||"";if(He){if(typeof m=="function"){m(He);return}try{window.speechSynthesis?.cancel();let Oe=new SpeechSynthesisUtterance(He);Oe.lang="ja-JP",window.speechSynthesis?.speak(Oe)}catch{}}},J=(()=>{try{let U=JSON.parse(localStorage.getItem(X)||"{}");return{status:U.status&&typeof U.status=="object"?U.status:{},stars:new Set(Array.isArray(U.stars)?U.stars:[]),direction:U.direction==="normal"?"normal":"reverse",shuffled:!!U.shuffled}}catch{return{status:{},stars:new Set,direction:"reverse",shuffled:!1}}})(),Ce=()=>{try{localStorage.setItem(X,JSON.stringify({status:J.status,stars:[...J.stars],direction:J.direction,shuffled:J.shuffled}))}catch{}},ye=[{id:"all",label:"全部",match:()=>!0},{id:"grammar",label:"文法",match:U=>U.section==="文法・練習"},{id:"speaking",label:"會話",match:U=>U.section==="話す・聞く"},{id:"reading",label:"閱讀",match:U=>U.section==="読む・書く"},{id:"proper",label:"固有名詞",match:U=>U.section==="固有名詞"}].filter(U=>U.id==="all"||s.some(U.match)),Me="all",Re="all",u=[...s],g=0,w=!1,P="all",Z="",ge=oe.querySelector(".intermediate-title-block");ge&&(ge.hidden=!0),M.innerHTML=`<div class="vocab-wb">
      <header class="vocab-wb-heading">
        <div>
          <p class="vocab-wb-kicker">第 ${x} 學年 · ${o(_)} · 第 ${te} 課</p>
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
              ${ye.map(U=>`<option value="${U.id}">${U.id==="all"?"全部分類":o(U.label)}</option>`).join("")}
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
            ${ye.map(U=>{let He=s.filter(U.match).length;return`<button type="button" data-vocab-section="${U.id}" aria-pressed="${U.id==="all"}">${o(U.label)} ${He}</button>`}).join("")}
          </div>
        </fieldset>
        <fieldset class="vocab-setting-field">
          <legend>翻卡方向與次序</legend>
          <div class="vocab-mode-row">
            <div class="vocab-segmented">
              <button type="button" data-vocab-dir="reverse" aria-pressed="${J.direction==="reverse"}">漢字 → 假名・中文</button>
              <button type="button" data-vocab-dir="normal" aria-pressed="${J.direction==="normal"}">假名 → 漢字・中文</button>
            </div>
            <button type="button" class="vocab-wb-btn" data-vocab-shuffle aria-pressed="${J.shuffled}">${J.shuffled?"隨機模式":"循序模式"}</button>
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
    </div>`;let $e=M.querySelector("[data-vocab-card-col]"),b=M.querySelector("[data-vocab-card]"),A=M.querySelector("[data-card-speak]"),H=M.querySelector("[data-card-kicker]"),ue=M.querySelector("[data-card-front]"),ke=M.querySelector("[data-card-back]"),ce=M.querySelector("[data-flip-hint]"),xe=M.querySelector("[data-vocab-progress]"),Ee=M.querySelector('[data-act="star"]'),Y=M.querySelector("[data-star-icon]"),G=M.querySelector("[data-vocab-list-toggle]"),be=M.querySelector("#vocab-wb-list-panel"),De=M.querySelector("[data-vocab-list]"),q=M.querySelector("[data-list-count]"),F=M.querySelector("[data-list-section]"),N=M.querySelector("[data-list-search]"),T=M.querySelector("#vocab-wb-settings"),de=M.querySelector("[data-vocab-summary]"),re=M.querySelector("[data-vocab-jump]"),Pe=M.querySelector("[data-vocab-jump-total]");B(b,"click",()=>{u.length&&(w=!w,Ye())}),B(A,"click",U=>{U.stopPropagation(),Le(u[g])}),M.querySelectorAll("[data-act]").forEach(U=>{B(U,"click",()=>{let He=u[g],Oe=U.dataset.act;if(Oe==="prev")return Ve(-1);if(Oe==="next")return Ve(1);He&&(Oe==="star"?(J.stars.has(He.id)?J.stars.delete(He.id):J.stars.add(He.id),Ce(),Ye(),be.hidden||We()):(Oe==="right"||Oe==="wrong")&&(J.status[He.id]=Oe,Ce(),u.length>1?Ve(1):Ye(),be.hidden||We()))})}),B(document,"keydown",U=>{if(T.open)return;let He=U.target?.tagName;["INPUT","TEXTAREA","SELECT"].includes(He)||(U.code==="Space"?(U.preventDefault(),u.length&&(w=!w,Ye())):U.key==="ArrowLeft"?Ve(-1):U.key==="ArrowRight"&&Ve(1))}),B(G,"click",()=>{let U=be.hidden;be.hidden=!U,$e.hidden=U,G.setAttribute("aria-expanded",String(U)),G.textContent=U?"返回記憶卡":"詞表與搜尋",U&&We()}),B(F,"change",()=>{P=F.value,We()}),B(N,"input",()=>{Z=N.value,We()}),B(De,"click",U=>{let He=U.target.closest("[data-speak-word]");if(He){U.stopPropagation();let it=s.find(at=>at.id===He.dataset.speakWord);it&&Le(it);return}let Oe=U.target.closest("[data-pick-word]");if(!Oe)return;let Ae=Oe.dataset.pickWord,Qe=u.findIndex(it=>it.id===Ae);Qe>=0?(g=Qe,w=!1,Ye()):(Me="all",Re="all",ve(Ae)),be.hidden=!0,$e.hidden=!1,G.setAttribute("aria-expanded","false"),G.textContent="詞表與搜尋"}),B(M.querySelector("[data-vocab-settings-open]"),"click",()=>T.showModal?.()),B(M.querySelector("[data-open-global-deck]"),"click",()=>{S?.(),v?.(a,"vocabulary")}),T.querySelectorAll("[data-vocab-section]").forEach(U=>{B(U,"click",()=>{Me=U.dataset.vocabSection,T.querySelectorAll("[data-vocab-section]").forEach(He=>He.setAttribute("aria-pressed",String(He===U))),ve()})}),T.querySelectorAll("[data-vocab-dir]").forEach(U=>{B(U,"click",()=>{J.direction=U.dataset.vocabDir,Ce(),T.querySelectorAll("[data-vocab-dir]").forEach(He=>He.setAttribute("aria-pressed",String(He===U))),w=!1,Ye()})}),B(T.querySelector("[data-vocab-shuffle]"),"click",U=>{J.shuffled=!J.shuffled,Ce(),U.currentTarget.setAttribute("aria-pressed",String(J.shuffled)),U.currentTarget.textContent=J.shuffled?"隨機模式":"循序模式",ve()}),T.querySelectorAll("[data-vocab-filter]").forEach(U=>{B(U,"click",()=>{Re=U.dataset.vocabFilter,T.querySelectorAll("[data-vocab-filter]").forEach(He=>He.setAttribute("aria-pressed",String(He===U))),ve()})}),B(re,"change",()=>{let U=Number(re.value);Number.isInteger(U)&&U>=1&&U<=u.length&&(g=U-1,w=!1,Ye())}),B(T.querySelector("[data-vocab-reset]"),"click",()=>{J.status={},J.stars.clear(),Ce(),Re="all",T.querySelectorAll("[data-vocab-filter]").forEach(U=>U.setAttribute("aria-pressed",String(U.dataset.vocabFilter==="all"))),ve(),be.hidden||We()}),c?ve(c):ve()}if(r==="grammar"){let qe=function(){let J=s.map((ye,Me)=>{let Re=Ne[`grammar:${ye.id}`]||Ne[ye.id],u=Array.isArray(ye.examples)?ye.examples:[];return`<article class="study-grammar-card" id="source-${o(ye.id)}" tabindex="-1">
          <div class="study-grammar-head">
            <span class="study-grammar-num">文法 ${String(Me+1).padStart(2,"0")}</span>
            <span class="study-badges">${Ti(Re)}</span>
          </div>
          <h2 class="study-grammar-pattern" lang="ja">${o(ye.pattern||ye.title||"")}</h2>
          ${ye.meaningZh?`<p class="study-grammar-meaning">${o(ye.meaningZh)}</p>`:""}
          ${ye.explanationZh?`<p class="study-grammar-explain">${o(ye.explanationZh)}</p>`:""}
          ${u.length?`<div class="study-grammar-examples">
            ${u.map(g=>`<div class="study-example-row">
              <p class="study-ex-ja" lang="ja">${o(g.ja||"")}</p>
              ${g.zh?`<p class="study-ex-zh"${X?" hidden":""}>${o(g.zh)}</p>`:""}
            </div>`).join("")}
          </div>`:""}
          ${u.length?"":yt(ye)}
          <div class="study-card-foot">
            <button type="button" class="study-mini-action" data-material-review="${o(ye.id)}">溫習這張卡 →</button>
          </div>
        </article>`}).join(""),Ce=i.length?`<section class="study-ref-section">
        <h3>學校補充資料</h3>
        ${i.map(ye=>`<article class="study-grammar-card" id="source-${o(ye.id)}" tabindex="-1">
          <h4 lang="ja">${o(ye.title||ye.pattern||"")}</h4>
          ${ye.meaningZh?`<p class="study-grammar-meaning">${o(ye.meaningZh)}</p>`:""}
          ${ye.explanationZh?`<p class="study-grammar-explain">${o(ye.explanationZh)}</p>`:""}
          ${yt(ye)}
        </article>`).join("")}
      </section>`:"";Te.innerHTML=J+Ce},X=!1;M.innerHTML=`<div class="study-toolbar">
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
          ${s.map((J,Ce)=>`<li><button type="button" data-jump-grammar="source-${o(J.id)}">
            <span>${String(Ce+1).padStart(2,"0")}</span>
            <span lang="ja">${o(J.pattern||J.title||"")}</span>
          </button></li>`).join("")}
        </ol>
      </aside>
    </div>`;let Te=M.querySelector("[data-grammar-list]"),Le=M.querySelector("[data-toggle-ex-zh]");B(Le,"click",()=>{X=!X,Le.setAttribute("aria-pressed",String(X)),qe()}),B(M.querySelector("[data-open-deck]"),"click",()=>{S?.(),v?.(a,"grammar")}),M.querySelectorAll("[data-jump-grammar]").forEach(J=>{B(J,"click",()=>{oe.querySelector(`#${CSS.escape(J.dataset.jumpGrammar)}`)?.scrollIntoView({behavior:"smooth",block:"start"})})}),B(Te,"click",J=>{let Ce=J.target.closest("[data-material-review]");Ce&&(S?.(),v?.(a,"grammar",Ce.dataset.materialReview))}),qe()}if(r==="exercises"){let Me=function(g,w=null){Le=g;let P=w||(g==="vocab"?X:g==="grammar"?Te:l),Z=w?w.length:g==="all10"?10:5;qe=Gt(P).slice(0,Math.min(Z,P.length)),J=0,Ce=null,ye=[],u()},u=function(){if(!qe.length){Re.innerHTML='<p class="study-empty">本課暫時沒有可用練習題。</p>';return}if(J>=qe.length){let $e=ye.filter(H=>H.correct).length,b=ye.filter(H=>!H.correct).map(H=>H.q),A=Math.round($e/qe.length*100);Re.innerHTML=`<article class="study-quiz-summary">
          <p class="study-summary-score">${$e} / ${qe.length}</p>
          <h2>${A>=80?"太棒了！掌握得非常穩固":A>=60?"不錯！再重溫錯題就更穩了":"繼續加油！先看看錯題解說"}</h2>
          <p class="study-summary-pct">正確率 ${A}%</p>
          <div class="study-summary-actions">
            ${b.length?`<button type="button" class="course-primary" data-retry-wrong>重做錯題 (${b.length} 題)</button>`:""}
            <button type="button" class="${b.length?"study-pill-btn":"course-primary"}" data-restart-quiz>再來一組新題目</button>
          </div>
          <ol class="study-summary-list">
            ${ye.map((H,ue)=>`<li class="${H.correct?"is-ok":"is-err"}">
              <span>${H.correct?"✓":"✗"} 第 ${ue+1} 題：${o(H.q.prompt)}</span>
              <small>正確答案：${o(H.q.options.find(ke=>ke.id===H.q.answerId)?.text||"")}</small>
            </li>`).join("")}
          </ol>
        </article>`,Re.querySelector("[data-retry-wrong]")?.addEventListener("click",()=>Me(Le,b),{signal:ie.signal}),Re.querySelector("[data-restart-quiz]")?.addEventListener("click",()=>Me(Le),{signal:ie.signal});return}let g=qe[J],w=Ce!==null,P=w&&Ce===g.answerId,Z=Math.round((J+(w?1:0))/qe.length*100),ge=we($,g.module,g.sourceId);Re.innerHTML=`<article class="study-quiz-card">
        <div class="study-quiz-head">
          <span>第 ${J+1} / ${qe.length} 題 · ${Xe[g.module]||"綜合"}</span>
          <span>答對 ${ye.filter($e=>$e.correct).length} 題</span>
        </div>
        <div class="study-quiz-bar"><span style="width:${Z}%"></span></div>
        <h2 class="study-quiz-prompt" lang="ja">${o(g.prompt)}</h2>
        <div class="study-quiz-options">
          ${g.options.map(($e,b)=>{let A="study-quiz-opt";return w&&($e.id===g.answerId?A+=" is-correct":$e.id===Ce&&(A+=" is-wrong")),`<button type="button" class="${A}" data-opt-id="${o($e.id)}" ${w?"disabled":""}>
              <span class="opt-letter">${String.fromCharCode(65+b)}</span>
              <span>${o($e.text)}</span>
            </button>`}).join("")}
        </div>
        ${w?`<div class="study-quiz-feedback ${P?"is-ok":"is-err"}">
          <strong>${P?"✓ 答對了！":`✗ 正確答案：${o(g.options.find($e=>$e.id===g.answerId)?.text||"")}`}</strong>
          ${g.explanationZh?`<p>${o(g.explanationZh)}</p>`:""}
          ${g.example?.ja?`<blockquote><p lang="ja">${o(g.example.ja)}</p><p>${o(g.example.zh||"")}</p></blockquote>`:""}
          <div class="study-feedback-foot">
            <a href="${ge}">回看本課${Xe[g.module]||"教材"}來源 →</a>
            <button type="button" class="course-primary" data-next-q>${J+1===qe.length?"查看練習成績 →":"下一題 →"}</button>
          </div>
        </div>`:""}
      </article>`,Re.querySelectorAll("[data-opt-id]").forEach($e=>{$e.addEventListener("click",()=>{Ce=$e.dataset.optId,ye.push({q:g,answerId:Ce,correct:Ce===g.answerId}),u()},{signal:ie.signal})}),Re.querySelector("[data-next-q]")?.addEventListener("click",()=>{J+=1,Ce=null,u()},{signal:ie.signal})},X=l.filter(g=>g.module==="vocabulary"),Te=l.filter(g=>g.module==="grammar"),Le="quick5",qe=[],J=0,Ce=null,ye=[];M.innerHTML=`<div class="study-quiz-layout">
      <div class="study-quiz-main">
        <div class="study-filter-chips" data-quiz-modes role="group" aria-label="選擇練習模式">
          <button type="button" data-qmode="quick5" aria-pressed="true">⚡ 快速 5 題</button>
          <button type="button" data-qmode="vocab" aria-pressed="false" ${X.length?"":"disabled"}>生字測驗 (${X.length})</button>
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
            <a href="${we($,"reading")}?mode=questions">📖 閱讀理解練習（${o(ae)}）→</a>
            <a href="${we($,"listening")}">🎧 聆聽理解練習（話す・聞く）→</a>
            <button type="button" data-aside-cards>🃏 開啟本課全部閃卡</button>
          </div>
        </div>
      </aside>
    </div>`;let Re=M.querySelector("[data-quiz-stage]");M.querySelectorAll("[data-qmode]").forEach(g=>{B(g,"click",()=>{M.querySelectorAll("[data-qmode]").forEach(w=>w.setAttribute("aria-pressed",String(w===g))),Me(g.dataset.qmode)})}),B(M.querySelector("[data-aside-cards]"),"click",()=>{S?.(),v?.(a,"all")}),Me("quick5")}let le=V;if(c){let X=oe.querySelector(`#source-${CSS.escape(c)}`);X&&(le=X,requestAnimationFrame(()=>X.scrollIntoView({behavior:"smooth",block:"center"})))}return{focusTarget:le,dispose(){ie.abort()}}}function Yr(e){let t=(e.meaningZh||"").trim(),a=Array.isArray(e.notes)?e.notes.filter(c=>typeof c=="string"&&c.trim()):[],n="",r=t,s=t.split("；").map(c=>c.trim()).filter(Boolean);if(s.length>=2&&/(普通形|た形|意向形|禮貌形|格助詞|＋)/.test(s[0]))s.length>=3&&/(普通形|＋)/.test(s[1])?(n=`${s[0]}；${s[1]}`,r=s.slice(2).join("；")):(n=s[0],r=s.slice(1).join("；"));else{let c=/^(移動動詞た形＋ところ|意向形＋とする／しない)，(.+)$/.exec(t);if(c)n=c[1],r=c[2];else{let v=/^(意向形＋とする／しない)：(.+)$/.exec(t);v&&(n=v[1],r=v[2])}}let i=a.filter(c=>c!==n&&c!==t),l=[];for(let c of i)c.includes("初級I第21課")?l.push({text:c,href:we("y2-beginner-1-l21","grammar"),linkLabel:"初級 I 第 21 課"}):c.includes("初級II第32課")&&l.push({text:c,href:we("y3-beginner-2-l32","grammar"),linkLabel:"初級 II 第 32 課"});e.id==="y4-l5-g002"?l.push({text:"同課相關句型：比較「05 …のだろうか」（疑問／委婉詢問）與「07 …だろう・…だろうと思う」（推量）。",anchorId:"source-y4-l5-g007"}):e.id==="y4-l5-g007"?l.push({text:"同課相關句型：比較「02 …んじゃない？」（口語確認想法）與「07 …だろう・…だろうと思う」（推量）。",anchorId:"source-y4-l5-g006"}):e.id==="y4-l5-g006"&&l.push({text:"同課相關句型：比較「02 …んじゃない？」與「05 …のだろうか」。",anchorId:"source-y4-l5-g002"});let y=i.filter(c=>!c.includes("初級I第21課")&&!c.includes("初級II第32課"));return{formation:n,meaning:r||t,notes:y,comparisons:l}}function Li(e,{lesson:t,metadata:a,type:n,records:r=[],grammarRecords:s=[],references:i=[],lessonQuestions:l=[],itemId:y=null,openReview:c,openTools:v,savePosition:k,speak:S}){let{key:m,course:$,lesson:x,title:_,previousKey:te,nextKey:ae}=a,z=new AbortController,I=(D,j,h)=>D?.addEventListener(j,h,{signal:z.signal}),ie=e.ownerDocument.createElement("section");ie.id="intermediate-study-entry",ie.className="intermediate-study-shell jpy5-pilot-shell",ie.dataset.lessonKey=m,ie.dataset.view=n,ie.dataset.jpy5Pilot="true";let B='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>',ne=n==="vocabulary"?"生字":n==="grammar"?"文法":"練習",oe="";n==="vocabulary"?oe=`<nav class="jpy5-secondary-nav" aria-label="生字工具">
      <button type="button" data-vocab-tab="cards" aria-pressed="true">生字卡</button>
      <button type="button" data-vocab-tab="list" aria-pressed="false">詞表與搜尋</button>
    </nav>`:n==="grammar"?oe=`<nav class="jpy5-secondary-nav" aria-label="文法工具">
      <button type="button" data-grammar-tab="notes" aria-pressed="true">文法筆記</button>
      <button type="button" data-grammar-tab="cards" aria-pressed="false">記憶卡</button>
    </nav>`:oe=`<nav class="jpy5-secondary-nav" aria-label="練習工具">
      <button type="button" data-ex-tab="practice" aria-pressed="true">本課練習</button>
      <button type="button" data-ex-tab="quiz" aria-pressed="false">文法測驗</button>
      <button type="button" data-ex-tab="history" aria-pressed="false">測驗紀錄</button>
    </nav>`,ie.innerHTML=`${Zt(a,n)}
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
      ${Ra(te,"← 上一課",$,n)}${Ra(ae,"下一課 →",$,n)}
    </nav>
  </footer>`,e.replaceChildren(ie),Mt(ie,{signal:z.signal,initialSize:Ht(1.15),onOpenTools:v});let p=ie.querySelector("[data-jpy5-study-slot]"),K=ie.querySelector("[data-jpy5-footer-shortcuts]"),V=ie.querySelector("[data-jpy5-source-text]"),M=null;if(n==="vocabulary"){let xe=function(){let q=j.matches,F=he==="list";ie.querySelectorAll("[data-vocab-tab]").forEach(N=>{N.setAttribute("aria-pressed",String(N.dataset.vocabTab===he))}),Le.classList.toggle("is-split-list",q&&F),qe.hidden=!q&&F,Z.hidden=!F,F&&be()},Ee=function(){let q=r.filter(re=>L.status[re.id]==="right").length,F=r.filter(re=>L.status[re.id]==="wrong").length,N=q+F,T=N>0?Math.round(q/N*100):0,de=L.stars.size;g.textContent=`已完成 ${N} / ${r.length} ｜ 正確率 ${T}%`,ue.innerHTML=`<span><strong>${r.length}</strong> 全部詞彙</span>
        <span><strong>${q}</strong> 答對</span>
        <span><strong>${F}</strong> 答錯</span>
        <span><strong>${de}</strong> 收藏</span>`,ke.max=String(Math.max(1,fe.length)),ke.value=fe.length?String(ee+1):"",ce.textContent=`/ ${fe.length}`},Y=function(){let q=fe[ee];if(!q){ye.textContent="沒有符合條件的卡片",Me.innerHTML='<p style="color:var(--book-muted)">請在「設定」切換回「全部」或其他分類。</p>',Re.hidden=!0,u.hidden=!0,J.disabled=!0,Ce.hidden=!0,w.setAttribute("aria-pressed","false"),P.textContent="☆",Ee();return}J.disabled=!1,Ce.hidden=!1,u.hidden=!1;let F=L.status[q.id],N=F==="right"?" · ✓ 已答對":F==="wrong"?" · ✕ 待重溫":"";ye.textContent=`${ee+1} / ${fe.length}${q.section?` · ${q.section}`:""}${q.category?` · ${q.category}`:""}${N}`;let T=L.direction==="reverse"&&q.kanji,de=T?q.kanji:q.kana||q.kanji,re=T?q.kana:q.kanji&&q.kanji!==q.kana?q.kanji:"";Me.innerHTML=`<div class="jpy5-card-front-main" lang="ja">${o(de)}</div>`,Re.innerHTML=`${re?`<div class="jpy5-card-back-kana" lang="ja">${o(re)}</div>`:""}
        <div class="jpy5-card-back-zh">${o(q.meaningZh||"")}</div>
        ${yt(q)}`,Re.hidden=!Ie,J.setAttribute("aria-expanded",String(Ie)),u.textContent=Ie?"點擊或按 Space 回到正面":"點擊或按 Space 翻面";let Pe=L.stars.has(q.id);w.setAttribute("aria-pressed",String(Pe)),P.textContent=Pe?"★":"☆",Ee()},G=function(q=null){let F=Te.find(T=>T.id===Se)||Te[0],N=r.filter(F.match);if(se==="wrong"?N=N.filter(T=>L.status[T.id]==="wrong"):se==="right"?N=N.filter(T=>L.status[T.id]==="right"):se==="starred"&&(N=N.filter(T=>L.stars.has(T.id))),fe=L.shuffled?Gt(N):N,q){let T=fe.findIndex(de=>de.id===q);ee=T>=0?T:0}else ee=Math.min(ee,Math.max(0,fe.length-1));Ie=!1,X(),Y(),Z.hidden||be()},be=function(){let q=Te.find(T=>T.id===le)||Te[0],F=Ne.trim().toLowerCase(),N=r.filter(T=>q.match(T)?F?[T.kanji,T.kana,T.meaningZh,T.category].some(de=>typeof de=="string"&&de.toLowerCase().includes(F)):!0:!1);if($e.textContent=`顯示 ${N.length} / ${r.length}`,!N.length){ge.innerHTML='<p style="padding:18px;margin:0;color:var(--book-muted)">找不到符合條件的詞彙。</p>';return}ge.innerHTML=N.map((T,de)=>{let re=L.status[T.id],Pe=L.stars.has(T.id);return`<div class="jpy5-vocab-row${fe[ee]?.id===T.id?" is-current":""}" id="source-${o(T.id)}">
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
                ${re==="right"?"<span>✓ 已答對</span>":re==="wrong"?"<span>✕ 待重溫</span>":""}
              </span>
            </span>
          </button>
          <button type="button" class="jpy5-row-speak" data-speak-word="${o(T.id)}" aria-label="朗讀 ${o(T.kanji||T.kana)}" title="朗讀發音">${B}</button>
        </div>`}).join("")},De=function(q){fe.length&&(ee=(ee+q+fe.length)%fe.length,Ie=!1,X(),Y(),Z.hidden||be())},D=`jp-study-vocab-wb-v2:${m}`,j=window.matchMedia("(min-width: 960px)");V.textContent=`大家的日本語 ${$}，第 ${x} 課學校詞彙表（共 ${r.length} 詞）。翻卡進度與收藏儲存在本機瀏覽器。`,K.innerHTML='<button type="button" data-open-global-deck>開啟跨課閃卡 →</button>',I(K.querySelector("[data-open-global-deck]"),"click",()=>{k?.(),c?.(t,"vocabulary")});let h=q=>{if(!q)return;let F=q.kana||q.kanji||"";if(F){if(typeof S=="function"){S(F);return}try{window.speechSynthesis?.cancel();let N=new SpeechSynthesisUtterance(F);N.lang="ja-JP",window.speechSynthesis?.speak(N)}catch{}}},L=(()=>{try{let q=JSON.parse(localStorage.getItem(D)||"{}");return{status:q.status&&typeof q.status=="object"?q.status:{},stars:new Set(Array.isArray(q.stars)?q.stars:[]),direction:q.direction==="normal"?"normal":"reverse",shuffled:!!q.shuffled,cardIdx:Number.isInteger(q.cardIdx)?q.cardIdx:0,listQuery:typeof q.listQuery=="string"?q.listQuery:"",listSection:typeof q.listSection=="string"?q.listSection:"all"}}catch{return{status:{},stars:new Set,direction:"reverse",shuffled:!1,cardIdx:0,listQuery:"",listSection:"all"}}})(),Se="all",se="all",fe=[...r],ee=Math.min(Math.max(0,L.cardIdx),Math.max(0,r.length-1)),Ie=!1,he="cards",Ne=L.listQuery,le=L.listSection,X=()=>{try{localStorage.setItem(D,JSON.stringify({status:L.status,stars:[...L.stars],direction:L.direction,shuffled:L.shuffled,cardIdx:ee,listQuery:Ne,listSection:le}))}catch{}},Te=[{id:"all",label:"全部",match:()=>!0},{id:"grammar",label:"文法",match:q=>q.section==="文法・練習"},{id:"speaking",label:"會話",match:q=>q.section==="話す・聞く"},{id:"reading",label:"閱讀",match:q=>q.section==="読む・書く"},{id:"proper",label:"固有名詞",match:q=>q.section==="固有名詞"}].filter(q=>q.id==="all"||r.some(q.match));p.innerHTML=`<main class="jpy5-workbook" data-vocab-wb>
      <section class="jpy5-vocab-layout" aria-label="生字學習">
        <div class="jpy5-vocab-card-col" data-vocab-card-col>
          <div class="jpy5-flashcard-wrap">
            <button type="button" class="jpy5-flashcard" data-vocab-card aria-expanded="false" aria-label="點擊翻面">
              <span class="jpy5-flashcard-kicker" data-card-kicker></span>
              <div data-card-front></div>
              <div class="jpy5-card-back" data-card-back hidden></div>
              <small class="jpy5-card-flip-hint" data-flip-hint>點擊或按 Space 翻面</small>
            </button>
            <button type="button" class="jpy5-card-speak" data-card-speak aria-label="朗讀這個生字" title="朗讀發音">${B}</button>
          </div>

          <div class="jpy5-card-actions" role="group" aria-label="記憶卡操作">
            <button type="button" class="is-primary" data-act="prev" aria-label="上一張"><span aria-hidden="true">←</span><small>上一張</small></button>
            <button type="button" class="is-danger" data-act="wrong" aria-label="答錯"><span aria-hidden="true">✕</span><small>答錯</small></button>
            <button type="button" data-act="star" aria-label="收藏" aria-pressed="false"><span aria-hidden="true" data-star-icon>☆</span><small>收藏</small></button>
            <button type="button" class="is-primary" data-act="right" aria-label="答對"><span aria-hidden="true">✓</span><small>答對</small></button>
            <button type="button" class="is-primary" data-act="next" aria-label="下一張"><span aria-hidden="true">→</span><small>下一張</small></button>
          </div>

          <div class="jpy5-under-actions">
            <button type="button" class="jpy5-settings-btn" data-vocab-settings-open aria-haspopup="dialog" aria-controls="l05-vocab-settings">${gn}<span>設定</span></button>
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
              ${Te.map(q=>`<option value="${q.id}"${le===q.id?" selected":""}>${q.id==="all"?"全部分類":o(q.label)}</option>`).join("")}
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
            ${Te.map(q=>`<button type="button" data-vocab-section="${q.id}" aria-pressed="${q.id==="all"}">${o(q.label)} ${r.filter(q.match).length}</button>`).join("")}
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
    </main>`;let Le=p.querySelector("[data-vocab-wb]"),qe=p.querySelector("[data-vocab-card-col]"),J=p.querySelector("[data-vocab-card]"),Ce=p.querySelector("[data-card-speak]"),ye=p.querySelector("[data-card-kicker]"),Me=p.querySelector("[data-card-front]"),Re=p.querySelector("[data-card-back]"),u=p.querySelector("[data-flip-hint]"),g=p.querySelector("[data-vocab-stats]"),w=p.querySelector('[data-act="star"]'),P=p.querySelector("[data-star-icon]"),Z=p.querySelector("#l05-vocab-list-panel"),ge=p.querySelector("[data-vocab-list]"),$e=p.querySelector("[data-list-count]"),b=p.querySelector("[data-list-search]"),A=p.querySelector("[data-list-section]"),H=p.querySelector("#l05-vocab-settings"),ue=p.querySelector("[data-vocab-summary]"),ke=p.querySelector("[data-vocab-jump]"),ce=p.querySelector("[data-vocab-jump-total]");ie.querySelectorAll("[data-vocab-tab]").forEach(q=>{I(q,"click",()=>{he=q.dataset.vocabTab==="list"?"list":"cards",xe()})}),I(j,"change",xe),I(J,"click",()=>{fe.length&&(Ie=!Ie,Y())}),I(Ce,"click",q=>{q.stopPropagation(),h(fe[ee])}),p.querySelectorAll("[data-act]").forEach(q=>{I(q,"click",()=>{let F=fe[ee],N=q.dataset.act;if(N==="prev")return De(-1);if(N==="next")return De(1);F&&(N==="star"?(L.stars.has(F.id)?L.stars.delete(F.id):L.stars.add(F.id),X(),Y(),Z.hidden||be()):(N==="right"||N==="wrong")&&(L.status[F.id]=N,X(),fe.length>1?De(1):Y(),Z.hidden||be()))})}),I(ie.ownerDocument,"keydown",q=>{if(H.open)return;let F=q.target?.tagName;["INPUT","TEXTAREA","SELECT"].includes(F)||(q.code==="Space"?(q.preventDefault(),fe.length&&(Ie=!Ie,Y())):q.key==="ArrowLeft"?De(-1):q.key==="ArrowRight"&&De(1))}),I(A,"change",()=>{le=A.value,X(),be()}),I(b,"input",()=>{Ne=b.value,X(),be()}),I(ge,"click",q=>{let F=q.target.closest("[data-speak-word]");if(F){q.stopPropagation();let re=r.find(Pe=>Pe.id===F.dataset.speakWord);re&&h(re);return}let N=q.target.closest("[data-pick-word]");if(!N)return;let T=N.dataset.pickWord,de=fe.findIndex(re=>re.id===T);de>=0?(ee=de,Ie=!1,X(),Y()):(Se="all",se="all",G(T)),j.matches?be():(he="cards",xe())}),I(p.querySelector("[data-vocab-settings-open]"),"click",()=>H.showModal?.()),H.querySelectorAll("[data-vocab-section]").forEach(q=>{I(q,"click",()=>{Se=q.dataset.vocabSection,H.querySelectorAll("[data-vocab-section]").forEach(F=>F.setAttribute("aria-pressed",String(F===q))),G()})}),H.querySelectorAll("[data-vocab-dir]").forEach(q=>{I(q,"click",()=>{L.direction=q.dataset.vocabDir,X(),H.querySelectorAll("[data-vocab-dir]").forEach(F=>F.setAttribute("aria-pressed",String(F===q))),Ie=!1,Y()})}),I(H.querySelector("[data-vocab-shuffle]"),"click",q=>{L.shuffled=!L.shuffled,X(),q.currentTarget.setAttribute("aria-pressed",String(L.shuffled)),q.currentTarget.textContent=L.shuffled?"隨機模式":"循序模式",G()}),H.querySelectorAll("[data-vocab-filter]").forEach(q=>{I(q,"click",()=>{se=q.dataset.vocabFilter,H.querySelectorAll("[data-vocab-filter]").forEach(F=>F.setAttribute("aria-pressed",String(F===q))),G()})}),I(ke,"change",()=>{let q=Number(ke.value);Number.isInteger(q)&&q>=1&&q<=fe.length&&(ee=q-1,Ie=!1,X(),Y())}),I(H.querySelector("[data-vocab-reset]"),"click",()=>{L.status={},L.stars.clear(),ee=0,se="all",H.querySelectorAll("[data-vocab-filter]").forEach(q=>q.setAttribute("aria-pressed",String(q.dataset.vocabFilter==="all"))),G()}),G(y||r[ee]?.id),xe()}if(n==="grammar"){let ee=function(){let b=r.map((H,ue)=>{let ke=Array.isArray(H.examples)?H.examples:[],ce=Yr(H);return`<article class="jpy5-note-card" id="source-${o(H.id)}" tabindex="-1">
          <div class="jpy5-note-topline">
            <span class="jpy5-note-num">${String(ue+1).padStart(2,"0")}</span>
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
        ${yt(H)}
      </article>`).join(""):"";se.innerHTML=b+A},P=function(){let b=r.filter(be=>he.status[be.id]==="right").length,A=r.filter(be=>he.status[be.id]==="wrong").length,H=b+A,ue=H>0?Math.round(b/H*100):0;Re.textContent=`已完成 ${H} / ${r.length} ｜ 正確率 ${ue}%`;let ke=le[X];if(!ke){J.textContent="沒有符合條件的句型卡",Ce.innerHTML='<p style="color:var(--book-muted)">請在「設定」切換回「全部」。</p>',ye.hidden=!0,Me.hidden=!0,qe.disabled=!0;return}qe.disabled=!1,Me.hidden=!1;let ce=Yr(ke),xe=Array.isArray(ke.examples)&&ke.examples[0]?ke.examples[0]:null,Ee=he.status[ke.id],Y=Ee==="right"?" · ✓ 已答對":Ee==="wrong"?" · ✕ 待重溫":"";J.textContent=`${X+1} / ${le.length} · ${ke.section||"文法・練習"}${Y}`,he.dir==="ja-zh"?(Ce.innerHTML=`<div class="jpy5-card-front-main is-grammar" lang="ja">${o(ke.pattern||"")}</div>`,ye.innerHTML=`<div class="jpy5-card-back-zh">${o(ce.meaning)}</div>
          ${ce.formation?`<div class="jpy5-note-formation" style="width:100%;text-align:left"><strong>接續</strong>${o(ce.formation)}</div>`:""}
          ${xe?`<div class="jpy5-note-extra" style="width:100%;text-align:left"><p lang="ja" style="margin:0;font-family:var(--book-ja)">${o(xe.ja)}</p>${xe.zh?`<p style="margin:4px 0 0;color:var(--book-muted)">${o(xe.zh)}</p>`:""}</div>`:""}`):(Ce.innerHTML=`<div class="jpy5-card-back-zh">${o(ce.meaning)}</div>`,ye.innerHTML=`<div class="jpy5-card-back-kana" lang="ja">${o(ke.pattern||"")}</div>
          ${ce.formation?`<div class="jpy5-note-formation" style="width:100%;text-align:left"><strong>接續</strong>${o(ce.formation)}</div>`:""}
          ${xe?`<div class="jpy5-note-extra" style="width:100%;text-align:left"><p lang="ja" style="margin:0;font-family:var(--book-ja)">${o(xe.ja)}</p></div>`:""}`),ye.hidden=!Te,qe.setAttribute("aria-expanded",String(Te)),Me.textContent=Te?"點擊或按 Space 回到正面":"點擊或按 Space 翻面";let G=he.stars.has(ke.id);u.setAttribute("aria-pressed",String(G)),g.textContent=G?"★":"☆"},Z=function(){let b=[...r];Ne==="wrong"?b=b.filter(A=>he.status[A.id]==="wrong"):Ne==="right"?b=b.filter(A=>he.status[A.id]==="right"):Ne==="starred"&&(b=b.filter(A=>he.stars.has(A.id))),le=he.shuffled?Gt(b):b,X=Math.min(X,Math.max(0,le.length-1)),Te=!1,Le(),P()},ge=function(b){le.length&&(X=(X+b+le.length)%le.length,Te=!1,Le(),P())},D=`jp-study-grammar-wb-v1:${m}`;V.textContent=`大家的日本語 ${$}，第 ${x} 課學校文法講義（g_2_${String(x).padStart(2,"0")}.pdf，共 ${r.length} 項句型）。`,K.innerHTML=`<a href="${we(m,"exercises")}">開始本課文法測驗 →</a>
      <button type="button" data-open-global-grammar>開啟跨課文法閃卡 →</button>`,I(K.querySelector("[data-open-global-grammar]"),"click",()=>{k?.(),c?.(t,"grammar")});let j="notes",h=!1;p.innerHTML=`<div class="jpy5-dir-layout" data-grammar-pane="notes">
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
        <button type="button" class="jpy5-settings-btn" data-gcard-settings-open aria-haspopup="dialog" aria-controls="l05-grammar-settings">${gn}<span>設定</span></button>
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
    </div>`;let O=p.querySelector('[data-grammar-pane="notes"]'),L=p.querySelector('[data-grammar-pane="cards"]'),Se=p.querySelector("[data-grammar-notes-main]"),se=p.querySelector("[data-grammar-cards-list]"),fe=p.querySelector("[data-toggle-ex-zh]");ee(),M=Ea({host:O,sidebarMount:Se,title:"句型目錄",ariaLabel:"本課句型目錄",idPrefix:"l05-grammar-toc",signal:z.signal,items:r.map((b,A)=>({targetId:`source-${b.id}`,badge:Vt[A]||String(A+1),label:b.pattern||b.title||"",lang:"ja"}))}),I(fe,"click",()=>{h=!h,fe.setAttribute("aria-pressed",String(h)),ee()}),I(se,"click",b=>{let A=b.target.closest("[data-jump-note]");if(!A)return;b.preventDefault(),ie.querySelector(`#${CSS.escape(A.dataset.jumpNote)}`)?.scrollIntoView({behavior:"smooth",block:"start"})});let he=(()=>{try{let b=JSON.parse(localStorage.getItem(D)||"{}");return{status:b.status&&typeof b.status=="object"?b.status:{},stars:new Set(Array.isArray(b.stars)?b.stars:[]),dir:b.dir==="zh-ja"?"zh-ja":"ja-zh",shuffled:!!b.shuffled,idx:Number.isInteger(b.idx)?b.idx:0}}catch{return{status:{},stars:new Set,dir:"ja-zh",shuffled:!1,idx:0}}})(),Ne="all",le=[...r],X=Math.min(Math.max(0,he.idx),Math.max(0,r.length-1)),Te=!1,Le=()=>{try{localStorage.setItem(D,JSON.stringify({status:he.status,stars:[...he.stars],dir:he.dir,shuffled:he.shuffled,idx:X}))}catch{}},qe=p.querySelector("[data-gcard]"),J=p.querySelector("[data-gcard-kicker]"),Ce=p.querySelector("[data-gcard-front]"),ye=p.querySelector("[data-gcard-back]"),Me=p.querySelector("[data-gcard-hint]"),Re=p.querySelector("[data-gcard-stats]"),u=p.querySelector('[data-gact="star"]'),g=p.querySelector("[data-gstar-icon]"),w=p.querySelector("#l05-grammar-settings");I(qe,"click",()=>{le.length&&(Te=!Te,P())}),p.querySelectorAll("[data-gact]").forEach(b=>{I(b,"click",()=>{let A=le[X],H=b.dataset.gact;if(H==="prev")return ge(-1);if(H==="next")return ge(1);A&&(H==="star"?(he.stars.has(A.id)?he.stars.delete(A.id):he.stars.add(A.id),Le(),P()):(H==="right"||H==="wrong")&&(he.status[A.id]=H,Le(),le.length>1?ge(1):P()))})}),I(p.querySelector("[data-gcard-settings-open]"),"click",()=>w.showModal?.()),w.querySelectorAll("[data-gdir]").forEach(b=>{b.setAttribute("aria-pressed",String(b.dataset.gdir===he.dir)),I(b,"click",()=>{he.dir=b.dataset.gdir,w.querySelectorAll("[data-gdir]").forEach(A=>A.setAttribute("aria-pressed",String(A===b))),Te=!1,Le(),P()})});let $e=w.querySelector("[data-gshuffle]");$e.setAttribute("aria-pressed",String(he.shuffled)),$e.textContent=he.shuffled?"隨機模式":"循序模式",I($e,"click",()=>{he.shuffled=!he.shuffled,$e.setAttribute("aria-pressed",String(he.shuffled)),$e.textContent=he.shuffled?"隨機模式":"循序模式",Z()}),w.querySelectorAll("[data-gfilter]").forEach(b=>{I(b,"click",()=>{Ne=b.dataset.gfilter,w.querySelectorAll("[data-gfilter]").forEach(A=>A.setAttribute("aria-pressed",String(A===b))),Z()})}),I(w.querySelector("[data-greset]"),"click",()=>{he.status={},he.stars.clear(),X=0,Ne="all",w.querySelectorAll("[data-gfilter]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.gfilter==="all"))),Z()}),I(ie.ownerDocument,"keydown",b=>{if(j!=="cards"||w.open)return;let A=b.target?.tagName;["INPUT","TEXTAREA","SELECT"].includes(A)||(b.code==="Space"?(b.preventDefault(),le.length&&(Te=!Te,P())):b.key==="ArrowLeft"?ge(-1):b.key==="ArrowRight"&&ge(1))}),ie.querySelectorAll("[data-grammar-tab]").forEach(b=>{I(b,"click",()=>{j=b.dataset.grammarTab==="cards"?"cards":"notes",ie.querySelectorAll("[data-grammar-tab]").forEach(A=>A.setAttribute("aria-pressed",String(A.dataset.grammarTab===j))),O.hidden=j!=="notes",L.hidden=j!=="cards",j==="notes"?M?.updateActive():M?.closeSheet(!1)})}),Z()}if(n==="exercises"){let ee=function(w,P){if(!P.length)return;let Z=se();for(let b of P)b.correct?Z.delete(b.q.id):Z.add(b.q.id);fe(Z);let ge=L(),$e=P.filter(b=>b.correct).length;ge.unshift({id:`${Date.now()}`,at:new Date().toISOString(),label:w,score:$e,total:P.length,items:P.map(b=>({prompt:b.q.prompt,chosen:b.q.options.find(A=>A.id===b.answerId)?.text||"",correctText:b.q.options.find(A=>A.id===b.q.answerId)?.text||"",correct:b.correct}))}),Se(ge)},Te=function(w){Ie=["practice","quiz","history"].includes(w)?w:"practice",ie.querySelectorAll("[data-ex-tab]").forEach(P=>{P.setAttribute("aria-pressed",String(P.dataset.exTab===Ie))}),he.forEach(P=>{P.hidden=P.dataset.exPane!==Ie}),Ie==="history"&&g(),Ie==="quiz"&&!le.hasChildNodes()&&Re()},Le=function(w,{label:P,questions:Z,examMode:ge=!1,onRestart:$e,onRetryWrong:b,onBackToSetup:A}){let H=0,ue=null,ke=[],ce=!1;function xe(){if(!Z.length){w.innerHTML=`<div class="jpy5-empty-card"><p>目前篩選條件下沒有符合的題目。</p>${A?'<button type="button" class="jpy5-secondary-btn" data-back-setup>返回測驗設定</button>':""}</div>`,w.querySelector("[data-back-setup]")?.addEventListener("click",A,{signal:z.signal});return}if(H>=Z.length){ce||(ce=!0,ee(P,ke));let q=ke.filter(T=>T.correct).length,F=ke.filter(T=>!T.correct).map(T=>T.q),N=Math.round(q/Z.length*100);w.innerHTML=`<article class="jpy5-quiz-setup">
            <p style="margin:0;color:var(--book-muted);font-size:.88rem">${o(P)}完成</p>
            <p style="margin:4px 0 6px;color:var(--book-primary);font:750 2.2rem/1.2 var(--book-sans);font-variant-numeric:tabular-nums">${q} / ${Z.length}</p>
            <p style="margin:0 0 16px;color:var(--book-muted);font-size:.9rem">正確率 ${N}%</p>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px">
              ${F.length?`<button type="button" class="jpy5-primary-btn" data-run-wrong>重做錯題（${F.length} 題）</button>`:""}
              <button type="button" class="${F.length?"jpy5-secondary-btn":"jpy5-primary-btn"}" data-run-again>再做一組</button>
              ${A?'<button type="button" class="jpy5-secondary-btn" data-back-setup>調整測驗設定</button>':""}
            </div>
            <div class="jpy5-history-list">
              ${ke.map((T,de)=>{let re=T.q.options.find(ve=>ve.id===T.q.answerId)?.text||"",Pe=T.q.options.find(ve=>ve.id===T.answerId)?.text||"";return`<div class="jpy5-feedback-box${T.correct?"":" is-wrong"}" style="margin:0">
                  <strong>${T.correct?"答對":"答錯"} · 第 ${de+1} 題：</strong><span lang="ja" style="font-family:var(--book-ja)">${o(T.q.prompt)}</span>
                  ${T.correct?"":`<div style="margin-top:4px;color:var(--book-accent)">你的答案：${o(Pe)}</div>`}
                  <div style="margin-top:2px;color:var(--book-muted)">正確答案：${o(re)}</div>
                </div>`}).join("")}
            </div>
          </article>`,w.querySelector("[data-run-wrong]")?.addEventListener("click",()=>b(F),{signal:z.signal}),w.querySelector("[data-run-again]")?.addEventListener("click",()=>$e(),{signal:z.signal}),w.querySelector("[data-back-setup]")?.addEventListener("click",()=>A?.(),{signal:z.signal});return}let Ee=Z[H],Y=ue!==null&&!ge,G=Y&&ue===Ee.answerId,be=Math.round((H+(Y?1:0))/Z.length*100),De=we(m,Ee.module,Ee.sourceId);w.innerHTML=`<article class="jpy5-question-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;color:var(--book-muted);font-size:.85rem">
            <span>第 ${H+1} / ${Z.length} 題 · ${o(P)}</span>
            <div style="display:flex;align-items:center;gap:10px">
              ${ge?"":`<span>答對 ${ke.filter(q=>q.correct).length} 題</span>`}
              ${A?'<button type="button" class="jpy5-secondary-btn" data-back-setup style="min-height:36px;padding:4px 10px;font-size:.8rem">設定</button>':""}
            </div>
          </div>
          <div class="jpy5-progress-bar"><span style="width:${be}%"></span></div>
          <h2 class="jpy5-question-prompt" lang="ja">${o(Ee.prompt)}</h2>
          <div class="jpy5-choice-grid${Ee.options.length===2?" is-binary":""}">
            ${Ee.options.map((q,F)=>{let N="jpy5-choice-btn";return Y&&(q.id===Ee.answerId?N+=" is-correct":q.id===ue&&(N+=" is-wrong")),`<button type="button" class="${N}" data-opt-id="${o(q.id)}"${Y?" disabled":""}>
                ${Ee.options.length===2?"":`<span class="jpy5-choice-letter">${String.fromCharCode(65+F)}</span>`}
                <span>${o(q.text)}</span>
              </button>`}).join("")}
          </div>
          ${Y?`<div class="jpy5-feedback-box${G?"":" is-wrong"}">
            <strong>${G?"答對了":`正確答案：${o(Ee.options.find(q=>q.id===Ee.answerId)?.text||"")}`}</strong>
            ${Ee.explanationZh?`<p style="margin:6px 0 0">${o(Ee.explanationZh)}</p>`:""}
            ${Ee.example?.ja?`<blockquote><p lang="ja" style="margin:0">${o(Ee.example.ja)}</p>${Ee.example.zh?`<p style="margin:2px 0 0">${o(Ee.example.zh)}</p>`:""}</blockquote>`:""}
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:12px">
              <a href="${De}" style="color:var(--book-primary);font-weight:650;font-size:.86rem">回看本課${Xe[Ee.module]||"文法"}來源 →</a>
              <button type="button" class="jpy5-primary-btn" data-next-q>${H+1===Z.length?"查看練習結果":"下一題"}</button>
            </div>
          </div>`:""}
        </article>`,w.querySelectorAll("[data-opt-id]").forEach(q=>{q.addEventListener("click",()=>{ue=q.dataset.optId,ke.push({q:Ee,answerId:ue,correct:ue===Ee.answerId}),ge&&(H+=1,ue=null),xe()},{signal:z.signal})}),w.querySelector("[data-next-q]")?.addEventListener("click",()=>{H+=1,ue=null,xe()},{signal:z.signal}),w.querySelector("[data-back-setup]")?.addEventListener("click",()=>A?.(),{signal:z.signal})}xe()},J=function(w=null){let P=w||Gt(O).slice(0,Math.min(qe,O.length)),Z=w?`錯題重溫（${P.length} 題）`:qe===10?"本課進階 10 題":"本課快速 5 題";Le(Ne,{label:Z,questions:P,examMode:!1,onRestart:()=>J(),onRetryWrong:ge=>J(ge)})},Re=function(){let w=se(),P=h.filter(Z=>w.has(Z.id)).length;le.innerHTML=`<div class="jpy5-quiz-setup">
        <h2>第 ${x} 課文法測驗（共 ${h.length} 題）</h2>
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
            ${[10,20,h.length].filter((Z,ge,$e)=>Z>0&&$e.indexOf(Z)===ge).map(Z=>`<button type="button" class="jpy5-setup-chip" data-qsetup-limit="${Z}" aria-pressed="${ye===Z}">${Z===h.length?`全部 ${Z} 題`:`${Z} 題`}</button>`).join("")}
          </div>
        </div>
        <div class="jpy5-setup-group">
          <span class="jpy5-setup-label">句型範圍</span>
          <div class="jpy5-setup-options">
            <button type="button" class="jpy5-setup-chip" data-qsetup-scope="all" aria-pressed="${Me==="all"}">全部句型（${h.length}）</button>
            ${P?`<button type="button" class="jpy5-setup-chip" data-qsetup-scope="wrong" aria-pressed="${Me==="wrong"}">曾答錯題目（${P}）</button>`:""}
            ${s.map((Z,ge)=>{let $e=h.filter(b=>b.sourceId===Z.id).length;return $e?`<button type="button" class="jpy5-setup-chip" data-qsetup-scope="${o(Z.id)}" aria-pressed="${Me===Z.id}" lang="ja">${Vt[ge]||ge+1} ${o(Z.pattern)}（${$e}）</button>`:""}).join("")}
          </div>
        </div>
        <button type="button" class="jpy5-primary-btn" data-start-full-quiz>開始文法測驗</button>
      </div>`,le.querySelectorAll("[data-qsetup-exam]").forEach(Z=>{Z.addEventListener("click",()=>{Ce=Z.dataset.qsetupExam==="true",Re()},{signal:z.signal})}),le.querySelectorAll("[data-qsetup-limit]").forEach(Z=>{Z.addEventListener("click",()=>{ye=Number(Z.dataset.qsetupLimit)||10,Re()},{signal:z.signal})}),le.querySelectorAll("[data-qsetup-scope]").forEach(Z=>{Z.addEventListener("click",()=>{Me=Z.dataset.qsetupScope,Re()},{signal:z.signal})}),le.querySelector("[data-start-full-quiz]")?.addEventListener("click",()=>u(),{signal:z.signal})},u=function(w=null){let P=[...h];if(w)P=w;else{if(Me==="wrong"){let ge=se();P=P.filter($e=>ge.has($e.id))}else Me!=="all"&&(P=P.filter(ge=>ge.sourceId===Me));P=Gt(P).slice(0,Math.min(ye,P.length))}let Z=Ce?`文法模擬測驗（${P.length} 題）`:`文法測驗（${P.length} 題）`;Le(le,{label:Z,questions:P,examMode:Ce,onRestart:()=>u(),onRetryWrong:ge=>u(ge),onBackToSetup:()=>Re()})},g=function(){let w=L();if(!w.length){X.innerHTML=`<div class="jpy5-empty-card">
          <h2 style="margin:0 0 8px;font-size:1.12rem">暫時未有測驗紀錄</h2>
          <p style="margin:0 0 16px;color:var(--book-muted)">完成「本課練習」或「文法測驗」後，成績與答題明細會自動儲存在這裏。</p>
          <button type="button" class="jpy5-primary-btn" data-go-quiz>前往文法測驗</button>
        </div>`,X.querySelector("[data-go-quiz]")?.addEventListener("click",()=>Te("quiz"),{signal:z.signal});return}X.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;color:var(--book-muted);font-size:.85rem">
        <span>共 ${w.length} 次測驗紀錄</span>
        <button type="button" class="jpy5-secondary-btn" data-clear-history style="color:var(--book-accent)">清除紀錄</button>
      </div>
      <div class="jpy5-history-list">
        ${w.map(P=>{let Z=P.total>0?Math.round(P.score/P.total*100):0,ge=new Date(P.at).toLocaleString("zh-HK",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"});return`<article class="jpy5-history-card">
            <div class="jpy5-history-head">
              <div>
                <span class="jpy5-history-score">${P.score} / ${P.total}</span>
                <span class="jpy5-history-meta" style="margin-left:8px">${Z}% · ${o(P.label)}</span>
              </div>
              <span class="jpy5-history-meta">${o(ge)}</span>
            </div>
            ${Array.isArray(P.items)&&P.items.length?`<details>
              <summary>查看題目明細（${P.items.length} 題）</summary>
              <div style="display:grid;gap:6px;margin-top:8px;font-size:.86rem">
                ${P.items.map(($e,b)=>`<div>
                  <strong>${$e.correct?"✓":"✕"} ${b+1}.</strong> <span lang="ja" style="font-family:var(--book-ja)">${o($e.prompt)}</span>
                  <div style="color:var(--book-muted)">${$e.correct?`答案：${o($e.correctText)}`:`你的答案：${o($e.chosen)} ｜ 正確：${o($e.correctText)}`}</div>
                </div>`).join("")}
              </div>
            </details>`:""}
          </article>`}).join("")}
      </div>`,X.querySelector("[data-clear-history]")?.addEventListener("click",()=>{try{localStorage.removeItem(D)}catch{}g()},{signal:z.signal})},D=`jp-study-quiz-history-v1:${m}`,j=`jp-study-quiz-wrong-v1:${m}`,h=l.filter(w=>w.module==="grammar"),O=h.length?h:l;V.textContent=`依據第 ${x} 課學校文法與例句編製（共 ${h.length} 道文法題；本課生字測驗題庫建立前暫不顯示）。`,K.innerHTML=`<a href="${we(m,"reading")}?mode=questions">閱讀課後練習（${o(_)}）→</a>
      <a href="${we(m,"listening")}">聽力課本活動（話す・聞く）→</a>
      <button type="button" data-footer-all-cards>開啟跨課閃卡 →</button>`,I(K.querySelector("[data-footer-all-cards]"),"click",()=>{k?.(),c?.(t,"all")});let L=()=>{try{let w=JSON.parse(localStorage.getItem(D)||"[]");return Array.isArray(w)?w:[]}catch{return[]}},Se=w=>{try{localStorage.setItem(D,JSON.stringify(w.slice(0,30)))}catch{}},se=()=>{try{let w=JSON.parse(localStorage.getItem(j)||"[]");return new Set(Array.isArray(w)?w:[])}catch{return new Set}},fe=w=>{try{localStorage.setItem(j,JSON.stringify([...w]))}catch{}};p.innerHTML=`<main class="jpy5-workbook">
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
    </main>`;let Ie="practice",he=[...p.querySelectorAll("[data-ex-pane]")],Ne=p.querySelector("[data-quick-stage]"),le=p.querySelector("[data-full-quiz-stage]"),X=p.querySelector("[data-history-stage]");ie.querySelectorAll("[data-ex-tab]").forEach(w=>{I(w,"click",()=>Te(w.dataset.exTab))});let qe=5;p.querySelectorAll("[data-quick-count]").forEach(w=>{I(w,"click",()=>{qe=Number(w.dataset.quickCount)||5,p.querySelectorAll("[data-quick-count]").forEach(P=>P.setAttribute("aria-pressed",String(P===w))),J()})}),J();let Ce=!1,ye=10,Me="all"}let E=ie.querySelector("h1");if(y){let D=ie.querySelector(`#source-${CSS.escape(y)}`);D&&(E=D,requestAnimationFrame(()=>D.scrollIntoView({behavior:"smooth",block:"center"})))}return{focusTarget:E,dispose(){M?.dispose(),z.abort()}}}var Xr="jp-study-y13-vocab-view-v1",Ii=Object.freeze({"y3-intermediate-1-l01":"畳","y3-intermediate-1-l02":"外来語","y3-intermediate-1-l03":"時間よ、止まれ！","y3-intermediate-1-l04":"電話嫌い"}),Ur='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',ua=e=>!!(e&&e.schoolYear>=1&&e.schoolYear<=3),At=e=>!!e?.book?.startsWith("中級");function hn(e){return e&&(Ii[e.key]||ot(e.key)?.title)||""}function kn(e,t){if(!e)return"";let a=hn(e),n=`${e.book} 第 ${e.lesson} 課${a?`・${a}`:""}`;return t&&e.schoolYear!==t.schoolYear?`第 ${e.schoolYear} 學年 · ${n}`:n}function qi(e){return At(e)?Object.entries(Xe):[["vocabulary","生字"],["grammar","文法"],["listening","會話"],["exercises","練習"]]}function Ci(){try{let e=localStorage.getItem(Xr);if(e==="cards"||e==="list")return e}catch{}return"list"}function Mi(e){try{localStorage.setItem(Xr,e)}catch{}}function Jt(e){return String(e||"").replace(/[\s\u3000・、。,.()（）「」『』\[\]]/g,"").trim()}function Gr(e){let t=String(e||"").trim(),a=t.match(/^[｛{][^｝}]+[｝}]\s*[＋+]\s*(.+?)[。．]?$/);if(a&&a[1]){let n=a[1].trim();if(n.length>=1&&n.length<=18)return{shortTitle:/^[～〜…・]/.test(n)?n:`～${n}`,formation:t}}return{shortTitle:t,formation:""}}function Jr(e,t){let a=String(e||"").trim(),n=String(t||"").trim();if(!a)return{lead:n,detail:""};if(!n)return{lead:a,detail:""};let r=Jt(a),s=Jt(n);return s===r||s.startsWith(r)?{lead:n,detail:""}:r.startsWith(s)?{lead:a,detail:""}:{lead:a,detail:n}}function Wr(e){if(Array.isArray(e.subpatterns)&&e.subpatterns.length)for(let t of e.subpatterns){if(Array.isArray(t.examples)&&t.examples.length)return{example:t.examples[0],fromSubpattern:!0};if(Array.isArray(t.children)){for(let a of t.children)if(Array.isArray(a.examples)&&a.examples.length)return{example:a.examples[0],fromSubpattern:!0}}}return Array.isArray(e.examples)&&e.examples.length?{example:e.examples[0],fromSubpattern:!1}:null}function da(e,t=!1){if(!e)return"";if(typeof e=="string")return`<div class="y13-example"><p class="y13-example-ja" lang="ja">${o(e)}</p></div>`;let a=e.ja||e.text||"",n=e.zh||e.meaningZh||"";return`<div class="y13-example">
    ${a?`<p class="y13-example-ja" lang="ja">${o(a)}</p>`:""}
    ${n?`<p class="y13-example-zh"${t?" hidden":""}>${o(n)}</p>`:""}
  </div>`}function vn(e){return e?typeof e=="string"?`<div class="y13-note-box"><p>${o(e)}</p></div>`:Array.isArray(e)&&e.length?`<div class="y13-note-box"><ul>${e.map(t=>`<li>${typeof t=="string"?o(t):ct(t)}</li>`).join("")}</ul></div>`:typeof e=="object"?`<div class="y13-note-box">${ct(e)}</div>`:"":""}function es(e,{depth:t=0,openByDefault:a=!1,hideZh:n=!1}={}){let r=[];e.number&&r.push(e.number),e.pattern?r.push(e.pattern):e.title&&r.push(e.title);let s=r.join(" ").trim()||"用法細項",i=Array.isArray(e.examples)?e.examples:[],l=Array.isArray(e.children)?e.children:[],y=l.length>0,c=i.length,v=`
    ${e.explanationZh?`<p class="y13-sub-explain">${o(e.explanationZh)}</p>`:""}
    ${e.meaningZh&&e.meaningZh!==e.explanationZh?`<p class="y13-sub-explain">${o(e.meaningZh)}</p>`:""}
    ${e.notes?vn(e.notes):""}
    ${e.table?`<div class="y13-sub-extra">${ct(e.table)}</div>`:""}
    ${i.length?`<div class="y13-example-list">${i.map(k=>da(k,n)).join("")}</div>`:""}
    ${y?`<div class="y13-sub-children">${l.map(k=>es(k,{depth:t+1,openByDefault:!0,hideZh:n})).join("")}</div>`:""}
  `;return t>0?`<div class="y13-child-group">
      <h4 class="y13-child-title" lang="ja">${o(s)}</h4>
      ${v}
    </div>`:`<details class="y13-subpattern"${a?" open":""}>
    <summary>
      <span class="y13-sub-heading" lang="ja">${o(s)}</span>
      ${c?`<span class="y13-sub-count">${c} 例句</span>`:y?`<span class="y13-sub-count">${l.length} 細項</span>`:""}
    </summary>
    <div class="y13-sub-body">${v}</div>
  </details>`}function $n(e,t,a,{title:n}={}){let r=(t||[]).filter(c=>c.schoolYear===e.schoolYear),s=[...new Set(r.map(c=>c.book))],i=n||hn(e),l=qi(e),y=c=>a==="reading"&&!At(c)?"listening":a;return`<header class="y13-study-header" data-y13-header>
    <div class="y13-header-top">
      <a class="y13-back-course" href="${rt(e.schoolYear,e.key)}">← 課程</a>
      <details class="y13-lesson-picker" data-jpy5-disclosure>
        <summary aria-label="第 ${e.schoolYear} 學年 ${o(e.book)} 第 ${e.lesson} 課，切換課次">
          <span class="y13-picker-text">
            <span class="y13-picker-meta">第 ${e.schoolYear} 學年 · ${o(e.book)}</span>
            <span class="y13-picker-lesson">第 ${e.lesson} 課${i?`<span lang="ja">・${o(i)}</span>`:""}</span>
          </span>
        </summary>
        <nav class="jpy5-popover y13-lesson-menu" aria-label="切換課次">
          <a class="jpy5-hub-link" href="${rt(e.schoolYear,e.key)}">第 ${e.schoolYear} 學年課程目錄</a>
          ${s.map(c=>{let v=r.filter(k=>k.book===c);return`<p class="y13-menu-book">${o(c)}</p>
              ${v.map(k=>{let S=hn(k);return`<a href="${we(k.key,y(k))}"${k.key===e.key?' aria-current="page"':""}>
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
              <a href="${rt(e.schoolYear,e.key)}">課程</a>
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
  </header>`}function wn(e,{signal:t,onOpenTools:a,onSizeChange:n}={}){return Mt(e,{signal:t,initialSize:Ht(1.15),onOpenTools:a,onSizeChange:n})}function Pa(e,t,a,n){let r=(s,i)=>{if(!s)return"";let l=n==="reading"&&!At(s)?"listening":n;return`<a class="y13-neighbour-link" href="${we(s.key,l)}">
      <span class="y13-neighbour-dir">${i}</span>
      <span class="y13-neighbour-title">${o(kn(s,e))}</span>
    </a>`};return!t&&!a?"":`<nav class="y13-neighbours" aria-label="按教材次序轉課">
    ${r(t,"← 上一課")}
    ${r(a,"下一課 →")}
  </nav>`}function Qr(e,t){let a=[...new Set(e.map(i=>i.source?.filename).filter(Boolean))],n=[...new Set(e.map(i=>i.source?.page).filter(i=>i!=null&&i!==""))],r=t?ia(t):"unverified",s=t?$a(t):"未核對";return!a.length&&!t?.evidence?"":`<details class="y13-source-disclosure">
    <summary>資料來源與核對狀態</summary>
    <div class="y13-source-body">
      <p><span class="y13-status-pill status-${r}">${o(s)}</span></p>
      ${a.length?`<p>教材檔案：${o(a.join("、"))}${n.length?`（第 ${o(n.join(", "))} 頁）`:""}</p>`:""}
      ${t?.evidence?`<p>${o(t.evidence)}</p>`:""}
    </div>
  </details>`}function Sn(e,{lesson:t,catalog:a,previousLesson:n,nextLesson:r,type:s,records:i=[],references:l=[],itemId:y=null,openReview:c,openTools:v,savePosition:k,speak:S,startLessonExercises:m,mountListening:$}){let x=new AbortController,{signal:_}=x,te=t.modules[s],ae=e.ownerDocument.createElement("section");ae.id="y13-study-entry",ae.tabIndex=-1,ae.dataset.y13Study="true",ae.dataset.lessonKey=t.key,ae.dataset.module=s,ae.innerHTML=`${$n(t,a,s)}
    <div class="y13-main">
      <div class="y13-prose" data-y13-body></div>
      <div class="y13-prose y13-bottom-block" data-y13-bottom></div>
    </div>`,e.replaceChildren(ae),wn(ae,{signal:_,onOpenTools:v});let z=ae.querySelector("[data-y13-body]"),I=ae.querySelector("[data-y13-bottom]"),ie=ae;if(s==="vocabulary"){let B=y?"list":Ci(),ne="",oe=0,p=!1,K=()=>{let V=ne.trim().toLowerCase(),M=V?i.filter(j=>String(j.kanji||"").toLowerCase().includes(V)||String(j.kana||"").toLowerCase().includes(V)||String(j.meaningZh||"").toLowerCase().includes(V)||String(j.category||"").toLowerCase().includes(V)):i,E=`<div class="y13-segmented" role="tablist" aria-label="生字檢視方式">
        <button type="button" role="tab" data-vocab-view="cards" aria-selected="${B==="cards"}">生字卡</button>
        <button type="button" role="tab" data-vocab-view="list" aria-selected="${B==="list"}">詞表與搜尋</button>
      </div>`;if(B==="list"){let j=M.length?`<ul class="y13-vocab-list">${M.map(h=>{let O=!!(h.kanji&&h.kanji.trim()),L=O?h.kanji:h.kana||"",Se=!!(O&&h.kana&&Jt(h.kanji)!==Jt(h.kana)),se=!!(h.notes||Array.isArray(h.examples)&&h.examples.length||h.supplementary);return`<li class="y13-vocab-row" id="source-${o(h.id)}" tabindex="-1">
                <div class="y13-vocab-main">
                  <div class="y13-vocab-head">
                    <span class="y13-vocab-term" lang="ja">${o(L)}</span>
                    ${Se?`<span class="y13-vocab-kana" lang="ja">${o(h.kana)}</span>`:""}
                  </div>
                  <p class="y13-vocab-meaning">${o(h.meaningZh||"")}</p>
                  ${se?`<details class="y13-vocab-more">
                    <summary>補充</summary>
                    <div class="y13-vocab-more-body">
                      ${h.category?`<p class="y13-meta-line">分類：${o(h.category)}</p>`:""}
                      ${h.notes?vn(h.notes):""}
                      ${Array.isArray(h.examples)&&h.examples.length?`<div class="y13-example-list">${h.examples.map(fe=>da(fe,!1)).join("")}</div>`:""}
                      ${h.supplementary?`<div class="y13-sub-extra">${ct(Object.fromEntries(Object.entries(h.supplementary).filter(([fe])=>fe!=="contentSource")))}</div>`:""}
                      ${h.sourceText?`<p class="y13-source-raw">教材原文：${o(h.sourceText)}</p>`:""}
                    </div>
                  </details>`:""}
                </div>
                <div class="y13-vocab-actions">
                  ${S?`<button type="button" class="y13-icon-btn" data-speak="${o(h.kana||L)}" aria-label="朗讀 ${o(L)}" title="朗讀">${Ur}</button>`:""}
                  <button type="button" class="y13-mini-btn" data-material-review="${o(h.id)}">溫習</button>
                </div>
              </li>`}).join("")}</ul>`:'<p class="y13-empty">找不到符合搜尋條件的生字。</p>';z.innerHTML=`${E}
          <div class="y13-search-bar">
            <input type="search" data-vocab-search value="${o(ne)}" placeholder="搜尋假名、漢字或中文（共 ${i.length} 詞）" aria-label="搜尋本課生字">
            ${ne?'<button type="button" class="y13-clear-btn" data-vocab-clear aria-label="清除搜尋">清除</button>':""}
          </div>
          ${j}`}else{let j=i.length,h=i[oe]||null,O=!!(h?.kanji&&h.kanji.trim()),L=h?O?h.kanji:h.kana||"":"",Se=!!(h&&O&&h.kana&&Jt(h.kanji)!==Jt(h.kana));z.innerHTML=`${E}
          ${h?`<div class="y13-card-stage">
            <div class="y13-card-meta">
              <span>${oe+1} / ${j}</span>
              ${h.category?`<span>${o(h.category)}</span>`:""}
            </div>
            <div class="y13-flashcard${p?" is-flipped":""}" data-vocab-card role="button" tabindex="0" aria-label="點擊翻面查看意思">
              ${S?`<button type="button" class="y13-card-speak" data-speak="${o(h.kana||L)}" aria-label="朗讀 ${o(L)}">${Ur}</button>`:""}
              <div class="y13-card-front">
                <p class="y13-card-word" lang="ja">${o(L)}</p>
                ${p?"":'<p class="y13-card-hint">點擊卡片顯示讀音與中文</p>'}
              </div>
              ${p?`<div class="y13-card-back">
                ${Se?`<p class="y13-card-reading" lang="ja">${o(h.kana)}</p>`:""}
                <p class="y13-card-meaning">${o(h.meaningZh||"")}</p>
              </div>`:""}
            </div>
            <div class="y13-card-controls">
              <button type="button" data-card-prev ${oe<=0?"disabled":""}>上一張</button>
              <button type="button" class="y13-primary-btn" data-card-flip>${p?"隱藏答案":"顯示答案"}</button>
              <button type="button" data-card-next ${oe>=j-1?"disabled":""}>下一張</button>
            </div>
            <div class="y13-card-footer-actions">
              <button type="button" class="y13-secondary-btn" data-material-review="${o(h.id)}">溫習這張卡</button>
              <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
            </div>
          </div>`:'<p class="y13-empty">本課暫無生字卡片。</p>'}`}z.querySelector("[data-vocab-search]")?.addEventListener("input",j=>{ne=j.target.value;let h=j.target.selectionStart;K();let O=z.querySelector("[data-vocab-search]");O&&(O.focus(),typeof h=="number"&&O.setSelectionRange(h,h))})};if(z.addEventListener("click",V=>{let M=V.target.closest("[data-vocab-view]");if(M){let j=M.dataset.vocabView;j&&j!==B&&(B=j,Mi(B),K());return}if(V.target.closest("[data-vocab-clear]")){ne="",K();return}let E=V.target.closest("[data-speak]");if(E){V.stopPropagation(),S?.(E.dataset.speak);return}let D=V.target.closest("[data-material-review]");if(D){V.stopPropagation(),k?.(),c(t,"vocabulary",D.dataset.materialReview);return}if(V.target.closest("[data-open-lesson-cards]")){k?.(),c(t,"vocabulary");return}if(V.target.closest("[data-card-prev]")){oe>0&&(oe-=1,p=!1,K());return}if(V.target.closest("[data-card-next]")){oe<i.length-1&&(oe+=1,p=!1,K());return}(V.target.closest("[data-card-flip]")||V.target.closest("[data-vocab-card]"))&&(p=!p,K())},{signal:_}),z.addEventListener("keydown",V=>{(V.key==="Enter"||V.key===" ")&&V.target.closest("[data-vocab-card]")&&(V.preventDefault(),p=!p,K())},{signal:_}),K(),I.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
        ${t.modules.exercises?.available?`<a class="y13-link-btn" href="${we(t.key,"exercises")}">用五題重溫這課 →</a>`:""}
      </div>
      ${Qr(i,te)}
      ${Pa(t,n,r,"vocabulary")}`,I.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{k?.(),c(t,"vocabulary")},{signal:_}),y){let V=ae.querySelector(`#source-${CSS.escape(y)}`);V?(V.classList.add("is-highlighted"),ie=V):z.insertAdjacentHTML("afterbegin",'<p class="y13-notice" role="status" data-missing-source>這課暫未找到指定項目，可查看下方教材。</p>')}}else if(s==="grammar"){let B="notes",ne=!1,oe=0,p=!1,K=ia(te),V=()=>{let M=`<div class="y13-segmented" role="tablist" aria-label="文法檢視方式">
        <button type="button" role="tab" data-grammar-view="notes" aria-selected="${B==="notes"}">文法筆記</button>
        <button type="button" role="tab" data-grammar-view="cards" aria-selected="${B==="cards"}">記憶卡</button>
      </div>`;if(B==="notes"){let E=`<div class="y13-grammar-toolbar">
          <div class="y13-grammar-meta">
            <span class="y13-count-label">共 ${i.length} 項句型</span>
            ${K!=="verified"?`<span class="y13-status-pill status-${K}">${o($a(te))}</span>`:""}
          </div>
          <button type="button" class="y13-toggle-pill" data-toggle-zh aria-pressed="${ne}">${ne?"顯示例句翻譯":"隱藏例句翻譯"}</button>
        </div>`,D=i.map((h,O)=>{let{shortTitle:L,formation:Se}=Gr(h.pattern),{lead:se,detail:fe}=Jr(h.meaningZh,h.explanationZh),ee=Wr(h),Ie=Array.isArray(h.subpatterns)&&h.subpatterns.length>0,he=!Ie&&Array.isArray(h.examples)?h.examples.slice(1):[],Ne=Ie&&h.subpatterns.some(X=>Array.isArray(X.children)&&X.children.length),le=["table","comparison","transformations","reference","sections","content"].filter(X=>h[X]?.length||h[X]&&typeof h[X]=="object");return`<article class="y13-grammar-card" id="source-${o(h.id)}" tabindex="-1">
            <div class="y13-grammar-head">
              <span class="y13-grammar-num">${String(O+1).padStart(2,"0")}</span>
              <h2 class="y13-grammar-title" lang="ja">${o(L)}</h2>
            </div>
            ${Se?`<div class="y13-formation" lang="ja">${o(Se)}</div>`:""}
            ${se?`<p class="y13-grammar-explain">${o(se)}</p>`:""}
            ${fe?`<p class="y13-grammar-explain y13-grammar-explain-sub">${o(fe)}</p>`:""}
            ${ee?`<div class="y13-lead-example">${da(ee.example,ne)}</div>`:""}
            ${h.notes?vn(h.notes):""}
            ${Ie?`<div class="y13-subpattern-list">
              ${h.subpatterns.map((X,Te)=>es(X,{depth:0,openByDefault:Ne&&Te===0,hideZh:ne})).join("")}
            </div>`:""}
            ${he.length?`<details class="y13-subpattern">
              <summary><span class="y13-sub-heading">更多例句</span><span class="y13-sub-count">${he.length} 句</span></summary>
              <div class="y13-sub-body"><div class="y13-example-list">${he.map(X=>da(X,ne)).join("")}</div></div>
            </details>`:""}
            ${le.length?`<details class="y13-subpattern">
              <summary><span class="y13-sub-heading">補充表格與比較</span></summary>
              <div class="y13-sub-body">${le.map(X=>`<div class="y13-sub-extra">${ct(h[X])}</div>`).join("")}</div>
            </details>`:""}
            ${h.supplementary?`<details class="y13-subpattern">
              <summary><span class="y13-sub-heading">補充說明</span></summary>
              <div class="y13-sub-body">${ct(Object.fromEntries(Object.entries(h.supplementary).filter(([X])=>X!=="contentSource")))}</div>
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
            </section>`:'<div class="lesson-references"></div>';z.innerHTML=`${M}${E}<div class="y13-grammar-list">${D}</div>${j}`}else{let E=i.length,D=i[oe]||null,j=D?Gr(D.pattern):{shortTitle:"",formation:""},{lead:h}=D?Jr(D.meaningZh,D.explanationZh):{lead:""},O=D?Wr(D)?.example:null;z.innerHTML=`${M}
          ${D?`<div class="y13-card-stage">
            <div class="y13-card-meta">
              <span>${oe+1} / ${E}</span>
              <span>文法記憶卡</span>
            </div>
            <div class="y13-flashcard y13-flashcard-grammar${p?" is-flipped":""}" data-grammar-card role="button" tabindex="0" aria-label="點擊翻面查看解說">
              <div class="y13-card-front">
                <p class="y13-card-word y13-card-pattern" lang="ja">${o(j.shortTitle)}</p>
                ${j.formation?`<p class="y13-card-formation" lang="ja">${o(j.formation)}</p>`:""}
                ${p?"":'<p class="y13-card-hint">點擊卡片顯示解說與例句</p>'}
              </div>
              ${p?`<div class="y13-card-back">
                ${h?`<p class="y13-card-meaning">${o(h)}</p>`:""}
                ${O?da(O,!1):""}
              </div>`:""}
            </div>
            <div class="y13-card-controls">
              <button type="button" data-card-prev ${oe<=0?"disabled":""}>上一張</button>
              <button type="button" class="y13-primary-btn" data-card-flip>${p?"隱藏答案":"顯示答案"}</button>
              <button type="button" data-card-next ${oe>=E-1?"disabled":""}>下一張</button>
            </div>
            <div class="y13-card-footer-actions">
              <button type="button" class="y13-secondary-btn" data-material-review="${o(D.id)}">溫習這張卡</button>
              <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
            </div>
          </div>`:'<p class="y13-empty">本課暫無文法記憶卡。</p>'}`}};if(z.addEventListener("click",M=>{let E=M.target.closest("[data-grammar-view]");if(E){let j=E.dataset.grammarView;j&&j!==B&&(B=j,V());return}if(M.target.closest("[data-toggle-zh]")){ne=!ne,V();return}let D=M.target.closest("[data-material-review]");if(D){M.stopPropagation(),k?.(),c(t,"grammar",D.dataset.materialReview);return}if(M.target.closest("[data-open-lesson-cards]")){k?.(),c(t,"grammar");return}if(M.target.closest("[data-card-prev]")){oe>0&&(oe-=1,p=!1,V());return}if(M.target.closest("[data-card-next]")){oe<i.length-1&&(oe+=1,p=!1,V());return}(M.target.closest("[data-card-flip]")||M.target.closest("[data-grammar-card]"))&&(p=!p,V())},{signal:_}),V(),I.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
        ${t.modules.exercises?.available?`<a class="y13-link-btn" href="${we(t.key,"exercises")}">用五題重溫這課 →</a>`:""}
      </div>
      ${Qr(i,te)}
      ${Pa(t,n,r,"grammar")}`,I.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{k?.(),c(t,"grammar")},{signal:_}),y){let M=ae.querySelector(`#source-${CSS.escape(y)}`);M?(M.classList.add("is-highlighted"),ie=M):z.insertAdjacentHTML("afterbegin",'<p class="y13-notice" role="status" data-missing-source>這課暫未找到指定項目，可查看下方教材。</p>')}}else if(s==="listening"){let B=!!(te?.audioId||te?.online),ne=B?"課本原聲":"合成朗讀（原創練習）",oe=B?"本課提供課本原聲錄音，可配合下方練習重溫。":"本課暫無課本會話原聲，以下為系統合成朗讀與原創聆聽練習，並非課本原聲會話。",p=!At(t)&&!!t.reading;z.innerHTML=`<div class="y13-source-banner" data-audio-origin="${B?"textbook":"tts"}">
        <span class="y13-status-pill ${B?"status-verified":"status-online"}">${ne}</span>
        <p>${oe}</p>
      </div>
      ${p?`<div class="y13-extended-card">
        <div>
          <strong>延伸閱讀</strong>
          <p>以本課句型與生字編寫的原創閱讀短文與理解題。</p>
        </div>
        <a class="y13-link-btn" href="${we(t.key,"reading")}">前往延伸閱讀 →</a>
      </div>`:""}
      <div id="lesson-module-content" class="y13-listening-mount"></div>`,I.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
        ${t.modules.exercises?.available?`<a class="y13-link-btn" href="${we(t.key,"exercises")}">用五題重溫這課 →</a>`:""}
      </div>
      ${Pa(t,n,r,"listening")}`,I.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{k?.(),c(t,"listening")},{signal:_}),typeof $=="function"&&$(z.querySelector("#lesson-module-content"))}else s==="exercises"&&(z.innerHTML=`<article class="y13-exercise-card">
        <p class="y13-exercise-meta">原創練習 · 可選題目 ${te?.count??0} 題</p>
        <p class="y13-exercise-desc">作答後可查看繁中解說、教材例句與原課連結。</p>
        <div class="y13-exercise-actions">
          <button type="button" class="y13-primary-btn" id="start-lesson-exercises" ${te?.available?"":"disabled"}>開始本課五題</button>
          ${At(t)&&t.reading?`<a class="y13-link-btn" href="${we(t.key,"reading")}?mode=questions">做本課閱讀理解 →</a>`:""}
        </div>
      </article>`,z.querySelector("#start-lesson-exercises")?.addEventListener("click",()=>{m?.()},{signal:_}),I.innerHTML=`<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
      </div>
      ${Pa(t,n,r,"exercises")}`,I.querySelector("[data-open-lesson-cards]")?.addEventListener("click",()=>{k?.(),c(t,"exercises")},{signal:_}));return{focusTarget:ie,dispose(){x.abort()}}}var as="jp-study-intermediate-reader-text-size-v1",Ri="jp-study-theme",Pi=[.25,.5,.75,1,1.25,1.5,1.75,2],jn=["①","②","③","④","⑤","⑥","⑦","⑧","⑨","⑩","⑪","⑫","⑬","⑭","⑮","⑯","⑰","⑱","⑲","⑳"],zi={"y3-intermediate-1-l01":"畳","y3-intermediate-1-l02":"外来語","y3-intermediate-1-l03":"時間よ、止まれ！","y3-intermediate-1-l04":"電話嫌い"},En=Object.freeze({"y3-intermediate-1-l01":{url:"https://ttrw.jp/static/sound/sound202406111718097792.mp3",label:"課本原聲 · MP3 2（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-01.json",ranges:[[7.94,31.6],[33.7,66.3],[68.62,90.22],[92.66,118.3]],sentences:[[7.94,14.14],[14.9,19.04],[20.16,31.6],[33.7,38.5],[39.18,45.94],[47.16,50.62],[52.12,58.46],[60.24,66.3],[68.62,84.76],[86.66,90.22],[92.66,101.26],[103.48,109.18],[110.24,118.3]]},"y3-intermediate-1-l02":{url:"https://ttrw.jp/static/sound/sound202406111718098447.mp3",label:"課本原聲 · MP3 6（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-02.json",ranges:[[5.74,24.24],[24.24,42.76],[42.76,73.08],[75.26,98.58],[100.58,111.64],[111.64,122.56]],sentences:[[5.74,10.7],[11.8,15.38],[15.88,21.44],[21.44,24.24],[24.24,28.24],[29.48,34.62],[36.32,42.76],[42.76,47.68],[48.96,54.5],[56.02,60.56],[62.62,66.08],[67.78,73.08],[75.26,79.52],[80.7,83.52],[84.84,88.12],[90.44,98.58],[100.58,104.2],[105.5,111.64],[111.64,117.06],[118.02,122.56]]},"y3-intermediate-1-l03":{url:"https://ttrw.jp/static/sound/sound202406111718099311.mp3",label:"課本原聲 · MP3 11（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-03.json",ranges:[[10.08,26.04],[27.74,68.42],[70.3,88.2]],sentences:[[10.08,26.04],[27.74,31.3],[32.4,41.94],[42.22,56.24],[57.88,68.42],[70.3,78.06],[78.92,88.2]]},"y3-intermediate-1-l04":{url:"https://ttrw.jp/static/sound/sound202406121718175868.mp3",label:"課本原聲 · MP3 15（ttrw.jp）",publicReader:"https://japanese-study-sync-readers.web.app/lesson-04.json",ranges:[[4.8,28.88],[30.62,46.84],[48.4,61.8],[64.34,90.7],[92.76,113.9]],sentences:[[4.8,9.12],[10.28,20.92],[22.46,28.88],[30.62,37.68],[38.66,44.58],[44.58,46.84],[48.4,54.4],[54.4,61.8],[64.34,72.08],[72.08,83.62],[84.88,90.7],[92.76,102.38],[104.04,113.9]]}});function Ni(){try{let e=Number(localStorage.getItem(as));return e>=.95&&e<=1.9?e:1.15}catch{return 1.15}}function za(e){if(!Number.isFinite(e)||e<0)return"0:00";let t=Math.floor(e/60),a=Math.floor(e%60);return`${t}:${String(a).padStart(2,"0")}`}function xn(e,t,a){return!Array.isArray(e)||!e.length?o(t||""):e.map(n=>typeof n=="string"?o(n):n&&typeof n=="object"&&typeof n.text=="string"?!a||!n.reading?o(n.text):`<ruby>${o(n.text)}<rt>${o(xt(n.reading))}</rt></ruby>`:"").join("")}function Hi(e){if(!e||!Array.isArray(e.sentences))return null;let t=[];for(let a of e.sentences)Array.isArray(a?.tokens)&&t.push(...a.tokens);return t.length?t:null}function ts(e,t,a,n,r){let s=Array.isArray(e?.blocks)?e.blocks:[];if(!s.length)return null;let i=new Map((Array.isArray(t?.blocks)?t.blocks:[]).map(z=>[z.blockId,z])),l=a?.translations&&typeof a.translations=="object"?a.translations:{},y=a?.audio?.pages&&typeof a.audio.pages=="object"?a.audio.pages:{},c=n?.assetId&&Array.isArray(y[n.assetId])?y[n.assetId]:Object.values(y).find(Array.isArray)||[],v=new Map(c.map(z=>[z.id,z])),k=En[r.key]?.ranges||[],S=En[r.key]?.sentences||[],m=0,$=s.map((z,I)=>{let ie=z.id||`paragraph${I+1}`,B=v.get(ie),ne=Array.isArray(k[I])?k[I]:null,oe=typeof z.speaker=="string"&&z.speaker?z.speaker:"",p=typeof z.text=="string"?z.text:"",K=i.get(ie),V=Hi(K),M=Array.isArray(K?.sentences)?K.sentences.map(E=>{let D=m++,j=Array.isArray(S[D])?S[D]:null;return{id:E.id||`s-${D}`,index:D,tokens:Array.isArray(E.tokens)?E.tokens:[],start:j?j[0]:null,end:j?j[1]:null}}):[];return{id:ie,index:I,speaker:oe,ja:p,zh:typeof l[ie]=="string"?l[ie]:"",tokens:V,sentences:M,start:Number.isFinite(B?.start)?B.start:ne?ne[0]:null,end:Number.isFinite(B?.end)?B.end:ne?ne[1]:null}}),x=new Map($.map((z,I)=>[z.id,I])),te=(Array.isArray(a?.questions)?a.questions:[]).map(z=>{let I=0;return typeof z.evidence=="number"&&z.evidence>=0&&z.evidence<$.length?I=z.evidence:typeof z.evidence=="string"&&x.has(z.evidence)&&(I=x.get(z.evidence)),{prompt:z.prompt||"",choices:Array.isArray(z.choices)?z.choices:[],answer:Number.isInteger(z.answer)?z.answer:0,evidence:I}}),ae=a?.title||n?.label||`第 ${r.lesson} 課 閱讀`;return{key:r.key,sourceType:"textbook",title:ae,titleTokens:Array.isArray(a?.titleTokens)?a.titleTokens:null,guide:a?.guide||"",printedPage:n?.printedPage||null,paragraphs:$,questions:te}}function Bi(e,t){let n=(Array.isArray(e?.paragraphs)?e.paragraphs:[]).map((i,l)=>({id:`paragraph${l+1}`,index:l,speaker:"",ja:i.ja||"",zh:i.zh||"",tokens:Array.isArray(i.tokens)?i.tokens:null,start:null,end:null})),s=(Array.isArray(e?.questions)?e.questions:[]).map(i=>({prompt:i.prompt||"",choices:Array.isArray(i.choices)?i.choices:[],answer:Number.isInteger(i.answer)?i.answer:0,evidence:Number.isInteger(i.evidence)&&i.evidence>=0&&i.evidence<n.length?i.evidence:0}));return{key:t.key,sourceType:"practice",title:e?.title||`第 ${t.lesson} 課 閱讀`,titleTokens:null,guide:e?.guide||"",printedPage:null,paragraphs:n,questions:s}}function Oi(e){return!e?.paragraphs?.length||!e?.questions?.length?null:{key:e.key,title:e.title,guide:e.guide||"閱讀課文後回答理解問題。",paragraphs:e.paragraphs.map(t=>({ja:t.ja,zh:t.zh,...Array.isArray(t.tokens)?{tokens:t.tokens}:{}})),questions:e.questions}}function ns(e,{lesson:t,catalog:a,previousLesson:n,nextLesson:r,assetUrl:s,privateFetch:i,fetchPublicReading:l,openTools:y,getVocabulary:c,getAccountId:v,getRate:k,setRate:S}){let m=new AbortController,$=(d,C,Q)=>d?.addEventListener(C,Q,{signal:m.signal}),x=window.matchMedia("(min-width: 960px)"),_=!!t.book?.startsWith("中級"),te=_?a.filter(d=>d.schoolYear===t.schoolYear&&d.book?.startsWith("中級")):a.filter(d=>d.schoolYear===t.schoolYear),ae=_&&n&&!n.book?.startsWith("中級")?null:n,z=r,I=En[t.key]||null,ie=t.local?.listening?.audioId||null,B=I?.url||(ie?s(ie):""),ne=I?.label||(ie?"課本原聲 · 點擊段落或播放全文":""),oe=!!B,p=!0,K=!1,V=!0,M=!1,E="original",D="practice",j="questions",h=Ni(),O=null,L=null,Se=null,se=!1,fe=typeof k=="function"?k():1,ee=null,Ie=null,he=new Set,Ne=ua(t),le=t.local?.reading?.assetId?s(t.local.reading.assetId):"",X=t.local?.guide?.assetId?s(t.local.guide.assetId):"",Te=(d,C)=>d?`<a href="${we(d.key,At(d)?"reading":"listening")}">${C}<small>${o(kn(d,t))}</small></a>`:"",Le=e.ownerDocument.createElement("section");Le.id="unified-reading-entry",Ne&&(Le.dataset.y13Study="true"),Le.dataset.lessonKey=t.key,Le.dataset.view="reading",Le.dataset.readerModeState=E,Le.dataset.companionTab=D,Le.style.setProperty("--intermediate-text-size",`${h}rem`);let qe=Ne?$n(t,a,At(t)?"reading":"listening"):`<header class="intermediate-header" data-reader-only>
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${rt(t.schoolYear,t.key)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="unified-lesson-menu">
            <span data-picker-label>第 ${t.lesson} 課 · ${o(t.book)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="unified-lesson-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${t.schoolYear} 學年 · ${o(t.book)}</p>
            ${te.map(d=>`<a href="${we(d.key,"reading")}"${d.key===t.key?' aria-current="page"':""}>
              <span>第 ${d.lesson} 課 · ${o(zi[d.key]||d.book)}</span>${d.key===t.key?"<small>目前</small>":""}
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
      ${Object.entries(Xe).map(([d,C])=>`<a href="${we(t.key,d)}"${d==="reading"?' aria-current="page"':""}>${C}</a>`).join("")}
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
      ${Ne&&!At(t)?`<p class="y13-return-bar"><a href="${we(t.key,"listening")}">← 返回會話</a></p>`:""}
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
        <p data-source-note>大家的日本語 ${o(t.book)}，第 ${t.lesson} 課。${I?"課本原聲由天天日文提供。":""}</p>
        ${le||X?`<div class="private-source-actions">
          ${le?`<a class="original-reference" href="${o(le)}" target="_blank" rel="noopener">課本全課 PDF ↗</a>`:""}
          ${X?`<a href="${o(X)}" target="_blank" rel="noopener">學習輔導用書 PDF ↗</a>`:""}
        </div>`:""}
      </details>
      <nav class="lesson-neighbours" aria-label="按教材次序轉課">
        ${Te(ae,"← 上一課")}${Te(z,"下一課 →")}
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
      ${oe?`<audio preload="metadata" src="${o(B)}" data-dock-audio></audio>`:""}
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
        ${Pi.map(d=>`<option value="${d}"${Math.abs(d-fe)<.01?" selected":""}>${d}×</option>`).join("")}
      </select>
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">🔁 句</button>
    </div>
  </div>`,e.replaceChildren(Le);let J=d=>Le.querySelector(d),Ce=J("[data-lesson-picker-group]"),ye=J("[data-lesson-picker]"),Me=J("[data-lesson-picker-menu]"),Re=J("[data-picker-label]"),u=J("[data-reader-display-group]"),g=J("[data-reader-display]"),w=J("[data-reader-display-settings]"),P=J("[data-reader-smaller]"),Z=J("[data-reader-larger]"),ge=J("[data-reader-theme]"),$e=J("[data-intermediate-tools]"),b=[...Le.querySelectorAll("[data-reader-mode]")],A=[...Le.querySelectorAll("[data-companion-tab]")],H=J(".official-reader-title"),ue=J("[data-reader-furigana]"),ke=J("[data-reader-translation]"),ce=J("[data-reader-sentences]"),xe=J("[data-audio-loading]"),Ee=J("#unified-reading-text"),Y=J("[data-reader-next-cta]"),G=J("[data-reader-go-practice]"),be=J("[data-source-note]"),De=J("[data-intermediate-practice]"),q=J("[data-intermediate-bilingual]"),F=J("[data-dock-audio]"),N=J("[data-dock-play]"),T=J("[data-dock-label]"),de=J("[data-dock-time]"),re=J("[data-dock-track]"),Pe=J("[data-dock-fill]"),ve=J("[data-dock-speed]"),Fe=J("[data-dock-loop]");function Ye(){if(!ge)return;let d=document.documentElement.dataset.theme==="dark";ge.textContent=d?"切換米白模式":"切換夜間模式"}function We(d){if(h=Math.min(1.9,Math.max(.95,Math.round((h+d)*100)/100)),Le.style.setProperty("--intermediate-text-size",`${h}rem`),P&&(P.disabled=h<=.95),Z&&(Z.disabled=h>=1.9),d)try{localStorage.setItem(as,String(h))}catch{}}function Ve(){if(L){if(Se){Se.openMode(j);return}Se=Et(De,L,{official:O?.sourceType==="textbook",embedded:!0,mode:j,vocabulary:typeof c=="function"?c(t.key):[],accountId:typeof v=="function"?v():"",furigana:p,onModeChange:d=>{j=d}})}}function U(d){D=d==="bilingual"?"bilingual":"practice",Le.dataset.companionTab=D;for(let je of A)je.setAttribute("aria-selected",String(je.dataset.companionTab===D));let C=x.matches,Q=se&&!!L&&(C?D==="practice":E==="practice"),pe=se&&C&&D==="bilingual";De.hidden=!Q,q.hidden=!pe,Q&&Ve()}function He(d){let C=d==="practice"&&!!L,Q=x.matches;E=C?"practice":"original",Le.dataset.readerModeState=E,Ee.hidden=!se||!Q&&C,Y.hidden=!se||!L||Q||C;for(let pe of b)pe.setAttribute("aria-pressed",String(pe.dataset.readerMode===E));C&&!Q&&(D="practice"),U(D)}function Oe(){ke.setAttribute("aria-pressed",String(K&&!ke.disabled)),Ee.querySelectorAll(".reader-block").forEach(d=>{let C=d.dataset.blockId,Q=d.querySelector(".reader-translation"),pe=d.querySelector(".paragraph-peek-button");if(!Q)return;let je=K||he.has(C);Q.hidden=!je,pe&&pe.setAttribute("aria-pressed",String(je))})}function Ae(d){return Array.isArray(d.sentences)&&d.sentences.length?d.sentences.map(C=>{let Q=oe&&V&&Number.isFinite(C.start)&&Number.isFinite(C.end),pe=xn(C.tokens,"",p);if(!Q)return`<span class="reader-sentence" data-sentence-index="${C.index}">${pe}</span>`;let je=ee?.kind==="sentence"&&ee.index===C.index;return`<span class="reader-sentence" data-sentence-index="${C.index}" role="button" tabindex="0" aria-pressed="${je}" aria-label="播放第 ${C.index+1} 句">${pe}</span>`}).join(""):xn(d.tokens,d.ja,p)}function Qe(){O&&(H.innerHTML=xn(O.titleTokens,O.title,p),Re&&(Re.textContent=`第 ${t.lesson} 課 · ${O.title}`),Ee.setAttribute("aria-label",O.title),Ee.innerHTML=O.paragraphs.map(d=>{let C=jn[d.index]||`第 ${d.index+1} 段`,Q=K||he.has(d.id),pe=ee?.kind==="paragraph"&&ee.index===d.index;return`<div class="reader-block" data-block-id="${o(d.id)}">
        <div class="reader-block-head">
          <span class="reader-block-badge">${o(C)}${d.speaker?` · ${o(d.speaker)}`:""}</span>
          <div class="reader-block-actions">
            ${d.zh?`<button type="button" class="paragraph-peek-button" data-peek-block="${o(d.id)}" aria-pressed="${Q}" aria-label="顯示或隱藏第 ${d.index+1} 段繁中翻譯">譯</button>`:""}
            ${oe&&Number.isFinite(d.start)?`<button type="button" class="paragraph-audio-button" data-speak-para="${d.index}" aria-pressed="${pe}" aria-label="播放第 ${d.index+1} 段">${pe?"⏸ 朗讀中":"▶ 朗讀"}</button>`:""}
          </div>
        </div>
        <p>${Ae(d)}</p>
        ${d.zh?`<p class="reader-translation" lang="zh-Hant"${Q?"":" hidden"}>${o(d.zh)}</p>`:""}
      </div>`}).join(""))}function it(){if(!O)return;let d=O.paragraphs.filter(C=>C.zh);if(q.replaceChildren(),d.length)for(let C of d){let Q=document.createElement("article");Q.className="bilingual-card";let pe=document.createElement("h3");pe.textContent=`第 ${jn[C.index]||C.index+1} 段翻譯`;let je=document.createElement("p");je.lang="zh-Hant",je.textContent=C.zh,Q.append(pe,je),q.append(Q)}else{let C=document.createElement("p");C.className="bilingual-empty",C.textContent="本課暫未提供逐段繁體中文翻譯。",q.append(C)}}Ne?wn(Le,{signal:m.signal,onOpenTools:y}):($(ye,"click",()=>{let d=ye.getAttribute("aria-expanded")==="true";ye.setAttribute("aria-expanded",String(!d)),Me.hidden=d,g.setAttribute("aria-expanded","false"),w.hidden=!0}),$(g,"click",()=>{let d=g.getAttribute("aria-expanded")==="true";g.setAttribute("aria-expanded",String(!d)),w.hidden=d,ye.setAttribute("aria-expanded","false"),Me.hidden=!0}),$(document,"click",d=>{!w.hidden&&!u.contains(d.target)&&(g.setAttribute("aria-expanded","false"),w.hidden=!0),!Me.hidden&&!Ce.contains(d.target)&&(ye.setAttribute("aria-expanded","false"),Me.hidden=!0)}),$(P,"click",()=>We(-.1)),$(Z,"click",()=>We(.1)),$(ge,"click",()=>{let d=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=d;try{localStorage.setItem(Ri,d)}catch{}Ye()}),$($e,"click",()=>y?.())),$(ue,"click",()=>{p=!p,ue.setAttribute("aria-pressed",String(p)),Qe(),Se?.setFurigana?.(p)}),$(ke,"click",()=>{K=!K,K||he.clear(),Oe()}),$(ce,"click",()=>{V=!V,ce.setAttribute("aria-pressed",String(V)),!V&&ee?.kind==="sentence"&&(ee=null,F?.pause()),Qe()}),$(Fe,"click",()=>{M=!M,Fe.setAttribute("aria-pressed",String(M)),ee?.kind==="sentence"&&T&&(T.textContent=`逐句點讀 · 第 ${ee.index+1} 句${M?"（重播中）":""}`)});for(let d of b)$(d,"click",()=>He(d.dataset.readerMode));for(let d of A)$(d,"click",()=>U(d.dataset.companionTab));$(G,"click",()=>{He("practice"),Le.querySelector(".intermediate-workspace")?.scrollIntoView({block:"start"})}),$(x,"change",()=>He(E));function at(){Ee.querySelectorAll(".paragraph-audio-button").forEach(d=>{let C=ee?.kind==="paragraph"&&Number(d.dataset.speakPara)===ee.index;d.setAttribute("aria-pressed",String(C)),d.textContent=C?"⏸ 朗讀中":"▶ 朗讀"}),Ee.querySelectorAll('.reader-sentence[role="button"]').forEach(d=>{let C=ee?.kind==="sentence"&&Number(d.dataset.sentenceIndex)===ee.index;d.setAttribute("aria-pressed",String(C))}),T&&(ee?ee.kind==="paragraph"?T.textContent=`正在朗讀第 ${jn[ee.index]||ee.index+1} 段`:T.textContent=`逐句點讀 · 第 ${ee.index+1} 句${M?"（重播中）":""}`:T.textContent=ne||"課本原聲 · 點擊句子或播放全文")}function St(d){for(let C of O?.paragraphs||[]){let Q=(C.sentences||[]).find(pe=>pe.index===d);if(Q)return Q}return null}function W(){Ie!==null&&(clearTimeout(Ie),Ie=null)}function me(){if(W(),!(!ee||!F)){if(ee.pendingSeek!==null){if(F.readyState>=1){let d=ee.pendingSeek;ee.pendingSeek=null;try{F.currentTime=d}catch{}}Ie=setTimeout(me,25);return}if(!F.seeking&&ee.end!==null&&F.currentTime>=ee.end-.025){if(ee.kind==="sentence"&&M){try{F.currentTime=ee.start}catch{}Ie=setTimeout(me,25);return}ee=null,F.pause(),at();return}F.paused||(Ie=setTimeout(me,25))}}function Be(d,C,Q,pe){if(!oe||!F||!Number.isFinite(Q))return;if(!F.paused&&ee?.kind===d&&ee.index===C){ee=null,W(),F.pause(),at();return}W();let je={kind:d,index:C,start:Q,end:Number.isFinite(pe)?pe:null,pendingSeek:Q};if(ee=je,F.playbackRate=fe,F.readyState>=1)try{F.currentTime=Q,je.pendingSeek=null}catch{}at(),F.play().then(()=>{if(ee===je){if(je.pendingSeek!==null&&F.readyState>=1){let Ue=je.pendingSeek;je.pendingSeek=null;try{F.currentTime=Ue}catch{}}me()}}).catch(()=>{ee===je&&(ee=null,W(),at())})}return $(Ee,"click",d=>{let C=d.target.closest("[data-peek-block]");if(C){let je=C.dataset.peekBlock;K?(K=!1,O.paragraphs.forEach(Ue=>{Ue.id!==je&&he.add(Ue.id)})):he.has(je)?he.delete(je):he.add(je),Oe();return}let Q=d.target.closest("[data-speak-para]");if(Q){let je=Number(Q.dataset.speakPara),Ue=O?.paragraphs?.[je];Ue&&Be("paragraph",je,Ue.start,Ue.end);return}let pe=d.target.closest('.reader-sentence[role="button"]');if(pe){let je=Number(pe.dataset.sentenceIndex),Ue=St(je);Ue&&Be("sentence",je,Ue.start,Ue.end)}}),$(Ee,"keydown",d=>{if(d.key!=="Enter"&&d.key!==" ")return;let C=d.target.closest('.reader-sentence[role="button"]');if(!C)return;d.preventDefault();let Q=Number(C.dataset.sentenceIndex),pe=St(Q);pe&&Be("sentence",Q,pe.start,pe.end)}),oe&&F&&(F.playbackRate=fe,$(N,"click",()=>{F.paused?(ee=null,F.playbackRate=fe,at(),F.play().catch(()=>{})):(ee=null,F.pause(),at())}),$(F,"play",()=>{N.textContent="⏸"}),$(F,"pause",()=>{N.textContent="▶",ee||at()}),$(F,"ended",()=>{ee=null,N.textContent="▶",Pe.style.width="0%",at()}),$(F,"loadedmetadata",()=>{if(de.textContent=`${za(F.currentTime)} / ${za(F.duration)}`,ee?.pendingSeek!==null&&ee&&F.readyState>=1){let d=ee.pendingSeek;ee.pendingSeek=null;try{F.currentTime=d}catch{}}}),$(F,"canplay",()=>{if(ee?.pendingSeek!==null&&ee&&F.readyState>=1){let d=ee.pendingSeek;ee.pendingSeek=null;try{F.currentTime=d}catch{}}}),$(F,"timeupdate",()=>{if(ee&&ee.pendingSeek===null&&!F.seeking&&ee.end!==null&&F.currentTime>=ee.end-.03){if(ee.kind==="sentence"&&M){try{F.currentTime=ee.start}catch{}return}ee=null,W(),F.pause(),at();return}if(F.duration>0){let d=Math.min(100,F.currentTime/F.duration*100);Pe.style.width=`${d}%`,re.setAttribute("aria-valuenow",String(Math.round(d))),de.textContent=`${za(F.currentTime)} / ${za(F.duration)}`}}),$(re,"click",d=>{if(!(F.duration>0))return;let C=re.getBoundingClientRect(),Q=Math.min(1,Math.max(0,(d.clientX-C.left)/C.width));F.currentTime=Q*F.duration}),$(F,"error",()=>{I&&ie&&F.src!==s(ie)&&(F.src=s(ie),T.textContent="本機離線原聲")})),$(ve,"change",()=>{if(fe=Number(ve.value)||1,F){F.defaultPlaybackRate=fe,F.playbackRate=fe;for(let d of["preservesPitch","webkitPreservesPitch","mozPreservesPitch"])d in F&&(F[d]=!0)}S?.(fe)}),We(0),Ye(),(async()=>{try{let d=t.local?.reading,C=Array.isArray(d?.pages)?d.pages.find(Ze=>Ze.readerId):null;if(C&&typeof i=="function")try{let[Ze,_e,et]=await Promise.all([i(s(C.readerId),"application/json"),C.studyId?i(s(C.studyId),"application/json").catch(()=>null):null,d.learningId?i(s(d.learningId),"application/json").catch(()=>null):null]),Ge=await Ze.json(),gt=_e?await _e.json():null,na=et?await et.json():null;m.signal.aborted||(O=ts(Ge,gt,na,C,t))}catch{O=null}if(!O&&I?.publicReader&&!m.signal.aborted)try{let Ze=await fetch(I.publicReader,{cache:"no-cache",mode:"cors",credentials:"omit",signal:m.signal});if(Ze.ok){let _e=await Ze.json();!m.signal.aborted&&_e?.version===1&&(O=ts(_e.reader,_e.study,_e,{printedPage:_e.printedPage,label:_e.title},t))}}catch{O=null}if(!O&&!m.signal.aborted){let Ze=await l(t.key);!m.signal.aborted&&Ze&&(O=Bi(Ze,t))}if(m.signal.aborted)return;if(!O){xe.textContent="本課閱讀資料暫未能載入。";return}L=Oi(O);let Q=O.questions.length,pe=b.find(Ze=>Ze.dataset.readerMode==="practice");pe&&Q&&(pe.textContent=`✏️ 課後練習 (${Q})`);let je=A.find(Ze=>Ze.dataset.companionTab==="practice");je&&Q&&(je.textContent=`課後練習 (${Q})`),O.printedPage&&(be.textContent=`大家的日本語 ${t.book}，第 ${t.lesson} 課，印刷第 ${O.printedPage} 頁。${I?"課本原聲由天天日文提供。":""}`),Qe(),it(),se=!0,xe.textContent="",ue.disabled=!O.paragraphs.some(Ze=>Array.isArray(Ze.tokens)&&Ze.tokens.length),ke.disabled=!O.paragraphs.some(Ze=>!!Ze.zh);let Ue=oe&&O.paragraphs.some(Ze=>(Ze.sentences||[]).some(_e=>Number.isFinite(_e.start)&&Number.isFinite(_e.end)));ce.disabled=!Ue,ce.setAttribute("aria-pressed",String(V&&Ue));for(let Ze of b)Ze.disabled=Ze.dataset.readerMode==="practice"&&!L;Oe(),He(E)}catch{m.signal.aborted||(xe.textContent="載入本課閱讀時發生錯誤，請稍後重試。")}})(),{focusTarget:H,dispose(){m.abort(),W(),Se?.stop?.(),F&&(F.pause(),F.removeAttribute("src"))}}}var pa="jp-study-private-v1",Di="/__local/catalog.json",st=e=>`/__local/asset/${encodeURIComponent(e)}`,Rt=e=>`第 ${e.schoolYear} 學年 · ${e.book} · 第 ${e.lesson} 課`;var rs='<a class="back-link" href="#/courses">← 課程目錄</a>',ss='<p id="remedial-storage-status" role="status"></p>',Tn=[.25,.5,.75,1,1.25,1.5,1.75,2],Qt="jp-study-narration-rate-v1",Ln={"y3-intermediate-1-l01":"畳","y3-intermediate-1-l02":"外来語","y3-intermediate-1-l03":"時間よ、止まれ！","y3-intermediate-1-l04":"電話嫌い"},Xt=e=>!!e?.book?.startsWith("中級"),os=e=>Xt(e)?Object.entries(Xe):[["vocabulary","生字"],["grammar","文法"],["listening","會話"],["exercises","練習"]],Bt=(e,t)=>!Xt(e)&&t==="listening"?"會話":Xe[t];function Fi(){try{return Kt(JSON.parse(localStorage.getItem(on)))}catch{return Kt(null)}}async function Ha(e){try{return await caches.match(e,{cacheName:pa})}catch{return}}async function wt(e,t,a){try{let n=await fetch(e,{cache:"no-store",signal:a});if(!n.ok||!n.headers.get("Content-Type")?.startsWith(t))throw new Error("私人教材未能載入");try{let r=await caches.open(pa);a?.aborted||await r.put(e,n.clone())}catch{}return n}catch(n){a?.throwIfAborted();let r=await Ha(e);if(r?.headers.get("Content-Type")?.startsWith(t))return r;throw n}}function ls(e,t,a){return t?wt(st(t),"application/json",a).then(n=>n.json()).then(n=>n?.key===e&&n.version===1?n:null).catch(()=>null):Promise.resolve(null)}function _i(e,t){let a=e.translations;if(!a&&typeof e.translationsJson=="string")try{a=JSON.parse(e.translationsJson)}catch{return[]}if(!a||typeof a!="object")return[];if(Array.isArray(a))if(a.every(n=>typeof n=="string")){if(a.length!==t.length)return[];a=Object.fromEntries(t.map((n,r)=>[n.id,a[r]]))}else a=Object.fromEntries(a.filter(n=>n&&(n.blockId||n.id)).map(n=>[n.blockId||n.id,n.zh??n.text]));return t.flatMap(({id:n})=>typeof a[n]=="string"&&a[n].trim()?[[n,a[n]]]:[])}function cs(e,t,a){let n,r=()=>{if(e)return n??(n=wt(Di,"application/json").then(l=>l.json()).catch(()=>{n=void 0})),n},s=async l=>(await r())?.lessons?.[l];return{reader:Rr({local:e,async loadReader(l,y){if(!e){let _=t();if(!_||!a)return null;let te=await Promise.all(l.pages.map(I=>a.load(_,I.assetId)));if(y?.aborted||t()!==_)return null;let ae=[],z=te.flatMap((I,ie)=>{if(!I)return[];let B=l.pages[ie],ne=I.version===1&&Nt(JSON.parse(I.readerJson),B),oe=ne&&Yt(JSON.parse(I.studyJson),B,ne);if(!oe)throw new Error("Invalid account reader");return ae.push(..._i(I,ne)),{...B,blocks:ne,study:oe}});return z.length?{pages:z,activities:{translations:Object.fromEntries(ae)}}:null}let c=await s(l.key);y?.throwIfAborted();let v=c?.reading,k=l.pages.map(_=>v?.pages?.find(te=>te.page===_.page));if(k.some(_=>!_?.readerId))return null;let[S,m]=await Promise.all([Promise.all(k.map(_=>An(_,y))),ls(l.key,v.learningId,y)]),$=c.listening?.audioId;return{pages:S.map(({blocks:_,study:te},ae)=>({...l.pages[ae],blocks:_,study:te,ranges:$===l.recording.audioId?us(m?.audio,k[ae],_,$):[]})),activities:m}},async getAudio(l){let y=(await s(l.key))?.listening?.audioId;if(y)return{source:st(y),matchesRecording:y===l.recording.audioId}},mountSourceDetails(l,y){if(e&&!y.publicReader)return Xi(l,s(y.key))},applyRate(l,y){y.after(document.createRange().createContextualFragment(ys("reader-narration-rate"))),In(l,y)},getRate:Ba,getAccountId:t,signIn:a?.signIn}),loadMetadata:r}}function Ki(e){let t=document.querySelector("#private-tools");if(!Object.values(e||{}).some(s=>s.reading?.assetId||s.listening?.audioId))return;t.hidden=!1;let a=t.querySelector("#private-cache-summary"),n=t.querySelector("#clear-private-cache");async function r(){try{let i=(await caches.has(pa)?await(await caches.open(pa)).keys():[]).filter(l=>new URL(l.url).pathname.startsWith("/__local/asset/")).length;a.textContent=i?`已儲存 ${i} 個私人教材檔案。`:"未有私人教材檔案下載。",n.disabled=i===0}catch{a.textContent="目前未能檢查私人教材副本。",n.disabled=!0}}window.addEventListener("jp-study-tools-opened",r),n.addEventListener("click",async()=>{n.disabled=!0;try{await caches.delete(pa),await r(),a.textContent="已移除私人教材副本。";let s=document.querySelector("#private-offline-status");s&&(s.textContent="本課閱讀尚未準備離線副本。");let i=document.querySelector("#audio-status");i&&document.querySelector("#private-audio audio")&&(i.textContent="音訊已載入，已移除離線副本。")}catch{a.textContent="未能移除私人教材副本，請重試。",n.disabled=!1}}),r()}var Yi=new Set(["y4-intermediate-1-l05","y4-intermediate-1-l06","y4-intermediate-1-l07","y4-intermediate-1-l08","y4-intermediate-1-l09","y4-intermediate-1-l10","y4-intermediate-1-l11","y4-intermediate-1-l12"]);function Vi(e,t,a,n){let r=Yi.has(e.key);if(t==="vocabulary"){let s=a.count?`${a.count} 詞`:"生字";return r?`<span class="module-status status-verified">${s} · 已核對</span>`:`<span class="module-status status-unverified">${s} · 未核對</span>`}if(t==="grammar"){let s=a.count?`${a.count} 項`:"文法";return r?`<span class="module-status status-verified">${s} · 已核對</span>`:`<span class="module-status status-unverified">${s} · 未核對</span>`}return t==="reading"?n?'<span class="module-status status-verified">原聲課文 · 已核對</span>':"":t==="listening"?r?'<span class="module-status status-verified">原聲會話 · 已核對</span>':n?'<span class="module-status status-practice">整理中</span>':'<span class="module-status status-unverified">未核對</span>':t==="exercises"?r?'<span class="module-status status-verified">互動測驗 · 已核對</span>':'<span class="module-status status-unverified">未核對</span>':""}function Zi(e){let t=ot(e.key),a=Xt(e),n=t?.title||Ln[e.key],r=a?"reading":"vocabulary";return`<article class="lesson-tile" data-lesson-key="${e.key}">
    <div class="lesson-tile-head">
      <p>${o(e.book)} · 第 ${e.lesson} 課</p>
      ${a?'<span class="lesson-tile-tag">原聲閱讀</span>':""}
    </div>
    <h3><a href="${we(e.key,r)}" data-course-focus="lesson-title">${n?`<span lang="ja">${o(n)}</span>`:`第 ${e.lesson} 課`} <span aria-hidden="true">→</span></a></h3>
    <div class="module-links">${os(e).map(([s,i])=>{if(ua(e)&&["vocabulary","grammar","listening","exercises"].includes(s)){lessonHeading.replaceChildren();let y=lessonIndex.get(e.key),c=s==="vocabulary"||s==="grammar"?items.filter(m=>m.type===s&&tt(m)===e.key):[],v=s==="grammar"?references.filter(m=>tt(m)===e.key):[],k=e.modules[s],S=s==="listening"?async m=>{let $=renderToken,x={isCurrent:()=>$===renderToken,getAccountId,vocabulary:vocabulary(e.key),async load(B,ne){let p=await(await wt(st(B),ne)).blob();if(!x.isCurrent())return null;let K=URL.createObjectURL(p);return objectUrls.push(K),K}};if(k.online?.shared){x.isCurrent()&&m.insertAdjacentHTML("beforeend",`<p><a class="y13-link-btn" href="${we(e.key,"reading")}">睇課文及播放本段 →</a></p>`);return}if(!e.reading){await Wt(m,k,x);return}let _=e.local.reading?.kind==="dialogue"&&e.local.reading.pages.some(B=>B.readerId),te=!!(k.audioId||k.online||_),ae='<div class="lesson-reading-practice"><p role="status">正在載入本課練習…</p></div>';m.innerHTML=`${te?'<div class="lesson-original"></div>':""}${ae}`;let z=m.querySelector(".lesson-original"),I=m.querySelector(".lesson-reading-practice"),ie=async()=>{try{let B=$t(getReading?.(e.reading),e.key);if(!B){let ne=await fetch(e.reading,{cache:"no-cache"});if(!ne.ok)throw new Error("Missing reading lesson");B=$t(await ne.json(),e.key)}if(!B)throw new Error("Invalid reading lesson");if(!x.isCurrent())return;practiceController=Et(I,B,{mode:route.mode,listening:!0,vocabulary:x.vocabulary,accountId:getAccountId(),speak:speak&&(ne=>(m.querySelectorAll("audio").forEach(oe=>oe.pause()),speak(ne)))})}catch{x.isCurrent()&&(I.innerHTML='<p class="course-note" role="status">暫時未能載入本課練習。</p>')}};await Promise.all([ie(),z&&(_?Na(z,e,x,route.itemId):Wt(z,k,x))])}:void 0;return s==="exercises"&&ensureBank(),studyController=Sn(lessonContent,{lesson:e,catalog,previousLesson:catalog[y-1]||null,nextLesson:catalog[y+1]||null,type:s,records:c,references:v,itemId:route.itemId,openReview,openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),savePosition:()=>saveCoursePosition(),speak,startLessonExercises:()=>start({lessonKey:e.key}),mountListening:S}),studyController.focusTarget}let l=e.modules[s];return`<a href="${we(e.key,s)}"><span>${i}</span>${Vi(e,s,l,a)}</a>`}).join("")}</div>
  </article>`}function ds(e,t){if(!t)return"";let a=e.filter(r=>r.schoolYear===t),n=[...new Set(a.map(r=>r.book))];return`<section class="course-year-section" aria-labelledby="year-lessons-title">
    <h2 id="year-lessons-title" tabindex="-1">第 ${t} 學年 <small>${a.length} 課</small></h2>
    ${n.map(r=>`<h3 class="course-book-heading">${o(r)}</h3>
    <div class="lesson-directory">${a.filter(s=>s.book===r).map(Zi).join("")}</div>`).join("")}
  </section>`}function is(e){return`<article class="course-material" id="source-${o(e.id)}" tabindex="-1">
    <h3 lang="ja">${o(e.title||e.pattern||e.kanji||e.kana)}</h3>
    ${e.kanji&&e.kana?`<p lang="ja">${o(e.kana)}</p>`:""}
    ${e.meaningZh?`<p>${o(e.meaningZh)}</p>`:""}
    ${e.explanationZh?`<p>${o(e.explanationZh)}</p>`:""}
    ${yt(e)}
    ${["vocabulary","grammar"].includes(e.type)?`<button type="button" data-material-review="${o(e.id)}">溫習這張卡</button>`:""}
  </article>`}function Ui(e){return`${e.readerId?'<div id="reader-view"><p role="status">正在載入正文…</p></div>':""}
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
  </details>`}async function An(e,t){let a=await wt(st(e.readerId),"application/json",t),n=Nt(await a.json(),e);if(!n)throw new Error("Invalid reader");let r;if(e.studyId)try{let s=await wt(st(e.studyId),"application/json",t);r=Yt(await s.json(),e,n)}catch{}return{blocks:n,study:r}}async function Gi(e,t,a,n,r,s,i){let l=e.querySelector("#page-view"),y=e.querySelector("#reader-view"),c=e.querySelector("#show-reader"),v=e.querySelector("#show-page"),k=S=>{y&&(y.hidden=!S,l.hidden=S,S||(y.querySelector("audio")?.pause(),e.querySelector(".reader-scan").open=!0,i()),c.setAttribute("aria-pressed",String(S)),v.setAttribute("aria-pressed",String(!S)))};if(c?.addEventListener("click",()=>k(!0)),v?.addEventListener("click",()=>k(!1)),!!y)try{let[{blocks:S,study:m},$]=await Promise.all([s,n]);if(!a())return;Wi(y,S,m,m?"正文及註音已對照原頁。圖像及附註可在「原頁」查看。":"此處顯示已核對的日文正文。註音、圖像及附註可在「原頁」查看。",$);let x=us($?.audio,t,S,r);x.length&&Aa(y.querySelector(".reader-body"),x,st(r),Ba)}catch{if(!a())return;k(!1),c.disabled=!0,e.querySelector(".reader-switch").insertAdjacentHTML("afterend",'<p class="content-origin" role="status">文字版暫未能載入，可查看原頁。</p>')}}function Ji(e){if(typeof e?.title!="string"||!e.title.trim())return"";let t=e.titleTokens;return`<h3 class="official-reader-title" lang="ja">${Array.isArray(t)&&t.map(n=>typeof n=="string"?n:n?.text).join("")===e.title&&t.every(n=>typeof n=="string"||typeof n?.reading=="string"&&/^[ぁ-ゖー]+$/u.test(n.reading))?t.map(n=>typeof n=="string"?o(n):`<ruby>${o(n.text)}<rt>${o(n.reading)}</rt></ruby>`).join(""):o(e.title)}</h3>
    ${typeof e.guide=="string"?`<p class="official-reading-guide">${o(e.guide)}</p>`:""}`}function us(e,t,a,n){if(!n||e?.audioId!==n||!Number.isFinite(e.duration)||!Array.isArray(e.pages?.[t.assetId]))return[];let r=new Map(a.map((i,l)=>[i.id,l])),s=e.pages[t.assetId];return s.every((i,l)=>i&&r.has(i.id)&&Number.isFinite(i.start)&&Number.isFinite(i.end)&&i.start>=0&&i.end>i.start&&i.end<=e.duration&&(l===0||r.get(s[l-1].id)<r.get(i.id)&&s[l-1].end<=i.start))?s:[]}function Wi(e,t,a,n,r){e.innerHTML=`${Ji(r)}<div class="reader-controls" role="group" aria-label="正文文字大小">
    <button type="button" id="reader-smaller" aria-label="縮小正文字體">A−</button>
    <button type="button" id="reader-larger" aria-label="放大正文字體">A＋</button>
  </div>
  <div class="reader-body" lang="ja"></div>
  <p class="content-origin">${o(n)}</p>`,a?ja(e,a):Sa(e,t);let s=1.2,i=l=>{s=Math.min(2.4,Math.max(1,s+l)),e.querySelector(".reader-body").style.fontSize=`${s}rem`};e.querySelector("#reader-smaller").addEventListener("click",()=>i(-.2)),e.querySelector("#reader-larger").addEventListener("click",()=>i(.2))}async function Qi(e,t,a){let n=e.querySelector("#source-page-frame"),r=100,s=i=>{r=Math.max(50,Math.min(250,r+i));let l=n.querySelector("img");l&&(l.style.width=`${r}%`)};e.querySelector("#page-zoom-in").addEventListener("click",()=>s(25)),e.querySelector("#page-zoom-out").addEventListener("click",()=>s(-25));try{let i=await a.load(t.assetId,"image/");if(!i)return;let l=`${t.label}原文，PDF 第 ${t.page} 頁，印刷頁 ${t.printedPage}`;n.innerHTML=`<img src="${i}" alt="${o(l)}" id="original-page-image">`,s(0)}catch{a.isCurrent()&&(n.innerHTML="<p>原頁尚未下載，請連線本機服務後重試。</p>")}}async function Na(e,t,a,n){let r=t.modules.reading;if(!r.available){e.innerHTML='<div class="course-empty"><h3>未有閱讀資料</h3><p>可先使用本課生字、文法與原創練習。</p></div>';return}let s=r.pages||[],i=s.find(te=>`p-${te.page}`===n),l=i||s[0],y=st(r.assetId)+(l?`#page=${encodeURIComponent(l.page)}`:""),c=t.modules.listening,v=r.kind==="dialogue",k=ls(t.key,r.learningId),S=l?.readerId?An(l):null;e.innerHTML=`<section class="original-section">
    <p class="content-origin">${v?"原課本會話":"原課本"} · 私人本機來源</p>
    ${l&&(c.audioId||c.online)?`<details class="reading-narration"><summary>${v?"會話原聲":"課文朗讀"}</summary><div class="narration-content"></div></details>`:""}
    ${s.length>1?`<nav class="reader-pages" aria-label="本篇閱讀頁">
      ${s.map(te=>`<a href="${we(t.key,"reading",`p-${te.page}`)}"
        ${te===l?'aria-current="page"':""}>原書第 ${o(te.printedPage)} 頁</a>`).join("")}
      </nav>`:""}
    ${n&&!i&&l?'<p class="course-note" role="status">找不到指定閱讀頁，已開啟本篇第一頁。</p>':""}
    ${l?Ui(l):"<p>原文尚待核對。</p>"}
    ${r.learningId?'<details class="official-learning"><summary>課文繁中翻譯同理解練習</summary><div></div></details>':""}
    ${ps}
    ${gs(t,y)}
  </section>`;let m=e.querySelector(".official-learning");m?.addEventListener("toggle",async()=>{let te=m.querySelector("div");if(!(!m.open||te.hasChildNodes())){te.textContent="正在載入課文練習…";try{let ae=await Promise.all(s.filter(I=>I.readerId).map(I=>I===l?S:An(I))),z=yn(await k,ae,t);if(!z)throw new Error("Unavailable textbook practice");if(!a.isCurrent())return;Et(te,z,{official:!0,mode:"translation",vocabulary:a.vocabulary,accountId:a.getAccountId()})}catch{a.isCurrent()&&(te.textContent="課文譯文及練習暫未能載入。")}}});let $=e.querySelector(".reading-narration");$?.addEventListener("toggle",()=>{if(!$.open){$.querySelector("audio")?.pause();return}let te=$.querySelector(".narration-content");te.hasChildNodes()||(c.audioId?qn(te,c,a):ms(te,c.online))});let x=[[r.assetId,"application/pdf"]];r.learningId&&x.push([r.learningId,"application/json"]),r.learningId&&c.audioId&&x.push([c.audioId,"audio/"]);for(let te of r.pages||[])x.push([te.assetId,"image/"]),te.readerId&&x.push([te.readerId,"application/json",te]),te.studyId&&x.push([te.studyId,"application/json",te]);let _=fs(e,x,a.isCurrent);if(l){let te,ae=()=>te??(te=Qi(e,l,a)),z=e.querySelector(".reader-scan");z.addEventListener("toggle",()=>{!z.open||l.readerId||ae()}),await Gi(e,l,a.isCurrent,k,c.audioId,S,ae)}a.isCurrent()&&await _()}var ps=`<div class="private-source-actions">
  <button type="button" id="download-private">準備本課閱讀離線副本</button></div>
  <p class="private-offline-status" id="private-offline-status" role="status">正在檢查閱讀離線副本…</p>`;function fs(e,t,a){let n=e.querySelector("#private-offline-status"),r=async()=>{let i=await Promise.all(t.map(async([l,y,c])=>{let v=await Ha(st(l));if(!v?.headers.get("Content-Type")?.startsWith(y))return!1;if(!c)return!0;try{let k=await v.json();if(l!==c.studyId)return!!Nt(k,c);let S=await Ha(st(c.readerId)),m=S&&Nt(await S.json(),c);return!!Yt(k,c,m)}catch{return!1}}));a()&&(n.textContent=i.every(Boolean)?"本課閱讀副本已可離線使用。":i.some(Boolean)?"已儲存部分閱讀資料，整課閱讀副本尚未完成。":"本課閱讀尚未準備離線副本。")},s=e.querySelector("#download-private");return s.addEventListener("click",async()=>{s.disabled=!0,n.textContent="正在準備本課閱讀離線副本…";try{for(let[i,l]of t)await wt(st(i),l);await r()}catch{a()&&(n.textContent="離線下載未完成，請保持本機服務連線後重試。")}finally{s.disabled=!1}}),r}function Xi(e,t){let a=!0,n=()=>a&&e.isConnected;return t.then(r=>{let s=r?.reading;if(!n()||!s?.pages?.length)return;let i=[];s.learningId&&i.push([s.learningId,"application/json"]),r.listening?.audioId&&i.push([r.listening.audioId,"audio/"]);for(let l of s.pages)l.readerId&&i.push([l.readerId,"application/json",l]),l.studyId&&i.push([l.studyId,"application/json",l]);i.length&&(e.innerHTML=ps,fs(e,i,n)())}),()=>{a=!1}}function gs(e,t){let a=e.local.guide;return!t&&!a?"":`<details class="course-references"><summary>資料來源</summary>
    <div class="private-source-actions">
      ${t?`<a class="original-reference" href="${o(t)}" target="_blank" rel="noopener">課本原頁 ↗</a>`:""}
      ${a?`<a href="${st(a.assetId)}" target="_blank" rel="noopener">學習輔導用書 · 未核對 ↗</a>`:""}
    </div>
  </details>`}function Ba(){let e=1;try{let t=Number(localStorage.getItem(Qt));Tn.includes(t)&&(e=t)}catch{}return e}function In(e,t){let a=e.querySelector(".narration-rate select"),n=Ba();a.value=String(n),t.defaultPlaybackRate=n,t.playbackRate=n,t.preservesPitch=!0,a.addEventListener("change",()=>{let r=Number(a.value);t.defaultPlaybackRate=r,t.playbackRate=r;try{localStorage.setItem(Qt,String(r))}catch{}}),t.addEventListener("ratechange",()=>{if(Tn.includes(t.playbackRate)){a.value=String(t.playbackRate);try{localStorage.setItem(Qt,a.value)}catch{}}})}function bs(e,t){return`<audio controls preload="${t}" src="${o(e)}">此瀏覽器未支援音訊播放。</audio>
    ${ys()}`}function ys(e="narration-rate"){return`<label class="narration-rate" for="${e}">播放速度
      <select id="${e}">${Tn.map(t=>`<option value="${t}">${t}×</option>`).join("")}</select>
    </label>`}function ms(e,t){let a=o(t.url);e.innerHTML=`<div class="online-narration">
    <p class="content-origin">課文朗讀 · 天天日文 · 需連線 · 未逐句核對</p>
    ${bs(t.url,"none")}
    <p class="course-note" role="status"></p>
    <a href="${a}" target="_blank" rel="noopener noreferrer">另開錄音 ↗</a>
  </div>`;let n=e.querySelector("audio");In(e,n);let r=e.querySelector('[role="status"]');n.addEventListener("error",()=>{r.textContent="暫時未能播放，請檢查網絡連線後再試，或另開錄音。"}),n.addEventListener("playing",()=>{r.textContent=""})}async function qn(e,t,a){let n=t.kind==="dialogue"?"原課本會話原聲":"原課本朗讀";e.innerHTML=`<p class="content-origin">${n} · 整段播放 · 未逐句核對</p>
    <p id="audio-status" role="status">正在載入音訊…</p><div id="private-audio"></div>`;let r=e.querySelector("#audio-status");try{let s=await a.load(t.audioId,"audio/");if(!s)return;let i=e.querySelector("#private-audio");i.innerHTML=bs(s,"metadata");let l=i.querySelector("audio");In(i,l);let y=()=>{a.isCurrent()&&(r.textContent="此錄音暫未能播放。")};l.addEventListener("error",y,{once:!0});let c=await Ha(st(t.audioId));l.error?y():a.isCurrent()&&(r.textContent=c?"朗讀副本已可離線播放。":"朗讀已載入，尚未儲存離線副本。")}catch{if(!a.isCurrent())return;r.textContent="音訊尚未下載，請連線本機服務後重試。";let s=document.createElement("button");s.type="button",s.textContent="重新載入錄音",s.addEventListener("click",()=>qn(e,t,a),{once:!0}),r.after(s)}}async function Wt(e,t,a){if(!t.audioId&&t.online){e.innerHTML='<section class="original-section online-material"></section>',ms(e.firstElementChild,t.online);return}if(!t.audioId){e.innerHTML='<div class="course-empty"><h3>未有可確認的聽力音訊</h3><p>可先閱讀本課教材。</p></div>';return}await qn(e,t,a)}function hs(e,{year:t,getAccountId:a}={}){let n=document.querySelector("#courses-view");if(!n||!Array.isArray(e?.lessons))return;let r=Qa(e,[],null),s=new Map(r.map(m=>[m.key,m])),l=un(a||(()=>"")).read().filter(m=>s.has(m.key)&&Object.hasOwn(Xe,m.module)),y=l[0]||(s.has("y4-intermediate-1-l05")?{key:"y4-intermediate-1-l05",module:"reading",itemId:null,readerPosition:null}:null),c=y?s.get(y.key):null,v=y?ot(y.key)?.title||Ln[y.key]:null,k=t||c?.schoolYear||4,S=m=>{let $=s.get(m.key);return`<a href="${we(m.key,m.module,m.itemId)}" data-resume-reader="${o(m.readerPosition||"")}">
      ${o(Rt($))} · ${Bt($,m.module)}</a>`};n.innerHTML=`<header class="course-heading">
    <p class="eyebrow">大家的日本語 · 第 1–4 學年</p>
    <h1>日本語溫習室</h1>
  </header>
  ${c?`<section class="course-hero course-resume" data-course-nav="recent" aria-labelledby="course-resume-title">
    <div class="course-hero-top">
      <span class="course-hero-pill" id="course-resume-title">${l.length?"繼續上次學習":"學習起點"}</span>
      <span class="course-hero-meta">${o(Rt(c))}</span>
    </div>
    <h2 class="course-hero-title" lang="ja">${v?`第 ${c.lesson} 課 · ${o(v)}`:`第 ${c.lesson} 課 · ${Bt(c,y.module)}`}</h2>
    <div class="course-hero-actions">
      <a class="course-primary course-hero-cta" href="${we(y.key,y.module,y.itemId)}" data-resume-reader="${o(y.readerPosition||"")}">
        ▶ ${l.length?`繼續${Bt(c,y.module)}`:"開始閱讀第 5 課"}
      </a>
      <a class="course-hero-sub" href="${we(y.key,"vocabulary")}">生字</a>
      <a class="course-hero-sub" href="${we(y.key,"grammar")}">文法</a>
      <a class="course-hero-sub" href="${we(y.key,"listening")}">${Xt(c)?"聆聽":"會話"}</a>
    </div>
    ${l.length>1?`<details class="course-recent-more"><summary>其他最近課堂</summary><ul>${l.slice(1).map(m=>`<li>${S(m)}</li>`).join("")}</ul></details>`:""}
  </section>`:""}
  <section class="course-browse" aria-label="瀏覽全部課程">
    <div class="course-browse-head">
      <h2>全部課程</h2>
      <nav class="course-year-cards" data-course-nav="years" aria-label="按學年瀏覽">
        ${[1,2,3,4].map(m=>`<a class="course-year-card" data-course-year="${m}" href="${rt(m)}"
          aria-expanded="${k===m}" aria-controls="course-list"><b>第 ${m} 學年</b><span>${r.filter($=>$.schoolYear===m).length} 課</span></a>`).join("")}
      </nav>
    </div>
    <div id="course-list" data-course-nav="directory" tabindex="-1">${ds(r,k)}</div>
  </section>`}async function vs({manifest:e,items:t,references:a,switchView:n,openReview:r,getReviewProgress:s,getAccountId:i,restoreLibrary:l,localPreview:y,speak:c,getReading:v,intermediateReader:k}){let S=document.querySelector("#courses-view"),m=document.querySelector("#lesson-view"),$=document.querySelector("#lesson-route-heading"),x=document.querySelector("#lesson-route-content"),{reader:_,loadMetadata:te}=k,ae=u=>t.filter(g=>g.type==="vocabulary"&&tt(g)===u);_.useCourse({vocabulary:ae,getReading:v});let z,I,ie,B;m.addEventListener("play",u=>{if(u.target.tagName==="AUDIO"){z?.stop();for(let g of m.querySelectorAll("audio"))g!==u.target&&g.pause()}},!0);let ne=document.querySelector("#remedial-view"),oe=await te();y&&Ki(oe?.lessons);let p=Qa(e,t,oe?.lessons),K=new Map(p.map(u=>[u.key,u])),V=new Map(p.map((u,g)=>[u.key,g])),M=un(i),E=null,D=null;function j(){if(E)return E;E=dr(p,t),D=new Map(E.map(g=>[g.id,g]));let u=new Map;for(let g of E)u.set(g.lessonKey,(u.get(g.lessonKey)||0)+1);for(let g of p){let w=u.get(g.key)||0;Object.assign(g.modules.exercises,{available:w>=5,count:w,review:w>=5?"unverified":"missing",evidence:"原創練習（AI 輔助），依據本課的學校詞彙、文法與例句編製。"})}return E}for(let u of p){let g=u.modules.vocabulary.count+u.modules.grammar.count;Object.assign(u.modules.exercises,{available:g>=5,count:g,review:g>=5?"unverified":"missing",evidence:"原創練習（AI 輔助），依據本課的學校詞彙、文法與例句編製。"})}let h=Fi(),O=[],L=0,Se=!0,se,fe,ee,Ie;function he(){let u=[...m.querySelectorAll(".reader-body")].find(w=>w.getClientRects().length);if(u?.getClientRects().length&&u.getBoundingClientRect().top<window.innerHeight){let w=u.querySelector("[data-sentence-id]")?"[data-sentence-id]":"[data-block-id]",P=[...u.querySelectorAll(w)].find(Z=>Z.getBoundingClientRect().bottom>100);if(P)return P.dataset.sentenceId||P.dataset.blockId}return[...m.querySelectorAll("[data-reading-position]")].find(w=>{let P=w.getBoundingClientRect();return P.top<window.innerHeight&&P.bottom>100})?.dataset.readingPosition||null}function Ne(u,g=null){K.has(u.key)&&M.remember({key:u.key,module:u.module,itemId:u.itemId,readerPosition:g})}function le(u){if(fe===location.href){if(se.view==="courses"){let g=dn("courses");oa("courses",{scroll:window.scrollY,link:u?.getAttribute("href")||g?.link,linkSection:u?u.closest("[data-course-nav]")?.dataset.courseNav:g?.linkSection,linkKind:u?u.dataset.courseFocus:g?.linkKind})}if(se.view==="lesson"){let g=se.module==="reading"?he():null;oa("lesson",{scroll:window.scrollY,readerPosition:g}),g&&M.read()[0]?.readerPosition!==g&&Ne(se,g)}}}S.addEventListener("click",u=>{let g=u.target.closest("a");!g||u.defaultPrevented||u.button!==0||u.ctrlKey||u.metaKey||u.shiftKey||u.altKey||(ee=g.dataset.resumeReader||null,le(g))}),m.addEventListener("click",u=>{u.target.closest('a[href^="#/"]')&&le()}),window.addEventListener("scroll",()=>{clearTimeout(Ie);let u=location.href;Ie=setTimeout(()=>{u===location.href&&le()},100)},{passive:!0});let X=()=>{let u=ot(se?.key);return!y&&u&&!u.publicReader&&se.module==="reading"};window.addEventListener("pagehide",()=>{le(),z?.stop(),I?.dispose(),I=void 0,ie?.dispose(),ie=void 0,B?.dispose(),B=void 0,_.stop(),X()&&(++L,_.show({view:"courses"}))}),window.addEventListener("pageshow",u=>{u.persisted&&X()&&Re()}),window.addEventListener("jp-study-account-changed",()=>{se?.view==="courses"&&Le(se.year),(X()||!y&&!vt(se)&&["reading","listening"].includes(se?.module))&&Re()}),window.addEventListener("jp-study-reference-loaded",u=>{if(se?.module!=="grammar"||se.key!==u.detail)return;let g=m.querySelector(".lesson-references");if(!g)return;J(g,se.key);let w=m.querySelector("[data-missing-source]"),P=w&&document.getElementById(`source-${se.itemId}`);P&&g.contains(P)&&(w.remove(),P.focus())});function Te(){try{localStorage.setItem(on,JSON.stringify(h))}catch{Se=!1}}function Le(u){let g=M.read().filter(b=>K.has(b.key)&&Object.hasOwn(Xe,b.module)),w=g[0]||(K.has("y4-intermediate-1-l05")?{key:"y4-intermediate-1-l05",module:"reading",itemId:null,readerPosition:null}:null),P=w?K.get(w.key):null,Z=w?ot(w.key)?.title||Ln[w.key]:null,ge=u||P?.schoolYear||4,$e=b=>{let A=K.get(b.key);return`<a href="${we(b.key,b.module,b.itemId)}" data-resume-reader="${o(b.readerPosition||"")}">
        ${o(Rt(A))} · ${Bt(A,b.module)}</a>`};S.innerHTML=`<header class="course-heading">
      <p class="eyebrow">大家的日本語 · 第 1–4 學年</p>
      <h1>日本語溫習室</h1>
    </header>
    ${P?`<section class="course-hero course-resume" data-course-nav="recent" aria-labelledby="course-resume-title">
      <div class="course-hero-top">
        <span class="course-hero-pill" id="course-resume-title">${g.length?"繼續上次學習":"學習起點"}</span>
        <span class="course-hero-meta">${o(Rt(P))}</span>
      </div>
      <h2 class="course-hero-title" lang="ja">${Z?`第 ${P.lesson} 課 · ${o(Z)}`:`第 ${P.lesson} 課 · ${Bt(P,w.module)}`}</h2>
      <div class="course-hero-actions">
        <a class="course-primary course-hero-cta" href="${we(w.key,w.module,w.itemId)}" data-resume-reader="${o(w.readerPosition||"")}">
          ▶ ${g.length?`繼續${Bt(P,w.module)}`:"開始閱讀第 5 課"}
        </a>
        <a class="course-hero-sub" href="${we(w.key,"vocabulary")}">生字</a>
        <a class="course-hero-sub" href="${we(w.key,"grammar")}">文法</a>
        <a class="course-hero-sub" href="${we(w.key,"listening")}">${Xt(P)?"聆聽":"會話"}</a>
      </div>
      ${g.length>1?`<details class="course-recent-more"><summary>其他最近課堂</summary><ul>${g.slice(1).map(b=>`<li>${$e(b)}</li>`).join("")}</ul></details>`:""}
    </section>`:""}
    <section class="course-browse" aria-label="瀏覽全部課程">
      <div class="course-browse-head">
        <h2>全部課程</h2>
        <nav class="course-year-cards" data-course-nav="years" aria-label="按學年瀏覽">
          ${[1,2,3,4].map(b=>`<a class="course-year-card" data-course-year="${b}" href="${rt(b)}"
            aria-expanded="${ge===b}" aria-controls="course-list"><b>第 ${b} 學年</b><span>${p.filter(A=>A.schoolYear===b).length} 課</span></a>`).join("")}
        </nav>
      </div>
      <div id="course-list" data-course-nav="directory" tabindex="-1">${ds(p,ge)}</div>
    </section>`}function qe(u={}){h=ur(h,j(),{...u,reviewCards:s().cards}),Te(),bt(location.hash).view!=="remedial"?location.hash="/remedial":(Me(),ne.querySelector("#question-prompt")?.focus())}function J(u,g){let w=a.filter(P=>tt(P)===g);u.innerHTML=w.length?`<h3>學校補充資料</h3>
      <div class="course-material-list">${w.map(is).join("")}</div>`:""}async function Ce(u){let g=K.get(u.key),w=u.module;if(!g){$.replaceChildren(),x.innerHTML=`<h1>找不到這課</h1>${rs}`;return}if(vt(u)&&w==="reading")return $.replaceChildren(),x.replaceChildren(),_.documentTitle;let P=ot(g.key);if(P&&w==="listening")return $.replaceChildren(),I=Kr(x,{lesson:g,metadata:P,module:g.modules.listening,assetUrl:st,privateFetch:wt,openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),applyRate:G=>{try{let be=Number(localStorage.getItem(Qt));be>=.5&&be<=2&&(G.playbackRate=be)}catch{}},getRate:()=>{try{return Number(localStorage.getItem(Qt))||1}catch{return 1}}}),I.focusTarget;if(P&&["vocabulary","grammar","exercises"].includes(w)){$.replaceChildren();let G=w==="exercises"?[]:t.filter(F=>F.type===w&&tt(F)===g.key),be=w==="exercises"?t.filter(F=>F.type==="grammar"&&tt(F)===g.key):[],De=w==="grammar"?a.filter(F=>tt(F)===g.key):[],q=w==="exercises"?j().filter(F=>F.lessonKey===g.key):[];return B=Zr(x,{lesson:g,metadata:P,type:w,records:G,grammarRecords:be,references:De,lessonQuestions:q,reviewProgress:s(),itemId:u.itemId,openReview:r,openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),savePosition:()=>le(),speak:c}),B.focusTarget}if(w==="reading"){$.replaceChildren();let G=V.get(g.key);return ie=ns(x,{lesson:g,catalog:p,previousLesson:p[G-1]||null,nextLesson:p[G+1]||null,assetUrl:st,privateFetch:wt,fetchPublicReading:async be=>{let De=await fetch(`data/reading/${encodeURIComponent(be)}.json`);return De.ok?De.json():null},openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),getVocabulary:be=>ae(be),getAccountId:i,getRate:()=>Ba(),setRate:be=>{try{localStorage.setItem(Qt,String(be))}catch{}}}),ie.focusTarget}if(ua(g)&&["vocabulary","grammar","listening","exercises"].includes(w)){$.replaceChildren();let G=V.get(g.key),be=w==="vocabulary"||w==="grammar"?t.filter(N=>N.type===w&&tt(N)===g.key):[],De=w==="grammar"?a.filter(N=>tt(N)===g.key):[],q=g.modules[w],F=w==="listening"?async N=>{let T=L,de={isCurrent:()=>T===L,getAccountId:i,vocabulary:ae(g.key),async load(Ve,U){let Oe=await(await wt(st(Ve),U)).blob();if(!de.isCurrent())return null;let Ae=URL.createObjectURL(Oe);return O.push(Ae),Ae}};if(q.online?.shared){de.isCurrent()&&N.insertAdjacentHTML("beforeend",`<p><a class="y13-link-btn" href="${we(g.key,"reading")}">睇課文及播放本段 →</a></p>`);return}if(!g.reading){await Wt(N,q,de);return}let re=g.local.reading?.kind==="dialogue"&&g.local.reading.pages.some(Ve=>Ve.readerId),Pe=!!(q.audioId||q.online||re),ve='<div class="lesson-reading-practice"><p role="status">正在載入本課練習…</p></div>';N.innerHTML=`${Pe?'<div class="lesson-original"></div>':""}${ve}`;let Fe=N.querySelector(".lesson-original"),Ye=N.querySelector(".lesson-reading-practice"),We=async()=>{try{let Ve=$t(v?.(g.reading),g.key);if(!Ve){let U=await fetch(g.reading,{cache:"no-cache"});if(!U.ok)throw new Error("Missing reading lesson");Ve=$t(await U.json(),g.key)}if(!Ve)throw new Error("Invalid reading lesson");if(!de.isCurrent())return;z=Et(Ye,Ve,{mode:u.mode,listening:!0,vocabulary:de.vocabulary,accountId:i(),speak:c&&(U=>(N.querySelectorAll("audio").forEach(He=>He.pause()),c(U)))})}catch{de.isCurrent()&&(Ye.innerHTML='<p class="course-note" role="status">暫時未能載入本課練習。</p>')}};await Promise.all([We(),Fe&&(re?Na(Fe,g,de,u.itemId):Wt(Fe,q,de))])}:void 0;return w==="exercises"&&j(),B=Sn(x,{lesson:g,catalog:p,previousLesson:p[G-1]||null,nextLesson:p[G+1]||null,type:w,records:be,references:De,itemId:u.itemId,openReview:r,openTools:()=>document.querySelector("#open-tools-btn, [data-open-tools]")?.click()||document.querySelector("#tools-dialog")?.showModal?.(),savePosition:()=>le(),speak:c,startLessonExercises:()=>qe({lessonKey:g.key}),mountListening:F}),B.focusTarget}let Z=g.modules[w],ge=V.get(g.key),$e=(G,be)=>G?`<a href="${we(G.key,w)}">${be}<small>${o(Rt(G))}</small></a>`:"";$.innerHTML=`<a class="back-link" href="${rt(g.schoolYear,g.key)}">← 第 ${g.schoolYear} 學年</a>
      <header class="course-heading"><p class="eyebrow">${o(g.book)} · 第 ${g.schoolYear} 學年</p>
      <h1>第 ${g.lesson} 課</h1></header>
    <nav class="lesson-modules" aria-label="本課學習活動">
      ${os(g).map(([G,be])=>`<a href="${we(g.key,G)}" ${G===w?'aria-current="page"':""}>
        ${be}</a>`).join("")}
    </nav>
    <div class="module-heading"><h2>${o(Z.title||Bt(g,w))}</h2></div>
    ${Z.evidence?`<p class="course-note">${o(Z.evidence)}</p>`:""}`,x.innerHTML=`<div id="lesson-module-content"></div>
    <footer class="lesson-footer">
      ${w!=="exercises"&&g.modules.exercises.available?`<a href="${we(g.key,"exercises")}">用五題重溫這課 →</a>`:""}
      <button type="button" id="open-lesson-cards">本課溫習卡</button>
    </footer>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${$e(p[ge-1],"← 上一課")}${$e(p[ge+1],"下一課 →")}
    </nav>`,m.querySelector("#open-lesson-cards").addEventListener("click",()=>r(g,w));let b=m.querySelector("#lesson-module-content");if(w==="vocabulary"||w==="grammar"){let G=t.filter(be=>be.type===w&&tt(be)===g.key);if(b.innerHTML=`<p class="content-origin">學校教材 · ${Z.count} 項</p>
        <div class="course-material-list">${G.map(is).join("")}</div>
        ${w==="grammar"?'<div class="lesson-references"></div>':""}`,w==="grammar"&&J(b.querySelector(".lesson-references"),g.key),b.addEventListener("click",be=>{let De=be.target.closest("[data-material-review]");De&&(le(),r(g,w,De.dataset.materialReview))}),u.itemId){let be=document.getElementById(`source-${u.itemId}`);if(be&&b.contains(be))return be;b.insertAdjacentHTML("afterbegin",'<p class="course-note" role="status" data-missing-source>這課暫未找到指定項目，可查看下方教材。</p>')}return}if(w==="exercises"){j(),b.innerHTML=`<article class="exercise-intro"><p class="content-origin">原創練習 · 可選題目 ${Z.count} 題</p>
        <p>作答後可查看繁中解說、教材例句與原課連結。</p>
        <button class="course-primary" id="start-lesson-exercises" ${Z.available?"":"disabled"}>開始本課五題</button>
        ${Xt(g)&&g.reading?`<p><a href="${we(g.key,"reading")}?mode=questions">做本課閱讀理解 →</a></p>`:""}</article>`,b.querySelector("button").addEventListener("click",()=>qe({lessonKey:g.key}));return}let A=L,H={isCurrent:()=>A===L,getAccountId:i,vocabulary:ae(g.key),async load(G,be){let q=await(await wt(st(G),be)).blob();if(!H.isCurrent())return null;let F=URL.createObjectURL(q);return O.push(F),F}};if(w==="listening"&&Z.online?.shared){H.isCurrent()&&b.insertAdjacentHTML("beforeend",`<p><a href="${we(g.key,"reading")}">睇課文及播放本段 →</a></p>`);return}if(!g.reading){w==="reading"&&await Na(b,g,H,u.itemId),w==="listening"&&await Wt(b,Z,H);return}let ue=w==="listening"&&g.local.reading?.kind==="dialogue"&&g.local.reading.pages.some(G=>G.readerId),ke=w==="reading"?!!Z.pages?.some(G=>G.readerId):!!(Z.audioId||Z.online||ue),ce='<div class="lesson-reading-practice"><p role="status">正在載入本課練習…</p></div>';b.innerHTML=`${ke?'<div class="lesson-original"></div>':""}
      ${ce}
      ${w==="reading"&&!ke?gs(g,Z.assetId&&st(Z.assetId)):""}`;let xe=b.querySelector(".lesson-original"),Ee=b.querySelector(".lesson-reading-practice"),Y=async()=>{try{let G=$t(v?.(g.reading),g.key);if(!G){let be=await fetch(g.reading,{cache:"no-cache"});if(!be.ok)throw new Error("Missing reading lesson");G=$t(await be.json(),g.key)}if(!G)throw new Error("Invalid reading lesson");if(!H.isCurrent())return;z=Et(Ee,G,{mode:u.mode,listening:w==="listening",vocabulary:H.vocabulary,accountId:i(),speak:c&&(be=>(b.querySelectorAll("audio").forEach(De=>De.pause()),c(be)))})}catch{H.isCurrent()&&(Ee.innerHTML='<p class="course-note" role="status">暫時未能載入本課練習。</p>')}};await Promise.all([Y(),xe&&(w==="reading"||ue?Na(xe,g,H,u.itemId):Wt(xe,Z,H))])}function ye(u,g,w){let P=K.get(u.lessonKey),Z=we(u.lessonKey,u.module,u.sourceId),ge=we(u.lessonKey,u.exampleModule,u.exampleSourceId);return`<div class="question-feedback" ${g.correct?"":"data-incorrect"}>
      <h3 id="question-feedback-title" tabindex="-1">${g.correct?"答對了":"正確答案"} · ${o(u.options.find($e=>$e.id===u.answerId).text)}</h3>
      <p>${o(u.explanationZh)}</p>
      <blockquote class="feedback-example"><p lang="ja">${o(u.example.ja)}</p><p>${o(u.example.zh)}</p></blockquote>
      <div class="feedback-links"><a href="${Z}">回看 ${o(Rt(P))} · ${Xe[u.module]} →</a>
      ${ge===Z?"":`<a href="${ge}">查看教材例句 →</a>`}</div>
      <button type="button" class="course-primary" id="next-question">${w===4?"查看五題結果":"下一題"}</button>
    </div>`}function Me(){j();let u=h.session;u&&!u.ids.every(P=>D.has(P))&&(h={...h,session:null},Te(),u=null);let g=`<div class="pillar-switcher" role="navigation" aria-label="溫習功能切換">
      <button type="button" data-sub-view="review">閃卡溫習</button>
      <button type="button" class="active" data-sub-view="remedial" aria-current="page">五題補弱</button>
    </div><header class="course-heading"><p class="eyebrow">原創練習 · AI 輔助</p>
      <h1>五題快速補弱</h1></header>`,w=Object.keys(h.wrong).filter(P=>D.has(P)).length;if(!u||u.finished){let P=u?.finished?`<article class="remedial-result"><h2 tabindex="-1">完成五題</h2>
        <p><b>${Object.values(u.answers).filter(Z=>Z.correct).length} / 5</b> 答對</p>
        <ol>${u.ids.map(Z=>{let ge=D.get(Z);return`<li>${u.answers[Z].correct?"答對":"答錯"} · ${o(ge.prompt)}
          <a href="${we(ge.lessonKey,ge.module,ge.sourceId)}">${o(Rt(K.get(ge.lessonKey)))}</a></li>`}).join("")}</ol></article>`:"";ne.innerHTML=`${g}${P}<div class="remedial-start">
        <h2>選擇練習方式</h2>
        <button type="button" class="course-primary" id="start-quick">開始跨學年五題</button>
        <button type="button" id="start-wrong">跨學年錯題優先</button>
        <p>原創錯題 ${w} 題 · 已完成 ${h.completed} 組</p>
        <p class="course-note">錯題優先會參考溫習卡及原創題的答錯紀錄。少於五題時會加入標示為「補充溫習」的題目。</p>
      </div>${ss}`,ne.querySelector("#start-quick").addEventListener("click",()=>qe()),ne.querySelector("#start-wrong").addEventListener("click",()=>qe({wrongOnly:!0}))}else{let P=D.get(u.ids[u.index]),Z=u.answers[P.id],ge=K.get(P.lessonKey),$e=u.supplementIds.includes(P.id)?"補充溫習":u.wrongOnly?"錯題重試":"原創題";ne.innerHTML=`${g}<article class="remedial-card">
        <div class="remedial-meta"><b>第 ${u.index+1} / 5 題</b><span>${$e}</span></div>
        <p>${o(Rt(ge))} · ${Xe[P.module]}</p>
        <h2 id="question-prompt" tabindex="-1">${o(P.prompt)}</h2>
        <div class="question-options" role="group" aria-labelledby="question-prompt">${P.options.map(b=>{let A=Z?b.id===P.answerId?"option-correct":b.id===Z.answerId?"option-wrong":"":"";return`<button type="button" data-answer="${b.id}" ${Z?"disabled":""} class="${A}">${o(b.text)}
            ${A==="option-correct"?" ✓":""}</button>`}).join("")}</div>
        ${Z?ye(P,Z,u.index):""}
      </article>
      <button type="button" id="new-remedial-session">另開一組跨年五題</button>${ss}`,ne.querySelectorAll("[data-answer]").forEach(b=>b.addEventListener("click",()=>{h=pr(h,j(),b.dataset.answer,s().cards),Te(),Me(),ne.querySelector("#question-feedback-title")?.focus()})),ne.querySelector("#next-question")?.addEventListener("click",()=>{h=fr(h),Te(),Me(),ne.querySelector("#question-prompt, .remedial-result h2")?.focus()}),ne.querySelector("#new-remedial-session").addEventListener("click",()=>qe())}ne.querySelector("#remedial-storage-status").textContent=Se?"補弱練習進度儲存在此瀏覽器。":"瀏覽器未能儲存補弱進度，重新載入後可能遺失。"}async function Re(){let u=bt(location.hash),g=se,w=++L;z?.stop(),z=void 0,I?.dispose(),I=void 0,ie?.dispose(),ie=void 0,B?.dispose(),B=void 0,se=u,fe=location.href;let P=dn(u.view),Z=ee;ee=null;let ge=!g&&_.root&&!_.root.hidden&&vt(u)&&u.module==="reading",$e=_.show(u);m.querySelectorAll("audio").forEach(A=>{_.root?.contains(A)||A.pause()}),O.forEach(A=>URL.revokeObjectURL(A)),O=[];let b=u.view==="missing"?"lesson":u.view;if(n(b,{route:!1,lesson:K.get(u.key),preserveScroll:ge}),b==="courses")if(Le(u.year),P){let A=[...S.querySelectorAll("a")].find(ue=>ue.getAttribute("href")===P.link&&ue.closest("[data-course-nav]")?.dataset.courseNav===P.linkSection&&ue.dataset.courseFocus===P.linkKind),H=A?.closest("details");H&&(H.open=!0),A?.focus({preventScroll:!0}),window.scrollTo(0,P.scroll)}else u.lesson?[...S.querySelectorAll(".lesson-tile")].find(A=>A.dataset.lessonKey===u.lesson)?.querySelector("h3 a").focus():u.year&&g?.view==="courses"&&S.querySelector("#year-lessons-title")?.focus();if(b==="library"&&l(u,P),b==="remedial"&&Me(),u.view==="lesson"){let A=u.module==="reading"&&ot(u.key)?.pages.some(ke=>`p-${ke.page}`===u.itemId)?u.itemId:null,H=Z||P?.readerPosition||A;Ne(u,H||null);let ue=await Ce(u);if(H&&await $e,w!==L||ge&&!P&&!H)return;if(H){let ke=[...m.querySelectorAll("[data-sentence-id], [data-block-id], [data-reading-position]")].find(ce=>ce.getClientRects().length&&(ce.dataset.sentenceId===H||ce.dataset.blockId===H||ce.dataset.readingPosition===H));ke?ke.scrollIntoView({block:"start"}):P&&window.scrollTo(0,P.scroll)}else P?(ue?.focus({preventScroll:!0}),window.scrollTo(0,P.scroll)):ue?.focus()}u.view==="missing"&&($.replaceChildren(),x.innerHTML=`<h1>找不到這個頁面</h1>${rs}`)}history.scrollRestoration="manual",window.addEventListener("hashchange",Re),await Re()}var eo=300*1e3;function ks(){let e=document.querySelector("#offline-status"),t=document.querySelector("#pwa-update"),a=document.querySelector("#pwa-update-now"),n=document.querySelector("#pwa-update-later"),r=document.querySelector("#check-for-update-button"),s=document.querySelector("#update-check-status"),i=document.querySelector("#offline-download"),l=document.querySelector("#offline-cancel"),y=document.querySelector("#offline-remove"),c=document.querySelector("#offline-progress"),v=document.querySelector("#offline-size"),k=document.querySelector("#offline-connection");if(!e||!t||!r||!s)return;if(!("serviceWorker"in navigator)){e.textContent="此瀏覽器未能儲存基本教材副本。",e.dataset.state="incomplete",r.disabled=!0;return}let S,m=0,$=!1,x=!1,_=!1,te=!1,ae,z=!1,I=()=>navigator.serviceWorker.controller||S?.active,ie={online:"未下載基本教材。",ready:"基本教材已可離線使用。",incomplete:"基本教材副本未完整，請連線後重新下載。",removed:"已移除基本教材副本。"},B={quota:"儲存空間不足，下載未完成。",network:"下載未完成，請檢查連線後重試。",storage:"目前無法讀寫離線儲存，請稍後重試。"};function ne(){let O=navigator.onLine;k.hidden=O;let{ready:L,state:Se,downloading:se,updateAvailable:fe,readerMissing:ee,completed:Ie=0,total:he=0,bytes:Ne,estimatedBytes:le,error:X,cancelled:Te}=ae||{},Le=L?"舊版基本教材仍可離線使用。":"",qe=ie[Se]||"正在檢查基本教材的離線狀態…";ee&&L&&(qe="基本教材已可離線使用。公開課文尚未下載。"),fe&&L&&(qe="有新版基本教材可下載，現有副本仍可離線使用。"),Te&&(qe=`已取消下載。${Le}`),X&&(qe=`${B[X]||B.storage}${Le}`),se&&(qe=`正在下載基本教材${he?`（${Ie}／${he} 個檔案）`:""}。${Le}`),e.textContent=qe,e.dataset.state=L&&!O&&!se?"offline":Se||"checking";let J=L&&Ne?Ne:le,Ce=L&&Ne&&fe&&le?`，新版本約 ${(le/1024/1024).toFixed(1)} MB`:"";v.textContent=J?`${L&&Ne?"現有副本":"預計下載"}約 ${(J/1024/1024).toFixed(1)} MB${Ce}。`:"",c.hidden=!se,se&&he?(c.max=he,c.value=Ie):c.removeAttribute("value"),i.textContent=fe?"下載離線更新":Se==="incomplete"||ee?"重新下載基本教材":"下載基本教材",i.hidden=!!(L&&!fe&&!ee&&!se),i.disabled=!I()||!ae||!O||!!se||z,l.hidden=!se,l.disabled=z,y.hidden=!(L||Se==="incomplete")||!!se,y.disabled=z}function oe(O){let L=I();!L||z||(z=!0,ne(),L.postMessage({type:O}))}let p=(O,L="")=>{s.textContent=O,s.dataset.state=L,s.hidden=!O},K=()=>{let O=bt(location.hash),L=O.module==="reading"&&vt(O),Se=!!(S?.waiting&&navigator.serviceWorker.controller);t.hidden=!Se||L||_,!te&&(Se&&L?p("發現新版本，可在這裡更新。","available"):s.dataset.state==="available"&&p(""))},V=()=>I()?.postMessage({type:"GET_OFFLINE_STATUS"}),M=()=>{if(!(!$||x)){try{if(sessionStorage.getItem("jp-study-update-reload")==="1")return;sessionStorage.setItem("jp-study-update-reload","1")}catch{}x=!0,window.location.reload()}},E=()=>{let O=S?.waiting;return O?($=!0,O.postMessage({type:"SKIP_WAITING"}),!0):!1},D=()=>{!S||!navigator.onLine||Date.now()-m<eo||(m=Date.now(),S.update().catch(()=>{}))},j=O=>{te=!1,r.disabled=!1,O&&p(O)},h=O=>{O&&O.addEventListener("statechange",()=>{let L=navigator.serviceWorker.controller;O.state==="installed"&&S?.waiting===O&&L&&L!==O&&(te?(p("正在套用新版本…"),E()):K()),O.state==="redundant"&&te&&j("更新檢查未完成")})};navigator.serviceWorker.addEventListener("message",O=>{let L=O.data||{};if(L.type==="OFFLINE_STATUS"){let Se=ae?.ready;ae=L,z=!1,ne(),!Se&&ae.ready&&navigator.storage?.persist?.().catch(()=>{})}L.type==="UPDATE_ACTIVATED"&&M()}),navigator.serviceWorker.addEventListener("controllerchange",()=>{M(),V(),K()}),window.addEventListener("online",()=>{ne(),D(),V()}),window.addEventListener("offline",()=>{ne(),V()}),window.addEventListener("jp-study-tools-opened",V),window.addEventListener("hashchange",K),i.addEventListener("click",()=>oe("DOWNLOAD_OFFLINE")),l.addEventListener("click",()=>oe("CANCEL_OFFLINE")),y.addEventListener("click",()=>oe("REMOVE_OFFLINE")),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&D()}),a.addEventListener("click",()=>{S?.waiting&&(a.disabled=!0,E())}),n.addEventListener("click",()=>{_=!0,K()}),r.addEventListener("click",async()=>{if(!(!S||te)){if(!navigator.onLine){p("目前離線，無法檢查更新","error");return}te=!0,r.disabled=!0,p("正在檢查更新…");try{await S.update(),S.waiting?(p("正在套用新版本…"),E()):S.installing||j("已是最新版本")}catch{j("暫時無法檢查更新","error")}}}),ne(),navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"}).then(O=>{S=O;try{sessionStorage.removeItem("jp-study-update-reload")}catch{}h(O.installing),O.addEventListener("updatefound",()=>h(O.installing)),K(),navigator.serviceWorker.ready.then(V),D()}).catch(()=>{ae={state:"incomplete",error:"storage"},ne()})}function Cn(e=globalThis.navigator){let t=e?.audioSession;if(!t)return!1;try{return t.type="playback",t.type==="playback"}catch{return!1}}function to(e=globalThis.navigator,t=globalThis.matchMedia){let a=e?.userAgent||"",n=/iPad|iPhone|iPod/.test(a)||e?.platform==="MacIntel"&&(e?.maxTouchPoints||0)>1,r=n&&/Safari/.test(a)&&!/CriOS|FxiOS|EdgiOS|OPiOS/.test(a),s=!!(t?.("(display-mode: standalone)")?.matches||e?.standalone===!0),i=/Edg\//.test(a)?"edge":/Chrome\//.test(a)?"chrome":"other";return{isIOS:n,isSafari:r,isStandalone:s,browser:i}}function ao(e){return e.isIOS&&e.isSafari?{title:"將 Japanese Study 加入主畫面",content:"<ol><li>按 Safari 的「分享」按鈕。</li><li>選擇「加入主畫面」。</li><li>如有「開啟為網頁 App」選項，請啟用。</li><li>按「加入」。</li></ol>"}:e.isIOS?{title:"請使用 Safari 安裝",content:"<p>請先在 Safari 開啟這個網站，再按「分享」→「加入主畫面」。</p>"}:e.browser==="edge"?{title:"安裝 Japanese Study",content:"<p>此瀏覽器目前未提供原生安裝提示。請按右上角「⋯」→「應用程式」→「安裝此網站為應用程式」。</p>"}:e.browser==="chrome"?{title:"安裝 Japanese Study",content:"<p>此瀏覽器目前未提供原生安裝提示。請按右上角「⋮」→「投放、儲存及分享」→「安裝頁面為應用程式」。</p>"}:{title:"安裝 Japanese Study",content:"<p>此瀏覽器目前未提供原生安裝提示。請使用瀏覽器選單中的「安裝」或「加入主畫面」功能。</p>"}}function $s(){let e=document.querySelector("#install-app-button"),t=document.querySelector("#install-modal"),a=document.querySelector("#install-modal-dialog"),n=document.querySelector("#install-modal-title"),r=document.querySelector("#install-modal-content"),s=document.querySelector("#install-modal-close"),i=document.querySelector("#install-modal-confirm");if(!e||!t||!a||!n||!r||!s||!i)return;let l=null,y=null,c=()=>to(),v=()=>{e.hidden=c().isStandalone},k=()=>{t.hidden=!0,y?.isConnected&&y.focus()},S=()=>{let $=ao(c());n.textContent=$.title,r.innerHTML=$.content,y=document.activeElement,t.hidden=!1,a.focus()},m=async()=>{if(!l){S();return}let $=l;l=null;try{await $.prompt(),(await $.userChoice)?.outcome==="accepted"&&(e.hidden=!0)}catch{}};window.addEventListener("beforeinstallprompt",$=>{$.preventDefault(),l=$}),window.addEventListener("appinstalled",()=>{l=null,e.hidden=!0,k()}),window.matchMedia?.("(display-mode: standalone)").addEventListener?.("change",v),e.addEventListener("click",m),s.addEventListener("click",k),i.addEventListener("click",k),t.addEventListener("click",$=>{$.target===t&&k()}),document.addEventListener("keydown",$=>{$.key==="Escape"&&!t.hidden&&($.stopPropagation(),k())}),v()}var ws={apiKey:"AIzaSyCSdO3u3tKY2r4iCoyz43PJB_GzRur2K3Q",authDomain:"japanese-study-sync.firebaseapp.com",projectId:"japanese-study-sync",storageBucket:"japanese-study-sync.firebasestorage.app",messagingSenderId:"702979152344",appId:"1:702979152344:web:b47bb163030d4f88557aad"};var Mn="https://www.gstatic.com/firebasejs/10.14.1";async function Ss(e){let[t,a,n]=await Promise.all([import(`${Mn}/firebase-app.js`),import(`${Mn}/firebase-auth.js`),import(`${Mn}/firebase-firestore.js`)]),r=t.getApps().length?t.getApp():t.initializeApp(ws),s=a.getAuth(r),i=n.getFirestore(r);return await a.setPersistence(s,a.browserLocalPersistence),a.onAuthStateChanged(s,e),{auth:s,db:i,firestoreSdk:n,async signIn(){let l=new a.GoogleAuthProvider;l.setCustomParameters({prompt:"select_account"});try{return await a.signInWithPopup(s,l)}catch(y){throw["auth/popup-closed-by-user","auth/cancelled-popup-request"].includes(y.code)?new Error("已取消 Google 登入。"):y.code==="auth/popup-blocked"?new Error("登入視窗被封鎖，請允許彈出視窗後重試。"):new Error("Google 登入失敗，請稍後再試。")}},signOut:()=>a.signOut(s)}}var Oa="jp-study-flashcard-review-progress",fa="jp-study-guest-review-progress",Es=1;function As(e){return Object.values(jt(e).cards).some(t=>t.status||t.bookmarked)}function Tt(e){return jt(JSON.parse(JSON.stringify(jt(e))))}function js(e){let t=Date.parse(e);return Number.isFinite(t)?t:null}function ea(e,t,{preserveBookmarks:a=!0}={}){let n=jt(e),r=jt(t),s={},i=[];for(let l of new Set([...Object.keys(n.cards),...Object.keys(r.cards)])){let y=n.cards[l],c=r.cards[l];if(!y){s[l]=c;continue}if(!c){s[l]=y;continue}let v=js(y.lastReviewed),k=js(c.lastReviewed),S=y;y.status!==c.status?v!==null&&k!==null&&v!==k?S=v>k?y:c:i.push(l):k!==null&&(v===null||k>v)&&(S=c),a||(S=k!==null&&(v===null||k>v)?c:y);let m=S.lastReviewed,$=a?y.bookmarked||c.bookmarked:S.bookmarked;s[l]={...S.status?{status:S.status}:{},...$?{bookmarked:!0}:{},...m?{lastReviewed:m}:{}}}return{progress:{version:1,cards:s},conflicts:i}}function Ts(e,t,a){return{schemaVersion:Es,cardId:e,status:t.status||null,bookmarked:t.bookmarked===!0,lastReviewed:t.lastReviewed||null,updatedAt:a}}function Ls(e){let t={};for(let a of e){if(!a||a.schemaVersion!==Es||typeof a.cardId!="string")continue;let n={};["correct","incorrect"].includes(a.status)&&(n.status=a.status),a.bookmarked===!0&&(n.bookmarked=!0),typeof a.lastReviewed=="string"&&(n.lastReviewed=a.lastReviewed),(n.status||n.bookmarked||n.lastReviewed)&&(t[a.cardId]=n)}return{version:1,cards:t}}var ga=e=>`jp-study-sync-migration-${e}`,Rn=e=>`jp-study-sync-account-${e}`,Pn="jp-study-progress-owner",no=e=>encodeURIComponent(e);function Is({getProgress:e,setProgress:t,onStatus:a,onUser:n,onMigration:r,onError:s,authFactory:i=Ss,storage:l}){if(!l)try{l=globalThis.localStorage}catch{l={getItem:()=>null,removeItem:()=>{},setItem:()=>{throw new Error("本機儲存不可用")}}}let y,c=null,v=null,k=null,S=0,m,$=null,x=(E,D)=>a?.({state:E,message:D}),_=(E,D=null)=>{try{return JSON.parse(l.getItem(E)||"null")??D}catch{return D}},te=(E,D)=>l.setItem(E,JSON.stringify(D)),ae=E=>v===E&&E.generation===S,z=()=>`已同步 · ${new Intl.DateTimeFormat("zh-HK",{dateStyle:"short",timeStyle:"short"}).format(new Date)}`;function I(E){te(Rn(E.uid),{progress:E.progress,pending:[...E.pending]})}async function ie(E){let{collection:D,getDocs:j}=y.firestoreSdk,h=await j(D(y.db,"users",E.uid,"progress"));return Ls(h.docs.map(O=>O.data()))}async function B(E,D,j){let{doc:h,writeBatch:O,serverTimestamp:L}=y.firestoreSdk;for(let Se=0;Se<j.length;Se+=450){let se=O(y.db);for(let fe of j.slice(Se,Se+450))se.set(h(y.db,"users",E.uid,"progress",no(fe)),Ts(fe,D.cards[fe]||{},L()));if(await se.commit(),!ae(E))return}}async function ne(){let E=v;if(!E?.active||!E.pending.size)return!0;if(E.inFlight)return E.inFlight;let D=[...E.pending],j=Tt(E.progress);x("syncing","同步中…");let h=!1;return E.inFlight=(async()=>{try{if(await B(E,j,D),!ae(E))return!1;for(let O of D)JSON.stringify(E.progress.cards[O])===JSON.stringify(j.cards[O])&&E.pending.delete(O);return I(E),x(E.pending.size?"pending":"synced",E.pending.size?"尚未同步":z()),h=!0,!0}catch(O){return ae(E)&&(x(globalThis.navigator?.onLine===!1?"offline":"error",globalThis.navigator?.onLine===!1?"等待網絡連線":"同步失敗，請重試"),s?.(O)),!1}finally{E.inFlight=null,h&&ae(E)&&E.pending.size&&(clearTimeout(k),k=setTimeout(()=>void ne(),1200))}})(),E.inFlight}function oe(E,D=Object.keys(E.cards)){let j=v;if(j){j.progress=Tt(E),D.forEach(h=>j.pending.add(h));try{I(j)}catch(h){x("error","無法保存待同步進度"),s?.(h);return}j.active&&(x("pending","尚未同步"),clearTimeout(k),k=setTimeout(()=>void ne(),1200))}}function p(E,D,j){return E.migration||(E.migration=K(E,D,j).finally(()=>{E.migration=null})),E.migration}async function K(E,D,j){te(`jp-study-sync-backup-${E.uid}`,{createdAt:new Date().toISOString(),local:D,cloud:j}),x("pending","請選擇進度處理方式");let h=await r({local:Tt(D),cloud:Tt(j),merge:ea(D,j)});if(ae(E)){if(h!=="merge"&&h!=="cloud"){l.setItem(ga(E.uid),"deferred"),I(E),x("pending","尚未同步");return}E.progress=h==="cloud"?Tt(j):ea(E.progress,j).progress,E.pending.clear(),E.active=!0,t(E.progress),l.setItem(ga(E.uid),h==="cloud"?"cloud":"merged"),h==="merge"?oe(E.progress,Object.keys(E.progress.cards)):I(E),E.pending.size?await ne():x("synced","已同步")}}async function V(E){let D=v;if(D){D.progress=Tt(e());try{I(D)}catch(O){s?.(O)}}let j=_(Pn);clearTimeout(k);let h=++S;v=null,c=E;try{if(!c){j&&t(_(fa,{})),l.removeItem(Pn),x("guest","進度保存在此裝置"),n?.(null);return}let O=!j&&!_(Rn(c.uid))&&l.getItem(ga(c.uid))&&_(fa);!j&&!O&&te(fa,Tt(e()));let L=_(Rn(c.uid)),Se=j===c.uid?ea(e(),L?.progress||{},{preserveBookmarks:!1}).progress:Tt(O?e():L?.progress||_(fa,{})),se={uid:c.uid,generation:S,progress:Se,pending:new Set(Array.isArray(L?.pending)?L.pending.filter(Ie=>typeof Ie=="string"):[]),active:!1,inFlight:null};v=se,te(Pn,c.uid),t(Se),n?.(c),x("syncing","正在讀取雲端進度…");let fe=await ie(se);if(!ae(se))return;let ee=l.getItem(ga(se.uid));if(ee==="deferred"||!ee&&As(Se))await p(se,se.progress,fe);else{se.progress=ea(se.progress,fe,{preserveBookmarks:!1}).progress,se.active=!0,t(se.progress),I(se);for(let[Ie,he]of Object.entries(se.progress.cards))JSON.stringify(he)!==JSON.stringify(fe.cards[Ie])&&se.pending.add(Ie);I(se),se.pending.size?await ne():x("synced","已同步")}}catch(O){h===S&&x("error","同步失敗，請重試"),s?.(O)}}function M(){return y?Promise.resolve():$||($=(async()=>{try{if(y=await i(E=>{if(!y){m=E;return}return V(E)}),m!==void 0){let E=m;m=void 0,await V(E)}}catch(E){x("unavailable","同步服務暫時不可用"),s?.(E)}})().finally(()=>{$=null}),$)}return{initialise:M,async login(){if(y||await M(),!y)throw new Error("登入服務尚未準備好，請連線後再試。");return y.signIn()},async readLessonPage(E,D){if(!y||!E||c?.uid!==E||!ir(D))return null;let j=S,{doc:h,getDocFromServer:O}=y.firestoreSdk,L=await O(h(y.db,"users",E,"lessonReaders",D));return S===j&&L.exists()?L.data():null},async logout(){if(v?.active){for(;v.pending.size;)if(!await ne())throw new Error("尚有未同步進度。")}return y?.signOut()},queue:oe,flush:ne,async retry(){y||await M();let E=v;if(!E)return;let D=await ie(E);if(!ae(E))return;let j=l.getItem(ga(E.uid));if(!j||j==="deferred"){await p(E,E.progress,D);return}E.progress=ea(E.progress,D,{preserveBookmarks:!1}).progress,E.active=!0,t(E.progress);let h=Object.keys(E.progress.cards).filter(O=>JSON.stringify(E.progress.cards[O])!==JSON.stringify(D.cards[O]));h.length||E.pending.size?oe(E.progress,h):(I(E),x("synced","已同步"))},get user(){return c},get active(){return v?.active===!0}}}var ba=["127.0.0.1","localhost","[::1]"].includes(location.hostname),f={all:[],references:[],lessons:[],scopeDeck:[],deck:[],index:0,revealed:!1,quickSeen:0,seenKeys:new Set,type:["all","vocabulary","grammar"].includes(Ot("jp-study-deck-type"))?Ot("jp-study-deck-type"):"all",direction:Ot("jp-study-card-direction")==="zh-ja"?"zh-ja":"ja-zh",year:null,lesson:null,orderMode:Ot("jp-study-card-order-mode")==="random"?"random":"sequential",reviewFilter:"all",reviewProgress:jt(Jn(Oa,{})),view:"courses",library:{query:"",years:[],lessons:[],types:[]}},R=e=>document.querySelector(e),Je=e=>[...document.querySelectorAll(e)],Ke=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Za=window.matchMedia("(max-width:780px)");async function Fa(e,t){let a=await fetch(e,{cache:"default",signal:t});if(!a.ok)throw new Error(`${e} 載入失敗 (${a.status})`);return a.json()}async function ro(){let e=new AbortController,t=setTimeout(()=>e.abort(),16e3);try{let a=await Fa("./data/course-boot.json?v=fast-study-1",e.signal);if(a?.version!==1||!Array.isArray(a.manifest?.lessons)||!a.manifest.lessons.length||!a.groups)throw new Error("課程資料格式無效");for(let n of a.manifest.lessons){for(let r of["vocabulary","grammar","reference"])if(n[r]&&!Array.isArray(a.groups[n[r]]))throw new Error("課程資料不完整");if(n.reading&&a.groups[n.reading]?.key!==tt(n))throw new Error("閱讀資料不完整")}return a}finally{clearTimeout(t)}}async function so(e){try{let t=await fetch(`${e.reference}?v=year1-complete`,{cache:"no-cache"});if(!t.ok)throw new Error(`${e.reference} 載入失敗 (${t.status})`);let a=await t.json();if(!Array.isArray(a))throw new Error(`${e.reference} 格式無效`);f.references.push(...a);let n=new Map(f.lessons.map((r,s)=>[tt(r),s]));if(f.references.sort((r,s)=>n.get(tt(r))-n.get(tt(s))||r.sourceOrder-s.sourceOrder),f.view==="library"){let r=document.activeElement?.dataset.librarySource;ht(!1,{limit:Pt,open:Ua()}),r&&Je("#library-grid [data-library-source]").find(s=>s.dataset.librarySource===r)?.focus({preventScroll:!0})}window.dispatchEvent(new CustomEvent("jp-study-reference-loaded",{detail:tt(e)}))}catch(t){console.warn(t)}}var zn=!1;async function io(){try{let e=ro().catch(()=>null),t=bt(location.hash),a=null;t.view==="courses"&&(a=await Fa("./data/manifest.json?v=course-reading-2").catch(()=>null),Array.isArray(a?.lessons)&&hs(a,{year:t.year,getAccountId:()=>ya}));let n=await e,r=n?.manifest??a??await Fa("./data/manifest.json?v=course-reading-2");if(!Array.isArray(r.lessons))throw new Error("教材清單格式無效");f.lessons=r.lessons;let s=await Promise.all(r.lessons.flatMap(i=>["vocabulary","grammar"].filter(l=>i[l]).map(async l=>{let y=n?n.groups[i[l]]:await Fa(`${i[l]}?v=year1-complete`);if(!Array.isArray(y))throw new Error(`${i[l]} 格式無效`);return y.map(c=>({...c,type:l}))})));f.all=s.flat(),n&&(f.references=r.lessons.flatMap(i=>i.reference?n.groups[i.reference]:[])),ko(),zt(),f.view==="library"&&(ht(),zn=!0),R("#edit-deck").disabled=!1,await vs({manifest:r,items:f.all,references:f.references,switchView:Ga,localPreview:ba,intermediateReader:Co,getReviewProgress:()=>f.reviewProgress,openReview:oo,getAccountId:()=>ya,restoreLibrary:jo,speak:Zn,getReading:i=>n?.groups[i]}),n||r.lessons.filter(i=>i.reference).forEach(i=>void so(i))}catch(e){console.error(e),R("#card-content").innerHTML='<p class="card-prompt">資料暫時載入唔到</p><h2 style="font-size:1.5rem">請重新整理頁面</h2>',R("#answer-actions").innerHTML="",R("#courses-view").textContent="課程資料暫時載入唔到，請重新整理頁面。",Lt(e.message||"教材載入失敗，請稍後再試。")}}function oo(e,t,a){f.year=e.schoolYear,f.lesson=e.lesson,f.type=["vocabulary","grammar"].includes(t)?t:"all",f.reviewFilter="all",R("#year-select").value=String(f.year),ha(f.lesson),R("#deck-type").value=f.type,a&&f.direction==="zh-ja"&&!f.all.find(n=>n.id===a)?.meaningZh?.trim()&&(f.direction="ja-zh",R("#card-direction").value=f.direction),zt(a),Ga("review")}function Rs(){return f.all.filter(e=>(f.type==="all"||e.type===f.type)&&e.schoolYear===f.year&&e.lesson===f.lesson&&(f.direction!=="zh-ja"||e.meaningZh?.trim()))}function Ps(e){return e.type==="reference"?"學校補充資料":e.type==="grammar"?"文法 Grammar":`生字 · ${e.category||"Vocabulary"}`}function _a(e){return e.title||e.pattern||e.kanji||e.kana}function Fn(){return f.lessons.find(e=>e.schoolYear===f.year&&e.lesson===f.lesson)||f.all.find(e=>e.schoolYear===f.year&&e.lesson===f.lesson)}function lo(){let e=Fn(),t=f.all.filter(l=>l.schoolYear===f.year&&l.lesson===f.lesson),a=t.filter(l=>l.type==="vocabulary").length,n=t.filter(l=>l.type==="grammar").length;Ks(),R("#deck-summary").textContent=`第 ${f.year} 學年 · ${e?.book||""} 第 ${f.lesson} 課 · ${{all:"生字＋文法",vocabulary:"生字",grammar:"文法"}[f.type]} · ${f.direction==="ja-zh"?"日→中":"中→日"}`,f.view==="review"&&er(e);let r=R(".deck-info span"),s=R(".deck-info p");r&&(r.textContent=e?.book||""),s&&(s.textContent=`現有 Lesson ${f.lesson}：${a} 個生字、${n} 項文法。`);let i=f.direction==="zh-ja"?t.filter(l=>(f.type==="all"||l.type===f.type)&&!l.meaningZh?.trim()).length:0;R("#direction-note").hidden=!i,R("#direction-note").textContent=i?`${i} 項教材未提供中文意思，今次中文 → 日文模式暫不顯示。`:"",R("#mobile-direction-note").hidden=!i,R("#mobile-direction-note").textContent=R("#direction-note").textContent}var ft,ya;function _n(e){ut(Oa,JSON.stringify(f.reviewProgress)),ft?.queue(f.reviewProgress,e)}function co(e){let t=f.deck[f.index];f.reviewProgress=jt(e),ut(Oa,JSON.stringify(f.reviewProgress)),f.scopeDeck.length&&(ma(t?nt(t):null),f.revealed=!1,mt())}function Nn(e=null,t={state:"guest",message:"進度保存在此裝置"}){let a=R("#account-guest-state"),n=R("#account-user-state");a.hidden=!!e,n.hidden=!e,e&&(R("#account-name").textContent=e.displayName||"Google 帳戶",R("#account-email").textContent=e.email||"",R("#sync-status").textContent=t.message,R("#sync-status").dataset.state=t.state),ya!==e?.uid&&(ya=e?.uid,window.dispatchEvent(new Event("jp-study-account-changed")))}function uo({merge:e}){let t=R("#migration-dialog"),a=R("#migration-conflict");return a.hidden=!e.conflicts.length,a.textContent=e.conflicts.length?`有 ${e.conflicts.length} 張卡片的答題狀態沒有可比較的時間；合併時會保留此裝置目前的狀態。`:"",new Promise(n=>{t.addEventListener("close",()=>n(t.returnValue||"later"),{once:!0}),t.showModal()})}function ma(e=null){f.deck=Xa(f.scopeDeck,f.reviewProgress,f.reviewFilter);let t=e?f.deck.findIndex(a=>nt(a)===e):-1;f.index=t>=0?t:0}function zt(e){f.scopeDeck=an(Rs(),f.orderMode),ma(e),f.revealed=!1,f.quickSeen=0,f.seenKeys.clear(),er(),lo(),mt()}function mt(){let e=f.deck.length,t=en(f.scopeDeck,f.reviewProgress);if(po(t),R("#deck-total").textContent=`${e} 張`,R("#card-position").textContent=e?f.index>=e?`已到本輪最後 · ${e} 張`:`第 ${f.index+1}／${e} 張`:"目前沒有卡片",R("#session-type").textContent=f.orderMode==="random"?"隨機溫習":"循序溫習",R("#progress-fill").style.width=`${e?Math.min(f.index/e*100,100):0}%`,R("#session-numbers").innerHTML=`<span><i class="number-dot good"></i><b>${f.quickSeen}</b> 已瀏覽</span><span>可直接按 → 換下一張</span>`,fo(),R("#card-jump-row").hidden=!e,!e){let c={incorrect:"目前沒有答錯的卡片。",correct:"目前沒有答對的卡片。",bookmarked:"目前沒有收藏的卡片。"}[f.reviewFilter]||"呢個卡組未有內容";R("#flashcard").className="flashcard finished",R("#flashcard").innerHTML=`<h2>${c}</h2>${f.reviewFilter!=="all"?"<p>可返回全部卡片繼續溫習。</p>":""}`,R("#answer-actions").innerHTML=f.reviewFilter==="all"?"":'<button class="reveal-button" id="show-all-review-button">返回全部</button>',R("#show-all-review-button")?.addEventListener("click",()=>zs("all"));return}if(f.index>=e){mo();return}R("#card-jump").max=e,R("#card-jump").value=f.index+1,R("#card-total-label").textContent=`/ ${e}`;let a=f.deck[f.index],n=_a(a),r=f.direction==="zh-ja",s=a.meaningZh||"（學校教材未提供中文意思）",i=r?s:n,l=!r&&a.type==="vocabulary"&&a.kanji?`<p class="answer-reading" lang="ja">${Ke(a.kana)}</p>`:"",y=r?"中文意思":a.type==="grammar"?"文法句型":a.kanji?"漢字表記":"平假名／片假名";R("#flashcard").className=`flashcard${a.type==="grammar"?" grammar-card":""}${f.revealed?" is-flipped":""}`,R("#flashcard").setAttribute("aria-label",f.revealed?"答案已顯示":"溫習卡，按下顯示答案"),R("#flashcard").innerHTML=`<div class="card-inner"><section class="card-face card-front" aria-hidden="${f.revealed}" ${f.revealed?"inert":""}><div class="card-topline"><span class="type-badge">${Ke(Ps(a))}</span><span>${f.index+1} / ${e}</span></div>${qs()}<div class="card-content"><p class="face-label">${y}</p><h2 lang="${r?"zh-HK":"ja"}">${Ke(i)}</h2>${l}<p class="flip-hint">↻ 點擊翻面查看答案</p></div></section><section class="card-face card-back" aria-hidden="${!f.revealed}" ${f.revealed?"":"inert"}><div class="card-topline"><span class="back-badge">答案與內容</span><span>${f.index+1} / ${e}</span></div>${qs()}<div class="card-content">${bo(a,n,r)}<p class="flip-hint">↻ 點擊返回題目</p></div></section></div>`,yo(n),R("#view-study")?.addEventListener("click",c=>{c.stopPropagation(),Io(a)}),Kn(e)}function Kn(e=f.deck.length){let t=f.deck[f.index],a=_t(f.reviewProgress,t);R("#answer-actions").innerHTML=`<button class="card-nav-button" id="previous-button" ${f.index===0?"disabled":""} aria-label="上一張" title="上一張">←<small>上一張</small></button><button class="review-mark-button incorrect ${a.status==="incorrect"?"selected":""}" id="mark-incorrect-button" aria-pressed="${a.status==="incorrect"}" aria-label="標記答錯" title="答錯（X）">✕<small>答錯</small></button><button class="review-mark-button bookmark ${a.bookmarked?"selected":""}" id="bookmark-button" aria-pressed="${!!a.bookmarked}" aria-label="${a.bookmarked?"取消收藏":"收藏"}" title="收藏（S）">${a.bookmarked?"★":"☆"}<small>收藏</small></button><button class="review-mark-button correct ${a.status==="correct"?"selected":""}" id="mark-correct-button" aria-pressed="${a.status==="correct"}" aria-label="標記答對" title="答對（C）">✓<small>答對</small></button><button class="card-nav-button" id="next-button" aria-label="${f.index===e-1?"完成今次溫習":"下一張"}" title="${f.index===e-1?"完成今次溫習":"下一張"}">→<small>${f.index===e-1?"完成":"下一張"}</small></button>`,R("#previous-button").addEventListener("click",Yn),R("#next-button").addEventListener("click",Vn),R("#mark-incorrect-button").addEventListener("click",()=>Ka("incorrect")),R("#mark-correct-button").addEventListener("click",()=>Ka("correct")),R("#bookmark-button").addEventListener("click",Ns)}function po(e=en(f.scopeDeck,f.reviewProgress)){let t={all:"全部",incorrect:"答錯",correct:"答對",bookmarked:"收藏"};R("#review-filter-bar").innerHTML=Object.entries(t).map(([a,n])=>`<button type="button" class="review-filter ${f.reviewFilter===a?"active":""}" data-review-filter="${a}" aria-pressed="${f.reviewFilter===a}"><span>${n}</span><b>${e[a]}</b></button>`).join(""),Je("[data-review-filter]").forEach(a=>a.addEventListener("click",()=>zs(a.dataset.reviewFilter)))}function zs(e){if(!["all","incorrect","correct","bookmarked"].includes(e)||e===f.reviewFilter)return;let t=f.deck[f.index];f.reviewFilter=e,ma(t?nt(t):null),f.revealed=!1,mt()}function fo(){Je("[data-order-mode]").forEach(e=>{let t=e.dataset.orderMode===f.orderMode;e.classList.toggle("active",t),e.setAttribute("aria-pressed",String(t))})}function go(e){!["sequential","random"].includes(e)||e===f.orderMode||(f.orderMode=e,ut("jp-study-card-order-mode",e),f.scopeDeck=an(Rs(),e),ma(),f.index=0,f.revealed=!1,f.quickSeen=0,f.seenKeys.clear(),mt())}function Ka(e){let t=f.deck[f.index];t&&(f.reviewProgress=or(f.reviewProgress,t,e),_n([nt(t)]),mt())}function Ns(){let e=f.deck[f.index];e&&(f.reviewProgress=lr(f.reviewProgress,e),_n([nt(e)]),mt())}function Hs(e){let t=f.deck[f.index];if(!t)return!1;let a=f.scopeDeck.findIndex(s=>nt(s)===nt(t)),n=Xa(f.scopeDeck,f.reviewProgress,f.reviewFilter),r=e>0?n.findIndex(s=>f.scopeDeck.findIndex(i=>nt(i)===nt(s))>a):[...n].reverse().findIndex(s=>f.scopeDeck.findIndex(i=>nt(i)===nt(s))<a);return f.deck=n,r<0?e<0&&n.length?(f.index=0,!0):(f.index=n.length,!1):(f.index=e>0?r:n.length-1-r,!0)}function Yn(){!f.deck.length||f.index===0&&f.reviewFilter==="all"||!Hs(-1)||(f.revealed=!1,mt())}function Vn(){if(!f.deck.length||f.index>=f.deck.length)return;let e=nt(f.deck[f.index]);if(f.seenKeys.has(e)||(f.seenKeys.add(e),ho()),f.quickSeen=f.seenKeys.size,!Hs(1)){mt();return}f.revealed=!1,mt()}function bo(e,t,a){let n=e.type==="vocabulary"&&e.kanji?`<p class="answer-reading" lang="ja">${Ke(e.kana)}</p>`:"",r=e.explanationZh||e.notes||"",s=e.supplementary?.contentSource==="ai_derived"?e.supplementary.meaningZh:"",i=e.examples?.[0],l=e.type==="grammar"?"文法":e.category||"生字",y=a?"日文答案":"中文意思",c=e.meaningZh||"（學校教材未提供中文意思）",v=a?c:t,k=a?"zh-HK":"ja",S=!a&&e.type==="vocabulary"&&e.kanji?`<p class="answer-reading" lang="ja">${Ke(e.kana)}</p>`:"",m=a?`<p class="face-label">${y}</p><h2 lang="ja" class="back-main">${Ke(t)}</h2>${n}`:`<p class="face-label">${y}</p><h2 class="back-main" lang="zh-HK">${Ke(c)}</h2><div class="back-term"><b lang="ja">${Ke(t)}</b>${n}</div>`;return`<div class="card-retained-block"><small>題目</small><h3 class="retained-main" lang="${k}">${Ke(v)}</h3>${S}</div><div class="card-revealed-details"><small>答案與內容</small>${m}<span class="back-category">${Ke(l)}</span>${r?`<p class="answer-explain">${Ke(r)}</p>`:""}${s?`<div class="answer-supplementary"><b>AI 補充摘要</b><p>${Ke(s)}</p></div>`:""}${i?`<div class="answer-example"><span lang="ja">${Ke(i.ja)}</span><small>${Ke(i.zh)}</small></div>`:""}<button type="button" id="view-study" class="study-detail-button">查看完整教材</button></div>`}function qs(){return'<button class="speak-button" data-speak type="button" aria-label="播放日文發音" title="播放日文發音"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.5 4.5 0 0 0 16.5 12zm-2.5-8.7v2.06a7 7 0 0 1 0 13.28v2.06a9 9 0 0 0 0-17.4z"/></svg></button>'}function yo(e){Je("#flashcard [data-speak]").forEach(t=>t.addEventListener("click",a=>{a.stopPropagation(),Zn(e)}))}function Zn(e){if(!("speechSynthesis"in window)||!("SpeechSynthesisUtterance"in window))return Lt("呢個瀏覽器未支援日文語音。"),!1;Cn(),window.speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(e);t.lang="ja-JP",t.rate=.86,t.onstart=()=>Cn();let a=window.speechSynthesis.getVoices().find(n=>n.lang.toLowerCase().startsWith("ja"));return a&&(t.voice=a),window.speechSynthesis.speak(t),!0}function Bs(){for(let e of Je(".card-face")){let t=e.classList.contains("card-front")?f.revealed:!f.revealed;e.inert=t,e.setAttribute("aria-hidden",String(t))}}function Un(){f.revealed||f.index>=f.deck.length||(f.revealed=!0,R("#flashcard").classList.add("is-flipped"),R("#flashcard").setAttribute("aria-label","答案已顯示"),Bs(),Kn())}function Gn(){f.revealed&&(f.revealed=!1,R("#flashcard").classList.remove("is-flipped"),R("#flashcard").setAttribute("aria-label","溫習卡，按下顯示答案"),Bs(),Kn())}function mo(){R("#progress-fill").style.width="100%",R("#flashcard").className="flashcard finished",R("#card-jump-row").hidden=!0,R("#flashcard").innerHTML=`<div class="finished-mark">✓</div><p class="eyebrow">SESSION COMPLETE</p><h2>已到本輪最後。</h2><p>今次已瀏覽 ${f.quickSeen} 張卡片。</p>`,R("#flashcard").setAttribute("aria-label","已到本輪最後"),R("#answer-actions").innerHTML='<button class="reveal-button" id="restart-button">再溫一次</button>',R("#restart-button").addEventListener("click",()=>zt())}function Os(e=new Date){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function Ds(){let e=Jn("jp-study-today",{});return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}function Fs(e,t){return Number.isSafeInteger(e[t])&&e[t]>=0?e[t]:0}function ho(){let e=Os(),t=Ds();t[e]=Fs(t,e)+1,ut("jp-study-today",JSON.stringify(t)),_s()}function _s(){R("#today-count").textContent=`${Fs(Ds(),Os())} 張`}function Ya(e){return String(e??"").normalize("NFKC").toLocaleLowerCase()}function vo(e){return Ya(br(e))}function Hn(e){return[...new Set(e)].sort((t,a)=>String(t).localeCompare(String(a),void 0,{numeric:!0}))}function Ot(e){try{return localStorage.getItem(e)}catch{return null}}function ut(e,t){try{return localStorage.setItem(e,t),!0}catch{return Lt("無法保存本機紀錄，請檢查瀏覽器儲存空間或私隱設定。"),!1}}function Jn(e,t){try{return JSON.parse(Ot(e)||"null")??t}catch{return t}}function ko(){R("#deck-type").value=f.type,R("#card-direction").value=f.direction;let e=Hn(f.all.map(s=>s.schoolYear)),t=Number(Ot("jp-study-deck-year"));f.year=e.includes(t)?t:e[0],$o(e),ha(Number(Ot("jp-study-deck-lesson")));let a=Jn("jp-study-library-filters",{}),n=a&&typeof a=="object"?a:{},r={years:new Set(e.map(String)),lessons:new Set(Hn(f.all.map(s=>s.lesson)).map(String)),types:new Set(["vocabulary","grammar","reference"])};f.library.query=typeof n.query=="string"?n.query:"";for(let s of["years","lessons","types"])f.library[s]=Array.isArray(n[s])?n[s].map(String).filter(i=>r[s].has(i)):[];R("#search-input").value=f.library.query,Bn("years",e.map(s=>({value:String(s),label:`第 ${s} 學年`}))),ta(),Bn("types",[{value:"vocabulary",label:"生字 Vocabulary"},{value:"grammar",label:"文法 Grammar"},{value:"reference",label:"學校補充資料"}].filter(s=>r.types.has(s.value))),Ft(),Dt()}function $o(e){R("#year-select").innerHTML=e.map(t=>`<option value="${t}">第 ${t} 學年</option>`).join(""),R("#year-select").value=String(f.year)}function ha(e){let t=sa(f.lessons.filter(s=>s.schoolYear===f.year),f.year).filter(s=>f.all.some(i=>i.schoolYear===s.schoolYear&&i.book===s.book&&i.lesson===s.lesson)).map(s=>({lesson:s.lesson,meta:s})),a=t.map(s=>s.lesson);f.lesson=a.includes(e)?e:a[0];let n=t.reduce((s,i)=>{let l=i.meta?.book||"教材";return s.has(l)||s.set(l,[]),s.get(l).push(i),s},new Map),r=s=>`<option value="${s.lesson}">${Za.matches?`第 ${s.lesson} 課`:`${Ke(s.meta?.book||"")} · 第 ${s.lesson} 課`}</option>`;R("#lesson-select").innerHTML=n.size>1?[...n].map(([s,i])=>`<optgroup label="${Ke(s)}">${i.map(r).join("")}</optgroup>`).join(""):t.map(r).join(""),R("#lesson-select").value=String(f.lesson),Ks(),ut("jp-study-deck-year",String(f.year)),ut("jp-study-deck-lesson",String(f.lesson))}function Ks(){let e=Fn(),t=e?.book||"",a=R("#lesson-book-context"),n=R("#lesson-select");a&&(a.textContent=t,a.hidden=!Za.matches),n&&n.setAttribute("aria-label",t?`選擇課堂：${t}`:"選擇課堂")}function Bn(e,t){let a=R(`[data-library-filter="${e}"] .filter-options`);a.innerHTML=t.map(n=>`<label><input type="checkbox" value="${Ke(n.value)}" ${f.library[e].includes(n.value)?"checked":""}><span>${Ke(n.label)}</span></label>`).join("")}function ta(){let e=Hn(f.all.filter(a=>!f.library.years.length||f.library.years.includes(String(a.schoolYear))).map(a=>a.lesson)),t=new Set(e.map(String));f.library.lessons=f.library.lessons.filter(a=>t.has(a)),Bn("lessons",e.map(a=>({value:String(a),label:`第 ${a} 課`})))}function Dt(){ut("jp-study-library-filters",JSON.stringify(f.library))}function Ft(){for(let e of["years","lessons","types"]){let t=R(`[data-library-filter="${e}"]`),a=f.library[e].length,n=t.querySelector("b"),r=t.querySelector(".filter-trigger"),s=r.querySelector("span").textContent;n.textContent=String(a),n.hidden=!a,r.classList.toggle("active",!!a),r.setAttribute("aria-label",a?`${s}，已選 ${a} 項`:`${s}，全部`)}R("#clear-filters").hidden=!f.library.query&&!["years","lessons","types"].some(e=>f.library[e].length)}function Wn(e=null){Je(".library-filter").forEach(t=>{t!==e&&(t.querySelector(".filter-menu").hidden=!0,t.querySelector(".filter-trigger").setAttribute("aria-expanded","false"))})}function wo(e){f.library[e]=[],R(`[data-library-filter="${e}"]`).querySelectorAll("input").forEach(t=>t.checked=!1),e==="years"&&ta(),Ft(),Dt(),ht()}var Pt=60,Cs;function Ua(){return Je("#library-grid .library-card").flatMap(e=>[...e.querySelectorAll("details")].flatMap((t,a)=>t.open?[[e.dataset.itemId,a]]:[]))}function So(e){let t=new Map;for(let[a,n]of e)t.has(a)||t.set(a,[]),t.get(a).push(n);Je("#library-grid .library-card").forEach(a=>{let n=a.querySelectorAll("details");for(let r of t.get(a.dataset.itemId)||[])n[r]&&(n[r].open=!0)})}function Qn(e){f.view!=="library"||bt(location.hash).view!=="library"||oa("library",{filters:f.library,limit:Pt,open:Ua(),scroll:window.scrollY,focusedItem:e})}function Xn(){if(f.view!=="library")return;clearTimeout(Cs);let e=location.href;Cs=setTimeout(()=>{location.href===e&&Qn(document.activeElement?.dataset.librarySource)},150)}R("#library-grid").addEventListener("click",e=>{let t=e.target.closest("[data-library-source]");t&&e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&Qn(t.dataset.librarySource)});R("#library-grid").addEventListener("toggle",Xn,!0);window.addEventListener("scroll",Xn,{passive:!0});function jo(e,t){if(t){f.library=t.filters,R("#search-input").value=f.library.query,ta();for(let n of["years","lessons","types"])Je('[data-library-filter="'+n+'"] input').forEach(r=>r.checked=f.library[n].includes(r.value));Ft(),Dt(),ht(!1,t);let a=location.href;requestAnimationFrame(()=>{a===location.href&&(Je("#library-grid [data-library-source]").find(n=>n.dataset.librarySource===t.focusedItem)?.focus({preventScroll:!0}),window.scrollTo(0,t.scroll))})}else ht(!1,{limit:Pt,open:Ua()}),e.focusSearch&&requestAnimationFrame(()=>{f.view==="library"&&R("#search-input").focus()})}function ht(e=!1,t=null){qo();let a=t?.open||(e?Ua():[]);Pt=t?.limit||(e?Pt+60:60);let n=Ya(f.library.query.trim()),r=[...f.all,...f.references],s=r.filter(l=>(!f.library.years.length||f.library.years.includes(String(l.schoolYear)))&&(!f.library.lessons.length||f.library.lessons.includes(String(l.lesson)))&&(!f.library.types.length||f.library.types.includes(l.type))&&(!n||vo(l).includes(n)));R("#result-count").textContent=`${s.length} 項內容`;let i=["years","lessons","types"].filter(l=>f.library[l].length).length+(n?1:0);R(".result-summary span").textContent=i?`已套用 ${i} 組條件`:`全部 ${r.length} 項內容`,R("#library-grid").innerHTML=s.length?s.slice(0,Pt).map(l=>{let y=_a(l);return`<article class="library-card" data-item-id="${Ke(l.id)}"><div class="library-card-top"><span class="type-badge">${Ke(Ps(l))}</span><button class="library-speak" data-library-speak="${Ke(l.id)}" aria-label="播放 ${Ke(y)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.5 4.5 0 0 0 16.5 12zm-2.5-8.7v2.06a7 7 0 0 1 0 13.28v2.06a9 9 0 0 0 0-17.4z"/></svg></button><span>${Ke(l.book)} · Year ${l.schoolYear} · Lesson ${String(l.lesson).padStart(2,"0")}</span></div><h2 lang="ja">${Ke(y)}</h2>${l.kanji?`<div class="library-reading" lang="ja">${Ke(l.kana)}</div>`:""}${l.meaningZh?`<div class="library-meaning">${Ke(l.meaningZh)}</div>`:""}${l.explanationZh?`<p class="library-explain">${Ke(l.explanationZh)}</p>`:""}${yt(l)}<a class="library-source" data-library-source="${Ke(l.id)}" href="${sr(l)}">回原課 <span aria-hidden="true">→</span></a></article>`}).join(""):'<div class="empty-state"><b>搵唔到相符內容</b><br>試吓其他日文、假名、中文關鍵字或者篩選條件。</div>',So(a),s.length>Pt&&(R("#library-grid").insertAdjacentHTML("beforeend",`<button type="button" class="library-more" id="library-more">顯示更多（已顯示 ${Math.min(Pt,s.length)} / ${s.length}）</button>`),R("#library-more").addEventListener("click",()=>ht(!0))),Je("[data-library-speak]").forEach(l=>l.addEventListener("click",()=>{let y=r.find(c=>c.id===l.dataset.librarySpeak);y&&Zn(_a(y))})),t||Xn()}var Da={review:0,library:0,conjugation:0};function er(e){if(R(".crumb span").textContent=e?`第 ${e.schoolYear} 學年`:"教材",R(".crumb b").textContent=e?`${e.book} 第 ${e.lesson} 課`:{library:"資料庫",conjugation:"詞形",courses:"課程目錄",lesson:"課堂學習",review:"溫習卡",remedial:"五題補弱"}[f.view],R("#active-course-context").hidden=!e,!e)return;let t=f.all.filter(r=>r.schoolYear===e.schoolYear&&r.book===e.book&&r.lesson===e.lesson),a=t.filter(r=>r.type==="vocabulary").length,n=t.length-a;R("#course-year").textContent=`第 ${e.schoolYear} 學年`,R("#course-book").textContent=e.book,R("#course-lesson").textContent=`第 ${e.lesson} 課`,R("#course-inventory").textContent=`${a} 個生字 · ${n} 項文法`}async function Ga(e,{route:t=!0,lesson:a,preserveScroll:n=!1}={}){if(!["review","library","conjugation","courses","lesson","remedial"].includes(e))return;t&&location.hash!==`#/${e}`&&e!=="lesson"&&(Qn(),location.hash=`/${e}`);let r=f.view;r!==e&&Object.hasOwn(Da,r)&&(Da[r]=window.scrollY),f.view=e,Je(".view").forEach(i=>i.classList.toggle("active",i.id===`${e}-view`));let s=e==="lesson"?"courses":e==="remedial"?"review":e==="conjugation"?"library":e;Je(".nav-item").forEach(i=>{let l=i.dataset.view===s;i.classList.toggle("active",l),l?i.setAttribute("aria-current",e==="lesson"?"location":"page"):i.removeAttribute("aria-current")}),er(e==="review"?Fn():a),e==="library"&&!zn&&f.all.length&&(ht(),zn=!0),e==="conjugation"&&await xo(),n||(Object.hasOwn(Da,e)?r!==e&&f.view===e&&requestAnimationFrame(()=>{f.view===e&&(window.scrollTo(0,Da[e]),e==="conjugation"&&tr())}):window.scrollTo(0,0))}var ze={forms:[],verbs:[],keigo:null,quick:null,plain:null,derived:null,quickVerb:"待ちます",plainType:"verb",formId:"dictionary",section:"basic",group:"ALL",query:"",revealed:!1,loaded:!1};async function xo(){if(!ze.loaded)try{let[e,t,a,n,r,s]=await Promise.all(["./data/conjugation/forms.json","./data/conjugation/verbs.json","./data/conjugation/keigo.json","./data/conjugation/quick-reference.json","./data/conjugation/plain-forms.json","./data/conjugation/derived-forms.json"].map(async i=>{let l=await fetch(i,{cache:"no-cache"});if(!l.ok)throw new Error(i);return l.json()}));ze.forms=e,ze.verbs=t,ze.keigo=a,ze.quick=n,ze.plain=r,ze.derived=s,ze.loaded=!0,aa()}catch(e){R("#conjugation-rule-card").textContent="詞形資料暫時載入唔到。",console.error(e)}}function Eo(){return ze.forms.find(e=>e.id===ze.formId)}function aa(){let e=Eo();if(!e)return;if(R("#conjugation-basic").hidden=ze.section!=="basic",R("#conjugation-reference").hidden=ze.section==="basic",R("#derived-forms-reference").hidden=ze.section!=="basic",Je("[data-conjugation-section]").forEach(n=>n.classList.toggle("active",n.dataset.conjugationSection===ze.section)),ze.section!=="basic"){To();return}R("#conjugation-selector").innerHTML=ze.forms.map(n=>`<button class="${n.id===e.id?"active":""}" data-conjugation-form="${n.id}"><b lang="ja">${n.japaneseName}</b><small>第${n.lesson}課</small></button>`).join(""),R("#conjugation-rule-card").innerHTML=`<div><p class="eyebrow">大家的日本語${e.course?` ${e.course}`:""} · 第${e.lesson}課</p><h2 lang="ja">${e.japaneseName}</h2><p>${e.description}</p></div><div class="conjugation-rules">${e.rules.map(n=>`<section><b>${n[0]}</b><span>${n[1]}</span><em lang="ja">${n[2]}</em></section>`).join("")}</div>${e.relatedNote?`<p class="related-note">${e.relatedNote}</p>`:""}<small class="source-note">來源：${e.sourceFile}</small>`,R("#conjugation-answer-toggle").textContent=ze.revealed?"🙈 隱藏答案":"👀 顯示答案";let t=Ya(ze.query),a=ze.verbs.filter(n=>{let r=[...n.masu,...Object.values(n.forms).flat(),n.meaning,n.group].join(" ");return(ze.group==="ALL"||n.group===ze.group)&&(!t||Ya(r).includes(t))});R("#conjugation-summary").textContent=`${a.length} 個例子 · ${ze.revealed?"答案已顯示":"先諗答案，再揭曉"}`,R("#conjugation-list").innerHTML=a.length?a.map(n=>{let r=n.forms[e.id],s=n.forms.conditionalNegative,i=e.id==="conditional"?`<div class="conjugation-answer ${ze.revealed?"revealed":""}"><small>肯定</small><h2 lang="ja">${ze.revealed?r[0]:"？"}</h2><p lang="ja">${ze.revealed?r[1]:"答えを隠しています"}</p></div><div class="conjugation-answer ${ze.revealed?"revealed":""}"><small>否定</small><h2 lang="ja">${ze.revealed?s[0]:"？"}</h2><p lang="ja">${ze.revealed?s[1]:"答えを隠しています"}</p></div>`:`<div class="conjugation-answer ${ze.revealed?"revealed":""}"><h2 lang="ja">${ze.revealed?r[0]:"？"}</h2><p lang="ja">${ze.revealed?r[1]:"答えを隠しています"}</p></div>`;return`<article class="conjugation-verb ${e.id==="conditional"?"conditional-verb":""}"><div><span class="type-badge">${n.group}組</span><h2 lang="ja">${n.masu[0]}</h2><p lang="ja">${n.masu[1]}</p><small>${n.meaning}</small></div><div class="conjugation-arrow">→</div><div class="conjugation-results">${i}</div></article>`}).join(""):'<div class="empty-state"><b>搵唔到相符動詞</b><br>試吓日文、假名、ます形、辭書形或英文意思。</div>',Lo(),requestAnimationFrame(tr),Je("[data-conjugation-form]").forEach(n=>n.addEventListener("click",()=>{ze.formId=n.dataset.conjugationForm,aa()}))}function Ao(e){let[t,a]=e.masu;return{present:[t,a],past:[t.replace("ます","ました"),a.replace("ます","ました")],negative:[t.replace("ます","ません"),a.replace("ます","ません")],negativePast:[t.replace("ます","ませんでした"),a.replace("ます","ませんでした")]}}function To(){let e=R("#conjugation-reference");if(ze.section==="plain"){Ys(e);return}if(ze.section==="quick"){Vs(e);return}let t=(a,n,r)=>{let s=ze.keigo[a];return`<section class="keigo-group"><div class="keigo-heading"><p class="eyebrow">ADVANCED REFERENCE · 大家的日本語${s.course?` ${s.course}`:""} · 第${s.lesson}課</p><h2>${n}</h2><p>${r}</p></div><div class="keigo-cards">${s.cards.map(i=>`<article><h3>${i.title}</h3><p class="keigo-pattern" lang="ja">${i.pattern}</p><p>${i.note}</p><ul>${i.examples.map(l=>`<li lang="ja">${l}</li>`).join("")}</ul></article>`).join("")}</div><small class="source-note">來源：${s.sourceFile}</small></section>`};e.innerHTML=t("honorific","尊敬語","動作の主体に敬意を表す表現。")+t("intermediateHonorific","中級Ⅰ・第9課","～している・状態などに使う尊他敬語。")+t("humble","謙譲語","自分の動作をへりくだって表す表現。")}function Lo(){let e=ze.derived.zuni;R("#derived-forms-reference").innerHTML=`<div class="derived-heading"><p class="eyebrow">ADVANCED DERIVED FORMS · 大家的日本語 中級Ⅰ · 第${e.lesson}課</p><h2>派生形</h2><p>${e.description}</p></div><article class="derived-card"><h3 lang="ja">${e.title}</h3><p>${e.steps.join(" → ")}</p><div class="derived-rows">${e.examples.map(([t,a,n])=>`<div><span lang="ja">${t}</span><strong lang="ja">${a}</strong><strong lang="ja">${n}</strong></div>`).join("")}</div><p class="derived-exception" lang="ja"><b>例外：</b>${e.exception}</p><small class="source-note">來源：${e.sourceFile}</small></article>`}function Ys(e){let t=ze.plainType,a=ze.plain[t],n=t==="verb"?(()=>{let s=ze.verbs.find(y=>y.id===a.verbId),i=Ao(s),l=s.forms;return{politePresentAffirmative:i.present[0],plainPresentAffirmative:l.dictionary[0],politePresentNegative:i.negative[0],plainPresentNegative:l.nai[0],politePastAffirmative:i.past[0],plainPastAffirmative:l.ta[0],politePastNegative:i.negativePast[0],plainPastNegative:l.nakatta[0]}})():a,r=[["肯定","非過去","politePresentAffirmative","plainPresentAffirmative"],["肯定","過去","politePastAffirmative","plainPastAffirmative"],["否定","非過去","politePresentNegative","plainPresentNegative"],["否定","過去","politePastNegative","plainPastNegative"]];e.innerHTML=`<article class="plain-card"><p class="eyebrow">大家的日本語 · 第${a.lesson}課</p><h2>普通形整理</h2><p>品詞ごとに、非過去／過去・肯定／否定の四つで整理します。</p><div class="plain-type-selector" role="tablist" aria-label="品詞を選ぶ">${Object.entries(ze.plain).map(([s,i])=>`<button class="${s===t?"active":""}" data-plain-type="${s}">${i.label}</button>`).join("")}</div><div class="plain-grid"><div></div><b>非過去</b><b>過去</b><b>肯定</b>${r.slice(0,2).map(([,,s,i])=>`<section><small>丁寧形</small><strong lang="ja">${n[s]}</strong><small>普通形</small><strong lang="ja">${n[i]}</strong></section>`).join("")}<b>否定</b>${r.slice(2).map(([,,s,i])=>`<section><small>丁寧形</small><strong lang="ja">${n[s]}</strong><small>普通形</small><strong lang="ja">${n[i]}</strong></section>`).join("")}</div><p class="plain-summary">${a.summary}</p><small class="source-note">來源：${a.sourceFile}</small></article>`,Je("[data-plain-type]").forEach(s=>s.addEventListener("click",()=>{ze.plainType=s.dataset.plainType,Ys(e)}))}function Vs(e){let t=ze.quick.groupI,a=ze.verbs.find(x=>x.id==="eat"),n=ze.verbs.find(x=>x.id==="come"),r=ze.verbs.find(x=>x.id==="do"),s=[["あ段",[["ない形","nai"],["なかった形","nakatta"],["受身形","passive"],["使役形","causative"]]],["い段",[["ます形","masu"]]],["う段",[["辞書形","dictionary"],["禁止形","prohibitive"]]],["え段",[["可能形","potential"],["条件形","conditional"],["命令形","imperative"]]],["お段",[["意向形","volitional"]]],["音便",[["て形","te"],["た形","ta"]]]],i=(x,_)=>_==="masu"?x.masu:_==="passive"||_==="causative"?`${x.forms[_+"Polite"]}／${x.forms[_]}`:x.forms[_],l=t.find(x=>x.masu===ze.quickVerb)||t[0],y=`<div class="quick-table quick-desktop-table"><div class="quick-table-head"><span></span>${t.map(x=>`<b lang="ja">${x.masu}</b>`).join("")}</div>${s.map(([x,_])=>`<div class="quick-row"><h3>${x}</h3>${t.map(te=>`<div>${_.map(([ae,z])=>`<small>${ae}</small><strong lang="ja">${i(te,z)}</strong>`).join("")}</div>`).join("")}</div>`).join("")}</div>`,c=`<div class="quick-mobile-reference"><div class="quick-verb-selector" role="tablist" aria-label="I組代表動詞">${t.map(x=>`<button class="${x===l?"active":""}" data-quick-verb="${x.masu}" lang="ja">${x.masu}</button>`).join("")}</div><h3 class="quick-selected-verb" lang="ja">${l.masu}</h3><div class="quick-mobile-rows">${s.map(([x,_])=>`<section class="quick-vowel-section"><h3>${x}</h3>${_.map(([te,ae])=>`<div class="quick-form-line"><small>${te}</small><strong lang="ja">${i(l,ae)}</strong></div>`).join("")}</section>`).join("")}</div></div>`,v=`<section class="quick-card"><div class="quick-heading"><p class="eyebrow">I組 · 五段動詞</p><h2>あ・い・う・え・お段 ＋ 音便</h2><p>五つの代表動詞で、ます形からの動きを一目で確認。</p></div>${y}${c}<small class="source-note">大家的日本語 · 第14／17／18／19／35／48課</small></section>`,k='<section class="quick-card sound-card"><p class="eyebrow">音便 · 第14課／第19課</p><h2>て形・た形の音の変化</h2><div class="sound-grid"><article><b>促音便</b><p>ち／り／い → って／った</p><strong>待って・待った<br>帰って・帰った</strong></article><article><b>鼻音便</b><p>び／み／に → んで／んだ</p><strong>遊んで・遊んだ<br>読んで・読んだ<br>死んで・死んだ</strong></article><article><b>イ音便</b><p>き → いて／いた<br>ぎ → いで／いだ</p><strong>書いて・書いた<br>泳いで・泳いだ</strong></article><article><b>し</b><p>し → して／した</p><strong>話して・話した</strong></article></div><p class="voiced-note">鼻音便・ぎの形では、て → で、た → だ。</p><p class="exception-note"><b>例外：</b>行きます → 行って／行った</p></section>',S=(x,_,te)=>`<section class="quick-card compact-reference"><p class="eyebrow">${x}</p><h2 lang="ja">${_.masu[0]}</h2><div>${te.map(([ae,z])=>{let I=z==="masu"?_.masu:_.forms[z];return`<span><small>${ae}</small><strong lang="ja">${I[0]}</strong>${I[0]!==I[1]?`<em lang="ja">${I[1]}</em>`:""}</span>`}).join("")}</div></section>`,m=[["ます形","masu"],["辞書形","dictionary"],["ない形","nai"],["なかった形","nakatta"],["て形","te"],["た形","ta"],["可能形","potential"],["条件形","conditional"],["命令形","imperative"],["意向形","volitional"],["受身形","passive"],["使役形","causative"],["禁止形","prohibitive"]],$=[["辞書形","dictionary"],["ない形","nai"],["なかった形","nakatta"],["て形","te"],["た形","ta"],["可能形","potential"],["条件形","conditional"],["条件形（否定）","conditionalNegative"],["命令形","imperative"],["意向形","volitional"],["受身形","passive"],["使役形","causative"]];e.innerHTML=`<div class="quick-reference"><div class="quick-intro"><p class="eyebrow">QUICK REFERENCE</p><h2>速查表</h2><p>基本詞形を横断して見る、活用の地図。</p></div>${v}${k}<section class="quick-card exception-card"><b>あります（有）</b><span>ない形 → <strong lang="ja">ない</strong></span><span>なかった形 → <strong lang="ja">なかった</strong></span><small>第17課のない形の特別な扱い。</small></section>${S("II組 · 一段動詞",a,m)}<section class="irregular-reference">${S("III組 · 不規則動詞",n,$)}${S("III組 · 不規則動詞",r,$)}</section></div>`,Je("[data-quick-verb]").forEach(x=>x.addEventListener("click",()=>{ze.quickVerb=x.dataset.quickVerb,Vs(e)}))}R("#conjugation-search").addEventListener("input",e=>{ze.query=e.target.value,aa()});Je("[data-conjugation-group]").forEach(e=>e.addEventListener("click",()=>{ze.group=e.dataset.conjugationGroup,Je("[data-conjugation-group]").forEach(t=>t.classList.toggle("active",t===e)),aa()}));R("#conjugation-answer-toggle").addEventListener("click",()=>{ze.revealed=!ze.revealed,aa()});Je("[data-conjugation-section]").forEach(e=>e.addEventListener("click",()=>{ze.section=e.dataset.conjugationSection,aa()}));function Lt(e){let t=R("#toast");t.textContent=e,t.classList.add("show"),clearTimeout(Lt.timer),Lt.timer=setTimeout(()=>t.classList.remove("show"),1800)}function Zs(e){document.documentElement.dataset.theme=e,ut("jp-study-theme",e);let t=e==="dark";R("#theme-icon").textContent=t?"☀":"☾",R("#theme-toggle").setAttribute("aria-label",t?"切換至日間模式":"切換至夜間模式"),document.querySelector('meta[name="theme-color"]').content=t?"#11161f":"#faf8f4"}Je(".nav-item").forEach(e=>e.addEventListener("click",()=>Ga(e.dataset.view)));document.addEventListener("click",e=>{let t=e.target.closest?.("[data-sub-view]");t&&Ga(t.dataset.subView)});var On=R("#tools-dialog");document.addEventListener("click",e=>{!e.target.closest?.("#tools-button,[data-intermediate-tools]")||On.open||(On.showModal(),window.dispatchEvent(new Event("jp-study-tools-opened")))});R("#install-app-button").addEventListener("click",()=>On.close());R("#theme-toggle").addEventListener("click",()=>Zs(document.documentElement.dataset.theme==="dark"?"light":"dark"));R("#google-login-button").addEventListener("click",async()=>{let e=R("#google-login-button");e.disabled=!0;try{await ft?.login()}catch(t){Lt(t.message||"Google 登入失敗，請稍後再試。")}finally{e.disabled=!1}});R("#sync-now-button").addEventListener("click",async()=>{try{await ft?.retry(),await ft?.flush()}catch{Lt("同步失敗，請重試。")}});R("#logout-button").addEventListener("click",async()=>{try{await ft?.logout()}catch{Lt("尚有未同步進度，請連線後重試。")}});R("#deck-type").addEventListener("change",e=>{f.type=e.target.value,ut("jp-study-deck-type",f.type),zt()});R("#year-select").addEventListener("change",e=>{f.year=Number(e.target.value),ha(null),zt()});R("#lesson-select").addEventListener("change",e=>{f.lesson=Number(e.target.value),ut("jp-study-deck-lesson",String(f.lesson)),zt()});Za.addEventListener("change",()=>ha(f.lesson));R("#card-direction").addEventListener("change",e=>{f.direction=e.target.value,ut("jp-study-card-direction",f.direction),zt()});Je("[data-order-mode]").forEach(e=>e.addEventListener("click",()=>go(e.dataset.orderMode)));R("#reset-review-progress").addEventListener("click",()=>{f.scopeDeck.length&&window.confirm("重設目前卡組的答對／答錯紀錄？收藏會保留。")&&(f.reviewProgress=cr(f.reviewProgress,f.scopeDeck),_n(f.scopeDeck.map(nt)),ma(),f.revealed=!1,mt(),Lt("已重設目前卡組的溫習紀錄。"))});var dt={pointerId:null,startX:0,startY:0,ignoreClick:!1},va=R("#flashcard");va.addEventListener("pointerdown",e=>{e.pointerType!=="touch"||!e.isPrimary||e.target.closest("button,input,select,a")||(dt.ignoreClick=!1,dt.pointerId=e.pointerId,dt.startX=e.clientX,dt.startY=e.clientY)});va.addEventListener("pointerup",e=>{if(e.pointerId!==dt.pointerId)return;let t=e.clientX-dt.startX,a=e.clientY-dt.startY;if(dt.pointerId=null,Math.abs(a)>10&&Math.abs(a)>Math.abs(t)){dt.ignoreClick=!0;return}Math.abs(t)<50||Math.abs(t)<=Math.abs(a)||(dt.ignoreClick=!0,t<0?Vn():Yn())});va.addEventListener("pointercancel",()=>{dt.pointerId=null});va.addEventListener("click",()=>{if(dt.ignoreClick){dt.ignoreClick=!1;return}f.revealed?Gn():Un()});R("#flashcard").addEventListener("keydown",e=>{e.key==="Enter"&&e.target===va&&(e.preventDefault(),f.revealed?Gn():Un())});R("#card-jump").addEventListener("change",e=>{let t=Math.max(1,Math.min(f.deck.length,Number(e.target.value)||1));f.index=t-1,f.revealed=!1,mt()});R("#search-input").addEventListener("input",e=>{f.library.query=e.target.value,Ft(),Dt(),ht()});Je(".library-filter").forEach(e=>{let t=e.querySelector(".filter-trigger"),a=e.querySelector(".filter-menu"),n=e.dataset.libraryFilter;t.addEventListener("click",()=>{let r=a.hidden;Wn(e),a.hidden=!r,t.setAttribute("aria-expanded",String(r)),r&&a.querySelector("input,button")?.focus()}),e.querySelector(".filter-all").addEventListener("click",()=>wo(n)),e.querySelector(".filter-options").addEventListener("change",()=>{f.library[n]=[...e.querySelectorAll("input:checked")].map(r=>r.value),n==="years"&&ta(),Ft(),Dt(),ht()})});R("#clear-filters").addEventListener("click",()=>{f.library={query:"",years:[],lessons:[],types:[]},R("#search-input").value="",Je(".library-filter input").forEach(e=>e.checked=!1),ta(),Ft(),Dt(),ht()});document.addEventListener("click",e=>{e.target.closest(".library-filter")||Wn()});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!document.querySelector("dialog[open]")){let t=R(".library-filter .filter-menu:not([hidden])");if(t){let a=t.closest(".library-filter");Wn(),a.querySelector(".filter-trigger").focus()}}});document.addEventListener("keydown",e=>{if(!(f.view!=="review"||e.ctrlKey||e.metaKey||e.altKey||e.repeat||document.querySelector("dialog[open]")||!R("#install-modal").hidden||document.activeElement.isContentEditable||/INPUT|SELECT|TEXTAREA|BUTTON|A/.test(document.activeElement.tagName))){if(e.key==="ArrowRight"){e.preventDefault(),Vn();return}if(e.key==="ArrowLeft"){e.preventDefault(),Yn();return}if(e.key.toLowerCase()==="x"){e.preventDefault(),Ka("incorrect");return}if(e.key.toLowerCase()==="c"){e.preventDefault(),Ka("correct");return}if(e.key.toLowerCase()==="s"){e.preventDefault(),Ns();return}e.code==="Space"&&(e.preventDefault(),f.revealed?Gn():Un())}});var Va=R("#deck-dialog"),Dn=R("#study-dialog");function Ms(e){let t=Number(R("#draft-year").value),a=sa(f.lessons.filter(n=>n.schoolYear===t),t);R("#draft-lesson").innerHTML=a.map(n=>`<option value="${n.lesson}">${Ke(n.book)} · 第 ${n.lesson} 課</option>`).join(""),a.some(n=>n.lesson===e)&&(R("#draft-lesson").value=String(e))}R("#edit-deck").addEventListener("click",()=>{R("#deck-draft").innerHTML=[["year","學年","#year-select"],["lesson","課堂","#lesson-select"],["type","內容","#deck-type"],["direction","卡片方向","#card-direction"]].map(([e,t,a])=>`<label for="draft-${e}">${t}<select id="draft-${e}">${R(a).innerHTML}</select></label>`).join(""),R("#draft-year").value=String(f.year),Ms(f.lesson),R("#draft-type").value=f.type,R("#draft-direction").value=f.direction,R("#draft-year").addEventListener("change",()=>Ms(null)),Va.returnValue="cancel",Va.showModal()});Va.addEventListener("close",()=>{Va.returnValue==="apply"&&(f.year=Number(R("#draft-year").value),f.lesson=Number(R("#draft-lesson").value),f.type=R("#draft-type").value,f.direction=R("#draft-direction").value,R("#year-select").value=String(f.year),ha(f.lesson),R("#deck-type").value=f.type,R("#card-direction").value=f.direction,ut("jp-study-deck-type",f.type),ut("jp-study-card-direction",f.direction),zt())});function Io(e){R("#study-dialog-content").innerHTML=`<h3 lang="ja">${Ke(_a(e))}</h3>${e.kana?`<p lang="ja">${Ke(e.kana)}</p>`:""}${e.meaningZh?`<p>${Ke(e.meaningZh)}</p>`:""}${e.explanationZh?`<p>${Ke(e.explanationZh)}</p>`:""}${yt(e)}`;let t=R("#study-dialog-content .library-details");t&&(t.open=!0),Dn.showModal(),Dn.scrollTop=0}R("#close-study").addEventListener("click",()=>Dn.close());function qo(){let e=[];f.library.query&&e.push({key:"query",value:f.library.query,label:`搜尋：${f.library.query}`});for(let t of["years","lessons","types"])for(let a of f.library[t]){let n=t==="years"?`第 ${a} 學年`:t==="lessons"?`第 ${a} 課`:{vocabulary:"生字",grammar:"文法",reference:"學校補充資料"}[a];e.push({key:t,value:a,label:n})}R("#active-library-filters").innerHTML=e.map((t,a)=>`<button type="button" data-chip="${a}" aria-label="移除${Ke(t.label)}">${Ke(t.label)} <span aria-hidden="true">×</span></button>`).join(""),Je("[data-chip]").forEach(t=>t.addEventListener("click",()=>{let{key:a,value:n}=e[Number(t.dataset.chip)];a==="query"?(f.library.query="",R("#search-input").value=""):(f.library[a]=f.library[a].filter(r=>r!==n),R(`[data-library-filter="${a}"]`).querySelectorAll("input").forEach(r=>r.checked=f.library[a].includes(r.value)),a==="years"&&ta()),Ft(),Dt(),ht(),R("#search-input").focus({preventScroll:!0})}))}function tr(){let e=R("#conjugation-selector"),t=e.querySelector(".active");if(!t||f.view!=="conjugation"||ze.section!=="basic")return;let a=e.getBoundingClientRect(),n=t.getBoundingClientRect();(n.left<a.left||n.right>a.right)&&(e.scrollLeft+=n.left-a.left-(a.width-n.width)/2)}window.addEventListener("resize",tr);function ar(){let e=document.activeElement?.matches('input,textarea,select,[contenteditable="true"]');document.body.classList.toggle("mobile-editing",!!e)}document.addEventListener("focusin",ar);document.addEventListener("focusout",()=>requestAnimationFrame(ar));window.visualViewport?.addEventListener("resize",ar);var Us=new ResizeObserver(e=>{if(Za.matches)for(let{target:t}of e){let a=t.getBoundingClientRect().height;a>0&&document.documentElement.style.setProperty(t.id==="answer-actions"?"--mobile-controls-height":"--mobile-nav-height",`${a}px`)}});Us.observe(R(".primary-nav"));Us.observe(R("#answer-actions"));ba||(ft=Is({getProgress:()=>f.reviewProgress,setProgress:co,onStatus:e=>Nn(ft?.user,e),onUser:e=>Nn(e,e?{state:"syncing",message:"正在讀取雲端進度…"}:void 0),onMigration:uo,onError:e=>console.warn("Progress sync:",e)}));window.addEventListener("online",async()=>{try{await ft?.retry(),await ft?.flush()}catch(e){console.warn("Progress sync:",e)}});var Co=cs(ba,()=>ya,ba?null:{load:(e,t)=>ft.readLessonPage(e,t),signIn:()=>ft.login()});Nn();Zs(document.documentElement.dataset.theme||"light");_s();ks();$s();ba?(R("#google-login-button").disabled=!0,R("#account-guest-state p").textContent="本機預覽：帳戶同步已停用"):ft.initialise();io();
