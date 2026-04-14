import { Outlet } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function AppShell() {
  return (
    <div className="site-frame">
      <a href="#content" className="skip-link">
        본문으로 바로가기
      </a>
      <Header />
      <main className="site-main" id="content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
