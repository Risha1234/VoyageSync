import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Planner', path: '/planner' },
  { label: 'Itinerary', path: '/itinerary' },
  { label: 'Explore', path: '/explore' },
  { label: 'Bookings', path: '/bookings' },
  { label: 'Budget', path: '/budget' },
  { label: 'Profile', path: '/profile' }
];

function Sidebar({ user }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark">✦</div>
        <div>
          <p className="sidebar-title">VoyageSync</p>
          <p className="sidebar-subtitle">Premium travel OS</p>
        </div>
      </div>

      <div className="sidebar-user-card">
        <p className="eyebrow">Signed in as</p>
        <h3>{user?.name || 'Traveler'}</h3>
        <p>{user?.email || 'Explore your next stay'}</p>
      </div>

      <nav className="sidebar-nav" aria-label="Workspace navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => (isActive ? 'sidebar-link active' : 'sidebar-link')}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
