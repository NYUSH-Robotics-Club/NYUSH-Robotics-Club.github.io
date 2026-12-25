import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Arrow } from '../components/Club';
import { ExpandIcon, useLightbox } from '../components/Lightbox';
import { eventPhoto } from '../components/Timeline';
import { eventById } from '../data/events';
import { useLang } from '../data/text';
import usePageTitle from '../hooks/usePageTitle';

const fair = eventById('involvement-fair-2024');

export default function PastEventInvolvementFair() {
  const { t } = useTranslation();
  const lang = useLang();
  const { state } = useLocation();
  const navigate = useNavigate();
  usePageTitle(fair.title[lang]);
  const photos = [
    ...eventPhoto(fair, lang),
    { src: '/images/involvement-fair/cropped-involvement-fair.webp', alt: t('pastEventFair.photo') },
  ];
  const { open, viewer } = useLightbox(photos);

  return (
    <article className="shell page recap">
      <time dateTime={fair.dateISO}>{fair.date[lang]}</time>
      <h1>{fair.title[lang]}</h1>
      {fair.body.map((p, i) => <p key={i} className="lead">{p[lang]}</p>)}
      <div className="gallery">
        {photos.map(({ src, alt }) => (
          <button className="photo" type="button" key={src} onClick={open(src)}
            aria-label={t('gallery.expand', { title: alt })} aria-haspopup="dialog">
            <img src={src} alt={alt} />
            <span><ExpandIcon /></span>
          </button>
        ))}
      </div>
      {state?.fromEvents
        ? <button type="button" className="text-link" onClick={() => navigate(-1)}><Arrow back /> {t('events.back')}</button>
        : <Link to="/events" className="text-link"><Arrow back /> {t('home.allEvents')}</Link>}
      {viewer}
    </article>
  );
}
