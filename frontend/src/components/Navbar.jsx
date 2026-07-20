import { Link, NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';

function Navbar() {
  const { user } = useApp();
  const location = useLocation();
  const currentPath = location.pathname;

  const isTripsActive = ['/dashboard', '/itinerary', '/bookings', '/budget'].includes(currentPath);

  return (
    <header className="topbar">
      <Link className="brand" to="/">
        <span className="brand-mark">✦</span>
        <span>VoyageSync</span>
      </Link>
      
      {user ? (
        <>
          <nav className="nav-links" aria-label="Primary navigation">
            <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
              Home
            </NavLink>
            <Link to="/dashboard" className={isTripsActive ? 'active' : ''}>
              Trips
            </Link>
            <NavLink to="/planner" className={({ isActive }) => (isActive ? 'active' : '')}>
              Planner
            </NavLink>
            <NavLink to="/explore" className={({ isActive }) => (isActive ? 'active' : '')}>
              Explore
            </NavLink>
            <NavLink to="/profile" className={({ isActive }) => (isActive ? 'active' : '')}>
              Profile
            </NavLink>
          </nav>
          <div className="auth-actions">
            <Link to="/profile" className="workspace-user-pill" style={{ textDecoration: 'none' }}>
              {user.name}
            </Link>
          </div>
        </>
      ) : (
        <>
          <nav className="nav-links" aria-label="Primary navigation">
            <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
              Home
            </NavLink>
            <NavLink to="/login" className={({ isActive }) => (isActive ? 'active' : '')}>
              Login
            </NavLink>
          </nav>
          <div className="auth-actions">
            <Link className="button button-small button-ghost" to="/login">
              Log in
            </Link>
            <Link className="button button-small" to="/signup">
              Sign up
            </Link>
          </div>
        </>
      )}
    </header>
  );
}

export default Navbar;

