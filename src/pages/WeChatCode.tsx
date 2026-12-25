import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Arrow, WeChatQR } from '../components/Club';
import usePageTitle from '../hooks/usePageTitle';

export default function WeChatCode() {
  const { t } = useTranslation();
  usePageTitle(t('wechat.title'));
  return (
    <div className="shell page center-page">
      <h1>{t('wechat.title')}</h1>
      <p className="lead">{t('wechat.lead')}</p>
      <WeChatQR />
      <Link className="text-link" to="/"><Arrow back /> {t('wechat.back')}</Link>
    </div>
  );
}
