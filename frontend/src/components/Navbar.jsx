import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="topbar">
      <Link className="brand" to="/">
        <span className="brand-mark">✦</span>
        <span>VoyageSync</span>
      </Link>
      <nav className="nav-links" aria-label="Primary">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/login">Login</NavLink>
      </nav>
      <div className="auth-actions">
        <Link className="button button-small button-ghost" to="/login">
          Log in
        </Link>
        <Link className="button button-small" to="/signup">
          Sign up
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
