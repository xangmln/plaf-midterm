import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const HOME_HEADER_REVEAL_MS = 2800;

export default function AppShell() {
  const location = useLocation();
  const isHomeRoute = location.pathname === '/';
  const [isHeaderHidden, setIsHeaderHidden] = useState(isHomeRoute);

  useEffect(() => {
    if (!isHomeRoute) {
      setIsHeaderHidden(false);
      return undefined;
    }

    setIsHeaderHidden(true);

    const timeoutId = window.setTimeout(() => {
      setIsHeaderHidden(false);
    }, HOME_HEADER_REVEAL_MS);

    return () => window.clearTimeout(timeoutId);
  }, [isHomeRoute]);

  return (
    <div className="site-frame">
      <a href="#content" className="skip-link">
        본문으로 바로가기
      </a>
      <Header isHidden={isHeaderHidden} />
      <main className="site-main" id="content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
