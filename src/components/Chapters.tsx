import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

export interface Chapter {
  id: string;
  label: string;
}

// Anchor positions are read once per animation frame on wide layouts only.
export default function Chapters({ items, afterHero = false }: { items: Chapter[]; afterHero?: boolean }) {
  const { t } = useTranslation();
  const [current, setCurrent] = useState('');
  const ids = items.map(item => item.id).join(' ');
  useEffect(() => {
    const sections = ids.split(' ').map(id => document.getElementById(id));
    const wide = matchMedia('(min-width: 1280px)');
    let frame = 0;
    function sync() {
      frame = 0;
      if (!wide.matches) return;
      let active = afterHero ? '' : sections[0]?.id;
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= innerHeight * 0.4) active = section.id;
      }
      setCurrent(active ?? '');
    }
    function schedule() {
      if (wide.matches && !frame) frame = requestAnimationFrame(sync);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    sync();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ids, afterHero]);

  if (!current || items.length < 2) return null;
  return (
    <nav className="chapters" aria-label={t('nav.chapters')}>
      {items.map(({ id, label }) => (
        <a key={id} href={`#${id}`} aria-current={current === id ? 'location' : undefined}>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
