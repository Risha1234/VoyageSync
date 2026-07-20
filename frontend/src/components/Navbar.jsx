import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="topbar">
      <Link className="brand" to={isAuthenticated ? "/dashboard" : "/"}>
        <span className="brand-mark">✦</span>
        <span>VoyageSync</span>
      </Link>

      <nav className="nav-links" aria-label="Primary">
        <NavLink to="/">Home</NavLink>
        {isAuthenticated && <NavLink to="/dashboard">Dashboard</NavLink>}
        {!isAuthenticated && <NavLink to="/login">Login</NavLink>}
        {!isAuthenticated && <NavLink to="/signup">Signup</NavLink>}
      </nav>

      <div className="auth-actions">
        {isAuthenticated ? (
          <>
            <span className="user-greeting">
              Hey, <strong>{user.name || user.email.split('@')[0]}</strong>
            </span>
            <button
              className="button button-small button-ghost"
              onClick={handleLogout}
              type="button"
            >
              Log out
            </button>
          </>
        ) : (
          <>
            <Link className="button button-small button-ghost" to="/login">
              Log in
            </Link>
            <Link className="button button-small" to="/signup">
              Sign up
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;
