import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Arrow } from '../components/Club';
import Chapters from '../components/Chapters';
import { ExpandIcon } from '../components/Lightbox';
import Timeline, { EventImage, eventPhoto, useEventGallery } from '../components/Timeline';
import { eventById, timeline } from '../data/events';
import { teams, type TeamId } from '../data/teams';
import { useLang } from '../data/text';
import usePageTitle from '../hooks/usePageTitle';

export default function Team({ id }: { id: TeamId }) {
  const { t } = useTranslation();
  const lang = useLang();
  const team = teams[id];
  usePageTitle(team.name);
  const cover = eventById(team.photoId);
  const [photo] = eventPhoto(cover, lang);
  const entries = timeline.filter(event => event.team === id);
  const gallery = useEventGallery([cover, ...entries.filter(event => event.id !== cover.id)]);
  const years = [...new Set(entries.map(event => event.dateISO.slice(0, 4)))];

  return (
    <div className="shell page">
      <Chapters items={[
        { id: 'team', label: team.name },
        ...years.map(year => ({ id: 'year-' + year, label: year })),
        ...(team.sources ? [{ id: 'sources', label: t('team.sources') }] : []),
      ]} />
      <div id="team" className="feature" tabIndex={-1}>
        <header>
          <img className="competition-mark" src={team.logo} alt="" />
          <h1>{team.name}</h1>
          {team.squad && <p className="squad-name">{team.squad[lang]} · {team.squad[lang === 'en' ? 'zh' : 'en']}</p>}
          <p className="lead">{team.intro[lang]}</p>
        </header>
        {photo && (
          <button type="button" className="photo" onClick={gallery.open(photo.src)}
            aria-label={t('gallery.expand', { title: photo.alt })} aria-haspopup="dialog">
            <EventImage event={cover} wide />
            <span><ExpandIcon /></span>
          </button>
        )}
      </div>
      <section className="team-record">
        <div className="section-title">
          <h2>{t('team.results')}</h2>
          <Link className="text-link" to="/events">{t('home.allEvents')} <Arrow /></Link>
        </div>
        <Timeline events={entries} gallery={gallery} omitPhoto={team.showCoverInTimeline ? undefined : cover.id} byYear />
      </section>
      {team.sources && (
        <section className="sources split" id="sources" tabIndex={-1}>
          <h2>{t('team.sources')}</h2>
          <ul>
            {team.sources.map(({ label, href }) => (
              <li key={href}><a href={href} target="_blank" rel="noreferrer">{label[lang]} <Arrow /></a></li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
