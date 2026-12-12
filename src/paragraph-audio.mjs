export function mountParagraphAudio(root, ranges, source, rate, sentenceRanges = [], { sharedAudio, shouldLoopSentence, onActiveChange } = {}) {
  const doc = root.ownerDocument;
  const audio = sharedAudio || doc.createElement('audio');
  const events = new AbortController();
  const listenerOptions = { signal: events.signal };
  if (!sharedAudio) {
    audio.hidden = true;
    audio.preload = 'none';
    audio.src = source;
    root.append(audio);
  }
  const status = doc.createElement('p');
  status.className = 'paragraph-audio-status';
  status.setAttribute('role', 'status');
  root.append(status);
  let active;
  let timer;
  const paragraphButtons = [];
  const sentenceControls = [];

  function resetButton(request) {
    request.button.setAttribute('aria-pressed', 'false');
    if (request.label) {
      request.button.textContent = request.compact ? '▶ 朗讀' : '播放本段';
      request.button.setAttribute('aria-label', request.label);
    }
  }

  function release() {
    clearTimeout(timer);
    const previous = active;
    active = undefined;
    if (previous) resetButton(previous);
    if (previous) onActiveChange?.(null);
    return previous;
  }

  function stop() {
    const previous = release();
    if (!audio.paused && (previous || !sharedAudio)) audio.pause();
    if (previous) audio.muted = previous.muted;
  }

  function tick() {
    if (!active) return;
    if (active.pendingSeek !== null) {
      if (audio.readyState >= 1) {
        const target = active.pendingSeek;
        active.pendingSeek = null;
        try { audio.currentTime = target; } catch {}
      }
      clearTimeout(timer);
      timer = setTimeout(tick, 25);
      return;
    }
    if (!audio.seeking && audio.currentTime >= active.range.end - 0.018) {
      if (!active.label && shouldLoopSentence?.()) {
        try { audio.currentTime = active.range.start; } catch {}
        clearTimeout(timer);
        timer = setTimeout(tick, 25);
        return;
      }
      stop();
      return;
    }
    if (!audio.paused && !audio.seeking && audio.currentTime >= active.range.start - 0.35) {
      audio.muted = active.muted;
    }
    clearTimeout(timer);
    timer = setTimeout(tick, 25);
  }

  function fail(request) {
    if (active !== request) return;
    stop();
    status.textContent = '暫時未能播放原聲，請再試。';
  }

  audio.addEventListener('pause', () => { if (audio.paused && !active?.pendingSeek) stop(); }, listenerOptions);
  audio.addEventListener('ended', stop, listenerOptions);
  audio.addEventListener('error', () => { if (active) fail(active); }, listenerOptions);
  const applyPendingSeek = () => {
    if (!active) return;
    if (Number.isFinite(audio.duration) && active.range.end > audio.duration + 0.25) {
      fail(active);
      return;
    }
    if (active.pendingSeek !== null && audio.readyState >= 1) {
      const target = active.pendingSeek;
      active.pendingSeek = null;
      try { audio.currentTime = target; } catch {}
    } else if (Math.abs(audio.currentTime - active.range.start) > 0.35 && audio.currentTime < active.range.start) {
      try { audio.currentTime = active.range.start; } catch {}
    }
  };
  audio.addEventListener('loadedmetadata', applyPendingSeek, listenerOptions);
  audio.addEventListener('canplay', applyPendingSeek, listenerOptions);
  audio.addEventListener('seeked', () => {
    if (!active) return;
    if (active.pendingSeek !== null) {
      applyPendingSeek();
      return;
    }
    // Restore audio on iOS Safari even if MP3 frame boundary is slightly before range.start
    if (audio.currentTime >= active.range.start - 0.35 && audio.currentTime <= active.range.end + 0.35) {
      audio.muted = active.muted;
    } else if (sharedAudio && (audio.currentTime < active.range.start - 0.45 || audio.currentTime > active.range.end + 0.45)) {
      audio.muted = release().muted;
    }
    tick();
  }, listenerOptions);

  function play(request) {
    const { button, range } = request;
    if (active?.button === button && request.label) return stop();
    if (active) resetButton(active);
    clearTimeout(timer);
    const attempt = { ...request, muted: active?.muted ?? audio.muted, pendingSeek: range.start };
    active = attempt;
    status.textContent = '';
    button.setAttribute('aria-pressed', 'true');
    if (request.label) {
      button.textContent = request.compact ? '⏹ 停止' : '停止播放';
      button.setAttribute('aria-label', request.stopLabel);
    }
    onActiveChange?.(request);
    audio.muted = true;
    if (audio.error) audio.load();
    audio.defaultPlaybackRate = rate();
    audio.playbackRate = rate();
    if (audio.readyState >= 1) {
      try {
        audio.currentTime = range.start;
        attempt.pendingSeek = null;
      } catch {}
    }
    audio.play().then(() => {
      if (active !== attempt) return;
      if (attempt.pendingSeek !== null && audio.readyState >= 1) {
        const target = attempt.pendingSeek;
        attempt.pendingSeek = null;
        try { audio.currentTime = target; } catch {}
      }
      if (!audio.seeking && audio.currentTime >= range.start - 0.35) {
        audio.muted = attempt.muted;
      }
      tick();
    }).catch(() => fail(attempt));
  }

  for (const [index, block] of [...root.querySelectorAll('[data-block-id]')].entries()) {
    const range = ranges.find(item => item.id === block.dataset.blockId);
    if (!range) continue;
    const actionsSlot = block.querySelector('.reader-block-actions');
    const compact = Boolean(actionsSlot);
    const button = doc.createElement('button');
    button.className = 'paragraph-audio-button';
    button.type = 'button';
    const request = { button, range, compact, index, label: `播放第 ${index + 1} 段原聲`, stopLabel: `停止播放第 ${index + 1} 段原聲` };
    resetButton(request);
    button.addEventListener('click', () => play(request), listenerOptions);
    if (actionsSlot) actionsSlot.prepend(button);
    else block.append(button);
    paragraphButtons.push(button);
  }
  const sentencesById = new Map(sentenceRanges.map(item => [item.id, item]));
  for (const [sIndex, sentence] of [...root.querySelectorAll('[data-sentence-id]')].entries()) {
    const range = sentencesById.get(sentence.dataset.sentenceId);
    if (!range) continue;
    const trigger = () => {
      if (sentence.getAttribute('role') === 'button') play({ button: sentence, range, sentenceIndex: sIndex });
    };
    sentence.addEventListener('click', trigger, listenerOptions);
    sentence.addEventListener('keydown', event => {
      if (sentence.getAttribute('role') === 'button' && ['Enter', ' '].includes(event.key)) {
        event.preventDefault();
        trigger();
      }
    }, listenerOptions);
    sentenceControls.push(sentence);
  }
  return {
    stop,
    dispose() {
      stop();
      events.abort();
      status.remove();
      paragraphButtons.forEach(button => button.remove());
      for (const sentence of sentenceControls) {
        sentence.removeAttribute('role');
        sentence.removeAttribute('aria-pressed');
        sentence.removeAttribute('tabindex');
      }
      if (!sharedAudio) audio.remove();
    },
    showSentenceControls(show, { keepParagraphs = false } = {}) {
      stop();
      status.textContent = '';
      paragraphButtons.forEach(button => { button.hidden = !keepParagraphs && show && sentenceControls.length > 0; });
      for (const sentence of sentenceControls) {
        if (show) {
          sentence.setAttribute('role', 'button');
          sentence.setAttribute('aria-pressed', 'false');
          sentence.tabIndex = 0;
        } else {
          sentence.removeAttribute('role');
          sentence.removeAttribute('aria-pressed');
          sentence.removeAttribute('tabindex');
        }
      }
    }
  };
}
