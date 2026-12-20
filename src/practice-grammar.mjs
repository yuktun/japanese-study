import { mountGrammarNotes } from './grammar-notes.mjs';

const controllers = new WeakMap();
const preferences = new WeakMap();
const intermediate = key => /^y(?:3-intermediate-1-l0[1-4]|4-intermediate-1-l(?:0[5-9]|1[0-2]))$/.test(key ?? '');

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
  if ((!lessonKey && !options.keyFor) || (lessonKey && !intermediate(lessonKey))) return;
  const targets = () => [...root.querySelectorAll(selector)].map(element => ({
    element,
    lessonKey: options.keyFor?.(element) ?? lessonKey,
    context: {
      kind: element.dataset.grammarContext || options.kind || 'example',
      sourceId: element.closest('[data-grammar-source-id]')?.dataset.grammarSourceId
        || element.closest('[id^="source-"]')?.id.slice(7)
        || options.sourceId
    }
  })).filter(target => intermediate(target.lessonKey));
  if (!targets().length) return;
  const host = root.ownerDocument.createElement('div');
  host.className = 'practice-grammar-tools';
  if (options.toggleHost) options.toggleHost.prepend(host);
  else root.prepend(host);
  const details = new AbortController();
  const controller = mountGrammarNotes(root, lessonKey, { targets, toggleHost: host, enabled, signal: details.signal });
  const dispose = () => {
    if (controllers.get(root)?.controller === controller) clearPracticeGrammar(root);
  };
  controllers.set(root, { controller, details, host, signal: options.signal, dispose });
  root.addEventListener('toggle', () => controller.refresh(), { capture: true, signal: details.signal });
  options.signal?.addEventListener('abort', dispose, { once: true });
}
