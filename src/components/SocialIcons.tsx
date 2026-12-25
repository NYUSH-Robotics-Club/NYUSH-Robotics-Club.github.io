import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { socials } from '../data/socials';

const icons = {
  linkedin: (
    <path d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm1.1 8v9H8v-9H5.1Zm1.45-4.8a1.68 1.68 0 1 0 0 3.36 1.68 1.68 0 0 0 0-3.36ZM10 10v9h2.85v-4.6c0-1.3.55-2.15 1.74-2.15s1.52.82 1.52 2.15V19H19v-5.16c0-2.56-.95-4.07-3.36-4.07a3.2 3.2 0 0 0-2.88 1.59V10Z" fillRule="evenodd" />
  ),
  instagram: (
    <>
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.6" />
      </g>
      <circle cx="17.7" cy="6.4" r="1.25" />
    </>
  ),
  wechat: (
    <path fillRule="evenodd" d="M9.3 3C4.7 3 1 6 1 9.8c0 2.2 1.2 4.1 3.3 5.4l-.9 2.9 3.35-1.68c.78.18 1.5.3 2.35.3a6 6 0 0 1-.24-1.7c0-3.75 3.6-6.8 8-6.8h.5C16.5 5.2 13.2 3 9.3 3ZM6.4 7a1.1 1.1 0 1 0 .01 2.2A1.1 1.1 0 0 0 6.4 7Zm5.8 0a1.1 1.1 0 1 0 .01 2.2A1.1 1.1 0 0 0 12.2 7ZM23.5 15c0-3.1-3-5.6-6.8-5.6-3.7 0-6.7 2.5-6.7 5.6 0 3.2 3 5.7 6.7 5.7.7 0 1.4-.1 2.1-.3l2.8 1.45-.7-2.45c1.6-1 2.6-2.6 2.6-4.4Zm-9-2.1a.95.95 0 1 0 .01 1.9.95.95 0 0 0-.01-1.9Zm4.6 0a.95.95 0 1 0 .01 1.9.95.95 0 0 0-.01-1.9Z" />
  ),
  github: (
    <path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.05c-3.07.67-3.72-1.29-3.72-1.29-.5-1.27-1.22-1.61-1.22-1.61-1-.68.08-.67.08-.67 1.1.08 1.68 1.14 1.68 1.14.98 1.68 2.58 1.2 3.21.92.1-.71.38-1.2.7-1.47-2.44-.28-5-1.22-5-5.44 0-1.2.43-2.19 1.13-2.96-.11-.28-.49-1.4.11-2.92 0 0 .93-.3 3.03 1.13a10.6 10.6 0 0 1 5.53 0c2.1-1.43 3.03-1.13 3.03-1.13.6 1.52.22 2.64.11 2.92.7.77 1.13 1.75 1.13 2.96 0 4.23-2.57 5.16-5.02 5.43.4.35.75 1.02.75 2.06v2.98c0 .29.2.64.76.53A11 11 0 0 0 12 1Z" />
  ),
};

export default function SocialIcons() {
  const { t } = useTranslation();
  return (
    <div className="social-media">
      {(Object.keys(socials) as (keyof typeof socials)[]).map((key) => {
        const label = t(`footer.${key}`);
        const icon = (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {icons[key]}
          </svg>
        );
        return key === 'wechat' ? (
          <Link key={key} to={socials[key]} aria-label={label}>{icon}</Link>
        ) : (
          <a key={key} href={socials[key]} target="_blank" rel="noreferrer" aria-label={label}>{icon}</a>
        );
      })}
    </div>
  );
}
