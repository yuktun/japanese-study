import './reader-start.css';
import { fetchPublicReader, intermediateReaderRoute, mountReaderShell, prepareReaderRecording, removeReaderShell } from './reader-shell.mjs';

const local = ['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname);
const styles = document.getElementById('app-stylesheet');
const initial = intermediateReaderRoute(location.hash);
if (initial && styles.media === 'print') document.documentElement.dataset.intermediateFirstPaint = 'true';
else styles.media = 'all';

if (initial?.route.module !== 'reading' || !initial.metadata.publicReader || local) {
  const boot = document.createElement('link');
  Object.assign(boot, { rel: 'preload', href: './data/course-boot.json?v=beginner-review-2', as: 'fetch', crossOrigin: 'anonymous' });
  document.head.append(boot);
}

let publicRequest;
function preloadArticle(match) {
  if (publicRequest?.key !== match?.metadata.key) {
    publicRequest?.cancel();
    publicRequest = undefined;
  }
  if (publicRequest || local || match?.route.module !== 'reading' || !match.metadata.publicReader) return;
  const controller = new AbortController();
  publicRequest = {
    key: match.metadata.key,
    promise: fetchPublicReader(match.metadata.publicReader, controller.signal).catch(() => null),
    cancel: () => controller.abort()
  };
}
preloadArticle(initial);

function mount() {
  const panel = document.getElementById('lesson-view');
  const courses = document.getElementById('courses-view');
  function show() {
    const match = intermediateReaderRoute(location.hash);
    preloadArticle(match);
    if (!match) {
      const previous = panel.querySelector('#intermediate-reader-entry');
      if (previous) {
        removeReaderShell(previous);
        panel.classList.remove('active');
        courses.classList.add('active');
      }
      delete document.documentElement.dataset.intermediateFirstPaint;
      styles.media = 'all';
      return;
    }
    const root = mountReaderShell(panel, match.metadata, match.route.module);
    const url = match.metadata.recording?.url;
    if (url) prepareReaderRecording(root, local ? undefined : url, local ? 'none' : 'metadata');
    panel.classList.add('active');
    courses.classList.remove('active');
  }
  window.addEventListener('hashchange', show);
  show();
  return show;
}

let show;
window.intermediateReaderStartup = {
  mount() { show ??= mount(); },
  claim() {
    if (show) window.removeEventListener('hashchange', show);
    delete window.intermediateReaderStartup;
    const request = publicRequest;
    publicRequest = undefined;
    return request;
  }
};
window.addEventListener('pagehide', () => document.querySelector('#intermediate-audio-entry audio')?.pause());
