import { NavLink } from 'react-router-dom';
import { navigationItems } from '../../content/navigation';

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <NavLink to="/" aria-label="PLAF home" className="site-logo">
          <img src="/assets/plaf-logo.webp" alt="PLAF" />
        </NavLink>
        <nav aria-label="Primary" className="site-nav">
          {navigationItems.map((item) => (
            <NavLink key={item.to} to={item.to} className="site-nav__link">
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
