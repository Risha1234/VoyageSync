import { Link, Outlet, useLocation } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';

const TRIP_PATHS = ['/dashboard', '/itinerary', '/bookings', '/budget'];

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Trips', path: '/dashboard', isTrips: true },
  { label: 'Planner', path: '/planner' },
  { label: 'Explore', path: '/explore' },
  { label: 'Profile', path: '/profile' },
];

function DashboardLayout() {
  const { user } = useApp();
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/">
          <span className="brand-mark">✦</span>
          <span>VoyageSync</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = item.isTrips
              ? TRIP_PATHS.includes(currentPath)
              : currentPath === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={isActive ? 'active' : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="auth-actions">
          <Link to="/profile" className="user-pill">
            <span className="user-pill-avatar">
              {(user?.name || 'T').charAt(0).toUpperCase()}
            </span>
            <span>{user?.name || 'Traveler'}</span>
          </Link>
        </div>
      </header>

      <main className="page-content">
        <div className="page-shell">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default DashboardLayout;
