import { NavLink, Outlet } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';

const navItems = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Planner', path: '/planner' },
  { label: 'Itinerary', path: '/itinerary' },
  { label: 'Explore', path: '/explore' },
  { label: 'Bookings', path: '/bookings' },
  { label: 'Budget', path: '/budget' },
  { label: 'Profile', path: '/profile' }
];

function DashboardLayout() {
  const { user } = useApp();

  return (
    <div className="app-workspace">
      <div className="workspace-main">
        <header className="workspace-topbar">
          <div className="workspace-brand-row">
            <div className="workspace-brand">
              <div className="brand-mark">✦</div>
              <div>
                <p className="eyebrow">VoyageSync workspace</p>
                <h1>Plan your next escape with clarity</h1>
              </div>
            </div>
            <div className="workspace-badge">Curated for calm travel</div>
          </div>

          <nav className="workspace-nav" aria-label="Workspace navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => (isActive ? 'workspace-link active' : 'workspace-link')}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="workspace-user-pill">{user?.name || 'Traveler'}</div>
        </header>
        <main className="workspace-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
