import { useTranslation } from 'react-i18next';
import { groups } from '../data/groups';
import { email, wechatQR } from '../data/socials';
import { useLang } from '../data/text';

export function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d={back ? 'M21 12H3m7-7-7 7 7 7' : 'M3 12h18m-7-7 7 7-7 7'} />
    </svg>
  );
}

export function Directory() {
  const { t } = useTranslation();
  const lang = useLang();
  return (
    <ol className="directory" aria-label={t('home.groups')}>
      {groups.map((group, i) => (
        <li key={group.name.en}>
          <span className="data" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <strong>{group.name[lang]}</strong>
          <span>{group.description[lang]}</span>
        </li>
      ))}
    </ol>
  );
}

export function Email() {
  return <a className="email" href={`mailto:${email}`}>{email}</a>;
}

export function WeChatQR() {
  const { t } = useTranslation();
  return <img className="qr" src={wechatQR} alt={t('wechat.alt')} width="270" height="270" decoding="async" />;
}
