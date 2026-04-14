import type { MouseEvent } from 'react';
import { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const HOME_HEADER_REVEAL_MS = 2800;

export type AppShellOutletContext = {
  homeIntroKey: number;
};

export default function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomeRoute = location.pathname === '/';
  const [homeIntroKey, setHomeIntroKey] = useState(0);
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
  }, [homeIntroKey, isHomeRoute]);

  useEffect(() => {
    if (!isHomeRoute) {
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [homeIntroKey, isHomeRoute]);

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setHomeIntroKey((current) => current + 1);

    if (!isHomeRoute) {
      navigate('/');
    }
  };

  return (
    <div className="site-frame">
      <a href="#content" className="skip-link">
        본문으로 바로가기
      </a>
      <Header isHidden={isHeaderHidden} onLogoClick={handleLogoClick} />
      <main className="site-main" id="content">
        <Outlet context={{ homeIntroKey } satisfies AppShellOutletContext} />
      </main>
      <Footer />
    </div>
  );
}
