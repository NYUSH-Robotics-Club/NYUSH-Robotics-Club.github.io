import { useTranslation } from 'react-i18next';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import Chapters from '../components/Chapters';
import Timeline, { useEventGallery } from '../components/Timeline';
import { timeline } from '../data/events';
import { teams } from '../data/teams';
import usePageTitle from '../hooks/usePageTitle';

const filters = ['all', 'robomaster', 'vexu', 'club'] as const;

export default function Events() {
  const { t } = useTranslation();
  usePageTitle(t('events.title'));
  const { search } = useLocation();
  const [params, setParams] = useSearchParams();
  const category = filters.find(filter => filter === params.get('team')) ?? 'all';
  const events = timeline.filter(event => category === 'all' || category === event.team);
  const gallery = useEventGallery(events);
  const years = [...new Set(events.map(event => event.dateISO.slice(0, 4)))];

  return (
    <div className="shell page events">
      <Chapters items={years.map(year => ({ id: 'year-' + year, label: year }))} />
      <header className="events__header">
        <h1>{t('events.title')}</h1>
        <h2 className="data" aria-live="polite">{t('events.count', { count: events.length })}</h2>
      </header>
      <div className="events__tools">
        <div className="filters" role="group" aria-label={t('events.filter')}>
          {filters.map(key => (
            <button key={key} type="button" aria-pressed={category === key}
              onClick={() => setParams(key === 'all' ? {} : { team: key }, { replace: true })}>
              {key === 'all' || key === 'club' ? t(`events.${key}`) : teams[key].name}
            </button>
          ))}
        </div>
        {years.length > 1 && (
          <nav className="events__years data" aria-label={t('events.years')}>
            {years.map(year => <Link key={year} to={{ search, hash: `#year-${year}` }}>{year}</Link>)}
          </nav>
        )}
      </div>
      <Timeline events={events} gallery={gallery} byYear />
    </div>
  );
}
