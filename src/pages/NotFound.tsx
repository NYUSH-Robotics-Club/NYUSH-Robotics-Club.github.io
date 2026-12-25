import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';
import { chip } from '../data/brand';

function NotFound() {
  const { t } = useTranslation();
  usePageTitle(t('notFound.title'));

  // 避免搜索引擎收录未知路径。
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, follow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  return (
    <div className="shell page center-page">
      <img src={chip} alt="" width="100" height="100" />
      <span className="error-code data">404</span>
      <h1>{t('notFound.title')}</h1>
      <p className="lead">{t('notFound.body')}</p>
      <Link className="btn" to="/">
        {t('notFound.back')}
      </Link>
    </div>
  );
}

export default NotFound;
