// Never replace a failed textbook recording with synthesized speech.
export function showRecordingError(status, audio) {
  const doc = status.ownerDocument;
  const retry = doc.createElement('button');
  retry.type = 'button';
  retry.textContent = '重試';
  retry.addEventListener('click', () => {
    status.replaceChildren();
    audio.load();
    audio.play().catch(() => {
      if (audio.isConnected && audio.error) showRecordingError(status, audio);
    });
  }, { once: true });
  status.replaceChildren('未能播放原聲。', retry);
  if (/^https:\/\/ttrw\.jp\/static\/sound\/sound\d+\.mp3$/.test(audio.src)) {
    const link = doc.createElement('a');
    link.href = audio.src;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = '另開原聲';
    status.append(' · ', link);
  }
}
