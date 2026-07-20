import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="topbar">
      <Link className="brand" to="/">
        <span className="brand-mark">✦</span>
        <span>VoyageSync</span>
      </Link>
      <nav className="nav-links" aria-label="Primary navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/login">Explore</NavLink>
        <NavLink to="/login">Trips</NavLink>
      </nav>
      <div className="auth-actions">
        <Link className="button button-ghost button-small" to="/login">
          Log in
        </Link>
        <Link className="button button-small" to="/signup">
          Get started
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
