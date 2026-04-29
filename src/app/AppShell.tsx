import type { MouseEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const HOME_HEADER_REVEAL_MS = 2800;
const HEADER_SCROLL_THRESHOLD = 12;
const HEADER_TOP_OFFSET = 24;

export type AppShellOutletContext = {
  homeIntroKey: number;
};

export default function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomeRoute = location.pathname === '/';
  const [homeIntroKey, setHomeIntroKey] = useState(0);
  const [isIntroHeaderHidden, setIsIntroHeaderHidden] = useState(isHomeRoute);
  const [isScrollHeaderHidden, setIsScrollHeaderHidden] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    setIsScrollHeaderHidden(false);

    if (!isHomeRoute) {
      setIsIntroHeaderHidden(false);
      return undefined;
    }

    setIsIntroHeaderHidden(true);

    const timeoutId = window.setTimeout(() => {
      setIsIntroHeaderHidden(false);
      lastScrollYRef.current = window.scrollY;
    }, HOME_HEADER_REVEAL_MS);

    return () => window.clearTimeout(timeoutId);
  }, [homeIntroKey, isHomeRoute]);

  useEffect(() => {
    if (!isHomeRoute) {
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [homeIntroKey, isHomeRoute]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollYRef.current;

      if (isHomeRoute && isIntroHeaderHidden) {
        lastScrollYRef.current = currentScrollY;
        return;
      }

      if (currentScrollY <= HEADER_TOP_OFFSET) {
        setIsScrollHeaderHidden(false);
        lastScrollYRef.current = currentScrollY;
        return;
      }

      if (Math.abs(scrollDelta) < HEADER_SCROLL_THRESHOLD) {
        return;
      }

      setIsScrollHeaderHidden(scrollDelta > 0);
      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomeRoute, isIntroHeaderHidden]);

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
      <Header
        isHidden={isIntroHeaderHidden || isScrollHeaderHidden}
        onLogoClick={handleLogoClick}
      />
      <main className="site-main" id="content">
        <Outlet context={{ homeIntroKey } satisfies AppShellOutletContext} />
      </main>
      <Footer />
    </div>
  );
}
