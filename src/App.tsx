import React, { Suspense, lazy } from 'react';
import { useTranslation } from 'react-i18next';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import { teams } from './data/teams';

// 首页与导航同时渲染，其他路由按需加载。
const About = lazy(() => import('./pages/About'));
const Events = lazy(() => import('./pages/Events'));
const Contact = lazy(() => import('./pages/Contact'));
const Team = lazy(() => import('./pages/Team'));
const WeChatCode = lazy(() => import('./pages/WeChatCode'));
const PastEventInvolvementFair = lazy(() => import('./pages/PastEventInvolvementFair'));
const NotFound = lazy(() => import('./pages/NotFound'));

function App() {
  const { t } = useTranslation();
  return (
    <>
      <Header />
      {/* tabIndex=-1：让顶部「跳到主要内容」链接能把焦点真正移进正文 */}
      <main id="main" tabIndex={-1}>
        <Suspense
          fallback={
            <div className="route-loading" role="status" aria-live="polite">
              <span className="route-loading__spinner" aria-hidden="true" />
              <span className="sr-only">{t('general.loading')}</span>
            </div>
          }
        >
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/events" element={<Events />} />
            <Route path="/contact" element={<Contact />} />
            <Route path={teams.robomaster.path} element={<Team id="robomaster" />} />
            <Route path={teams.vexu.path} element={<Team id="vexu" />} />
            <Route path="/wechat-code" element={<WeChatCode />} />
            <Route path="/past-event-involvementfair" element={<PastEventInvolvementFair />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default App;
