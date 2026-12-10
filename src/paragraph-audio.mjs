export function mountParagraphAudio(root, ranges, source, rate) {
  const doc = root.ownerDocument;
  const audio = doc.createElement('audio');
  audio.hidden = true;
  audio.preload = 'none';
  audio.src = source;
  const status = doc.createElement('p');
  status.className = 'paragraph-audio-status';
  status.setAttribute('role', 'status');
  root.append(status, audio);
  let active;
  let timer;

  function resetButton(request) {
    request.button.textContent = '播放本段';
    request.button.setAttribute('aria-pressed', 'false');
    request.button.setAttribute('aria-label', request.label);
  }

  function stop() {
    clearTimeout(timer);
    const previous = active;
    active = undefined;
    if (!audio.paused) audio.pause();
    if (previous) resetButton(previous);
  }

  function tick() {
    if (!active) return;
    if (!audio.seeking && audio.currentTime >= active.range.end - 0.018) {
      stop();
      return;
    }
    if (!audio.paused && !audio.seeking && audio.currentTime >= active.range.start - 0.05) audio.muted = false;
    clearTimeout(timer);
    timer = setTimeout(tick, 25);
  }

  function fail(request) {
    if (active !== request) return;
    stop();
    status.textContent = '暫時未能播放本段，請再試。';
  }

  audio.addEventListener('pause', stop);
  audio.addEventListener('ended', stop);
  audio.addEventListener('error', () => fail(active));
  audio.addEventListener('loadedmetadata', () => {
    if (!active) return;
    if (active.range.end > audio.duration + 0.05) fail(active);
    else if (Math.abs(audio.currentTime - active.range.start) > 0.06) audio.currentTime = active.range.start;
  });
  audio.addEventListener('seeked', tick);

  for (const [index, block] of [...root.querySelectorAll('[data-block-id]')].entries()) {
    const range = ranges.find(item => item.id === block.dataset.blockId);
    if (!range) continue;
    const button = doc.createElement('button');
    button.className = 'paragraph-audio-button';
    button.type = 'button';
    button.textContent = '播放本段';
    button.setAttribute('aria-pressed', 'false');
    const label = `播放第 ${index + 1} 段原聲`;
    button.setAttribute('aria-label', label);
    button.addEventListener('click', () => {
      if (active?.button === button) {
        stop();
        return;
      }
      // Avoid a delayed pause event from the previous clip cancelling a new seek.
      if (active) resetButton(active);
      clearTimeout(timer);
      const request = { button, range, label };
      active = request;
      status.textContent = '';
      button.textContent = '停止播放';
      button.setAttribute('aria-pressed', 'true');
      button.setAttribute('aria-label', `停止播放第 ${index + 1} 段原聲`);
      audio.muted = true;
      if (audio.error) audio.load();
      audio.defaultPlaybackRate = rate();
      audio.playbackRate = rate();
      audio.currentTime = range.start;
      audio.play().then(() => { if (active === request) tick(); }).catch(() => fail(request));
    });
    block.append(button);
  }
  return { stop };
}
