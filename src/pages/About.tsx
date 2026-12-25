import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Arrow, Directory, Email } from '../components/Club';
import Chapters from '../components/Chapters';
import { chip } from '../data/brand';
import { eventById } from '../data/events';
import { EventImage } from '../components/Timeline';
import usePageTitle from '../hooks/usePageTitle';

// 关于页使用全员大会合影原图，活动时间线保留竖版海报。
const clubPhoto = {
  ...eventById('all-member-meeting-2026'),
  img: '/images/events/2026-2027/all-member-meeting-group.webp',
  imgSmall: '/images/events/2026-2027/all-member-meeting-group-700.webp',
  imgW: 1400,
  imgH: 933,
  focus: '50% 90%',
};

export default function About() {
  const { t } = useTranslation();
  usePageTitle(t('about.title'));
  return (
    <>
      <Chapters items={[
        { id: 'club', label: t('about.title') },
        { id: 'groups', label: t('home.groups') },
        { id: 'connect', label: t('about.contactTitle') },
      ]} />
      <div className="shell page" id="club" tabIndex={-1}>
        <div className="feature">
          <header>
            <img src={chip} alt="" className="chip" width="92" height="92" />
            <h1>{t('about.title')}</h1>
            <p className="lead">{t('about.missionBody')}</p>
          </header>
          <div className="photo"><EventImage event={clubPhoto} wide /></div>
        </div>
      </div>
      <section className="section" id="groups" tabIndex={-1}>
        <div className="shell split overview">
          <div>
            <h2>{t('about.structureTitle')}</h2>
            <p className="lead">{t('about.structureBody')}</p>
            <Link to="/#join" className="text-link">{t('home.join')} <Arrow /></Link>
          </div>
          <Directory />
        </div>
      </section>
      <section className="section" id="connect" tabIndex={-1}>
        <div className="shell split">
          <h2>{t('about.contactTitle')}</h2>
          <div>
            <p className="lead">{t('about.contactBody')}</p>
            <Email />
          </div>
        </div>
      </section>
    </>
  );
}
