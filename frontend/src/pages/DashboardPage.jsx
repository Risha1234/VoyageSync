import { Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import StatisticCard from '../components/StatisticCard';
import AgentCard from '../components/AgentCard';

const stats = [
  { 
    title: 'Trips explored', 
    value: '12', 
    detail: 'Across 4 countries', 
    accent: 'accent-teal',
    linkTo: '/bookings',
    linkLabel: 'Manage reservations'
  },
  { 
    title: 'Budget optimized', 
    value: '84%', 
    detail: 'Within your target range', 
    accent: 'accent-blue',
    linkTo: '/budget',
    linkLabel: 'View budget details'
  },
  { 
    title: 'Next adventure', 
    value: '14 Jun', 
    detail: 'Santorini • 5 nights', 
    accent: 'accent-gold',
    linkTo: '/itinerary',
    linkLabel: 'Explore itinerary'
  }
];

const agents = [
  { title: 'Concierge', description: 'Surface the best stays and dining near your route.', tag: 'Live' },
  { title: 'Budget scout', description: 'Find savings opportunities while preserving comfort.', tag: 'Smart' },
  { title: 'Itinerary builder', description: 'Shape a polished day-by-day flow in minutes.', tag: 'Auto' }
];

function DashboardPage() {
  const { user } = useApp();

  const getGreeting = () => {
    const hr = new Date().getHours();
    const name = user?.name && user.name !== 'Demo Traveler' ? user.name : 'Ashita';
    if (hr < 12) return `Good morning, ${name} 👋`;
    if (hr < 18) return `Good afternoon, ${name} 👋`;
    return `Good evening, ${name} 👋`;
  };

  return (
    <div className="workspace-page">
      <header className="dashboard-welcome-header">
        <h1>{getGreeting()}</h1>
        <p className="welcome-subtitle">Ready for your next adventure?</p>
      </header>

      <section className="trip-hero-card">
        <div className="trip-hero-copy">
          <p className="label">Upcoming escape</p>
          <h3>Island mornings, sea-view dinners, and room to breathe</h3>
          <p className="trip-hero-desc">Everything is shaped for a slower, smoother arrival.</p>
          
          <div className="trip-meta-tags">
            <span className="destination-tag">Santorini</span>
            <span className="duration-tag">5 nights</span>
            <span className="price-tag">$3,180</span>
          </div>

          <div className="trip-progress-section">
            <div className="trip-progress-label">
              <span>Trip planning progress</span>
              <strong>80% complete</strong>
            </div>
            <div className="trip-progress-bar">
              <div className="trip-progress-fill" style={{ width: '80%' }}></div>
            </div>
          </div>

          <div className="trip-hero-actions">
            <Link to="/itinerary" className="button">
              Explore Day-by-Day
            </Link>
          </div>
        </div>
        
        <div className="trip-hero-image-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80" 
            alt="Beautiful view of Santorini white buildings and blue sea" 
            className="trip-hero-img"
          />
        </div>
      </section>

      <section className="stats-grid">
        {stats.map((item) => (
          <StatisticCard key={item.title} {...item} />
        ))}
      </section>

      <section className="dashboard-content-split">
        <div className="dashboard-column">
          <div className="column-header">
            <span className="eyebrow">Next steps</span>
            <h3>A few details to arrange</h3>
          </div>
          <ul className="premium-checklist">
            <li>
              <span className="check-bullet">✦</span>
              <span>Reserve the sunset sailing before Friday</span>
            </li>
            <li>
              <span className="check-bullet">✦</span>
              <span>Review the late-night dinner shortlist</span>
            </li>
            <li>
              <span className="check-bullet">✦</span>
              <span>Keep the flight transfer timing flexible</span>
            </li>
          </ul>
        </div>

        <div className="dashboard-column">
          <div className="column-header">
            <span className="eyebrow">Highlights</span>
            <h3>Recent planning diary</h3>
          </div>
          <ul className="premium-timeline">
            <li>
              <span className="timeline-dot"></span>
              <div className="timeline-content">
                <p className="timeline-title">Booked a private transfer in Lisbon</p>
                <span className="timeline-time">Ground transport</span>
              </div>
            </li>
            <li>
              <span className="timeline-dot"></span>
              <div className="timeline-content">
                <p className="timeline-title">Saved a boutique hotel in Kyoto</p>
                <span className="timeline-time">Stay selection</span>
              </div>
            </li>
            <li>
              <span className="timeline-dot"></span>
              <div className="timeline-content">
                <p className="timeline-title">Updated your budget for the summer escape</p>
                <span className="timeline-time">Budget control</span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="dashboard-agents-section">
        <div className="section-header-clean">
          <span className="eyebrow">Co-pilots</span>
          <h2>Personal travel assistants</h2>
          <p className="section-subtitle">Intelligent agents working in the background to refine your journey.</p>
        </div>
        <div className="agent-grid">
          {agents.map((agent) => (
            <AgentCard key={agent.title} {...agent} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;

