import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { dragon } from '../data/brand';
import { teams } from '../data/teams';

const LINKS = [
  { to: '/', key: 'nav.home' },
  { to: '/about', key: 'nav.about' },
  { to: '/events', key: 'nav.events' },
  { to: '/contact', key: 'nav.contact' },
];

function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  const { t } = useTranslation();
  return (
    <nav aria-label={t('nav.primary')} className="site-nav">
      {LINKS.map(({ to, key }) => (
        <NavLink key={to} to={to} onClick={onNavigate}>{t(key)}</NavLink>
      ))}
    </nav>
  );
}

function Header() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const header = useRef<HTMLElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const close = () => drawer.current?.close();

  useEffect(() => {
    close();
    const desktop = matchMedia('(min-width: 821px)');
    desktop.addEventListener('change', close);
    return () => desktop.removeEventListener('change', close);
  }, [pathname]);

  // Lazy routes can replace the loading placeholder after the header mounts.
  useEffect(() => {
    const main = document.getElementById('main')!;
    const bar = header.current!;
    let visibility: IntersectionObserver | undefined;
    const observeHero = () => {
      visibility?.disconnect();
      const hero = main.querySelector('.hero');
      if (!hero) {
        setSolid(true);
        return;
      }
      visibility = new IntersectionObserver(([entry]) => setSolid(!entry.isIntersecting), {
        rootMargin: `-${bar.offsetHeight}px 0px 0px`,
      });
      visibility.observe(hero);
    };
    const routes = new MutationObserver(observeHero);
    const resize = new ResizeObserver(observeHero);
    routes.observe(main, { childList: true });
    resize.observe(bar);
    return () => {
      routes.disconnect();
      resize.disconnect();
      visibility?.disconnect();
    };
  }, []);

  return (
    <header ref={header} className={`site-header${solid ? ' is-solid' : ''}`}>
      <a className="skip-link" href="#main">{t('nav.skipToContent')}</a>
      <Link to="/" className="site-header__logo" aria-label={t('nav.clubHome')}>
        <span className="site-header__dragon">
          <img src={dragon.src} width={1116} height={1116} alt="" decoding="async" />
        </span>
        <span className="site-header__divider" aria-hidden="true" />
        <img src="/images/nyush-logo.webp" alt={t('nav.school')} width={448} height={101} />
      </Link>

      <Navigation />

      <div className="site-header__actions">
        <button
          type="button"
          onClick={() => i18n.changeLanguage(i18n.language === 'zh' ? 'en' : 'zh')}
          className="language-switch"
          aria-label={`${t('nav.otherLanguage')} · ${t('nav.switchLanguage')}`}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <circle cx="12" cy="12" r="9.5" />
            <ellipse cx="12" cy="12" rx="4.3" ry="9.5" />
            <path d="M2.5 12h19" />
          </svg>
          <span lang={i18n.language === 'zh' ? 'en' : 'zh-CN'}>{t('nav.otherLanguage')}</span>
        </button>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-controls="site-drawer"
          aria-label={t('nav.menu')}
          onClick={() => {
            drawer.current?.showModal();
            setOpen(true);
          }}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
            <path d="M1 8h20M1 14h20" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
      </div>
      <dialog
        ref={drawer}
        id="site-drawer"
        className="site-drawer"
        aria-label={t('nav.menu')}
        onClose={() => setOpen(false)}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      >
        <div>
          <button type="button" className="menu-toggle" onClick={close} aria-label={t('nav.closeMenu')}>
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
              <path d="M4 4l14 14M18 4L4 18" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
          <Navigation onNavigate={close} />
          <nav className="drawer-teams" aria-label={t('home.teamsTitle')}>
            <span>{t('home.teamsTitle')}</span>
            {Object.values(teams).map(team => (
              <NavLink key={team.path} to={team.path} onClick={close}>
                {team.name}
                <img className="competition-mark" src={team.logo} alt="" />
              </NavLink>
            ))}
          </nav>
          <Link className="btn" to="/#join" onClick={close}>{t('home.join')}</Link>
        </div>
      </dialog>
    </header>
  );
}

export default Header;
