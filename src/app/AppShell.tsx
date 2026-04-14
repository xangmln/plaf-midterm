import { NavLink, Outlet } from 'react-router-dom';

export default function AppShell() {
  return (
    <div>
      <header>
        <img src="/assets/plaf-logo.webp" alt="PLAF" />
        <nav aria-label="Primary">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/projects">Project</NavLink>
          <NavLink to="/recruit">Recruit</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>PLAF</footer>
    </div>
  );
}
