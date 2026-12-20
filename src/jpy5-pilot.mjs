import { courseUrl, lessonUrl, MODULES } from './course-catalog.mjs';
import { intermediateReadingLessons } from './intermediate-reading-lessons.mjs';
import { escapeHtml as html } from './study-content.mjs';

export const JPY5_PILOT_KEY = 'y4-intermediate-1-l05';
export const isJpy5PilotLesson = key => typeof key === 'string' && /^y4-intermediate-1-l(?:0[5-9]|1[0-2])$/.test(key);

export const TEXT_SIZE_KEY = 'jp-study-intermediate-reader-text-size-v1';
export const THEME_KEY = 'jp-study-theme';
export const CIRCLED_NUMBERS = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫', '⑬', '⑭', '⑮', '⑯', '⑰', '⑱', '⑲', '⑳'];

export const HOME_ICON_SVG = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 10.5 12 2.5l9.5 8M5 8.5V20a1 1 0 0 0 1 1h3.5v-7h5v7H18a1 1 0 0 0 1-1V8.5"/></svg>';
export const REPEAT_ICON_SVG = '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>';
export const GEAR_ICON_SVG = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';

export function readPilotTextSize(fallback = 1.15) {
  try {
    const raw = Number(localStorage.getItem(TEXT_SIZE_KEY) ?? localStorage.getItem('jp-study-lesson5-text-size-v1'));
    return raw >= 0.95 && raw <= 1.9 ? raw : fallback;
  } catch {
    return fallback;
  }
}

export function writePilotTextSize(size) {
  try {
    localStorage.setItem(TEXT_SIZE_KEY, String(size));
  } catch {}
}

export function readThemePreference() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {}
  return 'auto';
}

export function applyThemePreference(pref) {
  const resolved = pref === 'light' || pref === 'dark'
    ? pref
    : (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = resolved;
  try {
    if (pref === 'auto') localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, pref);
  } catch {}
  const icon = document.getElementById('theme-icon');
  if (icon) icon.textContent = resolved === 'dark' ? '☀' : '☾';
}

export function renderJpy5Header(metadata, activeModule, { includeSourcesAction = false } = {}) {
  const { key, year, course, lesson, title } = metadata;
  const yearLessons = intermediateReadingLessons.filter(entry => entry.year === year);
  return `<header class="jpy5-study-header" data-jpy5-header${activeModule === 'reading' ? ' data-reader-only' : ''}>
    <div class="jpy5-study-top">
      <a class="jpy5-home-link" href="#/courses" aria-label="返回首頁" title="返回首頁">${HOME_ICON_SVG}</a>
      <details class="jpy5-lesson-picker" data-jpy5-disclosure>
        <summary aria-label="第 ${lesson} 課 ${html(title)}，切換課次">
          <span class="jpy5-lesson-num">第 ${lesson} 課</span>
          <span class="jpy5-current-title" lang="ja">${html(title)}</span>
        </summary>
        <nav class="jpy5-popover jpy5-lesson-menu" aria-label="切換課次">
          <a class="jpy5-hub-link" href="${courseUrl(year, key)}">第 ${year} 學年 · ${html(course)} 課程目錄</a>
          ${yearLessons.map(entry => `<a href="${lessonUrl(entry.key, activeModule)}"${entry.key === key ? ' aria-current="page"' : ''}>
            <span>第 ${entry.lesson} 課</span>
            <span lang="ja">${html(entry.title)}</span>
          </a>`).join('')}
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
              <a href="${courseUrl(year, key)}">課程</a>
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
            ${includeSourcesAction ? '<button type="button" class="jpy5-utility-btn" data-jpy5-open-sources>資料來源與離線副本</button>' : ''}
            <button type="button" class="jpy5-utility-btn" data-intermediate-tools aria-haspopup="dialog" aria-controls="tools-dialog">帳號同步與離線包</button>
          </div>
        </details>
      </div>
    </div>

    <nav class="jpy5-primary-switcher" aria-label="第 ${lesson} 課學習導覽">
      <div class="jpy5-primary-tabs" data-intermediate-tabs>
        ${Object.entries(MODULES).map(([activity, label]) => `<a href="${lessonUrl(key, activity)}"${activity === activeModule ? ' class="active" aria-current="page"' : ''}>${label}</a>`).join('')}
      </div>
    </nav>
  </header>`;
}

export function bindJpy5Disclosures(root, signal) {
  const getDisclosures = () => [...root.querySelectorAll('details[data-jpy5-disclosure]')];
  root.addEventListener('toggle', event => {
    const target = event.target;
    if (!(target instanceof HTMLDetailsElement) || !target.hasAttribute('data-jpy5-disclosure') || !target.open) return;
    for (const other of getDisclosures()) {
      if (other !== target && other.open) other.open = false;
    }
  }, { capture: true, signal });

  const doc = root.ownerDocument;
  doc.addEventListener('pointerdown', event => {
    if (event.target instanceof Element && event.target.closest('dialog[open]')) return;
    for (const disclosure of getDisclosures()) {
      if (disclosure.open && !disclosure.contains(event.target)) disclosure.open = false;
    }
  }, { signal });

  doc.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.key !== 'Escape' || doc.querySelector('dialog[open]')) return;
    const openDisclosure = getDisclosures().find(d => d.open);
    if (!openDisclosure) return;
    event.preventDefault();
    openDisclosure.open = false;
    openDisclosure.querySelector('summary')?.focus({ preventScroll: true });
  }, { signal });
}

export function bindJpy5Header(root, {
  signal,
  initialSize = readPilotTextSize(1.15),
  onSizeChange,
  onOpenTools,
  onOpenSources
} = {}) {
  bindJpy5Disclosures(root, signal);
  let size = initialSize;
  const smallerBtn = root.querySelector('[data-reader-smaller]');
  const largerBtn = root.querySelector('[data-reader-larger]');
  const presetBtns = [...root.querySelectorAll('[data-jpy5-size-preset]')];
  const themeSelect = root.querySelector('[data-jpy5-theme-select]');
  const toolsBtn = root.querySelector('[data-intermediate-tools]');
  const sourcesBtn = root.querySelector('[data-jpy5-open-sources]');

  function syncSize(nextSize, persist = false) {
    size = Math.min(1.8, Math.max(0.95, Math.round(nextSize * 100) / 100));
    root.style.setProperty('--intermediate-text-size', `${size}rem`);
    root.style.setProperty('--jpy5-font-size', `${size}rem`);
    const scale = Math.round((size / 1.15) * 1000) / 1000;
    root.style.setProperty('--jpy5-scale', String(scale));
    if (smallerBtn) smallerBtn.disabled = size <= 0.96;
    if (largerBtn) largerBtn.disabled = size >= 1.79;
    for (const btn of presetBtns) {
      const target = Number(btn.dataset.jpy5SizePreset);
      const active = Math.abs(size - target) <= 0.06;
      btn.setAttribute('aria-pressed', String(active));
    }
    if (persist) writePilotTextSize(size);
    onSizeChange?.(size);
  }

  smallerBtn?.addEventListener('click', () => syncSize(size - 0.1, true), { signal });
  largerBtn?.addEventListener('click', () => syncSize(size + 0.1, true), { signal });
  for (const btn of presetBtns) {
    btn.addEventListener('click', () => syncSize(Number(btn.dataset.jpy5SizePreset), true), { signal });
  }

  if (themeSelect) {
    themeSelect.value = readThemePreference();
    themeSelect.addEventListener('change', () => {
      applyThemePreference(themeSelect.value);
    }, { signal });
  }

  toolsBtn?.addEventListener('click', () => {
    const details = toolsBtn.closest('details');
    if (details) details.open = false;
    if (onOpenTools) onOpenTools();
    else root.ownerDocument.querySelector('#tools-button')?.click() || root.ownerDocument.querySelector('#tools-dialog')?.showModal?.();
  }, { signal });

  sourcesBtn?.addEventListener('click', () => {
    const details = sourcesBtn.closest('details');
    if (details) details.open = false;
    onOpenSources?.();
  }, { signal });

  syncSize(size, false);
  return {
    getSize: () => size,
    setSize: (next, persist = true) => syncSize(next, persist),
    closeMenus: () => {
      root.querySelectorAll('details[data-jpy5-disclosure][open]').forEach(d => { d.open = false; });
    }
  };
}

export function mountJpy5Directory({
  host,
  sidebarMount,
  items,
  title = '目錄',
  ariaLabel = '本頁目錄',
  idPrefix = 'jpy5-toc',
  signal
}) {
  if (!host || !Array.isArray(items) || !items.length) return null;
  const doc = host.ownerDocument;
  const win = doc.defaultView;
  const mobileQuery = win.matchMedia('(max-width: 680px)');

  const sidebar = doc.createElement('nav');
  sidebar.className = 'jpy5-dir-sidebar';
  sidebar.setAttribute('aria-label', ariaLabel);
  sidebar.innerHTML = `<h2 class="jpy5-dir-title">${html(title)}</h2><div class="jpy5-dir-links"></div>`;
  const sidebarList = sidebar.querySelector('.jpy5-dir-links');

  const trigger = doc.createElement('button');
  trigger.type = 'button';
  trigger.className = 'jpy5-toc-trigger';
  trigger.textContent = '目錄';
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-controls', `${idPrefix}-sheet`);
  trigger.setAttribute('aria-expanded', 'false');

  const sheet = doc.createElement('dialog');
  sheet.id = `${idPrefix}-sheet`;
  sheet.className = 'jpy5-toc-sheet';
  sheet.setAttribute('aria-labelledby', `${idPrefix}-heading`);
  sheet.innerHTML = `<div class="jpy5-toc-head">
    <h2 id="${idPrefix}-heading">${html(title)}</h2>
    <button type="button" class="jpy5-toc-close" aria-label="關閉${html(title)}">×</button>
  </div>
  <nav class="jpy5-toc-list" aria-label="${html(ariaLabel)}"></nav>`;
  const sheetList = sheet.querySelector('.jpy5-toc-list');

  const desktopLinks = [];
  const mobileLinks = [];
  let currentGroupDesktop = null;
  let lastGroup = null;

  items.forEach((item, index) => {
    if (item.group && item.group !== lastGroup) {
      lastGroup = item.group;
      const gHead = doc.createElement('div');
      gHead.className = 'jpy5-dir-group-label';
      gHead.textContent = item.group;
      sidebarList.append(gHead);

      const mHead = doc.createElement('div');
      mHead.className = 'jpy5-toc-group-label';
      mHead.textContent = item.group;
      sheetList.append(mHead);
    }
    const badge = item.badge ?? (CIRCLED_NUMBERS[index] || String(index + 1));

    const dLink = doc.createElement('a');
    dLink.href = `#${item.targetId}`;
    dLink.className = 'jpy5-dir-link';
    dLink.innerHTML = `<span class="jpy5-dir-num">${html(badge)}</span><span class="jpy5-dir-text"${item.lang ? ` lang="${html(item.lang)}"` : ''}>${html(item.label)}</span>${item.meta ? `<small class="jpy5-dir-meta">${html(item.meta)}</small>` : ''}`;
    dLink.addEventListener('click', event => {
      event.preventDefault();
      scrollToTarget(index);
    }, { signal });
    sidebarList.append(dLink);
    desktopLinks.push(dLink);

    const mLink = doc.createElement('a');
    mLink.href = `#${item.targetId}`;
    mLink.className = 'jpy5-toc-item';
    mLink.innerHTML = `<span class="jpy5-toc-num">${html(badge)}</span><span class="jpy5-toc-text"${item.lang ? ` lang="${html(item.lang)}"` : ''}>${html(item.label)}</span><span class="jpy5-toc-current">${item.meta ? html(item.meta) : '目前'}</span>`;
    mLink.addEventListener('click', event => {
      event.preventDefault();
      closeSheet(false);
      scrollToTarget(index);
    }, { signal });
    sheetList.append(mLink);
    mobileLinks.push(mLink);
  });

  if (sidebarMount) sidebarMount.before(sidebar);
  else host.prepend(sidebar);
  host.append(trigger, sheet);

  function closeSheet(restoreFocus = true) {
    if (!sheet.open) return;
    sheet.close();
    trigger.setAttribute('aria-expanded', 'false');
    if (restoreFocus) trigger.focus({ preventScroll: true });
  }

  function openSheet() {
    if (sheet.open) return;
    updateActive();
    sheet.showModal?.();
    trigger.setAttribute('aria-expanded', 'true');
    const active = sheetList.querySelector('[aria-current="location"]');
    active?.scrollIntoView({ block: 'nearest' });
  }

  function scrollToTarget(index) {
    const target = host.querySelector(`#${CSS.escape(items[index].targetId)}`) || doc.getElementById(items[index].targetId);
    if (!target) return;
    target.focus?.({ preventScroll: true });
    const y = win.scrollY + target.getBoundingClientRect().top - 16;
    win.scrollTo({ top: Math.max(0, y), behavior: 'auto' });
    setActive(index);
  }

  let activeIdx = -1;
  function setActive(index) {
    if (index < 0 || index >= items.length) return;
    desktopLinks.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    mobileLinks.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    if (!mobileQuery.matches && activeIdx !== index && desktopLinks[index]) {
      const box = sidebar.getBoundingClientRect();
      const rect = desktopLinks[index].getBoundingClientRect();
      if (rect.top < box.top || rect.bottom > box.bottom) {
        sidebar.scrollTop += rect.top - box.top - (box.height - rect.height) / 2;
      }
    }
    activeIdx = index;
  }

  function updateActive() {
    let current = 0;
    items.forEach((item, index) => {
      const el = host.querySelector(`#${CSS.escape(item.targetId)}`) || doc.getElementById(item.targetId);
      if (el && el.getBoundingClientRect().top <= 72) current = index;
    });
    if (win.scrollY + win.innerHeight >= doc.documentElement.scrollHeight - 4) {
      current = items.length - 1;
    }
    setActive(current);
  }

  trigger.addEventListener('click', () => {
    if (sheet.open) closeSheet(true);
    else openSheet();
  }, { signal });

  sheet.querySelector('.jpy5-toc-close')?.addEventListener('click', () => closeSheet(true), { signal });
  sheet.addEventListener('click', event => {
    if (event.target === sheet) closeSheet(true);
  }, { signal });
  sheet.addEventListener('close', () => {
    trigger.setAttribute('aria-expanded', 'false');
  }, { signal });

  win.addEventListener('scroll', updateActive, { passive: true, signal });
  win.addEventListener('resize', updateActive, { passive: true, signal });
  win.requestAnimationFrame(updateActive);

  return {
    updateActive,
    closeSheet,
    dispose() {
      if (sheet.open) sheet.close();
      sidebar.remove();
      trigger.remove();
      sheet.remove();
    }
  };
}

export function createJpy5SourcePreviewModal(root, signal, { updatePracticeGrammar, clearPracticeGrammar } = {}) {
  const doc = root.ownerDocument;
  const dialog = doc.createElement('dialog');
  dialog.className = 'jpy5-reader-preview';
  dialog.setAttribute('aria-labelledby', 'jpy5-preview-title');
  dialog.innerHTML = `<div class="jpy5-preview-head">
    <h2 id="jpy5-preview-title">課文原文</h2>
    <div class="jpy5-preview-actions">
      <button type="button" class="jpy5-preview-furi" data-preview-furigana aria-pressed="true">假名</button>
      <button type="button" class="jpy5-preview-close" data-preview-close aria-label="關閉原文視窗">✕</button>
    </div>
  </div>
  <div class="jpy5-preview-body" data-preview-body lang="ja"></div>`;
  root.append(dialog);

  const body = dialog.querySelector('[data-preview-body]');
  const furiBtn = dialog.querySelector('[data-preview-furigana]');
  const closeBtn = dialog.querySelector('[data-preview-close]');
  let returnTrigger = null;
  let savedScrollY = 0;

  function setFurigana(show) {
    dialog.dataset.furigana = show ? 'show' : 'hide';
    furiBtn.setAttribute('aria-pressed', String(show));
  }

  furiBtn.addEventListener('click', () => {
    setFurigana(dialog.dataset.furigana === 'hide');
  }, { signal });

  function closeModal() {
    if (!dialog.open) return;
    dialog.close();
  }

  closeBtn.addEventListener('click', closeModal, { signal });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) closeModal();
  }, { signal });
  dialog.addEventListener('close', () => {
    clearPracticeGrammar?.(body);
    const win = doc.defaultView;
    if (win && Math.abs(win.scrollY - savedScrollY) > 2) {
      win.scrollTo({ top: savedScrollY, behavior: 'instant' });
    }
    if (returnTrigger?.isConnected) {
      returnTrigger.focus({ preventScroll: true });
    }
    returnTrigger = null;
  }, { signal });

  return {
    dialog,
    setFurigana,
    open({ paragraphsHtml, targetParagraphIndex = null, furigana = true, trigger = null, allowGrammar = false, lessonKey } = {}) {
      const win = doc.defaultView;
      savedScrollY = win?.scrollY ?? 0;
      returnTrigger = trigger instanceof HTMLElement ? trigger : (doc.activeElement instanceof HTMLElement ? doc.activeElement : null);
      setFurigana(furigana);
      body.innerHTML = paragraphsHtml || '';
      body.querySelectorAll('[data-preview-paragraph]').forEach(node => {
        const match = targetParagraphIndex !== null && Number(node.dataset.previewParagraph) === Number(targetParagraphIndex);
        node.classList.toggle('is-evidence-target', match);
      });
      if (!dialog.open) dialog.showModal?.();
      if (allowGrammar) updatePracticeGrammar?.(body, lessonKey, '[data-preview-paragraph] p', {
        toggleHost: dialog.querySelector('.jpy5-preview-actions'), kind: 'reading', signal
      });
      else clearPracticeGrammar?.(body);
      const targetNode = targetParagraphIndex !== null
        ? body.querySelector(`[data-preview-paragraph="${targetParagraphIndex}"]`)
        : null;
      if (targetNode) {
        targetNode.scrollIntoView({ block: 'center', behavior: 'instant' });
      } else {
        body.scrollTop = 0;
      }
      closeBtn.focus({ preventScroll: true });
    },
    close: closeModal
  };
}
