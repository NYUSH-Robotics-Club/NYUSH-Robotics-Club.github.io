import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';

export interface Photo {
  src: string;
  alt: string;
}

export function ExpandIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M14 4h6v6m0-6-7 7m-3 9H4v-6m0 6 7-7" />
    </svg>
  );
}

export function useLightbox(photos: Photo[]) {
  const { t } = useTranslation();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const touch = useRef<{ x: number; y: number }>();
  const [index, setIndex] = useState<number | null>(null);
  const photo = index === null ? null : photos[index];
  const multiple = photos.length > 1;
  const swiping = multiple && index !== null;

  // React's delegated touch listeners are passive. Claim horizontal swipes
  // locally so that browser momentum doesn't swallow the next button tap.
  useEffect(() => {
    const element = dialog.current;
    if (!element || !swiping) return;
    function onMove(event: TouchEvent) {
      if (!event.cancelable || !touch.current || event.touches.length !== 1) return;
      const { clientX, clientY } = event.touches[0];
      const dx = Math.abs(clientX - touch.current.x);
      if (dx > Math.abs(clientY - touch.current.y)) event.preventDefault();
    }
    element.addEventListener('touchmove', onMove, { passive: false });
    return () => element.removeEventListener('touchmove', onMove);
  }, [swiping]);

  function open(src: string) {
    return (event: MouseEvent<HTMLButtonElement>) => {
      const position = photos.findIndex(photo => photo.src === src);
      if (position < 0) return;
      trigger.current = event.currentTarget;
      setIndex(position);
      dialog.current?.showModal();
    };
  }

  function step(direction: number) {
    setIndex(i => i === null ? i : (i + direction + photos.length) % photos.length);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (!multiple || event.altKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      step(event.key === 'ArrowRight' ? 1 : -1);
    }
  }

  const viewer = (
    <dialog
      className="lightbox"
      ref={dialog}
      aria-label={t('gallery.label')}
      onKeyDown={onKeyDown}
      onClose={() => {
        setIndex(null);
        trigger.current?.focus({ preventScroll: true });
      }}
      onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
      onTouchStart={({ touches }) => {
        touch.current = swiping && touches.length === 1 && (window.visualViewport?.scale ?? 1) <= 1
          ? { x: touches[0].clientX, y: touches[0].clientY }
          : undefined;
      }}
      onTouchCancel={() => { touch.current = undefined; }}
      onTouchEnd={({ changedTouches }) => {
        if (!touch.current || !multiple) return;
        const dx = changedTouches[0].clientX - touch.current.x;
        const dy = changedTouches[0].clientY - touch.current.y;
        touch.current = undefined;
        if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(dy)) step(dx < 0 ? 1 : -1);
      }}
    >
      <button type="button" className="circle lightbox__close" aria-label={t('gallery.close')} onClick={() => dialog.current?.close()}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m5 5 14 14M5 19 19 5" /></svg>
      </button>
      {photo && (
        <>
          <img key={photo.src} src={photo.src} alt={photo.alt} draggable="false" />
          <div className="lightbox__bar">
            <span aria-live="polite" aria-atomic="true">
              {multiple && <span className="data">{index! + 1} / {photos.length}</span>}
              {photo.alt}
            </span>
            {multiple && ([-1, 1] as const).map(direction => (
              <button type="button" key={direction} className="circle"
                aria-label={t(direction < 0 ? 'gallery.prev' : 'gallery.next')} onClick={() => step(direction)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d={direction < 0 ? 'm15 5-7 7 7 7' : 'm9 5 7 7-7 7'} />
                </svg>
              </button>
            ))}
          </div>
        </>
      )}
    </dialog>
  );

  return { open, viewer };
}
