import { useEffect } from 'react';

const STORAGE_SECONDS = 'usageSeconds';
const STORAGE_LAST = 'usageLastTs';

const clampNumber = (value, fallback) => {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
};

const UsageTracker = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let active = document.visibilityState === 'visible' && document.hasFocus?.();
    let startMs = active ? Date.now() : null;

    const commit = () => {
      if (!active || startMs == null) return;
      const now = Date.now();
      const deltaSec = Math.max(0, Math.floor((now - startMs) / 1000));
      if (deltaSec <= 0) return;

      const current = clampNumber(localStorage.getItem(STORAGE_SECONDS), 0);
      localStorage.setItem(STORAGE_SECONDS, String(current + deltaSec));
      localStorage.setItem(STORAGE_LAST, String(now));
      startMs = now;
    };

    const setActive = (nextActive) => {
      if (nextActive === active) return;
      if (nextActive) {
        active = true;
        startMs = Date.now();
        return;
      }
      commit();
      active = false;
      startMs = null;
    };

    const onVisibility = () => {
      const next = document.visibilityState === 'visible' && document.hasFocus?.();
      setActive(Boolean(next));
    };

    const onFocus = () => onVisibility();
    const onBlur = () => onVisibility();

    const intervalId = window.setInterval(() => commit(), 15000);

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('focus', onFocus);
    window.addEventListener('blur', onBlur);
    window.addEventListener('beforeunload', commit);

    return () => {
      try {
        commit();
      } catch {
        undefined;
      }
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('beforeunload', commit);
    };
  }, []);

  return null;
};

export default UsageTracker;

