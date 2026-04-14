import type { MouseEventHandler } from 'react';
import { NavLink } from 'react-router-dom';
import { navigationItems } from '../../content/navigation';

type HeaderProps = {
  isHidden?: boolean;
  onLogoClick?: MouseEventHandler<HTMLAnchorElement>;
};

export default function Header({ isHidden = false, onLogoClick }: HeaderProps) {
  return (
    <header className={`site-header${isHidden ? ' site-header--hidden' : ''}`}>
      <div className="site-header__inner">
        <NavLink to="/" aria-label="PLAF home" className="site-logo" onClick={onLogoClick}>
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
