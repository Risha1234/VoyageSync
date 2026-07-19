import HeroSection from '../components/HeroSection';
import DestinationCard from '../components/DestinationCard';
import FeatureCard from '../components/FeatureCard';
import { destinations, trips } from '../data/mockData';

function HomePage() {
  return (
    <div className="page-shell">
      <HeroSection />

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Featured destinations</p>
            <h2>Where travelers are heading next</h2>
          </div>
          <a href="/signup" className="text-link">Browse all</a>
        </div>
        <div className="card-grid three-up">
          {destinations.map((destination) => (
            <DestinationCard key={destination.title} destination={destination} />
          ))}
        </div>
      </section>

      <section className="section split-section">
        <div>
          <p className="eyebrow">Upcoming trips</p>
          <h2>Moments already in your calendar</h2>
          <div className="stack-list">
            {trips.map((trip) => (
              <FeatureCard key={trip.title} title={trip.title} description={trip.description} tag={trip.tag} />
            ))}
          </div>
        </div>
        <div className="inspiration-card">
          <p className="eyebrow">Travel inspiration</p>
          <h3>Slow mornings, golden hour walks, and carefully chosen stays.</h3>
          <p>
            Every journey is shaped around atmosphere, comfort, and the feeling of being exactly where you want to be.
          </p>
          <div className="mini-stats">
            <div>
              <strong>94%</strong>
              <span>trip satisfaction</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>travel support</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
