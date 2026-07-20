import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="brand-mark" style={{ width: 28, height: 28, fontSize: '0.8rem' }}>✦</span>
          <span className="footer-brand-name">VoyageSync</span>
        </div>
        <p className="footer-tagline">Designed for effortless, beautiful travel.</p>
        <div className="footer-links">
          <Link to="/login">Explore</Link>
          <Link to="/login">Trips</Link>
          <Link to="/planner">Planner</Link>
          <Link to="/login">Log in</Link>
        </div>
        <p className="footer-copy">© 2026 VoyageSync. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
