import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import Nav from './components/Nav.jsx';
import CallToAction from './components/CallToAction.jsx';
import Footer from './components/Footer.jsx';
import { usePageMeta } from './usePageMeta.js';

const NO_CTA = ['/contact', '/privacy-policy', '/terms-of-service'];

export default function Layout() {
  const { pathname } = useLocation();
  usePageMeta();
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav key={pathname} />
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
        <Outlet />
        {!NO_CTA.includes(pathname.replace(/\/+$/, '')) && <CallToAction />}
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  );
}
