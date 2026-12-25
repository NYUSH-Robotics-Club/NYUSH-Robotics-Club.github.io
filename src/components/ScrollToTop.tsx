import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

type ReadingPosition = { top: number; focusId?: string };

function ScrollToTop() {
  const { key, hash, pathname } = useLocation();
  const action = useNavigationType();
  const previous = useRef(pathname);
  const positions = useRef(new Map<string, ReadingPosition>());

  useLayoutEffect(() => {
    const mode = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    return () => { history.scrollRestoration = mode; };
  }, []);

  useLayoutEffect(() => {
    // Inside Suspense, both the content and its anchor targets are ready before paint.
    const changed = previous.current !== pathname;
    previous.current = pathname;
    const entries = positions.current;
    const saved = action === 'POP' && entries.get(key);
    const target = hash && document.getElementById(hash.slice(1));
    if (saved) {
      window.scrollTo({ top: saved.top, behavior: 'instant' });
      document.getElementById(saved.focusId || 'main')?.focus({ preventScroll: true });
    } else if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: changed ? 'instant' : 'auto' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (changed) document.getElementById('main')?.focus({ preventScroll: true });
    }

    // Capture the outgoing page before React removes the focused link.
    return () => {
      entries.set(key, { top: window.scrollY, focusId: document.activeElement?.id });
      if (entries.size > 50) entries.delete(entries.keys().next().value!);
    };
  }, [action, key, hash, pathname]);

  return null;
}

export default ScrollToTop;
