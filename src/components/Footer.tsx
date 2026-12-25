import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { chip } from '../data/brand';
import { email } from '../data/socials';
import { teams } from '../data/teams';
import SocialIcons from './SocialIcons';

function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <img src={chip} alt="" width={1261} height={1261} loading="lazy" decoding="async" />
            <div>
              <p className="site-footer__name">{t('home.title')}</p>
              <a href={`mailto:${email}`}>{email}</a>
            </div>
          </div>

          <nav className="site-footer__nav" aria-label={t('footer.links')}>
            <Link to="/about">{t('nav.about')}</Link>
            <Link to="/events">{t('nav.events')}</Link>
            <Link to={teams.vexu.path}>{teams.vexu.name}</Link>
            <Link to={teams.robomaster.path}>{teams.robomaster.name}</Link>
            <Link to="/contact">{t('nav.contact')}</Link>
          </nav>

          <div className="site-footer__social">
            <span>{t('footer.followUs')}</span>
            <SocialIcons />
          </div>

          <p className="site-footer__legal">
            &copy; {year} {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
