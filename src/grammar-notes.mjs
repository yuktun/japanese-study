import { analyzeGrammar, grammarReference } from './grammar-analysis.mjs';
import { loadGrammarContext } from './grammar-context.mjs';

const instances = new WeakMap();
const isIntermediate = key => /^(?:y3-intermediate-1-l0[1-4]|y4-intermediate-1-l(?:0[5-9]|1[0-2]))$/.test(key || '');
const element = (doc, tag, className, value) => {
  const node = doc.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
};

function sourceReference(note) {
  if (!note.sourceId) return null;
  const school = grammarReference(note.sourceId);
  const match = /^(y[1-4])-l(\d+)-/.exec(note.sourceId);
  if (!school && !match) return null;
  const year = school?.schoolYear ?? Number(match[1].slice(1));
  const lesson = school?.lesson ?? Number(match[2]);
  const book = school?.book ?? (year === 1 || year === 2 && lesson <= 25 ? '初級 I' : lesson > 25 ? '初級 II' : '中級 I');
  const bookSlug = { '初級 I':'beginner-1', '初級 II':'beginner-2', '中級 I':'intermediate-1' }[book];
  if (!bookSlug) return null;
  return {
    href: '#/lesson/y' + year + '-' + bookSlug + '-l' + String(lesson).padStart(2, '0') + '/grammar?item=' + encodeURIComponent(note.sourceId),
    label: '第 ' + year + ' 學年 · ' + book + ' · 第 ' + lesson + ' 課'
  };
}

function notesPanel(doc) {
  if (instances.has(doc)) return instances.get(doc);
  const dialog = element(doc, 'dialog', 'grammar-note-dialog');
  dialog.id = 'grammar-note-dialog';
  dialog.setAttribute('aria-labelledby', 'grammar-note-heading');
  const heading = element(doc, 'h2', 'grammar-note-title', '文法註釋');
  heading.id = 'grammar-note-heading';
  const closeButton = element(doc, 'button', 'grammar-note-close', '×');
  closeButton.type = 'button';
  closeButton.setAttribute('aria-label', '關閉文法註釋');
  const header = element(doc, 'header', 'grammar-note-head');
  header.append(heading, closeButton);
  const body = element(doc, 'div', 'grammar-note-content');
  dialog.append(header, body);
  doc.body.append(dialog);
  let hit = null;
  const view = doc.defaultView;

  function close(restore = false) {
    const previous = hit;
    hit = null;
    previous?.removeAttribute('data-grammar-open');
    previous?.setAttribute('aria-expanded', 'false');
    if (dialog.open) dialog.close();
    body.replaceChildren();
    if (restore && previous?.isConnected) previous.focus({ preventScroll:true });
  }

  function labelled(parent, label, value, lang) {
    if (!value) return;
    const p = element(doc, 'p', null);
    if (label) p.append(element(doc, 'strong', null, label + '　'));
    const text = element(doc, 'span', null, value);
    if (lang) text.lang = lang;
    p.append(text);
    parent.append(p);
  }

  function render(note) {
    const article = element(doc, 'section', 'grammar-note-analysis');
    const source = sourceReference(note);
    if (source) {
      const link = element(doc, 'a', 'grammar-note-source', source.label + ' ↗');
      link.href = source.href;
      link.target = '_blank';
      link.rel = 'noopener';
      article.append(link);
    }
    const term = element(doc, 'h3', 'grammar-note-term', note.term || note.pattern);
    term.lang = 'ja';
    article.append(term);
    if (note.pattern !== note.term && note.pattern?.length < 48) labelled(article, '句型', note.pattern, 'ja');
    if (note.meaning !== note.pattern) labelled(article, '', note.meaning);
    if (note.context !== note.meaning) labelled(article, '本句', note.context);
    labelled(article, '接續／用法', note.usage);
    if (note.sourceLabel) article.append(element(doc, 'small', 'grammar-note-attribution', note.sourceLabel));
    if (note.schoolMeaning || note.exampleJa || note.exampleZh || note.comparison || note.mistake) {
      const details = element(doc, 'details', 'grammar-note-details');
      details.append(element(doc, 'summary', '', '詳細解釋'));
      labelled(details, '學校筆記', note.schoolMeaning);
      if (!note.schoolExample && (note.exampleJa || note.comparison || note.mistake)) {
        details.append(element(doc, 'small', 'grammar-note-attribution', 'AI 補充說明'));
      }
      labelled(details, '例句', note.exampleJa, 'ja');
      labelled(details, '', note.exampleZh);
      labelled(details, '比較', note.comparison);
      labelled(details, '常見錯誤', note.mistake);
      article.append(details);
    }
    return article;
  }

  function open(target, matches, event) {
    if (hit === target && dialog.open) return close(true);
    const previous = hit;
    previous?.removeAttribute('data-grammar-open');
    previous?.setAttribute('aria-expanded', 'false');
    hit = target;
    dialog.dataset.grammarTone = target.dataset.grammarHit;
    body.replaceChildren(...matches.map(render));
    target.dataset.grammarOpen = '';
    target.setAttribute('aria-expanded', 'true');
    const margin = 12;
    const viewport = view.visualViewport;
    const left = (viewport?.offsetLeft ?? 0) + margin;
    const right = left + (viewport?.width ?? doc.documentElement.clientWidth) - 2 * margin;
    let top = (viewport?.offsetTop ?? 0) + margin;
    let bottom = top + (viewport?.height ?? doc.documentElement.clientHeight) - 2 * margin;
    for (const dock of doc.querySelectorAll('.intermediate-audio-dock, .jpy5-audio-dock, .mobile-nav')) {
      const rect = dock.getBoundingClientRect();
      if (rect.width && rect.height && rect.top > top && rect.top < bottom) bottom = rect.top - margin;
    }
    const rects = [...target.getClientRects()].filter(r => r.width && r.height);
    const anchor = (event?.detail && rects.find(r => event.clientY >= r.top && event.clientY <= r.bottom)) || rects[0];
    if (!anchor) return close();
    const width = Math.max(0, Math.min(360, right - left));
    dialog.style.width = width + 'px';
    dialog.style.left = Math.max(left, Math.min(anchor.left, right - width)) + 'px';
    dialog.style.maxHeight = Math.max(120, bottom - top) + 'px';
    dialog.style.top = top + 'px';
    dialog.style.bottom = 'auto';
    if (!dialog.open) {
      if (target.closest('dialog[open]')) dialog.showModal();
      else dialog.show();
    }
    const below = Math.max(top, anchor.bottom + 8);
    const above = Math.min(bottom, anchor.top - 8);
    const belowRoom = bottom - below;
    const aboveRoom = above - top;
    if (Math.max(belowRoom, aboveRoom) >= 100) {
      const fitBelow = belowRoom >= dialog.getBoundingClientRect().height || belowRoom >= aboveRoom;
      dialog.style.maxHeight = (fitBelow ? belowRoom : aboveRoom) + 'px';
      dialog.style.top = fitBelow ? below + 'px' : 'auto';
      dialog.style.bottom = fitBelow ? 'auto' : (doc.documentElement.clientHeight - above) + 'px';
    }
    dialog.scrollTop = 0;
    closeButton.focus({ preventScroll:true });
  }
  closeButton.addEventListener('click', () => close(true));
  dialog.addEventListener('cancel', event => { event.preventDefault(); close(true); });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close(true);
  });
  doc.addEventListener('keydown', event => {
    if (!dialog.open || event.key !== 'Escape') return;
    event.preventDefault();
    event.stopPropagation();
    close(true);
  }, true);
  doc.addEventListener('pointerdown', event => {
    if (dialog.open && !dialog.contains(event.target) && !event.target.closest?.('[data-grammar-hit]')) close();
  }, true);
  view.addEventListener('scroll', event => {
    if (!event.target?.nodeType || !dialog.contains(event.target)) close();
  }, true);
  view.addEventListener('resize', () => close());
  view.addEventListener('hashchange', () => close());
  const api = { open, close, get hit() { return hit; } };
  instances.set(doc, api);
  return api;
}

function baseText(node) {
  if (node.nodeType === 3) return node.data;
  if (node.nodeType !== 1 || node.matches('rt,rp,[hidden],[aria-hidden="true"]')) return '';
  return [...node.childNodes].map(baseText).join('');
}

// Retain the original ruby nodes and interactive controls. Their boundaries are atomic.
function indexText(scope) {
  const parts = [];
  let text = '';
  function visit(node) {
    if (node.nodeType === 1 && node.matches('rt,rp,[hidden],[aria-hidden="true"],script,style')) return;
    if (node.nodeType === 3 || node.nodeType === 1 && node.matches('ruby,button,a,[role="button"]')) {
      const value = baseText(node);
      if (value) parts.push({ node, start:text.length, end:text.length + value.length, atom:node.nodeType === 1 });
      text += value;
      return;
    }
    if (node.nodeType === 1) for (const child of node.childNodes) visit(child);
  }
  for (const child of scope.childNodes) visit(child);
  return { text, parts };
}

export function annotateGrammar(scope, lessonKey, context = {}, sequence = { index:0 }) {
  if (!scope || !isIntermediate(lessonKey)) return () => {};
  const { text, parts } = indexText(scope);
  const notes = analyzeGrammar(text, lessonKey, context).filter(note =>
    Number.isInteger(note.start) && Number.isInteger(note.end) && note.start >= 0 &&
    note.end > note.start && note.end <= text.length && (!note.term || note.term === text.slice(note.start, note.end)));
  if (!notes.length) return () => {};
  const doc = scope.ownerDocument;
  const panel = notesPanel(doc);
  const ranges = notes.map(note => {
    let { start, end } = note;
    for (const part of parts) {
      if (!part.atom) continue;
      if (part.start < start && start < part.end) start = part.start;
      if (part.start < end && end < part.end) end = part.end;
    }
    return { start, end, note };
  });
  const cleanup = [];
  const wrappers = [];
  const wrapperMatches = new Map();
  function addWrapper(node,matches) {
    const previous = node.previousSibling;
    const previousMatches = wrapperMatches.get(previous);
    if (previousMatches && previousMatches.length === matches.length && previousMatches.every((note,i) => note === matches[i])) {
      previous.append(node);
      previous.setAttribute('aria-label',baseText(previous));
      return;
    }
    const wrapper = element(doc,'span','grammar-note-hit');
    node.before(wrapper);
    wrapper.append(node);
    wrappers.push(wrapper);
    wrapperMatches.set(wrapper,matches);
    handler(wrapper,matches);
  }
  const handler = (hit, matches) => {
    const attrs = ['role','tabindex','aria-haspopup','aria-controls','aria-expanded','aria-label','data-grammar-hit','data-grammar-open'];
    const previous = Object.fromEntries(attrs.map(attr => [attr, hit.getAttribute(attr)]));
    // Alternate actual tap targets, including existing listening buttons.
    hit.dataset.grammarHit = sequence.index++ % 2 ? 'alternate' : 'primary';
    if (hit.tagName !== 'BUTTON' && hit.tagName !== 'A') {
      hit.setAttribute('role','button');
      hit.tabIndex = 0;
    }
    hit.setAttribute('aria-haspopup', 'dialog');
    hit.setAttribute('aria-controls', 'grammar-note-dialog');
    hit.setAttribute('aria-expanded', 'false');
    hit.setAttribute('aria-label', baseText(hit));
    const click = event => { event.preventDefault(); event.stopImmediatePropagation(); panel.open(hit,matches,event); };
    const key = event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (!event.repeat) panel.open(hit,matches);
    };
    hit.addEventListener('click', click, true);
    hit.addEventListener('keydown', key, true);
    cleanup.push(() => {
      if (panel.hit === hit) panel.close();
      hit.removeEventListener('click', click, true);
      hit.removeEventListener('keydown', key, true);
      for (const attr of attrs) {
        if (previous[attr] === null) hit.removeAttribute(attr);
        else hit.setAttribute(attr, previous[attr]);
      }
    });
  };

  // Partition overlaps into disjoint runs, keeping all applicable analyses per run.
  const matchesFor = (start,end) => ranges.filter(r => r.start < end && start < r.end).map(r => r.note);
  for (const part of parts) {
    const { node,start,end } = part;
    if (part.atom) {
      const matches = matchesFor(start,end);
      if (!matches.length) continue;
      if (node.matches('button,a,[role="button"]')) {
        handler(node,matches);
      } else {
        addWrapper(node,matches);
      }
      continue;
    }
    const boundaries = [...new Set([start,end,...ranges.flatMap(r => [r.start,r.end]).filter(p => start < p && p < end)])].sort((a,b)=>a-b);
    let tail = node;
    for (let i=1;i<boundaries.length;i++) {
      const begin = boundaries[i-1];
      const finish = boundaries[i];
      const current = tail;
      if (finish < end) tail = current.splitText(finish - begin);
      const matches = matchesFor(begin,finish);
      if (!matches.length) continue;
      addWrapper(current,matches);
    }
  }
  return () => {
    cleanup.forEach(fn => fn());
    // Unwrap without cloning and keep existing furigana and audio references alive.
    for (const wrapper of wrappers) wrapper.replaceWith(...wrapper.childNodes);
    if (wrappers.length) scope.normalize();
  };
}

export function readerGrammarTargets(root, kind = 'reading') {
  const targets = [];
  const title = root.querySelector('.official-reader-title');
  if (title) targets.push({element:title,context:{kind:kind+'-title',sourceId:'title'}});
  for (const block of root.querySelectorAll('.reader-body .reader-block')) {
    const sentences = block.querySelectorAll('.reader-sentence');
    for (const sentence of sentences.length ? sentences : block.querySelectorAll(':scope > p:not(.reader-translation)')) {
      targets.push({ element:sentence,context:{kind,sourceId:sentence.dataset.sentenceId || block.dataset.blockId, sentenceIndex:sentence.dataset.sentenceIndex} });
    }
  }
  return targets;
}

export function mountGrammarNotes(root, lessonKey, {
  toggle, toggleHost, targets, selector = '[data-grammar-context]', onChange, enabled = false, signal
} = {}) {
  if (!root || lessonKey && !isIntermediate(lessonKey)) return { refresh(){}, setEnabled(){}, close(){}, destroy(){}, enabled:false };
  const doc = root.ownerDocument;
  const created = !toggle;
  const button = toggle || element(doc,'button','grammar-notes-toggle','文法註釋');
  button.type = 'button';
  button.setAttribute('aria-pressed',String(enabled));
  if (created) (toggleHost || root).prepend(button);
  let cleanups = [];
  const requestedKeys = new Set();
  let destroyed = false;
  const close = () => {
    const panel = instances.get(doc);
    if (panel?.hit && root.contains(panel.hit)) panel.close();
  };
  // Late school records or a lesson index should never dismiss an open
  // explanation. Apply them when the learner finishes reading it.
  function refreshWhenIdle() {
    if (!enabled || destroyed) return;
    const panel = instances.get(doc);
    if (panel?.hit && root.contains(panel.hit)) {
      doc.getElementById('grammar-note-dialog').addEventListener('close',refreshWhenIdle,{once:true});
      return;
    }
    refresh();
  }
  function refresh() {
    doc.getElementById('grammar-note-dialog')?.removeEventListener('close',refreshWhenIdle);
    close();
    cleanups.forEach(fn => fn());
    cleanups = [];
    if (!enabled || destroyed) return;
    const selected = typeof targets === 'function' ? targets() : root.querySelectorAll(targets || selector);
    const sequence = { index:0 };
    for (const item of selected || []) {
      const el = item.element || item;
      if (!el?.isConnected || el.closest('[hidden],[aria-hidden="true"],details:not([open])')) continue;
      const key = item.lessonKey || el.dataset.grammarLessonKey || lessonKey;
      if (!isIntermediate(key)) continue;
      if (!requestedKeys.has(key)) {
        requestedKeys.add(key);
        void loadGrammarContext(key).then(loaded => { if (loaded) refreshWhenIdle(); });
      }
      const context = { kind:el.dataset.grammarContext, sourceId:el.dataset.grammarSourceId, ...item.context };
      cleanups.push(annotateGrammar(el,key,context,sequence));
    }
  }
  function setEnabled(next) {
    next = Boolean(next);
    if (destroyed || enabled === next) return;
    // Clear wrappers before a reader restores its interactive sentence controls.
    if (!next) { enabled = false; refresh(); }
    enabled = next;
    if (enabled) requestedKeys.clear();
    button.setAttribute('aria-pressed',String(enabled));
    onChange?.(enabled);
    if (enabled) refresh();
  }
  const toggleClick = () => setEnabled(!enabled);
  button.addEventListener('click',toggleClick);
  doc.addEventListener('grammar-records-ready',refreshWhenIdle);
  function destroy() {
    if (destroyed) return;
    destroyed = true;
    enabled = false;
    refresh();
    button.removeEventListener('click',toggleClick);
    doc.removeEventListener('grammar-records-ready',refreshWhenIdle);
    signal?.removeEventListener('abort',destroy);
    if (created) button.remove();
  }
  signal?.addEventListener('abort',destroy,{once:true});
  refresh();
  return { refresh,setEnabled,close,destroy,get enabled(){return enabled;} };
}
