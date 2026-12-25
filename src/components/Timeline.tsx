import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { ClubEvent } from '../data/events';
import { teams } from '../data/teams';
import { useLang, type Lang } from '../data/text';
import { imgUrl, srcSetFor } from '../data/asset';
import { ExpandIcon, useLightbox } from './Lightbox';
import { Arrow } from './Club';

export function eventPhoto(event: ClubEvent, lang: Lang) {
  if (!event.img) return [];
  return [
    { src: imgUrl(event.img), alt: (event.imgAlt ?? event.title)[lang] },
    ...(event.extraPhotos ?? []).map(({ src, alt }) => ({ src: imgUrl(src), alt: alt[lang] })),
  ];
}

export function EventImage({ event, wide = false }: { event: ClubEvent; wide?: boolean }) {
  const lang = useLang();
  if (!event.img) return null;
  return (
    <img
      src={imgUrl(event.img)}
      srcSet={srcSetFor(event.img, event.imgSmall, event.imgW)}
      sizes={wide ? '(max-width: 760px) 100vw, 630px' : '(max-width: 760px) 100vw, 380px'}
      width={event.imgW} height={event.imgH}
      alt={(event.imgAlt ?? event.title)[lang]}
      style={{ objectPosition: event.focus }}
      loading={wide ? 'eager' : 'lazy'} decoding="async"
    />
  );
}

// Featured results are read from the same event as the full timeline.
export function Results({ event, featured = false }: { event: ClubEvent; featured?: boolean }) {
  const { t } = useTranslation();
  const lang = useLang();
  const { awards = [], ranking, match } = event;
  const best = awards.find(award => award.top) ?? awards[0];
  if (!best && !ranking && !match) return null;
  return (
    <ul className="results">
      {(featured && best ? [best] : awards).map(({ prize, name, detail }) => (
        <li key={name.en + prize.en}>
          <strong><span className="sr-only">{t('events.award')} </span>{prize[lang]}</strong>
          <span>{name[lang]}{!featured && detail && <small>{detail[lang]}</small>}</span>
        </li>
      ))}
      {ranking && <li><strong>{ranking[lang]}</strong><span>{event.rankingLabel?.[lang] ?? t('events.rank')}</span></li>}
      {match && <li><strong>{match[lang]}</strong><span>{t('events.match')}</span></li>}
    </ul>
  );
}

export function useEventGallery(events: ClubEvent[]) {
  const lang = useLang();
  return useLightbox(events.flatMap(event => eventPhoto(event, lang)));
}

interface TimelineProps {
  gallery: ReturnType<typeof useEventGallery>;
  events: ClubEvent[];
  compact?: boolean;
  omitPhoto?: string;
  byYear?: boolean;
}

export default function Timeline({ events, compact, omitPhoto, byYear, gallery }: TimelineProps) {
  const { t } = useTranslation();
  const lang = useLang();
  const { viewer, open } = gallery;
  return (
    <div className={`timeline${compact ? ' timeline--compact' : ''}`}>
      {events.map((event, i) => {
        const { id, dateISO, title, speaker, to } = event;
        const year = dateISO.slice(0, 4);
        const showYear = byYear && events[i - 1]?.dateISO.slice(0, 4) !== year;
        const photo = id !== omitPhoto && eventPhoto(event, lang)[0];
        return (
          <article key={id} className={`record${photo ? '' : ' record--text'}`}
            id={showYear ? 'year-' + year : undefined} tabIndex={showYear ? -1 : undefined}>
            <div className="record__meta" id={byYear ? id : undefined} tabIndex={byYear ? -1 : undefined}>
              <time dateTime={dateISO}>{event.date[lang]}</time>
              <span>{event.team === 'club' ? t('events.club') : teams[event.team].name}</span>
            </div>
            <h3>{compact
              ? <Link id={`latest-${id}`} to={`/events/#${id}`}>{title[lang]}{'\u00a0'}<Arrow /></Link>
              : title[lang]}</h3>
            {photo && (
              <button type="button" className="photo" onClick={open(photo.src)}
                aria-label={t('gallery.expand', { title: photo.alt })} aria-haspopup="dialog">
                <EventImage event={event} />
                <span><ExpandIcon /></span>
              </button>
            )}
            <div className="record__body">
              <Results event={event} featured={compact} />
              {!compact && event.body.map((text, index) => <p key={index}>{text[lang]}</p>)}
              {!compact && speaker && (
                <p>
                  {t('events.speaker')} · {speaker.name[lang]} · {speaker.affiliation[lang]}{' '}
                  {speaker.linkHref && <a href={speaker.linkHref} target="_blank" rel="noreferrer">{speaker.linkLabel}</a>}
                </p>
              )}
              {to && <Link id={`recap-${id}`} to={to} state={{ fromEvents: byYear }} className="text-link">
                {t('events.readMore')} <Arrow />
              </Link>}
            </div>
          </article>
        );
      })}
      {viewer}
    </div>
  );
}
