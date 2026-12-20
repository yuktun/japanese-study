// Each entry links the surface form to a school point. Examples are original.
function form(sourceId, pattern, meaning, usage, exampleJa, exampleZh, mistake) {
  return { sourceId, pattern, meaning, usage, exampleJa, exampleZh, mistake };
}

const forms = {
  te: form('y1-l14-g002', '動詞て形', '連接動作，或接另一個表達。', '一段動詞去る＋て。五段動詞按字尾變成って／んで／いて／いで／して。', '窓を開けて、風を入れた。', '打開窗，讓風吹進來。', '行く的て形是行って。'),
  ta: form('y1-l19-g001', '動詞た形', '表示已發生的事，也可以修飾名詞。', '把て形末尾的て／で換成た／だ。', '昨日借りた本を返す。', '歸還昨天借的書。', '読む的た形是読んだ，保留濁音。'),
  tara: form('y2-l25-g001', '～たら', '先提出條件或時間，再說接下來的事。', '普通形過去式＋ら。', '着いたら知らせてね。', '到達後請通知我。', '談未來的條件也用たら。'),
  ba: form('y2-l35-g001', '条件形 ～ば', '提出後項成立的條件。', '五段動詞的う段改成え段＋ば。一段動詞的る改成れば。い形容詞去い＋ければ。', '急げば間に合う。', '趕快一點就來得及。', 'する變成すれば，来る變成来れば。'),
  negative: form('y1-l17-g001', '動詞ない形', '否定動作或狀態。', '五段動詞改用あ段＋ない。一段動詞去る＋ない。', '今日は出かけない。', '今天不出門。', '買う變成買わない。ある的否定是ない。'),
  negativePast: form('y1-l20-g001', '～なかった', '表示過去沒有做某事。', '將ない的い換成かった。', '昨日は雨が降らなかった。', '昨天沒有下雨。', '避免把過去式た直接接在ない後面。'),
  stem: form('y1-l13-g002', '動詞ます形去ます', '用動詞的連用形接續其他成分。', '先變成ます形，再去掉ます，保留前面的部分。', '手紙を書き始めた。', '開始寫信了。', '五段動詞須先改成い段，例「書く→書き」。'),
  polite: form('y1-l04-g005', '動詞ます形', '禮貌地敘述動作。', 'ます表示非過去，ました表示過去，否定為ません／ませんでした。', '明日伺います。', '明天我會前來拜訪。', 'ます本身可以表示未來，不需要再加時間助動詞。'),
  wish: form('y1-l13-g003', '～たい', '說出想做的事。', '動詞ます形去ます＋たい。たい按い形容詞變化。', 'もっと練習したい。', '我想多練習。', '否定是たくない。'),
  invite: form('y1-l06-g007', '～ましょう', '禮貌地提議一起行動或主動承擔。', '動詞ます形去ます＋ましょう。', '一緒に帰りましょう。', '一起回去吧。', '詢問對方意願時也可用ませんか。'),
  intent: form('y2-l31-g001', '意向形', '表示意志或提議，也用於表達打算和嘗試。', '五段動詞改成お段＋う，一段動詞去る＋よう。', '次は電車で行こうと思う。', '下次我打算乘電車去。', 'する變成しよう，来る變成来よう。'),
  command: form('y2-l33-g001', '命令形', '直接要求對方採取行動。', '五段動詞改為え段，一段動詞去る＋ろ。', '危ない、逃げろ！', '危險，快逃！', '語氣強烈，一般請求可用てください。'),
  causative: form('y3-l48-g001', '使役形 ～せる／させる', '讓、准許或要求別人採取行動。', '五段動詞あ段＋せる，一段動詞去る＋させる。', '子どもに好きな本を選ばせた。', '讓孩子選了喜歡的書。', 'する的使役形是させる。'),
  passive: form('y2-l37-g001', '受身形 ～れる／られる', '從承受動作的一方來敘述。', '五段動詞あ段＋れる，一段動詞去る＋られる。', '新しい駅が造られた。', '新車站建好了。', '一段動詞的可能形也有られる，要看主語和語境。'),
  reru: form('y2-l37-g001', '～れる／られる', '可以表示被動、尊敬，也可用於一段動詞的可能形。', '看主語是承受動作、受尊敬的人，還是具有某種能力的人。', 'これは生で食べられる。', '這個可以生吃。', '看到られる時先看誰做動作，再判別意思。'),
  possible: form('y2-l27-g001', '可能形', '表示有能力或條件做某事。', '五段動詞改用え段＋る。', 'ここから海まで歩けます。', '從這裏可以步行到海邊。', '見える、聞こえる強調自然看得見、聽得到。'),
  plain: form('y1-l18-g001', '動詞辞書形', '用動詞原形表示習慣、一般情況或將來的事。', '這是肯定、非過去的普通形，可直接接多種句型。', '毎朝公園を歩く。', '每天早上在公園散步。', '動詞普通形後面不用另加だ。'),
  noun: form('y2-l22-g001', '動詞普通形＋名詞', '前面的動作限定後面的名詞。', '將修飾名詞的動詞放在名詞前。', '駅へ行く道は広い。', '通往車站的路很寬。', '動詞與被修飾的名詞之間不用加の。'),
  adjective: form('y1-l08-g001', 'い形容詞', '描述人、物或情況的性質。', '保留末尾的い即可修飾名詞或作述語。', 'この道は狭い。', '這條路很窄。', '普通形句末不用另加だ。'),
  adjectivePast: form('y1-l12-g001', 'い形容詞過去式', '說明過去的狀態。', '去い＋かった。', '昨日は寒かった。', '昨天很冷。', 'いい的過去式是よかった。'),
  adjectiveKu: form('y1-l19-g004', 'い形容詞 ～く', '把形容詞接到後面的動詞或否定成分。', '去い＋く。接なる表示變化，接ない表示否定。', '風が強くなった。', '風變強了。', 'いい變成よく。'),
  adjectiveTe: form('y1-l16-g005', 'い形容詞 ～くて', '把性質或狀態連到下一項。', '去い＋くて。', 'この部屋は広くて明るい。', '這個房間又寬敞又明亮。', 'な形容詞用で連接。')
};

const potentialBases = new Map(Object.entries({
  話せる:'話す', 行ける:'行く', 書ける:'書く', 買える:'買う', 飲める:'飲む', 読める:'読む',
  歩ける:'歩く', 使える:'使う', 住める:'住む', 乗れる:'乗る', 会える:'会う',
  言える:'言う', 泳げる:'泳ぐ', 走れる:'走る', 働ける:'働く', 待てる:'待つ',
  聞ける:'聞く', 持てる:'持つ', 帰れる:'帰る', もらえる:'もらう'
}));

function inflection(tokens, i) {
  const verb = tokens[i];
  const next = tokens[i + 1];
  const tail = next?.text;
  const after = tokens[i + 2]?.text;
  if (verb.form === '仮定形-一般' && tail === 'ば') return ['ba', 1];
  if (verb.pos === '形容詞') {
    if (verb.form === '連用形-促音便' && tail === 'た') return ['adjectivePast', 1];
    if (verb.text.endsWith('く')) return tail === 'て' ? ['adjectiveTe', 1] : ['adjectiveKu', 0];
    if (verb.text.endsWith('い')) return ['adjective', 0];
    return;
  }
  if (verb.form === '意志推量形') return ['intent', 0];
  if (verb.form === '命令形') return ['command', 0];
  if (next?.pos === '助動詞') {
    if (next.conjugation === '助動詞-タ') return [tail.endsWith('ら') ? 'tara' : 'ta', 1];
    if (next.conjugation === '助動詞-ナイ') {
      if (tail === 'なかっ' && after === 'た') return ['negativePast', 2];
      return ['negative', 1];
    }
    if (next.conjugation === '助動詞-マス') {
      if (tail === 'ましょう') return ['invite', 1];
      if (tail === 'ませ' && after === 'ん' && tokens[i + 3]?.text === 'でし' && tokens[i + 4]?.text === 'た') return ['polite', 4];
      if (tail === 'まし' && after === 'た' || tail === 'ませ' && after === 'ん') return ['polite', 2];
      if (tail === 'ます') return ['polite', 1];
    }
    if (next.conjugation === '助動詞-タイ') return ['wish', 1];
    if (next.conjugation === '下一段-サ行') return ['causative', 1];
    if (next.conjugation === '助動詞-レル') {
      const passive = ['忘れる','使う','書く','かく','作る','建てる','呼ぶ','言う','盗む','叱る','選ぶ'].includes(verb.lemma);
      return [passive ? 'passive' : 'reru', 1];
    }
  }
  if (next?.sub === '接続助詞' && (tail === 'て' || tail === 'で')) return ['te', 1];
  if (verb.form === '連用形-一般') return ['stem', 0];
  if (verb.form.startsWith('連体形') && next?.pos === '名詞' && next.sub === '普通名詞') return ['noun', 0];
  if (verb.form.startsWith('終止形') || verb.form.startsWith('連体形')) return ['plain', 0];
}

export function inflectionNotes(text, tokens) {
  const notes = [];
  for (const [i, word] of tokens.entries()) {
    if (!['動詞','形容詞'].includes(word.pos) || !/[ぁ-ヿ一-龯]/u.test(word.text)) continue;
    const previous = tokens[i - 1];
    const base = previous?.sub?.startsWith('サ変') && word.lemma === 'する' ? previous : word;
    const start = base.start;
    const lemma = (base === word ? '' : base.text) + word.lemma;
    const potential = potentialBases.get(lemma);
    if (potential) {
      notes.push({ ...forms.possible, start, end:word.end, term:text.slice(start,word.end),
        context:'「' + potential + '」變成「' + lemma + '」，表示能夠做到。', sourceLabel:'AI 補充說明' });
    }
    const result = inflection(tokens, i);
    if (!result) continue;
    const [kind, extra] = result;
    if (potential && kind === 'plain') continue;
    const end = tokens[i + extra].end;
    const term = text.slice(start, end);
    const next = tokens[i + extra + 1];
    const following = next && next.pos !== '補助記号' ? '，後接「' + next.text + '」' : '';
    const context = lemma === term ? '「' + term + '」在這裏用原形' + following + '。'
      : '「' + lemma + '」在這裏變成「' + term + '」' + following + '。';
    notes.push({ ...forms[kind], start, end, term, context, sourceLabel:'AI 補充說明' });
  }
  return notes;
}
