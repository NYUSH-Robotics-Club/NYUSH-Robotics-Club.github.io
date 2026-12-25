import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import ParticleHero from '../components/ParticleHero';
import Chapters from '../components/Chapters';
import { Arrow, Directory, Email, WeChatQR } from '../components/Club';
import { ExpandIcon, useLightbox } from '../components/Lightbox';
import Timeline, { EventImage, Results, useEventGallery } from '../components/Timeline';
import { eventById, timeline } from '../data/events';
import { groups } from '../data/groups';
import { recruitmentPoster } from '../data/socials';
import { teams } from '../data/teams';
import { useLang } from '../data/text';
import usePageTitle from '../hooks/usePageTitle';

function Squads() {
  const lang = useLang();
  return (
    <div className="squads">
      {Object.values(teams).map(team => {
        const highlight = eventById(team.resultId);
        const cover = team.homeCover
          ? { ...eventById(team.homeCover.eventId), ...team.homeCover }
          : eventById(team.photoId);
        return (
          <Link key={team.name} to={team.path} className="squad">
            <div className="squad__cover">
              <EventImage event={cover} />
            </div>
            <div className="squad__title">
              <img className="competition-mark" src={team.logo} alt="" loading="lazy" />
              <h3>{team.name}{team.squad && <span> · {team.squad[lang]}</span>}</h3>
              <span className="circle"><Arrow /></span>
            </div>
            <p>{team.intro[lang]}</p>
            <div className="squad__highlight">
              <span>{highlight.title[lang]}</span>
              <Results event={highlight} featured />
            </div>
          </Link>
        );
      })}
    </div>
  );
}

function Join() {
  const { t } = useTranslation();
  const lang = useLang();
  const { viewer, open } = useLightbox([{ src: recruitmentPoster, alt: t('home.posterAlt') }]);
  return (
    <section id="join" className="section" tabIndex={-1}>
      <div className="shell split join">
        <div>
          <h2>{t('home.joinTitle')}</h2>
          <p className="lead">{t('home.joinBody')}</p>
          <ul className="directions" aria-label={t('home.groups')}>
            {groups.map(group => <li key={group.name.en}>{group.name[lang]}</li>)}
          </ul>
          <Email />
          <button type="button" className="text-link" onClick={open(recruitmentPoster)} aria-haspopup="dialog">
            {t('home.poster')} <ExpandIcon />
          </button>
        </div>
        <figure className="join__code">
          <WeChatQR />
          <figcaption>{t('wechat.lead')}</figcaption>
        </figure>
      </div>
      {viewer}
    </section>
  );
}

export default function Home() {
  const { t } = useTranslation();
  usePageTitle();
  const latest = timeline.slice(0, 4);
  const gallery = useEventGallery(latest);
  return (
    <>
      <ParticleHero />
      <Chapters afterHero items={[
        { id: 'overview', label: t('home.overview') },
        { id: 'teams', label: t('home.teamsTitle') },
        { id: 'latest', label: t('home.recordTitle') },
        { id: 'join', label: t('home.joinTitle') },
      ]} />
      <section id="overview" className="section" tabIndex={-1}>
        <div className="shell split overview">
          <div>
            <h2>{t('home.overview')}</h2>
            <p className="lead">{t('home.intro')}</p>
            <Link to="/about" className="text-link">{t('home.about')} <Arrow /></Link>
          </div>
          <Directory />
        </div>
      </section>
      <section id="teams" tabIndex={-1} className="section">
        <div className="shell">
          <h2>{t('home.teamsTitle')}</h2>
          <Squads />
        </div>
      </section>
      <section id="latest" className="section" tabIndex={-1}>
        <div className="shell">
          <div className="section-title">
            <h2>{t('home.recordTitle')}</h2>
            <Link to="/events" className="text-link">{t('home.allEvents')} <Arrow /></Link>
          </div>
          <Timeline events={latest} gallery={gallery} compact />
        </div>
      </section>
      <Join />
    </>
  );
}
