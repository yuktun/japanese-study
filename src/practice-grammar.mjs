import { mountGrammarNotes } from './grammar-notes.mjs';
import { hasGrammarNotes, isBeginner, loadGrammarContext, beginnerEntries } from './grammar-context.mjs';

const controllers = new WeakMap();
const preferences = new WeakMap();

export function clearPracticeGrammar(root) {
  const previous = controllers.get(root);
  if (!previous) return;
  preferences.set(root, previous.controller.enabled);
  previous.controller.destroy();
  previous.details.abort();
  previous.signal?.removeEventListener("abort", previous.dispose);
  previous.host.remove();
  controllers.delete(root);
}

// All selectors here must refer only to Japanese text already revealed to the
// learner. Never use a generic answer selector before scoring or flipping.
export function updatePracticeGrammar(root, lessonKey, selector, options = {}) {
  if (!root) return;
  clearPracticeGrammar(root);
  const enabled = preferences.get(root) ?? false;
  if ((!lessonKey && !options.keyFor) || (lessonKey && !hasGrammarNotes(lessonKey))) return;
  const targets = () => [...root.querySelectorAll(selector)].map(element => ({
    element,
    lessonKey: options.keyFor?.(element) ?? lessonKey,
    context: {
      kind: element.dataset.grammarContext || options.kind || 'example',
      sourceId: element.closest('[data-grammar-source-id]')?.dataset.grammarSourceId
        || element.closest('[id^="source-"]')?.id.slice(7)
        || options.sourceId
    }
  })).filter(({lessonKey:key,context}) => hasGrammarNotes(key) && (!isBeginner(key)
    || /-[gv]\d+$/.test(context.sourceId) || ['reading','evidence'].includes(context.kind)));
  const initial = targets();
  if (!initial.length) return;
  const host = root.ownerDocument.createElement('div');
  host.className = 'practice-grammar-tools';
  if (options.toggleHost) options.toggleHost.prepend(host);
  else root.prepend(host);
  const details = new AbortController();
  // A card containing only an ordinary word should have no empty toggle.
  if (initial.every(t => isBeginner(t.lessonKey) && !['reading','evidence'].includes(t.context.kind))) {
    host.hidden = true;
    const keys = new Set(initial.map(t=>t.lessonKey));
    Promise.all([...keys].map(loadGrammarContext)).then(() => {
      if (!details.signal.aborted) host.hidden = !initial.some(t =>
        beginnerEntries(t.element.textContent,t.lessonKey,t.context).length);
    });
  }
  const controller = mountGrammarNotes(root, lessonKey, {
    targets, toggleHost:host, enabled, signal:details.signal, onChange:options.onChange
  });
  const dispose = () => {
    if (controllers.get(root)?.controller === controller) clearPracticeGrammar(root);
  };
  controllers.set(root, { controller, details, host, signal: options.signal, dispose });
  root.addEventListener('toggle', () => controller.refresh(), { capture: true, signal: details.signal });
  options.signal?.addEventListener('abort', dispose, { once: true });
}
