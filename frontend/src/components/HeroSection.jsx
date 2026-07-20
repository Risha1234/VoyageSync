import { Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { highlights } from '../data/mockData';

function HeroSection() {
  const { user } = useApp();

  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Premium travel planning, beautifully organized</p>
        <h1>Design your next escape with clarity, style, and confidence.</h1>
        <p className="hero-text">
          Discover dream destinations, shape thoughtful itineraries, stay on budget,
          and manage every reservation from one calm, elevated dashboard.
        </p>
        <div className="hero-actions">
          {user ? (
            <>
              <Link className="button" to="/planner">
                Plan a trip
              </Link>
              <Link className="button button-ghost" to="/explore">
                Explore destinations
              </Link>
            </>
          ) : (
            <>
              <Link className="button" to="/signup">
                Plan a trip
              </Link>
              <Link className="button button-ghost" to="/login">
                Explore destinations
              </Link>
            </>
          )}
        </div>
        <ul className="hero-highlights">
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="hero-card">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
          alt="Coastal destination view"
        />
        <div className="hero-card-body">
          <div>
            <p className="label">Current trip</p>
            <h3>Amalfi Coast Escape</h3>
          </div>
          <div className="meta-grid">
            <div>
              <span>Duration</span>
              <strong>7 nights</strong>
            </div>
            <div>
              <span>Budget</span>
              <strong>$3,480</strong>
            </div>
            <div>
              <span>Best for</span>
              <strong>Sunsets & food</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
