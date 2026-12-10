export function readNavigation(view) {
  const entry = history.state?.jpStudy;
  return entry?.url === location.href && entry.view === view ? entry.position : null;
}

export function saveNavigation(view, position) {
  try {
    history.replaceState({ ...history.state, jpStudy: { url: location.href, view, position } }, '');
  } catch {
    // A browser can throttle history writes during rapid scrolling.
  }
}

export function recentLessonStore(getAccountId, getStorage = () => localStorage) {
  const key = () => {
    const account = getAccountId();
    return `jp-study-recent-lessons-v1:${account ? `account:${account}` : 'guest'}`;
  };
  const read = () => {
    try {
      const value = JSON.parse(getStorage().getItem(key()));
      return Array.isArray(value) ? value.filter(entry => entry && typeof entry.key === 'string').slice(0, 5) : [];
    } catch {
      return [];
    }
  };
  function remember(entry) {
    const next = [entry, ...read().filter(previous => previous.key !== entry.key)].slice(0, 5);
    try {
      getStorage().setItem(key(), JSON.stringify(next));
    } catch {
      // Navigation still works when browser storage is disabled or full.
    }
  }
  return { read, remember };
}
