import { mountGrammarNotes } from './grammar-notes.mjs';
import { grammarReferenceDetails } from './grammar-analysis.mjs';
import { escapeHtml as html, studyDetailsHtml, studySearchText } from './study-content.mjs';
import { lessonKey, materialUrl } from './course-catalog.mjs';
import { grammarTopics } from './grammar-topics.mjs';
import { saveNavigation } from './navigation-state.mjs';

// IDs also disambiguate the two books with lessons numbered 1–12.
export const comparisons = [
  ['そうです', 'そう そうです 樣態 看起來 看來 好像 似乎 聽說 傳聞 そうだ', 'y3-l43-g001', 'y3-l47-g001'],
  ['ている・てある', 'てある てあります ている ています 結果狀態 自他動詞', 'y2-l29-g002', 'y2-l30-g001', 'y2-l30-g002'],
  ['ために・ように', 'ために ように 為了 目的', 'y2-l36-g001', 'y3-l42-g001'],
  ['たところ・たばかり', 'たところ たばかり 剛剛 剛才', 'y3-l46-g001', 'y3-l46-g002'],
  ['ことにする・ことになる', 'ことにする ことになる 決定', 'y3-l3-g002', 'y3-l3-g003'],
  ['あいだ・まで', 'あいだ あいだに まで までに 期間 期限', 'y4-l8-g001', 'y4-l8-g002'],
  ['おかげで・せいで', 'おかげで せいで 多虧 都怪', 'y4-l12-g006', 'y4-l12-g005'],
  ['尊敬語・謙讓語', '敬語 尊敬語 謙讓語 謙譲語', 'y3-l49-g002', 'y3-l50-g001', 'y3-l50-g002']
];

const aliases = {
  'y1-l14-g005': 'ています ている 進行中',
  'y1-l15-g001': 'ています ている',
  'y2-l28-g002': 'ています ている 習慣',
  'y2-l30-g003': 'ておく ておきます 預先',
  'y2-l32-g003': 'かもしれない 可能性',
  'y2-l35-g002': 'ば もし 如果',
  'y2-l25-g001': 'たら 如果',
  'y4-l12-g008': 'どちらかといえば どちらかと言えば'
};
const topicReadings = {
  '助詞':'じょし', '名詞修飾與名詞化':'めいししゅうしょく めいしか',
  '普通形與丁寧形':'ふつうけい ていねいけい ふつうたい ていねいたい',
  '自動詞與他動詞':'じどうし たどうし', '可能':'かのうけい', '被動':'うけみ 受身',
  '使役':'しえき', '使役被動':'しえきうけみ 使役受身', '授受':'じゅじゅ',
  '條件與假設':'じょうけんけい 条件形', '敬語用法':'けいご', '尊敬語':'そんけいご',
  '謙讓語':'けんじょうご', '意向與願望':'いこうけい', '疑問句':'ぎもんし',
  '形容詞':'けいようし', '推測與傳聞':'すいりょう でんぶん', '例外':'れいがい'
};
const formLinks = [
  ['keigo', '敬語', ['敬語用法','謙讓語','尊敬語']],
  ['plain', '普通形整理', ['普通形與丁寧形','推測與傳聞','引用與轉述']],
  ['quick', '速查表', ['詞形變化','接續','形容詞','常見錯誤','例外']],
  ['basic', '基本詞形', ['可能','被動','使役','使役被動','動作與狀態','請求與許可','條件與假設']]
];

export function normalise(value) {
  return String(value ?? '').normalize('NFKC').toLowerCase()
    .replace(/説/g, '說').replace(/譲/g, '讓').replace(/听/g, '聽')
    .replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96))
    .replace(/[\s~〜。、「」・…]+/gu, '');
}

export function grammarIndex(items) {
  return items.map(item => {
    const topics = grammarTopics[item.id] || [];
    const title = item.pattern || item.title;
    const forms = normalise(title).replace(/\((て|た|ない|ます|辞書)形\)/g, '$1');
    const related = comparisons.find(([, , ...ids]) => ids.includes(item.id));
    const variants = [aliases[item.id], related?.[1]].filter(Boolean).join(' ').split(' ').map(normalise);
    return { item, title, topics, form: normalise(title), forms, variants,
      meaning: normalise(item.meaningZh || item.supplementary?.meaningZh),
      text: normalise([studySearchText(item), ...topics, ...topics.map(t => topicReadings[t]), item.id, lessonKey(item), '第'+item.lesson+'課'].join(' ')) };
  });
}

export function searchGrammar(index, query, topic) {
  const term = normalise(query);
  const pair = comparisons.find(([, words]) => term && words.split(' ').map(normalise).includes(term));
  const result = [];
  for (const row of index) {
    if (topic && !row.topics.includes(topic)) continue;
    const score = pair?.includes(row.item.id) ? 0 : !term || row.form === term || row.variants.includes(term) ? 1
      : row.form.includes(term) || row.forms.includes(term) ? 2
      : row.meaning.includes(term) ? 3 : row.text.includes(term) ? 4 : -1;
    if (score >= 0) result.push({ row, score });
  }
  return result.sort((a,b) => a.score - b.score).map(hit => hit.row);
}

function supplementDetail(item) {
  if (item.book !== '中級 I' || item.type === 'reference') return '';
  const rule = grammarReferenceDetails(item.id);
  if (!rule || rule.sourceLabel !== 'AI 補充說明') return '';
  const {meaning:explanation,usage:formation,exampleJa:example,exampleZh:translation,comparison,mistake} = rule;
  return `<details class="gl-grammar-supplement">
    <summary>詳細解釋 · AI 補充說明</summary>
    <p>${html(explanation)}</p>
    <p><strong>接續／用法</strong>　${html(formation)}</p>
    <p lang="ja" data-grammar-context="grammar-example">${html(example)}</p>
    <p>${html(translation)}</p>
    ${comparison ? `<p><strong>比較</strong>　${html(comparison)}</p>` : ''}
    ${mistake ? `<p><strong>常見錯誤</strong>　${html(mistake)}</p>` : ''}
  </details>`;
}

const lessonLabel = item => `${html(item.book)} · 第 ${item.lesson} 課`;
function detail(row) {
  const {item, topics} = row;
  const table = formLinks.find(([, , labels]) => labels.some(t => topics.includes(t)));
  const school = studyDetailsHtml(item, { inline: true });
  return `${item.explanationZh && item.explanationZh !== item.meaningZh ? `<p>${html(item.explanationZh)}</p>` : ''}
    ${school}
    ${supplementDetail(item)}
    <div class="gl-links">
      <a data-gl-link="${item.id}" href="${materialUrl(item)}">到${lessonLabel(item)}查看 →</a>
      ${table ? `<a data-gl-link="form-${item.id}" href="#/conjugation?section=${table[0]}">詞形變化 · ${table[1]} →</a>` : ''}
    </div>`;
}

function summary({item, title, topics}) {
  const meaning = item.meaningZh || item.explanationZh || item.supplementary?.meaningZh || item.supplementary?.explanationZh;
  const ai = !item.meaningZh && !item.explanationZh && meaning;
  return `<details class="gl-entry" data-point="${item.id}">
    <summary><span class="gl-meta">${lessonLabel(item)} · ${html(topics[0])}${item.type === 'reference' ? ' · 學校補充資料' : ''}</span>
    <strong lang="ja">${html(title)}</strong>
    ${meaning ? `<span class="gl-meaning">${ai ? '<b>AI 補充說明</b> ' : ''}${html(meaning)}</span>` : ''}</summary>
    <div class="gl-body library-details"></div>
  </details>`;
}

export function createGrammarLookup(root, records) {
  const input = root.querySelector('input');
  const select = root.querySelector('select');
  const list = root.querySelector('.gl-list');
  const clear = root.querySelector('[data-gl-clear]');
  let index, byId, composing = false, timer;
  const grammar = mountGrammarNotes(root,null,{
    toggleHost:root.querySelector('.gl-topics') || root,
    targets:() => [...list.querySelectorAll('.gl-entry[open] [data-grammar-context]')]
  });
  const current = () => !root.hidden && location.hash.startsWith('#/library?') && new URLSearchParams(location.hash.split('?')[1]).get('tab') === 'grammar';
  function rebuild() {
    index = grammarIndex(records());
    byId = new Map(index.map(row => [row.item.id, row]));
    const topics = [...new Set(index.flatMap(row => row.topics))];
    const saved = select.value;
    select.innerHTML = '<option value="">所有主題</option>' + topics.map(t => `<option>${html(t)}</option>`).join('');
    select.value = topics.includes(saved) ? saved : '';
  }
  function fill(entry) {
    const body = entry.querySelector('.gl-body');
    if (body.hasChildNodes()) return;
    const row = byId.get(entry.dataset.point);
    body.innerHTML = detail(row);
    if (row.item.type === 'grammar') {
      const examples = new Set((row.item.examples || []).map(example => example.ja));
      for (const cell of body.querySelectorAll('td,dd,li,p')) {
        if ((!cell.hasAttribute('data-grammar-context') && !examples.has(cell.textContent)) || cell.querySelector('td,dd,li,p')) continue;
        cell.dataset.grammarContext = 'grammar-example';
        cell.dataset.grammarSourceId = row.item.id;
        cell.dataset.grammarLessonKey = lessonKey(row.item);
      }
    }
  }
  function snapshot() {
    return { tab:'grammar', query:input.value, topic:select.value, scroll:scrollY,
      open:[...list.querySelectorAll('.gl-entry[open]')].map(el => el.dataset.point),
      focus:document.activeElement?.dataset.glLink };
  }
  function save() {
    clearTimeout(timer);
    if (current()) saveNavigation('library', snapshot());
  }
  function schedule() {
    clearTimeout(timer);
    if (current()) timer = setTimeout(save, 100);
  }
  function render(open = []) {
    const rows = searchGrammar(index, input.value, select.value);
    const term = normalise(input.value);
    const pair = comparisons.find(([, words, ...ids]) => term && words.split(' ').map(normalise).includes(term)
      && ids.every(id => rows.some(row => row.item.id === id)));
    root.querySelector('.gl-total').textContent = `${rows.length} 項 · ${new Set(rows.map(({item}) => lessonKey(item))).size} 課`;
    clear.hidden = !input.value && !select.value;
    root.querySelectorAll('[data-gl-topic]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.glTopic === select.value)));
    const related = pair ? `<aside class="gl-related"><strong>比較 · ${html(pair[0])}</strong>
      ${pair.slice(2).map(id => {
        const {item} = byId.get(id);
        const caption = item.meaningZh?.length <= 25 ? item.meaningZh : item.pattern;
        return `<a data-gl-link="pair-${id}" href="${materialUrl(item)}">${lessonLabel(item)} · ${html(caption)} →</a>`;
      }).join('')}</aside>` : '';
    list.innerHTML = related + (rows.map(summary).join('') || '<p class="gl-empty">找不到相符的文法。試試其他寫法，或按「清除」重設搜尋及主題。</p>');
    for (const entry of list.querySelectorAll('.gl-entry')) {
      if (open.includes(entry.dataset.point)) { fill(entry); entry.open = true; }
    }
    grammar.refresh();
  }
  function update() { render(); save(); }
  function restore(pos) {
    if (!index) rebuild();
    if (pos?.tab === 'grammar') {
      input.value = pos.query;
      select.value = pos.topic;
      render(pos.open);
    } else if (!list.children.length) render();
    requestAnimationFrame(() => {
      if (!current()) return;
      if (pos?.focus) [...list.querySelectorAll('[data-gl-link]')].find(el => el.dataset.glLink === pos.focus)?.focus({preventScroll:true});
      window.scrollTo(0, pos?.scroll || 0);
    });
  }
  input.addEventListener('compositionstart', () => { composing = true; });
  input.addEventListener('compositionend', () => { composing = false; update(); });
  input.addEventListener('input', event => { if (!composing && !event.isComposing) update(); });
  select.addEventListener('change', update);
  clear.addEventListener('click', () => { input.value = select.value = ''; update(); input.focus(); });
  root.addEventListener('click', e => {
    const chip = e.target.closest('[data-gl-topic]');
    if (chip) { select.value = select.value === chip.dataset.glTopic ? '' : chip.dataset.glTopic; update(); }
    const link = e.target.closest('[data-gl-link]');
    if (link) { link.focus({preventScroll:true}); save(); }
  });
  list.addEventListener('toggle', event => {
    const el = event.target;
    if (el.matches('.gl-grammar-supplement')) { grammar.refresh(); return; }
    if (!el.matches('.gl-entry')) return;
    if (el.open) fill(el);
    grammar.refresh();
    schedule();
  }, true);
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('jp-study-reference-loaded', () => {
    if (!index) return;
    const pos = snapshot();
    rebuild();
    render(pos.open);
  });
  return { restore, save };
}
