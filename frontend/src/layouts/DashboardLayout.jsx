import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';

function DashboardLayout() {
  const { user } = useApp();
  const location = useLocation();
  const currentPath = location.pathname;

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Trips', path: '/dashboard', isTrips: true },
    { label: 'Planner', path: '/planner' },
    { label: 'Explore', path: '/explore' },
    { label: 'Profile', path: '/profile' }
  ];

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/">
          <span className="brand-mark">✦</span>
          <span>VoyageSync</span>
        </Link>

        <nav className="nav-links" aria-label="Dashboard navigation">
          {navItems.map((item) => {
            const isActive = item.isTrips
              ? ['/dashboard', '/itinerary', '/bookings', '/budget'].includes(currentPath)
              : currentPath === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={isActive ? 'active' : ''}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="auth-actions">
          <Link to="/profile" className="workspace-user-pill" style={{ textDecoration: 'none' }}>
            {user?.name || 'Traveler'}
          </Link>
        </div>
      </header>

      <main className="page-content page-shell">
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;

