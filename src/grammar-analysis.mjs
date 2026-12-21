import { intermediateRules } from './grammar-analysis-intermediate.mjs';
import { foundationRules } from './grammar-analysis-foundations.mjs';
import { grammarTokens, sentenceNotes, applySentenceFocus, beginnerNotes, isBeginner, hasGrammarNotes } from './grammar-context.mjs';
import { wordUsageNote } from './grammar-word-usage.mjs';

const recordsById = new Map();
const rules = [...intermediateRules, ...foundationRules].map(row => {
  const [
    sourceId, expression, meaning, usage, exampleJa, exampleZh, comparison, mistake
  ] = row;
  return {
    sourceId, expression: expression ? new RegExp(expression, 'gu') : null,
    meaning, usage, exampleJa, exampleZh, comparison, mistake
  };
});
const rulesById = new Map(rules.map(rule => [rule.sourceId, rule]));

export function configureGrammarRecords(records) {
  recordsById.clear();
  for (const item of records ?? []) {
    if (item?.id && item?.pattern) recordsById.set(item.id, item);
  }
}

export function grammarReference(sourceId) {
  return recordsById.get(sourceId);
}

export function grammarReferenceDetails(sourceId) {
  const rule = rulesById.get(sourceId);
  const school = grammarReference(sourceId);
  if (!rule && !school) return null;
  const firstExample = school?.examples?.find(example => example.ja && example.zh);
  return {
    sourceId,
    pattern: school?.pattern ?? rule?.usage ?? '',
    meaning: rule?.meaning ?? school?.meaningZh ?? '',
    usage: rule?.usage ?? school?.meaningZh ?? '',
    exampleJa: rule?.exampleJa ?? firstExample?.ja ?? '',
    exampleZh: rule?.exampleZh ?? firstExample?.zh ?? '',
    comparison: rule?.comparison ?? '',
    mistake: rule?.mistake ?? '',
    schoolMeaning: school?.meaningZh ?? '',
    sourceLabel: rule ? 'AI 補充說明' : '學校筆記'
  };
}

// The original school notes are preferred for linked reference entries.
// Contextual explanations and original examples are displayed as supplements.
function makeNote(text, start, end, sourceId, overrides = {}) {
  const source = grammarReferenceDetails(sourceId) ?? {};
  const term = text.slice(start, end);
  return {
    ...source,
    pattern: source.pattern || term,
    meaning: source.meaning || '',
    context: '',
    sourceLabel: 'AI 補充說明',
    ...overrides,
    start, end, term, sourceId
  };
}

function tokenAt(tokens, index) {
  return tokens.find(token => token.start <= index && index < token.end);
}

function prevToken(tokens, index) {
  return tokens.findLast(token => token.end <= index);
}

function nextToken(tokens, index) {
  return tokens.find(token => token.start >= index);
}

function hasVerb(token) {
  return /^(動詞|形容詞|助動詞)$/.test(token?.pos ?? '');
}

function ruleAllowed(id, match, text, tokens, sourceId) {
  const start = match.index;
  const end = start + match[0].length;
  const token = tokenAt(tokens, start);
  const ending = tokenAt(tokens, end - 1);
  const previous = prevToken(tokens, start);
  const next = nextToken(tokens, end);
  const isReference = sourceId === id;
  if ((id === 'y2-l30-g001' || id === 'y3-l4-g005') && /^(?:である|であります|であった)/.test(match[0])) {
    const verbBefore = tokens.length
      ? token?.pos === '助詞' && token.sub === '接続助詞' && previous?.pos === '動詞'
      : /[一-龯][んい]$/.test(text.slice(0,start));
    return id === 'y2-l30-g001' ? verbBefore : !verbBefore;
  }
  // Several school entries explain the same form in different contexts.
  // Use lexical and syntactic cues to narrow the interpretation.
  if (id === 'y3-l1-g004') return isReference || (/を[^。！？、]{1,30}$/.test(text.slice(0, start)) && !/[」』]$/.test(text.slice(0, start)));
  if (id === 'y3-l1-g005') return !/^(話|事情|うわさ|噂|考え|意見|意志|批判|ニュース|報告|知らせ|提案|情報|質問|意味)/.test(text.slice(end));
  if (id === 'y3-l2-g001') return isReference || /(?:た|だった|でした|ました)[。！？]?$/.test(text.slice(end));
  if (id === 'y3-l2-g002' && match[0] === 'ということだ') return text.includes('というのは');
  if (id === 'y3-l4-g001') return /(?:そう|によると|によれば|では|話|聞|ニュース|知らせ)/.test(text.slice(0, start));
  if (id === 'y3-l3-g005') {
    const soIndex = start + match[0].lastIndexOf('そう');
    const before = text[soIndex - 1];
    if (!isReference && /[たるだい]/.test(before ?? '') && !/なさそう|そうもない/.test(match[0])) return false;
    return !/[指示]/.test(tokenAt(tokens, soIndex)?.sub ?? '');
  }
  if (id === 'y4-l6-g001' && match[0] === 'って') {
    if (token) return token.pos === '助詞' && /格助詞|係助詞|副助詞|終助詞/.test(token.sub ?? '');
    return /[」』ん]$/.test(text.slice(0,start)) || /^、/.test(text.slice(end));
  }
  if (id === 'y4-l6-g004' && token) return token.pos === '助詞';
  if (id === 'y4-l5-g001' || id === 'y4-l6-g007') {
    if (token && token.start !== start) return false;
    if (next?.text === 'だ' && match[0] === 'そう') return false;
    // そう in そうです, そうだ etc. is ambiguous without wider context.
    if (match[0] === 'そう' && /^[だでなに]/.test(text.slice(end))) return false;
  }
  if (id === 'y4-l7-g003' || id === 'y4-l11-g009') {
    if (token && token.start !== start) return false;
  }
  if (id === 'y4-l8-g001') {
    if (token && (token.start !== start || token.end > end)) return false;
    if (match[0] === '間' && previous?.pos === '名詞' && previous.text.match(/時|人|空|時刻/)) return false;
  }
  if (id === 'y4-l8-g002' && token && token.pos !== '助詞') return false;
  if ((id === 'y4-l9-g003' || id === 'y4-l9-g004') && !isReference && /は(?:いない|ない|ありません|いません)/.test(match[0])) {
    const topicIndex = start + match[0].lastIndexOf('は');
    const beforeTopic = prevToken(tokens,topicIndex);
    const extreme = tokens.length
      ? beforeTopic?.pos === '名詞' || beforeTopic?.pos === '代名詞'
      : /(?:人|物|もの|こと|場所|店|国|山|話|時間|気持ち|方法|仕事|本|町|経験|喜び|悲しみ|考え)は(?:いない|ない|ありません|いません)/.test(match[0]);
    if (id === 'y4-l9-g003' && extreme) return false;
    if (id === 'y4-l9-g004' && !extreme) return false;
  }
  if (id === 'y4-l9-g005' && !isReference && match[0] === 'ために' && !/(?:た|の)ために/.test(text.slice(Math.max(0,start - 1),end))) return false;
  if (id === 'y3-l42-g001' && /(?:事故|病気|雨|雪|台風|渋滞|故障)のために/.test(text.slice(0,end))) return false;
  if (id === 'y4-l11-g004' || id === 'y4-l11-g005') {
    if (id === 'y4-l11-g005' && /(?:子供|子ども|大人|学生|男|女|春|夏|秋|冬|人間|自分)$/.test(text.slice(0,start))) return false;
    const suffix = tokenAt(tokens,start + match[0].lastIndexOf('らし'));
    if (id === 'y4-l11-g005' && !isReference && suffix?.pos === '接尾辞') return false;
    if (id === 'y4-l11-g004' && !isReference && suffix?.conjugation === '助動詞-ラシイ') return false;
  }
  if (id === 'y3-l4-g007' && !isReference) {
    if (!/(?:た|嫌|いや|怖|こわ|寂し|さびし|恥ずかし)が/.test(text.slice(Math.max(0,start-5),end))) return false;
  }
  if (id === 'y3-l4-g006' && !isReference && /(?:じゃなくて|ではなくて)/.test(match[0])) return false;
  if (id === 'y4-l11-g006' && /[う]$/.test(text.slice(0,start)) && previous?.pos !== '名詞') return false;
  if (id === 'y4-l5-g006' && /(?:[のん]|てもらえない|ていただけない)$/.test(text.slice(0,start)) && /^か/.test(text.slice(end))) return false;
  if (id === 'y3-l47-g002' && /の$/.test(text.slice(0,start))) return false;
  if (id === 'y2-l21-g003' && match[0] === 'という' && /[一-龯ァ-ヶ]/.test(text[end] ?? '')) return false;
  if (id === 'y2-l21-g003' && /^とい[いう]/.test(match[0])) {
    const following = tokenAt(tokens,start+1);
    if (following?.pos === '形容詞' || (/^といい$/.test(match[0]) && /^(?:です|よ|ね|な|。|！|？|$)/.test(text.slice(end)))) return false;
  }
  if (id === 'y4-l6-g002' && !isReference && /^つもり(?:だ|です|で)$/.test(match[0]) && !/(?:た|だ|ている|でいる)$/.test(text.slice(0,start))) return false;
  if (id === 'y2-l27-g005' && token && (token.start !== start || token.pos !== '助詞')) return false;
  if (id === 'y2-l25-g003' && /と$/.test(text.slice(0,start)) && token?.pos === '副詞') return false;
  if (id === 'y2-l25-g003' && /とても/.test(text.slice(Math.max(0,start-1),end))) return false;
  if (id === 'y2-l36-g001' && /(?:なっ|なる|する|し[たてます]|言[いうっわ]|頼|注意|伝)/.test(text.slice(end,end + 4))) return false;
  if (id === 'y2-l25-g003' && /(?:いい|かまわ|構わ)/.test(text.slice(end,end + 4))) return false;
  if (id === 'y2-l35-g002' && token?.pos === '名詞') return false;
  if (id === 'y2-l29-g003' && token?.pos === '名詞') return false;
  if (id === 'y4-l12-g003' && token && token.pos !== '助詞' && token.pos !== '助動詞') return false;
  if (id === 'y4-l12-g005' && token && token.start !== start) return false;
  if (id === 'y4-l12-g009' && next?.pos === '動詞') return false;
  if (id === 'y3-l3-g004' && match[0].startsWith('て') && token && token.pos === '名詞') return false;
  if (id === 'y3-l4-g003' && match[0].match(/^[てで]る$/) && token && token.pos === '名詞') return false;
  if (id === 'y4-l6-g005' || id === 'y4-l11-g001') return true;
  // Avoid matching the middle of unrelated nouns. Many real constructions
  // intentionally start/end inside a conjugated verb or auxiliary.
  if (token && /^(名詞|副詞|連体詞|代名詞|形状詞)$/.test(token.pos) && start > token.start && end <= token.end) return false;
  if (ending && /^(名詞|副詞|連体詞|代名詞|形状詞)$/.test(ending.pos) && end < ending.end && start >= ending.start) return false;
  return true;
}

const particles = {
  は: ['主題或對照', '提示句子正在談論的對象，也可突出對照。','N＋は','私は学生です。','我是學生。','が可指出主語或焦點。','は作助詞讀作わ。','y1-l01-g002'],
  が: ['主語或焦點','標示動作、狀態的主體，或突顯新資訊。與能力、喜好等述語搭配也可標示對象。','N＋が','雨が降る。','下雨。','は標示話題；が常標示焦點。','留意可能形的對象也常用が。','y1-l09-g003'],
  を: ['動作對象','標示受他動詞影響的對象，也可以標示經過的場所或離開點。','N＋を＋V','本を読む。','看書。','が標示主語；を一般標示對象。','を也可搭配移動自動詞。','y1-l06-g001'],
  に: ['時間、方向或對象','表示時間點、到達點、存在位置、接受者等，要看後面述語。','N＋に＋V','学校に着いた。','到達學校。','で常標示行動發生的場所。','不要把所有に都譯為「在」。','y1-l10-g001'],
  で: ['場所、手段或原因','標示行動進行的場所、方法或造成變化的原因。','N＋で＋V','バスで帰る。','乘巴士回家。','に標示存在位置或方向等。','以方法、工具表達時常用で。','y1-l06-g005'],
  へ: ['方向','表示移動的方向。','N（地點）＋へ＋移動V','家へ帰る。','回家。','に也可標示目的地，更突出到達點。','へ作助詞讀作え。','y1-l05-g001'],
  の: ['連體修飾','連接兩個名詞或名詞性成分，說明所有、種類、位置等關係。','N1＋の＋N2','友達の本。','朋友的書。','名詞化的の和句末說明の另有功能。','解釋前後名詞的關係，不能只背「的」。','y1-l01-g001'],
  と: ['一起、列舉或引用','連接名詞、動作對象或引述內容，須按後面的動詞判斷。','N／引用內容＋と','友達と話す。','與朋友談話。','や列舉例子，と可列出並列成員。','と不一定表示「和」。','y1-l04-g004'],
  も: ['也、甚至','把某個對象或例子加進已有範圍，也可強調程度。','N＋も','私も行く。','我也去。','は表示話題或對照，も表示同樣適用。','注意與疑問詞、否定搭配的全稱用法。','y1-l01-g005'],
  から: ['起點或原因','標示時間、場所等起點，或引出原因，依前項及語境區分。','N／句子＋から','九時から始まる。','九點開始。','ので較平和地引出原因。','時間起點與因果連接須分清。','y1-l04-g002'],
  まで: ['終點','指出時間、場所或程度的終點。','N＋まで','駅まで歩く。','步行至車站。','までに是完成期限。','持續至某時與最遲完成要區分。','y1-l04-g002'],
  より: ['比較基準','標示拿來作比較的對象，也可表示較書面語的起點。','N＋より','昨日より暖かい。','比昨天暖和。','ほうが通常指出較突出的選項。','不要顛倒比較方向。','y1-l12-g002'],
  や: ['不完全列舉','從幾個可能成員中舉出例子。','N1＋や＋N2（など）','本や雑誌を読む。','看書、雜誌之類。','と常連接列明的成員。','や含有尚有其他可能。','y1-l10-g003'],
  など: ['例示或概括','將例子概括為同類事物，可能含其他未列舉成員。','N＋など','本などを買った。','買了書等東西。','なんか可帶輕視或口語語氣。','不可把例子當成全部清單。','y1-l10-g003'],
  だけ: ['限定','限定事物、數量或行為的範圍。','N／普通形＋だけ','一つだけ買った。','只買了一個。','しか要求否定述語。','だけ不必與否定搭配。','y1-l11-g002'],
  しか: ['僅有','表示範圍受限制，後面以否定表達。','N＋しか＋否定','一つしかない。','只有一個。','だけ不要求否定。','不能省略後項否定。','y2-l27-g005'],
  くらい: ['約數或程度','指大約的數量，也可表動作或狀態的程度。','N／數量＋くらい','一時間くらい待つ。','等大約一小時。','ごろ偏向某個時間點。','分辨數量及時間點。','y1-l11-g003'],
  ぐらい: ['約數或程度','表示大致的數量或程度。','N／數量＋ぐらい','三人ぐらい来る。','約三人來。','ごろ偏向某個時間點。','留意是估算，並非精確數量。','y1-l11-g003'],
  か: ['疑問或選項','表示疑問、未知項目或選項之一。','普通形＋か','行くかどうか考える。','考慮去不去。','終助詞か可構成疑問；間接疑問置於句中。','留意か的位置。','y2-l40-g001'],
  ね: ['確認或共感','句末尋求共識或與對方分享感受。','句＋ね','いい天気ですね。','天氣真好呢。','よ較常提供新資訊或提醒。','ね常預期雙方能理解所說內容。','y1-l04-g006'],
  よ: ['提醒或提示','把說話者掌握的資訊告知對方，帶有強調語氣。','句＋よ','もう始まるよ。','快要開始了喔。','ね較常確認或共感。','語氣強弱取決於情境。','y1-l05-g007'],
  ながら: ['同時','連接同一主體同時進行的兩個動作。','Vます詞幹＋ながら','歩きながら話す。','一邊走路一邊談話。','て形可表先後順序。','主要動作位於後項。','y2-l28-g001'],
  て: ['て形連接','連接動作、狀態或輔助動詞，依後項可表先後、原因等。','V／Aて形','起きて顔を洗う。','起床後洗臉。','た形表示完成或過去。','て形本身通常不獨立標示時態。','y1-l14-g002'],
  ば: ['條件','表示符合前項條件時後項成立。','V／A條件形','安ければ買う。','便宜的話就買。','たら也能表示完成後的情況。','條件形構造因詞類而異。','y2-l35-g002'],
  たり: ['動作例示','列舉不盡的動作或狀態。','Vた形＋り','読んだり書いたりする。','讀書、寫作等。','て形常可表動作先後。','末項一般接する等述語。','y4-l12-g003'],
  し: ['並列或理由','以多個理由或特徵支持結論，也有列出其中一項的用法。','普通形＋し','安いし、便利だ。','又便宜又方便。','から常明確指出主要原因。','N與なA肯定形可用だし。','y2-l28-g003'],
  こそ: ['強調焦點','特別突出前面的對象或條件，表示正是這一項。','N／助詞＋こそ','今こそ始める時だ。','現在正是開始的時候。','は只提示主題；こそ帶較強的排他或對比。','留意上下文強調的重點。'],
  さえ: ['最低條件或極端例子','提出通常難以想像或最基本的情況，以突出範圍或程度。','N／助詞＋さえ','名前さえ知らない。','甚至連名字都不知道。','まで也可表示極端例子。','さえ〜ば可表示只要符合一個條件。'],
  ずつ: ['逐一分配','表示各次、各人的數量相同，或逐步增加。','數量＋ずつ','一人ずつ入る。','一個人一個人地進入。','だけ限制總量；ずつ描述分配或步幅。','前項多是數量或程度。'],
  ほど: ['程度或比較','用前面的事物、動作或數量表達程度。','N／普通形＋ほど','声も出ないほど驚いた。','驚訝得連聲音也發不出來。','くらい也可表示程度；ほど常強調程度。','比較句要注意後項有否定形式。','y4-l9-g003'],
  ばかり: ['限定或反覆','把注意力放在某一事物或少數同類事物。','N／Vて形＋ばかり','甘い物ばかり食べる。','總是只吃甜食。','Vたばかり表示剛剛做完。','依前面的詞形分辨兩種用法。','y4-l6-g003'],
  けれど: ['轉折或鋪陳','在引出後項前先提供背景，也可表達意料以外的對比。','普通形＋けれど','忙しいけれど、行く。','雖然忙，還是會去。','けど是口語形式。','句末也能省略對方已明白的後文。','y1-l08-g007'],
  けれども: ['轉折或鋪陳','先交代一個情況再引入不同的結果或主題。','普通形＋けれども','難しいけれども、続けたい。','雖然困難，還想繼續。','けど較口語，が也可作轉折。','不是每次都表示強烈反對。','y1-l08-g007'],
  な: ['句末語氣','表示禁止、感嘆、自問等語氣，依前面的形式及情景判斷。','V辭書形＋な（禁止）／句＋な（感嘆）','ここに入るな。','不准進入這裡。','ないでください是較客氣的禁止請求。','在名詞前修飾時的な不是這個句末助詞。','y2-l33-g001'],
  わ: ['句末語氣','以口語方式表感嘆、主張或情緒，使用方式因說話者和地區而異。','句＋わ','本当に困ったわ。','真令人傷腦筋啊。','よ也可提示或強調資訊。','名詞或動詞內的わ不是句末助詞。'],
  ぞ: ['強烈提醒','在熟人口語中強調告知、提醒或決心。','句＋ぞ','もう出発するぞ。','要出發了！','よ可用於較一般的提醒。','此形式較強烈，須注意與對方的關係。'],
  かい: ['口語疑問','用親近口語向對方詢問情況。','句＋かい','もう帰るのかい。','已經要回去了嗎？','か是一般疑問。','對不熟悉的人可用較禮貌的問句。'],
  ので: ['原因','交代前項原因或理由。','普通形＋ので','疲れたので休む。','因累了而休息。','から較主觀直接。','N、なA＋なので。','y2-l39-g002'],
  けど: ['轉折或鋪陳','表示對比、轉折，或先鋪陳背景以引出下文。','普通形＋けど','高いけど買った。','雖貴還是買下來。','けれども較完整，が較正式。','句末けど也可委婉暗示後文。','y1-l08-g007'],
};

function fallbackTokens(text) {
  if (typeof Intl.Segmenter !== 'function') return [];
  const segments = [...new Intl.Segmenter('ja', { granularity: 'word' }).segment(text)];
  return segments.filter(segment => segment.isWordLike).map((segment,index,arr) => {
    const term = segment.segment;
    const prev = arr[index - 1];
    // In the fallback, only standalone common particles adjacent to lexical
    // words are eligible; morphological notes come from the curated token data.
    const partOfAuxiliary = (term === 'で' && /^(?:でしょう|でした|である|です)/.test(text.slice(segment.index)))
      || (term === 'し' && /^(?:します|しました|しない|しよう)/.test(text.slice(segment.index)));
    const particle = Object.hasOwn(particles, term) && prev && !partOfAuxiliary;
    return {start:segment.index,end:segment.index + term.length,text:term,pos:particle ? '助詞' : '',sub:''};
  });
}

function particleNote(text, token, tokens) {
  const row = particles[token.text];
  if (!row || token.pos !== '助詞') return null;
  let [pattern, meaning, usage, exampleJa, exampleZh, comparison, mistake, sourceId] = row;
  const before = prevToken(tokens, token.start);
  const after = nextToken(tokens, token.end);
  if (token.text === 'が' && token.sub === '接続助詞') {
    pattern = 'が（接續）';
    meaning = '連接前後兩個句子，表示轉折或先交代背景。';
    usage = '普通形／丁寧形＋が';
    exampleJa = '難しいですが、やってみます。';
    exampleZh = '雖然困難，但會嘗試。';
    comparison = 'けど較口語。';
    mistake = '此處不是主語助詞。';
    sourceId = 'y1-l08-g007';
  } else if (token.text === 'と' && /^いい(?:です|よ|ね|な|。|！？|！|？|$)/.test(text.slice(token.end))) {
    pattern = 'と（條件）'; meaning = '把前面的行動當作能帶來好結果的條件。';
    usage = '普通形＋といい'; exampleJa = '早く帰るといい。'; exampleZh = '早點回家比較好。';
    comparison = 'たらいい和ばいい也可以表示建議。'; mistake = '此處不是引用的と。'; sourceId = 'y2-l23-g003';
  } else if (token.text === 'と' && token.sub === '接続助詞') {
    pattern = 'と（條件）'; meaning = '前項條件成立時，後項發生，常用於自然結果或發現。';
    usage = '普通形＋と'; exampleJa = '春になると花が咲く。'; exampleZh = '一到春天，花便開了。';
    comparison = 'たら可用於一次性條件或意志表達。'; mistake = '一般不直接接命令或意志性結論。'; sourceId = 'y2-l23-g003';
  } else if (token.text === 'と' && /^(言|い[うっ]|思|考|聞|伝|書|呼)/.test(after?.text ?? '')) {
    pattern = 'と（引用）'; meaning = '指出後面的說話、思考或記述所涉及的內容。';
    usage = '普通形／引用內容＋と'; exampleJa = '明日行くと言った。'; exampleZh = '他說明天去。';
    comparison = '直接引用可以加引號；間接引用通常以普通形呈現。'; mistake = '不是表示同行對象的と。'; sourceId = 'y2-l21-g003';
  } else if (token.text === 'の' && /^(?:だ|でし|です|であ|では|じゃ|で、)/.test(text.slice(token.end))) {
    // The explanatory question or causal connector already owns this の.
    return null;
  } else if (token.text === 'の' && (token.sub === '準体助詞' || (hasVerb(before) && /[はがを]/.test(after?.text ?? '')))) {
    pattern = 'の（名詞化）'; meaning = '把前面的動作、狀態或句子作為名詞性成分。';
    usage = '普通形＋の＋助詞'; exampleJa = '歌うのが好きだ。'; exampleZh = '喜歡唱歌。';
    comparison = 'こと也可名詞化，偏向概念或事項。'; mistake = '不要與兩個名詞之間的の混淆。'; sourceId = 'y2-l38-g001';
  } else if (token.text === 'の' && token.sub === '終助詞') {
    pattern = 'の（句末）'; meaning = '以熟人間口語提出疑問或帶說明語氣。'; usage = '普通形＋の';
    exampleJa = '何をしているの？'; exampleZh = '正在做甚麼呢？'; comparison = 'のですか較禮貌。'; mistake = 'N、なA接なの。'; sourceId = 'y3-l4-g002';
  } else if (token.text === 'から' && token.sub === '接続助詞') {
    pattern = 'から（原因）'; meaning = '把前面的情況作為後面行為或結果的理由。'; usage = '普通形／丁寧形＋から';
    exampleJa = '疲れたから休む。'; exampleZh = '累了，所以休息。'; sourceId = 'y1-l09-g005';
  } else if (token.text === 'に') {
    if (/着|行|来|帰|向か|戻|入|出|届|乗/.test(after?.lemma ?? after?.text ?? '')) {
      pattern = 'に（到達點）'; meaning = '標示移動所指向或到達的地點。'; usage = '場所＋に＋移動動詞'; sourceId = 'y1-l05-g001';
    } else if (/^(?:[時日月年分秒]|[0-9０-９]+(?:時|日|月|年|分|秒)?|昨日|今日|明日)$/.test(before?.text ?? '')) {
      pattern = 'に（時間）'; meaning = '標示某事件發生的具體時間。'; usage = '時間＋に＋V'; sourceId = 'y1-l04-g003';
    } else if (/^(?:い|居|住|あり|あっ)/.test(after?.lemma ?? after?.text ?? '')) {
      pattern = 'に（存在位置）'; meaning = '指出人、事物或狀態所在的位置。'; usage = '場所＋に＋ある／いる'; sourceId = 'y1-l10-g001';
    }
  } else if (token.text === 'を' && /歩|通|渡|出|離|走/.test(after?.lemma ?? after?.text ?? '')) {
    pattern = 'を（途經或離開）'; meaning = '標示移動的經過場所或離開點。'; usage = '場所＋を＋移動動詞'; sourceId = 'y2-l23-g004';
  }
  if ((token.text === 'て' || token.text === 'で') && token.sub === '接続助詞') {
    pattern = 'て／で（連接）'; meaning = particles.て[1]; usage = particles.て[2]; exampleJa = particles.て[3]; exampleZh = particles.て[4];
    comparison = particles.て[5]; mistake = particles.て[6]; sourceId = particles.て[7];
  }
  if (token.text === 'な' && token.sub !== '終助詞') return null;
  if (token.text === 'わ' && token.sub !== '終助詞') return null;
  if (token.text === 'な' && before?.pos !== '動詞') {
    pattern = 'な（感嘆）'; meaning = '以口語表達感受、自言自語或強調。';
    usage = '句＋な'; exampleJa = 'きれいだな。'; exampleZh = '真漂亮啊。';
    comparison = 'V辭書形＋な也能表示禁止。'; mistake = '依句意區分禁止與感嘆。'; sourceId = undefined;
  }
  if (token.text === 'か' && token.sub === '終助詞') {
    pattern = 'か（句末疑問）'; meaning = '把前面的句子變成疑問，或在確認時提出問題。';
    usage = '句＋か'; exampleJa = 'もう終わりましたか。'; exampleZh = '已經完成了嗎？';
    comparison = '間接疑問的か接其他句子成分。'; mistake = '不要把所有句末か都當成選項。'; sourceId = 'y1-l01-g004';
  }
  if (!pattern.includes(token.text)) pattern = token.text + '（' + pattern + '）';
  return makeNote(text, token.start, token.end, sourceId, {
    pattern, meaning: pattern, context:meaning, usage, exampleJa, exampleZh, comparison, mistake
  });
}

function specialTokenNotes(text, lessonKey, context, tokens) {
  const notes = [];
  for (const token of tokens) {
    const note = particleNote(text, token, tokens);
    if (note) notes.push(note);
    const after = nextToken(tokens, token.end);
    if (context.sourceId === 'y4-l8-g003' && token.text === 'た' && after?.pos === '名詞') {
      notes.push(makeNote(text, token.start, token.end, context.sourceId));
    }
    if (context.sourceId === 'y4-l5-g009' && ['が','の'].includes(token.text) && token.pos === '助詞') {
      const later = tokens.filter(t => t.start >= token.end);
      const verbIndex = later.findIndex(t => hasVerb(t) && /連体形/.test(t.form ?? ''));
      if (verbIndex >= 0 && later[verbIndex + 1]?.pos === '名詞') notes.push(makeNote(text, token.start, token.end, context.sourceId));
    }
    if (context.sourceId === 'y3-l4-g009' && token.text === 'の' && token.pos === '助詞' && after?.sub === '固有名詞') {
      notes.push(makeNote(text, token.start, token.end, context.sourceId));
    }
    if (context.sourceId === 'y4-l12-g002' && /^(れる|られる)$/.test(token.lemma ?? '') && token.pos === '助動詞') {
      notes.push(makeNote(text, token.start, token.end, context.sourceId));
    }
  }
  return notes;
}

function validatedAnnotations(text, entries) {
  return (entries ?? []).flatMap(entry => {
    const {start,end,term,sourceId} = entry ?? {};
    if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end <= start || end > text.length) return [];
    if (term && term !== text.slice(start,end)) return [];
    return [makeNote(text,start,end,sourceId,entry)];
  });
}

function noteIdentity(note) {
  return note.start + ':' + note.end + ':' + (note.pattern || note.sourceId || note.meaning);
}

// School examples include alternatives, explicitly marked bad examples, and
// contrasts with the target construction. These mappings are applied only
// when the school entry is known; they do not guess from an unrelated sentence.
const exampleVariants = {
  'y3-l1-g008': [['のではありません', '在這句否定的是前述解釋，並非否定「寫報告」這個事實。']],
  'y3-l1-g009': [['何台も', '台數多；台是車輛或機械的計數詞。']],
  'y3-l2-g001': [['と(?=、)', '對照例使用〜と表示做完前一動作便發現了後項情況，與本課的たら、た相近。']],
  'y3-l2-g004': [['ように頼まれました', '轉述別人向自己提出的請求；頼まれました是頼む的禮貌過去受身形。']],
  'y3-l3-g002': [['ことにしよう', 'しよう是意向形，表示說話者作出決定。']],
  'y3-l3-g005': [['おいしそう', '從蛋糕的外觀判斷看起來好吃；おいしい去い再接そう。']],
  'y3-l3-g006': [['た｛(?:〇)?あと／(?:X )?あとで｝', '比較あと和あとで。あと可引出隨後的狀態；あとで常引出之後另做的行動。']],
  'y3-l4-g001': [['とのことです|ということですね', '傳達他人的消息、指示或作確認的轉述。']],
  'y3-l4-g004': [['(?:させられました|わせられた|わされた)', '使役被動，從被要求採取該行動者的角度敘述。']],
  'y3-l4-g005': [['であった', 'である的過去式，為正式書面語的判斷。']],
  'y3-l4-g006': [['洗い|飲み|遊び|話し|優しく|よく(?=、)', '連用中頓，把動作或性質連到下一項。']],
  'y3-l4-g007': [['たがらない', '表示從他人行為觀察到不願做某事；たがる變否定形。']],
  'y3-l4-g008': [['｛な／である｝こと', '兩種形式都把な形容詞的述語名詞化。']],
  'y3-l4-g009': [['あさっての金曜日', 'あさって和金曜日在此指同一天，前一名詞補充說明後一名詞。']],
  'y4-l5-g003': [['上ったところで', '在走上樓梯之後所在的位置等候。']],
  'y4-l5-g005': [['へのお土産', '直接以へ＋の修飾送給老師的手信。'],['部長に伝えて', '對照例：に直接標示傳達的對象；若作名詞修飾而表方向，可考慮への。'],['大学院で医学', '對照例：で標示進行研究的場所；作名詞修飾時才接N＋での。']],
  'y4-l5-g008': [['ますから、[^。！？]+?くれますか', '先告知接下來短暫離開，然後請求對方在原地等候。']],
  'y4-l6-g002': [['つもりはありません', '以名詞つもり加否定存在形式，表示沒有這樣的意圖。']],
  'y4-l6-g006': [['してきた', 'においがする表示聞到氣味，てくる表示開始感覺到。']],
  'y4-l6-g007': [['こんなこと', 'こ系指示後面將提到的內容，先概括下文消息。']],
  'y4-l7-g001': [['なくてもかまいません', '允許不做或不具備這個條件，語氣較鄭重。']],
  'y4-l7-g002': [['だけ(?=います)', '限定符合該條件的人數。']],
  'y4-l7-g004': [['(?:がっかり|感心)させられた', '使役受身表達事情引起當事人不由自主的感受。']],
  'y4-l7-g005': [['なら(?=パワー)', '承接對方要買電腦這個前提，提出建議。']],
  'y4-l8-g003': [['読んだ(?=山下さん)', '標有≠的對比示範：読んだ表示已讀過的人，不能直接取代表示正在讀書的読んでいる。']],
  'y4-l9-g001': [['おありです', 'あり是ある的連用形，以お〜です敬語詢問對方是否有時間。']],
  'y4-l9-g002': [['(?:ても|でも)かまいません(?:か)?', '以禮貌形式表示允許或詢問是否可以。']],
  'y4-l9-g004': [['ほど[^。！？]{0,25}?はいません', '表示沒有其他人達到這個程度，是突顯最高程度的比較。']],
  'y4-l9-g005': [['ためです', '以禮貌句末形式回答造成某結果的原因。']],
  'y4-l9-g006': [['安ければ、買った', '實際沒有購買，假想如果較便宜便會購買。']],
  'y4-l10-g002': [['こと｛が／も｝ある', '兩種助詞均可表示這個情況有時會發生。']],
  'y4-l10-g003': [['｝結果', '括號內是替代形式，均表示前項過程得出的結果。']],
  'y4-l10-g004': [['(?:食べ|読み)出し(?:ましょう|てください)', '教材以X標示的錯誤例。出す表示突然開始，不適合這種意志提議或直接請求；此處用始める。']],
  'y4-l10-g007': [['走り続けて', '連用形走り與続ける組成複合動詞，表示持續跑。']],
  'y4-l11-g001': [['なってきました', '逐漸向現在發展，表示狀態漸變至今。']],
  'y4-l11-g003': [['のほうが', '回答兩個地點的比較時，以被選擇的一方＋のほうが回應。'],['東京より', '標示比較基準東京。教材標有×的答案在直接回答二選一時不如〜のほうが自然。']],
  'y4-l11-g004': [['家らしい|あなたらしくない', '表示某種類或人物本來具有的特徵，否定用らしくない。']],
  'y4-l11-g005': [['らしい(?=よ)', '根據讀來的資訊推測，以よ告知對方。']],
  'y4-l11-g007': [['かけずに|下がらず', 'かけずに表示未做前項便做後項；下がらず則表示未下降而產生後項的原因。']],
  'y4-l11-g008': [['焼けている|起こっていない|留学している', '在歷史或經驗語境描述截至現在的經歷或事實。']],
  'y4-l11-g009': [['なんか(?:いかがでしょうか|いいと思う)', '以某個例子或人選提出柔和建議；いかがでしょうか是禮貌表達。']],
  'y4-l12-g001': [['ものですから', '以禮貌形式說明個人原因，帶解釋或辯解語氣。']],
  'y4-l12-g007': [['みたいだ(?=ね)|ようです(?=ので)', '情況推測；ようです比みたいだ更正式。']],
  'y4-l12-g008': [['どちらかと言えば', '以「如果必須在兩方作選擇」引出較傾向的一方。']]
};

function sourceExampleNotes(text, sourceId) {
  return (exampleVariants[sourceId] ?? []).flatMap(([expression, context]) => {
    const matches = text.matchAll(new RegExp(expression,'gu'));
    return [...matches].map(match => makeNote(text,match.index,match.index + match[0].length,sourceId,{context}));
  });
}

// Short replies and adverbial formulae are often complete utterances without
// any conjugating word. They need their own notes as well.
const conversationalExpressions = [
  ['はい', 'はい（應答）', '是、明白了', '禮貌地回答、確認收到訊息，或表示正在聆聽。', 'はい、分かりました。', '好，我明白了。', 'ええ也表示同意，語氣較輕鬆。', 'はい不一定表示同意對方意見，有時只是應聲。', 'y1-l02-g001', true],
  ['ええ', 'ええ（應答）', '是的、嗯', '對提問或陳述作口語肯定回應。', 'ええ、そうです。', '是的，沒錯。', 'はい通常更正式。', '拖長音時也可表意外，要看當時語氣。', 'y1-l02-g001', true],
  ['いいえ', 'いいえ（應答）', '不是、沒有', '以否定回答提問，亦可禮貌拒絕或回應道謝。', 'いいえ、違います。', '不，不是的。', 'いや較隨意，也可表示反感。', '對否定疑問，應按實際情況與後續說明判斷回答。', 'y1-l02-g001', true],
  ['ねえ|ねぇ', 'ねえ（呼喚）', '喂、你聽我說', '口語開頭引起聽者注意，常用於熟人會話。', 'ねえ、ちょっと聞いて。', '喂，聽我說一下。', '句末ね是確認或共感。', '不熟的人宜用すみません等較禮貌的呼喚。', undefined, true],
  ['あの(?:う)?', 'あの（話語開頭）', '那個、請問', '在開始說話或猶豫時用作填充語，也可吸引聽者注意。', 'あの、すみません。', '那個，不好意思。', 'あの＋名詞則是指示詞。', '若直接接名詞，須判斷是否為文脈指示詞。', undefined, true],
  ['どうぞ', 'どうぞ（請）', '請、請便', '鼓勵或允許對方先做某事，也可在交付物品時使用。', 'どうぞお入りください。', '請進。', 'どうか用於較懇切的請求。', '道謝時的どうも和請對方行動的どうぞ含意不同。'],
  ['どうも', 'どうも（口語副詞）', '實在、多謝、總覺得', '可加強道謝或道歉，單獨作輕便問候，亦可表示難以確定的感受。', 'どうもありがとうございます。', '非常感謝。', 'とても是程度很高；どうも也可表示似乎不太明白的感受。', '須依後續詞語判斷語意。'],
  ['そうそう', 'そうそう（附和）', '對對、就是這樣', '反覆使用そう以表示認同，或突然想起某事。', 'そうそう、その話です。', '對對，就是那件事。', 'そうです較正式。', '在正式場合多用完整肯定句。', 'y1-l02-g001', true],
  ['そう(?:です(?:か|ね)?|だ(?:ね|よ)?|か|ね)?', 'そう（指代或應答）', '是這樣、原來如此', '指代剛才提到的內容，作認同、確認或表示理解。', 'そうですか。分かりました。', '原來如此，我明白了。', 'Vます形詞幹＋そうだ可表樣態；這裡的そう獨立指代內容。', '不要把應答そう與推測樣態そうだ混為一談。', 'y1-l02-g001', true],
  ['何とか|なんとか', '何とか（副詞）', '想辦法、勉強做到', '即使有困難，仍設法促成某事。亦可用於記不起的名稱。', '何とか間に合った。', '總算趕得及。', 'どうにか語意相近；何か表示某件未知的事。', '若後接という等引用用法，有時是指記不起的事物名稱。'],
  ['じゃあ|じゃ', 'じゃあ（接續）', '那麼、這樣的話', '接續前面的情況，提出下一步行動或結束會話。', 'じゃあ、また明日。', '那麼，明天見。', 'では較正式；名詞後方的じゃ是では的縮約。', '句首接續用法不要解釋為否定。', undefined, true],
  ['ふうん|ふーん', 'ふうん（應答）', '哦、這樣啊', '表示聽到資訊後的感受，可能是理解、興趣或保留態度。', 'ふうん、知らなかった。', '哦，我以前不知道。', 'そうですか較禮貌。', '聲調可能影響是否表現出興趣。', undefined, true],
  ['いや', 'いや（應答）', '不、不是這樣', '隨意地否定、修正說法；亦可作稍作遲疑的話語開頭。', 'いや、そうじゃない。', '不，不是這樣。', 'いいえ較禮貌；嫌だ描述不喜歡。', '正式場合使用いや直接否定可能顯得突兀。', undefined, true],
  ['おかげさまで|お陰様で', 'おかげさまで（慣用語）', '託您的福、多虧大家', '回應他人關心或說明事情順利時謙遜地表達感謝。', 'おかげさまで、元気です。', '託您的福，我很好。', 'おかげで可直接指某人或某事帶來好結果。', '多用於好消息或正面情況。', 'y4-l12-g006'],
  ['お願いします|お願いいたします|お願い致します', 'お願いします（請託）', '拜託您、麻煩您', '以謙遜的形式提出請求，亦可配合交付、委託等情境。', 'これをお願いします。', '麻煩您處理這個。', '〜てください說明具體行為；お願いします也可由語境補足內容。', '正式場合可用お願いいたします。', 'y1-l14-g004'],
  ['また今度', 'また今度（慣用語）', '下次吧', '表示把某個行動或約定留待未來另一個機會。', '今日は忙しいから、また今度。', '今天很忙，下次吧。', 'また明日指定明天；今度的時間更概括。', '今度也可依上下文表示這一次。'],
  ['さっぱり', 'さっぱり（副詞）', '完全、清爽', '和否定述語搭配表示一點也不；在正面狀態中可以表示清爽、俐落。', 'さっぱり分からない。', '完全不明白。', '全然常加否定；さっぱりした另有清爽語意。', '語意依後項而異。'],
  ['てっきり', 'てっきり（副詞）', '滿以為', '表示說話者原先深信某事如此，常在後面指出實際情況與預期有出入。', 'てっきり休みだと思っていた。', '我還以為一定是休息日。', 'きっと多為現在或未來強烈推測；てっきり常回顧原本認知。', '常和と思っていた等表達搭配。'],
  ['こんなこと|そんなこと|あんなこと', 'こんな／そんな／あんな＋こと', '這樣／那樣的事', '用指示連體詞修飾こと，概括剛提到或雙方認知的事情。', 'そんなことは知らなかった。', '我不知道有這樣的事。', 'これ／それ／あれ可以單獨作名詞；こんな等通常要修飾名詞。', '按所指事物是否接近說話者或前文來選擇。', 'y4-l5-g001'],
];

function wordBoundaries(tokens, start, end) {
  return tokens.some(token => token.start === start) && tokens.some(token => token.end === end);
}

function atUtteranceStart(text, start) {
  return start === 0 || /[\s、。！？?!…:：「『（(]$/.test(text.slice(0,start));
}

function conversationalNotes(text, tokens) {
  const notes = [];
  for (const row of conversationalExpressions) {
    const [expression, pattern, meaning, explanation, exampleJa, exampleZh, comparison, mistake, sourceId, reply] = row;
    for (const match of text.matchAll(new RegExp(expression,'gu'))) {
      const start = match.index;
      const end = start + match[0].length;
      const boundary = wordBoundaries(tokens,start,end);
      if (reply) {
        if (!atUtteranceStart(text,start) || !(/^[\s、。！？?!…」』）)\n]/.test(text.slice(end)) || end === text.length)) continue;
      } else if (!boundary && (start !== 0 || end !== text.length)) {
        continue;
      }
      if (notes.some(note => note.start <= start && note.end >= end)) continue;
      let context = explanation;
      let reference = sourceId;
      if (/^こんな/.test(match[0])) reference = 'y4-l6-g007';
      if (match[0] === 'さっぱり' && /(?:ない|ません)/.test(text.slice(end))) context = '加強否定述語，表示完全沒有或完全不明白。';
      if (/^(?:何とか|なんとか)$/.test(match[0]) && /^(?:という|って)/.test(text.slice(end))) context = '以暫時想不起的名稱引出後方所指事物。';
      notes.push(makeNote(text,start,end,reference,{pattern,meaning,context,usage:'慣用表達・' + pattern,exampleJa,exampleZh,comparison,mistake}));
    }
  }
  return notes;
}

function copulaNote(text,start,end,kind) {
  const forms = {
    plain:['だ（普通體判斷）','是、屬於','以簡體肯定或敘述名詞、な形容詞的狀態。','名詞／な形容詞詞幹＋だ','今日は休みだ。','今天是休息日。','です是禮貌體；だ也有過去形だった。','い形容詞或普通形動詞後一般不加だ。','y1-l20-g001'],
    polite:['です（禮貌斷定）','是、呈現某狀態','以禮貌語氣陳述身份、性質或狀態。','名詞／な形容詞詞幹＋です；い形容詞普通形＋です','この店は便利です。','這家店很方便。','だ是普通體；でした是禮貌過去形。','動詞ます形後一般不再加です。','y1-l01-g002'],
    conjecture:['でしょう（推測・確認）','大概、是吧','對情況作較禮貌的推測，亦可在會話中尋求確認。','普通形（N・なA去だ）＋でしょう','明日は晴れるでしょう。','明天大概會放晴吧。','だろう為普通體，かもしれない確信程度通常較低。','加か或使用疑問語調時可成為委婉提問。','y2-l32-g002'],
    negative:['ません（禮貌否定）','不、沒有','用動詞禮貌形式否定非過去的行為或狀態。','Vます形詞幹＋ません','今日は行きません。','今天不去。','ませんでした是禮貌過去否定。','〜ませんか也可是一種邀請。','y1-l04-g005'],
  };
  let [pattern,meaning,context,usage,exampleJa,exampleZh,comparison,mistake,sourceId] = forms[kind];
  const term = text.slice(start,end);
  if (term === 'でした' || term === 'だった') {
    pattern = term + '（過去斷定）'; meaning = '曾是、當時呈現某種狀態';
    context = '以' + (term === 'でした' ? '禮貌體' : '普通體') + '陳述過去的情況。';
    exampleJa = term === 'でした' ? '昨日は休みでした。' : '昨日は休みだった。'; exampleZh = '昨天是休息日。';
    sourceId = 'y1-l12-g001';
  } else if (term === 'ませんでした') {
    pattern = 'ませんでした（禮貌過去否定）'; meaning = '沒有做過去某個動作';
    context = '以禮貌形式否定過去的行動或狀態。'; exampleJa = '昨日は行きませんでした。'; exampleZh = '昨天沒有去。';
  }
  return makeNote(text,start,end,sourceId,{pattern,meaning,context,usage,exampleJa,exampleZh,comparison,mistake});
}

function baselineGrammarNotes(text, tokens, hasTags) {
  const notes = [];
  for (const [i, token] of tokens.entries()) {
    const previous = tokens[i-1];
    const next = tokens[i+1];
    const after = tokens[i+2];
    if (hasTags && token.pos === '助動詞') {
      if (token.conjugation === '助動詞-デス') {
        if (token.text === 'です' || (token.text === 'でし' && next?.text === 'た')) {
          notes.push(copulaNote(text,token.start,token.text==='でし' ? next.end : token.end,'polite'));
        } else if (token.text === 'でしょう' && !/[のん]$/.test(text.slice(0,token.start))) {
          notes.push(copulaNote(text,token.start,token.end,'conjecture'));
        }
      }
      if (token.conjugation === '助動詞-ダ' && (token.text === 'だ' || (token.text === 'だっ' && next?.text === 'た'))) {
        notes.push(copulaNote(text,token.start,token.text === 'だっ' ? next.end : token.end,'plain'));
      }
      if (token.conjugation === '助動詞-マス' && token.text === 'ませ' && next?.text === 'ん') {
        const end = after?.text === 'でし' && tokens[i+3]?.text === 'た' ? tokens[i+3].end : next.end;
        notes.push(copulaNote(text,token.start,end,'negative'));
      }
      if (token.conjugation === '助動詞-ダ' && token.text === 'な' && (previous?.pos === '形状詞' || /形状詞可能/.test(previous?.sub ?? '') || previous?.text === '的') && next?.pos === '名詞') {
        const stem = previous.text === '的' && tokens[i-2]?.pos === '名詞' ? tokens[i-2] : previous;
        notes.push(naAdjectiveNote(text,stem.start,token.end,text.slice(stem.start,token.start)));
      }
    }
    const isNameSuffix = token.text === 'さん' && (hasTags ? token.pos === '接尾辞' : text === 'さん' || /[一-龯ァ-ヺ]$/.test(text.slice(0,token.start)));
    if (isNameSuffix) {
      notes.push(makeNote(text,token.start,token.end,'y1-l01-g007',{
        pattern:'〜さん（稱呼）', meaning:'一般禮貌的稱呼後綴',
        context:'放在人名、身份或稱呼後，表示基本敬意。', usage:'人名／稱呼＋さん',
        exampleJa:'田中さん、おはようございます。',exampleZh:'田中先生，早晨。',comparison:'様更加鄭重；ちゃん較親暱。',mistake:'通常不會在自己的名字後面加さん。'
      }));
    }
    if (hasTags && token.lemma === 'らしい' && token.pos === '接尾辞' && previous) {
      notes.push(makeNote(text,previous.start,token.end,'y4-l11-g004',{context:'「' + previous.text + '」所具備的典型特徵；らしい在這裏作形容詞性後綴。'}));
    } else if (hasTags && token.conjugation === '助動詞-ラシイ') {
      notes.push(makeNote(text,token.start,token.end,'y4-l11-g005',{context:'根據外部消息或已有判斷提出推測。'}));
    }
  }
  if (!hasTags) {
    // Limit raw-text matching to complete clause endings and well-known
    // adjective stems. With no morphology, a final だ after ん or い may be
    // verb past tense, and should not receive a copula note.
    for (const match of text.matchAll(/(?:でしょう|でした|です|ませんでした|ません|だった|だ)(?=$|[、。！？?！\sかねよ」』])/gu)) {
      const start = match.index;
      const term = match[0];
      const end = start + term.length;
      if (term.startsWith('だ') && /[んい]$/.test(text.slice(0,start))) continue;
      if (term === 'でしょう' && /[のん]$/.test(text.slice(0,start))) continue;
      const kind = term === 'でしょう' ? 'conjecture' : term.startsWith('で') ? 'polite' : term.startsWith('ま') ? 'negative' : 'plain';
      notes.push(copulaNote(text,start,end,kind));
    }
    for (const match of text.matchAll(/(?:静か|きれい|綺麗|便利|不便|有名|大切|元気|簡単|新鮮|安全|丁寧|親切|必要|重要|不思議|自由|立派|丈夫|好き|嫌い|上手|下手|にぎやか|賑やか)な(?=[一-龯ァ-ヺ])/gu)) {
      notes.push(naAdjectiveNote(text,match.index,match.index+match[0].length,match[0].slice(0,-1)));
    }
  }
  for (const match of text.matchAll(/といい(?=$|[。！？?！、]|です|よ|ね|な)/gu)) {
    const start = match.index;
    const following = tokenAt(tokens,start+1);
    if (hasTags && following?.pos !== '形容詞') continue;
    notes.push(makeNote(text,start,start+match[0].length,undefined,{
      pattern:'V普通形＋といい',meaning:'最好如此、希望如此',context:'提出一個可改善情況的做法，或表達希望某條件實現。',
      usage:'V普通形＋といい',exampleJa:'早く帰るといいよ。',exampleZh:'早點回家比較好。',
      comparison:'たらいい和ばいい也是常用的建議形式。',mistake:'不是以と引用言う的「と言い」。'
    }));
  }
  return notes;
}

function naAdjectiveNote(text,start,end,stem) {
  return makeNote(text,start,end,'y1-l08-g005',{
    pattern:'な形容詞＋な＋名詞',meaning:'以性質修飾名詞',
    context:'「' + stem + '」是な形容詞的詞幹，接な以描述後面的名詞。',
    usage:'な形容詞詞幹＋な＋N',exampleJa:'静かな部屋で読む。',exampleZh:'在安靜的房間看書。',
    comparison:'い形容詞直接以い結尾修飾名詞。',mistake:'きれい雖以い結尾，仍是な形容詞。'
  });
}

function looksLikeJapaneseFragment(text) {
  // Japanese strings supplied by the app have morphology. The fallback is
  // for new Japanese examples, not for Chinese explanations containing a
  // quoted kana or a grammar label.
  if (/(?:中文|繁中|日文原句|這|嗎|麼|們|裡|說明|解釋|文法註釋|翻譯|原句|欄位|正確答案|表示主題|表示對象)/.test(text)) return false;
  const kana = text.match(/[ぁ-ゖァ-ヺ]/g)?.length ?? 0;
  const han = text.match(/[一-龯]/g)?.length ?? 0;
  return kana >= 2 || (kana === 1 && han <= 2);
}

export function analyzeGrammar(text, lessonKey, context = {}) {
  if (typeof text !== 'string' || !hasGrammarNotes(lessonKey)) return [];
  if (isBeginner(lessonKey)) return beginnerNotes(text,lessonKey,context,grammarReference);
  const automatic = !context.annotationsOnly && !context.annotations?.length;
  const word = automatic && wordUsageNote(text, context.kind === 'listening-focus' ? lessonKey : context.sourceId);
  if (word) return [word];
  // Feedback is usually Chinese prose. Analyse only the quoted Japanese in
  // mixed explanations, retaining each occurrence's offset in the whole line.
  if (automatic && /(?:^|-)feedback$/.test(context.kind) && text.includes('「')) {
    const fragments = [];
    for (const match of text.matchAll(/「([^「」]+)」/gu)) {
      const phrase = match[1];
      if (!/[ぁ-ゖァ-ヺ]/.test(phrase)) continue;
      const offset = match.index + 1;
      for (const note of analyzeGrammar(phrase,lessonKey,{kind:'quotation',sourceId:context.sourceId})) {
        fragments.push({...note,start:offset+note.start,end:offset+note.end});
      }
    }
    return fragments;
  }
  const curated = validatedAnnotations(text, [
    ...(context.annotationsOnly ? [] : sentenceNotes(text, lessonKey)),
    ...(context.annotations ?? [])
  ]);
  if (!/[ぁ-ゖァ-ヺ]/.test(text) && !curated.length) return context.annotationsOnly ? [] : applySentenceFocus(text,lessonKey,[],grammarReferenceDetails);
  const tokens = grammarTokens(text, lessonKey);
  if (!tokens.length && !looksLikeJapaneseFragment(text) && !curated.length) return [];
  const tokenList = tokens.length ? tokens : fallbackTokens(text);
  const notes = [...curated];
  if (!context.annotationsOnly) {
    notes.push(...sourceExampleNotes(text,context.sourceId));
    const formulaNotes = conversationalNotes(text,tokenList);
    const withinFormula = (start,end) => formulaNotes.some(note => note.start <= start && note.end >= end);
    notes.push(...formulaNotes);
    const baseline = baselineGrammarNotes(text,tokenList,tokens.length > 0);
    notes.push(...baseline);
    for (const rule of rules) {
      if (!rule.expression) continue;
      for (const match of text.matchAll(rule.expression)) {
        if (!ruleAllowed(rule.sourceId, match, text, tokens, context.sourceId)) continue;
        const start = match.index;
        const end = start + match[0].length;
        if (withinFormula(start,end) && /^(?:y4-l6-g004|y4-l8-g002|y1-l04-g005|y4-l5-g001)$/.test(rule.sourceId) && rule.sourceId !== context.sourceId) continue;
        if (rule.sourceId !== context.sourceId && /^(?:y4-l5-g006|y1-l04-g005)$/.test(rule.sourceId)
          && baseline.some(note => note.start === start && note.end === end)) continue;
        const sourceId = rule.sourceId === 'y2-l26-g003' && match[0].startsWith('れば') ? 'y2-l35-g004' : rule.sourceId;
        const overrides = sourceId !== rule.sourceId
          ? {pattern:'疑問詞＋V條件形＋いい', meaning:'詢問適當的行動或方法。', usage:'Vば形＋いい', exampleJa:'どうすればいいですか。', exampleZh:'應該怎樣做呢？', comparison:'たらいい也能詢問做法。', mistake:'條件形的活用因動詞類別而異。'}
          : {};
        notes.push(makeNote(text,start,end,sourceId,overrides));
      }
    }
    const particleNotes = specialTokenNotes(text, lessonKey, context, tokenList).filter(note => {
      if (!tokens.length && withinFormula(note.start,note.end)) return false;
      if (note.term === 'ほど' && notes.some(other => other.sourceId === 'y4-l9-g004' && other.start <= note.start && other.end >= note.end)) return false;
      return true;
    });
    notes.push(...particleNotes);
  }
  const unique = new Map();
  for (const note of notes) {
    const key = noteIdentity(note);
    const prior = unique.get(key);
    if (prior) continue;
    // Sentence-specific analysis wins over another description of the exact
    // same occurrence and lesson reference; distinct overlapping analyses stay.
    if (curated.some(item => item !== note && item.start === note.start && item.end === note.end
      && item.sourceId && item.sourceId === note.sourceId)) continue;
    if (note.meaning || note.context) unique.set(key,note);
  }
  const result = [...unique.values()].sort((a,b) => a.start - b.start || b.end - a.end);
  return context.annotationsOnly ? result : applySentenceFocus(text,lessonKey,result,grammarReferenceDetails);
}
