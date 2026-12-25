import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { mountDome } from '../lib/dome';

export default function ParticleHero() {
  const { t } = useTranslation();
  const field = useRef<HTMLDivElement>(null);
  const crest = useRef<HTMLDivElement>(null);
  const highlight = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const dome = useRef<ReturnType<typeof mountDome>>();

  useEffect(() => {
    dome.current = mountDome(field.current!, highlight.current!, crest.current!);
    return () => dome.current?.dispose();
  }, []);

  return (
    <section className="hero dome" aria-labelledby="club-title">
      <canvas className="dome__highlight" ref={highlight} aria-hidden="true" />
      <div className="dome__field" ref={field} aria-hidden="true" />
      <div className="dome__dragon" ref={crest} aria-hidden="true" />
      <div className="dome__copy">
        <p className="dome__eyebrow">{t('home.eyebrow')}</p>
        <h1 id="club-title">{t('home.title')}</h1>
        <p className="dome__lead">{t('home.lead')}</p>
        <div className="dome__actions">
          <Link className="btn" to="#join">
            {t('home.join')}
            <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M10 2v15m-6-6 6 6 6-6" />
            </svg>
          </Link>
          <Link className="btn btn--ghost" to="#teams">{t('home.explore')}</Link>
        </div>
      </div>
      <button
        type="button"
        className="dome__motion"
        aria-label={t(paused ? 'home.play' : 'home.pause')}
        onClick={() => {
          dome.current?.pause(!paused);
          setPaused(!paused);
        }}
      >
        <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
          <path d={paused ? 'M4 1.5 14 8 4 14.5Z' : 'M3 2h3v12H3zm7 0h3v12h-3z'} />
        </svg>
      </button>
    </section>
  );
}
