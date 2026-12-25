import { useTranslation } from 'react-i18next';
import { Email } from '../components/Club';
import SocialIcons from '../components/SocialIcons';
import usePageTitle from '../hooks/usePageTitle';

export default function Contact() {
  const { t } = useTranslation();
  usePageTitle(t('contact.title'));
  return (
    <div className="shell page contact">
      <div className="feature">
        <div>
          <h1>{t('contact.title')}</h1>
          <p className="lead">{t('contact.lead')}</p>
          <Email />
          <h2>{t('contact.socialLabel')}</h2>
          <SocialIcons />
        </div>
        <figure>
          <img src="/videos/Contact-poster.webp" alt={t('contact.campusAlt')} />
          <figcaption>
            <h2>{t('contact.addressLabel')}</h2>
            <p>{t('contact.addressValue')}</p>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
