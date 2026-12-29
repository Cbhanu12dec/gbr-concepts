import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import Nav from './components/Nav.jsx';
import CallToAction from './components/CallToAction.jsx';
import Footer from './components/Footer.jsx';

export default function Layout() {
  const { pathname } = useLocation();
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav key={pathname} />
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
        <Outlet />
      </main>
      {pathname !== '/contact' && <CallToAction />}
      <Footer />
      <ScrollRestoration />
    </>
  );
}
