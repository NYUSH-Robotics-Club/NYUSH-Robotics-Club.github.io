import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { key, hash, pathname } = useLocation();
  const previous = useRef(pathname);

  useEffect(() => {
    // Runs inside Suspense so that lazy route targets have already mounted.
    const changed = previous.current !== pathname;
    previous.current = pathname;
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      target?.focus({ preventScroll: true });
      target?.scrollIntoView();
      return;
    }
    // A click on Home or the logo can change only the history key.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (changed) document.getElementById('main')?.focus({ preventScroll: true });
  }, [key, hash, pathname]);

  return null;
}

export default ScrollToTop;
